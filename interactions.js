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
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      observer.unobserve(entry.target);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        // Avoid animating transform on ancestors of sticky scroll stages.
        const hasSticky = entry.target.querySelector?.('.scroll-stage');
        const frames = hasSticky
          ? [{opacity:0},{opacity:1}]
          : [{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}];
        entry.target.animate(frames,{duration:650,easing:'ease-out'});
      }
    }
  });
  document.querySelectorAll('section,figure,article').forEach(el=>observer.observe(el));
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
