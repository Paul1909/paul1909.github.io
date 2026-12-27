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
const W = ['A', 'C', 'Z'], T = ['F', 'S'], TNAME = ['Fast', 'Slow'];
// Android asks makers for RMS 2500 (16-bit) at 90 dB SPL, 1 kHz. That is the starting point until calibrated.
const TYPICAL = 90 - 20 * Math.log10(2500 / 32768);
const LO = 20, HI = 120;             // gauge and graph range, dB
const BINS = 1600, BIN0 = -150;      // level histogram, 0.1 dB steps, dB re full scale
const REC = 10;                      // per block: 6 levels, 3 mean squares, 1 sample count
let w = store.get('w', 0), t = store.get('t', 0) === 1 ? 1 : 0, limit = store.get('limit', 85), micId = store.get('mic', '');
let cals = store.get('cals', {}), micKey = store.get('micKey', 'default');
let span = store.get('span', 0), theme = store.get('theme', 'auto'), pick = -1;
const SPANS = [[30, '30 s'], [300, '5 min'], [0, 'All']];
const GSPANS = [[30, '30 s'], [120, '2 min']]; let gspan = store.get('gspan', 0);
let running = false, opening = false, session = 0, ctx, stream, node, lock;
let m, live = null, bands = null, hist = new Float32Array(REC * 16 * 600), rows = 0, overUntil = 0, zeroRun = 0;

