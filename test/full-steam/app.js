import { runTest } from './speed.js';
import { SPEED, PING, SIGN, FONTS, INK, RED, TALL, fraction, frameOf, drawDial, drawPointer, drawNumber, rewrite, written, clipFace, drawWater, drawPapyrus, drawGrid, drawStrip, wear, write as ink, sign, stroke, ovalPts, tornEdge } from './gauges.js';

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
const dial = o => ({ value: null, pos: 0, vel: 0, cells: [], ...o });
const dials = { down: dial({ scale: SPEED, label: 'Download', main: true, sign: SIGN.down }), up: dial({ scale: SPEED, label: 'Upload', sign: SIGN.up }), ping: dial({ scale: PING, label: 'Ping', sign: SIGN.ping }) };
const trace = { down: [], up: [], pen: false };
const engine = $('#engine'), ctx = engine.getContext('2d');
let L = null, fixed = null, raf = 0, lastT = 0, rate = 0;

function layout(W, H) {
  const wide = W / H > 1.25, g = { wide }, x = W / 2;
  if (wide) {
    const strip = Math.min(112, Math.max(58, H * .17)), h = H - strip - 28;
    const R = Math.min(h / TALL - 3, W * .19), r = R * .72, off = Math.min(R + r + W * .05, W / 2 - r - 4), y = R + 4, sy = y + 1.055 * (R - r);
    g.down = [x, y, R]; g.up = [x - off, sy, r]; g.ping = [x + off, sy, r];
    const sw = Math.min(W - 8, off * 2 + r * 1.9); g.strip = [x - sw / 2, H - strip - 8, sw, strip];
  } else {
    const strip = Math.min(100, Math.max(50, H * .13)), h = H - strip - 14;
    let R = W * .44, r;                                 // the biggest set of gauges that fits
    for (;; R *= .985) { r = Math.min(R * .6, W * .243); if (TALL * (R + r) + 10 <= h || R < 60) break; }
    const free = Math.max(0, h - TALL * (R + r) - 10), y = R + 3 + free * .2, sy = y + 1.055 * R + 9 + r + free * .4, off = Math.min(W / 2 - r - 2, Math.max(r + 6, R * .84));
    g.down = [x, y, R]; g.up = [x - off, sy, r]; g.ping = [x + off, sy, r];
    const sw = Math.min(W - 16, 560); g.strip = [x - sw / 2, H - strip - 7, sw, strip];
  }
  g.W = W; return g;
}
// Water runs from the big dial to the small ones.
function river(c, g) {
  const [x, y, R] = g.down, f = frameOf(x, y, R), h = R * .2, y0 = f.y + f.h * .3;
  for (const [k, s] of [['up', -1], ['ping', 1]]) {
    const [u, v, r] = g[k], q = frameOf(u, v, r), from = s < 0 ? f.x - R * .07 : f.x + f.w + R * .1;
    const to = g.wide ? (s < 0 ? q.x + q.w + r * .12 : q.x - r * .08) : (s < 0 ? Math.max(8, from - R * .5) : Math.min(g.W - 8, from + R * .5));
    drawWater(c, Math.min(from, to), Math.max(from, to), g.wide ? q.y + q.h * .25 : y0, h);
  }
}
function build() {
  const box = $('#stage').getBoundingClientRect(), W = box.width, H = box.height, dpr = Math.min(devicePixelRatio || 1, 2.5);
  engine.width = Math.round(W * dpr); engine.height = Math.round(H * dpr);
  L = { W, H, dpr, g: layout(W, H) };
  fixed = document.createElement('canvas'); fixed.width = engine.width; fixed.height = engine.height;
  const c = fixed.getContext('2d'); c.scale(dpr, dpr); river(c, L.g); drawGrid(c, ...L.g.strip);
  for (const k of ['up', 'ping', 'down']) drawDial(c, ...L.g[k], dials[k]);
  wear(c, W, H);
  const sheet = $('#plate'), pd = Math.min(dpr, 2); sheet.width = innerWidth * pd; sheet.height = innerHeight * pd;
  const p = sheet.getContext('2d'); p.scale(pd, pd); drawPapyrus(p, innerWidth, innerHeight); frames();
  draw();
}
// Paints everything. Used at rest and after a resize.
function draw() {
  const { W, H, dpr, g } = L;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.drawImage(fixed, 0, 0, W, H);
  drawStrip(ctx, ...g.strip, trace); trace.drawn = trace.down.length + trace.up.length;
  for (const k in dials) { const d = dials[k]; drawPointer(ctx, ...g[k], d.pos, d.value); drawNumber(ctx, ...g[k], d.cells); d.drawn = pointing(d); d.read = reading(d); }
}
const reading = d => d.cells.map(k => k.ch + k.p.toFixed(2)).join(), pointing = d => d.pos + '/' + (d.value == null ? '' : Math.round(d.value));
// Paints only what moved: repainting the whole picture during a test took enough processor time to lower the reading.
const snap = v => Math.round(v * L.dpr) / L.dpr;
function patch(x, y, w, h) {                            // put back the still picture in one area
  const d = L.dpr; x = Math.max(0, Math.floor(x * d)); y = Math.max(0, Math.floor(y * d)); w = Math.min(fixed.width - x, Math.ceil(w * d)); h = Math.min(fixed.height - y, Math.ceil(h * d));
  ctx.drawImage(fixed, x, y, w, h, x / d, y / d, w / d, h / d);
}
function drawMoved() {
  const { g } = L;
  for (const k in dials) {
    const d = dials[k], [x, y, R] = g[k];
    const aim = pointing(d), now = reading(d);
    if (d.drawn !== aim) { d.drawn = aim; ctx.save(); clipFace(ctx, x, y, R); ctx.clearRect(x - R, y - R, R * 2, R * 2); patch(x - R, y - R, R * 2, R * 2); ctx.restore(); drawPointer(ctx, x, y, R, d.pos, d.value); }
    if (d.read !== now) {
      d.read = now; const f = frameOf(x, y, R), i = f.h * .12, x0 = snap(f.x + i), y0 = snap(f.y + i), w = snap(f.w - 2 * i), h = snap(f.h - 2 * i);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.clearRect(x0, y0, w, h); patch(x0, y0, w, h); drawNumber(ctx, x, y, R, d.cells); ctx.restore();
    }
  }
  const n = trace.down.length + trace.up.length;
  if (trace.drawn !== n) {
    trace.drawn = n; const [x, y, w, h] = g.strip, x0 = snap(x - 6), y0 = snap(y - 8), ww = snap(w + 14), hh = snap(h + 16);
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
    if (rewrite(d.cells, d.value, dt, still.matches)) busy = true;
    if (still.matches) { d.pos = goal; d.vel = 0; continue; }
    for (let i = 0; i < 8; i++) { d.vel += ((goal - d.pos) * 70 - d.vel * 11) * dt / 8; d.pos += d.vel * dt / 8; }   // a sprung needle
    if (d.pos < 0) { d.pos = 0; d.vel = 0; }
    if (Math.abs(goal - d.pos) > .0004 || Math.abs(d.vel) > .002) busy = true; else d.pos = goal;
  }
  if (busy) { drawMoved(); wake(); } else draw();
}
// On a fast line the processor becomes the limit, and every frame drawn would lower the reading (by up to 12% on a
// machine without graphics chip). So above 150 Mbps the gauges move in about 10 steps a second.
const wake = () => { if (!raf) raf = ctl && rate > 150 ? setTimeout(() => requestAnimationFrame(frame), 90) : requestAnimationFrame(frame); };

