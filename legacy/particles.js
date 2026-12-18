// One clock per visible canvas. Pointer events only store coordinates; read
// bounds at most once per frame, and don't resize the backing store on scroll.
function animateParticles(canvas, zone, paint) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const isWave = zone !== canvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let frame, previous, visible = false, resized = true, ratio;
  let x = 0, y = 0, strength = 0, clientX, clientY, dirty = false;
  let goalX = 0, goalY = 0, over = false;
  const size = {};

  function draw(now) {
    frame = null;
    if (!visible || document.hidden) return;
    const d = Math.min(devicePixelRatio, 2);
    if (resized || ratio !== d) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      size.w = w;
      size.h = h;
      size.base = isWave ? canvas.parentElement.clientHeight || h : h;
      if (canvas.width !== Math.round(w*d)) canvas.width = Math.round(w*d);
      if (canvas.height !== Math.round(h*d)) canvas.height = Math.round(h*d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ratio = d;
      resized = false;
      dirty = dirty || over;
    }
    if (dirty) {
      const rect = canvas.getBoundingClientRect();
      const u = (clientX - rect.left) / rect.width - .5;
      const v = (clientY - rect.top) / rect.height - .5;
      over = Math.abs(u) <= .5 && Math.abs(v) <= .5;
      if (over) { goalX = u; goalY = v; }
      dirty = false;
    }
    // The same easing time at 60, 90 and 120 Hz. Fade the wave locally on exit.
    const elapsed = previous == null ? 16 : Math.min(64, now - previous);
    const blend = 1 - Math.exp(-elapsed / 68);
    if (strength < .001 && over && isWave) x = goalX;
    x += (goalX - x) * blend;
    y += (goalY - y) * blend;
    strength += (Number(over) - strength) * blend;
    previous = now;
    ctx.clearRect(0, 0, size.w, size.h);
    paint(ctx, size, reduced.matches ? 0 : now, x, y, reduced.matches ? 0 : strength, root.dataset.theme === 'dark');
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }

  function refresh() {
    if (frame != null) cancelAnimationFrame(frame);
    frame = null;
    previous = undefined;
    if (!visible || document.hidden) return;
    if (reduced.matches) draw(0);
    else frame = requestAnimationFrame(draw);
  }
  function leave() {
    dirty = false;
    over = false;
  }
  zone.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch') return;
    clientX = event.clientX;
    clientY = event.clientY;
    dirty = true;
  });
  zone.addEventListener('pointerleave', leave);
  zone.addEventListener('pointercancel', leave);
  const resize = new ResizeObserver(() => { resized = true; refresh(); });
  resize.observe(canvas);
  // Mobile browser chrome can change the visible area but not the overscan.
  if (isWave) resize.observe(canvas.parentElement);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) leave();
    refresh();
  }).observe(canvas);
  new MutationObserver(refresh).observe(root, {attributes:true, attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', () => { leave(); strength = 0; refresh(); });
}
