import { THREE, V, U, setup } from './sdf.js';
import { buildGirl } from './girl.js';
import { SHAPES } from './shapes.js';
import { floor } from './floor.js';

const APP = 'sofias-red-dress', $ = s => document.querySelector(s), PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const nav = (how, ...a) => { try { history[how](...a); } catch {} };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const cv = $('#gl'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 260);
setup(R); R.setClearColor(0xf4f1eb, 1);
const tl = new THREE.TextureLoader(), page = tl.load('art/drawing.webp');

// ---------- camera: everything glides towards "goal" ----------
const GROUND = -5.1, HOME_T = V(1.5, 5.1, 0), SHEET_Y = 5.55, cur = { t: HOME_T.clone(), az: 0, po: 1.5, d: 60 }, goal = { t: HOME_T.clone(), az: 0, po: 1.5, d: 60 };
let who = -1, fly = 0, idle = 0, homeD = 50, spinV = 0, lim = { a: -1e9, b: 1e9, d0: 10, d1: 90 };
function fit() {
  const w = innerWidth, h = innerHeight, k = Math.tan(15 * PI / 180), a = w / h; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(w, h, false); cam.aspect = a; cam.updateProjectionMatrix();
  const old = homeD; homeD = Math.max(11.1 / k, 7.5 / (k * a)) + 1; U.uPx.value = k * 2 / h * 1.05; if (who < 0) { goal.d *= homeD / old; cur.d *= homeD / old; } else focusDist();
  lim.d1 = who < 0 ? homeD * 1.35 : lim.d1;
}
const focusDist = () => { const a = innerWidth / innerHeight, c = cast[who]; goal.d = c.view[2] * 1.12 * (a < .8 ? Math.min(1.9, .8 / a) : 1); lim.d0 = goal.d * .45; lim.d1 = goal.d * 2; };
function place() { const s = Math.sin(cur.po); cam.position.set(cur.t.x + Math.sin(cur.az) * s * cur.d, Math.max(GROUND + .4, cur.t.y + Math.cos(cur.po) * cur.d), cur.t.z + Math.cos(cur.az) * s * cur.d); cam.lookAt(cur.t); const y = cur.az - .3; U.uSun.value.set(-.45 * Math.cos(y) + .62 * Math.sin(y), .75, .45 * Math.sin(y) + .62 * Math.cos(y)).normalize(); const hide = innerHeight > 480 && who >= 0 ? -.05 : 0; cam.setViewOffset(innerWidth, innerHeight, 0, -hide * innerHeight * 1, innerWidth, innerHeight); }

// ---------- build ----------
const ring = new THREE.Group(); let cast = [], drawing, built = false;
const pause = () => new Promise(r => setTimeout(r));
let ms = 0;
async function build() { const t0 = performance.now();
  await pause(); cast.push(buildGirl()); scene.add(cast[0].g); await pause();
  for (const make of SHAPES) { const o = make(); cast.push(o); ring.add(o.g); await pause(); } scene.add(ring);
  floor(scene, GROUND, [[.5, 0, 2.9, 2.2], ...cast.slice(1).map(c => [c.g.position.x, c.g.position.z, Math.max(.5, c.size[0] * .9), .55])]);
  drawing = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 20.6), new THREE.MeshBasicMaterial({ map: page, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); page.colorSpace = THREE.NoColorSpace; drawing.position.set(1.7, SHEET_Y, 0); drawing.renderOrder = 99; scene.add(drawing);
  built = true; ms = Math.round(performance.now() - t0);
}

// ---------- the drawing on top ----------
let sheet = 1, sheetTo = 1;
function showDrawing(on) { sheetTo = on ? 1 : 0; $('#paper').setAttribute('aria-pressed', on); const t = on ? 'Torna al 3D' : 'Mostra il disegno'; $('#paper').title = t; $('#paper').setAttribute('aria-label', t); if (on) { leave(); home(); goal.po = PI / 2 - .01; goal.t.y = SHEET_Y; spinV = 0; } else if (who < 0) home(); }
function home() { goal.t.copy(HOME_T); goal.d = homeD; goal.po = 1.47; goal.az = Math.round(cur.az / (2 * PI)) * 2 * PI; lim = { a: -1e9, b: 1e9, d0: homeD * .3, d1: homeD * 1.35 }; fly = 1; }

