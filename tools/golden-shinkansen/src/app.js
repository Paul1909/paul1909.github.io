// Golden Shinkansen: the page round the ride. Controls, sound, postcards, settings.
import * as THREE from 'three';
import { createRide, MAX_KMH } from './ride.js';
import { createSound } from './audio.js';

const APP = 'golden-shinkansen';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
window.appStarted = true;

// ---------------------------------------------------------------- connection
const netBar = $('#net');
let netTimer = 0;
const showNet = () => { clearTimeout(netTimer); netBar.hidden = navigator.onLine; if (!navigator.onLine) netTimer = setTimeout(() => { netBar.hidden = true; }, 7000); };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();

// ---------------------------------------------------------------- start
const q = new URLSearchParams(location.search);
const touch = matchMedia('(pointer: coarse)').matches;
const canvas = $('#view'), body = document.body;
const auto = { level: touch ? ((navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) < 4 ? 0 : 1) : 2 };
let quality = store.get('quality', 'auto');
const level = () => (quality === 'auto' ? store.get('auto', auto.level) : +quality);
let ride = null, sound = null, boarded = false, last = 0, uiOff = false, km = store.get('km', 0), uiTimer = 0;

const fail = (title, text) => { $('#load').classList.add('broken'); $('#stage').textContent = title; $('#why').textContent = text; $('#again').hidden = false; };
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ride = null; $('#load').hidden = false; $('#load').classList.remove('gone'); fail('The picture was lost', 'The phone took back its graphics memory. Start again, or choose Light in the settings.'); });

const size = () => [innerWidth, innerHeight];
addEventListener('resize', () => { if (ride) { ride.resize(...size()); if (!boarded) ride.draw(0); } });

const DUSK = 0.56;                                       // when the lights look their best
let xmas = q.has('xmas') ? q.get('xmas') !== '0' : store.get('xmas', false);
createRide({
  canvas, quality: level(), christmas: xmas,
  start: { time: q.has('time') ? +q.get('time') : xmas ? DUSK : 0.1, shot: q.get('cam') || undefined },
  progress(p, text) { $('#load').style.setProperty('--p', p.toFixed(3)); $('#stage').textContent = text; },
}).then((r) => {
  ride = r;
  r.resize(...size());
  r.events.cut = (id) => mark(id);
  r.c.side = store.get('side', -1);
  mark(r.state.shotId);
  r.draw(0);
  $('#load').classList.add('ready');
  $('#board').hidden = $('#xmas0').hidden = false; paintXmas(); r.draw(0); if (!touch) $('#board').focus({ preventScroll: true });
  if (q.has('debug')) window.ride = r;
  requestAnimationFrame(loop);
}).catch((e) => {
  console.error(e);
  const gl = document.createElement('canvas').getContext('webgl2');
  fail(gl ? 'The train could not start' : 'This phone has no WebGL 2', gl ? 'Close other tabs and try again. If it keeps happening, update your browser.' : 'Update Chrome, Safari or Firefox and switch on hardware acceleration.');
});

$('#board').onclick = () => {
  boarded = true;
  body.classList.add('riding');
  $('#load').classList.add('gone');
  setTimeout(() => { $('#load').hidden = true; }, 900);
  try { sound = createSound(); sound.mute(store.get('muted', false)); } catch {}
  paintSound(); wake();
  if (store.get('tips', 0) < 2) { store.set('tips', store.get('tips', 0) + 1); say(touch ? 'Drag to look around. Tap the view to hide the controls.' : 'Drag to look around. Click the view to hide the controls.', 5200); }
};

// ---------------------------------------------------------------- Christmas
function paintXmas() { for (const id of ['#xmas', '#xmas0']) $(id).setAttribute('aria-pressed', String(xmas)); $('#xmas1').checked = xmas; }
let dusk = null;
function christmas(on) {
  if (!ride) return;
  xmas = on; store.set('xmas', on); paintXmas();
  ride.setChristmas(on, !boarded);
  const t = ride.tod.t;
  if (on && t < DUSK) { if (boarded) dusk = { from: t, p: 0 }; else ride.tod.set(DUSK); }
  if (!on && !boarded) ride.tod.set(0.1);
  if (!on) dusk = null;
  if (boarded) { say(on ? 'Merry Christmas! Look up: someone is keeping us company.' : 'The snow melts.', 3600); if (on) { sound?.sleigh(); setTimeout(() => sound?.chime(true), 900); } }
}
$('#xmas').onclick = $('#xmas0').onclick = () => christmas(!xmas);
$('#xmas1').onchange = (e) => christmas(e.target.checked);

