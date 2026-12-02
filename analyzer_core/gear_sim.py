"""Import a Retail SimC export and run the local SimulationCraft CLI."""

import argparse
from contextlib import ExitStack
from dataclasses import dataclass
import json
import os
from pathlib import Path
import re
from secrets import randbits
import shutil
import subprocess
import tempfile
import time

from .concurrency import env_setting
from .gear_sim_report import cast_events, detailed_result, progress_events
from .gear_sim_scenario import BURST, SCREEN_ITERATIONS, apply_strategy, raid_event_lines, scenario_settings, strategies, vulnerability_markers


CLASSES = frozenset("deathknight demonhunter druid evoker hunter mage monk paladin priest rogue shaman warlock warrior".split())
CHARACTER_KEYS = frozenset("level race region role spec position timeofday talents professions class_talents spec_talents hero_talents omnium_talents default_pet faction potion flask food augmentation temporary_enchant".split())
SLOTS = tuple("head neck shoulder back chest shirt tabard wrist hands waist legs feet finger1 finger2 trinket1 trinket2 main_hand off_hand".split())
SLOT_ALIASES = {"shoulders": "shoulder", "wrists": "wrist"}
ITEM_KEYS = frozenset("id bonus_id enchant_id gem_id gem_bonus_id drop_level content_tuning crafted_stats redirected_base_stats crafting_quality titan_disc_id ilevel upgrade enchant gem embellishment addon_id".split())
FIGHT_STYLES = {"Patchwerk": "木桩", "CastingPatchwerk": "施法木桩", "HecticAddCleave": "增援与跑位", "Custom": "自定义"}
HEALTH_MODES = {"full": "全程满血", "declining": "随时间掉血，逐步进入斩杀", "execute": "全程 1% 血量"}
RAID_BUFFS = {
    "arcane_intellect": "奥术智慧", "battle_shout": "战斗怒吼", "mark_of_the_wild": "野性印记",
    "power_word_fortitude": "真言术：韧", "blessing_of_the_bronze": "青铜龙的祝福", "skyfury": "天怒",
    "chaos_brand": "混乱烙印", "mystic_touch": "玄秘掌", "hunters_mark": "猎人印记", "mortal_wounds": "重伤",
}
TRAINING_TARGET_HEALTH = 10**12
STATS = {"strength": "力量", "agility": "敏捷", "intellect": "智力", "crit": "暴击", "haste": "急速", "mastery": "精通", "vers": "全能", "wdps": "武器 DPS", "wohdps": "副手武器 DPS"}
STAT_ALIASES = {"str": "strength", "agi": "agility", "int": "intellect"}
MAX_ITERATIONS = 20_000
RECOMMENDED_ITERATIONS = 3_000
MAX_PLANS = 16
MAX_TALENT_PLANS = 8
MAX_TEXT = 128_000
MAX_BAG_ITEMS = 512
HEARTBEAT_TIMEOUT = 90
DEFAULT_STATS = ("crit", "haste", "mastery", "vers")
TOKEN = re.compile(r"[A-Za-z0-9_=.,:/+%|&!~@<>?()\[\]{}*$^-]+", re.ASCII)
ITEM_TOKEN = re.compile(r"[A-Za-z0-9_./+-]+", re.ASCII)
ACTION_KEY = re.compile(r"(?:actions(?:\.[a-z0-9_]+)?\+?|apl_variable\.[a-z0-9_]+)")
TALENT_STRING = re.compile(r"[A-Za-z0-9+/]{12,1024}={0,2}")


class EngineError(RuntimeError):
    pass


class EngineUnavailable(EngineError):
    pass


class EngineTimeout(EngineError):
    pass


class EngineCrash(EngineError):
    pass


class SimulationCancelled(EngineError):
    pass


@dataclass(frozen=True)
class Item:
    key: str
    slot: str
    value: str
    label: str
    item_id: int

    def summary(self):
        return {"key": self.key, "slot": self.slot, "label": self.label, "id": self.item_id,
                "variant": self.value.partition(",")[2]}


@dataclass
class Character:
    name: str
    actor: str
    options: dict
    equipped: dict
    candidates: dict
    loadouts: list

    def summary(self):
        return {"name": self.name, "class": self.actor, "spec": self.options["spec"],
                "omniumConfigured": "omnium_talents" in self.options,
                "equipped": [item.summary() for item in self.equipped.values()],
                "candidates": [item.summary() for item in self.candidates.values()],
                "loadouts": [row for row in self.loadouts if row["talents"] != self.options.get("talents")]}


