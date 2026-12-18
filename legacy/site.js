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

systemDark.addEventListener('change',appearance);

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
  if (get('versions')) {
    document.title=t.changelog+' · DeltaRAG';
    renderLog(t);
    return;
  }
  if (root.dataset.hub) {document.title=t.hub+' · DeltaRAG';return;}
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
  renderDemo(lang,t);
  const pct = n => (n/100).toLocaleString(lang,{style:'percent',minimumFractionDigits:2});
  const statistic=document.querySelector('.stat');
  statistic.dataset.value='96.44';
  statistic.textContent=pct(Number(statistic.dataset.value));
  renderEvidence(lang,t,pct);
}
addEventListener('DOMContentLoaded',()=>{
  const header = document.querySelector('header');
  const syncHeaderHeight = () => {
    if (header && header.offsetHeight > 0)
      root.style.setProperty('--header-h', header.offsetHeight + 'px');
  };
  syncHeaderHeight();
  if (typeof ResizeObserver === 'function' && header)
    new ResizeObserver(syncHeaderHeight).observe(header);
  const syncScrolled = () => {
    const scrolled = (window.scrollY || 0) > 8;
    if (scrolled) root.dataset.scrolled = 'true';
    else delete root.dataset.scrolled;
  };
  syncScrolled();
  addEventListener('scroll', syncScrolled, {passive: true});

  // Legacy mobile browsers lack dynamic viewport units.
  if (document.querySelector('.landing') && window.innerHeight &&
      !window.CSS?.supports('height','100dvh')) {
    const fit=()=>{
      const viewport=window.visualViewport;
      if (viewport && viewport.scale !== 1) return;
      const height=Math.ceil(viewport?.height || window.innerHeight);
      if(height>0) root.style.setProperty('--landing-height',height+'px');
    };
    fit();
    window.visualViewport?.addEventListener('resize',fit);
    addEventListener('resize',fit);
    addEventListener('pageshow',fit);
    addEventListener('orientationchange',()=>setTimeout(fit,150));
  }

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
