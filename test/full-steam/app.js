import { runTest } from './speed.js';
import { SPEED, PING, SERIF, fraction, drawDial, drawLive, drawPipe, makeGear, drawGear, drawPlate, drawStrip } from './gauges.js';

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

const APP = 'full-steam', $ = s => document.querySelector(s);
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
// All apps in the arcade share one localStorage, so every key gets this app's prefix.
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const still = matchMedia('(prefers-reduced-motion: reduce)');
const fmt = v => v == null ? '–' : v >= 100 ? String(Math.round(v)) : v >= 10 ? v.toFixed(1) : v.toFixed(2);
const fmtMs = v => v == null ? '–' : v >= 10 ? String(Math.round(v)) : String(+v.toFixed(1));
const fmtData = b => b >= 1e9 ? (b / 1e9).toFixed(1) + ' GB' : b >= 1e7 ? Math.round(b / 1e6) + ' MB' : (b / 1e6).toFixed(1) + ' MB';

/* ---------- the engine: layout, springs, drawing ---------- */
const dials = {
  down: { scale: SPEED, label: 'Download', main: true, value: null, pos: 0, vel: 0, shown: 0 },
  up: { scale: SPEED, label: 'Upload', value: null, pos: 0, vel: 0, shown: 0 },
  ping: { scale: PING, label: 'Ping', value: null, pos: 0, vel: 0, shown: 0 },
};
const trace = { down: [], up: [], pen: false };
const engine = $('#engine'), ctx = engine.getContext('2d');
let L = null, fixed = null, gears = [], turn = 0, flow = 0, flowTarget = 0, puffs = [], raf = 0, lastT = 0, rate = 0, hadPuffs = false;

