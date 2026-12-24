import { THREE, INK, U, MAT, P, merge, inked, G } from './toon.js';
import { makeChar, pose } from './models.js';
import { Walk, HEROES, DIFF } from './game.js';
import { Flight } from './space.js';
import { LOCKS, SIZE, SPOTS, hex, ROOMS } from './world.js';
import * as audio from './audio.js';
const { sfx, music, prefs } = audio;

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const APP = 'imageenary', $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = { get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} } };
Object.assign(prefs, store.get('prefs', {}));

const gl = $('#gl'), renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
let ratio = Math.min(devicePixelRatio || 1, 2), W = 1, H = 1, scene = null, mode = 'title', walk = {}, flight = null, last = 0, slow = 0;
const NEW = () => ({ foes: 0, hits: 0, deaths: 0, keys: 0, time: 0 });
const ctx = { save: store.get('save', null) || { hero: 'lampy', diff: 'normal', chapter: null }, stats: null, persist() { ctx.save.stats = ctx.stats; store.set('save', ctx.save); }, ui: {} };
ctx.stats = ctx.save.stats || NEW();
const CH = { village: 'Village', jungle: 'Jungle', space: 'Space', castle: 'Castle', throne: 'Throne room' };

// ---------- the little stage behind the menus
const stage = (() => {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x7fd0ff); const cam = new THREE.OrthographicCamera(-5, 5, 3, -3, .1, 80); cam.position.set(0, 3.4, 20); cam.lookAt(0, 1.1, 0);
  s.add(new THREE.HemisphereLight(0xffffff, 0xd8e8b8, 1.6)); const l = new THREE.DirectionalLight(0xfff2dd, 2.3); l.position.set(-4, 9, 9); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); Object.assign(l.shadow.camera, { left: -12, right: 12, top: 10, bottom: -6 }); l.shadow.normalBias = .04; s.add(l);
  const hill = inked(merge([P(new THREE.CylinderGeometry(1, 1, 1, 60), 0x5cc744, [0, -.5, 0], [0, 0, 0], [30, 1, 9]), P(new THREE.SphereGeometry(1, 40, 12), 0x86dc56, [-9, -2.5, -14], [0, 0, 0], [12, 5, 5]), P(new THREE.SphereGeometry(1, 40, 12), 0x74d34a, [9, -3, -12], [0, 0, 0], [13, 5, 5]), P(G.sph, 0xffffff, [-7, 6.3, -16], [0, 0, 0], [1.9, .6, 1]), P(G.sph, 0xffffff, [-6, 6.7, -16], [0, 0, 0], [1.1, .7, 1])])); hill.castShadow = false; s.add(hill);
  const c = {}; for (const t of ['lampy', 'angel', 'flyer', 'key']) { c[t] = makeChar(t); s.add(c[t].root); }
  let kind = 'title', pick = 'lampy', off = 0; const st = {};
  return { cam, c, set(k, h) { kind = k; if (h && h !== pick) { pick = h; st.pop = .4; } for (const t in c) c[t].root.visible = k === 'title' || t === pick; s.background.set(k === 'title' ? 0x7fd0ff : { lampy: 0x6fc6ff, angel: 0xffc9a0, flyer: 0xa9e6d0 }[pick]); this.lay(); },
    lay() { const a = W / H, tall = a < 1, v = kind === 'title' ? (tall ? 5.5 : 3.75) : (tall ? 4 : 2.35); Object.assign(cam, { left: -v * a, right: v * a, top: v, bottom: -v }); cam.updateProjectionMatrix(); const r = v * a;
      if (kind === 'title') { const x = tall ? 0 : r * .56; c.key.root.position.set(x + .5, 0, -3); c.key.root.scale.setScalar(1.75); c.lampy.root.position.set(x - 2, 0, 1.4); c.angel.root.position.set(x - .1, 0, 2.4); c.flyer.root.position.set(x + 2.1, 0, 1.6); for (const t of ['lampy', 'angel', 'flyer']) c[t].root.scale.setScalar(.95); }
      else { c[pick].root.position.set(tall ? 0 : -r * .16, 0, 2); c[pick].root.scale.setScalar(1.12); } off = kind === 'title' ? .55 : tall ? -1.4 : .35; cam.position.y = 3.4 + off; },
    still(on) { st.calm = on; if (on) for (let i = 0; i < 30; i++) this.step(.04); },
    step(dt) { st.pop = Math.max(0, (st.pop || 0) - dt); for (const t in c) if (c[t].root.visible) { const r = c[t].root; r.rotation.y = kind === 'title' ? (t === 'key' ? -.15 : .1) : st.calm ? .12 : Math.sin(performance.now() / 900) * .5; const q = kind !== 'title' && t === pick && !st.calm, n = performance.now() / 1000 % 4; pose(c[t], dt, q ? { atk: n > 2.8 && n < 3.2 ? 1 : 0, shield: t === 'angel' && n > 1 && n < 2, wind: t === 'flyer' && n > 1 && n < 1.6, cloud: n > .8, move: 0 } : { cloud: true }); if (q) r.scale.y = 1.12 * (1 + Math.sin(st.pop * 20) * st.pop * .4); } },
    render(r) { U.uHero.value.z = -1; U.uPersp.value = 0; U.uW.value = kind === 'title' ? .036 : .03; r.render(s, cam); } };
})();

