if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const APP = 'small-talk-killer-2', NAME = 'Small Talk Killer 2';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s);
const INK = '#12101a', DULL = '#dcdcd8', GREY = '#55554f', LAST = 8, GRAVE = 9;
// Cold to hot: the deeper the cut, the warmer the colour.
const HEAT = ['#8fd3ff', '#3fd0c0', '#7ed957', '#ffd400', '#ff9f1c', '#ff6a45', '#ff6fa3', '#4a12a8'];

let it = store.get('lang', (navigator.language || '').toLowerCase().startsWith('it') ? 1 : 0);
let sound = store.get('sound', true);
let depth = store.get('depth', {});      // deepest cut reached per line
let who = 0, level = 0;                  // current line; 0 = the small talk, 1-8 = questions, 9 = dead
const t = (en, ita) => it ? ita : en;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const colours = l => l === 0 ? [DULL, GREY] : l === GRAVE ? [INK, '#ffffff'] : [HEAT[l - 1], l === LAST ? '#ffffff' : INK];
const quote = s => t(`“${s}”`, `«${s}»`);
const words = (w, l) => l === 0 ? LINES[w].say[it] : l === GRAVE ? t('Here lies ', 'Qui giace ') + quote(LINES[w].say[it]) : LINES[w].q[l - 1][it];

/* ---------- wall ---------- */
function wall() {
  document.documentElement.lang = t('en', 'it');
  $('#ask').textContent = t('What did they just say?', 'Cosa ti hanno appena detto?');
  $('#silence').textContent = t('Nothing. Awkward silence.', 'Niente. Silenzio imbarazzante.');
  $('#reset').textContent = t('Start over', 'Ricomincia');
  $('#lang').textContent = t('IT', 'EN');
  const label = (id, s) => { $(id).setAttribute('aria-label', s); $(id).title = s; };
  label('#lang', t('Passa all’italiano', 'Switch to English'));
  label('#sound', sound ? t('Sound off', 'Togli l’audio') : t('Sound on', 'Attiva l’audio'));
  label('#shareApp', t('Share', 'Condividi')); label('#shareQ', t('Share this question', 'Condividi la domanda'));
  label('#close', t('Back to the start', 'Torna all’inizio')); label('#back', t('Previous question', 'Domanda precedente'));
  label('#turn', t('Turn it to face them', 'Girala verso chi hai di fronte'));
  $('#sound .on').style.display = sound ? '' : 'none'; $('#sound .off').style.display = sound ? 'none' : '';
  $('#reset').hidden = !Object.keys(depth).length;
  $('#bubbles').replaceChildren(...LINES.map((x, i) => {
    const b = document.createElement('button'), d = depth[i] || 0;
    b.textContent = x.say[it];
    if (d) {
      const [c, k] = colours(Math.min(d, LAST));
      b.className = 'cut' + (d >= LAST ? ' dead' : ''); b.style.setProperty('--c', c); b.style.setProperty('--k', k);
    }
    b.onclick = () => open(i, 0);
    return b;
  }));
}

