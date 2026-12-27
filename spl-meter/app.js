'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
// All apps in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'spl-meter';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- state ---------- */
const W = ['A', 'C', 'Z'], T = ['F', 'S', 'I'], TNAME = ['Fast', 'Slow', 'Impulse'];
// Android asks makers for RMS 2500 (16-bit) at 90 dB SPL, 1 kHz. That is the starting point until calibrated.
const TYPICAL = 90 - 20 * Math.log10(2500 / 32768);
const LO = 20, HI = 120;             // gauge and graph range, dB
const BINS = 1600, BIN0 = -150;      // level histogram, 0.1 dB steps, dB re full scale
const REC = 13;                      // per block: 9 levels, 3 mean squares, 1 sample count
let w = store.get('w', 0), t = store.get('t', 0), limit = store.get('limit', 85), micId = store.get('mic', '');
let cals = store.get('cals', {}), micKey = store.get('micKey', 'default');
let span = store.get('span', 0), theme = store.get('theme', 'auto'), pick = -1;
const SPANS = [[30, '30 s'], [300, '5 min'], [0, 'All']];
let running = false, opening = false, session = 0, ctx, stream, node, lock;
let m, live = null, bands = null, hist = new Float32Array(REC * 16 * 600), rows = 0, overUntil = 0, zeroRun = 0;