function layout(W, H) {
  const wide = W / H > 1.25, g = {};
  if (wide) {
    const strip = Math.min(120, Math.max(64, H * .17)), h = H - strip - 26;
    const R = Math.min(h / 2 - 4, W * .2), r = R * .68, x = W / 2, off = Math.min(R + r + W * .045, W / 2 - r - 4);
    g.down = [x, R + 4, R]; g.up = [x - off, R * 1.2, r]; g.ping = [x + off, R * 1.2, r];
    const sw = Math.min(W - 8, off * 2 + r * 1.6); g.strip = [x - sw / 2, H - strip - 8, sw, strip];
    g.gears = [[x - R * .93, R * .42 - 2, R * .36], [x + R * .93, R * .42 - 2, R * .36]];
  } else {
    const strip = Math.min(104, Math.max(58, H * .155)), h = H - strip - 24;
    // the biggest set of gauges that fits, where the large one overlaps only the rims of the small ones
    let R = W * .452, r, off, dy; const x = W / 2;
    for (;; R *= .985) { r = Math.min(R * .58, W * .235); off = Math.min(W / 2 - r - 2, R); dy = Math.sqrt(Math.max(0, (R + r * .87) ** 2 - off * off)); if (R + dy + r + 8 <= h || R < 60) break; }
    const free = Math.max(0, h - (R + dy + r + 8)), y = R + 4 + free * .3, sy = y + dy + free * .3;
    g.down = [x, y, R]; g.up = [x - off, sy, r]; g.ping = [x + off, sy, r];
    const sw = Math.min(W - 4, R * 2.3); g.strip = [x - sw / 2, H - strip - 8, sw, strip];
    g.gears = [[x - R * .93, y - R * .68, R * .32], [x + R * .93, y - R * .68, R * .32]];
  }
  g.wide = wide; return g;
}
function plumbing(c, g) {
  const [dx, dy, dR] = g.down, [ux, uy, ur] = g.up, [px, py, pr] = g.ping, w = dR * .105;
  if (g.wide) { drawPipe(c, ux, uy, px, py, w, []); for (const s of [-1, 1]) { const a = dx + s * dR, b = s < 0 ? ux + ur : px - pr; drawPipe(c, a - s * w * .2, dy + (uy - dy), b + s * w * .2, uy, w, [.12, .88]); } }
  else { drawPipe(c, dx, dy, dx, uy + w * .4, w, []); drawPipe(c, ux, uy, px, py, w, []); const gap = px - pr - (ux + ur); drawPipe(c, ux + ur, uy, px - pr, uy, w, gap > w * 3 ? [.1, .5, .9] : []); }
  drawPipe(c, dx, g.wide ? dy + dR * .9 : uy, dx, g.strip[1], w, g.wide ? [.8] : [.85]);
}
function build() {
  const box = $('#stage').getBoundingClientRect(), W = box.width, H = box.height, dpr = Math.min(devicePixelRatio || 1, 2.5);
  engine.width = Math.round(W * dpr); engine.height = Math.round(H * dpr);
  L = { W, H, dpr, g: layout(W, H) };
  fixed = document.createElement('canvas'); fixed.width = engine.width; fixed.height = engine.height;
  const c = fixed.getContext('2d'); c.scale(dpr, dpr); plumbing(c, L.g);
  for (const k of ['up', 'ping', 'down']) drawDial(c, ...L.g[k], dials[k]);
  gears = L.g.gears.map(([, , r]) => makeGear(r, 14, dpr));
  const plate = $('#plate'), pd = Math.min(dpr, 1.5); plate.width = innerWidth * pd; plate.height = innerHeight * pd;
  const p = plate.getContext('2d'); p.scale(pd, pd); drawPlate(p, innerWidth, innerHeight);
  draw();
}
const liveValue = d => d.value == null ? null : d.shown;
// Paints everything. Used at rest, after a resize and while steam drifts across the picture.
function draw() {
  const { W, H, dpr, g } = L;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  g.gears.forEach(([x, y], i) => drawGear(ctx, gears[i], x, y, i ? -turn + .2 : turn));
  ctx.drawImage(fixed, 0, 0, W, H);
  drawStrip(ctx, ...g.strip, trace); trace.drawn = trace.down.length + trace.up.length;
  for (const k in dials) { const d = dials[k]; drawLive(ctx, ...g[k], d, d.pos, liveValue(d)); d.drawn = d.pos + '/' + liveValue(d); }
  for (const p of puffs) {
    const s = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r), o = .3 * Math.min(1, p.age * 6) * (1 - p.age / p.life);
    if (p.age < 0) continue;
    s.addColorStop(0, `rgba(236,240,238,${o})`); s.addColorStop(1, 'rgba(236,240,238,0)'); ctx.fillStyle = s; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
  }
}
// Paints only what moved: repainting the whole picture during a test took enough processor time to lower the reading.
const snap = v => Math.round(v * L.dpr) / L.dpr;
function patch(x, y, w, h) {                            // put back the still picture in one area
  const d = L.dpr; x = Math.max(0, Math.floor(x * d)); y = Math.max(0, Math.floor(y * d)); w = Math.min(fixed.width - x, Math.ceil(w * d)); h = Math.min(fixed.height - y, Math.ceil(h * d));
  ctx.drawImage(fixed, x, y, w, h, x / d, y / d, w / d, h / d);
}
function drawMoved() {
  const { g } = L, [mx, my, mR] = g.down;
  if (flow > .01) g.gears.forEach(([x, y, r], i) => {
    const q = snap(r * 1.06), x0 = snap(x - q), y0 = snap(y - q), s = snap(q * 2);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, s, s); ctx.arc(mx, my, mR * .97, 0, 7); ctx.clip('evenodd');
    ctx.clearRect(x0, y0, s, s); drawGear(ctx, gears[i], x, y, i ? -turn + .2 : turn); patch(x0, y0, s, s); ctx.restore();
  });
  for (const k in dials) {
    const d = dials[k], now = d.pos + '/' + liveValue(d); if (d.drawn === now) continue; d.drawn = now;
    const [x, y, R] = g[k], F = R * (d.main ? .85 : .835);
    ctx.save();
    if (!d.main) { ctx.beginPath(); ctx.rect(0, 0, L.W, L.H); ctx.arc(mx, my, mR * 1.01, 0, 7); ctx.clip('evenodd'); }   // the big rim lies over the small dials
    ctx.beginPath(); ctx.arc(x, y, F, 0, 7); ctx.clip(); patch(x - F, y - F, F * 2, F * 2); drawLive(ctx, x, y, R, d, d.pos, liveValue(d)); ctx.restore();
  }
  const n = trace.down.length + trace.up.length;
  if (trace.drawn !== n) {
    trace.drawn = n; const [x, y, w, h] = g.strip, x0 = snap(x - 2), y0 = snap(y - 8), ww = snap(w + 4), hh = snap(h + 16);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, ww, hh); ctx.clip(); ctx.clearRect(x0, y0, ww, hh); patch(x0, y0, ww, hh); drawStrip(ctx, x, y, w, h, trace); ctx.restore();
  }
}
function frame(t) {
  raf = 0;
  if (t - lastT < 30) return wake();                    // 30 frames a second are plenty for a needle
  const dt = Math.min(.13, (t - lastT) / 1000); lastT = t;
  let busy = false;
  for (const k in dials) {
    const d = dials[k], goal = fraction(d.scale, d.value ?? 0);
    if (still.matches) { d.pos = goal; d.vel = 0; d.shown = d.value ?? 0; continue; }
    for (let i = 0; i < 8; i++) { d.vel += ((goal - d.pos) * 70 - d.vel * 11) * dt / 8; d.pos += d.vel * dt / 8; }   // a sprung needle
    if (d.pos < 0) { d.pos = 0; d.vel = 0; }
    const v = d.value ?? 0; d.shown += (v - d.shown) * Math.min(1, dt * 9);
    if (Math.abs(v - d.shown) < .05) d.shown = v;
    if (Math.abs(goal - d.pos) > .0004 || Math.abs(d.vel) > .002 || d.shown !== v) busy = true;
    else d.pos = goal;
  }
  flow += (flowTarget - flow) * Math.min(1, dt * 1.6); if (!still.matches) turn += flow * dt;
  if (flow > .01) busy = true;
  puffs = puffs.filter(p => (p.age += dt) < p.life); for (const p of puffs) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += 34 * dt; } if (puffs.length) busy = true;
  if (puffs.length || hadPuffs || !busy) draw(); else drawMoved();
  hadPuffs = puffs.length > 0; goWheel.style.transform = `rotate(${turn * 1.5}rad)`; if (busy) wake();
}
// On a fast line the processor becomes the limit, and every frame drawn would lower the reading (by up to 12% on a
// machine without graphics chip). So above 150 Mbps the gauges move in about 10 steps a second.
const wake = () => { if (!raf) raf = ctl && rate > 150 ? setTimeout(() => requestAnimationFrame(frame), 90) : requestAnimationFrame(frame); };
function steam(n) {                                     // let off at the pipe joints
  if (still.matches) return; const { g } = L;
  for (const [k, s] of [['up', -1], ['ping', 1]]) for (let i = 0; i < n; i++) {
    const [x, y, r] = g[k]; puffs.push({ x: x + s * r * .55, y: y - r * .92, r: 6 + Math.random() * 8, vx: s * (8 + Math.random() * 30), vy: -50 - Math.random() * 60, age: -i * .05, life: 1 + Math.random() * .8 });
  }
  wake();
}