/* ---------- running a test ---------- */
const go = $('#go'), goText = $('#go span');
// Frames around buttons, drawn with the same pen. Set as a background, so the button's text can change freely.
function frames() {
  const svg = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`)}")`;
  const shape = (pts, fill, o = 1) => `<path fill='${fill}' fill-opacity='${o}' d='M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}Z'/>`;
  document.querySelectorAll('.tag, .link, .key, .plain, #go').forEach((b, i) => {
    const w = b.offsetWidth, h = b.offsetHeight; if (!w) return; const big = b.id === 'go', full = big || b.classList.contains('key'), m = big ? 5 : 3, tie = big ? 9 : 0, r = Math.min(big ? h * .42 : 9, h / 2 - m), o = ovalPts(m, m, w - 2 * m - tie, h - 2 * m, r);
    let body = shape(o, full ? RED : '#fff3d2', full ? .95 : .4) + shape(stroke(o, big ? 3.4 : 2, i + 50), INK);
    if (big) body += shape(stroke(ovalPts(m + 6, m + 6, w - 2 * m - tie - 12, h - 2 * m - 12, r * .78), 1.2, 90), '#f3dfae', .85) + shape(stroke(Array.from({ length: 9 }, (_, j) => [w - 7, m + (h - 2 * m) * j / 8]), 4, 91), INK);
    b.style.backgroundImage = svg(w, h, body);
  });
  for (const d of document.querySelectorAll('dialog[open]')) { const w = d.offsetWidth, h = d.offsetHeight; d.style.clipPath = `polygon(${tornEdge(w, h, 3, 5, .6).map(([x, y]) => x.toFixed(1) + 'px ' + y.toFixed(1) + 'px').join()})`; }
}
const open = d => { d.showModal(); d.scrollTop = 0; frames(); };
function write(el, text) { el.textContent = ''; text.split(/\{(.+?)\}/).forEach((t, i) => { if (i % 2) { const b = document.createElement('span'); b.className = 'num'; b.textContent = t; el.append(b); } else el.append(t); }); }
const say = (b, s = '') => { $('#say b').textContent = b; write($('#say span'), s); };
const cellular = () => navigator.connection?.type === 'cellular' || navigator.connection?.saveData;
const READY = () => cellular() ? 'You seem to be on mobile data. The test can use a few hundred megabytes.' : 'Takes about {20} seconds: download, then upload, at full speed.';
const ERRORS = {
  stopped: ['Test stopped.', 'Nothing was written in the logbook.'],
  hidden: ['Test stopped because the app went into the background.', 'Keep it on screen for about {25} seconds.'],
  locate: ['Couldn’t reach M-Lab to find a test server.', 'Check the connection, or an ad blocker or VPN that may block it.'],
  limit: ['M-Lab isn’t taking more tests from this connection right now.', 'It allows {40} a day from one connection. Try again later.'],
  connect: ['The test server didn’t answer.', 'Some office and hotel networks block this kind of connection.'],
  dropped: ['The connection dropped during the test.', 'So there is no reliable figure. Try again.'],
};
// Kept to one line on a phone, so the gauges don't change size when the result appears.
const verdict = d => d < 3 ? 'Dry season: email and messages.' : d < 15 ? 'Low water: an HD film, but not in 4K.' : d < 50 ? 'Good flood: enough for a 4K film or two.'
  : d < 300 ? 'High flood: enough for a full house.' : 'Great flood: plenty for everything.';