/* ---------- stage ---------- */
const stage = $('#stage');
let face = null;
function makeFace() {
  const [c, k] = colours(level), f = document.createElement('div');
  f.className = 'face' + (level === 0 ? ' dull' : ''); f.style.setProperty('--c', c); f.style.setProperty('--k', k);
  f.innerHTML = '<div class="in"><div class="box"><p class="say"></p></div></div>';
  f.querySelector('.say').textContent = words(who, level);
  // Small talk shows a dotted line: cut here.
  if (level === 0) f.insertAdjacentHTML('beforeend', '<svg class="guide" aria-hidden="true"><line x1="8%" y1="64%" x2="92%" y2="36%"/></svg>');
  if (level > 0 && level < GRAVE) {
    const o = document.createElement('p'); o.className = 'old'; o.textContent = LINES[who].say[it]; f.firstChild.prepend(o);
  }
  return f;
}
function fit(f) {
  if (!f || f.classList.contains('dull')) return;
  const box = f.querySelector('.box'), p = f.querySelector('.say');
  let lo = 20, hi = 260;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1; p.style.fontSize = m + 'px';
    if (p.scrollHeight <= box.clientHeight && p.scrollWidth <= box.clientWidth) lo = m; else hi = m;
  }
  p.style.fontSize = lo + 'px';
}
function show() {
  const f = makeFace(), old = face;
  stage.prepend(f); face = f; fit(f);
  const [c, k] = colours(level);
  for (const b of stage.querySelectorAll('.bar')) { b.style.setProperty('--c', c); b.style.setProperty('--k', level === 0 ? INK : k); b.classList.toggle('dullbar', level === 0); }
  $('meta[name=theme-color]').content = c;
  $('#cut').textContent = level === GRAVE ? t('Next victim', 'Prossima vittima') : t('Cut', 'Taglia');
  $('#back').style.visibility = level ? 'visible' : 'hidden';
  $('#live').textContent = words(who, level);
  if (level > 0 && (depth[who] || 0) < level) { depth[who] = Math.min(level, LAST); store.set('depth', depth); }
  recap = picture(who, level).catch(() => null);
  return old;
}
function open(w, l) {
  who = w; level = l;
  if (stage.hidden) { stage.hidden = false; $('#wall').inert = true; history.pushState({ stage: 1 }, ''); awake(); }
  show()?.remove();
  $('#cut').focus({ preventScroll: true });
}
function shut() {
  stage.hidden = true; $('#wall').inert = false; stage.classList.remove('turned');
  stage.querySelectorAll('.face').forEach(f => f.remove()); face = null;
  lock?.release().catch(() => {}); lock = null;
  $('meta[name=theme-color]').content = DULL; wall(); recap = null;
  $('#bubbles').children[who]?.focus({ preventScroll: true });
}
function nextVictim() {
  let pool = LINES.map((_, i) => i).filter(i => i !== who && (depth[i] || 0) < LAST);
  if (!pool.length) pool = LINES.map((_, i) => i).filter(i => i !== who);
  return pool[Math.floor(Math.random() * pool.length)];
}

/* Keep the part of the screen on one side of the line through a and b. */
function half(a, b, side, w, h) {
  const d = p => side * ((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x));
  const box = [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }], out = [];
  box.forEach((p, i) => {
    const q = box[(i + 1) % 4], dp = d(p), dq = d(q);
    if (dp >= 0) out.push(p);
    if (dp * dq < 0) { const s = dp / (dp - dq); out.push({ x: p.x + s * (q.x - p.x), y: p.y + s * (q.y - p.y) }); }
  });
  return out.length > 2 ? `polygon(${out.map(p => `${p.x}px ${p.y}px`).join(',')})` : 'polygon(0 0,0 0,0 0)';
}
function cut(a, b) {
  const w = innerWidth, h = innerHeight;
  if (!a) {   // button or keyboard: a random slash through the middle
    const s = (Math.random() * .22 + .08) * h * (Math.random() < .5 ? 1 : -1);
    a = { x: 0, y: h * .48 + s }; b = { x: w, y: h * .48 - s };
  }
  if (level === GRAVE) { who = nextVictim(); level = 0; } else level++;
  const old = show();
  swish(level); navigator.vibrate?.(level === GRAVE ? [30, 50, 90] : 18);
  if (!old) return;
  if (calm()) return old.remove();
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
  for (const side of [1, -1]) {
    const c = side === 1 ? old.cloneNode(true) : old;
    c.style.zIndex = 1; c.style.pointerEvents = 'none'; c.style.clipPath = half(a, b, side, w, h);
    c.style.transformOrigin = `${(a.x + b.x) / 2}px ${(a.y + b.y) / 2}px`;
    if (side === 1) stage.append(c);
    const far = Math.max(w, h) * 1.15, turn = side * (nx * .5 + .35) * 14;
    c.animate([
      { transform: 'none', easing: 'cubic-bezier(.1,.8,.3,1)' },
      { transform: `translate(${nx * side * 14}px,${ny * side * 14}px)`, offset: .3, easing: 'cubic-bezier(.55,0,.9,.6)' },
      { transform: `translate(${nx * side * far}px,${ny * side * far}px) rotate(${turn}deg)` },
    ], { duration: 640, fill: 'forwards' }).onfinish = () => c.remove();
  }
}

