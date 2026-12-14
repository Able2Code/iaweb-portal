/* IAWeb AUDIT-001 v1.0: local worksheet, no network requests or persistent storage. */
(function(root){
'use strict';
const protocol='IAWEB-AUDIT-001',version='1.0';
const statuses=['unknown','pass','fail','na'],priorities=['unassigned','urgent','high','medium','low'];
const accessLevels=['public','document','authorized'];
const blank=()=>({status:'unknown',priority:'unassigned',evidence:''});
const str=(s,max)=>typeof s==='string'&&s.length<=max;
function dateValid(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return false;const t=new Date(d+'T00:00:00Z');return Number.isFinite(t.getTime())&&t.toISOString().slice(0,10)===d;}
function validMeta(m){return !!m&&str(m.site,300)&&str(m.date,10)&&str(m.scope,5000)&&str(m.authorization,500)&&accessLevels.includes(m.access);}
function ready(m){return validMeta(m)&&!!m.site.trim()&&dateValid(m.date)&&!!m.scope.trim();}
function evaluate(controls,entries,meta){
 const counts={unknown:0,pass:0,fail:0,na:0},byPriority={unassigned:0,urgent:0,high:0,medium:0,low:0},areas={};let pending=0;
 const rows=controls.map(c=>{
  const r=entries[c.id]||blank();const selected=statuses.includes(r.status)?r.status:'unknown';const evidence=typeof r.evidence==='string'?r.evidence:'';
  const level=accessLevels.indexOf(meta.access);const required=accessLevels.indexOf(c.mode);
  // Non-applicability can be justified without executing a restricted test. It is not a substitute for missing access.
  const permitted=selected==='na'||(level>=required&&(c.mode!=='authorized'||!!meta.authorization.trim()));
  const incomplete=selected!=='unknown'&&(!evidence.trim()||!permitted);
  const effective=incomplete?'unknown':selected;const priority=selected==='fail'&&priorities.includes(r.priority)?r.priority:'unassigned';
  if(incomplete)pending++;counts[effective]++;
  if(effective==='fail')byPriority[priority]++;
  const a=areas[c.area]||(areas[c.area]={unknown:0,pass:0,fail:0,na:0});a[effective]++;
  return {id:c.id,selected_status:selected,effective_status:effective,priority,evidence,pending:incomplete};
 });
 const applicable=controls.length-counts.na,checked=counts.pass+counts.fail;
 return {rows,counts,byPriority,pending,applicable,checked,coverage:applicable?checked/applicable:null,areas};
}
function exportReport(controls,entries,meta,language){
 if(!ready(meta))return null;
 const x=evaluate(controls,entries,meta);
 return {protocol,version,language,scope:{...meta},checks:x.rows,summary:{counts:x.counts,priorities:x.byPriority,pending:x.pending,applicable:x.applicable,checked:x.checked,coverage:x.coverage,areas:x.areas}};
}
function importReport(controls,data){
 if(!data||data.protocol!==protocol||data.version!==version||!['it','en','de','fr','es'].includes(data.language)||!ready(data.scope)||!Array.isArray(data.checks)||data.checks.length!==controls.length)return null;
 const allowed=new Set(controls.map(c=>c.id)),entries=Object.create(null);
 for(const row of data.checks){if(!row||!allowed.has(row.id)||Object.hasOwn(entries,row.id)||!statuses.includes(row.selected_status)||!priorities.includes(row.priority)||!str(row.evidence,4000))return null;
  entries[row.id]={status:row.selected_status,priority:row.selected_status==='fail'?row.priority:'unassigned',evidence:row.evidence};}
 // Do not trust calculated fields in imported files; recompute from the input fields.
 const {site,date,scope,access,authorization}=data.scope;return {meta:{site,date,scope,access,authorization},entries};
}
// Formula injection guard for text imported into spreadsheet applications.
function csvReport(report,controls){
 const header=['protocol','version','language','site','date','scope','access','authorization','id','area','access_mode','selected_status','effective_status','priority','pending','evidence'];
 const quote=v=>{let s=String(v??'');if(/^[\s\uFEFF]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const rows=report.checks.map(r=>{const c=controls.find(c=>c.id===r.id);return [report.protocol,report.version,report.language,report.scope.site,report.scope.date,report.scope.scope,report.scope.access,report.scope.authorization,r.id,c.area,c.mode,r.selected_status,r.effective_status,r.priority,r.pending,r.evidence];});
 return '\uFEFF'+[header,...rows].map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n';
}
const api={protocol,version,statuses,priorities,accessLevels,blank,ready,evaluate,exportReport,importReport,csvReport};
if(typeof module==='object'&&module.exports){module.exports=api;return;}
function init(){const host=document.querySelector('[data-audit]');if(!host)return;
 const q=id=>document.getElementById('audit-'+id);const controls=[...host.querySelectorAll('[data-check]')].map(el=>({id:el.dataset.check,area:el.dataset.area,mode:el.dataset.mode,el}));
 const get=(c,key)=>c.el.querySelector('[data-field="'+key+'"]');const language=document.documentElement.lang;
 const meta=()=>({site:q('site').value,date:q('date').value,scope:q('scope').value,access:q('access').value,authorization:q('authorization').value});
 const entries=()=>Object.fromEntries(controls.map(c=>[c.id,{status:get(c,'status').value,priority:get(c,'priority').value,evidence:get(c,'evidence').value}]));
 const say=s=>{q('message').textContent=s;};
 function refresh(){const m=meta(),r=evaluate(controls,entries(),m);
  for(const key of statuses)q('count-'+key).textContent=r.counts[key];
  q('coverage').textContent=r.coverage===null?host.dataset.noCoverage:new Intl.NumberFormat(language,{style:'percent',maximumFractionDigits:1}).format(r.coverage)+' ('+r.checked+'/'+r.applicable+')';
  q('pending').textContent=r.pending;q('unassigned').textContent=r.byPriority.unassigned;q('urgent').textContent=r.byPriority.urgent;
  for(const [area,v] of Object.entries(r.areas)){const row=q('area-'+area);for(const k of statuses)row.querySelector('[data-result="'+k+'"]').textContent=v[k];}
  for(const c of controls){const row=r.rows.find(x=>x.id===c.id),priority=get(c,'priority');priority.disabled=row.selected_status!=='fail';if(priority.disabled)priority.value='unassigned';c.el.querySelector('[data-pending]').hidden=!row.pending;c.el.dataset.effective=row.effective_status;}
  q('authorization').disabled=m.access!=='authorized';q('export').disabled=q('export-csv').disabled=!ready(m);return r;
 }
 host.addEventListener('input',refresh);host.addEventListener('change',refresh);
 function download(format){const r=exportReport(controls,entries(),meta(),language);if(!r){say(host.dataset.invalid);return;}
  const blob=new Blob([format==='json'?JSON.stringify(r,null,2)+'\n':csvReport(r,controls)],{type:format==='json'?'application/json':'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='IAWEB-AUDIT-001-'+r.scope.date+'.'+format;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);say(host.dataset.exportSuccess);}
 q('export').addEventListener('click',()=>download('json'));q('export-csv').addEventListener('click',()=>download('csv'));
 q('import').addEventListener('change',async()=>{const file=q('import').files[0];if(!file)return;
  try{if(file.size>700000)throw Error('size');const r=importReport(controls,JSON.parse(await file.text()));if(!r)throw Error('format');
   for(const [key,value] of Object.entries(r.meta))q(key).value=value;
   for(const c of controls)for(const key of ['status','priority','evidence'])get(c,key).value=r.entries[c.id][key];refresh();say(host.dataset.importSuccess);
  }catch{say(host.dataset.importError);}finally{q('import').value='';}});
 q('reset').addEventListener('click',()=>{if(!window.confirm(host.dataset.resetConfirm))return;
  for(const id of ['site','date','scope','authorization'])q(id).value='';q('access').value='public';
  for(const c of controls)for(const [key,value] of Object.entries(blank()))get(c,key).value=value;refresh();say('');});
 refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof globalThis==='object'?globalThis:this);