// ---------- layout + loop
function resize() { W = gl.clientWidth || innerWidth; H = gl.clientHeight || innerHeight; /* not innerWidth alone: on iPhone it shrinks when the page is zoomed */ renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); stage.lay(); scene?.resize?.(W, H); }
addEventListener('resize', resize);
const now = () => mode === 'play' && scene;
function frame(t) {
  requestAnimationFrame(frame); if (globalThis.IMG?.hold) return; const raw = (t - last) / 1000; last = t; tick(Math.min(.05, raw || .016)); renderer.info.reset?.();
  // keep it smooth: draw fewer pixels, then drop shadows, if the phone can't keep up
  if (mode === 'play' && raw < .2) { slow += raw > .0225 ? 1 : -1.2; slow = Math.max(-60, slow); if (slow > 75) { slow = 0; if (ratio > .95) { ratio = Math.max(.9, ratio * .84); resize(); } else if (renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; scene?.scene?.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } } }
}
function tick(dt) {
  if (scene && (mode === 'play' || mode === 'pause' || mode === 'dead' || mode === 'end')) { if (mode === 'play') { readInput(); scene.step(dt, inp); inp.jump = false; overlay(); } scene.render(renderer); } else { stage.step(dt); stage.render(renderer); }
}

// ---------- input: touch, keyboard, mouse
const inp = { x: 0, y: 0, fire: false, sp: false, jump: false, hold: false, aim: null, mouse: null }, keys = new Set(), tch = { x: 0, y: 0, a: false, s: false, j: false }, mouse = { x: 0, y: 0, l: false, r: false, used: false };
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.8), hitP = new THREE.Vector3();
const has = (...k) => k.some(q => keys.has(q));
function readInput() {
  const kx = (has('KeyD', 'ArrowRight') ? 1 : 0) - (has('KeyA', 'ArrowLeft') ? 1 : 0), ky = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0); inp.x = kx || tch.x; inp.y = ky || tch.y; if (kx || ky) mouse.used = false;
  const fly = scene === flight; inp.fire = tch.a || mouse.l || has('KeyJ', 'Enter') || fly && has('Space'); inp.sp = tch.s || mouse.r || has('KeyK', 'ShiftLeft', 'ShiftRight', 'KeyE'); inp.hold = tch.j || has('Space'); inp.aim = null; inp.mouse = null;
  if (mouse.used) { const nx = mouse.x / W * 2 - 1, ny = 1 - mouse.y / H * 2; if (fly) inp.mouse = [nx, ny]; } if (!fly && (mouse.l || mouse.r)) { ray.setFromCamera(new THREE.Vector2(mouse.x / W * 2 - 1, 1 - mouse.y / H * 2), scene.cam); if (ray.ray.intersectPlane(plane, hitP)) inp.aim = Math.atan2(hitP.x - scene.H.pos.x, hitP.z - scene.H.pos.z); }
}
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return; if (e.code === 'Escape' || e.code === 'KeyP') { if (mode === 'play') pause(); else if (mode === 'pause') resume(); return; }
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && mode === 'play') e.preventDefault(); if (mode === 'play') { setDev('mouse'); if (e.code === 'Space' && !e.repeat) inp.jump = true; }
  keys.add(e.code); if (!e.repeat && (e.code === 'Enter' || e.code === 'Space') && mode !== 'play' && document.activeElement?.tagName !== 'BUTTON') { const b = $$('.screen:not([hidden]) .go').find(q => !q.hidden); if (b) { e.preventDefault(); keys.clear(); b.click(); } }
});
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); mouse.l = mouse.r = false; });
const setDev = d => { document.body.classList.toggle('touch', d === 'touch'); document.body.classList.toggle('mouse', d === 'mouse'); };
addEventListener('pointerdown', e => { audio.unlock(); setDev(e.pointerType === 'mouse' ? 'mouse' : 'touch'); }, true);
gl.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; mouse.used = true; mouse.x = e.clientX; mouse.y = e.clientY; if (e.button === 2) mouse.r = true; else mouse.l = true; });
addEventListener('pointerup', e => { if (e.pointerType === 'mouse') { if (e.button === 2) mouse.r = false; else mouse.l = false; } });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { if (Math.abs(e.clientX - mouse.x) + Math.abs(e.clientY - mouse.y) > 2) mouse.used = true; mouse.x = e.clientX; mouse.y = e.clientY; } });
addEventListener('contextmenu', e => e.preventDefault());
{ const z = $('#stickZone'), s = $('#stick'), n = $('#stick i'); let id = null, ox = 0, oy = 0; const R = 50;
  const mv = e => { let dx = e.clientX - ox, dy = e.clientY - oy; const d = Math.hypot(dx, dy); if (d > R) { ox += dx * (1 - R / d) * .5; oy += dy * (1 - R / d) * .5; dx *= R / d; dy *= R / d; } n.style.transform = `translate(${dx}px,${dy}px)`; const k = Math.min(1, d / R), dead = k < .16 ? 0 : 1; tch.x = dead * dx / R; tch.y = -dead * dy / R; };
  z.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; id = e.pointerId; /* the newest thumb always wins, so a lost touch can't block the stick */ try { z.setPointerCapture(id); } catch {} const r = z.getBoundingClientRect(); ox = e.clientX; oy = e.clientY; s.style.left = ox - r.left + 'px'; s.style.top = oy - r.top + 'px'; mv(e); }); z.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); });
  const free = [], end = e => { if (e && e.pointerId !== id) return; id = null; tch.x = tch.y = 0; n.style.transform = ''; s.style.left = s.style.top = ''; }; z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end); free.push(() => end());
  for (const [q, k] of [['#bA', 'a'], ['#bS', 's'], ['#bJ', 'j']]) { const b = $(q); let p = null; b.addEventListener('pointerdown', e => { e.preventDefault(); p = e.pointerId; try { b.setPointerCapture(p); } catch {} tch[k] = true; if (k === 'j') inp.jump = true; b.classList.add('dn'); }); const up = e => { if (!e || e.pointerId === p) { tch[k] = false; p = null; b.classList.remove('dn'); } }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); free.push(() => up()); }
  // Last finger lifted: let go of everything, even if the browser swallowed the pointer event.
  for (const n of ['touchend', 'touchcancel']) addEventListener(n, e => { if (!e.touches.length) free.forEach(f => f()); }); addEventListener('blur', () => free.forEach(f => f())); }

