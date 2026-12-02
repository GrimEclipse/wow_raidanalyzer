"""Compile validated encounter windows and burst timing rules for SimC."""

from collections import defaultdict
from math import isfinite
import re


EVENT_TYPES = {
    "movement": "持续移动",
    "vulnerability": "主 Boss 易伤",
    "adds": "召唤短命 Add",
    "vulnerableAdd": "召唤易伤 Add",
    "absence": "主 Boss 消失",
}
MAX_EVENTS = 12
MAX_OCCURRENCES = 160
SCREEN_ITERATIONS = 120
BURST = {
    ("deathknight", "blood"): {"dancing_rune_weapon"},
    ("deathknight", "frost"): {"pillar_of_frost", "breath_of_sindragosa"},
    ("deathknight", "unholy"): {"dark_transformation", "army_of_the_dead", "apocalypse"},
    ("demonhunter", "havoc"): {"metamorphosis"},
    ("demonhunter", "vengeance"): {"metamorphosis"},
    ("demonhunter", "devourer"): {"void_metamorphosis", "metamorphosis"},
    ("mage", "arcane"): {"arcane_surge"},
    ("mage", "fire"): {"combustion"},
    ("mage", "frost"): {"icy_veins"},
    ("druid", "balance"): {"celestial_alignment", "incarnation", "incarnation_chosen_of_elune", "ca_inc"},
    ("druid", "feral"): {"berserk", "incarnation", "incarnation_king_of_the_jungle"},
    ("druid", "guardian"): {"berserk", "incarnation", "incarnation_guardian_of_ursoc"},
    ("evoker", "devastation"): {"dragonrage"},
    ("evoker", "augmentation"): {"breath_of_eons"},
    ("hunter", "beast_mastery"): {"bestial_wrath", "call_of_the_wild"},
    ("hunter", "marksmanship"): {"trueshot"},
    ("hunter", "survival"): {"coordinated_assault", "spearhead"},
    ("monk", "brewmaster"): {"invoke_niuzao_the_black_ox", "weapons_of_order"},
    ("monk", "windwalker"): {"invoke_xuen_the_white_tiger", "storm_earth_and_fire", "serenity"},
    ("paladin", "retribution"): {"avenging_wrath", "crusade", "radiant_glory"},
    ("paladin", "protection"): {"avenging_wrath", "sentinel"},
    ("priest", "shadow"): {"void_eruption", "dark_ascension", "power_infusion"},
    ("rogue", "assassination"): {"deathmark", "kingsbane"},
    ("rogue", "outlaw"): {"adrenaline_rush"},
    ("rogue", "subtlety"): {"shadow_blades", "shadow_dance"},
    ("shaman", "elemental"): {"ascendance", "fire_elemental", "storm_elemental"},
    ("shaman", "enhancement"): {"ascendance", "feral_spirit", "doom_winds"},
    ("warlock", "affliction"): {"summon_darkglare", "soul_rot"},
    ("warlock", "demonology"): {"summon_demonic_tyrant"},
    ("warlock", "destruction"): {"summon_infernal"},
    ("warrior", "arms"): {"avatar", "colossus_smash", "warbreaker"},
    ("warrior", "fury"): {"avatar", "recklessness"},
    ("warrior", "protection"): {"avatar"},
}
ATTACKS = {
    ("mage", "arcane"): set("arcane_blast arcane_missiles arcane_barrage arcane_orb arcane_pulse arcane_explosion arcane_surge touch_of_the_magi supernova nether_tempest shifting_power frostbolt ice_nova".split()),
    ("druid", "balance"): set("wrath starfire moonfire sunfire starsurge starfall".split()),
}
ACTION = re.compile(r"(actions(?:\.[a-z0-9_]+)?\+?=)/?([a-z0-9_]+)(?:,(.*))?$")


def field(row, key, title, minimum, maximum):
    value = row.get(key)
    if type(value) not in (int, float) or not minimum <= value <= maximum or not isfinite(value):
        raise ValueError(f"{title}必须在 {minimum} 至 {maximum} 之间。")
    return round(value, 3)


