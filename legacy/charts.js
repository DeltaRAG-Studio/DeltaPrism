// Observe after localization has created the chart rows.
addEventListener('DOMContentLoaded',()=>{
  if (!('IntersectionObserver' in window)) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const active=new Map();
  function reveal(target){
    if(reduced.matches || document.hidden || active.has(target)) return;
    const animations=[];
    let frame;
    const animate=(node,frames,duration,delay=0)=>{
      if(node.animate)animations.push(node.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.7,.25,1)'}));
    };
    const number=target.dataset.value;
    const format=()=>new Intl.NumberFormat(document.documentElement.lang,{style:'percent',minimumFractionDigits:2});
    const finish=()=>{
      if(frame)cancelAnimationFrame(frame);
      if(number)target.textContent=format().format(Number(number)/100);
      animations.forEach(animation=>animation.cancel());
      active.delete(target);
    };
    active.set(target,finish);
    if(number){
      const formatter=format(), start=performance.now();
      function count(time){
        const t=Math.max(0,Math.min(1,(time-start)/1100));
        target.textContent=formatter.format(Number(number)*(1-(1-t)**3)/100);
        if(t<1)frame=requestAnimationFrame(count);
        else finish();
      }
      frame=requestAnimationFrame(count);
      return;
    }
    const bars=target.querySelectorAll('i');
    if(target.id==='scores'||target.id==='metrics'||target.classList?.contains('evidence-bars')){
      bars.forEach((bar,i)=>{
        animate(bar,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],870,i*115);
        const label=bar.parentElement.querySelector('b');
        if(label)animate(label,[{opacity:0},{opacity:1}],540,130+i*115);
      });
    }else{
      target.querySelectorAll('tbody tr, .counts > div').forEach((row,i)=>{
        animate(row,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],440,Math.min(i,9)*55);
      });
    }
  }
  const visible=new Set();
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(isIntersecting){visible.add(target);reveal(target)}
      else {visible.delete(target);active.get(target)?.()}
    }
  },{rootMargin:'0px 0px -6% 0px'});
  function watch(){
    document.querySelectorAll('.stat,#scores,#metrics,.scroll table,.evidence-bars,.counts').forEach(el=>observer.observe(el));
  }
  watch();
  document.querySelectorAll('#scores').forEach(chart=>chart.addEventListener?.('redraw',()=>{
    active.get(chart)?.();
    if(visible.has(chart))reveal(chart);
  }));
  function refresh(){
    for(const stop of [...active.values()])stop();
    if(!document.hidden)visible.forEach(reveal);
  }
  document.addEventListener('visibilitychange',refresh);
  reduced.addEventListener('change',refresh);
  new MutationObserver(()=>{
    observer.disconnect();
    visible.clear();
    refresh();
    watch();
  }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
});