const offset = () => cals[micKey] ?? TYPICAL;
const db = v => v > 0 ? 10 * Math.log10(v) + offset() : -Infinity;
const ix = () => w * 2 + t;
const fmt = v => Number.isFinite(v) ? (Math.round(v * 10) / 10).toFixed(1) : '--.-';
const clock = s => { s = Math.floor(s); const h = Math.floor(s / 3600), p = n => String(n).padStart(2, '0'); return (h ? h + ':' + p(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ':' + p(s % 60); };

// Spectrogram: one column per block, 24 rows per octave, 20 Hz to 20 kHz, stored re full scale in 0.625 dB steps
const GR = 240, GC = 1920, gram = { n: 0, d: new Uint8Array(GR * GC) };
const gf = r => 20 * 1000 ** (r / (GR - 1));
function clearData() {
  m = { n: 0, secs: 0, e: [0, 0, 0], pk: [0, 0, 0], mx: new Float64Array(6), mn: new Float64Array(6).fill(Infinity), h: Array.from({ length: 6 }, () => new Uint32Array(BINS)), hn: 0, be: new Float64Array(31), over: false, start: null };
  rows = 0; gram.n = 0;
}
clearData();

function onBlock(d) {
  m.start ??= new Date();
  m.n += d.n; m.secs += d.n / d.fs;
  for (let i = 0; i < 3; i++) { m.e[i] += d.e[i]; m.pk[i] = Math.max(m.pk[i], d.pk[i]); }
  if ((rows + 1) * REC > hist.length) { const g = new Float32Array(hist.length * 2); g.set(hist); hist = g; }
  const o = rows++ * REC;
  for (let i = 0; i < 6; i++) {
    m.mx[i] = Math.max(m.mx[i], d.mx[i]); m.mn[i] = Math.min(m.mn[i], d.mn[i]);
    m.h[i][clamp(Math.floor((10 * Math.log10(d.lv[i] || 1e-15) - BIN0) * 10), 0, BINS - 1)]++;
    hist[o + i] = d.lv[i];
  }
  for (let i = 0; i < 3; i++) hist[o + 6 + i] = d.e[i] / d.n;
  hist[o + 12] = d.n / d.fs;
  m.hn++;
  for (let i = 0; i < d.be.length; i++) m.be[i] += d.be[i];
  live = d.lv; bands = d.bl; addColumn();
  if (d.top >= 0.985) { m.over = true; overUntil = performance.now() + 1500; }
  zeroRun = d.top === 0 ? zeroRun + 1 : 0;
  if (zeroRun === 32) say('The microphone is silent. Check that it is not muted.');
  dirty = true;
}
let fft = null, fftDb = null;
function addColumn() {
  if (!fft) return;
  fft.getFloatFrequencyData(fftDb);
  const o = gram.n++ % GC * GR, hz = ctx.sampleRate / fft.fftSize, top = fftDb.length - 1, half = 1000 ** (.5 / (GR - 1));
  for (let r = 0; r < GR; r++) {
    const f = gf(r), a = f / half / hz, b = f * half / hz; let v = -200;
    if (b < top) {
      if (b - a < 1) { const x = f / hz, i = Math.floor(x); v = fftDb[i] + (fftDb[i + 1] - fftDb[i]) * (x - i); } // low notes: between two bins
      else for (let i = Math.ceil(a); i <= b; i++) if (fftDb[i] > v) v = fftDb[i];
    }
    // +10.5 dB: the browser's Blackman window and one-sided spectrum, so a pure tone shows its true level
    gram.d[o + r] = v > -200 ? clamp(Math.round((v + 10.54 + 150) * 1.6), 0, 255) : 0;
  }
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
    fft = new AnalyserNode(ctx, { fftSize: 8192, smoothingTimeConstant: 0 }); fftDb = new Float32Array(fft.frequencyBinCount);
    node.mute = new GainNode(ctx, { gain: 0 }); node.src.connect(fft); fft.connect(node.mute); node.mute.connect(ctx.destination);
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
  if (node) { node.port.postMessage({ stop: true }); node.port.onmessage = null; node.src?.disconnect(); node.disconnect(); fft?.disconnect(); node.mute?.disconnect(); fft = null; node = null; }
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
const wcurve = (() => {
  const p = [20.598997, 107.65265, 737.86223, 12194.217].map(v => v * v);
  const c = f => f * f * p[3] / ((f * f + p[0]) * (f * f + p[3])), a = f => c(f) * f * f / Math.sqrt((f * f + p[1]) * (f * f + p[2]));
  const n = [a(1000), c(1000)];
  return [f => 20 * Math.log10(a(f) / n[0]), f => 20 * Math.log10(c(f) / n[1]), () => 0];
})();
// One-hue ramps whose lightness only goes one way, so louder always reads as stronger
const RAMP = { light: ['#fbf7ea', '#a9d3cb', '#3d9aa0', '#0b5a66', '#0c1f27'], dark: ['#101615', '#14464f', '#1f8d98', '#8fd9c0', '#fff3c4'] };
const G0 = 0, G1 = 90; let lut = null;
function makeLut() {
  const s = RAMP[document.documentElement.dataset.theme].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
  lut = new Uint32Array(256);
  for (let i = 0; i < 256; i++) { const x = i / 255 * 4, k = Math.min(3, Math.floor(x)), c = s[k].map((v, j) => Math.round(v + (s[k + 1][j] - v) * (x - k))); lut[i] = (255 << 24 | c[2] << 16 | c[1] << 8 | c[0]) >>> 0; }
}
const gcv = document.createElement('canvas');
function gramGraph(g, x, y, wd, ht, fs, secs) {
  const x1 = x + wd - fs * 2.6, y0 = y + fs * .7, y1 = y + ht - fs * 1.7, need = secs * 16, have = Math.min(gram.n, need, GC);
  g.fillStyle = `rgb(${lut[0] & 255},${lut[0] >> 8 & 255},${lut[0] >> 16 & 255})`; g.fillRect(x, y0, x1 - x, y1 - y0);
  if (have) {
    if (gcv.width !== have || gcv.height !== GR) { gcv.width = have; gcv.height = GR; }
    const q = gcv.getContext('2d'), im = q.createImageData(have, GR), px = new Uint32Array(im.data.buffer), first = gram.n - have;
    for (let r = 0; r < GR; r++) {
      const add = offset() + wcurve[w](gf(r)) - 150 - G0, line = (GR - 1 - r) * have;
      for (let c = 0; c < have; c++) { const v = gram.d[(first + c) % GC * GR + r]; px[line + c] = lut[v ? clamp(Math.round((v / 1.6 + add) / (G1 - G0) * 255), 0, 255) : 0]; }
    }
    q.putImageData(im, 0, 0); g.imageSmoothingEnabled = true;
    const wpx = have / need * (x1 - x); g.drawImage(gcv, x1 - wpx, y0, wpx, y1 - y0);
  }
  g.font = `${fs}px B612, sans-serif`; g.fillStyle = C.muted; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 1; g.strokeStyle = C.grid;
  for (const [f, s] of [[50, '50'], [200, '200'], [1000, '1k'], [4000, '4k'], [16000, '16k']]) {
    const yy = Math.round(y1 - Math.log(f / 20) / Math.log(1000) * (y1 - y0)) + .5; g.beginPath(); g.moveTo(x, yy); g.lineTo(x1, yy); g.stroke(); g.fillText(s, x1 + fs * .5, yy);
  }
  g.textBaseline = 'alphabetic'; const by = y + ht - 2; g.fillText('−' + clock(secs), x, by); g.textAlign = 'right'; g.fillText('now', x1, by);
  const kw = Math.min(110, wd * .28), kx = (x + x1 - kw) / 2; // colour key
  for (let i = 0; i < kw; i++) { const c = lut[Math.round(i / kw * 255)]; g.fillStyle = `rgb(${c & 255},${c >> 8 & 255},${c >> 16 & 255})`; g.fillRect(kx + i, by - fs * .75, 1.5, fs * .75); }
  g.strokeStyle = C.line; g.strokeRect(kx, by - fs * .75, kw, fs * .75);
  g.fillStyle = C.muted; g.textAlign = 'right'; g.fillText(G0, kx - 5, by); g.textAlign = 'left'; g.fillText(G1 + ' dB', kx + kw + 5, by);
}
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
  off('#bReset', !m.n);
  if ($('#settings').open) paintCal();
}
function paintLabels() {
  const v = values();
  $('#stats').innerHTML = v.map(([n, x, plain], i) => `<div data-tip="${STAT[i]}"><dt>${n}<i>${plain}</i></dt><dd>${fmt(x)}</dd></div>`).join('');
  $('#unit').textContent = `dB(${W[w]})`;
  $('#gUnit').textContent = `dB(${W[w]}) ${TNAME[t]}`;
  $$('#segW button').forEach((b, i) => b.setAttribute('aria-pressed', i === w));
  $$('#segT button').forEach((b, i) => b.setAttribute('aria-pressed', i === t));
  $$('#segTheme button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === theme));
  $$('[data-span]').forEach(e => { e.textContent = SPANS[span][1] + ' ▾'; e.setAttribute('aria-label', 'Time span: ' + SPANS[span][1]); });
  $$('[data-gspan]').forEach(e => { e.textContent = GSPANS[gspan][1] + ' ▾'; e.setAttribute('aria-label', 'Time span: ' + GSPANS[gspan][1]); });
  $('#cal').textContent = cals[micKey] === undefined ? 'Not calibrated' : 'Calibrated';
  $('#limOut').textContent = limit + ' dB';
  paintCal(); dirty = true;
}
function paintRun() {
  $('#bRun').textContent = running ? 'Pause' : opening ? 'Starting…' : m.n ? 'Resume' : 'Start';
}
const off = (s, v) => $(s).setAttribute('aria-disabled', v); // not `disabled`: a disabled button could not be held for its explanation
let forgotten = null;
function paintCal() {
  const d = offset() - TYPICAL;
  $('#calOut').textContent = (d < -0.04 ? '−' : '+') + Math.abs(d).toFixed(1) + ' dB';
  $('#calState').textContent = cals[micKey] === undefined ? 'Typical phone' : 'This microphone';
  const s = running && live ? db(live[w * 2 + 1]) : NaN;
  $('#calLive').textContent = Number.isFinite(s) ? `This phone: ${fmt(s)} dB(${W[w]})`.replace('phone', matchMedia('(pointer: coarse)').matches ? 'phone' : 'device') : 'Start measuring first';
  off('#bMatch', !Number.isFinite(s)); off('#bCsv', !m.n);
  $('#bForget').textContent = forgotten === null ? 'Forget' : 'Undo'; off('#bForget', forgotten === null && cals[micKey] === undefined);
}
function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  drawNeedle(dt);
  if (dirty) {
    dirty = false;
    let f = fit($('#cLevel')); if (f) levelGraph(f[0], 0, 0, f[1], f[2], 12, SPANS[span][0]);
    f = fit($('#cSpec')); if (f) specBox = specGraph(f[0], 0, 0, f[1], f[2], 12);
    f = fit($('#cGram')); if (f) gramGraph(f[0], 0, 0, f[1], f[2], 12, GSPANS[gspan][0]);
    if (now - lastText > 240 || !running) { lastText = now; paintText(); }
  } else if (overUntil && now > overUntil) { overUntil = 0; paintText(); }
  requestAnimationFrame(frame);
}

/* ---------- controls ---------- */
const seg = (el, items, on) => { items.forEach(([label, v, name, tip = label]) => { const b = document.createElement('button'); b.textContent = label; b.dataset.v = v; if (el.id !== 'segTheme') b.dataset.tip = tip; if (name) b.setAttribute('aria-label', name); b.onclick = () => { on(v); paintLabels(); }; el.append(b); }); };
seg($('#segW'), W.map((x, i) => [x, i, x + ' weighting']), v => { w = v; store.set('w', v); });
seg($('#segT'), T.map((x, i) => [TNAME[i], i, null, x]), v => { t = v; store.set('t', v); node?.port.postMessage({ slow: t === 1 }); });
seg($('#segTheme'), [['Auto', 'auto'], ['Light', 'light'], ['Dark', 'dark']], v => setTheme(v));
const sysDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => theme === 'dark' || (theme === 'auto' && sysDark.matches);
function setTheme(v) {
  theme = v; store.set('theme', v); document.documentElement.dataset.theme = isDark() ? 'dark' : 'light';
  readColours(); makeLut(); $('meta[name=theme-color]').content = C.bg; dirty = true;
}
sysDark.addEventListener('change', () => setTheme(theme));
$('#bTheme').onclick = () => { setTheme(isDark() ? 'light' : 'dark'); paintLabels(); };
$('#bRun').onclick = () => running ? pause() : start();
$('#bReset').onclick = () => { if (!m.n) return; clearData(); if (!running) { live = null; bands = null; } paintRun(); dirty = true; lastText = 0; };
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]'); if (!b) return;
  $('#app').dataset.tab = b.dataset.tab; $$('#tabs [data-tab]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#tabs [data-span]').hidden = b.dataset.tab !== 'level'; $('#tabs [data-gspan]').hidden = b.dataset.tab !== 'gram'; dirty = true;
});
$$('[data-span]').forEach(b => { b.onclick = () => { span = (span + 1) % SPANS.length; store.set('span', span); paintLabels(); }; });
$$('[data-gspan]').forEach(b => { b.onclick = () => { gspan = (gspan + 1) % GSPANS.length; store.set('gspan', gspan); paintLabels(); }; });
$('#cSpec').onclick = e => { if (!specBox) return; const k = Math.floor((e.offsetX - specBox[0]) / specBox[1]); pick = k < 0 || k > 30 || k === pick ? -1 : k; dirty = true; lastText = 0; };
const openSettings = () => { forgotten = null; $('#calErr').textContent = ''; paintLabels(); $('#settings').showModal(); };
$('#bSet').onclick = $('#cal').onclick = openSettings;
$('#bClose').onclick = () => $('#settings').close();
$('#settings').onclick = e => {
  if (e.target === e.currentTarget) return e.currentTarget.close();
  const c = e.target.closest('[data-cal]'), l = e.target.closest('[data-lim]');
  if (c) setCal(offset() + +c.dataset.cal);
  if (l) { limit = clamp(limit + +l.dataset.lim, 30, 120); store.set('limit', limit); drawFace(); paintLabels(); }
};
function setCal(v) {
  forgotten = null;
  if (Math.abs(v - TYPICAL) < 0.05) delete cals[micKey]; else cals[micKey] = Math.round(v * 100) / 100;
  store.set('cals', cals); $('#calErr').textContent = ''; paintLabels();
}
$('#bMatch').onclick = () => {
  const ref = parseFloat($('#ref').value.replace(',', '.'));
  if (!(ref >= 30 && ref <= 140)) { $('#calErr').textContent = 'Enter a level from 30 to 140 dB.'; return; }
  if (!running || !live) return;
  forgotten = null; cals[micKey] = Math.round((offset() + ref - db(live[w * 2 + 1])) * 100) / 100;
  store.set('cals', cals); $('#ref').value = ''; $('#calErr').textContent = ''; paintLabels();
};
$('#bForget').onclick = () => {
  if (forgotten !== null) { cals[micKey] = forgotten; forgotten = null; }
  else if (cals[micKey] !== undefined) { forgotten = cals[micKey]; delete cals[micKey]; }
  store.set('cals', cals); $('#calErr').textContent = ''; paintLabels();
};
$('#mic').onchange = async e => { forgotten = null; micId = e.target.value; store.set('mic', micId); if (running) { pause(); await start(); } paintLabels(); };

