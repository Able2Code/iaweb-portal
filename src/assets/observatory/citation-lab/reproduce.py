"""IAWEB-LAB-002. Offline, controlled metadata checks, not a detector or model benchmark."""
import csv, json, re, unicodedata
from collections import Counter
from pathlib import Path
ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'generated'
OUT.mkdir(exist_ok=True)

def normalize(x):
    return ' '.join(unicodedata.normalize('NFKC', x).casefold().split())

def doi_key(x):
    return re.sub(r'^(https?://(?:dx\.)?doi\.org/|doi:\s*)', '', x.strip(), flags=re.I).lower()

registry = json.loads((ROOT / 'registry.json').read_text(encoding='utf-8'))
cases = json.loads((ROOT / 'cases.json').read_text(encoding='utf-8'))
index = {doi_key(r['doi']): r for r in registry}
assert len(index) == len(registry)

def check(c):
    key = doi_key(c['doi'])
    if not key:
        return 'incomplete', ['doi']
    if key not in index:
        return 'not_in_snapshot', ['doi']
    r = index[key]
    fields = ('title', 'first_author', 'year')
    different = [f for f in fields if c.get(f) not in ('', None) and normalize(str(c[f])) != normalize(str(r[f]))]
    missing = [f for f in fields if c.get(f) in ('', None)]
    return ('conflict', different) if different else ('incomplete', missing) if missing else ('match', [])

rows = []
for c in cases:
    status, fields = check(c)
    rows.append({'id': c['id'], 'scenario': c['scenario'], 'doi': c['doi'], 'doi_in_snapshot': doi_key(c['doi']) in index, 'status': status, 'fields': ';'.join(fields), 'expected': c['expected']})
assert all(r['status'] == r['expected'] for r in rows)
summary = dict(Counter(r['status'] for r in rows))
result = {'report_id':'IAWEB-LAB-002','fixture_kind':'controlled mutations of manually transcribed public metadata', 'registry_size':len(registry),'rows':rows,'counts':summary,'doi_only_accepts':sum(r['doi_in_snapshot'] for r in rows),'doi_only_accepts_nonmatches':sum(r['doi_in_snapshot'] and r['status']!='match' for r in rows)}
(OUT/'results.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
with (OUT/'results.csv').open('w', encoding='utf-8', newline='') as f:
    w=csv.DictWriter(f, fieldnames=rows[0]);w.writeheader();w.writerows(rows)
print(json.dumps({k:v for k,v in result.items() if k!='rows'}, indent=2))
