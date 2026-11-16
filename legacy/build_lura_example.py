"""Regenerate the explicitly selected historical L'ura example."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from analyzer_core.analysis_scope import single_fight_scope
from analyzer_core.catalog import find_boss
from boss_plugins.march_on_queldanas.midnight_falls import analyze


def main():
    code, fight_id = '83zAJ9QtNHWDfqxY', 12
    path = ROOT / 'legacy/assets/reports/lura_83zAJ9QtNHWDfqxY_fight12.json'
    entry = find_boss('12.0', 'march_on_queldanas', 'midnight_falls')
    with single_fight_scope(code, fight_id):
        result = analyze(code, output_path=path, catalog_entry=entry)
    pulls = result['data']['page1_wipeAnalysis']
    assert len(pulls) == 1 and pulls[0]['reportID'] == code and pulls[0]['fightID'] == fight_id
    result['meta']['demo'] = {'reportCode': code, 'fightID': fight_id, 'precomputed': True}
    path.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Built legacy Lura example: {code} / Fight {fight_id}')


if __name__ == '__main__':
    main()