/* ---------- hold to explain ---------- */
const STAT = ['avg', 'max', 'min', 'peak', 'l10', 'l90'];
const TIPS = {
  A: ['A weighting', 'Hears like the ear: deep bass and very high treble count less. Used for most noise rules and hearing limits.'],
  C: ['C weighting', 'Almost flat, so bass counts nearly in full. Used for loud music, machines and peaks.'],
  Z: ['Z weighting', 'Zero weighting: no filter, every frequency counts the same.'],
  F: ['Fast', 'Averages over 1/8 of a second. The needle follows speech and passing cars.'],
  S: ['Slow', 'Averages over 1 second. A calmer needle for steady noise.'],
  weight: ['Weighting', 'Which frequencies count. A is right for almost everything. Holding A, C or Z explains each one.'],
  resp: ['Response', 'How quickly the needle reacts. Fast is the usual choice.'],
  avg: ['Average, Leq', 'The steady level that would carry the same sound energy as everything measured so far. Loud moments weigh much more than quiet ones.'],
  max: ['Max', 'The highest needle reading since the last reset, with the weighting and response set in Settings.'],
  min: ['Min', 'The lowest needle reading since the last reset.'],
  peak: ['Peak, LCpeak', 'The very top of the sound wave, C-weighted. Much shorter than the needle can follow, so it is always higher than Max.'],
  l10: ['Loudest 10%, L10', 'The level was above this for 10% of the time. Typical of the noisy moments.'],
  l90: ['Background, L90', 'The level was above this for 90% of the time. What remains when nothing special happens.'],
  gauge: ['Meter', 'The level right now. The small triangle marks the max and the red band starts at your limit.'],
  big: ['Level now', () => `Sound pressure level in decibels, with ${W[w]} weighting and ${TNAME[t]} response. It turns red at your limit of ${limit} dB. Both can be changed in Settings.`],
  time: ['Measuring time', 'How long you have measured since the last reset. Pauses are not counted.'],
  cal: ['Calibration', 'Whether the app was matched to a trusted meter. If not, readings can be several dB off. Tap to open Settings.'],
  over: ['Overload', 'The sound was too strong for the microphone, so the real level is higher than shown.'],
  level: ['Level', 'The needle reading over time. The dashed red line is your limit.'],
  spec: ['Spectrum', 'How the sound splits from bass (left) to treble (right), in one-third octave bands. Bars are now, dashes are the average. Tap a bar to read it.'],
  gram: ['Spectrogram', 'A rolling picture of the sound. Time runs left to right, bass is at the bottom, treble at the top, and a stronger colour means louder.'],
  span: ['Time span', 'How much time the graph shows. Tap to change it.'],
  reset: ['Reset', 'Clears the measurement and starts again from zero. Calibration stays.'],
  run: ['Start and pause', 'Pause switches the microphone off and keeps your numbers. Sound is measured on this device and never recorded.'],
  share: ['Share', 'Sends a one-page report picture and the link to this app.'],
  help: ['Help', 'What sound pressure level and decibels are.'],
  theme: ['Theme', 'Light or dark. Auto follows your device.'],
  settings: ['Settings', 'Weighting, response, microphone, calibration, limit and CSV download.'],
  mic: ['Microphone', 'Leave it on Default unless you plug in an external microphone. Each choice keeps its own calibration.'],
  offset: ['Calibration', 'Shifts every reading up or down by this many decibels.'],
  match: ['Reference meter', 'Put a trusted meter next to this device with a steady sound playing. Type what it shows and tap Match. Use the same weighting, normally A, on both.'],
  forget: ['Forget calibration', 'Removes the calibration of this microphone and goes back to the typical phone setting.'],
  limit: ['Limit', 'Readings at or above this level turn red. 85 dB(A) is a common limit for a full working day.'],
  csv: ['Download CSV', 'Saves the results, the spectrum and one line per second, to open in a spreadsheet.'],
};
let holdT, holdAt = null, swallow = false;
function hideTip() { $('#tip')?.remove(); $('.held')?.classList.remove('held'); }
function showTip(el, px, py) {
  const tip = TIPS[el.dataset.tip]; if (!tip) return;
  hideTip(); el.classList.add('held');
  const d = document.createElement('div'), b = document.createElement('b'); d.id = 'tip'; d.setAttribute('role', 'status');
  b.textContent = tip[0]; d.append(b, typeof tip[1] === 'function' ? tip[1]() : tip[1]);
  (document.querySelector('dialog[open]') || document.body).append(d);
  const r = el.getBoundingClientRect(), k = d.getBoundingClientRect(), big = r.height > 120, top = big ? py - 24 : r.top, bottom = big ? py + 24 : r.bottom;
  d.style.left = clamp(px - k.width / 2, 12, innerWidth - k.width - 12) + 'px';
  d.style.top = clamp(top - k.height - 10 >= 8 ? top - k.height - 10 : bottom + 10, 8, innerHeight - k.height - 8) + 'px';
}
document.addEventListener('pointerdown', e => {
  hideTip(); clearTimeout(holdT); swallow = false; holdAt = null;
  const el = e.target.closest?.('[data-tip]'); if (!el || e.button || !e.isPrimary || e.target.closest('input, select')) return;
  holdAt = [e.clientX, e.clientY];
  holdT = setTimeout(() => { swallow = true; showTip(el, ...holdAt); navigator.vibrate?.(15); }, 450);
}, true);
document.addEventListener('pointermove', e => { if (holdAt && Math.hypot(e.clientX - holdAt[0], e.clientY - holdAt[1]) > 10) { clearTimeout(holdT); holdAt = null; } }, true);
for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, () => { clearTimeout(holdT); holdAt = null; }, true);
document.addEventListener('click', e => { if (swallow) { swallow = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true); // a hold is not a tap
document.addEventListener('contextmenu', e => {
  const el = e.target.closest?.('[data-tip]'); if (!el || e.target.closest('input, select')) return;
  e.preventDefault(); if (e.pointerType === 'mouse') showTip(el, e.clientX, e.clientY);
});
document.addEventListener('keydown', hideTip);
$('#settings').addEventListener('close', hideTip);

/* ---------- help page ---------- */
const LIKE = [[0, 'The faintest sound we can hear'], [10, 'Breathing'], [20, 'Rustling leaves'], [30, 'A whisper'], [40, 'A quiet library'], [50, 'A quiet office'], [60, 'A conversation'], [70, 'A busy street'], [80, 'A loud alarm clock'], [90, 'A lawn mower'], [100, 'A nightclub'], [110, 'A chainsaw'], [120, 'A siren close by'], [130, 'Painful'], [140, 'A jet engine close by']];
function paintHelp() {
  const L = +$('#hRange').value, p = 20e-6 * 10 ** (L / 20), x = 10 ** (L / 20), r = v => (+v.toPrecision(2)).toLocaleString('en', { maximumFractionDigits: 2 });
  $('#hLevel').textContent = L + ' dB'; $('#hLike').textContent = LIKE[Math.min(14, Math.round(L / 10))][1];
  $('#hPa').textContent = p < 1e-3 ? r(p * 1e6) + ' µPa' : p < 1 ? r(p * 1e3) + ' mPa' : r(p) + ' Pa';
  $('#hX').textContent = L ? r(x) + ' times' : 'The same';
}
function buildHelp() {
  const row = (k, a, small) => { const tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td'); th.textContent = a; if (small) { const s = document.createElement('small'); s.textContent = small; th.append(s); } td.textContent = TIPS[k][1]; tr.append(th, td); return tr; };
  $('#hW').replaceChildren(...W.map(k => row(k, k))); $('#hT').replaceChildren(...T.map((k, i) => row(k, TNAME[i])));
  $('#hS').replaceChildren(...STAT.map(k => { const [a, b] = TIPS[k][0].split(', '); return row(k, a, b); }));
  const X = f => 34 + Math.log(f / 20) / Math.log(1000) * 340, Y = d => 14 - (d - 5) * 2.7; let s = '';
  for (const d of [0, -20, -40]) s += `<path d="M34 ${Y(d)}H374" stroke="var(--grid)"/><text x="28" y="${Y(d) + 4}" text-anchor="end">${d < 0 ? '−' + -d : d}</text>`;
  for (const [f, n] of [[20, '20 Hz'], [100, '100'], [1000, '1k'], [10000, '10k']]) s += `<text x="${X(f)}" y="186" text-anchor="middle">${n}</text>`;
  ['var(--acc)', 'var(--needle)', 'var(--text)'].forEach((c, i) => {
    let d = ''; for (let k = 0; k <= 120; k++) { const f = 20 * 1000 ** (k / 120); d += `${k ? 'L' : 'M'}${X(f).toFixed(1)} ${Y(wcurve[i](f)).toFixed(1)}`; }
    s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5"${i === 2 ? ' stroke-dasharray="6 5"' : ''}/>`;
  });
  s += `<text x="${X(75)}" y="${Y(-31)}" style="fill:var(--acc);font-weight:700;font-size:15px">A</text><text x="${X(26)}" y="${Y(-10)}" style="fill:var(--needle);font-weight:700;font-size:15px">C</text><text x="380" y="${Y(0) + 5}" style="fill:var(--text);font-weight:700;font-size:15px">Z</text>`;
  $('#hCurves').innerHTML = s;
}
$('#hRange').oninput = paintHelp;
$('#bHelp').onclick = () => { buildHelp(); paintHelp(); $('#help').showModal(); $('#help').scrollTop = 0; };
$('#bHelpClose').onclick = () => $('#help').close();
$('#help').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };

/* ---------- CSV ---------- */
function csv() {
  const f = v => Number.isFinite(v) ? v.toFixed(1) : '', out = ['SPL Meter', `Start,${m.start.toISOString()}`, `Duration (s),${m.secs.toFixed(1)}`, `Calibration,${cals[micKey] === undefined ? 'none' : 'user'}`, `Offset (dB re full scale),${offset().toFixed(2)}`, `Overload,${m.over ? 'yes' : 'no'}`];
  for (const [, v, n] of values()) out.push(`${n} (dB),${f(v)}`);
  W.forEach((x, i) => { if (i !== w) out.push(`L${x}eq (dB),${f(leq(i))}`); });
  out.push('', 'Band (Hz),LZeq (dB)'); FC.forEach((_, k) => { if (m.be[k]) out.push(`${NOM[k].endsWith('k') ? parseFloat(NOM[k]) * 1000 : NOM[k]},${f(db(m.be[k] / m.n))}`); });
  out.push('', 'Time (s),LAeq 1s,LCeq 1s,LZeq 1s,LAF,LAS');
  for (let r = 0; r < rows; r += 16) {
    const e = [0, 0, 0], end = Math.min(rows, r + 16); for (let q = r; q < end; q++) for (let k = 0; k < 3; k++) e[k] += hist[q * REC + 6 + k] / (end - r);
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
