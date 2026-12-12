for(const button of document.querySelectorAll('.snippet button')){
  let timer;
  button.onclick = async () => {
    const code = button.nextElementSibling.querySelector('code');
    const t = messages[root.lang];
    let status = t.copied;
    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(code);
      try {
        if (!document.execCommand('copy')) status = t.manual;
        else selection.removeAllRanges();
      } catch { status = t.manual; }
    }
    button.textContent = status;
    clearTimeout(timer);
    timer = setTimeout(()=>button.textContent=messages[root.lang].copy,2000);
  };
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      observer.unobserve(entry.target);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        entry.target.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'});
    }
  });
  document.querySelectorAll('section,figure,#scores,article').forEach(el=>observer.observe(el));
}
