const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {files,pages,articles,langs,config,indexable}=require('../lib/portal.cjs');
const sources=require('../lib/sources.cjs');
const by=new Map(files.map(f=>['/'+f.file.replace(/index\.html$/,''),f]));
assert.equal(by.size,files.length);
assert.equal(new Set(articles.map(a=>a.id)).size,articles.length);
assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
const privateMode=process.env.IAWEB_PRIVATE==='1';
for(const p of pages){
 assert(by.has(p.url),p.url);assert(p.title,p.url);
 for(const l of langs){const target=pages.find(x=>x.url===p.alternates[l]);assert(target&&target.alternates[p.lang]===p.url,`alternate ${p.url}`);}
 const html=by.get(p.url).content;
 assert(html.includes(`name="robots" content="${indexable(p)?'index,follow':'noindex,follow'}"`));
 assert.equal((html.match(/<h1>/g)||[]).length,1,p.url);
 assert(!html.includes('class="draft"'),p.url);
 assert(!html.includes('>undefined<')&&!html.includes('d="undefined"'),p.url);
 for(const m of html.matchAll(/href="(\/[^"#?]+\/?)"/g)){if(m[1].startsWith('/assets/'))continue;assert(by.has(m[1]),`broken link ${m[1]} from ${p.url}`);}
 if(p.kind==='article'){
  assert.equal(indexable(p),!privateMode);assert(html.includes('id="sources"'));assert(html.includes('id="check"'));assert(html.includes('class="meta"'));assert(p.article.refs.length>=1);
  assert(p.article.refs.every(r=>sources[r]));
  const t=p.article.translations[p.lang];assert(t.details.length>100);assert(t.check.length>=3);assert([t.title,t.intro,t.practice,t.example].every(Boolean));
 }
}
for(const l of langs)assert.equal(new Set(articles.map(a=>a.translations[l].title)).size,articles.length);
const roadmap=fs.readFileSync(path.join(__dirname,'../editorial/roadmap.txt'),'utf8').split(/\r?\n/).filter(x=>x&&!x.startsWith('['));
const planned=roadmap.map(x=>x.split('|')[1]);const authored=new Set(articles.map(a=>a.id));
assert.equal(planned.length,350);assert.equal(new Set(planned).size,350);assert(planned.every(Boolean));
assert(planned.slice(0,200).every(id=>authored.has(id)),'original roadmap incomplete');
assert(articles.every(a=>planned.includes(a.id)),'guide missing from roadmap');
assert(planned.every(id=>authored.has(id)),'extended roadmap incomplete');
assert.equal(articles.length,350);
const dossiers=require('../editorial/dossiers.json');
assert.equal(dossiers.length,10);assert(dossiers.every(g=>g.topics.length===15));
assert.deepEqual(dossiers.flatMap(g=>g.topics).sort(),planned.slice(200).sort());
for(const l of langs){const html=by.get('/'+l+'/dossiers/').content;for(const g of dossiers){assert(g.labels[l]);if(g.topics.some(id=>authored.has(id)))assert(html.includes('id="'+g.id+'"'));for(const id of g.topics.filter(id=>!authored.has(id)))assert(!html.includes('/guide/'+id+'/'));}}
for(const c of require('../lib/cases.cjs')){assert(c.refs.every(r=>sources[r]));assert(authored.has(c.related));for(const l of langs){assert.equal(c.translations[l].length,3);assert(by.get('/'+l+'/cases/').content.includes('id="'+c.id+'"'));}}

const sitemap=by.get('/sitemap.xml').content;
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]).sort();
const expected=(privateMode?[]:['/',...pages.filter(indexable).map(p=>p.url)]).map(u=>config.origin.replace(/\/$/,'')+u).sort();assert.deepEqual(urls,expected);
console.log(`OK: ${articles.length} topics × ${langs.length} languages; ${pages.length+1} HTML pages; ${urls.length} sitemap URLs; roadmap, references, unique titles, links, reciprocal hreflang, H1 and robots.`);
const {calculate}=require('../src/assets/fines.js');
assert.equal(calculate('duties','sme',2e6).ceiling,60000);
assert.equal(calculate('duties','other',800e6).ceiling,24e6);
assert.equal(calculate('duties','smc',100e6).ceiling,3e6);
assert.equal(calculate('prohibited','smc',100e6).ceiling,35e6);
assert(Math.abs(calculate('prohibited','sme',100e6).ceiling-7e6)<1e-6);
assert.equal(calculate('information','sme',100e6).ceiling,1e6);
assert.equal(calculate('information','other',100e6).ceiling,7.5e6);
assert.equal(calculate('information','other',0).ceiling,7.5e6);
assert.equal(calculate('duties','sme',-1),null);
assert.equal(calculate('duties','sme',NaN),null);
assert.equal(calculate('invalid','sme',1),null);
assert.equal(calculate('duties','invalid',1),null);
assert.equal(calculate('duties','sme',1e12+1),null);
const deep=articles.filter(a=>a.deepDive);assert.equal(deep.length,36);
const versions=require('../editorial/deep-dive-versions.json');assert.deepEqual(deep.map(a=>a.id).sort(),Object.keys(versions).sort());
for(const a of deep)for(const l of langs){const html=by.get('/'+l+'/guide/'+a.slug+'/').content;const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.has(m[1]),`broken fragment ${a.id} ${l} ${m[1]}`);assert(html.includes('id="faq"'));for(const b of [...a.deepDive.sections,...a.deepDive.faq])assert(b.translations[l].paragraphs.length&&b.refs.every(r=>sources[r]));if(a.id==='ai-fines'){assert(html.includes('id="fine-tool"'));assert(html.includes('/assets/fines.js'));}}
console.log(`OK: ${deep.length*langs.length} expanded guides, FAQ, section source links, local anchors and Article 99 arithmetic.`);