def item_from_line(key, slot, value, label):
    name, *fields = value.split(",")
    if name and not ITEM_TOKEN.fullmatch(name):
        raise ValueError(f"{slot} 的装备名称格式无效。")
    options = {}
    for field in fields:
        option, _, setting = field.partition("=")
        if option not in ITEM_KEYS or option in options or not ITEM_TOKEN.fullmatch(setting):
            raise ValueError(f"{slot} 有无法导入的装备字段 {option}。")
        options[option] = setting
    item_id = options.get("id", "")
    if not re.fullmatch(r"[1-9][0-9]{0,9}", item_id):
        raise ValueError(f"{slot} 缺少有效的物品 ID。")
    return Item(key, slot, value, label or name.replace("_", " ") or f"物品 {item_id}", int(item_id))


def strip_note(line):
    return re.split(r"\s+#", line.strip(), maxsplit=1)[0].rstrip()


def parse_character(profile):
    if not isinstance(profile, str) or not profile.strip() or len(profile) > MAX_TEXT:
        raise ValueError("请粘贴有效的游戏内 /simc 导出文本。")
    name, actor, label = "", "", ""
    options, equipped, candidates, loadouts = {}, {}, {}, []
    for raw in profile.lstrip("\ufeff").splitlines():
        line = raw.strip()
        if not line:
            label = ""
            continue
        comment = line.startswith("#")
        if comment:
            line = line[1:].strip()
        key, sep, value = strip_note(line).partition("=")
        key, value = key.strip(), value.strip()
        key = SLOT_ALIASES.get(key, key)
        if sep and key in SLOTS:
            if value in {"", "none", "0", ",id=0"}:
                label = ""
                continue
            if comment:
                if len(candidates) >= MAX_BAG_ITEMS:
                    raise ValueError("导入的候选装备过多。")
                item_key = str(len(candidates) + 1)
                candidates[item_key] = item_from_line(item_key, key, value, label)
            else:
                equipped[key] = item_from_line(f"equipped-{key}", key, value, label)
            label = ""
        elif comment and line.startswith("Saved Loadout: "):
            label = line[:160]
        elif comment and key == "talents" and label.startswith("Saved Loadout: "):
            if TALENT_STRING.fullmatch(value) and len(loadouts) < 64:
                loadouts.append({"name": label.removeprefix("Saved Loadout: ")[:80], "talents": value})
            label = ""
        elif comment:
            label = line[:160] if not sep and not line.startswith("#") else ""
        elif sep and key in CLASSES:
            if actor:
                raise ValueError("一次导入一个角色。")
            actor, name = key, value.strip('"')[:80]
        elif sep and key in CHARACTER_KEYS:
            if not TOKEN.fullmatch(value):
                raise ValueError(f"角色字段 {key} 的格式无效。")
            options[key] = value
        elif line.startswith(("actions", "apl_variable")):
            raise ValueError("请把动作表粘贴到自定义 APL 输入框。")
    if not actor or not options.get("spec") or not equipped:
        raise ValueError("导出缺少职业、专精或穿戴装备。请在游戏内重新运行 /simc。")
    return Character(name or actor, actor, options, equipped, candidates, loadouts)


def quick_loadouts(payload, character):
    variants = payload.get("talentPlans", [])
    if not isinstance(variants, list) or len(variants) > MAX_TALENT_PLANS:
        raise ValueError(f"最多比较 {MAX_TALENT_PLANS} 套备选天赋。")
    seen = {character.options.get("talents")}
    output = [{"id": "current", "name": "当前天赋", "talents": character.options.get("talents")}]
    for number, variant in enumerate(variants, 1):
        if not isinstance(variant, dict):
            raise ValueError("天赋方案格式有误。")
        code, label = variant.get("talents"), variant.get("name", "")
        if not isinstance(code, str) or not TALENT_STRING.fullmatch(code.strip().removeprefix("talents=")):
            raise ValueError(f"天赋方案 {number} 缺少有效的游戏内导入码。")
        if not isinstance(label, str) or len(label) > 80:
            raise ValueError(f"天赋方案 {number} 的名称无效。")
        code = code.strip().removeprefix("talents=")
        if code in seen:
            continue
        seen.add(code)
        output.append({"id": f"talent_{number}", "name": label.strip() or f"天赋方案 {number}", "talents": code})
    return output


