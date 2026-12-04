"""Live cast timelines for the public kill references in the raid catalog."""

from analyzer_core.catalog import CATALOG_DOCUMENT
from analyzer_core.wcl_api import WclClient


def reference_encounters(report_id: str, fight_id: int) -> list[int]:
    for version in CATALOG_DOCUMENT["versions"]:
        for raid in version["raids"]:
            for boss in raid["bosses"]:
                if any(
                    sample["reportID"] == report_id and sample["fightID"] == fight_id
                    for sample in boss.get("timelineReferences", {}).get("heroic", [])
                ):
                    return boss["encounterIds"]
    return []


def cast_timeline(report_id: str, fight_id: int, encounter_ids: list[int]) -> dict:
    client = WclClient()
    report = client.report_fights(report_id)
    fight = next((fight for fight in report.get("fights", []) if fight["id"] == fight_id), None)
    if not fight or not fight["kill"] or fight["encounterID"] not in encounter_ids or fight["difficulty"] != 4:
        raise ValueError("WCL 记录与手册中的英雄击杀不匹配。")

    start = int(fight["startTime"])
    duration = int(fight["endTime"]) - start
    query = """
    query($code: String!) {
      reportData { report(code: $code) {
        masterData {
          actors { id name }
          abilities { gameID name }
        }
      } }
    }
    """
    master_data = client.graphql(query, {"code": report_id})["masterData"]
    actors = {actor["id"]: actor["name"] for actor in master_data["actors"]}
    abilities = {ability["gameID"]: ability["name"] for ability in master_data["abilities"]}
    events = []
    for event in client.events(report_id, "Casts", fight, hostility_type="Enemies"):
        spell_id = event.get("abilityGameID")
        if event.get("type") == "cast" and spell_id and start <= event["timestamp"] <= fight["endTime"]:
            events.append({
                "timeMs": int(event["timestamp"]) - start,
                "spellID": spell_id,
                "label": abilities.get(spell_id) or f"法术 {spell_id}",
                "sourceName": actors.get(event.get("sourceID"), ""),
                "kind": "cast",
            })
    return {
        "durationMs": duration,
        "events": events,
        "stats": [
            {"label": "战斗时长", "value": f"{duration // 60000}:{duration // 1000 % 60:02d}"},
            {"label": "敌方施法", "value": str(len(events))},
        ],
    }
