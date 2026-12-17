// Run with node test.cjs. Exercise locale and preference logic without a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const storage = new Map();
const ids=Array.from({length:11},(_,i)=>i);
const studyPath=id=>id===0?'experiments/stage0.html':'experiments/exp'+id+'.html';
const hubHtml=fs.readFileSync('experiments/index.html','utf8');
for(const id of ids) assert(hubHtml.includes('href="'+studyPath(id).split('/')[1]+'"'));

function boot(languages, id) {
  const html = fs.readFileSync(id===undefined?'index.html':studyPath(id),'utf8');
  const events = {};
  const elements = {};
  const make = () => ({dataset:{},paused:true,getAttribute(k){return this[k]},options:[{}],setAttribute(k,v){this[k]=v}});
  for(const [,id] of html.matchAll(/id="([^"]+)"/g)) elements[id]=make();
  const labels = Array.from(html.matchAll(/data-t="([^"]+)"/g),m=>({dataset:{t:m[1]}}));
  const buttons = [make(),make(),make()];
  const root = {style:{setProperty(){}},dataset:{experiment:id===undefined?'':String(id)}};
  const media = {matches:true,addEventListener(k,f){this.update=f}};
  const context = vm.createContext({
    location:{hash:""},window:{},clearTimeout,navigator:{languages},matchMedia:()=>media,
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    document:{documentElement:root,getElementById:id=>elements[id],
      querySelectorAll:s=>s==='[data-t]'?labels:s==='#dates button'?buttons:[],
      querySelector:s=>elements[s]??=make()},
    addEventListener:(k,f)=>events[k]=f
  });
  for(const file of ['locales.js','extra.js','demo.js','evidence.js','experiments/catalog.js','site.js']) vm.runInContext(fs.readFileSync(file,'utf8'),context);
  if(id!==undefined) vm.runInContext(fs.readFileSync(html.includes('results.js')?'experiments/results.js':'experiments/studies.js','utf8'),context);
  events.DOMContentLoaded();
  return {root,media,buttons,labels,elements,events};
}
for(const [tag,lang] of Object.entries({'zh-HK':'zh-TW','zh-Hans':'zh-CN','ja-JP':'ja','de-AT':'de','fr-CA':'fr','es-MX':'es','it-IT':'en'})){
  const {root,labels,elements,buttons}=boot([tag]);
  assert.equal(root.lang,lang);
  assert(labels.every(e=>e.textContent));
  assert.equal(elements.families.innerHTML.match(/<i /g).length,4);
  assert(elements.regions.innerHTML.includes('69.44%'));
  elements.latency.onclick();
  assert(elements.scores.innerHTML.includes('P50'));
  elements.quality.onclick();
  assert(elements.scores.innerHTML.includes('nDCG@5'));
  assert.equal(elements.film.src,lang==='zh-CN'?'promo/DeltaRAG-75s.mp4':'promo/DeltaRAG-75s-en.mp4');
  buttons[2].onclick();
  assert.match(elements.answer.textContent,/45/);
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
assert.match(elements.answer.textContent,/45 天/);
change('theme','dark');
const reload=boot(['de']);
assert.equal(reload.root.lang,'zh-CN');
assert.equal(reload.elements.theme.value,'dark');
change('theme','auto');
change('language','auto');
assert.equal(root.lang,'fr');
assert.equal(root.dataset.theme,'light');
console.log('Preference and translation checks passed');
for(const id of ids){
  for(const lang of ['en','zh-CN','zh-TW','de','fr','es','ja']){
    const {elements,labels}=boot([lang],id);
    assert(labels.every(e=>e.textContent));
    for(const key of ['method','finding','limit']) assert(elements[key].textContent);
    assert(elements.analysis.innerHTML.includes('<table>'));
    assert(!elements.analysis.innerHTML.includes('undefined'));
    assert(elements.archive.textContent);
    assert(elements.metrics.innerHTML.includes('<b>'));
    assert(elements.report.href?.endsWith('.md')||fs.readFileSync(studyPath(id),'utf8').includes('id="report" href="https://github.com/'));
  }
}
console.log('77 study variants passed');
for(const file of ['index.html','changelog.html','experiments/index.html',...ids.map(studyPath)]){
  const html=fs.readFileSync(file,'utf8');
  assert(html.includes('mailto:ethan@deltarag.org'));
  if(file.startsWith('experiments/')&&file!=='experiments/index.html') assert.equal(html.split('class="toc"')[1].split('</div>')[0].match(/<a /g).length,5);
  for(const [tag] of html.matchAll(/<a [^>]+>/g)){
    const href=tag.match(/href="([^"]+)"/)?.[1];
    const external=href ? /^https?:/.test(href) : /id="(report|docs)"/.test(tag);
    assert.equal(tag.includes('target="_blank"'),external,tag);
    if(href?.startsWith('mailto:')){
      assert.equal(href,'mailto:ethan@deltarag.org');
      continue;
    }
    if(external) assert(tag.includes('noopener'),tag);
    else {
      const [path,anchor]=href.split('#');
      let dest=path ? require('node:path').resolve(require('node:path').dirname(file),path) : file;
      if(fs.statSync(dest).isDirectory()) dest=require('node:path').join(dest,'index.html');
      assert(fs.existsSync(dest),tag);
      if(anchor) assert(fs.readFileSync(dest,'utf8').includes('id="'+anchor+'"'),tag);
    }
  }
  const nav=html.match(/<nav>(.*?)<\/nav>/)[1];
  assert.equal(nav.match(/<a /g).length,5);
  assert.match(nav,/href="[^"]*#study" data-t="highlights"/);
  assert.match(nav,/href="(?:experiments\/)?index\.html"[^>]*data-t="hub"/);
}
const particleClock=fs.readFileSync('particles.js','utf8');
for (const form of [3,5,9,10]){
  let count=0;
  const surface={dataset:{form},clientWidth:375,clientHeight:175,
    classList:{contains:()=>false},addEventListener(){},
    getContext:()=>({setTransform(){},clearRect(){},beginPath(){},fill(){},moveTo(){},
      arc(x,y,r){assert(Number.isFinite(x+y+r));count++}})};
  vm.runInNewContext(particleClock+fs.readFileSync('objects.js','utf8'),{
    document:{querySelectorAll:()=>[surface],documentElement:{dataset:{}},addEventListener(){}},
    matchMedia:()=>({matches:true,addEventListener(){}}),devicePixelRatio:2,
    cancelAnimationFrame(){},requestAnimationFrame(){assert.fail('reduced motion')},
    IntersectionObserver:class{constructor(cb){cb([{isIntersecting:true}])}observe(){}},
    ResizeObserver:class{observe(){}},MutationObserver:class{observe(){}}
  });
  assert(count>100);
}
console.log('Navigation and static particle checks passed');
const html = fs.readFileSync('index.html','utf8');
const heroMarkup = html.split('<div class="hero">')[1].split('<figure')[0];
assert.equal(heroMarkup.match(/<canvas/g).length,1);
assert(html.includes('github.svg'));
async function checkCopy(mode){
  const button={setAttribute(){},classList:{toggle(){},remove(){}}};
  const status={setAttribute(){}};
  const wrapper={classList:{contains:()=>true},append(){}};
  const code={textContent:'echo ok\n',parentElement:{parentElement:wrapper}};
  let value='',selected=false;
  vm.runInNewContext(fs.readFileSync('interactions.js','utf8'),{
    document:{querySelectorAll:s=>s==='pre code'?[code]:[],createElement:k=>k==='button'?button:status,execCommand:()=>mode==='fallback'},
    navigator:mode==='api'?{clipboard:{writeText:s=>{value=s}}}:{},
    getSelection:()=>({selectAllChildren(){selected=true},removeAllRanges(){selected=false}}),
    messages:{en:{copy:'Copy',copied:'Copied',manual:'Manual'}},root:{lang:'en'},
    MutationObserver:class{observe(){}},window:{},setTimeout(){},clearTimeout(){}
  });
  await button.onclick();
  if(mode==='api') assert.equal(value,'echo ok');
  assert.equal(selected,mode==='manual');
  assert.equal(status.textContent,mode==='manual'?'Manual':'Copied');
}
Promise.all(['api','fallback','manual'].map(checkCopy)).then(()=>console.log('Clipboard checks passed'));
for(const id of ids){
  const page=fs.readFileSync(studyPath(id),'utf8');
  assert.match(page, /aria-controls="study-toc"[\s\S]*?id="study-toc"[\s\S]*?<main>/);
}
{
  let expanded='false',focused=false;
  const events={},panel={addEventListener:(k,f)=>events[k]=f,contains:()=>false};
  const toggle={getAttribute:()=>expanded,setAttribute:(k,v)=>expanded=String(v),focus:()=>focused=true,contains:()=>false};
  vm.runInNewContext(fs.readFileSync('interactions.js','utf8'),{
    document:{querySelectorAll:s=>s==='.toc a'?[{hash:'#scope'}]:[],querySelector:()=>toggle,
      getElementById:()=>panel,addEventListener:(k,f)=>events[k]=f},window:{},addEventListener(){}
  });
  toggle.onclick();
  assert.equal(expanded,'true');
  events.click({target:{closest:()=>true}});
  assert.equal(expanded,'false');
  toggle.onclick();
  events.keydown({key:'Escape'});
  assert.equal(expanded,'false');
  assert(focused);
  toggle.onclick();
  events.pointerdown({target:{}});
  assert.equal(expanded,'false');
}
console.log('Side navigation checks passed');