/* ---------- finger blade ---------- */
let from = null, path = [];
const trail = $('#trail path');
stage.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.target.closest('button')) return;
  from = { x: e.clientX, y: e.clientY }; path = [from];
  try { stage.setPointerCapture(e.pointerId); } catch {}
});
stage.addEventListener('pointermove', e => {
  if (!from || !e.isPrimary) return;
  path.push({ x: e.clientX, y: e.clientY }); if (path.length > 14) path.shift();
  trail.setAttribute('d', 'M' + path.map(p => `${p.x} ${p.y}`).join('L'));
});
stage.addEventListener('pointerup', e => {
  if (!from || !e.isPrimary) return;
  const a = from, b = { x: e.clientX, y: e.clientY }; from = null; trail.setAttribute('d', '');
  if (Math.hypot(b.x - a.x, b.y - a.y) > 60) cut(a, b);
  else if (!calm()) face?.firstChild.animate([{ translate: '0' }, { translate: '9px' }, { translate: '-9px' }, { translate: '0' }], 180);
});
stage.addEventListener('pointercancel', () => { from = null; trail.setAttribute('d', ''); });

/* ---------- sound, screen ---------- */
let ac, lock = null;
function swish(l) {
  if (!sound) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const now = ac.currentTime, n = ac.createBufferSource(), buf = ac.createBuffer(1, ac.sampleRate * .22, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'bandpass'; f.Q.value = 1.6; f.frequency.setValueAtTime(5200, now); f.frequency.exponentialRampToValueAtTime(700, now + .2);
    g.gain.setValueAtTime(.001, now); g.gain.exponentialRampToValueAtTime(.45, now + .03); g.gain.exponentialRampToValueAtTime(.001, now + .21);
    n.buffer = buf; n.connect(f).connect(g).connect(ac.destination); n.start();
    if (l === GRAVE) [110, 82].forEach((hz, i) => {
      const o = ac.createOscillator(), v = ac.createGain(), s = now + .25 + i * .3;
      o.type = 'triangle'; o.frequency.value = hz; v.gain.setValueAtTime(.001, s); v.gain.exponentialRampToValueAtTime(.4, s + .02); v.gain.exponentialRampToValueAtTime(.001, s + .7);
      o.connect(v).connect(ac.destination); o.start(s); o.stop(s + .75);
    });
  } catch {}
}
async function awake() { try { const l = await navigator.wakeLock.request('screen'); if (stage.hidden) l.release(); else lock = l; } catch {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && !stage.hidden) awake(); });

/* ---------- controls ---------- */
$('#cut').onclick = () => cut();
$('#back').onclick = () => { if (level) { level--; show()?.remove(); } };
$('#turn').onclick = () => stage.classList.toggle('turned');
$('#close').onclick = () => history.back();
addEventListener('popstate', () => { $('#sharePanel')?.close(); if (!stage.hidden) shut(); });
$('#silence').onclick = () => { who = -1; open(nextVictim(), 0); };
$('#reset').onclick = () => { depth = {}; store.set('depth', depth); wall(); };
$('#lang').onclick = () => { it = it ? 0 : 1; store.set('lang', it); wall(); };
$('#sound').onclick = () => { sound = !sound; store.set('sound', sound); wall(); if (sound) swish(1); };
$('#shareApp').onclick = $('#shareQ').onclick = () => share();
addEventListener('keydown', e => {
  if (stage.hidden || $('#sharePanel')) return;
  if (e.key === 'ArrowRight') cut(); else if (e.key === 'ArrowLeft') $('#back').click(); else if (e.key === 'Escape') history.back();
});
let sizing; addEventListener('resize', () => { cancelAnimationFrame(sizing); sizing = requestAnimationFrame(() => fit(face)); });