/* ---------- running a test ---------- */
const go = $('#go'), goWheel = $('#go svg'), goText = $('#go span');
const say = (b, s = '') => { $('#say b').textContent = b; $('#say span').textContent = s; };
const cellular = () => navigator.connection?.type === 'cellular' || navigator.connection?.saveData;
const READY = () => cellular() ? 'You seem to be on mobile data. The test can use a few hundred MB.' : 'About 10 seconds of download, then 10 of upload, at full speed.';
const ERRORS = {
  stopped: ['Test stopped.', 'Nothing was written in the logbook.'],
  hidden: ['Test stopped because the app went into the background.', 'Keep it on screen for about 25 seconds.'],
  locate: ['Couldn’t reach M-Lab to find a test server.', 'Check the connection, or an ad blocker or VPN that may block it.'],
  limit: ['M-Lab isn’t taking more tests from this connection right now.', 'It allows 40 a day from one connection. Try again later.'],
  connect: ['The test server didn’t answer.', 'Some office and hotel networks block this kind of connection.'],
  dropped: ['The connection dropped during the test.', 'So there is no reliable figure. Try again.'],
};
const verdict = d => d < 3 ? 'Barely a kettle: fine for email and messages.' : d < 15 ? 'A gentle simmer: an HD film, but not in 4K.'
  : d < 50 ? 'Good pressure: enough for a 4K film or two.' : d < 300 ? 'Strong pressure: a whole household can stream at once.' : 'Full steam: you’ll rarely fill this pipe.';
let ctl = null, why = 'stopped', result = null, recap = null, lock = null;