let ctl = null, why = 'stopped', result = null, recap = null, lock = null;

async function start() {
  if (ctl) { why = 'stopped'; ctl.abort(); return; }
  if (!navigator.onLine) return say('You’re offline.', 'Connect to the internet, then start the test.');
  if (store.get('consent') !== 1) return openData(true);
  ctl = new AbortController(); why = 'stopped'; result = recap = null;
  for (const k in dials) dials[k].value = null; trace.down = []; trace.up = []; trace.pen = true; draw();
  go.classList.add('running'); goText.textContent = 'Stop';
  try { lock = await navigator.wakeLock?.request('screen'); } catch {}
  try {
    const r = await runTest(ctl.signal, {
      phase(p, place) {
        say(p === 'locate' ? 'Finding the nearest test server…' : p === 'down' ? 'Measuring download…' : 'Measuring upload…', place ? `Test server: ${place}` : '');
      },
      sample(k, s) { dials[k].value = s.mean; trace[k].push([s.t, s.now]); rate = s.now; wake(); },
      ping(v) { dials.ping.value = v; wake(); },
      done(k, v) { dials[k].value = Math.round(v * 10) / 10; wake(); },
    });
    result = { ...r, when: Date.now() }; dials.ping.value = r.ping == null ? null : Math.round(r.ping * 10) / 10;
    store.set('log', [{ t: result.when, d: r.down, u: r.up, p: r.ping, l: r.loaded, s: r.place }, ...store.get('log', [])].slice(0, 30));
    if (r.up == null) dials.up.value = null;
    const load = r.loaded != null && r.ping != null ? ` Ping while downloading: {${fmtMs(r.loaded)}} ms.` : '';
    say(verdict(r.down), (r.up == null ? 'Upload failed, so only download counts. ' : '') + `${r.place ? 'Server: ' + r.place + '. ' : ''}Used {${fmtData(r.bytes).replace(' ', '} ')}.${load}`);
    engine.setAttribute('aria-label', `Download ${fmt(r.down)} megabits per second, upload ${r.up == null ? 'not measured' : fmt(r.up) + ' megabits per second'}, ping ${r.ping == null ? 'not reported' : fmtMs(r.ping) + ' milliseconds'}.`);
    navigator.vibrate?.(15); recap = buildRecap(result); recap.catch(() => {});
  } catch (e) {
    const [b, s] = ERRORS[e.code === 'stopped' ? why : e.code] || ERRORS.connect; if (!e.code) console.warn(e);
    for (const k in dials) dials[k].value = null; trace.down = []; trace.up = []; say(b, s); draw();
    engine.setAttribute('aria-label', 'Three gauges: download, upload and ping. Nothing measured.');
  }
  ctl = null; rate = 0; trace.pen = false; wake();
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
  $('#data').dataset.mode = first ? 'first' : agreed ? 'agreed' : 'read'; open($('#data'));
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
      c.append(d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
      const s = document.createElement('small'); s.textContent = e.s || ''; c.append(s);
      for (const v of [fmt(e.d), fmt(e.u), fmtMs(e.p)]) r.insertCell().textContent = v;
    }
    body.append(t);
  }
  open($('#log'));
};
$('#clearLog').onclick = () => { store.set('log', []); $('#log').close(); toast('Logbook cleared'); };
$('#data details').addEventListener('toggle', frames);
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, 3200); }