async function verifyLog(){
  let home=false;
  const versions={querySelectorAll:()=>[]},status={};
  const t={pending:'Pending',latest:'Latest',saved:'Offline'};
  let refresh,source;
  const context=vm.createContext({
    get:id=>id==='versions'?(home?null:versions):id==='latest-release'?(home?versions:null):status,root:{lang:'en'},messages:{en:t},
    URL,AbortController,setTimeout,clearTimeout,addEventListener:(_,fn)=>refresh=fn,
    fetch:async()=>({ok:true,text:async()=>source})
  });
  for(const name of ['snapshot.js','changelog.js'])vm.runInContext(fs.readFileSync(name,'utf8'),context);
  context.renderLog(t);
  const html=versions.innerHTML;
  assert.equal(html.match(/<details /g).length,18);
  assert.deepEqual(html.match(/<details [^>]+ open>/g),['<details id="v0.3.5" open>']);
  assert(html.includes('blob/main/docs/EXP10_RUNTIME.md'));
  source='## [Unreleased]\n- test\n## [0.4.0] - 2027-01-01\n- <img src=x> [bad](javascript:alert)\n## [0.3.3]\n- old';
  await refresh();
  assert(versions.innerHTML.includes('id="v0.4.0" open'));
  assert(!versions.innerHTML.includes('<img')&&!versions.innerHTML.includes('javascript:'));
  source='unavailable';
  await refresh();
  assert.equal(status.textContent,'Offline');
  assert(versions.innerHTML.includes('id="v0.4.0" open'));
  home=true;
  context.renderLog(t);
  assert.equal(versions.innerHTML.match(/<details /g).length,1);
  assert(versions.innerHTML.includes('id="v0.4.0" open'));
  assert(!versions.innerHTML.includes('pending')&&!versions.innerHTML.includes('0.3.3'));
  console.log('Changelog and homepage checks passed');
}
verifyLog();

