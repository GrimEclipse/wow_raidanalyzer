"""Refresh all Season 2 demos from completed, public WCL logs."""
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from analyzer_core.wcl_api import WclClient
from analyzer_core.mythic_dungeon_export import export, METADATA_QUERY

DUNGEONS = [
    (12993, 'altar_of_fangs', '毒牙祭坛'),
    (12825, 'den_of_nalorakk', '纳罗拉克的洞穴'),
    (61762, 'kings_rest', '诸王之眠'),
    (12813, 'murder_row', '密谋小径'),
    (112521, 'ruby_life_pools', '红玉新生法池'),
    (61877, 'temple_of_sethraliss', '塞塔里斯神庙'),
    (12859, 'blinding_vale', '夺目谷'),
    (12923, 'voidscar_arena', '虚空之痕竞技场'),
]
QUERY = '''query($id:Int!) { worldData { encounter(id:$id) {
    name fightRankings(partition:1, leaderboard:LogsOnly)
    leaderboard: fightRankings(partition:1)
} } }'''

def main():
    client = WclClient()
    path = ROOT / 'assets/samples/mythic_dungeon_manifest.json'
    manifest = json.loads(path.read_text(encoding='utf-8'))
    historical = [s for s in manifest['samples'] if s.get('season', 1) == 1]
    samples = []
    for encounter, key, name in DUNGEONS:
        ranked = client.graphql_data(QUERY, {'id':encounter})['worldData']['encounter']
        rows = sorted(ranked['fightRankings']['rankings'], key=lambda r: (-r['bracketData'], -r.get('score', 0)))
        leaderboard_level = max((r['bracketData'] for r in ranked['leaderboard']['rankings']), default=0)
        for row in rows:
            code, fight_id = row['report']['code'], row['report']['fightID']
            report = client.graphql(METADATA_QUERY, {'code':code, 'fightIDs':[fight_id]})
            fight = next(f for f in report['fights'] if f['id'] == fight_id)
            if report.get('visibility') != 'public' or not fight.get('kill') or report['zone']['id'] != 55:
                continue
            output = ROOT / f'assets/samples/mythic_dungeon_s2_{key}_{code}_fight{fight_id}.json'
            print(f'Export {key} +{fight["keystoneLevel"]} (leaderboard +{leaderboard_level})', flush=True)
            aliases = [ranked['name']]
            if key == 'kings_rest':
                aliases.append("Kings' Rest")
            if output.exists():
                doc = json.loads(output.read_text(encoding='utf-8'))
            else:
                doc = export(code, fight_id, output, key, config={'key':key, 'officialNameZh':name, 'aliases':aliases}, observed_skills=True, expected_zone_id=55)
            doc['dungeon']['season'] = 2
            output.write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf-8')
            samples.append({'key':'s2_'+key, 'name':doc['dungeon']['name'], 'nameZh':name,
                'season':2, 'keystoneLevel':doc['dungeon']['keystoneLevel'], 'completed':True,
                'duration':doc['dungeon']['keystoneTime'], 'reportCode':code, 'fightId':fight_id,
                'selectionPolicy':'highest-ranked-readable-public', 'skillSelection':'needs-review',
                'leaderboardLevel':leaderboard_level, 'file':'/assets/samples/'+output.name})
            break
        else:
            raise RuntimeError(f'No public completed log for {key}')
    manifest.update(samples=samples+historical, defaultSampleKey=samples[0]['key'],
        selectionRule='S2: highest-ranked readable completed public log; S1: historical samples',
        updatedAt=datetime.now(timezone.utc).isoformat())
    path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(samples,ensure_ascii=False),flush=True)

if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    main()
