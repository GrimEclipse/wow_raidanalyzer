"""Regenerate the historical Crown kill used by the archived report and audit."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from analyzer_core.single_fight import analyze_single_fight


def main():
    code, fight_id = 'PAMtmJz8rNywYVQT', 30
    path = ROOT / 'legacy/assets/reports/crown_PAMtmJz8rNywYVQT_fight30.json'
    analyze_single_fight(report_code=code, fight_id=fight_id, output_path=path)
    result = json.loads(path.read_text(encoding='utf-8'))
    pulls = result['data']['page1_wipeAnalysis']
    assert len(pulls) == 1 and pulls[0]['reportID'] == code and pulls[0]['fightID'] == fight_id
    assert pulls[0]['isKill'] and pulls[0]['crownOfTheCosmos']['fieldAudit']
    result['meta']['demo'] = {'reportCode': code, 'fightID': fight_id, 'precomputed': True}
    path.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Built legacy Crown example: {code} / Fight {fight_id}')


if __name__ == '__main__':
    main()
