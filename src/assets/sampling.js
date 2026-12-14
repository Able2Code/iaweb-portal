/* Exact hypergeometric detection probability, evaluated stably in floating point. No network. */
(function(root){
 'use strict';
 function probability(N,K,n){
  if(![N,K,n].every(Number.isSafeInteger)||N<1||N>1000000||K<0||K>N||n<0||n>N)return null;
  if(K===0||n===0)return 0;
  if(n>N-K)return 1;
  // P(no detection) = product_i (1 - K/(N-i)), or equivalently swap n and K.
  const steps=Math.min(K,n), excluded=Math.max(K,n);
  let log=0;
  for(let i=0;i<steps;i++)log+=Math.log1p(-excluded/(N-i));
  return -Math.expm1(log);
 }
 function decimalFraction(value){
  const [mantissa,exponent='0']=String(value).split('e');
  const [whole,fraction='']=mantissa.split('.');
  const power=Number(exponent)-fraction.length;
  const coefficient=BigInt(whole+fraction);
  return power>=0?[coefficient*10n**BigInt(power),1n]:[coefficient,10n**BigInt(-power)];
 }
 function needed(N,K,target){
  if(probability(N,K,0)===null||typeof target!=='number'||!Number.isFinite(target)||target<0||target>1)return null;
  if(target===0)return 0;
  if(K===0)return null;
  if(target===1)return N-K+1;
  let lo=0,hi=N-K+1;
  // Compare miss probability in log space to avoid rounding very high probabilities to 1.
  const limit=Math.log1p(-target);
  const meets=n=>{
   if(n>N-K)return true;
   const steps=Math.min(K,n), excluded=Math.max(K,n);let log=0;
   for(let i=0;i<steps;i++)log+=Math.log1p(-excluded/(N-i));
   if(Math.abs(log-limit)>1e-12*(1+Math.abs(limit)))return log<limit;
   // At an equality/rounding boundary, compare exact rational products.
   const [targetNum,targetDen]=decimalFraction(target);
   let numerator=1n,denominator=1n;
   for(let i=0;i<steps;i++){numerator*=BigInt(N-excluded-i);denominator*=BigInt(N-i);}
   return numerator*targetDen<=denominator*(targetDen-targetNum);
  };
  while(lo<hi){const mid=Math.floor((lo+hi)/2);if(meets(mid))hi=mid;else lo=mid+1;}
  return lo;
 }
 if(typeof module==='object'&&module.exports)module.exports={probability,needed};
 if(typeof document==='undefined')return;
 const form=document.querySelector('[data-sampling]');if(!form)return;
 const $=id=>document.getElementById('sample-'+id);
 const integerFmt=new Intl.NumberFormat(document.documentElement.lang);
 const percentageFmt=new Intl.NumberFormat(document.documentElement.lang,{style:'percent',maximumFractionDigits:4});
 const update=()=>{
  const [N,K,n,target]=['population','defective','size','target'].map(k=>$(k).value.trim()===''?NaN:Number($(k).value));
  const p=probability(N,K,n);
  if(p===null||!Number.isFinite(target)||target<0||target>100||Math.abs(target*100-Math.round(target*100))>1e-8){$('probability').textContent='—';$('needed').textContent='—';$('status').textContent=form.dataset.invalid;return;}
  $('probability').textContent=percentageFmt.format(p);
  const min=needed(N,K,Math.round(target*100)/10000);
  $('needed').textContent=min===null?form.dataset.impossible:integerFmt.format(min);
  $('status').textContent='';
 };
 form.addEventListener('submit',ev=>{ev.preventDefault();update();});
 form.addEventListener('input',update);update();
})(typeof globalThis==='undefined'?this:globalThis);
