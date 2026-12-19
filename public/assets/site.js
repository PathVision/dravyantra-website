'use strict';
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#main-nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
document.addEventListener('keydown', e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.focus();}});
const demo=document.querySelector('[data-demo]');
if(demo){
 const data=[{distance:240,fuel:64,idle:42,segments:[7,14,8,12,15,8]},{distance:185,fuel:55,idle:67,segments:[8,10,6,13,11,7]},{distance:310,fuel:79,idle:25,segments:[12,17,10,14,16,10]}];
 const $=id=>document.getElementById(id);
 function update(){
  const d=data[Number($('vehicle').value)]||data[0];
  const target=Number($('target').value);const price=$('price').valueAsNumber;const validPrice=Number.isFinite(price)&&price>=1&&price<=500;
  const avoided=(d.idle/60)*2*target;
  $('distance').textContent=d.distance+' km';$('fuel').textContent=d.fuel+' L';$('economy').textContent=(d.distance/d.fuel).toFixed(2)+' km/L';$('idle').textContent=d.idle+' min';
  $('savedFuel').textContent=avoided.toFixed(2)+' L';$('savedCost').textContent=validPrice?'₹'+(avoided*price).toFixed(2):'Enter a valid price';
  $('recommendation').textContent='Review the '+d.idle+' minutes of simulated idling. Determine whether stationary operation was necessary before considering an operational change.';
  $('chart').replaceChildren(...d.segments.map((v,i)=>{const bar=document.createElement('div');bar.className='demo-bar';bar.setAttribute('aria-label','Segment '+(i+1)+': '+v+' litres');const label=document.createElement('span');label.textContent=v+' L';const col=document.createElement('i');col.style.setProperty('--bar',(v/20*100)+'%');const x=document.createElement('span');x.textContent='S'+(i+1);bar.append(label,col,x);return bar;}));
 }
 ['vehicle','price','target'].forEach(id=>$(id).addEventListener('input',update));update();
}
const form=document.querySelector('#contact-form');
if(form){
 const status=document.querySelector('#form-status');const endpoint=form.dataset.endpoint;
 function enquiryText(){const fields=new FormData(form);return ['DravYantra enquiry',...['name','email','organisation','category','message'].map(key=>key+': '+fields.get(key))].join('\n\n');}
 document.querySelector('#download-enquiry').addEventListener('click',()=>{if(!form.reportValidity())return;const url=URL.createObjectURL(new Blob([enquiryText()],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='dravyantra-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Your enquiry was downloaded. Email the file to office@pathvision.in.';});
 form.addEventListener('submit',async e=>{e.preventDefault();if(!endpoint){status.textContent='Online submission has not yet been configured. Please download the enquiry and email office@pathvision.in directly.';return;}let url;try{url=new URL(endpoint);if(url.protocol!=='https:')throw Error();}catch{status.textContent='The enquiry service is not configured correctly. Please use the email address.';return;}
 const submit=form.querySelector('button[type=submit]');submit.disabled=true;status.textContent='Submitting your enquiry…';try{const r=await fetch(url,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw Error();status.textContent='Thank you. Your enquiry has been submitted.';form.reset();}catch{status.textContent='Submission could not be confirmed. Please try again or email us directly.';}finally{submit.disabled=false;}});
}
