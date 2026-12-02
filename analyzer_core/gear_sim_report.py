"""Compact projections of SimulationCraft's progress and detailed reports."""

import re


PROGRESS = re.compile(r"^(?P<phase>[^\[]+)\[[^\]]+\]\s*(?P<done>\d+)\s*/\s*(?P<total>\d+)")
NUMBERED_PHASE = re.compile(r"[^:]+:\s*(\d+)\s*/\s*(\d+)")


def progress_events(chunk, offset, plan_iterations, *, scaling=False):
    """Read SimC's CR-delimited CLI progress without guessing progress from time."""
    for line in chunk.splitlines():
        match = PROGRESS.match(line.strip())
        if not match or int(match["total"]) == 0:
            continue
        phase = match["phase"].strip()
        done, total = min(int(match["done"]), int(match["total"])), int(match["total"])
        numbered = NUMBERED_PHASE.fullmatch(phase) if scaling else None
        if numbered:
            index, count = map(int, numbered.groups())
            if 1 <= index <= count:
                stage = "基线模拟" if index == 1 else f"测算属性权重（第 {index - 1} / {count - 1} 项）"
                yield {"completed": (index - 1) * total + done, "total": count * total,
                       "stage": stage, "current": done, "count": total}
                continue
        plan = re.search(r"gear_(\d+)\b", phase)
        if plan and 1 <= int(plan[1]) < len(plan_iterations):
            step = int(plan[1])
            prefix = sum(plan_iterations[:step])
            yield {"completed": offset + prefix + done, "stage": f"装备方案 {step}", "current": done, "count": total}
        elif "Baseline" in phase:
            yield {"completed": offset + done, "stage": "基线模拟", "current": done, "count": total}
        elif "Scaling" in phase:
            yield {"stage": "测算属性权重", "current": done, "count": total}


def cast_events(actor):
    data = actor.get("collected_data", {})
    result = []
    for key in ("action_sequence_precombat", "action_sequence"):
        for row in data.get(key, []):
            if not row.get("id") or row.get("queue_failed"):
                continue
            result.append({"time": row.get("time", 0), "id": row["id"],
                           "name": row.get("spell_name") or row.get("name"), "target": row.get("target"),
                           "resources": row.get("resources", {}),
                           "buffs": [{"id": buff.get("id"), "name": buff.get("name"), "stacks": buff.get("stacks", 1)}
                                     for buff in row.get("buffs", []) if buff.get("id")][:12]})
    return result[:2000]


def detailed_result(actor):
    data = actor.get("collected_data", {})
    damage, buffs, other_buffs = [], [], []
    groups = [(None, actor.get("stats", []))]
    pets = actor.get("stats_pets", {})
    if isinstance(pets, dict):
        groups.extend((name, rows) for name, rows in pets.items() if isinstance(rows, list))
    for owner, rows in groups:
        for row in rows:
            dps = row.get("portion_aps", {}).get("mean", 0)
            if row.get("type") != "damage" or not dps:
                continue
            damage.append({"name": row.get("spell_name") or row.get("name"), "id": row.get("id"),
                           "itemId": row.get("item_id"), "pet": owner, "dps": dps,
                           "casts": row.get("num_executes", {}).get("mean"),
                           "school": row.get("school") or row.get("spell_school")})
    for row in actor.get("buffs", []) + actor.get("buffs_constant", []):
        if not row.get("spell") or not row.get("uptime"):
            continue
        buff = {"name": row.get("spell_name") or row.get("name"), "id": row["spell"],
                "uptime": row["uptime"], "count": row.get("start_count")}
        # SimC normalizes uptime by the buff recipient's active time.
        target = row.get("target")
        if target and target != actor.get("name"):
            buff["target"] = target
            other_buffs.append(buff)
        else:
            buffs.append(buff)
    return {"damage": sorted(damage, key=lambda row: row["dps"], reverse=True)[:50],
            "buffs": sorted(buffs, key=lambda row: row["uptime"], reverse=True)[:60],
            "otherBuffs": sorted(other_buffs, key=lambda row: row["uptime"], reverse=True)[:60],
            "range": {key: data.get("dps", {}).get(key) for key in ("min", "mean", "median", "max")}}