// ---------- visiting someone ----------
function visit(i, push = true) {
  i = (i + cast.length) % cast.length; const c = cast[i], first = who < 0; if (sheetTo) showDrawing(false); who = i; idle = 0; spinV = 0; fly = 1;
  const turn = Math.round(cur.az / (2 * PI)) * 2 * PI; cur.az -= turn; goal.az = c.view[0]; goal.po = c.view[1]; goal.t.copy(c.centre); lim = { a: c.az[0], b: c.az[1] }; focusDist(); c.tap = calm ? 99 : -.55; if (!i && !calm && swirl > SWIRL) swirl = -.55;
  $('#name').textContent = c.name; $('#pic').style.backgroundPosition = `${i / (cast.length - 1) * 100}% 0`; $('#card').hidden = $('#back').hidden = false;
  if (push && first) nav('pushState', { who: 1 }, '', '#' + c.id); else nav('replaceState', history.state, '', '#' + c.id);
}
function leave() { if (who < 0) return; who = -1; $('#card').hidden = $('#back').hidden = true; home(); if (history.state?.who) history.back(); else nav('replaceState', null, '', location.pathname + location.search); }
addEventListener('popstate', () => { if (who >= 0) { who = -1; $('#card').hidden = $('#back').hidden = true; home(); } });
$('#back').onclick = leave; $('#prev').onclick = () => visit(who - 1); $('#next').onclick = () => visit(who + 1); const poke = i => { cast[i].tap = 0; if (!i && !calm) swirl = 0; }; $('#who').onclick = () => poke(who); $('#paper').onclick = () => showDrawing(!sheetTo);

// What is under the finger? The nearest thing touched, or the closest one if the finger just missed.
const ray = V();
function pick(x, y, touch) {
  const w = innerWidth, h = innerHeight, k = h / 2 / Math.tan(15 * PI / 180), slop = touch ? 20 : 8; let best = 1e9, hit = -1; cam.updateMatrixWorld();
  cast.forEach((c, i) => { c.sync(); let m = 1e9, near = 1e9; for (const b of c.balls) { const D = cam.position.distanceTo(b.c); ray.copy(b.c).project(cam); if (ray.z > 1) continue; const d = Math.hypot((ray.x + 1) / 2 * w - x, (1 - ray.y) / 2 * h - y) - b.r * k / D; m = Math.min(m, d); if (d <= 0) near = Math.min(near, D); } const score = m <= 0 ? near : m < slop ? 1000 + m : 1e9; if (score < best) best = score, hit = i; });
  return hit;
}

