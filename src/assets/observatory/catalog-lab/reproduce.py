"""IAWEB-LAB-003. Synthetic structured catalog reconciliation and exact sampling probability."""
import csv, json, math, itertools
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'generated'; OUT.mkdir(exist_ok=True)
master=json.loads((ROOT/'master.json').read_text(encoding='utf-8'))
cases=json.loads((ROOT/'cases.json').read_text(encoding='utf-8'))
index={r['sku']:r for r in master};assert len(index)==len(master)
fields=('mass_g','pack_count','accessory_included','warning_code','manufacturer_ref')

def valid(field,value):
    if field in ('mass_g','pack_count'):return type(value) is int and value>0
    if field=='accessory_included':return type(value) is bool
    return type(value) is str and bool(value.strip())

def check(c):
    sku=c['sku'];p=c['published']
    if sku not in index:return 'unmatched_sku',['sku']
    r=index[sku]
    issues=[];missing=[];unknown=[]
    for f in fields:
        value=p.get(f)
        if value is None:missing.append(f);continue
        if not valid(f,value):issues.append(f);continue
        if r[f] is None:unknown.append(f);continue
        if type(value) is not type(r[f]) or value!=r[f]:issues.append(f)
    if issues:return 'conflict',issues
    if missing:return 'incomplete',missing
    if unknown:return 'source_unknown',unknown
    return 'match',[]

rows=[]
for c in cases:
    status,flags=check(c)
    rows.append({'id':c['id'],'sku':c['sku'],'scenario':c['scenario'],'presence_only_pass':all(c['published'].get(f) is not None for f in fields),'status':status,'fields':';'.join(flags),'expected':c['expected']})
assert all(r['status']==r['expected'] for r in rows)

def detect_probability(N,K,n):
    assert 0<=K<=N and 0<=n<=N
    return 1-math.comb(N-K,n)/math.comb(N,n) if n<=N-K else 1.0

# Independent exhaustive cross-check on a small population: 2 faulty records among 10, sample 3.
samples=list(itertools.combinations(range(10),3))
observed=sum(bool({0,1}.intersection(s)) for s in samples)
assert math.isclose(observed/len(samples),detect_probability(10,2,3))
sampling=[{'population':1000,'defective':k,'sample':n,'detect_probability':detect_probability(1000,k,n)} for k in (10,50) for n in (20,50,100,200)]
result={'report_id':'IAWEB-LAB-003','fixture_kind':'synthetic structured catalogue, no actual products','master_size':len(master),'rows':rows,'counts':dict(Counter(r['status'] for r in rows)),'presence_only_accepts':sum(r['presence_only_pass'] for r in rows),'presence_only_accepts_nonmatches':sum(r['presence_only_pass'] and r['status']!='match' for r in rows),'sampling':sampling,'exhaustive_check':{'population':10,'defective':2,'sample':3,'subsets':len(samples),'subsets_with_defect':observed}}
(OUT/'results.json').write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n',encoding='utf-8')
for name,data in [('results',rows),('sampling',sampling)]:
    with (OUT/(name+'.csv')).open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=data[0]);w.writeheader();w.writerows(data)
print(json.dumps({k:v for k,v in result.items() if k!='rows'},indent=2))
