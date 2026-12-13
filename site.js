const systemDark = matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;
const get = id => document.getElementById(id);
function read(key, allowed) {
  try {
    const value = localStorage.getItem('delta.' + key);
    if (allowed.includes(value)) return value;
  } catch {}
  return 'auto';
}
let language = read('language', Object.keys(messages));
let theme = read('theme', ['dark','light']);
function locale() {
  if (language !== 'auto') return language;
  for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const base = tag.split('-')[0].toLowerCase();
    if (base === 'zh') return /-Hant|-TW|-HK|-MO/i.test(tag) && !/-Hans/i.test(tag) ? 'zh-TW' : 'zh-CN';
    if (Object.hasOwn(messages,base)) return base;
  }
  return 'en';
}
const themeIcons = {
  dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 14.4A8.7 8.7 0 0 1 9.6 3.4 8.9 8.9 0 1 0 20.6 14.4Z"/></svg>',
  light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.7v2.2M12 19.1v2.2M2.7 12h2.2M19.1 12h2.2M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6"/></svg>'
};
function appearance() {
  root.dataset.theme = theme === 'auto' ? (systemDark.matches ? 'dark' : 'light') : theme;
  if (get('icon')) get('icon').innerHTML = themeIcons[root.dataset.theme] || '';
}
appearance();
root.lang = locale();

// --view-h: 真实可视高度，供首屏和浪高使用。
// 不直接用 svh：iOS 15.4 之前、微信 X5 内核和部分安卓 WebView 不认这个单位，
// 会让整条 min-height 失效（首屏就填不满）。visualViewport 是唯一可信来源，
// 100vh 在 iOS 上取的是「地址栏收起后」的高度，会偏高。
function fitViewport(force) {
  const vv = window.visualViewport;
  if (vv && Math.abs((vv.scale || 1) - 1) > 0.02) return;   // 双指缩放时不动
  if (!force && window.scrollY > 8) return;                 // 滚动中不重排，避免跳动
  const height = Math.round(vv ? vv.height : window.innerHeight);
  if (height > 0) root.style.setProperty('--view-h', height + 'px');
}
fitViewport(true);
addEventListener('resize', () => fitViewport(false));
addEventListener('load', () => fitViewport(true));
if (window.visualViewport) {
  visualViewport.addEventListener('resize', () => fitViewport(false));
  visualViewport.addEventListener('scroll', () => fitViewport(false));
}

systemDark.addEventListener('change',appearance);
let selected = 0;
function render() {
  const lang = root.lang = locale();
  const t = messages[lang];
  document.title = 'DeltaRAG — ' + t.tag;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t[el.dataset.t]);
  for (const id of ['language','theme']) {
    get(id).setAttribute('aria-label', t[id]);
    get(id).title = t[id];
    get(id).options[0].textContent = t.auto;
  }
  if (root.dataset.experiment) {
    renderExperiment(root.dataset.experiment, lang, t);
    return;
  }
  const film = get('film');
  const src = lang==='zh-CN' ? 'promo/DeltaRAG-75s.mp4' : 'promo/DeltaRAG-75s-en.mp4';
  if (film.getAttribute('src') !== src) {
    const resume = !film.paused;
    const time = film.currentTime;
    film.poster = lang==='zh-CN' ? 'poster.jpg' : 'promo/poster-en.jpg';
    film.src = src;
    if (time) film.currentTime = time;
    if (resume) film.play().catch(()=>{});
  }
  get('docs').href = 'https://github.com/DeltaRAG-Studio/DeltaRAG/blob/main/README' + (lang==='en'?'':'.'+lang) + '.md';
  const date = new Intl.DateTimeFormat(lang,{month:'short',day:'numeric'});
  document.querySelectorAll('#dates button').forEach((btn,i)=>{
    btn.textContent = date.format(new Date(2026,i*3,1));
    btn.setAttribute('aria-pressed',i===selected);
    btn.onclick = () => { selected=i; render(); };
  });
  document.querySelector('strong').textContent = t.answer.replace('#', selected===2?45:30);
  get('cite').textContent = t.cite.replace('#',selected+1).replace('@',selected?12:8)+' · § 4.2';
  get('note').textContent = t['note'+selected];
  const pct = n => (n/100).toLocaleString(lang,{style:'percent',minimumFractionDigits:2});
  document.querySelector('.stat').textContent = pct(96.44);
  get('scores').innerHTML = [['SciFact',10,76.27,78.41],['NFCorpus',10,38.38,39.94],['ViDoRe TAT-DQA',5,55.51,72.55]].map(([name,k,a,b])=>
    '<div>'+name+' · nDCG@'+k+'<b>'+pct(a)+' → '+pct(b)+'</b><i style="--before:'+a+'%;--after:'+b+'%"></i></div>').join('');
}
addEventListener('DOMContentLoaded',()=>{
  // Publish the real header height so the hero can fill exactly one screen,
  // whatever the nav wraps to at this width and language.
  const header = document.querySelector('header');
  const measure = () => {
    if (header) root.style.setProperty('--header-h', header.offsetHeight + 'px');
  };
  measure();
  fitViewport(true);
  addEventListener('resize', measure);
  addEventListener('orientationchange', () => {
    // iOS 在转屏后要等一帧才有新的可视高度
    setTimeout(() => { fitViewport(true); measure(); }, 120);
  });
  if (header && 'ResizeObserver' in window) new ResizeObserver(measure).observe(header);

  for (const key of ['language','theme']) {
    get(key).value = key==='language'?language:theme;
    get(key).onchange = e => {
      const value = e.target.value;
      if(key==='language') language=value;
      else theme=value;
      try { localStorage.setItem('delta.'+key,value); } catch {}
      appearance();
      render();
    };
  }
  appearance();
  render();
  addEventListener('languagechange',render);
});