// Sample the actual drawing code across mobile widths and animation phases.
assert.match(html,/class="landing">[\s\S]*?<header>[\s\S]*?<div class="wave-frame"><canvas[^>]*><\/canvas><\/div>\s*<\/div>\s*<\/div>\s*<main class="home">\s*<figure id="movie">/);
for(const [width,baseHeight,toolbar,safe] of [[320,148,0,0],[390,304,96,34],[430,335,0,34],[844,102,54,21]]){
  const height=baseHeight+toolbar+safe;
  const bins=new Set();
  const ctx={setTransform(){},clearRect(){bins.clear()},beginPath(){},moveTo(){},fill(){},
    arc(x,y){if(x>=0&&x<width&&y>=height-7&&y<=height) bins.add(Math.floor(x/width*8))}};
  const canvas={clientWidth:width,clientHeight:height,parentElement:{clientHeight:baseHeight},closest:()=>({addEventListener(){}}),getContext:()=>ctx};
  class Observer{observe(){}}
  const context=vm.createContext({
    document:{querySelector:()=>canvas,addEventListener(){},documentElement:{dataset:{theme:'dark'}}},
    matchMedia:()=>({matches:false,addEventListener(){}}),devicePixelRatio:2,requestAnimationFrame(cb){context.draw=cb},cancelAnimationFrame(){},
    ResizeObserver:Observer,IntersectionObserver:class extends Observer{constructor(cb){super();cb([{isIntersecting:true}])}},MutationObserver:Observer
  });
  vm.runInContext(particleClock+fs.readFileSync('waves.js','utf8'),context);
  for(let t=0;t<16000;t+=1000){
    context.draw(t);
    assert.equal(bins.size,8,'Bottom edge coverage at '+width+'px, '+t+'ms');
  }
}
console.log('Mobile particle coverage passed');