// ---------- fingers, mouse, keys ----------
const P = new Map(); let moved = 0, pinch = 0, downAt = 0, multi = false;
const turn = (dx, dy) => { const k = (who < 0 ? 5.2 : 4.4) / Math.min(innerWidth, innerHeight, 900); goal.az = clamp(goal.az - dx * k, lim.a, lim.b); goal.po = clamp(goal.po - dy * k * .8, who > 0 ? .35 : .18, who > 0 ? 1.95 : 1.54); idle = 0; fly = Math.min(fly, .2); };
cv.onpointerdown = e => { try { cv.setPointerCapture(e.pointerId); } catch {} if (!P.size) { moved = 0; downAt = performance.now(); multi = false; } P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size > 1) multi = true, pinch = 0; spinV = 0; idle = 0; };
cv.onpointermove = e => {
  const q = P.get(e.pointerId); if (!q) { if (built && e.pointerType === 'mouse') cv.classList.toggle('over', !sheetTo && pick(e.clientX, e.clientY, false) >= 0); return; }
  const dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; moved += Math.hypot(dx, dy); if (!built) return;
  if (P.size === 1) { if (moved > 6) { if (sheetTo) showDrawing(false); turn(dx, dy); spinV = spinV * .6 + dx * .4; cv.classList.add('drag'); } }
  else { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) goal.d = clamp(goal.d * pinch / d, lim.d0, lim.d1); pinch = d; turn(dx / 2, dy / 2); }
};
cv.onpointerup = cv.onpointercancel = e => {
  if (!P.delete(e.pointerId)) return; pinch = 0; if (P.size) return; cv.classList.remove('drag'); if (!built) return;
  if (moved < 9 && !multi && e.type === 'pointerup' && performance.now() - downAt < 600) { if (sheetTo) return showDrawing(false); const i = pick(e.clientX, e.clientY, e.pointerType !== 'mouse'); if (i >= 0) i === who ? poke(i) : visit(i); else if (who >= 0) leave(); spinV = 0; }
  else if (Math.abs(spinV) < 1.5) spinV = 0;
};
cv.addEventListener('wheel', e => { e.preventDefault(); goal.d = clamp(goal.d * Math.exp(clamp(e.deltaY, -120, 120) * .0016), lim.d0, lim.d1); idle = 0; fly = 0; }, { passive: false });
addEventListener('keydown', e => { if (!built || $('#sharePanel')) return; const k = e.key; if (k === 'Escape') leave(); else if (k === 'ArrowLeft') turn(60, 0); else if (k === 'ArrowRight') turn(-60, 0); else if (k === 'ArrowUp') turn(0, 40); else if (k === 'ArrowDown') turn(0, -40); else if (k === '+' || k === '=') goal.d = clamp(goal.d * .85, lim.d0, lim.d1); else if (k === '-') goal.d = clamp(goal.d * 1.18, lim.d0, lim.d1); else if (k === 'n' || (k === 'Enter' && e.target === cv)) visit(who + 1); });

// ---------- loop ----------
let last = 0, T = 0, nudge = 3; const SWIRL = 4.2; var swirl = 99; // when she twirls, the shapes sail once around her
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!built || document.hidden) return; step(dt); R.render(scene, cam);
}
function step(dt) {
  T += dt; U.uTime.value = calm ? 0 : T; U.uTapT.value += dt; U.uBoil.value = calm ? 0 : Math.floor(T * 5) * 1.7; idle += dt;
  if (!P.size && spinV) { goal.az = clamp(goal.az - spinV * dt * .32, lim.a, lim.b); spinV *= Math.exp(-dt * 3.2); if (Math.abs(spinV) < .05) spinV = 0; }
  if (who < 0 && !sheetTo && !P.size && !calm && idle > 5) goal.az += dt * .09;
  fly = Math.max(0, fly - dt * .55); const k = 1 - Math.exp(-dt * (calm ? 30 : 11 - 7.6 * Math.min(1, fly * 1.6)));
  cur.t.lerp(goal.t, k); cur.az += (goal.az - cur.az) * k; cur.po += (goal.po - cur.po) * k; cur.d += (goal.d - cur.d) * k; place();
  sheet += Math.sign(sheetTo - sheet) * Math.min(Math.abs(sheetTo - sheet), dt / (calm ? .2 : 1.1)); drawing.visible = sheet > 0; drawing.material.opacity = sheet * sheet * (3 - 2 * sheet);
  for (const c of cast) c.step(calm ? 0 : T, dt);
  swirl += dt; const f = clamp(swirl / SWIRL, 0, 1), out = 1 + .16 * Math.sin(f * PI); ring.rotation.y = swirl < SWIRL ? f * f * f * (f * (6 * f - 15) + 10) * 2 * PI : 0; ring.scale.set(out, 1, out);
  nudge -= dt; if (nudge < 0 && who < 0 && !calm) { nudge = 3 + Math.random() * 3; cast[1 + Math.random() * (cast.length - 1) | 0].tap = 0; } // a shape turns over now and then
}

// ---------- fullscreen ----------
const full = $('#full'); full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
full.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; full.setAttribute('aria-pressed', on); full.title = on ? 'Esci da schermo intero' : 'Schermo intero'; full.setAttribute('aria-label', full.title); });

