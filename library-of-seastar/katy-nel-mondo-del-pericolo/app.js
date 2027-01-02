// Stage, camera, captions and controls. The story itself is in story.js.
import { THREE, U, INK } from './ink.js';
import { scene, pops, clouds, suns, updateBits } from './world.js';
import { WORDS } from './words.js';
import { audio, sfx } from './audio.js';
import { makeStory } from './story.js';
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const APP = 'katy-nel-mondo-del-pericolo', $ = s => document.querySelector(s);
const store = { get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} } };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- stage ---
const canvas = $('#gl'), R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.outputColorSpace = THREE.LinearSRGBColorSpace;
const FOV = 26, cam = new THREE.PerspectiveCamera(FOV, 1, .5, 400); let W = 1, H = 1, ox = 0, oy = 0, fw = .9, fh = .6;
function layout(w, h) {
  W = w; H = h; cam.aspect = w / h; const port = h > w * 1.02, low = !port && h < 520;
  [ox, oy, fw, fh] = port ? [0, .11, .94, .5] : low ? [.08, .0, .8, .66] : [0, .07, .9, .66];
  cam.setViewOffset(w, h, -ox * w, -oy * h, w, h); cam.updateProjectionMatrix();
  U.uPx.value = 2 * Math.tan(FOV * Math.PI / 360) / h; U.uLine.value = Math.max(1.7, Math.min(3.6, Math.min(w, h) / 230)); U.uCell.value = Math.max(20, Math.min(w, h) / 20); U.uSky.value.w = w / h;
  return { port, low };
}
function resize() {
  const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false); const { port, low } = layout(w, h);
  U.uRes.value.set(w, h); document.documentElement.style.setProperty('--u', port ? Math.max(.5, Math.min(1.1, w / 610)) : low ? .5 : Math.max(.62, Math.min(1.15, w / 1450))); cover();
}
// --- tweens ---
export const E = { lin: k => k, io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, out: k => 1 - (1 - k) ** 3, in: k => k * k * k, back: k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2, bounce: k => { const n = 7.5625, d = 2.75; return k < 1 / d ? n * k * k : k < 2 / d ? n * (k -= 1.5 / d) * k + .75 : k < 2.5 / d ? n * (k -= 2.25 / d) * k + .9375 : n * (k -= 2.625 / d) * k + .984375; } };
let tok = 0; const tws = new Set();
const tw = (d, f, e = E.io, { own = tok, delay = 0, key } = {}) => { if (key) for (const q of tws) if (q.key === key) tws.delete(q); return new Promise(r => tws.add({ t: -delay, d: Math.max(.001, d), f, e, r, own, key })); };
const wait = d => tw(d, () => {});
// --- camera ---
const shot = { x: 0, y: 1.5, z: 0, w: 4, h: 4, yaw: 0, pitch: .05 }, orb = { yaw: 0, pitch: 0, ty: 0, tp: 0 }; let shake = 0, lift = 0;
const camTo = (o, d = 1.4, e = E.io, arc = 0) => { const a = { ...shot }, b = { ...shot, ...o }; return tw(calm ? d * .6 : d, (k, r) => { for (const q in b) shot[q] = a[q] + (b[q] - a[q]) * k; lift = Math.sin(Math.PI * Math.min(1, r)) * arc; }, e, { own: -1, key: 'cam' }); };
function aim(t) {
  const th = Math.tan(FOV * Math.PI / 360), d = Math.max(shot.h / (2 * th * fh), shot.w / (2 * th * cam.aspect * fw)) * (1 + lift * .9), yaw = shot.yaw + orb.yaw, p = Math.min(1.3, shot.pitch + orb.pitch + lift * .62);
  const s = shake * .09, sx = Math.sin(t * 71) * s, sy = Math.cos(t * 83) * s;
  cam.position.set(shot.x + Math.sin(yaw) * Math.cos(p) * d + sx, Math.max(.4, shot.y + Math.sin(p) * d + sy), shot.z + Math.cos(yaw) * Math.cos(p) * d); cam.lookAt(shot.x + sx, shot.y + sy, shot.z); cam.updateMatrixWorld();
  U.uOff.value.set(shot.x * 16 + yaw * 420, shot.y * 12 - p * 420);
}
const V = new THREE.Vector3();
const toScreen = (x, y, z) => { V.set(x, y, z).project(cam); return [(V.x * .5 + .5) * W, (-V.y * .5 + .5) * H, V.z < 1]; };
const where = (o, off = [0, 0, 0]) => { o.getWorldPosition(V); return [V.x + off[0], V.y + off[1], V.z + off[2]]; };
// --- handwriting ---
const svg = (k, style = '') => { const o = WORDS[k]; return `<svg class="w" viewBox="0 -52 ${o.w} 66" style="width:calc(${o.w}px * var(--u));${style}" aria-hidden="true"><path d="${o.d ||= o.p.map(q => { let s = ''; for (let i = 0; i < q.length; i += 2) s += (i ? 'L' : 'M') + q[i] + ' ' + q[i + 1]; return s + 'Z'; }).join('')}"/></svg>`; };
const cap = $('#cap'); let capN = 0;
function caption(words, text, add = false) {
  const n = ++capN, draw = () => { if (n !== capN) return; cap.className = ''; let a = .05; const h = words.split(' ').map(k => { const d = .12 + WORDS[k].w / 620; const s = svg(k, `--d:${d.toFixed(2)}s;--a:${a.toFixed(2)}s`); a += d * .8; return s; }).join(''); if (add) cap.insertAdjacentHTML('beforeend', h); else cap.innerHTML = h; cap.setAttribute('aria-label', text); sfx.pen(Math.min(2.2, a)); };
  if (add || !cap.firstChild) draw(); else { cap.className = 'out'; setTimeout(draw, 260); }
}
const bubs = new Set();
function bubble(obj, off, words, text, { breaks = [], life = 0, cls = '' } = {}) { const e = document.createElement('div'); e.className = 'bub ' + cls; e.setAttribute('role', 'status'); e.setAttribute('aria-label', text); e.innerHTML = words.split(' ').map((k, i) => svg(k) + (breaks.includes(i) ? '<br>' : '')).join(''); $('#ui').prepend(e); const b = { e, obj, off, s: 0 }; bubs.add(b); tw(.45, k => { b.s = k; }, E.back); sfx.pop(); const kill = () => tw(.2, k => { b.s = 1 - k; }, E.in).then(() => { e.remove(); bubs.delete(b); }); if (life) wait(life).then(kill); return kill; }
// --- touch ---
let want = null, sling = null, held = false, pd = null; const hint = $('#hint'), ray = new THREE.Raycaster();
const touch = (obj, off, { pull = false, press = false, delay = .5, any = null, dir = 0 } = {}) => new Promise(res => { want = { list: any || [{ obj, off }], i: 0, n: 0, res, pull, press, dir, at: delay }; }); // any: several targets, tapped in any order
const unwant = () => { want = null; hint.className = ''; };
const act = (i = want?.i) => { if (want) { const w = want; unwant(); sfx.tap(); w.res(i); return true; } return false; };
function tap(x, y) {
  if (want) { let bi = -1, bd = want.list.length > 1 ? 48 : Math.max(85, Math.min(W, H) * .14); want.list.forEach((q, i) => { const [a, b] = toScreen(...where(q.obj, q.off)), d = Math.hypot(a - x, b - y); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0) return act(bi); }
  ray.setFromCamera(new THREE.Vector2(x / W * 2 - 1, -(y / H) * 2 + 1), cam);
  for (const h of ray.intersectObjects(scene.children, true)) { let o = h.object; if (h.object.isInstancedMesh) continue;
    while (o && o !== scene) { const wi = want ? want.list.findIndex(q => q.obj === o) : -1; if (wi >= 0) return act(wi); if (o.userData.actor) return story.poke(o.userData.actor); if (o.userData.sun) { o.userData.spin = 9; return sfx.ding(); } if (clouds.includes(o)) { o.userData.hop = 1; return sfx.pop(); } if (pops.includes(o)) { o.userData.wob = 1; return sfx.boing(); } o = o.parent; }
    if (h.distance > 0 && h.point.y > .05) break; }
}
canvas.addEventListener('pointerdown', e => { audio.start(); pd = { x: e.clientX, y: e.clientY, m: 0, oy: orb.ty, op: orb.tp }; held = true; try { canvas.setPointerCapture(e.pointerId); } catch {} if (sling) sling.pull(0, 0); else if (want?.press) { const w = want; tap(pd.x, pd.y); if (want !== w) pd.m = 99; } });
canvas.addEventListener('pointermove', e => { if (!pd) return; const dx = e.clientX - pd.x, dy = e.clientY - pd.y; pd.m = Math.max(pd.m, Math.hypot(dx, dy)); if (sling) return sling.pull(dx, dy); if (pd.m > 10 && pd.m < 98 || pd.m > 110) { orb.ty = Math.max(-.6, Math.min(.6, pd.oy - dx / W * 1.5)); orb.tp = Math.max(-.12, Math.min(.5, pd.op + dy / H * .9)); } });
const up = e => { if (!pd) return; held = false; const p = pd; pd = null; if (sling) { const s = sling; return s.let(p.m); } if (p.m <= 12 && e.type === 'pointerup') tap(p.x, p.y); orb.ty = orb.tp = 0; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
// --- story flow ---
let cur = -1, busy = false; const nextB = $('#next'), prevB = $('#prev'), dots = $('#dots');
const api = { THREE, scene, tw, wait, E, camTo, shot, caption, bubble, touch, sfx, audio, where, toScreen, get held() { return held; }, setSling(s) { sling = s; hint.className = ''; }, shake(v = 1) { shake = Math.max(shake, v); if (navigator.vibrate && v > .6) try { navigator.vibrate(20); } catch {} },
  done() { nextB.classList.add('go'); document.body.dataset.done = cur; }, night(v) { U.uNight.value = v; document.body.classList.toggle('night', v > .5); $('meta[name=theme-color]').content = v > .5 ? '#201b3e' : '#eef2ec'; }, get nightK() { return U.uNight.value; }, blue(v) { U.uBlue.value = v; }, floodAt(x, z) { U.uFlood.value.x = x; U.uFlood.value.z = z; }, snap, finish() { nextB.classList.remove('go'); document.body.dataset.done = cur; $('#end').hidden = false; recap = buildRecap(); recap.catch(() => {}); store.set('finito', true); }, calm, popUp, calmHint() { unwant(); }, sky([x, y]) { U.uSky.value.x = x; U.uSky.value.y = y; }, floodR: () => [U.uFlood.value.w, U.uSky.value.z], flood(r, sky) { U.uFlood.value.w = r; U.uSky.value.z = sky; } };
const story = makeStory(api), N = story.scenes.length;
for (let i = 0; i < N; i++) { const b = document.createElement('button'); b.innerHTML = '<i></i>'; b.setAttribute('aria-label', 'Scena ' + (i + 1)); b.onclick = () => { audio.start(); if (i !== cur) go(i); }; dots.append(b); }
function popUp(x, late = 0) { // scenery near x stands up, the rest lies down again
  for (const g of pops) { const u = g.userData, near = Math.abs(g.position.x - x) < 27; if (near && u.want !== 1) { u.want = 1; const a = u.up; tw(.75, k => { u.up = a + (1 - a) * k; }, E.back, { own: -1, key: g.uuid, delay: late + Math.abs(g.position.x - x) * .03 + Math.random() * .25 }); } else if (!near && u.want === 1) { u.want = 0; const a = u.up; tw(.5, k => { u.up = a * (1 - k); }, E.in, { own: -1, key: g.uuid, delay: Math.random() * .2 }); } }
}
function go(i, first = false) {
  if (i < 0 || i >= N) return; const S = story.scenes[i], from = cur; cur = i; tok++; for (const q of tws) if (q.own !== -1) tws.delete(q); unwant(); sling = null; held = false; orb.ty = orb.tp = 0;
  for (const b of bubs) b.e.remove(); bubs.clear(); capN++; cap.innerHTML = ''; $('#end').hidden = true; nextB.classList.remove('go'); delete document.body.dataset.done; document.body.dataset.scene = i;
  prevB.disabled = i === 0; nextB.disabled = i === N - 1; [...dots.children].forEach((b, j) => { b.className = j < i ? 'was' : j === i ? 'now' : ''; if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  audio.mood(S.mood); const col = S.colour || 0, night = S.night || 0; $('#flash').className = ''; $('#pola').className = '';
  if (col && U.uFlood.value.w < 60) { api.floodAt(S.x, 0); const r = U.uFlood.value.w; tw(.9, k => api.flood(r + (90 - r) * k, 3.4 * k), E.in, { own: -1, key: 'flood' }); } else if (!col && U.uFlood.value.w > 0) { const r = Math.min(70, U.uFlood.value.w), z = U.uSky.value.z; tw(.6, k => api.flood(r * (1 - k), z * (1 - k)), E.io, { own: -1, key: 'flood' }); } else tws.forEach(q => { if (q.key === 'flood') { q.f(1, 1); tws.delete(q); } });
  { const a = U.uNight.value; if (a !== night) tw(.9, k => api.night(a + (night - a) * k), E.io, { own: -1, key: 'night' }); else for (const q of tws) if (q.key === 'night') tws.delete(q); }
  api.blue(S.blue || 0); S.set(); const far = from < 0 ? 0 : Math.abs(story.scenes[from].x - S.x), d = first ? 0 : far > 5 ? 2.1 : 1.3;
  popUp(S.x, first ? .9 : d * .5);
  if (far > 5) { sfx.whoosh(); for (let q = 0; q < 7; q++) sfx.flap(d * .55 + q * .09); }
  if (first) { Object.assign(shot, S.shot); lift = 0; return wait(.9).then(() => S.run()); }
  camTo(S.shot, d, E.io, far > 5 ? .9 : .05).catch(() => {}); return wait(d * .82).then(() => S.run());
}
nextB.onclick = () => { audio.start(); sfx.tap(); go(cur + 1); }; prevB.onclick = () => { audio.start(); sfx.tap(); go(cur - 1); }; $('#again').onclick = () => { go(0); };
document.addEventListener('click', e => { if (e.detail) e.target.closest?.('#ui button, header button')?.blur(); });
addEventListener('keydown', e => { if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key, onB = document.activeElement?.tagName === 'BUTTON'; if (cur < 0) { if (k === 'ArrowRight') $('#play').click(); return; }
  if (k === 'ArrowRight' && cur < N - 1) nextB.click(); else if (k === 'ArrowLeft' && cur > 0) prevB.click(); else if ((k === ' ' || k === 'Enter') && !onB) { e.preventDefault(); audio.start(); if (e.repeat) return; if (sling) sling.let(0); else if (!act()) held = true; } });
addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') held = false; });
// --- cover: the camera dives from the blue-pen Katy into the 3D one ---
const TITLE_W = ['katy', 'nel2', 'mondo2', 'del', 'pericolo_t'];
const desk = $('#desk'), sheets = $('#sheets'), AR = 1160 / 2061; let cv = null; $('#title h1').innerHTML = TITLE_W.map(k => svg(k)).join('');
function cover() { if (cur >= 0) return; const two = W > H * .9, im = sheets.children; let w = two ? Math.max(W / 2, H * AR) : Math.max(W, H * AR), h = w / AR; cv = { x: two ? W / 2 - w : (W - w) / 2, y: two ? Math.min(0, (H - h) * .28) : (H - h) * .5, w, h };
  Object.assign(sheets.style, { left: cv.x + 'px', top: cv.y + 'px', width: w * (two ? 2 : 1) + 'px', height: h + 'px' }); im[0].style.left = 0; im[1].style.left = w + 'px'; im[1].hidden = !two; }
$('#play').onclick = () => { if (busy) return; busy = true; audio.start(); sfx.whoosh(); go(0, true); aim(0); scene.updateMatrixWorld(true);
  const a = toScreen(0, 3.35, .2), b = toScreen(0, 1.9, .2), s = (b[1] - a[1]) / ((1050 - 615) / 2576 * cv.h), px = 365 / 1450 * cv.w, py = 1050 / 2576 * cv.h; desk.classList.add('gone'); sheets.style.transform = `translate(${b[0] - cv.x - px * s}px,${b[1] - cv.y - py * s}px) scale(${s})`; $('#orig').hidden = false; setTimeout(() => desk.remove(), 1600); };
// --- original drawing ---
const P1 = [1, 1450, 2576], P3 = [3, 1450, 2576], FR = [[P1, 62, 268, 702, 1238], [P1, 702, 295, 1442, 1242], [P1, 72, 1252, 712, 1860], [P1, 722, 1246, 1416, 2018], [P3, 30, 415, 1428, 1225]];
const PAIR = [[0, 1], [1, 2], [2, 2, 360, 180, 720, 720], [3, 3, 0, 560, 720, 1018], [3, 3, 170, 180, 700, 800], [4, 3, 0, 100, 720, 1018], [4, 3, 60, 100, 420, 560], [4, 4]]; // blue frame + coloured drawing (and the part of it) of each scene
$('#orig').onclick = () => { const [f, dn, a = 0, b = 0, c = 720, e = 1018] = PAIR[cur], [[pg, pw], x0, y0, x1, y1] = FR[f], d = document.createElement('dialog'), side = W > H; d.id = 'peek'; d.className = side ? 'side' : ''; d.setAttribute('aria-label', 'I disegni originali di questa scena');
  const mk = (src, full, x, y, w, h, alt) => { const s = side ? Math.min((W * .5 - 34) / w, (H - 70) / h) : Math.min((W - 44) / w, (H * .5 - 40) / h); return `<div style="width:${w * s}px;height:${h * s}px"><img src="${src}" alt="${alt}" style="width:${full * s}px;left:${-x * s}px;top:${-y * s}px"></div>`; };
  d.innerHTML = mk(`disegni/pagina-${pg}.webp`, pw, x0, y0, x1 - x0, y1 - y0, 'La pagina scritta in blu') + mk(`disegni/disegno-${dn}.webp`, 720, a, b, c - a, e - b, 'Il disegno a colori'); d.onclick = () => d.close(); d.onclose = () => d.remove(); document.body.append(d); d.showModal(); sfx.flap(); };
// The selfie: a real picture of the scene, on a little instant photo.
function snap() { const f = $('#flash'), p = $('#pola'); f.className = p.className = ''; void f.offsetWidth; f.className = 'on'; sfx.click(); R.render(scene, cam); const s = Math.min(canvas.width, canvas.height * .62), x = p.querySelector('canvas').getContext('2d'); x.drawImage(canvas, (canvas.width - s) / 2, (canvas.height * .56) - s / 2, s, s, 0, 0, 300, 300); p.style.setProperty('--r', (Math.random() * 14 - 7).toFixed(1) + 'deg'); p.className = 'on'; }
// --- buttons ---
const snd = $('#snd'); const setSnd = v => { snd.setAttribute('aria-pressed', v); audio.set(v); store.set('suono', v); }; setSnd(store.get('suono', true)); snd.onclick = () => { audio.start(); setSnd(snd.getAttribute('aria-pressed') !== 'true'); };
const full = $('#full'); full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
full.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; full.setAttribute('aria-pressed', on); full.title = on ? 'Esci da schermo intero' : 'Schermo intero'; full.setAttribute('aria-label', full.title); });
document.addEventListener('visibilitychange', () => { audio.hush(document.hidden); });
// --- share ---
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, ''), TITLE = 'Katy nel mondo del pericolo', onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches; let recap = null;
async function buildRecap() {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1350; const top = 200, ih = 1060;
  if (cur >= 0) { const w0 = W, h0 = H; R.setPixelRatio(1); R.setSize(1080, ih, false); layout(1080, ih); oy = 0; cam.setViewOffset(1080, ih, 0, 0, 1080, ih); const f = fh; fh = .84; U.uRes.value.set(1080, ih); aim(0); R.render(scene, cam); x.drawImage(canvas, 0, top); fh = f; resize(); aim(0); R.render(scene, cam); }
  else { const im = sheets.firstElementChild; await im.decode(); x.drawImage(im, 0, 215, 1160, 1138, 0, top, 1080, ih); }
  x.fillStyle = '#eef2ec'; x.fillRect(0, 0, 1080, top); x.fillRect(0, top + ih, 1080, 90); x.strokeStyle = '#b4bfb5'; x.lineWidth = 1.5; x.beginPath(); for (let i = 20; i < 1080; i += 40) { x.moveTo(i, 0); x.lineTo(i, top); x.moveTo(i, top + ih); x.lineTo(i, 1350); } for (const y of [20, 60, 100, 140, 180, 1300, 1340]) { x.moveTo(0, y); x.lineTo(1080, y); } x.stroke();
  x.fillStyle = x.strokeStyle = INK; x.lineWidth = 7; x.strokeRect(3.5, top, 1073, ih); const ks = TITLE_W, tot = ks.reduce((a, k) => a + WORDS[k].w + 26, -26), s = Math.min(2.2, 940 / tot); let px = (1080 - tot * s) / 2; for (const k of ks) { svg(k); x.save(); x.translate(px, 142); x.scale(s, s); x.fill(new Path2D(WORDS[k].d), 'evenodd'); x.restore(); px += (WORDS[k].w + 26) * s; }
  x.font = '30px system-ui, sans-serif'; x.textAlign = 'center'; x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 540, 1318); return new Promise(r => c.toBlob(r, 'image/png'));
}
async function share() {
  const text = `${TITLE}: una storia scritta in blu e disegnata a colori, viva in 3D. ${GAME_URL}`, blob = await (recap && !$('#end').hidden ? recap : buildRecap()).catch(() => null), file = blob && new File([blob], APP + '.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try { if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text }); if (navigator.share) return await navigator.share({ title: TITLE, text, url: GAME_URL }); } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
$('#share').onclick = $('#shareEnd').onclick = share;
function sharePanel(file, text) {
  $('#sharePanel')?.close(); const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'sharePanel'; d.setAttribute('aria-label', 'Condividi');
  d.innerHTML = `<header><h2>Condividi</h2><button type="button" data-a="close" aria-label="Chiudi">✕</button></header>${src ? `<img src="${src}" alt="Immagine da condividere">` : ''}<textarea readonly rows="3" aria-label="Testo da condividere"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copia immagine</button>' : ''}<button type="button" data-a="txt">Copia testo + link</button>${src ? '<button type="button" data-a="save">Scarica immagine</button>' : ''}${navigator.share ? '<button type="button" data-a="more">Altro…</button>' : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; }; box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => { if (e.target === d) return d.close(); const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Immagine copiata. Ora incollala nella chat.'); } catch { save(); say("Qui l'immagine non si può copiare: è stata scaricata."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Testo e link copiati.'); } catch { box.select(); say('Testo selezionato: premi Ctrl+C per copiarlo.'); }
    if (a === 'save') { save(); say('Immagine scaricata.'); } if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: TITLE, text, url: GAME_URL }); } catch {} };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
// --- loop ---
let last = 0, T = 0;
function frame(ms) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms; if (cur < 0 || document.hidden) return; T += dt; U.uT.value = T;
  for (const q of [...tws]) { if (!tws.has(q)) continue; q.t += dt; if (q.t < 0) continue; const r = Math.min(1, q.t / q.d); q.f(q.e(r), r); if (r >= 1) { tws.delete(q); q.r(); } }
  orb.yaw += (orb.ty - orb.yaw) * (1 - Math.exp(-dt * 7)); orb.pitch += (orb.tp - orb.pitch) * (1 - Math.exp(-dt * 7)); shake *= Math.exp(-dt * 5); if (calm) shake = 0;
  story.update(dt, T); updateBits(dt);
  for (const g of pops) { const u = g.userData, k = u.up, v = Math.abs(g.position.x - shot.x) < 75; g.visible = v; if (!v) continue; u.wob = (u.wob || 0) * Math.exp(-dt * 3); g.rotation.x = -Math.PI / 2 * (1 - k); g.rotation.z = Math.sin(T * 22) * u.wob * .09 + (k > .9 ? Math.sin(T * 1.1 + g.position.x) * .008 : 0); g.scale.z = Math.max(.05, Math.min(1, k)); }
  for (const c of clouds) { const u = c.userData; u.hop = (u.hop || 0) * Math.exp(-dt * 3); c.position.y = u.y + Math.sin(T * .6 + c.position.x) * .18 + u.hop * .8; c.scale.setScalar(1 + u.hop * .25); c.position.x += u.v * dt; if (c.position.x > u.x0 + 60) c.position.x = u.x0 - 60; }
  for (const s of suns) { const u = s.userData; u.spin *= Math.exp(-dt * 1.4); u.rays.rotation.z += dt * (.22 + u.spin); u.rays.scale.setScalar(1 + Math.sin(T * 2.2) * .035); s.rotation.z = Math.sin(T * .9) * .07; }
  aim(T);
  if (want) { want.at -= dt; if (want.at < 0) { want.n += dt; if (want.n > 1.7) { want.n = 0; want.i = (want.i + 1) % want.list.length; } const q = want.list[want.i], [x, y] = toScreen(...where(q.obj, q.off)); hint.style.transform = `translate(${Math.max(50, Math.min(W - 50, x))}px,${Math.max(50, Math.min(H - 50, y))}px)`; hint.className = want.pull ? 'on pull' + (want.dir ? ' right' : '') : 'on'; } }
  for (const b of bubs) { const [x, y] = toScreen(...where(b.obj, b.off)), w = b.e.offsetWidth, h = b.e.offsetHeight, l = Math.max(8, Math.min(W - w - 8, x - w * .42)); b.e.style.transform = `translate(${l}px,${Math.max(8, y - h - 18)}px) scale(${Math.max(.001, b.s)}) rotate(${Math.sin(T * 2) * .8}deg)`; }
  R.render(scene, cam);
}
addEventListener('resize', resize); resize(); R.compile(scene, cam); requestAnimationFrame(frame);