// iPhones ignore user-scalable=no: two thumbs would pinch-zoom the page and quick taps would double-tap zoom it.
{ const no = e => { if (e.cancelable) e.preventDefault(); }, opt = { passive: false }; for (const n of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) document.addEventListener(n, no, opt);
  document.addEventListener('touchmove', e => { if (e.touches.length > 1) no(e); }, opt); for (const q of [$('#pad'), gl]) for (const n of ['touchstart', 'touchmove', 'touchend']) q.addEventListener(n, no, opt);
  // If the page still ends up zoomed, writing the viewport tag again brings it back to normal size.
  const vv = window.visualViewport, meta = $('meta[name=viewport]'), base = meta.content; let t = 0; vv?.addEventListener('resize', () => { if (vv.scale < 1.02) return; clearTimeout(t); t = setTimeout(() => { meta.content = base + ', minimum-scale=1'; setTimeout(() => { meta.content = base; scrollTo(0, 0); }, 60); }, 150); }); }
addEventListener('click', () => audio.unlock(), true);

// ---------- HUD
const { ui } = ctx; const heartSvg = f => `<svg viewBox="0 0 32 30"><path d="M16 28 C2 18 2 4 10 3.500 C14 3.500 16 7 16 9 C16 7 18 3.500 22 3.500 C30 4 30 18 16 28Z" fill="#5a4a4a"/>${f ? `<path d="M16 28 C2 18 2 4 10 3.500 C14 3.500 16 7 16 9 ${f > 1 ? 'C16 7 18 3.500 22 3.500 C30 4 30 18 16 28Z' : 'Z'}" fill="#ff4f6d"/>` : ''}<path d="M16 28 C2 18 2 4 10 3.500 C14 3.500 16 7 16 9 C16 7 18 3.500 22 3.500 C30 4 30 18 16 28Z" fill="none" stroke="#17120f" stroke-width="3.500" stroke-linejoin="round"/></svg>`;
ui.hearts = h => { let s = ''; for (let i = 0; i < h.max / 2; i++) s += heartSvg(Math.max(0, Math.min(2, h.hp - i * 2))); $('#hearts').innerHTML = s; $('#hearts').setAttribute('aria-label', `${Math.max(0, h.hp / 2)} of ${h.max / 2} hearts`); };
ui.goal = s => {
  const g = $('#goal'), n = (ctx.save.stars || []).length; if (s === flight) { g.innerHTML = `<span>Torpedoes</span>${'<i style="background:#ff7a3c"></i>'.repeat(s.H.torp)}${s.H.torp ? '' : '<span>none left</span>'}`; return; }
  if (s.kind === 'jungle') { g.innerHTML = n < 3 ? `<i style="background:#ffc62e">★</i><span>Star batteries ${n} / 3</span>` : '<i style="background:#18b6b0">▲</i><span>Go to the spaceship</span>'; return; }
  const ks = [...s.H.keys].map(k => `<i style="background:${hex(LOCKS[k].c)}">${LOCKS[k].s}</i>`).join(''); g.innerHTML = s.boss ? `<span>${s.boss.immune ? 'Beat the triplets' : 'Beat Key!'}</span>` : `${ks}<span>${ks ? 'Open the door' : 'Kick a tree to find a key'} · Rats left: ${s.ratsLeft}</span>`;
};
ui.boss = (k, name = 'Key') => { const b = $('#boss'); b.hidden = k == null; if (k != null) { b.firstElementChild.textContent = name; b.querySelector('i').style.transform = `scaleX(${k})`; } };
let tipT; ui.tip = t => { const e = $('#tip'); e.textContent = t; e.classList.add('show'); clearTimeout(tipT); tipT = setTimeout(() => e.classList.remove('show'), 4200); };
let talkT; ui.say = (who, t) => { const e = $('#talk'); e.hidden = false; $('#tip').classList.remove('show'); e.querySelector('b').textContent = who; e.querySelector('em').textContent = t; clearTimeout(talkT); talkT = setTimeout(() => e.hidden = true, 4000); };
ui.redFlash = () => { const r = $('#red'); r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); };
const onTouch = () => document.body.classList.contains('touch');
ui.wake = () => ui.tip(`Your village is in ruins! Walk with ${onTouch() ? 'the left thumb' : 'WASD'} and ${prefs.guide ? 'follow the yellow arrow' : 'explore the jungle for 3 star batteries'}.`);
ui.guided = () => prefs.guide;
ui.hud = s => { ui.hearts(s.H); ui.goal(s); ui.boss(null); $('#talk').hidden = true; $('#map').hidden = s === flight; $('#arrow').setAttribute('hidden', ''); const d = HEROES[ctx.save.hero]; document.body.style.setProperty('--hc', d.c); const f = s === flight; $('#bA span').textContent = f ? 'Laser' : d.atk === 'Lightning' ? 'Zap' : d.atk; $('#bS span').textContent = f ? 'Torpedo' : d.sp; $('#bS').style.fontSize = f ? '17px' : ''; $('#bJ').hidden = f; $('#bS').classList.toggle('gauge', !f && ctx.save.hero === 'lampy'); mapBase = null; };
let mapBase = null, mapN = 0; const v3 = new THREE.Vector3();
function overlay() {
  const s = scene, h = s.H, f = s === flight; const cd = f ? h.tcd / .7 : ctx.save.hero === 'angel' ? 1 - h.stam : h.sp / h.d.spCd; $('#bS').style.setProperty('--c', Math.min(1, cd) * 100 + '%'); if (f) return;
  const tree = s.nearTree(), lab = tree ? 'Kick' : ctx.save.hero === 'lampy' ? 'Zap' : h.d.atk; if ($('#bA span').textContent !== lab) $('#bA span').textContent = lab;
  const g = s.goalPoint(), a = $('#arrow'); if (g && prefs.guide && !s.over && s.sleep <= 0 && Math.hypot(g[0] - h.pos.x, g[1] - h.pos.z) > 5) { a.removeAttribute('hidden'); const p = v3.set(h.pos.x, .8, h.pos.z).project(s.cam), x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H, dx = g[0] - h.pos.x, dz = g[1] - h.pos.z, sx = (dx - dz) * .7071, sy = (dx + dz) * .7071 * .62, t = Math.atan2(sy, sx), r = Math.min(H * .27, 150); a.style.transform = `translate(${x + Math.cos(t) * r}px,${y + Math.sin(t) * r}px) rotate(${t}rad)`; } else a.setAttribute('hidden', '');
  if (++mapN % 4 === 0) drawMap(s, g);
}
function drawMap(s, g) { // the map is turned like the camera, so up on the map is up on the screen
  const c = $('#map'), x = c.getContext('2d'), n = 208, h = s.H.pos, S = s.kind === 'jungle' ? 1.75 : 3.1, to = (a, b) => [n / 2 + ((a - h.x) - (b - h.z)) * .7071 * S, n / 2 + ((a - h.x) + (b - h.z)) * .7071 * S];
  x.fillStyle = s.kind === 'jungle' ? '#a5dc6a' : '#f4ece6'; x.fillRect(0, 0, n, n); x.lineCap = x.lineJoin = 'round';
  if (s.kind === 'jungle') { for (const [w, col] of [[11, '#17120f'], [6.5, '#33a0e6']]) { x.lineWidth = w; x.strokeStyle = col; for (const r of s.place.riverPts) { x.beginPath(); for (let i = 0; i < r.length; i += 5) x.lineTo(...to(r[i].x, r[i].z)); x.stroke(); } } x.lineWidth = 6; x.strokeStyle = '#17120f'; x.beginPath(); for (const q of [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]]) x.lineTo(...to(q[0] * SIZE, q[1] * SIZE)); x.stroke(); }
  else { for (const r of ROOMS) { x.beginPath(); for (const q of [[1, 2], [3, 2], [3, 4], [1, 4]]) x.lineTo(...to(r[q[0]], r[q[1]])); x.closePath(); x.fillStyle = r[0] === 'garden' ? '#a5dc6a' : s.cleared.has(r[0]) ? '#ffe9a8' : '#ffc83a'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#17120f'; x.stroke(); } for (const d of s.place.doors) if (!d.open) { x.fillStyle = hex(LOCKS[d.id].c); x.beginPath(); x.arc(...to(d.x, d.z), 8, 0, 7); x.fill(); x.lineWidth = 3; x.stroke(); } }
  const dot = (a, b, r, c2) => { let [q, w] = to(a, b); q = Math.max(12, Math.min(n - 12, q)); w = Math.max(12, Math.min(n - 12, w)); x.fillStyle = c2; x.lineWidth = 4; x.strokeStyle = '#17120f'; x.beginPath(); x.arc(q, w, r, 0, 7); x.fill(); x.stroke(); };
  if (prefs.guide && s.kind === 'jungle') { s.place.stars.forEach(t => t.got || dot(t.x, t.z, 9, '#ffc62e')); dot(...SPOTS.ship, 9, '#18b6b0'); } else if (prefs.guide && g) dot(g[0], g[1], 8, '#ffffff'); for (const e of s.foes) if (Math.hypot(e.pos.x - h.x, e.pos.z - h.z) < 34) dot(e.pos.x, e.pos.z, 5, '#e23a2e'); dot(h.x, h.z, 8, HEROES[ctx.save.hero].c);
}

// ---------- screens
const show = id => { $$('.screen').forEach(s => s.hidden = s.id !== id); $('#hud').hidden = mode !== 'play'; document.body.classList.toggle('play', mode === 'play'); };
const setSets = () => { $$('[data-set]').forEach(b => { const on = prefs[b.dataset.set], n = { sfx: 'Sound', music: 'Music', vib: 'Vibration', guide: 'Guide arrow' }[b.dataset.set]; b.textContent = `${n}: ${on ? 'on' : 'off'}`; b.classList.toggle('on', on); }); $('#gnote').textContent = prefs.guide ? 'A yellow arrow shows where to go.' : 'No arrow and no goals on the map. Explore!'; };
$$('[data-set]').forEach(b => b.onclick = () => { const k = b.dataset.set; prefs[k] = !prefs[k]; store.set('prefs', { ...prefs }); audio.apply(); setSets(); sfx('ui'); if (k === 'vib') audio.buzz(30); }); setSets();
const HOW = [['Move', 'left thumb · WASD or arrows'], ['Attack', 'right thumb, hold to repeat · left click or J'], ['Special', 'wings, wind or torpedo · right click, Shift or K'], ['Jump', 'over rivers and explosions · Space'], ['Key trees', 'stand next to one and attack to kick it'], ['Fly', 'steer the ship · mouse or WASD'], ['Pause', 'P or Esc']].map(([a, b]) => `<b>${a}</b><span>${b}</span>`).join(''); $('#keysP').innerHTML = $('#keysH').innerHTML = HOW;
function title() { mode = 'title'; scene = null; wake(false); stage.set('title'); show('title'); const c = ctx.save.chapter; $('#contB').hidden = !c; $('#contB').textContent = c ? `Continue: ${CH[c]}` : ''; $('#newB').classList.toggle('go', !c); music('title'); }
$('#papers').innerHTML = Object.entries(HEROES).map(([k, h]) => `<button data-h="${k}" aria-label="${h.name}"><img src="art/${k}.webp" alt="Drawing of ${h.name}"></button>`).join('');
let pickH = ctx.save.hero, pickD = ctx.save.diff; const DN = { easy: '10 hearts, slower enemies, and you jump rivers by yourself.', normal: '6 hearts. Watch the red circles.', hard: '4 hearts, faster and tougher enemies.' };
function choose() { mode = 'choose'; show('choose'); const h = HEROES[pickH]; stage.set('choose', pickH); $('#hname').textContent = h.name; $('#hlines').innerHTML = h.lines.map(l => `<li>${l}</li>`).join(''); $('#choose').style.setProperty('--hc', h.c); $$('#papers button').forEach(b => { b.classList.toggle('on', b.dataset.h === pickH); b.setAttribute('aria-pressed', b.dataset.h === pickH); }); $$('#diff button').forEach(b => { b.classList.toggle('on', b.dataset.d === pickD); b.setAttribute('aria-pressed', b.dataset.d === pickD); }); $('#dnote').textContent = DN[pickD]; }
$$('#papers button').forEach(b => b.onclick = () => { pickH = b.dataset.h; sfx('paper'); choose(); }); $$('#diff button').forEach(b => b.onclick = () => { pickD = b.dataset.d; sfx('ui'); choose(); });
$('#newB').onclick = () => { sfx('ui'); choose(); }; $('#backB').onclick = () => { sfx('ui'); title(); }; $('#howB').onclick = () => { sfx('ui'); mode = 'title'; $('#how').hidden = false; }; $('#howX').onclick = () => { sfx('ui'); $('#how').hidden = true; };
let nextPage = null;
function story(pages, done) { mode = 'story'; let i = 0; const s = $('#story'), pg = () => { const [pics, t, x, b] = pages[i], q = s.querySelector('.pics'); q.innerHTML = pics.map(p => `<img src="art/${p}.webp" alt="">`).join(''); q.classList.toggle('many', pics.length > 1); s.querySelector('h2').textContent = t; s.querySelector('p').textContent = x; s.querySelector('button').textContent = b || 'Next'; sfx('paper'); }; show('story'); pg(); nextPage = () => { if (++i < pages.length) pg(); else { nextPage = null; done(); } }; }
$('#story').onclick = () => nextPage?.();
const other = () => Object.keys(HEROES);
$('#startB').onclick = () => { ctx.save = { hero: pickH, diff: pickD, chapter: 'village', stars: [], open: [], cleared: [] }; ctx.stats = NEW(); ctx.persist(); const n = HEROES[pickH].name; prep('jungle');
  story([[other(), 'Once, in the jungle…', 'Lampy, Angel and Flyer lived in a quiet little village.'], [['key'], 'Then came Key', 'She smashed every house and went home to her golden castle, laughing.'], [[pickH], `${n} wakes up`, 'Everything is in ruins. Time for revenge! The spaceship can reach the castle, but it needs 3 star batteries.', 'Wake up']], () => go('village')); };
$('#contB').onclick = () => { sfx('ui'); go(ctx.save.chapter); }; $('#againB').onclick = () => { sfx('ui'); go(ctx.save.chapter); };
function prep(kind) { if (kind === 'space') { flight ||= new Flight(ctx); return flight; } if (!walk[kind]) { walk[kind] = new Walk(ctx, kind); } return walk[kind]; }
function go(ch) {
  $('#load').hidden = false; requestAnimationFrame(() => setTimeout(() => { const s = prep(ch === 'space' ? 'space' : ch === 'castle' || ch === 'throne' ? 'castle' : 'jungle'); scene = s; s.resize(W, H); mode = 'play'; show(''); inp.jump = false; keys.clear(); mouse.l = mouse.r = false; tch.a = tch.s = false; s === flight ? s.start() : s.start(ch); s.step(.001, { x: 0, y: 0 }); try { renderer.compile(s.scene, s.cam); } catch {} $('#load').hidden = true; if (!history.state?.play) history.pushState({ play: 1 }, ''); wake(true); if (ch === 'castle') ui.tip(onTouch() ? 'The gate is locked. Go to a key tree and press Kick!' : 'The gate is locked. Go to a key tree and attack to kick it!'); }, 30));
}
ui.boarding = () => { ctx.save.chapter = 'space'; ctx.persist(); prep('space'); story([[[ctx.save.hero], 'All aboard!', 'Three batteries in. You are driving. Watch out for the purple aliens!', 'Lift off']], () => go('space')); };
ui.landing = () => { ctx.save.chapter = 'castle'; ctx.save.open = []; ctx.save.cleared = []; ctx.persist(); story([[['key'], 'The golden castle', 'Many doors, many rats, and trees full of keys. Kick a tree and a key falls.', 'Go in']], () => go('castle')); };
ui.dead = () => { mode = 'dead'; show('dead'); const c = ctx.save.chapter; $('#deadT').textContent = c === 'space' ? 'Your ship broke. Start the flight again.' : c === 'throne' ? 'You restart just outside the throne room.' : c === 'castle' ? 'You restart in the garden. Opened doors stay open.' : 'You restart at the last safe place. Your star batteries are safe.'; };
let recap = null;
ui.win = () => { ctx.save.chapter = null; ctx.persist(); const best = store.get('best', null), t = ctx.stats.time; if (!best || t < best) store.set('best', t); story([[['key'], 'Key is beaten', 'She drops all her keys and promises to rebuild every single house.'], [other(), 'The village wakes up', 'And this time, nobody locks the doors.', 'The end']], end); };
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function rows() { const s = ctx.stats; return [['Hero', HEROES[ctx.save.hero].name], ['Level', ctx.save.diff[0].toUpperCase() + ctx.save.diff.slice(1)], ['Time', clock(s.time)], ['Enemies beaten', s.foes], ['Golden keys', s.keys], ['Hits taken', s.hits], ['Falls', s.deaths]]; }
async function end() { mode = 'title'; scene = null; stage.set('choose', ctx.save.hero); show('end'); $('#stats').innerHTML = rows().map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join(''); music('title'); recap = buildRecap(); const b = await recap.catch(() => null); if (b) $('#recap').src = URL.createObjectURL(b); }
$('#endB').onclick = () => { sfx('ui'); choose(); }; $('#deadQ').onclick = $('#titleB').onclick = () => { sfx('ui'); title(); };
function pause() { if (mode !== 'play') return; mode = 'pause'; show('pause'); audio.suspend(); } function resume() { if (mode !== 'pause') return; audio.resume(); mode = 'play'; show(''); if (!history.state?.play) history.pushState({ play: 1 }, ''); keys.clear(); mouse.l = mouse.r = false; }
$('#pauseB').onclick = pause; $('#resB').onclick = resume; $('#titleB').addEventListener('click', () => audio.resume());
addEventListener('popstate', () => { if (mode === 'play') pause(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (mode === 'play') pause(); else audio.suspend(); } else { if (mode !== 'pause') audio.resume(); if (mode === 'play') wake(true); } });
let lock = null; async function wake(on) { try { if (on) lock = await navigator.wakeLock?.request('screen'); else { lock?.release(); lock = null; } } catch {} }

// ---------- fullscreen button (hidden when installed, which is already fullscreen, and where the browser can't do it)
{ const el = document.documentElement, can = (document.fullscreenEnabled || document.webkitFullscreenEnabled) && !matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches, isFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const icon = () => $$('.fs').forEach(b => { b.setAttribute('aria-label', isFs() ? 'Leave fullscreen' : 'Fullscreen'); b.querySelector('path').setAttribute('d', isFs() ? 'M9 3V9H3 M15 3V9H21 M9 21V15H3 M15 21V15H21' : 'M3 9V3H9 M21 9V3H15 M3 15V21H9 M21 15V21H15'); });
  const flip = async () => { sfx('ui'); try { if (isFs()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else { await (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape'); } } catch {} };
  $$('.fs, .fsText').forEach(b => { b.hidden = !can; b.onclick = e => { flip(); e.currentTarget.blur(); }; }); for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, icon); icon(); }

// ---------- share
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, ''), onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
const img = src => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; });
async function buildRecap() {
  await Promise.all([document.fonts.load('80px Londrina'), document.fonts.load('40px Hand')]); const c = document.createElement('canvas'); c.width = c.height = 1080; const x = c.getContext('2d'); x.fillStyle = '#57c63f'; x.fillRect(0, 0, 1080, 1080); const pic = await img(`art/${ctx.save.hero}.webp`), kp = await img('art/key.webp');
  stage.set('choose', ctx.save.hero); stage.still(true); stage.render(renderer); const k = Math.min(gl.height, gl.width * .5), sx = gl.width * (W > H ? .4 : .5) - k / 2; x.drawImage(gl, Math.max(0, sx), Math.max(0, gl.height * .5 - k / 2), k, k, 0, -140, 1080, 1080); stage.still(false);
  x.lineJoin = 'round'; const t = (s, px, py, size, col, w = 0, al = 'left') => { x.font = `${size}px Londrina`; x.textAlign = al; if (w) { x.lineWidth = w; x.strokeStyle = '#17120f'; x.strokeText(s, px, py); } x.fillStyle = col; x.fillText(s, px, py); };
  const put = (i, px, py, h, r) => { x.save(); x.translate(px, py); x.rotate(r); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowOffsetY = 8; x.shadowBlur = 6; const w = i.width * h / i.height; x.drawImage(i, -w / 2, -h / 2, w, h); x.restore(); };
  t('Imageenary', 50, 140, 150, '#f4ece6', 26); put(pic, 180, 470, 330, -.09); put(kp, 915, 330, 300, .08); x.fillStyle = '#f4ece6'; x.strokeStyle = '#17120f'; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 770, 1000, 270, 34); x.fill(); x.stroke(); const s = ctx.stats, h = HEROES[ctx.save.hero].name;
  t(`${h} beat Key!`, 80, 865, 84, '#17120f'); x.font = '42px Hand'; x.fillText(`${rows()[1][1]} · ${clock(s.time)} · ${s.foes} enemies · ${s.keys} golden keys`, 80, 930); x.font = '34px Hand'; x.fillText('Created by Sofia and Patricia', 80, 972); x.fillText(GAME_URL.replace(/^https?:\/\//, '').slice(0, 58), 80, 1013);
  return new Promise((r, j) => c.toBlob(b => b ? r(b) : j(), 'image/png'));
}
async function share(withPic) {
  sfx('ui'); const text = withPic ? `I beat Key with ${HEROES[ctx.save.hero].name} in Imageenary in ${clock(ctx.stats.time)}. Your turn: ${GAME_URL}` : `Imageenary: paper drawings come alive in a 3D adventure. Play it: ${GAME_URL}`;
  const blob = withPic && recap ? await recap.catch(() => null) : null, file = blob && new File([blob], 'imageenary.png', { type: 'image/png' }); if (onComputer()) return sharePanel(file, text);
  try { if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text }); if (navigator.share) return await navigator.share({ title: 'Imageenary', text, url: GAME_URL }); } catch (e) { if (e?.name === 'AbortError') return; } sharePanel(file, text);
}
function sharePanel(file, text) {
  document.querySelector('#sharePanel')?.close(); const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>${src ? `<img src="${src}" alt="Picture to share">` : ''}<textarea readonly rows="3" aria-label="Text to share"></textarea><div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div><p role="status">${src ? 'Copy the picture and paste it into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; }; box.value = text; const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => { if (e.target === d) return d.close(); const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'close') d.close(); if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Now paste it into your chat.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); } if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); } if (a === 'save') { save(); say('Picture downloaded.'); } if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Imageenary', text, url: GAME_URL }); } catch {} };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
$('#shareE').onclick = () => share(true); $('#shareT').onclick = $('#shareP').onclick = () => share(false);

setDev(matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse'); resize(); title();
globalThis.IMG = { ctx, inp, tick, go, end, walk, stage, renderer, U, THREE, pause, title, get scene() { return scene; }, get mode() { return mode; }, hold: false, keys, tch };
Promise.all([document.fonts.load('40px Londrina'), document.fonts.load('20px Hand')]).finally(() => { $('#load').hidden = true; $('#load').textContent = 'Drawing the world…'; requestAnimationFrame(frame); });
