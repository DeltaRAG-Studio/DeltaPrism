// Keep model-space points between frames. Project into reusable depth bands
// instead of allocating, sorting and painting thousands of separate paths.
for (const canvas of document.querySelectorAll('canvas.object')) {
  const mode = Number(canvas.dataset.form || document.documentElement.dataset.experiment);
  const {sin,cos,PI} = Math;
  const points = [];
  function dot(x,y,z,hue,r,layer=0) {
    points.push({x,y,z,hue,r,layer,px:0,py:0,radius:0,next:null});
  }
  if (mode === 3) {
    for (let edge=0; edge<3; edge++) {
      const a=edge*2*PI/3, b=a+2*PI/3;
      for (let i=0; i<60; i++) for (let j=0; j<=16; j++) {
        const u=i/60, border=j===0 || j===16 || i===0;
        dot(sin(a)*(1-u)+sin(b)*u, .15-cos(a)*(1-u)-cos(b)*u,
          (j-8)/12, border?225:188+edge*32, border?2.1:1);
      }
    }
  } else if (mode === 9) {
    for (let i=0; i<230; i++) {
      const a=i/22, x=(i-115)/62;
      dot(x,.68*sin(a),.68*cos(a),190,2.1);
      dot(x,-.68*sin(a),-.68*cos(a),255,2.1);
      if (i%7===0) for (let j=-7; j<8; j++) dot(x,j*.08*sin(a),j*.08*cos(a),215,1);
    }
  } else {
    for (let j=-2; j<=2; j++) for (let i=-16; i<=16; i++) for (let l=-11; l<=11; l++) {
      const edge=Math.abs(i)===16 || Math.abs(l)===11;
      if (edge || (!(l%3) && Math.abs(i)<=13)) dot(i*.064,l*.019,l*.073,205,1.15,j);
    }
  }
  const planes = mode === 5 || mode === 10;
  const highlight = mode === 10 ? 159 : 266;
  const hues = [...new Set(points.map(p=>p.hue))];
  if (planes) hues.push(highlight);
  // Paint far to near, quantizing opacity in .03 increments.
  const bands = Array.from({length:32}, (_,i)=>({
    alpha:Math.min(1,.68+(i-15.5)*.03),
    groups:hues.map(hue=>({head:null,light:'hsl('+hue+',90%,41%)',dark:'hsl('+hue+',90%,74%)'}))
  }));
  for (const p of points) p.group = hues.indexOf(p.hue);

  const stage = typeof canvas.closest === 'function' ? canvas.closest('.scroll-stage') : null;
  let targetProgress = 0, curProgress = 0, lastMs = null, lastCssP = -1;
  const smooth = (a, b, v) => {
    const k = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
  if (stage && typeof window !== 'undefined') {
    const updateScroll = () => {
      const rect = stage.getBoundingClientRect();
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 54;
      const travel = Math.max(1, stage.offsetHeight - (window.innerHeight - headerH));
      targetProgress = Math.max(0, Math.min(1, (headerH - rect.top) / travel));
    };
    updateScroll();
    curProgress = targetProgress;
    window.addEventListener('scroll', updateScroll, {passive: true});
    window.addEventListener('resize', updateScroll, {passive: true});
  }

  animateParticles(canvas, canvas, (ctx,{w,h},ms,x,y,strength,dark) => {
    const t=ms*.00055, st=sin(t), ct=cos(t);
    let yaw=.38+.52*st+x*strength*.65, pitch=-.23+.14*ct+y*strength*.5;
    let scale=Math.min(w/4.6,h/2.95), centerY=h/2, stw=st, ctw=ct, spread=1, rScale=1;
    if (stage) {
      if (ms === 0) {
        curProgress = 1;
        lastMs = null;
      } else {
        const dt = lastMs == null ? 16 : Math.min(64, Math.max(0, ms - lastMs));
        lastMs = ms;
        curProgress += (targetProgress - curProgress) * (1 - Math.exp(-dt / 95));
      }
      const p = curProgress;
      if (Math.abs(p - lastCssP) > .0005) {
        lastCssP = p;
        stage.style.setProperty('--p', p.toFixed(4));
        stage.style.setProperty('--stat-in', smooth(.12, .45, p).toFixed(4));
        stage.style.setProperty('--copy-in', smooth(.46, .78, p).toFixed(4));
      }
      const arc = sin(p * PI);
      yaw = -.55 + p * 1.45 * PI + .08 * st + x * strength * .45;
      pitch = -.34 + .56 * arc + .16 * p + y * strength * .35;
      const zoom = .78 + .28 * p + .46 * arc;
      scale = Math.min(w / 4.2, h / 2.65) * zoom;
      rScale = .82 + .28 * zoom;
      centerY = h * (.46 - .11 * smooth(.15, .75, p));
      const twist = p * 2.2 * PI + t * .25;
      stw = sin(twist);
      ctw = cos(twist);
      spread = 1 + .22 * arc;
    }
    const sy=sin(yaw), cy=cos(yaw), sp=sin(pitch), cp=cos(pitch);
    for (const p of points) {
      let u=p.x, v=p.y, z=p.z, r=p.r, group=p.group;
      if (mode === 9) {
        v=(p.y*ctw+p.z*stw)*spread;
        z=(p.z*ctw-p.y*stw)*spread;
      } else if (planes) {
        const active=Math.max(0,1-Math.abs(p.layer-2*st));
        u+=.3*active;
        v+=p.layer*(.34+.055*ct);
        r+=.75*active;
        if (active>.5) group=1;
      }
      const a=u*cy+z*sy, b=z*cy-u*sy;
      const depth=v*sp+b*cp, k=5/(5-depth);
      p.px=w/2+a*k*scale;
      p.py=centerY+(v*cp-b*sp)*scale*k;
      p.radius=k*r*rScale;
      const bucket=bands[Math.max(0,Math.min(31,Math.floor(16+depth*8)))].groups[group];
      p.next=bucket.head;
      bucket.head=p;
    }
    for (const band of bands) for (const group of band.groups) {
      if (!group.head) continue;
      ctx.globalAlpha=band.alpha;
      ctx.fillStyle=dark ? group.dark : group.light;
      ctx.beginPath();
      for (let p=group.head; p; p=p.next) {
        ctx.moveTo(p.px+p.radius,p.py);
        ctx.arc(p.px,p.py,p.radius,0,2*PI);
      }
      ctx.fill();
      group.head=null;
    }
  });
}