/* ---------- sharing ---------- */
async function buildRecap(r) {
  await fontsReady;
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'); c.save(); c.scale(2.4, 2.4); drawPapyrus(c, W / 2.4, H / 2.4); c.restore();
  const top = document.createElement('canvas'); top.width = W; top.height = H; const t = top.getContext('2d');
  const g = { W, down: [540, 520, 300], up: [290, 1030, 176], ping: [790, 1030, 176] }, v = { down: r.down, up: r.up, ping: r.ping };
  river(t, g); for (const k of ['up', 'ping', 'down']) drawDial(t, ...g[k], dials[k]);
  sign(t, SIGN.eye, 262, 118, 110); ink(t, 'Nilometer', 560, 98, 84, RED); ink(t, 'Internet speed test', 560, 165, 36);
  ink(t, new Date(r.when).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 70, 1285, 34, INK, 'left', 330);
  ink(t, GAME_URL.replace(/^https?:\/\/|\/$/g, ''), 1010, 1285, 34, RED, 'right', 600);
  t.save(); t.scale(2, 2); wear(t, W / 2, H / 2); t.restore(); c.drawImage(top, 0, 0);
  for (const k of ['up', 'ping', 'down']) { const x = v[k] == null ? null : Math.round(v[k] * 10) / 10; drawPointer(c, ...g[k], fraction(dials[k].scale, x ?? 0), x); drawNumber(c, ...g[k], written(x)); }
  return new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/png'));
}
const shareText = () => result ? `My internet: ${fmt(result.down)} Mbps down, ${fmt(result.up)} up, ${fmtMs(result.ping)} ms ping. How high is your Nile? ${GAME_URL}` : `Nilometer: a real internet speed test, written on papyrus. ${GAME_URL}`;
const isDesktop = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let shareNow = null;
async function systemShare({ file, text }) {
  if (file && navigator.canShare?.({ files: [file] })) return navigator.share({ files: [file], text });
  return navigator.share({ title: 'Nilometer', text, url: GAME_URL });
}
$('#share').onclick = async () => {
  const blob = recap ? await recap.catch(() => null) : null, text = shareText();
  shareNow = { blob, text, file: blob && new File([blob], 'nilometer.png', { type: 'image/png' }) };
  // Phones get the system share sheet. Computers get our own panel, since their dialogs often can't pass a picture on.
  if (navigator.share && !isDesktop()) { try { return await systemShare(shareNow); } catch (e) { if (e?.name === 'AbortError') return; } }
  const img = $('#shareImg'); img.hidden = !blob; if (blob) { URL.revokeObjectURL(img.src); img.src = URL.createObjectURL(blob); }
  $('#shareTxt').value = text; for (const a of ['img', 'dl']) $(`[data-a=${a}]`).hidden = !blob; $('[data-a=sys]').hidden = !navigator.share; open($('#shareBox')); img.onload = frames;
};
$('#shareBox').addEventListener('click', async e => {
  const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; const { blob, text } = shareNow;
  const save = () => { const l = document.createElement('a'); l.href = URL.createObjectURL(blob); l.download = 'nilometer.png'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 2000); };
  if (a === 'img') { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); toast('Picture copied'); } catch { save(); toast('Couldn’t copy it here, so it was downloaded'); } }
  else if (a === 'txt') { try { await navigator.clipboard.writeText(text); toast('Text and link copied'); } catch { $('#shareTxt').select(); toast('Text selected: press Ctrl+C'); } }
  else if (a === 'dl') { save(); toast('Picture downloaded'); }
  else systemShare(shareNow).catch(() => {});
});

/* ---------- start-up ---------- */
const netBar = $('#net');
const showNet = () => { netBar.hidden = navigator.onLine; if (!ctl && !result) say(navigator.onLine ? 'Ready when you are.' : 'You’re offline.', navigator.onLine ? READY() : 'Connect to the internet, then start the test.'); };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();
const fontsReady = Promise.all(FONTS.map(f => document.fonts.load(...f))).catch(() => {});
let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(build, L ? 120 : 0); }).observe($('#stage'));
build(); fontsReady.then(build);
{ const t = document.createElement('canvas'); t.width = 900; t.height = 1200; drawPapyrus(t.getContext('2d'), 900, 1200, { bare: true }); t.toBlob(b => b && document.documentElement.style.setProperty('--papyrus', `url(${URL.createObjectURL(b)})`), 'image/jpeg', .85); }   // the sheets that open are papyrus too
window.appStarted = true;