def parse_apl(text):
    if not isinstance(text, str) or len(text) > MAX_TEXT:
        raise ValueError("自定义 APL 格式无效或过长。")
    output = []
    for number, raw in enumerate(text.splitlines(), 1):
        line = strip_note(raw)
        if not line or line.startswith("#"):
            continue
        key, _, value = line.partition("=")
        if not ACTION_KEY.fullmatch(key) or not TOKEN.fullmatch(value):
            raise ValueError(f"APL 第 {number} 行格式无效。请输入 actions 或 apl_variable 指令。")
        output.append(line)
    if any(line.startswith("actions") for line in output) and not any(line.startswith("actions=") for line in output):
        raise ValueError("自定义动作表需要完整的 actions= 主列表。")
    return output


def integer_setting(settings, key, default, limits):
    value = settings.get(key, default)
    if type(value) is not int or not limits[0] <= value <= limits[1]:
        raise ValueError(f"{key} 必须是 {limits[0]} 至 {limits[1]} 的整数。")
    return value


def build_input(payload, *, max_iterations=MAX_ITERATIONS, recommended=RECOMMENDED_ITERATIONS):
    character = parse_character(payload.get("profile"))
    mode = payload.get("mode", "quick")
    if mode not in ("quick", "compare", "test", "weights", "apl"):
        raise ValueError("未知的模拟模式。")
    settings = payload.get("settings", {})
    if not isinstance(settings, dict):
        raise ValueError("模拟设置格式无效。")
    style = settings.get("fightStyle", "Patchwerk")
    raid_buffs = settings.get("raidBuffs", True)
    raid_overrides = settings.get("raidBuffOverrides")
    health_mode = settings.get("bossHealthMode", "declining")
    if not isinstance(style, str) or style not in FIGHT_STYLES or type(raid_buffs) is not bool:
        raise ValueError("战斗场景或团队增益设置无效。")
    if not isinstance(health_mode, str) or health_mode not in HEALTH_MODES:
        raise ValueError("请选择有效的 Boss 血量模式。")
    if raid_overrides is not None and (not isinstance(raid_overrides, list) or len(raid_overrides) > len(RAID_BUFFS)
                                       or any(not isinstance(key, str) or key not in RAID_BUFFS for key in raid_overrides)):
        raise ValueError("所选团队增益无效。")
    bloodlust = settings.get("bloodlust", raid_buffs if raid_overrides is None else True)
    if type(bloodlust) is not bool:
        raise ValueError("请选择是否启用嗜血。")
    stats = payload.get("stats", DEFAULT_STATS) if mode == "weights" else ()
    if (not isinstance(stats, (list, tuple)) or (mode == "weights" and not stats)
            or any(not isinstance(stat, str) or stat not in STATS for stat in stats)):
        raise ValueError("属性权重的选项无效。")
    stats = tuple(dict.fromkeys(stats))
    selections = payload.get("plans") if mode in ("test", "compare") else []
    limit = 1 if mode == "test" else MAX_PLANS
    if mode in ("test", "compare") and (not isinstance(selections, list) or not 1 <= len(selections) <= limit):
        raise ValueError(f"请选择 1 至 {limit} 套装备方案。")

    loadouts = quick_loadouts(payload, character) if mode == "quick" else []
    runs = max(1, len(loadouts)) + len(selections) + len(stats)
    duration = integer_setting(settings, "duration", 300, (15, 900))
    bloodlust_time = integer_setting(settings, "bloodlustTime", 0, (0, duration - 1)) if bloodlust else 0
    targets = integer_setting(settings, "targets", 1, (1, 20))
    spec = (character.actor, character.options["spec"])
    scene, mean_adds = None, 0
    if style == "Custom" and mode != "apl":
        if mode == "weights":
            raise ValueError("自定义场景支持快速模拟、快速换装和套装比较。")
        scene, mean_adds = scenario_settings(settings, duration, targets)
    # Estimate a budget relative to a five-minute single-target simulation.
    work_factor = max(1, duration / 300) * (1 + (targets - 1 + mean_adds) / 3 + (0.5 if style == "HecticAddCleave" else 0))
    budget = max(2 * runs, int(max_iterations / work_factor))
    requested = 1 if mode == "apl" else integer_setting(settings, "iterations", min(recommended, budget), (2 * runs, budget))
    iterations, remainder = divmod(requested, runs)
    assigned = iterations * runs if mode == "weights" else requested
    effective = {
        "fightStyle": style, "raidBuffs": raid_buffs,
        "iterations": requested, "assignedIterations": assigned, "iterationsPerRun": iterations,
        "estimatedRuns": runs, "maxIterations": budget, "duration": duration, "targets": targets,
        "bossHealthMode": health_mode, "bloodlust": bloodlust, "bloodlustTime": bloodlust_time,
    }
    if raid_overrides is not None:
        effective["raidBuffOverrides"] = list(dict.fromkeys(raid_overrides))
    if stats:
        effective["stats"] = stats
    if loadouts:
        effective["loadouts"] = loadouts
    lines = ["item_db_source=local", "target_error=0",
             f"max_time={effective['duration']}", "vary_combat_length=0", "fixed_time=1",
             f"desired_targets={targets}", f"optimal_raid={int(raid_buffs and raid_overrides is None)}",
             f"override.bloodlust={int(bloodlust)}", f"bloodlust_time={bloodlust_time}", "bloodlust_percent=0",
             f"iterations={iterations + (1 if remainder and (selections or loadouts) else 0)}", "json2=result.json"]
    if raid_overrides is not None:
        lines.extend(f"override.{key}=1" for key in effective["raidBuffOverrides"])
    lines.append(f"{character.actor}=Character")
    if scene is None:
        lines.insert(2, f"fight_style={'Patchwerk' if style == 'Custom' else style}")
    else:
        screening = strategies(scene, spec)
        effective["scenario"] = scene
        effective["workIterations"] = assigned + (SCREEN_ITERATIONS * len(screening) if len(screening) > 1 else 0)
        lines.extend(raid_event_lines(scene))
        lines.extend(["merge_enemy_priority_dmg=1", "profileset_metric=dps,prioritydps"])
    lines.extend(f"{key}={value}" for key, value in character.options.items())
    lines.extend(f"{item.slot}={item.value}" for item in character.equipped.values())
    target_health = {
        "full": "enemy_fixed_health_percentage=100",
        "declining": "enemy_custom_health_timeline=100:0/0:1",
        "execute": "enemy_fixed_health_percentage=1",
    }[health_mode]
    for index in range(targets):
        name = "Fluffy_Pillow" if index == 0 else f"Dummy_Enemy_{index}"
        lines.extend((f"enemy={name}", f"enemy_health={TRAINING_TARGET_HEALTH}", target_health))
    lines.append("active=Character")
    apl = [] if mode == "apl" else parse_apl(payload.get("apl", ""))
    lines.extend(apl)
    plans = []
    if mode == "apl":
        lines.append("save_actions=actions.simc")
    if mode == "weights":
        lines.extend(["calculate_scale_factors=1", "scale_only=" + ",".join(stats)])
    if mode in ("test", "compare"):
        for index, plan in enumerate(selections, 1):
            if not isinstance(plan, dict) or not isinstance(plan.get("changes"), dict) or not plan["changes"]:
                raise ValueError(f"方案 {index} 缺少替换装备。")
            plan_id = f"gear_{index}"
            label = plan.get("name", "")
            if not isinstance(label, str) or len(label) > 80:
                raise ValueError(f"方案 {index} 的名称无效。")
            changes = []
            used_items = set()
            lines.append(f"profileset.{plan_id}=iterations={iterations + (index < remainder)}")
            for slot, item_key in plan["changes"].items():
                if slot == "off_hand" and item_key == "empty" and slot in character.equipped:
                    lines.append(f"profileset.{plan_id}+=off_hand=none")
                    changes.append({"key": "empty", "slot": slot, "label": "卸下副手", "variant": ""})
                    continue
                item = character.candidates.get(item_key) if isinstance(item_key, str) else None
                if item is None or (slot != item.slot and {slot, item.slot} not in ({"finger1", "finger2"}, {"trinket1", "trinket2"})):
                    raise ValueError(f"方案 {index} 的 {slot} 没有对应的候选装备。")
                if item.key in used_items:
                    raise ValueError(f"方案 {index} 重复使用了同一件候选装备。")
                used_items.add(item.key)
                lines.append(f"profileset.{plan_id}+={slot}={item.value}")
                current = character.equipped.get(slot)
                if not current or set(item.value.split(",")[1:]) != set(current.value.split(",")[1:]):
                    changes.append({**item.summary(), "slot": slot})
            changes.sort(key=lambda item: SLOTS.index(item["slot"]))
            plans.append({"id": plan_id, "name": label.strip() or f"方案 {index}", "changes": changes})
    return "\n".join(lines) + "\n", character, effective, plans, apl