const offset = () => cals[micKey] ?? TYPICAL;
const db = v => v > 0 ? 10 * Math.log10(v) + offset() : -Infinity;
const ix = () => w * 3 + t;
const fmt = v => Number.isFinite(v) ? (Math.round(v * 10) / 10).toFixed(1) : '--.-';
const clock = s => { s = Math.floor(s); const h = Math.floor(s / 3600), p = n => String(n).padStart(2, '0'); return (h ? h + ':' + p(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ':' + p(s % 60); };

function clearData() {
  m = { n: 0, secs: 0, e: [0, 0, 0], pk: [0, 0, 0], mx: new Float64Array(9), mn: new Float64Array(9).fill(Infinity), h: Array.from({ length: 9 }, () => new Uint32Array(BINS)), hn: 0, be: new Float64Array(31), over: false, start: null };
  rows = 0;
}
clearData();

function onBlock(d) {
  m.start ??= new Date();
  m.n += d.n; m.secs += d.n / d.fs;
  for (let i = 0; i < 3; i++) { m.e[i] += d.e[i]; m.pk[i] = Math.max(m.pk[i], d.pk[i]); }
  if ((rows + 1) * REC > hist.length) { const g = new Float32Array(hist.length * 2); g.set(hist); hist = g; }
  const o = rows++ * REC;
  for (let i = 0; i < 9; i++) {
    m.mx[i] = Math.max(m.mx[i], d.mx[i]); m.mn[i] = Math.min(m.mn[i], d.mn[i]);
    m.h[i][clamp(Math.floor((10 * Math.log10(d.lv[i] || 1e-15) - BIN0) * 10), 0, BINS - 1)]++;
    hist[o + i] = d.lv[i];
  }
  for (let i = 0; i < 3; i++) hist[o + 9 + i] = d.e[i] / d.n;
  hist[o + 12] = d.n / d.fs;
  m.hn++;
  for (let i = 0; i < d.be.length; i++) m.be[i] += d.be[i];
  live = d.lv; bands = d.bl;
  if (d.top >= 0.985) { m.over = true; overUntil = performance.now() + 1500; }
  zeroRun = d.top === 0 ? zeroRun + 1 : 0;
  if (zeroRun === 32) say('The microphone is silent. Check that it is not muted.');
  dirty = true;
}
const leq = i => m.n ? db(m.e[i] / m.n) : -Infinity;
function exceeded(pct) { // level exceeded pct % of the time
  if (!m.hn) return -Infinity;
  const h = m.h[ix()], want = m.hn * pct / 100; let c = 0;
  for (let b = BINS - 1; b >= 0; b--) if ((c += h[b]) >= want) return BIN0 + b / 10 + 0.05 + offset();
  return -Infinity;
}
const values = () => {
  const i = ix(), a = W[w], k = T[t];
  return [
    ['Average', leq(w), `L${a}eq`], ['Max', m.n ? db(m.mx[i]) : -Infinity, `L${a}${k}max`], ['Min', m.n ? db(m.mn[i]) : -Infinity, `L${a}${k}min`],
    ['Peak', m.n ? db(m.pk[1]) : -Infinity, 'LCpeak'], ['Loudest 10%', exceeded(10), `L${a}${k}10`], ['Background', exceeded(90), `L${a}${k}90`],
  ];
};

/* ---------- microphone ---------- */
let sayT;
function say(s, ms = 5000) { $('#msg').textContent = s; clearTimeout(sayT); if (s) sayT = setTimeout(() => say(''), ms); }
async function start() {
  if (running || opening) return;
  opening = true; paintRun(); say('');
  const id = ++session;
  try {
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) throw Object.assign(new Error(), { name: 'Unsupported' });
    ctx ??= new AudioContext();
    const resumed = ctx.resume(); // inside the tap
    const audio = { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 };
    let got;
    try { got = await navigator.mediaDevices.getUserMedia({ audio: micId ? { ...audio, deviceId: { exact: micId } } : audio }); }
    catch (e) { // the chosen microphone was unplugged
      if (!micId || !['OverconstrainedError', 'NotFoundError'].includes(e.name)) throw e;
      micId = ''; store.set('mic', ''); got = await navigator.mediaDevices.getUserMedia({ audio });
    }
    if (id !== session) { got.getTracks().forEach(x => x.stop()); return; }
    stream = got;
    await resumed; await (ctx.ready ??= ctx.audioWorklet.addModule('worklet.js').catch(e => { ctx.ready = null; throw e; }));
    if (id !== session) return;
    const track = stream.getAudioTracks()[0], s = track.getSettings?.() || {};
    const key = track.label || 'default';
    if (key !== micKey && m.n) clearData(); // another microphone has another calibration
    micKey = key; store.set('micKey', micKey);
    track.onended = () => { if (running) { pause(); say('The microphone was disconnected.'); } };
    node = new AudioWorkletNode(ctx, 'meter', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' });
    node.port.onmessage = e => { if (id === session) onBlock(e.data); };
    node.port.postMessage({ slow: t === 1 });
    node.src = ctx.createMediaStreamSource(stream); node.src.connect(node); node.connect(ctx.destination); // silent output keeps it running
    running = true; zeroRun = 0; wake();
    if (s.autoGainControl || s.noiseSuppression) say('This browser is processing the sound, so readings will be off.', 8000);
    navigator.mediaDevices.enumerateDevices().then(fillMics).catch(() => {});
  } catch (e) {
    closeMic();
    say({ NotAllowedError: 'Allow the microphone in your browser settings to measure.', NotFoundError: 'No microphone found.', NotReadableError: 'Another app is using the microphone.', Unsupported: 'This browser cannot measure sound.' }[e.name] || 'The microphone could not start. Try again.', 8000);
  } finally { opening = false; paintRun(); dirty = true; }
}
function closeMic() {
  session++;
  if (node) { node.port.postMessage({ stop: true }); node.port.onmessage = null; node.src?.disconnect(); node.disconnect(); node = null; }
  stream?.getTracks().forEach(x => { x.onended = null; x.stop(); }); stream = null;
  ctx?.suspend().catch(() => {});
}
function pause() { running = false; closeMic(); lock?.release().catch(() => {}); lock = null; paintRun(); dirty = true; }
async function wake() { try { lock = await navigator.wakeLock?.request('screen'); if (!running) lock?.release(); } catch {} }
let resumeLater = false;
document.addEventListener('visibilitychange', () => {
  // Phones cut the microphone in the background, so stop cleanly and carry on afterwards.
  const phone = matchMedia('(pointer: coarse)').matches;
  if (document.hidden) { if (phone && running) { resumeLater = true; pause(); } }
  else if (resumeLater) { resumeLater = false; start(); }
  else if (running) wake();
});
function fillMics(list) {
  const mics = list.filter(d => d.kind === 'audioinput' && d.deviceId && d.deviceId !== 'default' && d.deviceId !== 'communications');
  const sel = $('#mic'); sel.replaceChildren(new Option('Default', ''), ...mics.map((d, i) => new Option(d.label || 'Microphone ' + (i + 1), d.deviceId)));
  sel.value = mics.some(d => d.deviceId === micId) ? micId : '';
}
fillMics([]);

/* ---------- gauge ---------- */
const HUB = [200, 262], R = 196, SWEEP = 56;
const ang = v => ((clamp(v, LO - 1.5, HI + 1.5) - LO) / (HI - LO) * 2 - 1) * SWEEP;
const pt = (v, r) => { const a = ang(v) * Math.PI / 180; return [(HUB[0] + r * Math.sin(a)).toFixed(1), (HUB[1] - r * Math.cos(a)).toFixed(1)]; };
function drawFace() {
  let s = '';
  const arc = (a, b, r, attr) => `<path d="M${pt(a, r)} A${r} ${r} 0 0 1 ${pt(b, r)}" fill="none" ${attr}/>`;
  if (limit < HI) s += arc(limit, HI, R + 7, 'stroke="var(--over)" stroke-width="9"');
  s += arc(LO, HI, R, 'stroke="var(--ink)" stroke-width="1.6"');
  for (let v = LO; v <= HI; v += 2) {
    const big = v % 10 === 0;
    s += `<path d="M${pt(v, R)}L${pt(v, R + (big ? 15 : 8))}" stroke="var(--ink)" stroke-width="${big ? 2.6 : 1.1}"/>`;
    if (big) { const [x, y] = pt(v, R + 27); s += `<text x="${x}" y="${+y + 5}" font-size="${v % 20 ? 12 : 16}" font-weight="${v % 20 ? 400 : 700}" text-anchor="middle">${v}</text>`; }
  }
  s += `<text x="200" y="128" font-size="17" text-anchor="middle" id="gUnit"></text>`;
  s += `<path id="gMax" d="M0 ${-R + 1}l-6 -13h12z" fill="var(--ink)" stroke="var(--face)" stroke-width="1.5" transform="translate(${HUB})" visibility="hidden"/>`;
  s += `<g id="gNeedle"><path d="M${HUB[0]} ${HUB[1] - R - 9}L${HUB[0] + 2.4} ${HUB[1]}h-4.8z" fill="var(--needle)"/></g>`;
  s += `<circle cx="${HUB[0]}" cy="${HUB[1]}" r="66" fill="var(--hub)"/>`;
  $('#gauge').innerHTML = s;
}
let needle = LO - 1.5, last = 0;
function drawNeedle(dt) {
  const target = running && live ? db(live[ix()]) : m.n && live ? db(live[ix()]) : LO - 1.5;
  const goal = clamp(target, LO - 1.5, HI + 1.5);
  needle += (goal - needle) * (1 - Math.exp(-dt / 0.055));
  if (Math.abs(goal - needle) < 0.01) needle = goal;
  $('#gNeedle').setAttribute('transform', `rotate(${ang(needle).toFixed(2)} ${HUB})`);
}

/* ---------- graphs ---------- */
const css = k => getComputedStyle(document.documentElement).getPropertyValue(k).trim();
let C = {};
const readColours = () => { C = Object.fromEntries(['text', 'muted', 'grid', 'trace', 'fill', 'over', 'line', 'panel', 'bg', 'face', 'ink', 'acc'].map(k => [k, css('--' + k)])); };
function fit(cv) {
  const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 3); if (!r.width || !r.height) return null;
  const W_ = Math.round(r.width * k), H_ = Math.round(r.height * k);
  if (cv.width !== W_ || cv.height !== H_) { cv.width = W_; cv.height = H_; }
  const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, r.width, r.height); return [g, r.width, r.height];
}
function yGrid(g, x0, x1, Y, fs) {
  g.font = `${fs}px B612, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 1;
  for (let v = LO; v <= HI; v += 20) { const y = Math.round(Y(v)) + .5; g.strokeStyle = C.grid; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.fillStyle = C.muted; g.fillText(v, x1 + fs * .5, y); }
}
function levelGraph(g, x, y, wd, ht, fs, secs) {
  const x1 = x + wd - fs * 2.6, y0 = y + fs * .7, y1 = y + ht - fs * 1.7, Y = v => y1 - (clamp(v, LO, HI) - LO) / (HI - LO) * (y1 - y0);
  yGrid(g, x, x1, Y, fs);
  const all = !secs, need = all ? Math.max(rows, 16 * 10) : secs * 16, from = Math.max(0, rows - need), i = ix();
  const X = r => all ? x + (r - from) / need * (x1 - x) : x1 - (rows - r) / need * (x1 - x);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = C.muted;
  const total = need / 16; g.textAlign = 'left'; g.fillText(all ? '0:00' : '−' + clock(total), x, y + ht - 2); g.textAlign = 'right'; g.fillText(all ? clock(total) : 'now', x1, y + ht - 2);
  if (limit > LO && limit < HI) { g.strokeStyle = C.over; g.setLineDash([fs * .5, fs * .4]); g.beginPath(); g.moveTo(x, Y(limit)); g.lineTo(x1, Y(limit)); g.stroke(); g.setLineDash([]); }
  if (rows - from > 1) {
    // One max and one min per pixel column, so short peaks never disappear at long spans.
    const step = Math.max(1, Math.ceil(need / (x1 - x))), a0 = Math.floor(from / step) * step, top = [], bot = [];
    for (let r = a0; r < rows; r += step) {
      let hi = 0, lo = Infinity; for (let q = Math.max(r, from); q < Math.min(rows, r + step); q++) { const v = hist[q * REC + i]; if (v > hi) hi = v; if (v < lo) lo = v; }
      if (lo === Infinity) continue;
      const px = X(Math.max(r, from)); top.push([px, Y(db(hi))]); bot.push([px, Y(db(lo))]);
    }
    const path = () => { g.beginPath(); top.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); };
    path(); g.lineTo(top[top.length - 1][0], y1); g.lineTo(top[0][0], y1); g.fillStyle = C.fill; g.fill();
    if (step > 1) { path(); for (let k = bot.length - 1; k >= 0; k--) g.lineTo(...bot[k]); g.closePath(); g.fillStyle = C.trace; g.fill(); }
    g.lineJoin = 'round'; g.lineWidth = fs * .16; 
    const stroke = c => { path(); g.strokeStyle = c; g.stroke(); };
    stroke(C.trace);
    g.save(); g.beginPath(); g.rect(x, y, x1 - x, Math.max(0, Y(limit) - y)); g.clip(); stroke(C.over); g.restore();
  }
}
// Nominal weightings at the band centres, from the IEC 61672 formula
const FC = Array.from({ length: 31 }, (_, i) => 1000 * 10 ** ((i - 17) / 10));
const NOM = ['20', '25', '31.5', '40', '50', '63', '80', '100', '125', '160', '200', '250', '315', '400', '500', '630', '800', '1k', '1.25k', '1.6k', '2k', '2.5k', '3.15k', '4k', '5k', '6.3k', '8k', '10k', '12.5k', '16k', '20k'];
const curve = (() => {
  const p = [20.598997, 107.65265, 737.86223, 12194.217].map(v => v * v);
  const c = f => f * f * p[3] / ((f * f + p[0]) * (f * f + p[3])), a = f => c(f) * f * f / Math.sqrt((f * f + p[1]) * (f * f + p[2]));
  return [FC.map(f => 20 * Math.log10(a(f) / a(1000))), FC.map(f => 20 * Math.log10(c(f) / c(1000))), FC.map(() => 0)];
})();
let specBox = null;
function specGraph(g, x, y, wd, ht, fs, avgOnly) {
  const x1 = x + wd - fs * 2.6, y0 = y + fs * .7, y1 = y + ht - fs * 1.7, Y = v => y1 - (clamp(v, LO, HI) - LO) / (HI - LO) * (y1 - y0), bw = (x1 - x) / 31;
  yGrid(g, x, x1, Y, fs);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = C.muted;
  for (const k of [2, 5, 8, 11, 14, 17, 20, 23, 26, 29]) g.fillText(NOM[k].replace('31.5', '31'), x + (k + .5) * bw, y + ht - 2);
  if (!m.n) return [x, bw];
  for (let k = 0; k < 31; k++) {
    if (!m.be[k]) continue;
    const avg = db(m.be[k] / m.n) + curve[w][k], v = avgOnly || !bands ? avg : db(bands[k]) + curve[w][k], bx = x + k * bw + bw * .12;
    g.fillStyle = C.trace; g.globalAlpha = pick < 0 || pick === k || avgOnly ? 1 : .45;
    const yy = Y(v); if (yy < y1) g.fillRect(bx, yy, bw * .76, y1 - yy);
    g.globalAlpha = 1;
    if (!avgOnly && avg > LO) { g.fillStyle = C.text; g.fillRect(bx, Y(avg) - 1, bw * .76, 2); }
  }
  return [x, bw];
}
function bandText() {
  if (!m.n) return '';
  let k = pick;
  const val = i => (bands ? db(bands[i]) : db(m.be[i] / m.n)) + curve[w][i];
  if (k < 0) { k = 0; for (let i = 1; i < 31; i++) if (m.be[i] && val(i) > val(k)) k = i; }
  return m.be[k] ? `${NOM[k].replace('k', ' k')}${NOM[k].includes('k') ? 'Hz' : ' Hz'}  ${fmt(val(k))} dB` : `${NOM[k]} –`;
}

/* ---------- painting ---------- */
let dirty = true, lastText = 0;
function paintText() {
  const L = live && m.n ? db(live[ix()]) : -Infinity;
  $('#big').textContent = fmt(L); $('#big').classList.toggle('hot', L >= limit);
  $$('#stats dd').forEach((e, i) => { e.textContent = fmt(values()[i][1]); });
  $('#over').classList.toggle('on', performance.now() < overUntil || (!running && m.over));
  const mx = m.n ? db(m.mx[ix()]) : -Infinity, gm = $('#gMax');
  gm.setAttribute('visibility', Number.isFinite(mx) ? 'visible' : 'hidden');
  if (Number.isFinite(mx)) gm.setAttribute('transform', `translate(${HUB}) rotate(${ang(mx).toFixed(2)})`);
  $('#time').textContent = clock(m.secs);
  const b = bandText(); $$('[data-band]').forEach(e => { e.textContent = b; });
  $('#bReset').disabled = !m.n;
  if ($('#settings').open) paintCal();
}
function paintLabels() {
  const v = values();
  $('#stats').innerHTML = v.map(([n, x, plain]) => `<div><dt title="${plain}">${n}<i>${plain}</i></dt><dd>${fmt(x)}</dd></div>`).join('');
  $('#unit').textContent = `dB(${W[w]})`;
  $('#gUnit').textContent = `dB(${W[w]}) ${TNAME[t]}`;
  $$('#segW button').forEach((b, i) => b.setAttribute('aria-pressed', i === w));
  $$('#segT button').forEach((b, i) => b.setAttribute('aria-pressed', i === t));
  $$('#segTheme button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === theme));
  $$('[data-span]').forEach(e => { e.textContent = SPANS[span][1] + ' ▾'; e.setAttribute('aria-label', 'Time span: ' + SPANS[span][1]); });
  $('#cal').textContent = cals[micKey] === undefined ? 'Not calibrated' : 'Calibrated';
  $('#limOut').textContent = limit + ' dB';
  paintCal(); dirty = true;
}
function paintRun() {
  $('#bRun').textContent = running ? 'Pause' : opening ? 'Starting…' : m.n ? 'Resume' : 'Start';
}
function paintCal() {
  const d = offset() - TYPICAL;
  $('#calOut').textContent = (d < -0.04 ? '−' : '+') + Math.abs(d).toFixed(1) + ' dB';
  $('#calState').textContent = cals[micKey] === undefined ? 'Typical phone' : 'This microphone';
  const s = running && live ? db(live[w * 3 + 1]) : NaN;
  $('#calLive').textContent = Number.isFinite(s) ? `This phone: ${fmt(s)} dB(${W[w]})`.replace('phone', matchMedia('(pointer: coarse)').matches ? 'phone' : 'device') : 'Start measuring first';
  $('#bMatch').disabled = !Number.isFinite(s);
  $('#bCsv').disabled = !m.n;
}
function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  drawNeedle(dt);
  if (dirty) {
    dirty = false;
    let f = fit($('#cLevel')); if (f) levelGraph(f[0], 0, 0, f[1], f[2], 12, SPANS[span][0]);
    f = fit($('#cSpec')); if (f) specBox = specGraph(f[0], 0, 0, f[1], f[2], 12);
    if (now - lastText > 240 || !running) { lastText = now; paintText(); }
  } else if (overUntil && now > overUntil) { overUntil = 0; paintText(); }
  requestAnimationFrame(frame);
}

/* ---------- controls ---------- */
const seg = (el, items, on) => { items.forEach(([label, v, name]) => { const b = document.createElement('button'); b.textContent = label; b.dataset.v = v; if (name) b.setAttribute('aria-label', name); b.onclick = () => { on(v); paintLabels(); }; el.append(b); }); };
seg($('#segW'), W.map((x, i) => [x, i, x + ' weighting']), v => { w = v; store.set('w', v); });
seg($('#segT'), T.map((x, i) => [x, i, TNAME[i]]), v => { t = v; store.set('t', v); node?.port.postMessage({ slow: t === 1 }); });
seg($('#segTheme'), [['Auto', 'auto'], ['Light', 'light'], ['Dark', 'dark']], v => setTheme(v));
const sysDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => theme === 'dark' || (theme === 'auto' && sysDark.matches);
function setTheme(v) {
  theme = v; store.set('theme', v); document.documentElement.dataset.theme = isDark() ? 'dark' : 'light';
  readColours(); $('meta[name=theme-color]').content = C.bg; dirty = true;
}
sysDark.addEventListener('change', () => setTheme(theme));
$('#bTheme').onclick = () => { setTheme(isDark() ? 'light' : 'dark'); paintLabels(); };
$('#bRun').onclick = () => running ? pause() : start();
$('#bReset').onclick = () => { clearData(); if (!running) { live = null; bands = null; } paintRun(); dirty = true; lastText = 0; };
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]'); if (!b) return;
  $('#app').dataset.tab = b.dataset.tab; $$('#tabs [data-tab]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#tabs [data-span]').hidden = b.dataset.tab !== 'level'; $('#tabs [data-band]').hidden = b.dataset.tab === 'level'; dirty = true;
});
$$('[data-span]').forEach(b => { b.onclick = () => { span = (span + 1) % SPANS.length; store.set('span', span); paintLabels(); }; });
$('#cSpec').onclick = e => { if (!specBox) return; const k = Math.floor((e.offsetX - specBox[0]) / specBox[1]); pick = k < 0 || k > 30 || k === pick ? -1 : k; dirty = true; lastText = 0; };
const openSettings = () => { $('#calErr').textContent = ''; paintLabels(); $('#settings').showModal(); };
$('#bSet').onclick = $('#cal').onclick = openSettings;
$('#bClose').onclick = () => $('#settings').close();
$('#settings').onclick = e => {
  if (e.target === e.currentTarget) return e.currentTarget.close();
  const c = e.target.closest('[data-cal]'), l = e.target.closest('[data-lim]');
  if (c) setCal(offset() + +c.dataset.cal);
  if (l) { limit = clamp(limit + +l.dataset.lim, 30, 120); store.set('limit', limit); drawFace(); paintLabels(); }
};
function setCal(v) {
  if (Math.abs(v - TYPICAL) < 0.05) delete cals[micKey]; else cals[micKey] = Math.round(v * 100) / 100;
  store.set('cals', cals); $('#calErr').textContent = ''; paintLabels();
}
$('#bMatch').onclick = () => {
  const ref = parseFloat($('#ref').value.replace(',', '.'));
  if (!(ref >= 30 && ref <= 140)) { $('#calErr').textContent = 'Enter a level from 30 to 140 dB.'; return; }
  if (running && live) cals[micKey] = Math.round((offset() + ref - db(live[w * 3 + 1])) * 100) / 100;
  store.set('cals', cals); $('#ref').value = ''; $('#calErr').textContent = ''; paintLabels();
};
$('#mic').onchange = async e => { micId = e.target.value; store.set('mic', micId); if (running) { pause(); await start(); } paintLabels(); };

/* ---------- CSV ---------- */
function csv() {
  const f = v => Number.isFinite(v) ? v.toFixed(1) : '', out = ['SPL Meter', `Start,${m.start.toISOString()}`, `Duration (s),${m.secs.toFixed(1)}`, `Calibration,${cals[micKey] === undefined ? 'none' : 'user'}`, `Offset (dB re full scale),${offset().toFixed(2)}`, `Overload,${m.over ? 'yes' : 'no'}`];
  for (const [, v, n] of values()) out.push(`${n} (dB),${f(v)}`);
  W.forEach((x, i) => { if (i !== w) out.push(`L${x}eq (dB),${f(leq(i))}`); });
  out.push('', 'Band (Hz),LZeq (dB)'); FC.forEach((_, k) => { if (m.be[k]) out.push(`${NOM[k].endsWith('k') ? parseFloat(NOM[k]) * 1000 : NOM[k]},${f(db(m.be[k] / m.n))}`); });
  out.push('', 'Time (s),LAeq 1s,LCeq 1s,LZeq 1s,LAF,LAS');
  for (let r = 0; r < rows; r += 16) {
    const e = [0, 0, 0], end = Math.min(rows, r + 16); for (let q = r; q < end; q++) for (let k = 0; k < 3; k++) e[k] += hist[q * REC + 9 + k] / (end - r);
    const o = (end - 1) * REC; out.push([(end / 16).toFixed(1), ...e.map(v => f(db(v))), f(db(hist[o])), f(db(hist[o + 1]))].join(','));
  }
  return out.join('\r\n') + '\r\n';
}
const stamp = () => { const d = new Date(m.start - m.start.getTimezoneOffset() * 60000).toISOString(); return d.slice(0, 16).replace('T', '-').replace(':', ''); };
$('#bCsv').onclick = () => {
  if (!m.n) return;
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([csv()], { type: 'text/csv' }));
  a.href = u; a.download = `spl-meter-${stamp()}.csv`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000);
};

/* ---------- share ---------- */
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let recap = null;
async function buildRecap() {
  await Promise.all([document.fonts.load('400 20px B612'), document.fonts.load('700 20px B612')]);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d'), P = 64;
  const tx = (s, x, y, size, bold, col, al = 'left') => { g.font = `${bold ? 700 : 400} ${size}px B612, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); return g.measureText(s).width; };
  g.fillStyle = C.bg; g.fillRect(0, 0, 1080, 1350);
  tx('SPL Meter', P, 98, 34, true, C.text);
  tx(m.start.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }), 1080 - P, 98, 26, false, C.muted, 'right');
  const v = values(), n = tx(fmt(v[0][1]), P - 6, 290, 190, true, v[0][1] >= limit ? C.over : C.text);
  tx(`dB(${W[w]})`, P + n + 14, 290, 46, false, C.text);
  tx(`Average over ${clock(m.secs)}`, P, 345, 28, false, C.muted);
  tx(cals[micKey] === undefined ? 'Not calibrated' : 'Calibrated', 1080 - P, 345, 28, false, C.muted, 'right');
  v.slice(1).forEach(([name, x], i) => { const X = P + i * 192; tx(name, X, 430, 22, false, C.muted); tx(fmt(x), X, 480, 44, true, C.text); });
  tx('Level', P, 575, 26, true, C.text); levelGraph(g, P, 590, 1080 - 2 * P, 300, 22, 0);
  tx('Average spectrum', P, 955, 26, true, C.text); g.lineWidth = 1; specGraph(g, P, 970, 1080 - 2 * P, 290, 22, true);
  tx(GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), P, 1312, 26, false, C.acc);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