async function start() {
  if (ctl) { why = 'stopped'; ctl.abort(); return; }
  if (!navigator.onLine) return say('You’re offline.', 'Connect to the internet, then start the test.');
  if (store.get('consent') !== 1) return openData(true);
  ctl = new AbortController(); why = 'stopped'; result = recap = null;
  for (const k in dials) dials[k].value = null; trace.down = []; trace.up = []; trace.pen = true; draw();
  go.classList.add('running'); goText.textContent = 'Stop'; flowTarget = .5; steam(3);
  try { lock = await navigator.wakeLock?.request('screen'); } catch {}
  try {
    const r = await runTest(ctl.signal, {
      phase(p, place) {
        say(p === 'locate' ? 'Finding the nearest test server…' : p === 'down' ? 'Measuring download…' : 'Measuring upload…', place ? `Test server: ${place}` : '');
      },
      sample(k, s) { dials[k].value = s.mean; trace[k].push([s.t, s.now]); rate = s.now; flowTarget = .5 + 3 * fraction(SPEED, s.now); wake(); },
      ping(v) { dials.ping.value = v; wake(); },
      done(k, v) { dials[k].value = Math.round(v * 10) / 10; wake(); },
    });
    result = { ...r, when: Date.now() }; dials.ping.value = r.ping == null ? null : Math.round(r.ping * 10) / 10;
    store.set('log', [{ t: result.when, d: r.down, u: r.up, p: r.ping, l: r.loaded, s: r.place }, ...store.get('log', [])].slice(0, 30));
    if (r.up == null) dials.up.value = null;
    const load = r.loaded != null && r.ping != null ? ` Ping while downloading: ${fmtMs(r.loaded)} ms.` : '';
    say(verdict(r.down), (r.up == null ? 'The upload part failed, so only download counts. ' : '') + `${r.place ? 'Server: ' + r.place + '. ' : ''}Used ${fmtData(r.bytes)}.${load}`);
    engine.setAttribute('aria-label', `Download ${fmt(r.down)} megabits per second, upload ${r.up == null ? 'not measured' : fmt(r.up) + ' megabits per second'}, ping ${r.ping == null ? 'not reported' : fmtMs(r.ping) + ' milliseconds'}.`);
    steam(9); navigator.vibrate?.(15); recap = buildRecap(result); recap.catch(() => {});
  } catch (e) {
    const [b, s] = ERRORS[e.code === 'stopped' ? why : e.code] || ERRORS.connect; if (!e.code) console.warn(e);
    for (const k in dials) dials[k].value = null; trace.down = []; trace.up = []; say(b, s); draw();
    engine.setAttribute('aria-label', 'Three gauges: download, upload and ping. Nothing measured.');
  }
  ctl = null; rate = 0; trace.pen = false; flowTarget = 0; wake();
  go.classList.remove('running'); goText.textContent = 'Test again';
  try { await lock?.release(); } catch {} lock = null;
}
go.addEventListener('click', start);
// Phones slow or cut connections in the background, which would give a wrong figure.
document.addEventListener('visibilitychange', () => { if (document.hidden && ctl) { why = 'hidden'; ctl.abort(); } });

