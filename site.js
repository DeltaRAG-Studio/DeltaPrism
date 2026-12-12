const revisions = [
  [30,8,'The original clause takes effect on January 1.'],
  [30,12,'Four pages were inserted. The text is unchanged, so only the citation moves.'],
  [45,12,'The new payment term takes effect. Earlier searches still return 30 days.']
];
const buttons = document.querySelectorAll('button');
buttons.forEach((button,i) => button.onclick = () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  const [days,page,note] = revisions[i];
  document.querySelector('strong').textContent = days+' days';
  document.querySelector('#cite').textContent = 'Revision '+(i+1)+' · Page '+page+' · § 4.2';
  document.querySelector('#note').textContent = note;
});

// Draw successive contours as translucent sheets with a spectral edge.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let visible = true, frame, last = -Infinity;
function draw(t=0){
  cancelAnimationFrame(frame);
  if(!motion.matches && visible) frame=requestAnimationFrame(draw);
  if(t && t-last<40) return;
  last=t;
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
  if(canvas.width!==w*d || canvas.height!==h*d){
    canvas.width=w*d;
    canvas.height=h*d;
    ctx.setTransform(d,0,0,d,0,0);
  }
  ctx.clearRect(0,0,w,h);
  const phase=motion.matches?0:Math.sin(t*.00048)*.24;
  for(let i=0;i<100;i++){
    const z=i/100;
    ctx.beginPath();
    for(let j=0;j<=200;j++){
      const x=j/200;
      const y=.32+.63*z+.23*Math.sin(6*x-1.6+z*4+phase)
        +.095*Math.sin(12*x+z*5-phase)+.04*Math.cos(17*x-5*z);
      ctx.lineTo(x*w,h*y);
    }
    const hue=i>64 && i<75 ? 186-(i-65)*18 : 198+40*z;
    ctx.strokeStyle='hsla('+hue+',95%,65%,.68)';
    ctx.lineWidth=1;
    ctx.stroke();
    ctx.lineTo(w,h*2);
    ctx.lineTo(0,h*2);
    ctx.fillStyle='hsla('+hue+',95%,'+(80-36*z)+'%,.085)';
    ctx.fill();
  }
}
new ResizeObserver(()=>draw()).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;draw()}).observe(canvas);
motion.onchange=()=>draw();