/* ---------- share ---------- */
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let recap = null;
async function picture(w, l) {
  const LOUD = '"Big Shoulders"'; await document.fonts.load(`900 100px ${LOUD}`);
  const c = document.createElement('canvas'), x = c.getContext('2d'), [bg, k] = colours(l);
  c.width = 1080; c.height = 1350; x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350); x.fillStyle = k; x.textBaseline = 'alphabetic';
  if (l > 0 && l < GRAVE) {
    x.font = '46px Arial'; const s = LINES[w].say[it]; x.fillText(s, 70, 130); x.fillRect(64, 112, x.measureText(s).width + 12, 5);
  }
  let size = 250, rows;
  for (; size > 60; size -= 6) {
    x.font = `900 ${size}px ${LOUD}`; rows = [''];
    for (const word of words(w, l).split(' ')) {
      const next = (rows.at(-1) + ' ' + word).trim();
      if (rows.at(-1) && x.measureText(next).width > 940) rows.push(word); else rows[rows.length - 1] = next;
    }
    if (rows.length * size <= 960 && rows.every(r => x.measureText(r).width <= 940)) break;
  }
  const top = 700 - rows.length * size / 2; rows.forEach((r, i) => x.fillText(r, 66, top + size * (.8 + i)));
  x.font = '34px Arial'; x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 70, 1290);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/png'));
}
async function share() {
  const on = !stage.hidden, asking = on && level > 0 && level < GRAVE;
  const url = GAME_URL + (asking ? `#${who + 1}.${level}` : '');
  const text = (asking ? words(who, level) : t('Kill the small talk.', 'Basta con le frasi di circostanza.')) + '\n' + url;
  const blob = on && recap ? await recap : null;
  const file = blob && new File([blob], APP + '.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text, url);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: NAME, text });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text, url);
}
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', t('Share', 'Condividi'));
  d.innerHTML = `<header><h2>${t('Share', 'Condividi')}</h2><button type="button" data-a="close" aria-label="${t('Close', 'Chiudi')}">✕</button></header>
    ${src ? `<img src="${src}" alt="">` : ''}<textarea readonly rows="3" aria-label="${t('Text to share', 'Testo da condividere')}"></textarea>
    <div>${src ? `<button type="button" data-a="img">${t('Copy picture', 'Copia immagine')}</button>` : ''}<button type="button" data-a="txt">${t('Copy text + link', 'Copia testo e link')}</button>${src ? `<button type="button" data-a="save">${t('Download picture', 'Scarica immagine')}</button>` : ''}${navigator.share ? `<button type="button" data-a="more">${t('More…', 'Altro…')}</button>` : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), say = s => { d.querySelector('[role=status]').textContent = s; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say(t('Picture copied.', 'Immagine copiata.')); } catch { save(); say(t('Picture downloaded instead.', 'Immagine scaricata.')); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say(t('Text and link copied.', 'Testo e link copiati.')); } catch { box.select(); say(t('Press Ctrl+C to copy.', 'Premi Ctrl+C per copiare.')); }
    if (a === 'save') { save(); say(t('Picture downloaded.', 'Immagine scaricata.')); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: NAME, text }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

/* ---------- start ---------- */
wall();
document.fonts.load('900 60px "Big Shoulders"').then(() => fit(face)).catch(() => {});
const link = location.hash.match(/^#(\d+)\.([1-8])$/);   // a shared question
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
if (link && LINES[link[1] - 1]) open(link[1] - 1, +link[2]);