/* ---------- sheets ---------- */
function openData(first) {
  const agreed = store.get('consent') === 1;
  $('#dataT').textContent = first ? 'Before the first test' : 'Your data';
  $('#agree').textContent = first ? 'I agree, start the test' : agreed ? 'Close' : 'I agree';
  $('#notNow').textContent = agreed && !first ? 'Withdraw my agreement' : 'Not now';
  $('#data').dataset.mode = first ? 'first' : agreed ? 'agreed' : 'read'; $('#data').showModal(); $('#data').scrollTop = 0;
}
$('#openData').onclick = () => openData(false);
$('#agree').onclick = () => { const m = $('#data').dataset.mode; store.set('consent', 1); $('#data').close(); if (m === 'first') start(); };
$('#notNow').onclick = () => { if ($('#data').dataset.mode === 'agreed') { store.set('consent', 0); if (ctl) ctl.abort(); toast('Withdrawn. The app will ask again before a test.'); } $('#data').close(); };
$('#openLog').onclick = () => {
  const log = store.get('log', []), body = $('#logBody'); body.textContent = ''; $('#clearLog').hidden = !log.length;
  if (!log.length) body.innerHTML = '<p>No entries yet. Each finished test is written here, on this device only.</p>';
  else {
    const t = document.createElement('table'); t.innerHTML = '<thead><tr><th>When</th><th>Down<br>Mbps</th><th>Up<br>Mbps</th><th>Ping<br>ms</th></tr></thead>';
    const tb = t.createTBody();
    for (const e of log) {
      const r = tb.insertRow(), d = new Date(e.t), c = r.insertCell();
      c.append(d.toLocaleDateString([], { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      const s = document.createElement('small'); s.textContent = e.s || ''; c.append(s);
      for (const v of [fmt(e.d), fmt(e.u), fmtMs(e.p)]) r.insertCell().textContent = v;
    }
    body.append(t);
  }
  $('#log').showModal();
};
$('#clearLog').onclick = () => { store.set('log', []); $('#log').close(); toast('Logbook cleared'); };
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 3200); }

/* ---------- sharing ---------- */
async function buildRecap(r) {
  await fontsReady;
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'); c.save(); c.scale(2.4, 2.4); drawPlate(c, W / 2.4, H / 2.4); c.restore();
  const g = { down: [540, 500, 350], up: [255, 985, 190], ping: [825, 985, 190] }, w = 38;
  drawPipe(c, 540, 500, 540, 1000, w); drawPipe(c, 255, 985, 825, 985, w); drawPipe(c, 445, 985, 635, 985, w, [.1, .5, .9]);
  const v = { down: r.down, up: r.up, ping: r.ping };
  for (const k of ['up', 'ping', 'down']) { drawDial(c, ...g[k], dials[k]); const x = v[k] == null ? null : Math.round(v[k] * 10) / 10; drawLive(c, ...g[k], dials[k], fraction(dials[k].scale, x ?? 0), x); }
  c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#f3d58a'; c.font = `900 64px ${SERIF}`; c.fillText('Full Steam', 540, 112);
  c.fillStyle = '#dccfae'; c.font = `500 30px ${SERIF}`;
  c.fillText('Internet speed test, ' + new Date(r.when).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 540, 1238);
  c.fillStyle = '#f3d58a'; c.font = `700 31px ${SERIF}`; c.fillText('How’s your pressure? ' + GAME_URL.replace(/^https?:\/\/|\/$/g, ''), 540, 1292, 980);
  return new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/png'));
}
const shareText = () => result ? `My internet: ${fmt(result.down)} Mbps down, ${fmt(result.up)} up, ${fmtMs(result.ping)} ms ping. How’s your pressure? ${GAME_URL}` : `Full Steam: a real internet speed test on steampunk gauges. ${GAME_URL}`;
const isDesktop = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let shareNow = null;
async function systemShare({ file, text }) {
  if (file && navigator.canShare?.({ files: [file] })) return navigator.share({ files: [file], text });
  return navigator.share({ title: 'Full Steam', text, url: GAME_URL });
}
$('#share').onclick = async () => {
  const blob = recap ? await recap.catch(() => null) : null, text = shareText();
  shareNow = { blob, text, file: blob && new File([blob], 'full-steam-speed.png', { type: 'image/png' }) };
  // Phones get the system share sheet. Computers get our own panel, since their dialogs often can't pass a picture on.
  if (navigator.share && !isDesktop()) { try { return await systemShare(shareNow); } catch (e) { if (e?.name === 'AbortError') return; } }
  const img = $('#shareImg'); img.hidden = !blob; if (blob) { URL.revokeObjectURL(img.src); img.src = URL.createObjectURL(blob); }
  $('#shareTxt').value = text; for (const a of ['img', 'dl']) $(`[data-a=${a}]`).hidden = !blob; $('[data-a=sys]').hidden = !navigator.share; $('#shareBox').showModal();
};
$('#shareBox').addEventListener('click', async e => {
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; const { blob, text } = shareNow;
  const save = () => { const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = 'full-steam-speed.png'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 2000); };
  if (a === 'img') { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); toast('Picture copied'); } catch { save(); toast('Couldn’t copy it here, so it was downloaded'); } }
  else if (a === 'txt') { try { await navigator.clipboard.writeText(text); toast('Text and link copied'); } catch { $('#shareTxt').select(); toast('Text selected: press Ctrl+C'); } }
  else if (a === 'dl') { save(); toast('Picture downloaded'); }
  else systemShare(shareNow).catch(() => {});
});

/* ---------- start-up ---------- */
const netBar = $('#net');
const showNet = () => { netBar.hidden = navigator.onLine; if (!ctl && !result) say(navigator.onLine ? 'Ready when you are.' : 'You’re offline.', navigator.onLine ? READY() : 'Connect to the internet, then start the test.'); };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();
const fontsReady = Promise.all([`500 20px Besley`, `700 20px Besley`, `900 20px Besley`, `400 20px "Pinyon Script"`].map(f => document.fonts.load(f, 'Paolo 0123'))).catch(() => {});
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(build, L ? 120 : 0); }).observe($('#stage'));
build(); fontsReady.then(build);
window.appStarted = true;