def engine_path(setting=None):
    setting = setting if setting is not None else env_setting("SIMC_PATH").strip('"').strip("'")
    candidate = Path(setting).expanduser() if setting else None
    path = str(candidate) if candidate and candidate.is_file() else shutil.which(setting or "simc")
    if not path or (os.name == "nt" and Path(path).suffix.lower() != ".exe"):
        raise EngineUnavailable("找不到 SimulationCraft CLI。请配置 SIMC_PATH 为 simc.exe 的完整路径。")
    return Path(path).resolve()


def engine_result(report, plans, stats, stdout, *, scene=None):
    sim = report.get("sim", {})
    actors = sim.get("players", [])
    if not actors:
        raise EngineError("SimC 报告中缺少角色数据。")
    actor = actors[0]
    data = actor.get("collected_data", {})
    dps = data.get("dps", {})
    if "mean" not in dps:
        raise EngineError("SimC 报告中缺少 DPS 数据。")
    options = sim.get("options", {})
    confidence = options.get("confidence_estimator", 1.96)
    error = dps.get("mean_std_dev")
    iterations = dps.get("count", data.get("total_iterations", options.get("iterations")))
    baseline = {"name": "当前装备", "dps": dps["mean"], "iterations": iterations,
                "error": error * confidence if error is not None else None}
    priority_sort = scene is not None and scene["objective"] == "priority"
    if scene is not None:
        priority = data.get("prioritydps", {} if scene["hasSecondaryTargets"] else dps)
        priority_error = priority.get("mean_std_dev")
        baseline.update(priorityDps=priority.get("mean", 0),
                        priorityError=priority_error * confidence if priority_error is not None else None)
    rows = []
    candidates = {row["name"]: row for row in sim.get("profilesets", {}).get("results", [])}
    for plan in plans:
        row = candidates.get(plan["id"])
        if not row:
            raise EngineError(f"SimC 报告缺少方案 {plan['name']} 的结果。")
        mean = row["mean"]
        count = row.get("iterations") or row.get("count")
        sample_error = row.get("mean_error")
        deviation = row.get("stddev")
        if sample_error is None and deviation is not None and count:
            sample_error = deviation / count ** 0.5 * confidence
        entry = {**plan, "dps": mean, "iterations": count, "error": sample_error}
        if scene is not None:
            priority = next((metric for metric in row.get("additional_metrics", [])
                             if metric.get("metric") in ("prioritydps", "Damage per Second to Priority Target/Boss")), None)
            if priority is None:
                raise EngineError("SimC 报告缺少装备用的优先目标 DPS。")
            entry.update(priorityDps=priority.get("mean", 0), priorityError=priority.get("mean_error"))
        score_key, error_key = ("priorityDps", "priorityError") if priority_sort else ("dps", "error")
        delta = entry[score_key] - baseline[score_key]
        base_error, plan_error = baseline[error_key], entry[error_key]
        combined_error = (base_error ** 2 + plan_error ** 2) ** 0.5 if base_error is not None and plan_error is not None else None
        rows.append({**entry, "delta": delta, "percent": 100 * delta / baseline[score_key] if baseline[score_key] else None,
                     "closeToBaseline": combined_error is not None and abs(delta) <= combined_error})
    weights = {}
    for name, weight in actor.get("scale_factors", {}).items():
        stat = STAT_ALIASES.get(name.lower(), name.lower())
        if stat in stats:
            weights[stat] = weight
    # The v2 JSON exposes weights, while the text report also contains their errors.
    weight_errors = {}
    if weights:
        text = stdout.decode("utf-8", errors="replace")
        weight_line = re.search(r"(?m)^ +Weights *:(.*)$", text)
        if weight_line:
            for name, error_value in re.findall(r"(\w+)=[^\s(]+\(([\d.eE+-]+)\)", weight_line[1]):
                stat = STAT_ALIASES.get(name.lower(), name.lower())
                if stat in weights:
                    weight_errors[stat] = float(error_value)
    return {"baseline": baseline, "plans": sorted(rows, key=lambda row: row["priorityDps" if priority_sort else "dps"], reverse=True),
            "weights": weights, "weightErrors": weight_errors}


