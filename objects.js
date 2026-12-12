// Project points in camera space, sorting by depth for translucent surfaces.
for (const surface of document.querySelectorAll('canvas.object')) {
  const context = surface.getContext('2d');
  const mode = Number(surface.dataset.form || document.documentElement.dataset.experiment);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI} = Math;
  let frame,visible=false,previous=-100,xTilt=0,yTilt=0;
  const zone=surface.classList.contains('prism')?surface.parentElement:surface;
  zone.addEventListener('pointermove',event=>{
    const rect=zone.getBoundingClientRect();
    xTilt=(event.clientX-rect.left)/rect.width-.5;
    yTilt=(event.clientY-rect.top)/rect.height-.5;
  });
  zone.addEventListener('pointerleave',()=>{xTilt=yTilt=0});
  function paint(ms=0){
    cancelAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if(!still.matches) frame=requestAnimationFrame(paint);
    if(ms && ms-previous<40) return;
    previous=ms;
    const w=surface.clientWidth,h=surface.clientHeight,d=Math.min(devicePixelRatio,2);
    if(surface.width!==Math.round(w*d)||surface.height!==Math.round(h*d)){
      surface.width=Math.round(w*d);
      surface.height=Math.round(h*d);
      context.setTransform(d,0,0,d,0,0);
    }
    context.clearRect(0,0,w,h);
    const t=still.matches?0:ms*.00055;
    const yaw=.38+.52*sin(t)+(still.matches?0:xTilt*.65);
    const pitch=-.23+.14*cos(t)+(still.matches?0:yTilt*.5);
    const scale=Math.min(w/4.6,h/2.95);
    const points=[];
    function dot(x,y,z,color,size=1.5){
      const a=x*cos(yaw)+z*sin(yaw), b=z*cos(yaw)-x*sin(yaw);
      const depth=y*sin(pitch)+b*cos(pitch);
      const k=5/(5-depth);
      points.push([depth,w/2+a*k*scale,h/2+(y*cos(pitch)-b*sin(pitch))*scale*k,color,k*size]);
    }
    if(mode===3){
      // Equilateral prism, with particles following each edge.
      for(let edge=0;edge<3;edge++){
        const a=edge*2*PI/3,b=a+2*PI/3;
        for(let i=0;i<60;i++)for(let j=0;j<=16;j++){
          const u=i/60;
          const border=j===0||j===16||i===0;
          dot(sin(a)*(1-u)+sin(b)*u,.15-cos(a)*(1-u)-cos(b)*u,(j-8)/12,
            border?225:188+edge*32, border?2.1:1);
        }
      }
    } else if(mode===9){
      for(let i=0;i<230;i++)for(let strand=0;strand<2;strand++){
        const a=i/22+t+strand*PI;
        dot((i-115)/62,.68*sin(a),.68*cos(a),strand?255:190,2.1);
        if(i%7===0 && strand===0)for(let j=-7;j<8;j++)
          dot((i-115)/62,j*.08*sin(a),j*.08*cos(a),215,1);
      }
    } else {
      // Stacked document planes with a travelling highlighted line.
      for(let j=-2;j<=2;j++)for(let i=-16;i<=16;i++)for(let l=-11;l<=11;l++){
        const edge=Math.abs(i)===16||Math.abs(l)===11;
        if(!edge && (l%3 || Math.abs(i)>13))continue;
        const active=j===Math.round(2*sin(t));
        const spread=.34+.055*cos(t);
        dot(i*.064+(active?.3:0),j*spread+l*.019,l*.073,
          active?(mode===10?159:266):205,active?1.9:1.15);
      }
    }
    const dark=document.documentElement.dataset.theme==='dark';
    for(const [z,x,y,hue,r] of points.sort((a,b)=>a[0]-b[0])){
      context.fillStyle='hsla('+hue+',90%,'+(dark?74:41)+'%,'+Math.min(1,.68+z*.24)+')';
      context.beginPath();
      context.arc(x,y,r,0,2*PI);
      context.fill();
    }
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;paint()}).observe(surface);
  new ResizeObserver(()=>paint()).observe(surface);
  new MutationObserver(()=>paint()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  still.addEventListener('change',()=>paint());
  document.addEventListener('visibilitychange',()=>paint());
}