const prepare = () => { recap = m.n ? buildRecap() : null; recap?.catch(() => {}); };
$('#bShare').addEventListener('pointerdown', prepare);
$('#bShare').onclick = e => { if (e.detail === 0 || !recap) prepare(); share(); };
async function share() {
  const text = m.n ? `${fmt(leq(w))} dB(${W[w]}) on average, ${fmt(values()[1][1])} max. Measured with SPL Meter: ${GAME_URL}` : `SPL Meter, a sound level meter for your phone: ${GAME_URL}`;
  const blob = recap ? await recap.catch(() => null) : null; recap = null;
  const file = blob && new File([blob], 'spl-meter.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'SPL Meter', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" class="ico" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}
    <textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" class="small" data-a="img">Copy picture</button>' : ''}<button type="button" class="small" data-a="txt">Copy text + link</button>${src ? '<button type="button" class="small" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" class="small" data-a="more">More…</button>' : ''}</div>
    <p role="status"></p>`;
  const box = d.querySelector('textarea'), note = s => { d.querySelector('[role=status]').textContent = s; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); note('Picture copied.'); } catch { save(); note("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); note('Text and link copied.'); } catch { box.select(); note('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); note('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'SPL Meter', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

/* ---------- go ---------- */
drawFace(); setTheme(theme); paintLabels(); paintRun();
new ResizeObserver(() => { dirty = true; }).observe($('#app'));
document.fonts.ready.then(() => { dirty = true; });
requestAnimationFrame(frame);