def scenario_settings(settings, duration, targets):
    rows = settings.get("sceneEvents", [])
    objective = settings.get("sceneObjective", "priority")
    if objective not in ("priority", "total") or not isinstance(rows, list) or len(rows) > MAX_EVENTS:
        raise ValueError(f"自定义场景最多支持 {MAX_EVENTS} 条事件，请检查排序指标和事件设置。")
    events, windows = [], []
    for index, row in enumerate(rows, 1):
        kind = row.get("type") if isinstance(row, dict) else None
        if not isinstance(kind, str) or kind not in EVENT_TYPES:
            raise ValueError(f"事件 {index} 的类型无效。")
        title = f"事件 {index} 的"
        start = field(row, "start", title + "首次出现时间", 0, duration - 0.001)
        length = field(row, "duration", title + "持续时间", 0.1, duration)
        interval = field(row, "interval", title + "周期", 0, duration)
        if interval and interval < length:
            raise ValueError(f"事件 {index} 的周期不能短于持续时间。")
        event = {"id": index, "type": kind, "start": start, "duration": length, "interval": interval}
        if kind == "adds":
            count = row.get("count")
            if type(count) is not int or not 1 <= count <= 24:
                raise ValueError(f"事件 {index} 的 Add 数量必须为 1 至 24。")
            event["count"] = count
        if kind in ("vulnerability", "vulnerableAdd"):
            event["bonus"] = field(row, "bonus", title + "易伤百分比", 0.1, 1000)
        if kind == "absence":
            if type(row.get("clearDebuffs")) is not bool:
                raise ValueError(f"请选择事件 {index} 是否清除主 Boss 的负面效果。")
            event["clearDebuffs"] = row["clearDebuffs"]
        events.append(event)
        while start < duration:
            windows.append({**event, "start": start, "end": min(duration, round(start + length, 3))})
            if len(windows) > MAX_OCCURRENCES:
                raise ValueError(f"场景最多支持 {MAX_OCCURRENCES} 个事件窗口，请延长周期或合并事件。")
            if not interval:
                break
            start = round(start + interval, 3)
    windows.sort(key=lambda row: (row["start"], row["id"]))
    for kind in ("absence", "vulnerability"):
        end = -1
        for row in windows:
            if row["type"] != kind:
                continue
            if row["start"] < end:
                raise ValueError(f"请调整重叠的{EVENT_TYPES[kind]}区间。")
            end = row["end"]
    target_changes = defaultdict(int)
    add_seconds = 0
    for row in windows:
        if row["type"] in ("adds", "vulnerableAdd"):
            count = row.get("count", 1)
            target_changes[row["start"]] += count
            target_changes[row["end"]] -= count
            add_seconds += (row["end"] - row["start"]) * count
    active = targets
    for time in sorted(target_changes):
        active += target_changes[time]
        if active > 30:
            raise ValueError("同一时间的 Boss 与 Add 合计不能超过 30 个。")
    return {"events": events, "windows": windows, "objective": objective,
            "hasSecondaryTargets": targets > 1 or bool(target_changes)}, add_seconds / duration


def seconds(value):
    return f"{value:.3f}".rstrip("0").rstrip(".")


def visible_segments(start, end, absences):
    for row in absences:
        if row["end"] <= start or row["start"] >= end:
            continue
        if start < row["start"]:
            yield start, row["start"]
        start = row["end"]
    if start < end:
        yield start, end


def vulnerability_markers(scene):
    windows = scene["windows"]
    absences = [row for row in windows if row["type"] == "absence"]
    for row in windows:
        kind = row["type"]
        if kind not in ("vulnerability", "vulnerableAdd"):
            continue
        start, end = row["start"], row["end"]
        target = "主 Boss" if kind == "vulnerability" else f"易伤 Add（事件 {row['id']}）"
        segments = visible_segments(start, end, absences) if kind == "vulnerability" else [(start, end)]
        for begin, finish in segments:
            if finish > begin:
                yield {"time": begin, "event": "start", "name": "易伤开始", "target": target, "bonus": row["bonus"]}
                yield {"time": finish, "event": "end", "name": "易伤结束", "target": target}


def raid_event_lines(scene):
    windows = scene["windows"]
    absences = [row for row in windows if row["type"] == "absence"]
    groups = defaultdict(list)
    movement = []
    for row in windows:
        kind, start, end = row["type"], row["start"], row["end"]
        if kind == "movement":
            if movement and start <= movement[-1][1]:
                movement[-1][1] = max(movement[-1][1], end)
            else:
                movement.append([start, end])
            continue
        elif kind == "adds":
            event = f"adds,name=Adds{row['id']},count={row['count']},stacked=1"
        elif kind == "vulnerableAdd":
            event = f"adds,name=PriorityAdd{row['id']},count=1,type=add_boss,vulnerable={row['bonus']/100:g}"
        elif kind == "absence":
            event = ("invulnerable,retarget=1,name=BossAway" if row["clearDebuffs"]
                     else "vulnerable,multiplier=-1,name=BossAway")
        else:
            event = f"vulnerable,multiplier={row['bonus']/100:g},name=BossVulnerability{row['id']}"
        segments = visible_segments(start, end, absences) if kind == "vulnerability" else [(start, end)]
        for begin, finish in segments:
            if finish > begin:
                groups[event, seconds(finish - begin)].append(seconds(begin))
    for start, end in movement:
        # Start native movement to interrupt casts, then keep its movement buff up
        # for the requested interval even if movement speed would end the walk early.
        groups["movement,players_only=1,cooldown=1,distance=0.001", "0"].append(seconds(start))
        if end - start > 0.001:
            groups["buff,name=ForcedMovement,buff_name=movement,always_trigger=1",
                   seconds(end - start - 0.001)].append(seconds(start + 0.001))
    for (event, length), times in groups.items():
        yield (f"raid_events+=/{event},timestamps={':'.join(times)},duration={length},"
               f"duration_min={length},duration_max={length}")


