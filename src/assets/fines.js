/* Article 99 arithmetic only. Not a forecast or classification of an operator. */
(function(){
 const rules={prohibited:[35000000,0.07],duties:[15000000,0.03],information:[7500000,0.01]};
 function calculate(kind,size,turnover){
  if(!Object.hasOwn(rules,kind)||!['sme','smc','other'].includes(size)||!Number.isFinite(turnover)||turnover<0||turnover>1e12)return null;
  const [fixed,rate]=rules[kind],variable=turnover*rate,lower=size==='sme'||(size==='smc'&&kind!=='prohibited');
  return {fixed,rate,variable,lower,ceiling:lower?Math.min(fixed,variable):Math.max(fixed,variable)};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={calculate};return;}
 const form=document.querySelector('[data-fines]');if(!form)return;
 const kind=form.querySelector('#fine-kind'),size=form.querySelector('#fine-size'),turnover=form.querySelector('#fine-turnover'),result=form.querySelector('#fine-result'),calculation=form.querySelector('#fine-calculation');
 const money=new Intl.NumberFormat(document.documentElement.lang,{style:'currency',currency:'EUR',maximumFractionDigits:2});
 const percent=new Intl.NumberFormat(document.documentElement.lang,{style:'percent',maximumFractionDigits:2});
 function update(){const r=turnover.value.trim()===''?null:calculate(kind.value,size.value,turnover.valueAsNumber);if(!r||!turnover.validity.valid){result.textContent=form.dataset.invalid;calculation.textContent='';return;}result.textContent=money.format(r.ceiling);calculation.textContent=(r.lower?'min':'max')+'('+money.format(r.fixed)+'; '+percent.format(r.rate)+' × '+money.format(turnover.valueAsNumber)+' = '+money.format(r.variable)+')';}
 form.addEventListener('submit',ev=>{ev.preventDefault();update()});form.addEventListener('input',update);form.addEventListener('change',update);update();
})();
