import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const code=await readFile(new URL('../public/assets/site.js',import.meta.url),'utf8');
function element(props={}){return {textContent:'',value:'',children:[],handlers:{},style:{setProperty(){}},classList:{classes:new Set(),toggle(c){if(this.classes.has(c)){this.classes.delete(c);return false;}this.classes.add(c);return true;},contains(c){return this.classes.has(c)},remove(c){this.classes.delete(c)}},attrs:{},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,v){this.handlers[k]=v;},append(...items){this.children.push(...items)},replaceChildren(...items){this.children=items},focus(){},...props}}
const ids=Object.fromEntries(['vehicle','target','price','distance','fuel','economy','idle','savedFuel','savedCost','chart','recommendation'].map(id=>[id,element()]));
Object.assign(ids.vehicle,{value:'0'});Object.assign(ids.target,{value:'.25'});Object.assign(ids.price,{valueAsNumber:90});
const menu=element(),nav=element(),status=element(),download=element(),submit=element();let reset=false;
const form=element({dataset:{endpoint:''},querySelector:()=>submit,reset(){reset=true},reportValidity:()=>true});
let network='success';const selectors={'.menu-toggle':menu,'#main-nav':nav,'[data-demo]':element(),'#contact-form':form,'#form-status':status,'#download-enquiry':download};
const doc={querySelector:s=>selectors[s]||null,getElementById:id=>ids[id],createElement:()=>element(),addEventListener(){}};
const ctx={document:doc,URL,Blob,setTimeout,FormData:class{get(k){return k}},fetch:async()=>({ok:network==='success'})};
vm.runInNewContext(code,ctx);
assert.equal(ids.distance.textContent,'240 km');assert.equal(ids.economy.textContent,'3.75 km/L');assert.equal(ids.chart.children.length,6);
ids.vehicle.value='1';ids.vehicle.handlers.input();assert.equal(ids.distance.textContent,'185 km');
ids.target.value='.5';ids.target.handlers.input();assert.equal(ids.savedFuel.textContent,'1.12 L');ids.price.valueAsNumber=100;ids.price.handlers.input();assert.equal(ids.savedCost.textContent,'₹111.67');ids.price.valueAsNumber=0;ids.price.handlers.input();assert.equal(ids.savedCost.textContent,'Enter a valid price');
menu.handlers.click();assert.equal(menu.attrs['aria-expanded'],'true');menu.handlers.click();assert.equal(menu.attrs['aria-expanded'],'false');
await form.handlers.submit({preventDefault(){}});assert.match(status.textContent,/not yet been configured/);
// Reinitialize in a separate VM with endpoint configured; mock the external service rather than send data.
form.dataset.endpoint='https://example.test/form';vm.runInNewContext(code,{...ctx});
await form.handlers.submit({preventDefault(){}});assert.match(status.textContent,/has been submitted/);assert.equal(reset,true);
network='error';await form.handlers.submit({preventDefault(){}});assert.match(status.textContent,/could not be confirmed/);assert.equal(submit.disabled,false);
console.log('Simulated calculations, menu handlers, unconfigured form and mocked external form success/error passed.');