def during(windows):
    intervals = [
        f"(time>={seconds(row['start'])}&time<{seconds(row['end'])})"
        for row in windows if row["end"] > row["start"]
    ]
    return "|".join(dict.fromkeys(intervals))


def strategies(scene, spec):
    windows = scene["windows"]
    result = [("default", "默认爆发", "", "")]
    absence = [row for row in windows if row["type"] == "absence"]
    boss = [
        {"start": start, "end": end}
        for row in windows if row["type"] == "vulnerability"
        for start, end in visible_segments(row["start"], row["end"], absence)
    ]
    if boss:
        result.append(("boss", "对齐主 Boss 易伤", during(boss), ""))
        soon = [{"start": max(0, row["start"] - 20), "end": row["start"]} for row in boss]
        if during(soon):
            result.append(("shortHold", "临近易伤时短暂留爆发", f"!({during(soon)})", ""))
    priority = [row for row in windows if row["type"] == "vulnerableAdd"]
    if priority:
        condition = during(priority)
        if spec in ATTACKS:
            result.append(("priorityAdd", "对齐易伤 Add 并转火", condition, condition))
        else:
            result.append(("priorityAdd", "对齐易伤 Add", condition, ""))
    adds = [row for row in windows if row["type"] == "adds"]
    if adds:
        result.append(("adds", "对齐短命 Add 波次", during(adds), ""))
    recovery = [row for row in windows if row["type"] in ("movement", "absence")]
    if recovery:
        result.append(("recovery", "避开移动和消失时段", f"!({during(recovery)})", ""))
    return result


def with_condition(options, condition):
    result, conditions = [], []
    for value in options:
        if value.startswith("if="):
            conditions.append(value[3:])
        else:
            result.append(value)
    conditions.append(condition)
    return [*result, "if=" + "&".join(f"({item})" for item in conditions)]


def apply_strategy(apl, spec, scene, strategy):
    _, _, burst_window, add_window = strategy
    absence = during([row for row in scene["windows"] if row["type"] == "absence" and not row["clearDebuffs"]])
    output = []
    for line in apl:
        match = ACTION.fullmatch(line)
        if not match or match[1].startswith("actions.precombat"):
            output.append(line)
            continue
        key, action, rest = match.groups()
        options = rest.split(",") if rest else []
        if key == "actions=" and absence:
            output.append(f"actions=wait,sec=0.25,if=({absence})&active_enemies<=1")
            key = "actions+="

        def emit(key, options):
            slash = "/" if key.endswith("+=") else ""
            output.append(f"{key}{slash}{action}" + ("," + ",".join(options) if options else ""))

        if burst_window and action in BURST.get(spec, ()):
            guard = burst_window if burst_window.startswith("!(") else f"time<12|({burst_window})|fight_remains<15"
            options = with_condition(options, guard)
        if (absence or add_window) and action in ATTACKS.get(spec, ()):
            switched = [value for value in options if value.partition("=")[0] not in
                        {"target", "target_if", "cycle_targets", "max_cycle_targets"}]
            if add_window:
                add_options = [*switched, "target_if=max:(target.name!=sim.target)*target.debuff.vulnerable.value"]
                emit(key, with_condition(add_options, f"({add_window})&target.name!=sim.target&target.debuff.vulnerable.value>0"))
                if not key.endswith("+="):
                    key = key[:-1] + "+="
            if absence:
                live_options = [*switched, "target_if=max:target.debuff.vulnerable.value"]
                emit(key, with_condition(live_options, f"({absence})&target.debuff.vulnerable.value>=0"))
                if not key.endswith("+="):
                    key = key[:-1] + "+="
                options = with_condition(options, f"!({absence})|target.debuff.vulnerable.value>=0")
        emit(key, options)
    return output
