// Sends the contact form without leaving the page. Without JavaScript the form posts normally.
document.querySelector('[data-contact]')?.addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.currentTarget,status=form.querySelector('[role=status]'),button=form.querySelector('button');
  button.disabled=true;status.textContent=form.dataset.sending;
  try{
    const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
    const result=await response.json();
    if(!response.ok||!result.success)throw Error('rejected');
    form.reset();status.textContent=form.dataset.sent;
  }catch{status.textContent=form.dataset.error;}
  button.disabled=false;
});