const {simulate}=require('../src/assets/detector.js');
assert.deepEqual(simulate(10,90,5),{tp:900,fp:450,fn:100,tn:8550,precision:2/3});
assert.deepEqual(simulate(1,90,5),{tp:90,fp:495,fn:10,tn:9405,precision:90/585});
assert.equal(simulate(0,100,0).precision,null);assert.equal(simulate(100,0,100).precision,null);
assert.equal(simulate(100,100,100).precision,1);assert.equal(simulate(0,0,100).precision,0);
assert.equal(simulate(-1,90,5),null);assert.equal(simulate(1,101,5),null);assert.equal(simulate(1,90,NaN),null);assert.equal(simulate('10',90,5),null);
for(const p of [0,0.01,1,10,37.31,100])for(const r of [0,0.01,90,100])for(const f of [0,0.03,5,100]){const x=simulate(p,r,f);assert(Math.abs(x.tp+x.fp+x.fn+x.tn-10000)<1e-8);assert([x.tp,x.fp,x.fn,x.tn].every(v=>v>=0));assert(x.precision===null||(x.precision>=0&&x.precision<=1));}
for(const l of langs){const html=by.get('/'+l+'/guide/detectors/').content;for(const k of ['prevalence','recall','fpr','tp','fp','fn','tn','precision'])assert(html.includes('id="detect-'+k+'"'));assert(html.includes('id="detector-tool"'));assert(html.includes('/assets/detector.js'));assert(by.get('/'+l+'/method/').content.includes('/'+l+'/guide/detectors/'));}
console.log('OK: false-positive simulator, edge cases, conservation of population and links in 5 languages.');

// v0.11 — case status and content regressions
const caseRows=require('../lib/cases.cjs');
assert.equal(new Set(caseRows.map(c=>c.id)).size,caseRows.length);
assert.equal(caseRows.length,9);
for(const l of langs){const html=by.get('/'+l+'/cases/').content;for(const id of ['openai-it','replika-it','accessibe-us'])assert(html.includes('id="'+id+'"'));assert(html.includes('4153/2026'));assert(html.includes('10132048'));}
console.log('OK: 3 new enforcement entries; OpenAI judicial challenge and Replika source present in 5 languages.');

for(const l of langs){const archive=by.get('/'+l+'/cases/').content;assert(archive.includes('id="trustpilot"'));for(const c of caseRows){const a=articles.find(a=>a.id===c.related);const html=by.get('/'+l+'/guide/'+a.slug+'/').content;assert(html.includes('/'+l+'/cases/#'+c.id));}for(const id of ['fake-reviews','italy-consumer-fines'])assert(by.get('/'+l+'/guide/'+id+'/').content.includes('/'+l+'/cases/#trustpilot'));}
console.log('OK: reciprocal article and enforcement case links.');

