/* Hypothetical expected counts. Does not detect AI-generated content. */
(function(){
 function simulate(prevalence,recall,fpr){
  if(![prevalence,recall,fpr].every(x=>Number.isFinite(x)&&x>=0&&x<=100))return null;
  const generated=10000*prevalence/100,human=10000-generated;
  const tp=generated*recall/100,fp=human*fpr/100,fn=generated-tp,tn=human-fp;
  return {tp,fp,fn,tn,precision:tp+fp===0?null:tp/(tp+fp)};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={simulate};return;}
 const form=document.querySelector('[data-detector]');if(!form)return;
 const fields=['prevalence','recall','fpr'].map(k=>form.querySelector('#detect-'+k));
 const count=new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:2});
 const percent=new Intl.NumberFormat(document.documentElement.lang,{style:'percent',maximumFractionDigits:2});
 const out=k=>form.querySelector('#detect-'+k);
 function update(){
  const r=fields.some(f=>!f.value.trim()||!f.validity.valid)?null:simulate(...fields.map(f=>f.valueAsNumber));
  for(const k of ['tp','fp','fn','tn'])out(k).textContent=r?count.format(r[k]):'—';
  out('precision').textContent=!r?form.dataset.invalid:r.precision===null?form.dataset.undefined:percent.format(r.precision);
 }
 form.addEventListener('submit',ev=>{ev.preventDefault();update()});form.addEventListener('input',update);form.querySelector('button').addEventListener('click',update);update();
})();
