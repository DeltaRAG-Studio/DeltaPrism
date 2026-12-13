for(const code of document.querySelectorAll('pre code')){
  const pre=code.parentElement;
  if (!pre.parentElement.classList.contains('snippet')) {
    const wrap=document.createElement('div');
    wrap.className='snippet';
    pre.replaceWith(wrap);
    wrap.append(pre);
  }
  const button=document.createElement('button');
  const status=document.createElement('span');
  status.className='feedback';
  status.setAttribute('role','status');
  button.type='button';
  button.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/></g><path class="check" d="m4 12 5 5L20 6"/></svg>';
  pre.parentElement.append(button,status);
  let timer;
  function reset(){
    button.classList.remove('done');
    button.title=messages[root.lang].copy;
    button.setAttribute('aria-label',button.title);
    status.textContent='';
  }
  reset();
  new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['lang']});
  button.onclick=async()=>{
    let copied=false;
    try {
      await navigator.clipboard.writeText(code.textContent.trimEnd());
      copied=true;
    } catch {
      const selection=getSelection();
      selection.selectAllChildren(code);
      try {copied=document.execCommand('copy')} catch {}
      if(copied) selection.removeAllRanges();
    }
    button.classList.toggle('done',copied);
    status.textContent=messages[root.lang][copied?'copied':'manual'];
    clearTimeout(timer);
    timer=setTimeout(reset,2000);
  };
}
// Native view timelines keep the page turn reversible. Older browsers get
// the same lift on entry without intercepting scroll, keys or fragment links.
const railLinks = [...document.querySelectorAll('.page-rail a')];
if (railLinks.length) {
  const chapters = railLinks.map(link=>document.getElementById(link.hash.slice(1)));
  let current = 0, pending = false, lastY = scrollY;
  function track() {
    pending = false;
    lastY = scrollY;
    const threshold = innerHeight * .36;
    let next = 0;
    if (scrollY + innerHeight >= root.scrollHeight - 2) next = chapters.length - 1;
    else for (let i=1; i<chapters.length; i++) {
      if (chapters[i].getBoundingClientRect().top > threshold) break;
      next = i;
    }
    if (current === next) return;
    railLinks[current].removeAttribute('aria-current');
    railLinks[next].setAttribute('aria-current','location');
    current = next;
  }
  function update() {
    if (!pending) { pending = true; requestAnimationFrame(track); }
  }
  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  addEventListener('pageshow', update);
  new ResizeObserver(update).observe(document.querySelector('.home'));
  update();

  // Let the wheel and trackpad coast normally. Only settle the gaps between
  // chapters; every position inside a chapter taller than the viewport is valid.
  const pages = [document.querySelector('.landing'), ...chapters.slice(1)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let timer, origin;
  function cancelSnap() {
    clearTimeout(timer);
    timer = null;
  }
  function settle() {
    timer = null;
    const y = scrollY, travel = y - origin;
    if (!travel || y <= 0 || y + innerHeight >= root.scrollHeight - 1 ||
        reduced.matches || document.fullscreenElement) return;
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const tolerance = Math.min(120, innerHeight * .16);
    let previous = 0, target = y;
    for (const page of pages) {
      const box = page.getBoundingClientRect();
      const margin = parseFloat(getComputedStyle(page).scrollMarginTop) || 0;
      const start = Math.max(0, Math.round(y + box.top - padding - margin));
      const end = Math.max(start, Math.round(y + box.bottom - innerHeight));
      if (y < start) {
        // A deliberate wheel notch should turn the page, not bounce back.
        // For a long fling use the nearest edge instead of skipping another page.
        const step = Math.min(32, (start - previous) / 4);
        let split = (start + previous) / 2;
        if (Math.abs(travel) < innerHeight * .55)
          split = travel > 0 ? previous + step : start - step;
        target = y < split ? previous : start;
        break;
      }
      if (y <= end) {
        if (origin < start - 1 && y - start < tolerance) target = start;
        if (origin > end + 1 && end - y < tolerance) target = end;
        break;
      }
      previous = end;
    }
    if (Math.abs(target - y) > 1) scrollTo({top:target, behavior:'smooth'});
  }
  function postpone() {
    clearTimeout(timer);
    timer = setTimeout(settle, 120);
  }
  addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) || reduced.matches ||
        document.fullscreenElement || event.target.closest?.('input,select,textarea,[contenteditable]'))
      return cancelSnap();
    // Passive wheel listeners can already see the scrolled position.
    if (!timer) origin = lastY;
    postpone();
  }, {passive:true});
  addEventListener('scroll', () => { if (timer) postpone(); }, {passive:true});
  for (const name of ['pointerdown','keydown','hashchange','resize','blur','pagehide'])
    addEventListener(name, cancelSnap);
}
if ('IntersectionObserver' in window &&
    !(CSS.supports('animation-timeline: view()') &&
      CSS.supports('animation-range: entry-crossing 0px entry-crossing 20vh'))) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (!entry.isIntersecting || reduced.matches) continue;
      if (entry.boundingClientRect.top < 0 || entry.target.matches(':focus-within')) continue;
      if (entry.target.getAnimations().length) continue;
      entry.target.animate([
        {opacity:.25, transform:'perspective(1200px) translateY(32px) rotateX(-5deg)'},
        {opacity:1, transform:'none'}
      ], {duration:540,easing:'cubic-bezier(.22,1,.36,1)'});
    }
  });
  document.querySelectorAll('.home .player, .home>section>*, .study>h3, .study>p, .study>.object').forEach(el=>observer.observe(el));
}

const tocLinks = [...document.querySelectorAll('.toc a')];
if (tocLinks.length) {
  const toggle=document.querySelector('.toc-toggle');
  const panel=document.getElementById('study-toc');
  const close=()=>toggle.setAttribute('aria-expanded','false');
  toggle.onclick=()=>toggle.setAttribute('aria-expanded',toggle.getAttribute('aria-expanded')!=='true');
  panel.addEventListener('click',event=>{if(event.target.closest('a')) close()});
  function dismiss(event){
    if(!panel.contains(event.target) && !toggle.contains(event.target)) close();
  }
  document.addEventListener('pointerdown',dismiss);
  document.addEventListener('focusin',dismiss);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && toggle.getAttribute('aria-expanded')==='true'){
      close();
      toggle.focus();
    }
  });
  const targets=tocLinks.map(link=>document.getElementById(link.hash.slice(1)));
  function markSection(){
    const threshold = Math.max(140, window.innerHeight * .28);
    let active=-1;
    targets.forEach((target,i)=>{
      if(target.getBoundingClientRect().top<=threshold) active=i;
    });
    tocLinks.forEach((link,i)=>{
      if(i===active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',markSection,{passive:true});
  addEventListener('resize',markSection);
  addEventListener('load',markSection);
}