// v0.12 — technical provenance and procedural outcomes
for(const l of langs){const archive=by.get('/'+l+'/cases/').content;for(const id of ['agcm-hallucinations-2026','temu-cpc-2026','temu-dsa-2026'])assert(archive.includes('id="'+id+'"'));assert(archive.includes('PS12942')&&archive.includes('PS12968')&&archive.includes('PS12973'));const merchant=by.get('/'+l+'/guide/merchant-center/').content;for(const token of ['structured_title','structured_description','trained_algorithmic_media'])assert(merchant.includes(token));const images=by.get('/'+l+'/guide/merchant-images/').content;assert(images.includes('CompositeSynthetic'));const cert=by.get('/'+l+'/guide/fake-certifications/').content;assert(cert.includes('NANDO'));}
console.log('OK: v0.12 source references, Merchant Center attributes, NANDO and three new case entries in all languages.');

// v0.13 — Observatory, dataset integrity and reciprocal links
const obs=require('../lib/observatory.cjs'),crypto=require('node:crypto');
const datasetRoot=path.join(__dirname,'../src/assets/observatory/metadata-lab');
const filehash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
assert.equal(obs.results.report_id,'IAWEB-LAB-001');
assert.equal(obs.results.rows.length,4);assert.equal(new Set(obs.results.rows.map(r=>r.sha256)).size,4);
assert.equal(obs.results.rows[0].decoded_rgb_sha256,obs.results.rows[1].decoded_rgb_sha256);
assert.equal(obs.results.rows[0].decoded_rgb_sha256,obs.results.rows[2].decoded_rgb_sha256);
assert.notEqual(obs.results.rows[0].decoded_rgb_sha256,obs.results.rows[3].decoded_rgb_sha256);
assert.equal(obs.results.rows[1].exif_present,false);
for(const r of obs.results.rows){const f=path.join(datasetRoot,'generated',r.filename);assert.equal(filehash(f),r.sha256);assert.equal(fs.statSync(f).size,r.bytes);}
for(const l of langs){const hub=by.get('/'+l+'/observatory/').content,report=by.get(obs.url(l)).content;assert(hub.includes(obs.url(l)));assert(report.includes('/'+l+'/observatory/'));assert(report.includes('IAWEB-LAB-001'));assert.equal((report.match(/class="lab-result"/g)||[]).length,4);assert(report.includes('id="results"')&&report.includes('id="data"'));assert(by.get('/'+l+'/').content.includes(obs.url(l)));assert(by.get('/'+l+'/method/').content.includes(obs.url(l)));for(const id of ['exif-metadata','c2pa-credentials','web-language-forensics'])assert(by.get('/'+l+'/guide/'+id+'/').content.includes(obs.url(l)));for(const m of report.matchAll(/(?:href|src)="(\/assets\/observatory\/[^"#]+)"/g))assert(fs.existsSync(path.join(__dirname,'../src',m[1])),m[1]);for(const id of ['web-language-forensics','fabricated-news','website-operator-verification','dns-rdap-hosting','c2pa-credentials','exif-metadata','fabricated-citations','comparative-advertising'])assert(by.get('/'+l+'/guide/'+id+'/').content.includes('datetime="2026-12-14"'));}
console.log('OK: 5 Observatory hubs, 5 report pages, data and asset integrity, report links and updated dates.');

// v0.14 — controlled citation/catalogue labs and exact sampling calculator.
const labs=require('../lib/observatory-labs.cjs');
const citation= labs.datasets['citation-audit'],catalog= labs.datasets['catalog-reconciliation'];
assert.deepEqual(citation.counts,{match:3,conflict:5,incomplete:3,not_in_snapshot:1});
assert.equal(citation.rows.length,12);assert.equal(citation.doi_only_accepts,10);assert.equal(citation.doi_only_accepts_nonmatches,7);
assert.deepEqual(catalog.counts,{match:2,conflict:7,incomplete:1,unmatched_sku:1,source_unknown:1});
assert.equal(catalog.rows.length,12);assert.equal(catalog.presence_only_accepts,11);assert.equal(catalog.presence_only_accepts_nonmatches,9);
for(const d of [citation,catalog])assert(d.rows.every(r=>r.status===r.expected));
assert.deepEqual(catalog.exhaustive_check,{population:10,defective:2,sample:3,subsets:120,subsets_with_defect:64});
const {probability,needed}=require('../src/assets/sampling.js');
for(const r of catalog.sampling)assert(Math.abs(probability(r.population,r.defective,r.sample)-r.detect_probability)<1e-12);
assert(Math.abs(probability(10,2,3)-64/120)<1e-12);
assert.equal(probability(0,0,0),null);assert.equal(probability(10,11,0),null);assert.equal(probability(10,2,11),null);assert.equal(probability(10,1,1.5),null);
assert.equal(probability(10,0,10),0);assert.equal(probability(10,10,1),1);assert.equal(probability(10,2,9),1);assert.equal(probability(10,2,0),0);
assert.equal(needed(10,0,0),0);assert.equal(needed(10,0,.95),null);assert.equal(needed(10,2,1),9);assert.equal(needed(10,2,1.1),null);
for(const N of [1,10,100,1000])for(const K of [1,Math.max(1,Math.floor(N/10)),N])for(const target of [.1,.5,.95,.999]){const n=needed(N,K,target);assert(probability(N,K,n)>=target-1e-12);if(n>0)assert(probability(N,K,n-1)<target+1e-12);}
for(const l of langs){const hub=by.get('/'+l+'/observatory/').content;for(const k of labs.kinds){const u=labs.url(l,k),report=by.get(u).content;assert(hub.includes(u));assert(by.get('/'+l+'/').content.includes(u));assert(by.get('/'+l+'/method/').content.includes(u));assert(report.includes(labs.datasets[k].report_id));assert(report.includes('id="results"')&&report.includes('id="data"'));assert(labs.refs[k].every(r=>sources[r]));for(const id of labs.linked[k]){const a=articles.find(a=>a.id===id);assert(report.includes('/'+l+'/guide/'+a.slug+'/'));assert(by.get('/'+l+'/guide/'+a.slug+'/').content.includes(u));}for(const m of report.matchAll(/(?:href|src)="(\/assets\/observatory\/[^"#]+)"/g))assert(fs.existsSync(path.join(__dirname,'../src',m[1])),m[1]);}const r=by.get(labs.url(l,'catalog-reconciliation')).content;assert(r.includes('/assets/sampling.js')&&r.includes('id="sampling-tool"'));for(const id of ['population','defective','size','target','probability','needed','status'])assert(r.includes('id="sample-'+id+'"'));}
console.log('OK: 10 new lab pages, 24 labelled test cases, both controls, sampling formulas, edge cases, minimum sample and reciprocal links.');
// Exact decimal equality cases: floating-point log comparisons alone can overestimate n.
assert.equal(needed(5,2,.9),3);assert.equal(needed(6,2,.8),3);assert.equal(needed(21,2,.5),6);assert.equal(needed(21,2,.9),14);

// v0.15 — documented audit worksheet, access gating and local report round-trip.
const audit=require('../lib/audit.cjs'),auditApi=require('../src/assets/audit.js');
const controls=audit.data.controls,example=require('../src/assets/audit/example.json');
assert.equal(controls.length,24);assert.equal(new Set(controls.map(c=>c.id)).size,24);
for(const a of audit.areas)assert.equal(controls.filter(c=>c.area===a).length,3);
for(const c of controls){assert(c.refs.every(r=>sources[r]));for(const l of langs)assert(c.translations[l].title&&c.translations[l].criterion);}
const m={site:'Fixture',date:'2026-12-14',scope:'Fixture sample',access:'public',authorization:''};
const pick=(status,evidence='',priority='unassigned')=>({status,evidence,priority});
let r=auditApi.evaluate(controls,{},m);assert.deepEqual(r.counts,{unknown:24,pass:0,fail:0,na:0});assert.equal(r.coverage,0);
const entries={I01:pick('pass','ref 1'),I02:pick('pass'),C03:pick('fail','ref 2','urgent'),S02:pick('pass','ref 3'),P01:pick('na','not applicable reason')};
r=auditApi.evaluate(controls,entries,m);assert.deepEqual(r.counts,{unknown:22,pass:1,fail:0,na:1});assert.equal(r.pending,3);assert.equal(r.coverage,1/23);
r=auditApi.evaluate(controls,entries,{...m,access:'document'});assert.deepEqual(r.counts,{unknown:21,pass:1,fail:1,na:1});assert.equal(r.byPriority.urgent,1);assert.equal(r.coverage,2/23);
r=auditApi.evaluate(controls,entries,{...m,access:'authorized'});assert.equal(r.pending,2);assert.equal(r.counts.pass,1);
r=auditApi.evaluate(controls,entries,{...m,access:'authorized',authorization:'scope-A'});assert.equal(r.pending,1);assert.equal(r.counts.pass,2);assert.equal(r.byPriority.urgent,1);
r=auditApi.evaluate(controls,Object.fromEntries(controls.map(c=>[c.id,pick('na','Justified in hypothetical fixture')])),m);assert.equal(r.coverage,null);assert.equal(r.applicable,0);
r=auditApi.evaluate(controls,{I01:pick('fail','ref')},m);assert.equal(r.byPriority.unassigned,1);
assert.equal(auditApi.exportReport(controls,{}, {...m,date:'2026-02-30'},'it'),null);assert.equal(auditApi.exportReport(controls,{}, {...m,site:' '},'it'),null);
let imported=auditApi.importReport(controls,example);assert(imported);assert.deepEqual(auditApi.exportReport(controls,imported.entries,imported.meta,'it'),example);
assert.equal(example.summary.pending,2);assert.equal(example.summary.priorities.urgent,1);assert.deepEqual(example.summary.counts,{unknown:20,pass:2,fail:1,na:1});
const mutated=JSON.parse(JSON.stringify(example));mutated.summary.counts.pass=24;mutated.checks[0].effective_status='fail';imported=auditApi.importReport(controls,mutated);assert.deepEqual(auditApi.exportReport(controls,imported.entries,imported.meta,'it'),example);mutated.checks[0].id=mutated.checks[1].id;assert.equal(auditApi.importReport(controls,mutated),null);assert.equal(auditApi.importReport(controls,{...example,version:'0.0'}),null);
for(const l of langs){const method=audit.url(l),tool=audit.url(l,'audit-worksheet'),methodHtml=by.get(method).content,toolHtml=by.get(tool).content;assert(methodHtml.includes(tool));assert(toolHtml.includes(method));assert(toolHtml.includes('/assets/audit.js'));assert.equal((toolHtml.match(/<fieldset class="audit-check"/g)||[]).length,24);for(const id of audit.linked){assert(methodHtml.includes('/'+l+'/guide/'+id+'/'));assert(by.get('/'+l+'/guide/'+id+'/').content.includes(method));}for(const u of ['/'+l+'/','/'+l+'/observatory/','/'+l+'/method/']){assert(by.get(u).content.includes(method));assert(by.get(u).content.includes(tool));}for(const html of [methodHtml,toolHtml]){const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),m[1]);for(const m of html.matchAll(/(?:href|src)="(\/assets\/audit\/[^"#]+)"/g))assert(fs.existsSync(path.join(__dirname,'../src',m[1])),m[1]);}for(const m of toolHtml.matchAll(/<label for="([^"]+)"/g))assert(toolHtml.includes('id="'+m[1]+'"'));}
console.log('OK: 10 audit pages, 24 controls × 5 locales, evidence and access gating, non-applicability, urgent findings, JSON validation and reciprocal navigation.');
const injection=auditApi.exportReport(controls,{I01:pick('pass','=1+1')},{...m,site:'  @formula'},'it');
const csv=auditApi.csvReport(injection,controls);assert(csv.includes('"\'=1+1"'));assert(csv.includes('"\'  @formula"'));assert.equal(csv.trim().split('\r\n').length,25);

// v0.17 — identity notice on every page and GitHub Pages files.
const identity=require('../lib/identity.cjs');
for(const p of pages){const html=by.get(p.url).content,top=html.slice(html.indexOf('class="top"'),html.indexOf('mast-inner')),n=identity[p.lang];assert(top.includes(n.notice)&&top.includes(n.domains),'identity notice '+p.url);}
assert(by.get('/').content.includes(identity.en.domains));assert(by.has('/404.html'));
assert.equal(by.get('/CNAME').content.trim(),new URL(config.origin).hostname);
console.log('OK: identity notice in the top bar of every page, 404 page and CNAME.');

// v0.18 — no contact page or contact details.
for(const l of langs)assert(!by.has('/'+l+'/contact/')&&by.has('/'+l+'/privacy/'));
assert(![...by.values()].some(f=>/mailto:|info@iaweb\.eu/.test(f.content)));
console.log('OK: no contact page, mail links or form.');
// v0.19 — header search on every localized page; the field has no name, so the term is never sent to the server.
for(const p of pages)assert(by.get(p.url).content.includes(`<form class="site-search" role="search" action="/${p.lang}/guides/" method="get"><input type="search" aria-label=`));
console.log('OK: header search on every page, without transmitted fields.');
