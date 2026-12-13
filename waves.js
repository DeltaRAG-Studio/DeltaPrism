// Project a moving grid of points. Pointer displacement fades with distance.
const canvas = document.querySelector('.hero canvas');
const ctx = canvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let visible=true, frame, last=-100, target=-1, cursor=-1;
function draw(t=0){
  cancelAnimationFrame(frame);
  if(!visible || document.hidden) return;
  if(!motion.matches) frame=requestAnimationFrame(draw);
  if(t && t-last<32) return;
  last=t;
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
    canvas.width=Math.round(w*d);
    canvas.height=Math.round(h*d);
    ctx.setTransform(d,0,0,d,0,0);
  }
  ctx.clearRect(0,0,w,h);
  const phase=motion.matches?0:t*.0004;
  cursor+=((motion.matches?-1:target)-cursor)*.085;
  const dark=root.dataset.theme==='dark';
  const columns=Math.min(210,Math.ceil(w/6));
  // Continue the grid below the fold so troughs cannot expose a blank band.
  const baseHeight=canvas.parentElement.clientHeight || h;
  const rows=w<1000 ? Math.ceil(104 + (h-baseHeight)*100/baseHeight) : 68;
  for(let j=0;j<rows;j++){
    const z=j/67, depth=Math.min(z,1);
    ctx.fillStyle='hsl('+(j>=43&&j<=50?195-(j-43)*27:196+46*depth)+',93%,'+(dark?72:47)+'%)';
    ctx.globalAlpha=.26+depth*.7;
    ctx.beginPath();
    for(let i=-2;i<=columns+2;i++){
      const u=i/columns;
      const x=u*w+Math.sin(phase+z*6)*4;
      const y=baseHeight*(.34+.67*z+.21*Math.sin(6*u+4*depth+phase)+.10*Math.cos(11*u-3*depth-phase*.7)
        -.13*Math.exp(-65*(u-cursor)**2)*Math.sin(depth*5));
      const radius=(.65+depth*1.05)*(1+.19*Math.sin(i*12+j*4+phase*4));
      ctx.moveTo(x+radius,y);
      ctx.arc(x,y,radius,0,Math.PI*2);
    }
    ctx.fill();
  }
}
canvas.closest('.hero').onpointermove=e=>{
  const box=canvas.getBoundingClientRect();
  target=e.clientY>=box.top?(e.clientX-box.left)/box.width:-1;
};
canvas.closest('.hero').onpointerleave=()=>target=-1;
new ResizeObserver(()=>draw()).observe(canvas);
new MutationObserver(()=>draw()).observe(root,{attributes:true,attributeFilter:['data-theme']});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;draw()}).observe(canvas);
document.addEventListener('visibilitychange',()=>draw());
motion.onchange=()=>{cursor=-1;draw()};