def execute_simc(engine, script, working, threads, heartbeat_timeout, cancelled, on_output=None, process_scope=None):
    if cancelled is not None and cancelled.is_set():
        raise SimulationCancelled("模拟已取消。")
    (working / "input.simc").write_text(script + f"threads={threads}\nprocess_priority=below_normal\n", encoding="utf-8")
    result_path = working / "result.json"
    result_path.unlink(missing_ok=True)
    stdout_path, stderr_path = working / "stdout.txt", working / "stderr.txt"
    creationflags = subprocess.CREATE_NO_WINDOW | subprocess.BELOW_NORMAL_PRIORITY_CLASS if os.name == "nt" else 0
    try:
        with stdout_path.open("wb") as output, stdout_path.open("rb") as live, stderr_path.open("wb") as errors:
            with subprocess.Popen([str(engine), "input.simc"], cwd=working, stdin=subprocess.DEVNULL,
                                  stdout=output, stderr=errors, creationflags=creationflags) as process, ExitStack() as scope:
                pending = b""
                last_heartbeat = time.monotonic()
                report_size = 0
                try:
                    if process_scope is not None and threads > 2:
                        scope.enter_context(process_scope(process))
                    while True:
                        if cancelled is not None and cancelled.is_set():
                            raise SimulationCancelled("模拟已取消。")
                        chunk = live.read()
                        now = time.monotonic()
                        if chunk:
                            last_heartbeat = now
                        if on_output and chunk:
                            pending += chunk
                            frames = re.split(rb"[\r\n]+", pending)
                            pending = frames.pop()
                            if frames:
                                on_output(b"\n".join(frames).decode("utf-8", errors="replace"))
                        if process.poll() is not None:
                            if on_output:
                                on_output((pending + live.read()).decode("utf-8", errors="replace"))
                            break
                        try:
                            size = result_path.stat().st_size
                        except FileNotFoundError:
                            size = 0
                        if size > report_size:
                            report_size = size
                            last_heartbeat = now
                        remaining = heartbeat_timeout - (now - last_heartbeat)
                        if remaining <= 0:
                            raise EngineTimeout(f"连续 {heartbeat_timeout} 秒未收到 SimC 心跳，任务已停止。")
                        time.sleep(min(0.15, remaining))
                finally:
                    if process.poll() is None:
                        process.kill()
                        process.wait()
    except OSError as error:
        raise EngineUnavailable(f"无法启动 SimulationCraft（系统错误 {getattr(error, 'winerror', error.errno)}）。") from error
    stdout, stderr = stdout_path.read_bytes(), stderr_path.read_bytes()
    if process.returncode:
        detail = (stderr.strip() or stdout.strip())[-1600:].decode("utf-8", errors="replace")
        interrupted = (process.returncode & 0xFFFFFFFF) == 0xC0000005 or process.returncode == -11
        error = EngineCrash if interrupted else EngineError
        raise error(f"SimC 退出码 {process.returncode}\n{detail}")
    try:
        return json.loads(result_path.read_text(encoding="utf-8-sig")), stdout, stderr
    except (ValueError, OSError) as error:
        raise EngineError("无法读取 SimulationCraft 的模拟报告。") from error


