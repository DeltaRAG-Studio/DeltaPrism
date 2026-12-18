// Factor the grid into per-column and per-row terms. Only the pointer falloff
// varies per column each frame; no trig or exponentials in the inner loop.
const wave = document.querySelector('.hero canvas');
let gridWidth, grid;
function drawWave(ctx, {w,h,base}, ms, x, y, strength, dark) {
  const columns = Math.min(210, Math.ceil(w / 6));
  const rows = w < 1000 ? Math.ceil(104 + (h - base) * 100 / base) : 68;
  if (gridWidth !== w) {
    gridWidth = w;
    grid = Array.from({length:columns+5}, (_, n) => {
      const i = n - 2, u = i / columns;
      return {
        u, x:u*w, pull:0,
        s6:Math.sin(6*u), c6:Math.cos(6*u),
        s11:Math.sin(11*u), c11:Math.cos(11*u),
        s12:Math.sin(12*i), c12:Math.cos(12*i)
      };
    });
  }
  for (const p of grid) p.pull = strength > .001
    ? strength * (.13 + y*.06) * Math.exp(-65 * (p.u - x - .5)**2) : 0;
  const phase = ms * .0004;
  for (let j = 0; j < rows; j++) {
    const z = j / 67, depth = Math.min(z, 1);
    const a = 4*depth + phase, b = 3*depth + phase*.7, c = j*4 + phase*4;
    const sa = .21*Math.sin(a), ca = .21*Math.cos(a);
    const sb = .10*Math.sin(b), cb = .10*Math.cos(b);
    const sc = .19*Math.sin(c), cc = .19*Math.cos(c);
    const shift = Math.sin(phase + z*6)*4, lift = Math.sin(depth*5);
    const radius = .65 + depth*1.05, level = .34 + .67*z;
    const hue = j >= 43 && j <= 50 ? 195 - (j-43)*27 : 196 + 46*depth;
    ctx.fillStyle = 'hsl('+hue+',93%,'+(dark?72:47)+'%)';
    ctx.globalAlpha = .26 + depth*.7;
    ctx.beginPath();
    for (const p of grid) {
      const py = base*(level + p.s6*ca + p.c6*sa + p.c11*cb + p.s11*sb - p.pull*lift);
      if (py < -3 || py > h+3) continue;
      const px = p.x + shift, r = radius*(1 + p.s12*cc + p.c12*sc);
      ctx.moveTo(px+r,py);
      ctx.arc(px,py,r,0,Math.PI*2);
    }
    ctx.fill();
  }
}
animateParticles(wave, wave.closest('.hero'), drawWave);