const pictographs=/[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\uFE0F\u20E3]/u;
for(const file of ['index.html','changelog.html','site.js','style.css','evidence.js','extra.js','locales.js',
  'particles.js','objects.js','waves.js','interactions.js','experiments/studies.js','experiments/index.html',...ids.map(studyPath)]){
  assert(!pictographs.test(fs.readFileSync(file,'utf8')),file);
}
const logTest=vm.createContext({logSnapshot:'',addEventListener(){}});
vm.runInContext(fs.readFileSync('changelog.js','utf8'),logTest);
const entry=logTest.parseLog('## [1.2.3]\n### Added\n- \u{1F680} \u{1F1E9}\u{1F1EA} 1\uFE0F\u20E3 \u2197\uFE0F Fix #12')[0];
assert(!pictographs.test(logTest.logBody(entry.lines)));
assert(logTest.logBody(entry.lines).includes('Fix #12'));
console.log('Icon and remote text checks passed');

// Drive the real particle clock with 90 Hz timestamps, not a wall-clock FPS
// assertion. High frequency pointer input must not force extra layout reads.
{
  const events={};
  let pending, intersect, draws=0, reads=0;
  const canvas={
    clientWidth:400,clientHeight:200,
    getContext:()=>({setTransform(){},clearRect(){draws++}}),
    getBoundingClientRect(){reads++;return {left:0,top:0,width:400,height:200}},
    addEventListener:(name,fn)=>events[name]=fn
  };
  const doc={documentElement:{dataset:{}},addEventListener:(name,fn)=>events[name]=fn};
  const motion={matches:false,addEventListener:(name,fn)=>events[name]=fn};
  class Observer {observe(){}}
  const context=vm.createContext({
    document:doc,devicePixelRatio:2,matchMedia:()=>motion,
    requestAnimationFrame(cb){assert(!pending);pending=cb;return 1},
    cancelAnimationFrame(){pending=null},
    IntersectionObserver:class extends Observer{constructor(cb){super();intersect=cb}},
    ResizeObserver:Observer,MutationObserver:Observer
  });
  vm.runInContext(particleClock,context);
  context.animateParticles(canvas,canvas,()=>{});
  assert(!pending);
  intersect([{isIntersecting:true}]);
  for(let i=0;i<90;i++){
    for(let j=0;j<5;j++)events.pointermove({clientX:i+j,clientY:50,pointerType:'mouse'});
    const callback=pending;
    pending=null;
    callback(i*1000/90);
  }
  assert.equal(draws,90);
  assert.equal(reads,90);
  doc.hidden=true;events.visibilitychange();
  assert(!pending);
  doc.hidden=false;events.visibilitychange();
  assert(pending);
  intersect([{isIntersecting:false}]);
  assert(!pending);
  motion.matches=true;events.change();
  intersect([{isIntersecting:true}]);
  assert.equal(draws,91);
  assert(!pending);
  console.log('Particle clock checks passed');
}
{
  const elements={}, buttons=[0,1,2].map(()=>({setAttribute(){}}));
  let tick;
  const get=id=>elements[id]??={dataset:{},setAttribute(){}};
  const context=vm.createContext({
    get,root:{lang:'zh-CN'},matchMedia:()=>({matches:false}),addEventListener(){},
    document:{querySelectorAll:()=>buttons},
    clearTimeout(){tick=null},setTimeout(fn){tick=fn}
  });
  for(const file of ['locales.js','demo.js']) vm.runInContext(fs.readFileSync(file,'utf8'),context);
  vm.runInContext("inView=true; renderDemo(root.lang,messages[root.lang]); scheduleDemo()",context);
  for(const [page,days] of [[8,30],[12,30],[12,45],[12,30]]){
    assert.equal(get('folio').textContent,page);
    assert.equal(get('term').textContent,days);
    if(tick)tick();
  }
  assert.equal(get('playback').dataset.action,'pause');
  assert.equal(get('folio').textContent,8);
  get('playback').onclick();
  assert.equal(tick,null);
  get('playback').onclick();
  buttons[2].onclick();
  assert.equal(tick,null);
  assert.equal(get('term').textContent,45);
}
console.log('Contract walkthrough checks passed');
{
  const events={},calls=[];
  let intersect,frame;
  const animate=(_,options)=>{calls.push(options.delay);return {cancel(){}}};
  const bar={animate,parentElement:{querySelector:()=>null}};
  const scores={id:'scores',dataset:{},querySelectorAll:()=>[bar,bar,bar]};
  const table={dataset:{},querySelectorAll:()=>[{animate},{animate}]};
  const stat={dataset:{value:'96.44'}};
  const motion={matches:false,addEventListener(_,fn){events.motion=fn}};
  vm.runInNewContext(fs.readFileSync('charts.js','utf8'),{
    document:{documentElement:{lang:'en'},querySelectorAll:()=>[scores,table,stat],addEventListener:(k,f)=>events[k]=f},
    addEventListener:(k,f)=>events[k]=f,window:{IntersectionObserver:true},
    IntersectionObserver:class{constructor(cb){intersect=cb}observe(){}},
    MutationObserver:class{observe(){}},matchMedia:()=>motion,performance:{now:()=>0},
    requestAnimationFrame:cb=>{frame=cb;return 1},cancelAnimationFrame(){}
  });
  events.DOMContentLoaded();
  assert.equal(calls.length,0);
  const show=isIntersecting=>intersect([scores,table,stat].map(target=>({target,isIntersecting})));
  show(true);
  assert.deepEqual(calls,[0,115,230,0,55]);
  frame(1100);
  assert.equal(stat.textContent,'96.44%');
  show(false);show(true);
  assert.equal(calls.length,10);
  motion.matches=true;events.motion();
  show(false);show(true);
  assert.equal(calls.length,10);
  console.log('Chart visibility, replay and reduced-motion checks passed');
}
for(const reduced of [false,true]){
  let start,observe,tick;
  const elements={},get=id=>elements[id]??={dataset:{},setAttribute(){},querySelector:()=>({})};
  const context=vm.createContext({
    get,root:{lang:'zh-CN'},window:{IntersectionObserver:true},
    IntersectionObserver:class{constructor(cb){observe=cb}observe(){}},
    matchMedia:()=>({matches:reduced}),addEventListener:(_,fn)=>start=fn,
    document:{querySelectorAll:()=>[],addEventListener(){}},
    clearTimeout(){tick=null},setTimeout(fn){tick=fn}
  });
  for(const file of ['locales.js','demo.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
  start();
  vm.runInContext('renderDemo(root.lang,messages[root.lang])',context);
  observe([{isIntersecting:true,intersectionRatio:.8}]);
  for(const step of ['0','1','2','3','0']){
    assert.equal(get('demo').dataset.step,step);
    assert.ok(get('focus-title').textContent);
    tick();
  }
  observe([{isIntersecting:false,intersectionRatio:0}]);
  assert.equal(tick,null);
}
console.log('No-click playback passed');
{
  const css = fs.readFileSync('style.css','utf8');
  assert.match(css,/header\{[\s\S]*?position:fixed;top:0;left:0;right:0;/);
  assert.match(css,/\.scroll-stage-sticky\{[\s\S]*?position:sticky;\s*top:var\(--header-h\);/);
  let top = 78, frame, onScroll;
  const vars = {};
  const stage = {
    offsetHeight: 2078,
    getBoundingClientRect: () => ({top}),
    style: {setProperty(k,v){vars[k]=Number(v)}}
  };
  let avgR = 0, count = 0, minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const surface = {
    dataset:{form:9}, clientWidth:900, clientHeight:720,
    closest: s => s === '.scroll-stage' ? stage : null,
    addEventListener(){},
    getContext:()=>({setTransform(){},clearRect(){avgR=0;count=0;minX=Infinity;maxX=-Infinity;minY=Infinity;maxY=-Infinity},
      beginPath(){},fill(){},moveTo(){},
      arc(x,y,r){assert(Number.isFinite(x+y+r));avgR+=r;count++;if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y}})
  };
  const win = {innerHeight: 800, addEventListener(k,f){if(k==='scroll') onScroll=f}};
  vm.runInNewContext(particleClock + fs.readFileSync('objects.js','utf8'),{
    window: win,
    getComputedStyle: () => ({getPropertyValue: () => '78px'}),
    document:{querySelectorAll:()=>[surface],documentElement:{dataset:{}},addEventListener(){}},
    matchMedia:()=>({matches:false,addEventListener(){}}),devicePixelRatio:2,
    cancelAnimationFrame(){},requestAnimationFrame(cb){frame=cb;return 1},
    IntersectionObserver:class{constructor(cb){cb([{isIntersecting:true}])}observe(){}},
    ResizeObserver:class{observe(){}},MutationObserver:class{observe(){}}
  });
  const stepTo = (nextTop, startMs) => {
    top = nextTop;
    onScroll();
    for (let i = 0; i < 30; i++) frame(startMs + i * 32);
    return {p: vars['--p'], stat: vars['--stat-in'], copy: vars['--copy-in'], meanR: avgR / count, spanY: maxY - minY};
  };
  const s0 = stepTo(78, 0);
  const sMid = stepTo(78 - 678, 1000);
  const sEnd = stepTo(78 - 1356, 2000);
  assert(s0.p < 0.02 && s0.stat === 0 && s0.copy === 0);
  assert(sMid.p > 0.45 && sMid.p < 0.55 && sMid.stat === 1);
  assert(sMid.meanR > s0.meanR * 1.1 && sMid.spanY > s0.spanY * 1.25);
  assert(sEnd.p > 0.98 && sEnd.stat === 1 && sEnd.copy === 1);
  console.log('Fixed header and scroll-driven 3D stage checks passed');
}