// ---------------------------------------------------------------- loop
const hud = { clock: $('#clock'), sky: $('#sky'), stop: $('#stop'), dist: $('#dist'), kmh: $('#kmh') };
const put = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const clockAt = (t) => { const m = Math.round(18 * 60 + 12 + t * 178); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
const skyAt = (t) => (t < 0.2 ? 'Golden hour' : t < 0.4 ? 'Low sun' : t < 0.54 ? 'Sunset' : t < 0.7 ? 'Afterglow' : t < 0.9 ? 'Dusk' : 'Blue hour');
let tick = 0, chimed = '', prevD = null, slow = { n: 0, sum: 0, t: 0 };

function loop(now) {
  requestAnimationFrame(loop);
  if (!ride || document.hidden) { last = now; return; }
  const dt = Math.min(0.25, (now - last) / 1000 || 0); last = now;
  if (travelling || $('#sharePanel')) return;            // the world waits while you write your postcard
  if (dusk) { dusk.p = Math.min(1, dusk.p + dt / 2.6); const k = dusk.p * dusk.p * (3 - 2 * dusk.p); ride.tod.set(dusk.from + (DUSK - dusk.from) * k); if (dusk.p >= 1) dusk = null; }
  ride.step(boarded ? dt : Math.min(dt, 0.04));
  const s = ride.state, v = s.v;
  if (boarded) { km += (v * Math.min(dt, 0.08)) / 1000; adapt(dt, now); }
  if ((tick += dt) > 0.2) {
    tick = 0;
    const n = ride.nextStation(), t = ride.tod.t, kmh = Math.round(v * 3.6);
    const dist = n.metres < 950 ? `${Math.max(0, Math.round(n.metres / 50) * 50)} m` : `${(n.metres / 1000).toFixed(1)} km`;
    put(hud.clock, clockAt(t)); put(hud.sky, ride.inTunnel() && s.inside > 0.1 ? 'In the tunnel' : skyAt(t)); put(hud.stop, `${n.name} ${n.kanji}`); put(hud.dist, dist); put(hud.kmh, String(kmh));
    ride.cabin.sign(n.metres < 2600 ? `Next: ${n.name}` : `${kmh} km/h  ·  ${n.name} ${dist}`);
    if (s.shotId === 'cab') ride.cabin.instruments({ kmh, max: MAX_KMH, next: n.name, dist, clock: clockAt(t) });
    if (n.metres < v * 16 && chimed !== n.name) { chimed = n.name; if (s.shotId === 'seat' || s.shotId === 'station') sound?.chime(xmas); }
    if (Math.random() < 0.02) store.set('km', Math.round(km * 10) / 10);
  }
  if (sound && boarded) {
    const cam = ride.frame.cameraTrue;
    let d = 1e9;
    for (const c of ride.train.vehicles) d = Math.min(d, Math.max(0, cam.distanceTo(c.position) - 12));
    const closing = prevD === null || dt === 0 ? 0 : Math.max(-95, Math.min(95, (prevD - d) / Math.max(dt, 0.008)));
    prevD = d;
    const inside = s.shotId === 'seat' ? 1 : s.shotId === 'cab' ? 2 : 0, bore = ride.inTunnel();
    sound.update(dt, { v, near: Math.min(1, 14 / (d + 8)) * (bore && !inside && s.inside < 0.1 ? 0.35 : 1), inside, bore: bore && (inside > 0 || s.inside > 0.1), closing: inside || s.shotId === 'drone' ? 0 : closing, night: ride.tod.params.lamps, bridge: ride.onBridge(), winter: s.snow, santa: ride.xmas.santa.group.visible ? Math.min(1, 24 / (ride.camera.position.distanceTo(ride.xmas.santa.where) + 4)) : 0 });
  }
}

/** Keep the ride smooth: fewer pixels first, then a lighter country. */
function adapt(dt, now) {
  if (quality !== 'auto' || travelling || dt > 0.2) return;
  slow.n++; slow.sum += dt;
  if (slow.sum < 2.5) return;
  const ms = (slow.sum / slow.n) * 1000; slow.n = slow.sum = 0;
  const s = ride.state;
  if (ms > 27) {
    if (s.scale > 0.72) ride.setScale(s.scale - 0.14);
    else if (s.level > 0) { store.set('auto', s.level - 1); ride.applyQuality(s.level - 1); ride.setScale(0.9); }
    else if (s.scale > 0.52) ride.setScale(s.scale - 0.1);
    slow.t = now;
  } else if (ms < 17.6 && s.scale < 1 && now - slow.t > 20000) { ride.setScale(Math.min(1, s.scale + 0.07)); slow.t = now; }
}

// ---------------------------------------------------------------- cameras
let travelling = false;
function mark(id) {
  for (const b of $$('#cams button')) {
    const on = b.dataset.cam === id, a = b.dataset.cam === 'auto' && ride?.state.auto;
    b.classList.toggle('on', a || (on && !ride?.state.auto)); b.classList.toggle('live', !!(on && ride?.state.auto)); b.setAttribute('aria-pressed', String(!!(a || on)));
  }
}
async function pick(id) {
  if (!ride || travelling) return;
  if (id === 'auto') { ride.state.auto = !ride.state.auto; mark(ride.state.shotId); if (ride.state.auto) { say('Director on: the cameras change by themselves.'); calm(); } else showUi(); return; }
  ride.state.auto = false;
  if (id === 'seat' && ride.state.shotId === 'seat') { ride.c.side = -ride.c.side; store.set('side', ride.c.side); say('You crossed the aisle.'); }
  const veil = $('#veil');
  await ride.show(id, {
    cover: async (label) => { travelling = true; $('#where').textContent = { Viaduct: 'On to the next viaduct', 'Tunnel exit': 'On to the next tunnel', Platform: 'On to the next station' }[label] ?? label; veil.classList.add('on'); await new Promise((r) => setTimeout(r, 420)); },
    uncover: () => { travelling = false; last = performance.now(); prevD = null; requestAnimationFrame(() => veil.classList.remove('on')); },
  }).catch((e) => { console.error(e); travelling = false; ride.state.busy = false; veil.classList.remove('on'); });
  mark(ride.state.shotId);
  $(`#cams [data-cam="${id}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
}
for (const b of $$('#cams button')) b.onclick = () => { pick(b.dataset.cam); };

// ---------------------------------------------------------------- speed, horn
function speed(d) {
  const now = Math.round(ride.state.want * 3.6), next = Math.max(0, Math.min(MAX_KMH, Math.round((now + d) / 10) * 10));
  ride.state.want = next / 3.6;
  if (next !== now) say(next === 0 ? 'Stopping' : `Set to ${next} km/h`, 1100);
}
for (const [id, d] of [['#slower', -10], ['#faster', 10]]) {
  let t = 0;
  const stop = () => clearTimeout(t);
  $(id).addEventListener('pointerdown', (e) => { if (!ride) return; e.preventDefault(); speed(d); const again = () => { speed(d); t = setTimeout(again, 110); }; t = setTimeout(again, 420); });
  for (const n of ['pointerup', 'pointercancel', 'pointerleave']) $(id).addEventListener(n, stop);
  $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); speed(d); } });
}
$('#horn').onclick = () => { sound?.ac.resume(); sound?.horn(); navigator.vibrate?.(25); };

// ---------------------------------------------------------------- looking around
const fingers = new Map();
let spread = 0, moved = 0;
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 1) moved = 0; spread = 0; });
canvas.addEventListener('pointermove', (e) => {
  const p = fingers.get(e.pointerId);
  if (!p || !ride) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1], l = ride.look;
  fingers.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); l.idle = 0;
  if (fingers.size === 1) {
    const k = 2.2 / Math.min(innerWidth, 900), held = ride.out.held, orbit = ride.state.shot.orbit;
    l.ty += (held ? 1 : orbit ? 1 : 1) * dx * k; l.tp += dy * k * (orbit ? 0.6 : 0.8);
    if (held) { l.tp = Math.max(-0.9, Math.min(0.9, l.tp)); if (ride.state.shotId === 'cab') l.ty = Math.max(-1.1, Math.min(1.1, l.ty)); }
    if (orbit) l.tp = Math.max(-0.2, Math.min(1.0, l.tp));
  } else {
    const [a, b] = [...fingers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (spread) l.tz = Math.max(0.6, Math.min(2.6, l.tz * (d / spread)));
    spread = d;
  }
});
const lift = (e) => { const was = fingers.size; fingers.delete(e.pointerId); spread = 0; if (was === 1 && moved < 9 && boarded && e.type === 'pointerup') { if (uiOff) showUi(); else hideUi(); } };
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
canvas.addEventListener('wheel', (e) => { if (!ride) return; e.preventDefault(); ride.look.idle = 0; ride.look.tz = Math.max(0.6, Math.min(2.6, ride.look.tz * Math.exp(-e.deltaY * 0.001))); }, { passive: false });

function hideUi() { uiOff = true; body.classList.add('clean'); }
function showUi() { uiOff = false; body.classList.remove('clean'); clearTimeout(uiTimer); if (ride?.state.auto) calm(); }
function calm() { clearTimeout(uiTimer); uiTimer = setTimeout(() => { if (ride?.state.auto && !$('dialog[open]')) hideUi(); }, 5000); }
$('#hud').addEventListener('pointerdown', () => { if (ride?.state.auto) calm(); });

let sayTimer = 0;
function say(text, ms = 2200) { const e = $('#say'); e.textContent = text; e.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => e.classList.remove('on'), ms); }

addEventListener('keydown', (e) => {
  if (!boarded || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return;
  const k = e.key.toLowerCase(), cams = { 1: 'drone', 2: 'track', 3: 'bridge', 4: 'seat', 5: 'tunnel', 6: 'station', c: 'cab', d: 'auto' };
  if (cams[k]) pick(cams[k]);
  else if (k === 'w' || k === 'arrowup') speed(10); else if (k === 's' || k === 'arrowdown') speed(-10);
  else if (k === 'm') $('#snd').click(); else if (k === 'x') christmas(!xmas); else if (k === 'h') { if (uiOff) showUi(); else hideUi(); } else if (k === 'b') $('#horn').click();
});

// ---------------------------------------------------------------- sound, settings
function paintSound() { const m = store.get('muted', false); $('#snd').setAttribute('aria-pressed', String(!m)); $('#snd').setAttribute('aria-label', m ? 'Sound is off. Turn it on' : 'Sound is on. Turn it off'); body.classList.toggle('muted', m); }
$('#snd').onclick = () => { const m = !store.get('muted', false); store.set('muted', m); sound?.mute(m); paintSound(); };
paintSound();

const set = $('#settings');
$('#gear').onclick = () => { $('#hour').value = ride ? ride.tod.t : 0.1; $('#hourv').textContent = clockAt(ride?.tod.t ?? 0.1); $('#odo').textContent = km.toFixed(km < 100 ? 1 : 0); set.showModal(); };
$('#hour').oninput = (e) => { ride?.tod.set(+e.target.value); $('#hourv').textContent = clockAt(+e.target.value); };
$('#flow').checked = store.get('flow', true);
const flow = () => { if (ride) ride.tod.speed = $('#flow').checked ? 1 : 0; };
$('#flow').onchange = () => { store.set('flow', $('#flow').checked); flow(); };
const paintQ = () => { for (const b of $$('#quality button')) b.setAttribute('aria-pressed', String(b.dataset.q === String(quality))); };
for (const b of $$('#quality button')) b.onclick = () => { quality = b.dataset.q; store.set('quality', quality); paintQ(); if (ride) { ride.applyQuality(level()); ride.setScale(1); slow.t = performance.now(); } };
paintQ();
for (const d of $$('dialog')) { d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); }
$('#again').onclick = () => location.reload();

// ---------------------------------------------------------------- phone manners
let lock = null;
async function wake() { try { lock = await navigator.wakeLock?.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (document.hidden) { sound?.sleep(); store.set('km', Math.round(km * 10) / 10); } else if (boarded) { if (!store.get('muted', false)) sound?.wake(); wake(); last = performance.now(); } });
addEventListener('pagehide', () => store.set('km', Math.round(km * 10) / 10));
setInterval(flow, 2000);

// ---------------------------------------------------------------- postcards
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
const PLACE = { fields: 'the rice fields', lake: 'the lake', pine: 'the cedar woods', tunnel: 'the tunnel', viaduct: 'the great viaduct', town: 'the station', river: 'the river' };

function postcard() {
  ride.draw(0);
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), m = 44, ph = 1010, pw = W - m * 2;
  x.fillStyle = '#f6eedd'; x.fillRect(0, 0, W, H);
  const k = Math.max(pw / canvas.width, ph / canvas.height), sw = pw / k, sh = ph / k;
  x.drawImage(canvas, (canvas.width - sw) / 2, (canvas.height - sh) * 0.5, sw, sh, m, m, pw, ph);
  x.fillStyle = xmas ? '#a51c26' : '#12307a'; x.fillRect(m, m + ph + 26, pw, 16); x.fillStyle = '#c98a1e'; x.fillRect(m, m + ph + 18, pw, 4);
  const font = (w, s) => `${w} ${s}px "Zen Kaku Gothic New", system-ui, sans-serif`;
  x.fillStyle = '#14182a'; x.textBaseline = 'alphabetic'; x.font = font(900, 62); x.fillText(xmas ? 'Merry Christmas!' : 'Golden Shinkansen', m, 1178);
  const t = ride.tod.t, kmh = Math.round(ride.state.v * 3.6);
  x.font = font(500, 34); x.fillStyle = '#4a4c5a';
  x.fillText(`${clockAt(t)}, ${skyAt(t).toLowerCase()} by ${PLACE[ride.place()] ?? 'the line'}, ${kmh} km/h`, m, 1232, pw);
  x.fillText(GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), m, 1296, pw - 200);
  x.textAlign = 'right'; x.font = font(700, 46); x.fillStyle = xmas ? '#a51c26' : '#12307a'; if (xmas) x.font = font(700, 30); x.fillText(xmas ? 'メリークリスマス' : '黄昏', W - m, 1296);
  return new Promise((r, j) => c.toBlob((b) => (b ? r(b) : j(new Error('no picture'))), onComputer() ? 'image/png' : 'image/jpeg', 0.92));
}
const link = () => GAME_URL + (xmas ? '?xmas=1' : '');
const words = () => xmas ? `Merry Christmas from the Golden Shinkansen! ${Math.round(ride.state.v * 3.6)} km/h through the snow, and Santa is flying alongside. Hop on: ${link()}` : `I'm riding the Golden Shinkansen at ${Math.round(ride.state.v * 3.6)} km/h, next stop ${ride.nextStation().name}. Hop on: ${GAME_URL}`;

$('#share').onclick = async () => {
  if (!ride) return;
  const text = words();
  let file = null;
  try { const pic = await postcard(); file = new File([pic], `golden-shinkansen.${pic.type === 'image/png' ? 'png' : 'jpg'}`, { type: pic.type }); } catch {}
  sharePanel(file, text);
};
function sharePanel(file, text) {
  $('#sharePanel')?.remove();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog'), pc = onComputer(), can = !!navigator.share;
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share a postcard');
  const main = !pc && can;
  d.innerHTML = `<header><h2>Your postcard</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Postcard with the current view">` : ''}
    ${main ? '' : '<textarea readonly rows="3" aria-label="Text to share"></textarea>'}
    <div>${main ? `<button type="button" class="gold" data-a="send">Share</button>${src ? '<button type="button" data-a="save">Save picture</button>' : ''}`
    : `${src ? '<button type="button" class="gold" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${can ? '<button type="button" data-a="more">More…</button>' : ''}`}</div>
    <p role="status">${main ? '' : src ? 'Copy the picture and paste it (Ctrl+V, ⌘V on a Mac) into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea'), note = (t) => { d.querySelector('[role=status]').textContent = t; };
  if (box) box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  const system = async () => {
    if (file && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text });
    else await navigator.share({ title: 'Golden Shinkansen', text, url: link() });
  };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async (e) => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'send') try { await system(); d.close(); } catch (err) { if (err?.name !== 'AbortError') { try { await navigator.clipboard.writeText(text); note('Sharing did not open, so the text and link were copied.'); } catch { note('Sharing did not open. Save the picture instead.'); } } }
    if (a === 'img') try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); note('Picture copied. Now paste it into your chat.');
    } catch { save(); note("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); note('Text and link copied.'); } catch { box.select(); note('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); note('Picture saved.'); }
    if (a === 'more') try { await system(); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