// ---------- share: a picture of exactly this view ----------
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, ''), onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
function picture() {
  const W = 1080, H = 1350, a = cam.aspect, d = cur.d, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  if (who < 0) cur.d = Math.max(11.1, 7.5 / (W / (H - 110))) / Math.tan(15 * PI / 180) + 1; else if (a < .8) cur.d = d / Math.min(1.9, .8 / a);
  R.setPixelRatio(1); R.setSize(W, H - 110, false); place(); cam.clearViewOffset(); cam.aspect = W / (H - 110); cam.updateProjectionMatrix(); R.render(scene, cam); x.fillStyle = '#f4f1eb'; x.fillRect(0, 0, W, H); x.drawImage(cv, 0, 0); cur.d = d;
  const od = goal.d, oh = homeD; fit(); goal.d = od; homeD = oh; cur.d = d; place(); R.render(scene, cam);
  x.fillStyle = '#c4222a'; x.font = '54px Hand, sans-serif'; x.textBaseline = 'middle'; x.fillText(who < 0 ? "Il vestito rosso di Sofia" : cast[who].name, 44, H - 62); x.fillStyle = '#17120f'; x.font = '27px Hand, sans-serif'; x.textAlign = 'right'; x.fillText(GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), W - 44, H - 58);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
$('#share').onclick = async () => {
  if (!built) return; const url = GAME_URL + (who < 0 ? '' : '#' + cast[who].id), text = who < 0 ? `Sofia ha disegnato una ragazza con il vestito rosso, e adesso puoi girarle intorno: ${url}` : `${cast[who].name}, dal disegno di Sofia: ${url}`;
  const blob = await picture().catch(() => null), file = blob && new File([blob], 'vestito-rosso-di-sofia.png', { type: 'image/png' }); if (onComputer()) return sharePanel(file, text, url);
  try { if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text }); if (navigator.share) return await navigator.share({ title: "Il vestito rosso di Sofia", text, url }); } catch (e) { if (e?.name === 'AbortError') return; } sharePanel(file, text, url);
};
function sharePanel(file, text, url) {
  $('#sharePanel')?.close(); const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'sharePanel'; d.setAttribute('aria-label', 'Condividi');
  d.innerHTML = `<header><h2>Condividi</h2><button type="button" data-a="close" aria-label="Chiudi">✕</button></header>${src ? `<img src="${src}" alt="Immagine da condividere">` : ''}<textarea readonly rows="3" aria-label="Testo da condividere"></textarea><div>${src ? '<button type="button" data-a="img">Copia immagine</button>' : ''}<button type="button" data-a="txt">Copia testo + link</button>${src ? '<button type="button" data-a="save">Scarica immagine</button>' : ''}${navigator.share ? '<button type="button" data-a="more">Altro…</button>' : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; }; box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); }; d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => { if (e.target === d) return d.close(); const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Immagine copiata.'); } catch { save(); say("Qui non si può copiare l'immagine, quindi è stata scaricata."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Testo e link copiati.'); } catch { box.select(); say('Testo selezionato: premi Ctrl+C per copiarlo.'); }
    if (a === 'save') { save(); say('Immagine scaricata.'); } if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: "Il vestito rosso di Sofia", text, url }); } catch {} };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

// ---------- start: her drawing first, then it comes to life ----------
addEventListener('resize', fit); fit(); goal.d = cur.d = homeD; goal.t.y = cur.t.y = SHEET_Y; goal.po = cur.po = PI / 2 - .01;
build().then(async () => {
  const direct = cast.findIndex(c => '#' + c.id === location.hash); nav('replaceState', null, '', location.pathname + location.search);
  step(0); R.render(scene, cam); for (let i = 0; i < 40 && !(page.image?.complete ?? page.image); i++) await new Promise(r => setTimeout(r, 50));
  $('#load').classList.add('off'); requestAnimationFrame(frame); setTimeout(() => { if (sheetTo) direct >= 0 ? visit(direct) : showDrawing(false); }, calm ? 600 : 1300);
});
window.__tree = { visit, leave, home, cam, get ms() { return ms; }, goal, cur, get cast() { return cast; }, get who() { return who; }, get ready() { return built; }, pick };