def with_iterations(script, count):
    return re.sub(r"(?m)^iterations=\d+$", f"iterations={count}", script, count=1)


def score_key(scene):
    return "priorityDps" if scene and scene["objective"] == "priority" else "dps"


def run_quick(script, settings, execute, on_progress, *, offset=0):
    loadouts = settings["loadouts"]
    count, remainder = divmod(settings["assignedIterations"], len(loadouts))
    ranked, winner = [], None
    scene = settings.get("scenario")
    metric = score_key(scene)
    for index, loadout in enumerate(loadouts):
        iterations = count + (index < remainder)
        configured = with_iterations(script, iterations)
        if index:
            configured = re.sub(r"(?m)^(?:talents|class_talents|spec_talents|hero_talents)=.*\n", "", configured)
            configured += f"talents={loadout['talents']}\n"
        try:
            report, stdout, stderr = execute(configured + "deterministic=1\nreport_details=1\nreport_iteration_data=0.00001\n",
                                             offset=offset, stage=loadout["name"], thread_limit=max(1, iterations // 2))
        except EngineError as error:
            if index == 0 or isinstance(error, (SimulationCancelled, EngineTimeout, EngineUnavailable)):
                raise
            ranked.append({"id": loadout["id"], "name": loadout["name"], "failure": str(error)})
        else:
            summary = engine_result(report, [], (), stdout, scene=scene)
            row = {**summary["baseline"], "id": loadout["id"], "name": loadout["name"]}
            ranked.append(row)
            if winner is None or row[metric] > winner[0][metric]:
                winner = (row, configured, report, stderr)
        offset += iterations

    row, configured, report, stderr = winner
    actor = report["sim"]["players"][0]
    detail = detailed_result(actor)
    recorded = report["sim"].get("iteration_data", {}).get("high", [])
    highest = max(recorded, key=lambda entry: entry["metric"], default=None)
    detail.update({"sequence": cast_events(actor), "sequenceKind": "sample", "sequenceDps": None, "winner": row["name"]})
    if scene is not None:
        detail["events"] = list(vulnerability_markers(scene))
    if highest and on_progress:
        on_progress({"completed": offset, "stage": "重放最高 DPS 场次"})
    if highest:
        replay = with_iterations(configured, 1) + f"report_details=1\ndeterministic=0\nseed={highest['seed']}\n"
        try:
            replay_report, _, _ = execute(replay, thread_limit=1)
            replay_actor = replay_report["sim"]["players"][0]
            replay_dps = replay_actor["collected_data"]["dps"]["mean"]
            actions = cast_events(replay_actor)
            if actions and abs(replay_dps - highest["metric"]) <= 0.01:
                detail.update(sequence=actions, sequenceKind="highest", sequenceDps=replay_dps)
        except SimulationCancelled:
            raise
        except EngineError:
            pass
    base = next(entry for entry in ranked if entry["id"] == "current")
    ranked.sort(key=lambda entry: entry.get(metric, -1), reverse=True)
    return {"baseline": {**base, "name": "当前天赋"}, "plans": [], "weights": {}, "weightErrors": {},
            "talents": ranked, "details": detail}, report, stderr


def burst_casts(report, spec):
    data = report["sim"]["players"][0].get("collected_data", {})
    return [
        {"id": row["id"], "name": row.get("spell_name") or row["name"], "time": row["time"], "target": row.get("target")}
        for row in data.get("action_sequence", [])
        if row.get("id") and row.get("name") in BURST.get(spec, ()) and not row.get("queue_failed")
    ]


def plan_scenario(script, settings, character, apl, working, execute, on_progress):
    scene = settings["scenario"]
    spec = (character.actor, character.options["spec"])
    base = "\n".join(line for line in script.splitlines()
                     if not line.startswith(("profileset.", "actions", "apl_variable."))) + "\n"
    if not any(line.startswith("actions=") for line in apl):
        if on_progress:
            on_progress({"stage": "读取当前专精动作表"})
        execute(with_iterations(base, 1) + "\n".join(apl) + "\nsave_actions=actions.simc\n",
                thread_limit=1, track=False)
        default = parse_apl((working / "actions.simc").read_text(encoding="utf-8-sig"))
        overrides = {line.partition("=")[0] for line in apl}
        apl = [line for line in default if line.partition("=")[0] not in overrides] + apl

    choices = []
    seen = set()
    for strategy in strategies(scene, spec):
        variant = tuple(apply_strategy(apl, spec, scene, strategy))
        if variant not in seen:
            choices.append((strategy, variant))
            seen.add(variant)
    offset = SCREEN_ITERATIONS * len(choices) if len(choices) > 1 else 0
    total = offset + settings["assignedIterations"]
    settings["workIterations"] = total
    if on_progress:
        on_progress({"stage": "筛选爆发时间轴" if offset else "应用场景动作表", "completed": 0, "total": total})
    trials = []
    failed = None
    winner, winner_casts = choices[0], []
    if offset:
        seed = randbits(32) + 1
        best = -1
        for index, candidate in enumerate(choices):
            strategy, variant = candidate
            key, label, _, _ = strategy
            stage = f"筛选爆发（{index + 1}/{len(choices)}）{label}"
            if on_progress:
                on_progress({"stage": stage, "completed": index * SCREEN_ITERATIONS})
            prepared = with_iterations(base, SCREEN_ITERATIONS) + "\n".join(variant)
            try:
                report, stdout, _ = execute(prepared + f"\nseed={seed}\ndeterministic=1\nreport_details=1\n",
                                            offset=index * SCREEN_ITERATIONS, stage=stage)
            except EngineCrash as error:
                failed = error
                trials.append({"key": key, "name": label, "failure": "SimC 在试跑时异常退出。"})
                continue
            result = engine_result(report, [], (), stdout, scene=scene)["baseline"]
            trials.append({"key": key, "name": label, **{field: result[field] for field in ("dps", "priorityDps", "error", "priorityError", "iterations")}})
            if result[score_key(scene)] > best:
                best, winner = result[score_key(scene)], candidate
                winner_casts = burst_casts(report, spec)
        if best < 0 and failed:
            raise failed

    strategy, apl = winner
    key, label, _, _ = strategy
    if on_progress:
        on_progress({"stage": "使用选定爆发时间轴正式复测", "completed": offset})
    script = "\n".join(line for line in script.splitlines()
                       if not line.startswith(("actions", "apl_variable."))) + "\n"
    retest_seed = randbits(32) + 1
    if offset and retest_seed == seed:
        retest_seed += 1
    script += "\n".join(apl) + f"\nseed={retest_seed}\n"
    ranking = sorted((row for row in trials if not row.get("failure")),
                     key=lambda row: row[score_key(scene)], reverse=True)
    error_field = "priorityError" if scene["objective"] == "priority" else "error"
    close = []
    if ranking and ranking[0][error_field] is not None:
        first = ranking[0]
        score = score_key(scene)
        close = [row["key"] for row in ranking[1:] if row[error_field] is not None and
                 first[score] - row[score] <= (first[error_field] ** 2 + row[error_field] ** 2) ** 0.5]
    result = {"selected": key, "name": label, "screeningIterations": offset, "trials": trials,
              "sampleCasts": winner_casts, "castSource": "筛选阶段施法样本", "closeTrials": close}
    return script, list(apl), offset, result


def run_simulation(payload, executable=None, *, prepared=None, cancelled=None, threads=2,
                   heartbeat_timeout=HEARTBEAT_TIMEOUT, on_progress=None, process_scope=None):
    script, character, settings, plans, apl = prepared if prepared is not None else build_input(payload)
    engine = engine_path(executable)
    threads = min(threads, os.cpu_count() or 1)
    started = time.monotonic()
    engine_retries = 0
    scene = settings.get("scenario")
    with tempfile.TemporaryDirectory(prefix="mythic-gear-") as directory:
        working = Path(directory)
        base, remainder = divmod(settings["assignedIterations"], len(plans) + 1)
        plan_iterations = [base + (index < remainder) for index in range(len(plans) + 1)]

        def execute(configured, *, offset=0, stage=None, thread_limit=None, track=True):
            nonlocal engine_retries
            def on_output(chunk):
                for event in progress_events(chunk, offset, plan_iterations, scaling=bool(settings.get("stats"))):
                    on_progress({**event, "stage": stage or event["stage"]})

            callback = on_output if track and on_progress and (stage or not settings.get("loadouts")) else None
            limit = min(threads, thread_limit or threads)
            try:
                return execute_simc(engine, configured, working, limit,
                                    heartbeat_timeout, cancelled, callback, process_scope)
            except EngineCrash:
                if scene is None or limit == 1:
                    raise
                engine_retries += 1
                if on_progress:
                    on_progress({"stage": "SimC 异常退出，正在用单线程重试", "completed": offset})
                return execute_simc(engine, configured, working, 1, heartbeat_timeout, cancelled, callback, process_scope)

        try:
            offset, strategy = 0, None
            if scene is not None:
                script, apl, offset, strategy = plan_scenario(script, settings, character, apl, working, execute, on_progress)
            if settings.get("loadouts"):
                result, report, stderr = run_quick(script, settings, execute, on_progress, offset=offset)
            else:
                report, stdout, stderr = execute(script, offset=offset)
            if payload.get("mode") == "apl":
                result = {"actions": (working / "actions.simc").read_text(encoding="utf-8-sig")}
            elif not settings.get("loadouts"):
                result = engine_result(report, plans, settings.get("stats", ()), stdout, scene=scene)
            if strategy is not None:
                casts = burst_casts(report, (character.actor, character.options["spec"]))
                if casts:
                    strategy.update(sampleCasts=casts, castSource="正式复测样本" if settings.get("loadouts") else "当前装备的正式复测样本")
                strategy["engineRetries"] = engine_retries
                result["strategy"] = strategy
        except (ValueError, OSError, TypeError, KeyError, AttributeError) as error:
            raise EngineError("无法解析该 SimC 构建的模拟报告。") from error
    engine_info = {key: report.get(key) for key in ("version", "git_revision", "build_date", "build_time")}
    engine_info["dbc"] = report.get("sim", {}).get("options", {}).get("dbc")
    warnings = stderr.decode("utf-8", errors="replace").strip()[:2400]
    return {**result, "character": character.summary(), "settings": {**settings, "threads": threads},
            "elapsedSeconds": round(time.monotonic() - started, 2), "warnings": warnings,
            "engine": engine_info,
            "apl": "\n".join(apl)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("request", type=Path, help="JSON 请求文件，格式与网页 API 相同")
    parser.add_argument("--simc", help="SimC CLI 的完整路径，默认读取 SIMC_PATH 或 PATH")
    arguments = parser.parse_args()
    try:
        payload = json.loads(arguments.request.read_text(encoding="utf-8-sig"))
        if not isinstance(payload, dict):
            raise ValueError("请求文件必须包含 JSON 对象。")
        print(json.dumps(run_simulation(payload, arguments.simc), ensure_ascii=True, indent=2))
    except (OSError, ValueError, EngineError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
