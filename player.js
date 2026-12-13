// The browser controls remain available if this enhancement fails to load.
(() => {
  const video = get('film');
  const player = video.closest('.player');
  const bar = player.querySelector('.transport');
  const status = player.querySelector('.player-status');
  const hide = get('hide-controls'), show = get('show-controls');
  const play = get('play'), mute = get('mute'), expand = get('expand');
  const seek = get('seek'), volume = get('volume'), speed = get('speed');
  const elapsed = get('elapsed'), duration = get('duration');
  const labels = {
    en: ['Play','Pause','Seek','Mute','Unmute','Volume','Playback speed','Full screen','Exit full screen','Playback failed. Press play to retry.','Hide controls','Show controls'],
    'zh-CN': ['播放','暂停','播放进度','静音','取消静音','音量','播放速度','全屏','退出全屏','播放失败，请点击播放重试。','隐藏控件','显示控件'],
    'zh-TW': ['播放','暫停','播放進度','靜音','取消靜音','音量','播放速度','全螢幕','退出全螢幕','播放失敗，請按播放重試。','隱藏控制項','顯示控制項'],
    ja: ['再生','一時停止','再生位置','ミュート','ミュート解除','音量','再生速度','全画面','全画面を終了','再生できません。再生ボタンで再試行してください。','コントロールを隠す','コントロールを表示'],
    de: ['Abspielen','Pause','Wiedergabeposition','Stummschalten','Ton einschalten','Lautstärke','Geschwindigkeit','Vollbild','Vollbild beenden','Wiedergabe fehlgeschlagen. Erneut auf Play drücken.','Steuerung ausblenden','Steuerung einblenden'],
    fr: ['Lire','Pause','Position','Couper le son','Activer le son','Volume','Vitesse de lecture','Plein écran','Quitter le plein écran','Échec de la lecture. Appuyez sur Lecture pour réessayer.','Masquer les commandes','Afficher les commandes'],
    es: ['Reproducir','Pausar','Posición','Silenciar','Activar sonido','Volumen','Velocidad','Pantalla completa','Salir de pantalla completa','Error de reproducción. Pulsa reproducir para reintentar.','Ocultar controles','Mostrar controles']
  };
  const clock = seconds => [Math.floor(seconds/60), Math.floor(seconds%60)]
    .map(n=>String(n).padStart(2,'0')).join(':');
  function label(control, text) {
    control.title = text;
    control.setAttribute('aria-label', text);
  }
  function level(input, value) {
    input.value = value;
    input.style.setProperty('--fill', (100*value/input.max)+'%');
  }
  const defaultDuration = Number(seek.max);
  function timeline() {
    const total = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : defaultDuration;
    const time = Math.min(video.currentTime, total);
    seek.max = total;
    level(seek, time);
    elapsed.textContent = clock(time);
    duration.textContent = clock(total);
    seek.setAttribute('aria-valuetext', clock(time)+' / '+clock(total));
  }
  function sync() {
    const [start, pause, position, silence, restore, loudness, rate, enter, exit, error, collapse, restoreBar] = labels[root.lang];
    const playing = !video.paused && !video.ended;
    const quiet = video.muted || video.volume === 0;
    const full = document.fullscreenElement === player;
    player.classList.toggle('playing', playing);
    player.classList.toggle('muted', quiet);
    player.classList.toggle('full', full);
    label(play, playing ? pause : start);
    label(seek, position);
    label(mute, quiet ? restore : silence);
    label(volume, loudness);
    label(speed, rate);
    label(expand, full ? exit : enter);
    label(hide, collapse+' (H)');
    show.setAttribute('aria-label', restoreBar+' (H)');
    level(volume, quiet ? 0 : video.volume);
    volume.setAttribute('aria-valuetext', Math.round(volume.value*100)+'%');
    speed.value = video.playbackRate;
    if (video.error || status.textContent) status.textContent = error;
  }

  let timer;
  // A deliberate collapse survives pointer movement, pause and fullscreen.
  // The next click restores the bar without also toggling playback.
  function setCollapsed(collapsed) {
    clearTimeout(timer);
    bar.inert = collapsed;
    show.hidden = !collapsed;
    player.classList.remove('idle');
    (collapsed ? show : hide).focus({preventScroll:true});
    if (!collapsed) wake();
  }
  hide.onclick = () => setCollapsed(true);
  show.onclick = () => setCollapsed(false);
  function wake() {
    if (bar.inert) return;
    player.classList.remove('idle');
    clearTimeout(timer);
    if (!video.paused && !video.ended) timer = setTimeout(()=>player.classList.add('idle'), 2400);
  }
  async function toggle() {
    if (video.ended) video.currentTime = 0;
    else if (!video.paused) return video.pause();
    status.textContent = '';
    if (video.error) video.load();
    try { await video.play(); }
    catch (error) {
      if (error.name !== 'AbortError') status.textContent = labels[root.lang][9];
    }
  }
  function jump(time) {
    if (!video.readyState) video.preload = 'metadata';
    video.currentTime = Math.max(0, Math.min(time, Number(seek.max)));
    timeline();
  }
  play.onclick = toggle;
  video.onclick = () => {
    if (player.classList.contains('idle')) return wake();
    toggle();
    play.focus({preventScroll:true});
  };
  seek.oninput = () => jump(seek.valueAsNumber);
  mute.onclick = () => {
    if (video.volume === 0) { video.volume = 1; video.muted = false; }
    else video.muted = !video.muted;
  };
  volume.oninput = () => { video.volume = volume.valueAsNumber; video.muted = false; };
  speed.onchange = () => { video.defaultPlaybackRate = video.playbackRate = Number(speed.value); };
  expand.hidden = !document.fullscreenEnabled && !video.webkitEnterFullscreen;
  expand.onclick = async () => {
    try {
      if (document.fullscreenElement === player) await document.exitFullscreen();
      else if (document.fullscreenEnabled) await player.requestFullscreen();
      else video.webkitEnterFullscreen?.();
    } catch { wake(); }
  };

  player.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target === speed) return;
    const key = e.key.toLowerCase();
    if (key === 'h') {
      e.preventDefault();
      if (!e.repeat) setCollapsed(!bar.inert);
      return;
    }
    if (key === 'k') toggle();
    else if (key === 'm') mute.click();
    else if (key === 'f' && !expand.hidden) expand.click();
    else if (e.target !== volume && (key === 'arrowright' || key === 'arrowleft'))
      jump(video.currentTime + (key === 'arrowright' ? 5 : -5));
    else return; // Space/Enter activate the focused button natively.
    e.preventDefault();
    wake();
  });
  video.addEventListener('playing', () => { status.textContent = ''; });
  for (const name of ['timeupdate','loadedmetadata','durationchange','seeked','emptied'])
    video.addEventListener(name, timeline);
  for (const name of ['volumechange','ratechange','error','play','pause','ended'])
    video.addEventListener(name, () => { sync(); wake(); });
  for (const name of ['focusin','input']) player.addEventListener(name, wake);
  for (const name of ['pointermove','pointerdown']) player.addEventListener(name, event => {
    if (event.pointerType !== 'touch' || event.target !== video) wake();
  });
  document.addEventListener('fullscreenchange', () => { sync(); wake(); });
  new MutationObserver(sync).observe(root, {attributes:true,attributeFilter:['lang']});
  sync();
  timeline();
  video.controls = false;
  bar.hidden = false;
})();
