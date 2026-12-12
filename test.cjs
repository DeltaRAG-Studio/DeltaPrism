// Run with node test.cjs. Exercise locale and preference logic without a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html','utf8');
const storage = new Map();
function boot(languages) {
  const events = {};
  const elements = {};
  const make = () => ({options:[{}],setAttribute(k,v){this[k]=v}});
  for(const [,id] of html.matchAll(/id="([^"]+)"/g)) elements[id]=make();
  const labels = Array.from(html.matchAll(/data-t="([^"]+)"/g),m=>({dataset:{t:m[1]}}));
  const buttons = [make(),make(),make()];
  const root = {dataset:{}};
  const media = {matches:true,addEventListener(k,f){this.update=f}};
  const context = vm.createContext({
    navigator:{languages},matchMedia:()=>media,
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    document:{documentElement:root,getElementById:id=>elements[id],
      querySelectorAll:s=>s==='[data-t]'?labels:buttons,
      querySelector:s=>elements[s]??=make()},
    addEventListener:(k,f)=>events[k]=f
  });
  for(const file of ['locales.js','site.js']) vm.runInContext(fs.readFileSync(file,'utf8'),context);
  events.DOMContentLoaded();
  return {root,media,buttons,labels,elements,events};
}
for(const [tag,lang] of Object.entries({'zh-HK':'zh-TW','zh-Hans':'zh-CN','ja-JP':'ja','de-AT':'de','fr-CA':'fr','es-MX':'es','it-IT':'en'})){
  const {root,labels,elements,buttons}=boot([tag]);
  assert.equal(root.lang,lang);
  assert(labels.every(e=>e.textContent));
  buttons[2].onclick();
  assert.match(elements.strong.textContent,/45/);
}
const {root,media,elements,buttons}=boot(['ko','fr']);
assert.equal(root.lang,'fr');
assert.equal(root.dataset.theme,'dark');
media.matches=false;
media.update();
assert.equal(root.dataset.theme,'light');
buttons[2].onclick();
const change=(key,value)=>elements[key].onchange({target:{value}});
change('language','zh-CN');
assert.match(elements.strong.textContent,/45 天/);
change('theme','dark');
const reload=boot(['de']);
assert.equal(reload.root.lang,'zh-CN');
assert.equal(reload.elements.theme.value,'dark');
change('theme','auto');
change('language','auto');
assert.equal(root.lang,'fr');
assert.equal(root.dataset.theme,'light');
console.log('Preference and translation checks passed');
