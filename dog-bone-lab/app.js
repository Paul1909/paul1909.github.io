import { MATERIALS, CATS } from './data.js';
import { GEO, makeTest, strainAt, stage, stats, field, XS, DX, halfWidth0 } from './model.js';
import { drawMachine, drawCurve, prepare, geometry, fmtStress, setStressUnit, turbo, PAL, FONT_HEAD, FONT_MONO } from './render.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'dog-bone-lab';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const APP_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Connection banner: the lab itself works offline, so the banner just says so.
const netBar = $('#net');
let netTimer = 0;
const showNet = () => { netBar.hidden = navigator.onLine; clearTimeout(netTimer); if (!navigator.onLine) netTimer = setTimeout(() => { netBar.hidden = true; }, 5000); };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();
netBar.addEventListener('click', () => { netBar.hidden = true; });

// ---------------- catalogue numbers and rankings ----------------
const N = MATERIALS.length;
const BY = Object.fromEntries(MATERIALS.map(m => [m.id, m]));
const ST = Object.fromEntries(MATERIALS.map(m => [m.id, stats(m)]));
const ORDER = MATERIALS.map(m => m.id).sort((a, b) => ST[a].Rm - ST[b].Rm);   // weakest → strongest
const METRICS = {
  strength: { name: 'Tensile strength', short: 'Strength', title: 'Strongest materials', get: s => s.Rm, fmt: v => fmtStress(v),
    desc: 'Tensile strength Rm: the highest stress the specimen carries before it breaks, worked out on its original cross-section.' },
  spec: { name: 'Strength per weight', short: 'Per weight', title: 'Strongest for their weight', get: s => s.spec, fmt: v => fmtNum(v) + ' kN·m/kg',
    sub: s => 'hangs ' + fmtNum(s.km) + ' km', desc: 'Specific strength: tensile strength divided by density. “Hangs” is the breaking length, how long a hanging rope of it could be before snapping under its own weight.' },
  yield: { name: 'Yield strength', short: 'Yield', title: 'Highest yield strength', get: s => s.Ry, fmt: v => fmtStress(v),
    desc: 'Yield strength: the stress where permanent stretching starts (0.2 % proof stress, upper yield point or polymer yield peak). Brittle materials and rubbers have none, so they’re left out.' },
  stiff: { name: 'Stiffness', short: 'Stiffness', title: 'Stiffest materials', get: s => s.E, fmt: v => v >= 1 ? fmtNum(v) + ' GPa' : fmtNum(v * 1000) + ' MPa',
    desc: 'Young’s modulus E: how hard it is to stretch elastically (the slope at the start of the curve). Stiff is not the same as strong: glass is stiff but weak.' },
  tough: { name: 'Toughness', short: 'Toughness', title: 'Toughest materials', get: s => s.tough, fmt: v => fmtNum(v) + ' MJ/m³',
    desc: 'Tensile toughness: the energy soaked up per volume before breaking, the area under the stress–strain curve.' },
  stretch: { name: 'Elongation at break', short: 'Stretch', title: 'Stretchiest materials', get: s => s.A, fmt: v => fmtPct(v),
    desc: 'Elongation at break A: how much longer the gauge length is when it breaks.' },
};
function fmtNum(v) { return v >= 1000 ? Math.round(v).toLocaleString('en') : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toPrecision(2); }
function fmtPct(e) { const p = e * 100; return (p >= 100 ? p.toFixed(0) : p >= 10 ? p.toFixed(1) : p >= 1 ? p.toFixed(1) : p.toFixed(2)) + ' %'; }
function ranked(metric, cat = 'all') {
  const M = METRICS[metric];
  return MATERIALS.filter(m => (cat === 'all' || m.cat === cat) && M.get(ST[m.id]) != null).sort((a, b) => M.get(ST[b.id]) - M.get(ST[a.id]));
}
function rankOf(id, metric) { const r = ranked(metric); const i = r.findIndex(m => m.id === id); return i < 0 ? null : i + 1; }

// ---------------- state ----------------
const S = {
  id: store.get('mat', 's235'), t: null, P: null, time: 0, running: false, broken: false, rb: 0, shake: 0, parts: [],
  speed: store.get('speed', 1), mode: store.get('mode', 'look'), tog: store.get('tog', { zoom: false, tru: false, log: false, cmp: true }),
  cmp: [], tested: new Set(store.get('tested', [])), muted: store.get('muted', false), vib: store.get('vib', true), theme: store.get('theme', 'dark'), uF: store.get('uF', 'kN'), uS: store.get('uS', 'MPa'), recap: null, view: 'lab',
};
if (!BY[S.id]) S.id = 's235';

function newTest(keepTime) {
  const m = BY[S.id];
  S.t = makeTest(m, (Math.random() * 2 ** 31) | 0);
  S.P = prepare(S.t);
  S.time = 0; S.running = false; S.broken = false; S.rb = 0; S.shake = 0; S.parts = []; S.recap = null;
  $('#results').hidden = true;
  $('#mHint').hidden = false;
  updateGo(); renderInfo(); updateMatBar(); dirty = true;
}
function selectMat(id) {
  if (!BY[id]) return;
  S.id = id; store.set('mat', id); newTest();
}

// ---------------- canvases ----------------
const cvM = $('#cvM'), cxM = cvM.getContext('2d');
const cvC = $('#cvC'), cxC = cvC.getContext('2d');
let dpr = 1, dirty = true;
function resize() {
  dpr = Math.min(2.5, window.devicePixelRatio || 1);
  const wM = cvM.parentElement.clientWidth;
  const hM = Math.round(Math.max(170, Math.min(300, wM * 0.52)));
  cvM.style.height = hM + 'px'; cvM.width = Math.round(wM * dpr); cvM.height = Math.round(hM * dpr);
  const wC = cvC.parentElement.clientWidth;
  const hC = Math.round(Math.max(220, Math.min(380, wC * 0.66)));
  cvC.style.height = hC + 'px'; cvC.width = Math.round(wC * dpr); cvC.height = Math.round(hC * dpr);
  dirty = true;
}
addEventListener('resize', resize);

// ---------------- loop ----------------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const t = S.t;
  if (S.running && !S.broken) {
    S.time += dt * S.speed;
    if (strainAt(t, S.time) >= t.A - 1e-12) { S.time = t.timeline.dur; fracture(); }
    dirty = true;
  }
  if (S.broken && S.rb < 1) { S.rb = Math.min(1, S.rb + dt / 0.5); dirty = true; }
  if (S.shake > 0.01) { S.shake *= Math.pow(0.02, dt); dirty = true; } else S.shake = 0;
  if (S.parts.length) {
    for (const p of S.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.r += p.vr * dt; p.life -= dt * 0.8; }
    S.parts = S.parts.filter(p => p.life > 0);
    dirty = true;
  }
  motor(S.running && !S.broken);
  if (dirty && S.view === 'lab') { draw(); dirty = false; }
  requestAnimationFrame(frame);
}

function curE() { return S.broken ? S.t.A : strainAt(S.t, S.time); }
function draw() {
  const t = S.t, e = curE();
  const pal = PAL[curTheme()];
  drawMachine(cvM, cxM, t, S.P, { e, broken: S.broken, rb: S.rb, shake: S.shake, parts: S.parts }, { mode: S.mode, dpr, pal });
  drawCurve(cvC, cxC, t, { e, broken: S.broken }, { dpr, ...S.tog, cmpList: S.cmp, pal });
  // readouts
  const sg = S.broken ? 0 : t.eng(e);
  const F = sg * GEO.A0 / 1000;
  $('#rF').innerHTML = fmtForce(F, true);
  $('#rS').innerHTML = S.uS === 'N'
    ? (sg >= 10000 ? (sg / 1000).toFixed(1) + '<em>kN/mm²</em>' : (sg >= 100 ? sg.toFixed(0) : sg >= 10 ? sg.toFixed(1) : sg.toFixed(2)) + '<em>N/mm²</em>')
    : (sg >= 10000 ? (sg / 1000).toFixed(1) + '<em>GPa</em>' : (sg >= 100 ? sg.toFixed(0) : sg >= 10 ? sg.toFixed(1) : sg.toFixed(2)) + '<em>MPa</em>');
  const ep = e * 100;
  $('#rE').innerHTML = (ep >= 100 ? ep.toFixed(0) : ep >= 10 ? ep.toFixed(1) : ep >= 1 ? ep.toFixed(2) : ep.toFixed(3)) + '<em>%</em>';
  const L = GEO.L0 * (1 + e);
  $('#rL').innerHTML = (L >= 100 ? L.toFixed(1) : L.toFixed(2)) + '<em>mm</em>';
  $('#mHint').hidden = S.time > 0 || S.broken || S.mode !== 'look';
  const stg = stage(t, e, S.broken);
  const sEl = $('#stage'); sEl.textContent = stg; sEl.classList.toggle('brk', S.broken);
  // legend for colour maps
  const lg = $('#legend');
  lg.hidden = S.mode === 'look';
  if (!lg.hidden) {
    $('#lgBar').style.background = `linear-gradient(90deg, ${[0, .25, .5, .75, 1].map(v => turbo(0.04 + 0.92 * v)).join(',')})`;
    $('#lg0').textContent = '0';
    $('#lg1').textContent = S.mode === 'strain' ? fmtPct(S.P.emax) + ' (log)' : fmtStress(S.P.smax) + ' true';
  }
}

// ---------------- units ----------------
function fmtForce(kN, html) {
  const u = (t) => html ? `<em>${t}</em>` : ' ' + t;
  if (S.uF === 'kg') {
    const kg = kN * 1000 / 9.80665;
    const v = kg >= 1000 ? Math.round(kg).toLocaleString('en') : kg >= 100 ? kg.toFixed(0) : kg >= 10 ? kg.toFixed(1) : kg.toFixed(2);
    return v + u('kg');
  }
  return (kN >= 1000 ? Math.round(kN).toLocaleString('en') : kN >= 100 ? kN.toFixed(1) : kN >= 1 ? kN.toFixed(2) : kN.toFixed(3)) + u('kN');
}
function setUnits(f, st) {
  if (f) { S.uF = f; store.set('uF', f); }
  if (st) { S.uS = st; store.set('uS', st); setStressUnit(st); }
  dirty = true;
  if (S.broken) renderResults();
  renderInfo(); updateMatBar();
  if (S.view === 'rank') renderRank();
  if (S.view === 'set') renderSettings();
}
setStressUnit(S.uS);
$('#rdF').addEventListener('click', () => { setUnits(S.uF === 'kN' ? 'kg' : 'kN'); toast(S.uF === 'kg' ? 'Force in kilograms (kgf)' : 'Force in kilonewtons'); });
$('#rdS').addEventListener('click', () => { setUnits(null, S.uS === 'MPa' ? 'N' : 'MPa'); toast(S.uS === 'N' ? 'Stress in N/mm²' : 'Stress in MPa'); });

// ---------------- controls ----------------
function updateGo() {
  const b = $('#goBtn');
  b.textContent = S.broken ? '↺ Test again' : S.running ? '❚❚ Pause' : S.time > 0 ? '▶ Resume' : '▶ Start test';
}
$('#goBtn').addEventListener('click', () => {
  audio();
  if (S.broken) { newTest(); S.running = true; $('#mHint').hidden = true; wake(true); }
  else { S.running = !S.running; $('#mHint').hidden = true; wake(S.running); }
  updateGo(); dirty = true;
});
$('#resetBtn').addEventListener('click', () => { newTest(); wake(false); });
$$('#speeds button').forEach(b => b.addEventListener('click', () => setSpeed(+b.dataset.s)));
function setSpeed(v) { S.speed = v; store.set('speed', v); syncSpeeds(); }
function syncSpeeds() { $$('#speeds button, #setSpeed button').forEach(b => b.classList.toggle('on', +b.dataset.s === S.speed)); }
$$('#modeSeg button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
function setMode(m) { S.mode = m; store.set('mode', m); syncMode(); dirty = true; }
function syncMode() { $$('#modeSeg button, #setMode button').forEach(b => b.classList.toggle('on', b.dataset.m === S.mode)); }
$$('#ctog [data-t]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.t; S.tog[k] = !S.tog[k];
  if (k === 'zoom' && S.tog.zoom) S.tog.log = false;
  if (k === 'log' && S.tog.log) S.tog.zoom = false;
  store.set('tog', S.tog); syncTog(); dirty = true;
}));
$('#clrCmp').addEventListener('click', () => { S.cmp = S.broken ? S.cmp.filter(c => c.t === S.t) : []; syncTog(); dirty = true; toast('Comparison cleared'); });
function syncTog() {
  $$('#ctog [data-t]').forEach(b => b.classList.toggle('on', !!S.tog[b.dataset.t]));
  const n = S.cmp.filter(c => c.t !== S.t).length;
  $('#ctog [data-t=cmp]').textContent = 'Compare' + (n ? ` (${n})` : '');
  $('#clrCmp').hidden = !S.cmp.length;
}

// Drag the moving grip to pull by hand (forward only: a real test can't be un-pulled).
let drag = null;
cvM.addEventListener('pointerdown', e => { if (S.broken) return; audio(); drag = { x: e.clientX }; cvM.setPointerCapture(e.pointerId); });
cvM.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x; drag.x = e.clientX;
  if (dx <= 0 || S.broken) return;
  $('#mHint').hidden = true;
  S.time += dx / cvM.clientWidth * S.t.timeline.dur * 0.9;
  if (strainAt(S.t, S.time) >= S.t.A - 1e-12) { S.time = S.t.timeline.dur; fracture(); }
  updateGo(); dirty = true;
});
const endDrag = () => { drag = null; };
cvM.addEventListener('pointerup', endDrag); cvM.addEventListener('pointercancel', endDrag);

// ---------------- fracture ----------------
function fracture() {
  const t = S.t, m = t.mat;
  S.broken = true; S.running = false; S.rb = 0;
  wake(false);
  // where it broke (deformed coordinates at the instant of fracture)
  const g = geometry(t, S.P, t.A, true, 0);
  const pc = g.pieces[0], i = pc.i1 - 1;
  const xb = pc.xs[i] + (1 + pc.eps[i]) * DX / 2;
  const energy = t.sBreak * t.sBreak / (2 * t.E) + (t.type === 'rubber' ? t.tough : 0);   // stored elastic energy, MJ/m³
  const loud = Math.max(0.15, Math.min(1, 0.35 + Math.log10(energy + 1e-4) / 6));
  const f = m.frac;
  const n = f === 'shatter' ? 46 : f === 'splinter' ? 34 : f === 'flat' ? 10 : f === 'chisel' || f === 'snap' ? 0 : 5;
  for (let k = 0; k < n; k++) {
    const a = Math.random() * Math.PI * 2, v = (20 + Math.random() * 90) * (0.5 + loud);
    S.parts.push({ x: xb + (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * GEO.W * 0.6, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 20, s: 0.4 + Math.random() * (f === 'shatter' ? 1.6 : 0.8),
      life: 1, c: f === 'ductile' ? '#ffcf70' : m.look.c, k: f === 'splinter' ? 'fibre' : 'shard' });
  }
  S.shake = f === 'snap' ? 0.7 : f === 'shatter' || f === 'splinter' ? 0.4 + loud * 0.6 : 0.25 + loud * 0.3;
  crack(f, loud);
  if (S.vib) navigator.vibrate?.(f === 'shatter' ? [30, 20, 40] : 40);
  S.tested.add(m.id); store.set('tested', [...S.tested]);
  // keep the curve for comparison (max 6, newest last)
  S.cmp = S.cmp.filter(c => c.id !== m.id); S.cmp.push({ id: m.id, t, label: m.name });
  if (S.cmp.length > 6) S.cmp.shift();
  syncTog(); updateGo(); renderResults(); updateMatBar();
  S.recap = buildRecap();
  dirty = true;
}

// ---------------- results + info ----------------
const FRAC = {
  ductile: 'Ductile fracture: tiny voids opened up inside the neck, grew and joined, and it tore apart along a slanted shear lip (on a round bar this is the classic cup-and-cone).',
  chisel: 'It necked down almost to a knife edge before it separated.',
  shear: 'Shear fracture: it slid apart along a plane slanted at roughly 45° to the pull.',
  flat: 'A flat, square break with no necking: brittle fracture.',
  shatter: 'Brittle fracture: all the stored elastic energy was released at once, the crack ran straight across and threw off fragments.',
  splinter: 'Fibres broke at different places and pulled out of each other: a splintered, brush-like break.',
  draw: 'The drawn, whitened neck finally tore through its fibrils.',
  snap: 'It snapped and sprang back almost to its original length: rubber elasticity is (nearly) fully reversible.',
};
const BEH = { metal: 'Ductile', lueders: 'Yield point + Lüders band', brittle: 'Brittle', draw: 'Necks & cold-draws', rubber: 'Rubber-elastic' };
function behaviour(m) { return m.type === 'metal' && ST[m.id].A < 0.05 && m.Z === 0 ? 'Breaks soon after yield' : BEH[m.type]; }

function renderResults() {
  const t = S.t, m = t.mat, st = ST[m.id];
  const yieldTxt = t.Ry && m.type !== 'brittle' ? `<div><small>${t.yieldName === 'ReH' ? 'Upper yield ReH' : t.yieldName === 'σy' ? 'Yield σy' : 'Proof stress Rp0.2'}</small><b>${fmtStress(t.Ry)}</b></div>` : '';
  const Fmax = t.Rm * GEO.A0 / 1000;
  const brittleNote = m.type === 'brittle' && m.m < 26
    ? `<p class="resline">This sample broke at <b>${fmtStress(t.Rm)}</b>. The average for ${esc(m.name.toLowerCase())} is ${fmtStress(m.sf)}: brittle strength depends on the worst hidden flaw, so it scatters (Weibull modulus m = ${m.m}). Test again for a different result.</p>` : '';
  const rS = rankOf(m.id, 'strength'), rT = rankOf(m.id, 'tough'), rP = rankOf(m.id, 'spec');
  $('#results').innerHTML = `
    <h3>Test result<span class="sp"></span><span class="tag y">#${rS} of ${N} strongest</span></h3>
    <div class="kv">
      <div><small>Tensile strength Rm</small><b>${fmtStress(t.Rm)}</b></div>
      ${yieldTxt}
      <div><small>Elongation at break A</small><b>${fmtPct(t.A)}</b></div>
      ${t.Z > 0 ? `<div><small>Reduction of area Z</small><b>${Math.round(t.Z * 100)} %</b></div>` : ''}
      <div><small>Max force</small><b>${fmtForce(Fmax, true)}</b></div>
      <div><small>Toughness</small><b>${fmtNum(t.tough)} <em>MJ/m³</em></b></div>
      <div><small>Young’s modulus E</small><b>${METRICS.stiff.fmt(st.E)}</b></div>
      <div><small>Strength per weight</small><b>${fmtNum(t.Rm / m.rho)} <em>kN·m/kg</em></b></div>
    </div>
    ${brittleNote}
    <p class="resline">${FRAC[m.frac]}</p>
    <p class="resline">Ranks <b>#${rS}</b> of ${N} for strength, <b>#${rP}</b> per weight and <b>#${rT}</b> for toughness. A ${GEO.W} × ${GEO.T} mm bar of it held <b>${S.uF === 'kg' ? fmtForce(Fmax) : Fmax >= 1 ? Fmax.toFixed(1) + ' kN' : (Fmax * 1000).toFixed(0) + ' N'}</b>, ${S.uF === 'kg' ? 'about the weight of ' + massTxt(Fmax, true) : 'the weight of about ' + massTxt(Fmax)}.</p></p>
    <div class="rbtns">
      <button class="pill acc" id="resShare">Share result ↗</button>
      <button class="pill" id="resNext">Next stronger ▶</button>
    </div>`;
  $('#results').hidden = false;
  $('#resShare').onclick = shareResult;
  $('#resNext').onclick = () => { const i = ORDER.indexOf(m.id); selectMat(ORDER[Math.min(ORDER.length - 1, i + 1)]); };
}
function massTxt(kN, thingOnly) {
  const kg = kN * 1000 / 9.81;
  const things = [[0.3, 'an apple'], [5, 'a cat'], [75, 'an adult'], [1500, 'a car'], [6000, 'an elephant'], [40000, 'a loaded truck'], [400000, 'a jumbo jet'], [1e9, 'a cruise ship']];
  if (kg < 1) return `${(kg * 1000).toFixed(0)} g`;
  let best = things[0];
  for (const th of things) if (kg >= th[0] * 0.6) best = th;
  const n = kg / best[0];
  const thing = n < 1.5 ? best[1] : `${fmtNum(n)} × ${best[1].replace(/^an? /, '')}`;
  return thingOnly ? thing : `${kg >= 1000 ? fmtNum(kg / 1000) + ' t' : fmtNum(kg) + ' kg'} (${thing})`;
}

function renderInfo() {
  const m = BY[S.id], st = ST[m.id];
  const rows = [
    ['Young’s modulus E', METRICS.stiff.fmt(st.E)],
    st.Ry ? [m.type === 'lueders' ? 'Upper / lower yield' : m.type === 'draw' ? 'Yield stress σy' : '0.2 % proof stress', m.type === 'lueders' ? `${m.ReH} / ${fmtStress(m.ReL)}` : fmtStress(st.Ry)] : null,
    ['Tensile strength Rm', fmtStress(st.Rm) + (m.type === 'brittle' && m.m < 26 ? ' <small>(average)</small>' : '')],
    ['Elongation at break', fmtPct(st.A)],
    m.Z ? ['Reduction of area', Math.round(m.Z * 100) + ' %'] : null,
    ['Density', m.rho + ' g/cm³'],
    ['Strength per weight', fmtNum(st.spec) + ' kN·m/kg'],
    ['Breaking length', fmtNum(st.km) + ' km'],
    ['Toughness', fmtNum(st.tough) + ' MJ/m³'],
  ].filter(Boolean);
  $('#info').innerHTML = `
    <h3>${esc(m.name)}<span class="sp"></span></h3>
    <div class="tagrow"><span class="tag">${CATS[m.cat].short}</span><span class="tag y">${behaviour(m)}</span><span class="tag">#${rankOf(m.id, 'strength')} strength</span><span class="tag">#${rankOf(m.id, 'spec')} per weight</span>${S.tested.has(m.id) ? '<span class="tag" style="color:var(--ok);border-color:var(--ok)">✓ tested</span>' : ''}</div>
    <p style="color:var(--dim);margin-top:0">${esc(m.grade)}</p>
    <p>${esc(m.note)}</p>
    <p class="use">Used for: ${esc(m.use)}</p>
    <table class="props">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
    <p class="use" style="margin-top:10px">Typical values for this grade at room temperature. Specimen: ASTM E8 sheet dog bone, ${GEO.W} × ${GEO.T} mm, gauge length ${GEO.L0} mm${m.cat === 'composite' || m.cat === 'nano' || ['hair', 'silk'].includes(m.id) ? ' (in reality this one is tested as a fibre or nanoscale sample; here it’s scaled up to the same dog bone so you can compare)' : ''}.</p>`;
}

function updateMatBar() {
  const m = BY[S.id];
  $('#mSw').style.background = swatchBg(m);
  $('#mName').textContent = m.name;
  $('#mSub').innerHTML = `${esc(m.grade)} · <span class="rankchip">#${rankOf(m.id, 'strength')}</span>`;
  const i = ORDER.indexOf(m.id);
  $('#prevMat').disabled = i === 0; $('#nextMat').disabled = i === ORDER.length - 1;
  $('#prevMat').style.opacity = i === 0 ? 0.35 : 1; $('#nextMat').style.opacity = i === ORDER.length - 1 ? 0.35 : 1;
}
function swatchBg(m) {
  const c = m.look.c;
  return m.look.sheen ? `linear-gradient(160deg, ${c}, #ffffff55 45%, ${c} 55%, #00000055)` : c;
}
$('#prevMat').addEventListener('click', () => { const i = ORDER.indexOf(S.id); if (i > 0) selectMat(ORDER[i - 1]); });
$('#nextMat').addEventListener('click', () => { const i = ORDER.indexOf(S.id); if (i < ORDER.length - 1) selectMat(ORDER[i + 1]); });

// ---------------- material picker ----------------
const sheet = $('#sheet');
$('#pickMat').addEventListener('click', () => { sheet.hidden = false; $('#mSearch').value = ''; renderList(); setTimeout(() => $('#mList .cur')?.scrollIntoView({ block: 'center' }), 30); });
$('#closeSheet').addEventListener('click', () => { sheet.hidden = true; });
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.hidden = true; });
$('#mSearch').addEventListener('input', renderList);
$('#randMat').addEventListener('click', () => { const ids = ORDER.filter(i => i !== S.id); selectMat(ids[Math.floor(Math.random() * ids.length)]); sheet.hidden = true; });
function renderList() {
  const q = $('#mSearch').value.trim().toLowerCase();
  let html = '';
  for (const cat of Object.keys(CATS)) {
    const ms = ORDER.map(i => BY[i]).filter(m => m.cat === cat && (!q || (m.name + ' ' + m.grade + ' ' + m.use).toLowerCase().includes(q)));
    if (!ms.length) continue;
    html += `<div class="grp">${CATS[cat].name} <span style="font-weight:500;letter-spacing:0;text-transform:none">· weakest → strongest</span></div>`;
    html += ms.map(m => `<button class="mrow${m.id === S.id ? ' cur' : ''}" data-id="${m.id}"><span class="sw" style="background:${swatchBg(m)}"></span>
      <span class="nm"><b>${esc(m.name)}${S.tested.has(m.id) ? '<span class="ok">✓</span>' : ''}</b><small>${esc(m.grade)}</small></span>
      <span class="v">${fmtStress(ST[m.id].Rm)}<br><span style="color:var(--dim);font-weight:500">${fmtPct(ST[m.id].A)}</span></span></button>`).join('');
  }
  $('#mList').innerHTML = html || '<p style="color:var(--dim);padding:12px">Nothing found.</p>';
  $$('#mList .mrow').forEach(b => b.addEventListener('click', () => { selectMat(b.dataset.id); sheet.hidden = true; show('lab'); }));
}

// ---------------- rankings ----------------
const RK = { metric: store.get('rkMetric', 'strength'), cat: 'all', open: null };
function renderRank() {
  const M = METRICS[RK.metric];
  $('#rkTitle').textContent = M.title;
  $('#rkDesc').textContent = M.desc;
  $('#rkMetric').innerHTML = Object.entries(METRICS).map(([k, v]) => `<button class="pill sm${k === RK.metric ? ' on' : ''}" data-k="${k}">${v.short}</button>`).join('');
  $('#rkCat').innerHTML = [['all', `All ${N}`], ...Object.entries(CATS).map(([k, v]) => [k, v.name])].map(([k, n]) => `<button class="pill sm${k === RK.cat ? ' on' : ''}" data-c="${k}">${n}</button>`).join('');
  $('#rkLegend').innerHTML = Object.entries(CATS).map(([k, v]) => `<span><i style="background:${barCol({ cat: k })}"></i>${v.short}</span>`).join('');
  $$('#rkMetric button').forEach(b => b.onclick = () => { RK.metric = b.dataset.k; store.set('rkMetric', RK.metric); RK.open = null; renderRank(); });
  $$('#rkCat button').forEach(b => b.onclick = () => { RK.cat = b.dataset.c; RK.open = null; renderRank(); });
  const list = ranked(RK.metric, RK.cat);
  const vals = list.map(m => M.get(ST[m.id]));
  const vmax = Math.max(...vals), vmin = Math.min(...vals);
  const lmin = Math.log10(vmin) - 0.15, lmax = Math.log10(vmax);
  const bw = v => 5 + 95 * (Math.log10(v) - lmin) / (lmax - lmin || 1);
  const top = list.slice(0, 3);
  const pod = [top[1], top[0], top[2]];
  const med = ['2nd', '1st', '3rd'];
  $('#podium').innerHTML = list.length >= 3 ? pod.map((m, k) => `<button class="pod${k === 1 ? ' p1' : ''}" data-id="${m.id}" style="color:inherit"><div class="md">${med[k]}</div><div class="sw" style="background:${swatchBg(m)}"></div><b>${esc(m.name)}</b><small>${M.fmt(M.get(ST[m.id]))}</small></button>`).join('') : '';
  $$('#podium .pod').forEach(b => b.onclick = () => { RK.open = b.dataset.id; renderRank(); document.querySelector(`.rk[data-id="${b.dataset.id}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  $('#rkList').innerHTML = list.map((m, i) => {
    const v = M.get(ST[m.id]);
    const row = `<button class="rk${m.id === S.id ? ' cur' : ''}" data-id="${m.id}"><span class="n">${i + 1}</span><span class="sw" style="background:${swatchBg(m)}"></span>
      <span class="mid"><b>${esc(m.name)}${S.tested.has(m.id) ? '<span class="ck">✓</span>' : ''}${m.cat === 'nano' ? ' <span class="tag" style="font-size:10px;padding:1px 5px">nano</span>' : ''}</b><div class="bar" style="width:${bw(v).toFixed(1)}%;background:${barCol(m)}"></div></span>
      <span class="val">${M.fmt(v)}${M.sub ? `<small>${M.sub(ST[m.id])}</small>` : ''}</span></button>`;
    const det = RK.open === m.id ? `<div class="rkdet"><b>${esc(m.grade)}</b>. ${esc(m.note)}<br>
      <span style="color:var(--dim)">Strength ${fmtStress(ST[m.id].Rm)} · stiffness ${METRICS.stiff.fmt(ST[m.id].E)} · stretch ${fmtPct(ST[m.id].A)} · density ${m.rho} g/cm³</span><br>
      <button class="pill acc sm" data-go="${m.id}">Pull it in the lab ▶</button></div>` : '';
    return row + det;
  }).join('');
  $$('#rkList .rk').forEach(b => b.onclick = () => { RK.open = RK.open === b.dataset.id ? null : b.dataset.id; renderRank(); });
  $$('#rkList [data-go]').forEach(b => b.onclick = () => { selectMat(b.dataset.go); show('lab'); });
}
function barCol(m) { return { steel: '#5f7f9f', metal: '#8fa3b5', nickel: '#6fae8f', precious: '#c9a227', polymer: '#e8843c', ceramic: '#3fb2c9', natural: '#b08a4f', composite: '#e0a21a', nano: '#d9507f' }[m.cat]; }

// ---------------- learn ----------------
function specimenSVG() {
  const s = 2, ox = 20, oy = 62;
  const xs = []; for (let X = -100; X <= 100; X += 0.5) xs.push(X);
  const top = xs.map(X => `${(ox + (X + 100) * s).toFixed(1)},${(oy - halfWidth0(X) * s).toFixed(1)}`).join(' ');
  const bot = xs.slice().reverse().map(X => `${(ox + (X + 100) * s).toFixed(1)},${(oy + halfWidth0(X) * s).toFixed(1)}`).join(' ');
  const x = X => ox + (X + 100) * s;
  const dim = (x1, x2, y, txt) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="svs" stroke-width="1" marker-start="url(#ar)" marker-end="url(#ar)"/><text x="${(x1 + x2) / 2}" y="${y - 6}" class="svt" font-size="11" text-anchor="middle" font-family="${FONT_MONO.replace(/"/g, "'")}">${txt}</text>`;
  return `<svg viewBox="0 0 440 150" role="img" aria-label="Dog bone specimen dimensions">
    <defs><marker id="ar" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" class="svf"/></marker></defs>
    <rect x="${x(-100)}" y="${oy - 16 * s}" width="${50 * s}" height="${32 * s}" rx="2" class="svb"/><rect x="${x(50)}" y="${oy - 16 * s}" width="${50 * s}" height="${32 * s}" rx="2" class="svb"/>
    <polygon points="${top} ${bot}" class="svp" stroke-width="1"/>
    <line x1="${x(-25)}" y1="${oy - 9}" x2="${x(-25)}" y2="${oy + 9}" class="sva" stroke-width="2"/><line x1="${x(25)}" y1="${oy - 9}" x2="${x(25)}" y2="${oy + 9}" class="sva" stroke-width="2"/>
    ${dim(x(-25), x(25), oy - 30, 'gauge L₀ = 50')}
    ${dim(x(-28.5), x(28.5), oy + 40, 'parallel 57 · width 12.5')}
    ${dim(x(-100), x(100), 142, 'overall 200 mm · thickness 3')}
    <text x="${x(-75)}" y="${oy + 4}" class="svd" font-size="11" text-anchor="middle">grip</text><text x="${x(75)}" y="${oy + 4}" class="svd" font-size="11" text-anchor="middle">grip</text>
    <text x="${x(-75)}" y="${oy - 38}" class="svd" font-size="10.5" text-anchor="middle">width 20</text><text x="${x(34)}" y="${oy - 30}" class="svd" font-size="10.5">R 12.5</text>
  </svg>`;
}
function curveSVG() {
  const t = makeTest(BY.s235, 3);
  const w = 400, h = 180, L = 24, B = 22, xm = t.A * 1.05, ym = t.Rm * 1.15;
  const px = e => L + Math.pow(e / xm, 0.62) * (w - L - 10), py = s => h - B - s / ym * (h - B - 10);
  const pts = t.samples.filter((_, i) => i % 3 === 0).map(([e, s]) => `${px(e).toFixed(1)},${py(s).toFixed(1)}`).join(' ');
  const lab = (e, s, txt, dy = -10, anchor = 'middle') => `<circle cx="${px(e)}" cy="${py(s)}" r="3.5" class="svaf"/><text x="${px(e)}" y="${py(s) + dy}" class="svt" font-size="11" text-anchor="${anchor}">${txt}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Annotated stress-strain curve of structural steel">
    <line x1="${L}" y1="10" x2="${L}" y2="${h - B}" class="svs"/><line x1="${L}" y1="${h - B}" x2="${w - 6}" y2="${h - B}" class="svs"/>
    <text x="${L + 4}" y="16" class="svd" font-size="10.5">stress</text><text x="${w - 8}" y="${h - 6}" class="svd" font-size="10.5" text-anchor="end">strain (stretched scale)</text>
    <polyline points="${pts}" fill="none" class="sval" stroke-width="2.5" transform="translate(0 0)"/>
    ${lab(t.ey, t.Ry, 'yield', -10, 'start')}
    ${lab(t.eL * 0.6, t.ReL, 'Lüders', 16, 'middle')}
    ${lab(t.eAtRm, t.Rm, 'UTS: necking starts')}
    ${lab(t.A, t.sBreak, 'fracture', 16, 'end')}
    <text x="${px(t.ey * 0.4) + 6}" y="${py(t.Ry * 0.4)}" class="svd" font-size="10.5">elastic</text>
    <text x="${px((t.eL + t.Ag) / 2)}" y="${py(t.eng((t.eL + t.Ag) / 2)) + 18}" class="svd" font-size="10.5" text-anchor="middle">work hardening</text>
  </svg>`;
}
function renderLearn() {
  $('#learn').innerHTML = `
  <div class="lc"><h3>Why a dog bone?</h3>
    <p>A tensile specimen has wide ends for the grips and a narrower parallel middle. The same force spread over less area means the middle sees the highest stress, so it yields and breaks there, away from the jaws, where an extensometer measures the stretch over the gauge length L₀. The generous radii avoid sharp corners that would concentrate stress.</p>
    ${specimenSVG()}
    <p>This lab uses the ASTM E8 sheet specimen for every material so they’re directly comparable. Metals are tested to ISO 6892-1 or ASTM E8, plastics to ISO 527 or ASTM D638, with similar shapes.</p></div>
  <div class="lc"><h3>Stress and strain</h3>
    <p><span class="eq">σ = F / A₀</span> &nbsp; <span class="eq">ε = ΔL / L₀</span></p>
    <p>Engineering stress divides the force by the original cross-section, engineering strain divides the stretch by the original gauge length. That makes the curve independent of the specimen size. True stress uses the actual, shrinking cross-section instead; switch on “True σ” to see it pull away from the engineering curve.</p>
    ${curveSVG()}</div>
  <div class="lc"><h3>Elastic: atoms as springs</h3>
    <p>At first the atoms are just pulled slightly apart, and everything springs back when you let go. The slope is Young’s modulus E. It depends on the bonds, not on processing: soft annealed steel and hardened tool steel both have E ≈ 210 GPa. Use “Zoom elastic” to see the straight start of the curve.</p></div>
  <div class="lc"><h3>Yield: slip begins</h3>
    <p>In metals, permanent stretching starts when dislocations (line defects in the crystal) begin to glide. Most metals start bending away from the straight line gradually, so the yield strength is defined by the <b>0.2 % offset</b>: a line parallel to the elastic slope, shifted by 0.2 % strain.</p>
    <p>Mild steel is different: carbon atoms pin its dislocations, so the stress overshoots to an <b>upper yield point</b>, drops, and a <b>Lüders band</b> of yielded steel sweeps along the specimen at a constant, jagged force. Try S235 in Strain view.</p></div>
  <div class="lc"><h3>Work hardening, UTS and necking</h3>
    <p>As dislocations multiply and tangle, the metal gets harder to deform (work hardening), while the cross-section shrinks. As long as hardening wins, the force rises. The peak of the curve is the <b>tensile strength Rm</b> (UTS). Past it, one spot thins faster than it hardens and a <b>neck</b> forms (Considère’s criterion). The force falls, although the true stress inside the neck keeps rising.</p></div>
  <div class="lc"><h3>How things break</h3>
    <ul><li><b>Ductile:</b> voids open inside the neck, grow and link up; the last ligament shears off at an angle (cup-and-cone on round bars).</li>
    <li><b>Brittle:</b> a crack starts at the worst flaw and runs across almost instantly (glass, ceramics, cast iron). Strength depends on that flaw, so it scatters: test glass a few times.</li>
    <li><b>Shear:</b> titanium and metallic glass often slide apart on one 45° plane.</li>
    <li><b>Fibres:</b> individual fibres break at different places and pull out, like a broom.</li></ul></div>
  <div class="lc"><h3>Plastics and rubber</h3>
    <p>Semi-crystalline plastics like HDPE and PP yield, form a neck, and then the neck <b>travels</b> along the specimen at almost constant force while the chains straighten out (cold drawing). The drawn part turns white. Glassy plastics like PS and PMMA crack before that can happen.</p>
    <p>Rubber is different again: its tangled chains are uncoiled rather than stretched, so it can extend 5–8 times and spring back. Natural rubber stiffens near the end because the stretched chains crystallise.</p></div>
  <div class="lc"><h3>Strong ≠ stiff ≠ tough</h3>
    <ul><li><b>Strong</b>: high stress before breaking (Rm).</li>
    <li><b>Stiff</b>: hard to stretch elastically (E). Glass is stiffer than nylon but much weaker in practice.</li>
    <li><b>Tough</b>: absorbs a lot of energy before breaking, the area under the curve. Spider silk is both strong and stretchy, so it is very tough.</li>
    <li><b>Ductile</b>: stretches a lot before breaking (A).</li></ul>
    <p>Per weight, the order changes: a Dyneema rope could hang hundreds of kilometres before snapping under its own weight, steel only a few kilometres.</p></div>
  <div class="lc"><h3>Why thin fibres are so strong</h3>
    <p>Real materials break at their weakest flaw. A thin, freshly drawn fibre has very little volume and surface for flaws to hide in, so glass fibre is about 70 times stronger than window glass. Graphene and carbon nanotubes, tested as flawless nanoscale samples, come close to the strength of the atomic bonds themselves.</p></div>
  <p class="note">Numbers are typical room-temperature values for one common grade or condition of each material, rounded; real products vary with grade, heat treatment, size, temperature and test speed. The deformation is a simplified model meant to show the behaviour, not a finite-element simulation.</p>`;
}

// ---------------- views ----------------
function show(v) {
  S.view = v;
  for (const x of ['lab', 'rank', 'learn', 'set']) $('#v-' + x).hidden = x !== v;
  $$('nav.tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (v === 'rank') renderRank();
  if (v === 'learn') renderLearn();
  if (v === 'set') renderSettings();
  if (v === 'lab') { resize(); dirty = true; }
}
$$('nav.tabs button').forEach(b => b.addEventListener('click', () => show(b.dataset.v)));

// ---------------- sound ----------------
let AC = null, motorNodes = null;
function audio() {
  if (S.muted) return null;
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
  } catch { AC = null; }
  return AC;
}
function motor(on) {
  if (!AC || S.muted) on = false;
  if (on && !motorNodes) {
    const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
    o.type = 'sawtooth'; o.frequency.value = 48 + 14 * S.speed; f.type = 'lowpass'; f.frequency.value = 260; g.gain.value = 0;
    o.connect(f).connect(g).connect(AC.destination); o.start();
    g.gain.setTargetAtTime(0.035, AC.currentTime, 0.08);
    motorNodes = { o, g };
  } else if (!on && motorNodes) {
    const { o, g } = motorNodes; motorNodes = null;
    g.gain.setTargetAtTime(0, AC.currentTime, 0.05); setTimeout(() => { try { o.stop(); } catch {} }, 300);
  } else if (on && motorNodes) motorNodes.o.frequency.value = 48 + 14 * S.speed;
}
function crack(frac, loud) {
  const ac = audio(); if (!ac) return;
  const now = ac.currentTime;
  const dur = 0.12 + 0.5 * loud;
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, frac === 'ductile' || frac === 'chisel' ? 3 : 5);
  const src = ac.createBufferSource(); src.buffer = buf;
  const f = ac.createBiquadFilter(), g = ac.createGain();
  if (frac === 'shatter') { f.type = 'highpass'; f.frequency.value = 1800; }
  else if (frac === 'snap') { f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 1.5; }
  else if (frac === 'splinter') { f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.7; }
  else { f.type = 'lowpass'; f.frequency.value = 900 + 1500 * loud; }
  g.gain.value = 0.25 + 0.55 * loud;
  src.connect(f).connect(g).connect(ac.destination); src.start(now);
  // a low thump for big releases
  const o = ac.createOscillator(), og = ac.createGain();
  o.frequency.setValueAtTime(120 + 60 * loud, now); o.frequency.exponentialRampToValueAtTime(40, now + 0.25);
  og.gain.setValueAtTime(0.25 * loud, now); og.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  o.connect(og).connect(ac.destination); o.start(now); o.stop(now + 0.32);
  if (frac === 'shatter') for (let k = 0; k < 7; k++) {   // glassy tinkles
    const p = ac.createOscillator(), pg = ac.createGain(), tt = now + 0.05 + Math.random() * 0.5;
    p.type = 'sine'; p.frequency.value = 2500 + Math.random() * 3500;
    pg.gain.setValueAtTime(0.0001, tt); pg.gain.exponentialRampToValueAtTime(0.06, tt + 0.005); pg.gain.exponentialRampToValueAtTime(0.0001, tt + 0.18);
    p.connect(pg).connect(ac.destination); p.start(tt); p.stop(tt + 0.2);
  }
}
const ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
function syncMute() { $('#muteBtn').innerHTML = S.muted ? ICON_OFF : ICON_ON; $('#muteBtn').setAttribute('aria-label', S.muted ? 'Sound off' : 'Sound on'); }
function setMuted(v) { S.muted = v; store.set('muted', v); syncMute(); if (!v) audio(); else motor(false); if (S.view === 'set') renderSettings(); }
$('#muteBtn').addEventListener('click', () => setMuted(!S.muted));

// keep the screen on while a test runs
let wl = null;
async function wake(on) {
  try {
    if (on && !wl && navigator.wakeLock) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
    if (!on && wl) { await wl.release(); wl = null; }
  } catch { wl = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (S.running) { S.running = false; updateGo(); } motor(false); wake(false); }
});

// ---------------- share ----------------
async function buildRecap() {
  try { await Promise.all([document.fonts.load(`800 40px ${FONT_HEAD}`), document.fonts.load(`700 20px ${FONT_MONO}`)]); } catch {}
  const t = S.t, m = t.mat;
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = '#0f1216'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#f0a020'; x.fillRect(0, 0, W, 10);
  x.font = `800 64px ${FONT_HEAD}`; x.fillStyle = '#eef1f5'; x.fillText('DOG BONE', 60, 104);
  const w1 = x.measureText('DOG BONE ').width; x.fillStyle = '#f0a020'; x.fillText('LAB', 60 + w1, 104);
  x.font = `600 30px ${FONT_HEAD}`; x.fillStyle = '#9ba6b3'; x.fillText('TENSILE TEST RESULT', 60, 146);
  x.font = `800 72px ${FONT_HEAD}`; x.fillStyle = '#eef1f5'; x.fillText(m.name.toUpperCase(), 60, 240, W - 120);
  x.font = `500 30px system-ui, sans-serif`; x.fillStyle = '#9ba6b3'; x.fillText(m.grade, 60, 284, W - 120);
  // broken specimen
  const mc = document.createElement('canvas'); mc.width = 960; mc.height = 330;
  drawMachine(mc, mc.getContext('2d'), t, S.P, { e: t.A, broken: true, rb: 1, shake: 0, parts: [] }, { mode: 'look', dpr: 2, noScale: true, pal: PAL.dark });
  roundImg(x, mc, 60, 320, 960, 330, 22);
  // curve
  const cc = document.createElement('canvas'); cc.width = 960; cc.height = 440;
  drawCurve(cc, cc.getContext('2d'), t, { e: t.A, broken: true }, { dpr: 2, cmpList: [], pal: PAL.dark });
  roundImg(x, cc, 60, 670, 960, 440, 22);
  // numbers
  const cells = [['STRENGTH', fmtStress(t.Rm)], ['STRETCH', fmtPct(t.A)], ['TOUGHNESS', fmtNum(t.tough) + ' MJ/m³'], ['RANK', `#${rankOf(m.id, 'strength')} of ${N}`]];
  cells.forEach(([k, v], i) => {
    const cx = 60 + i * 245;
    x.fillStyle = '#171b21'; x.beginPath(); x.roundRect ? x.roundRect(cx, 1134, 225, 112, 16) : x.rect(cx, 1134, 225, 112); x.fill();
    x.font = `700 24px ${FONT_HEAD}`; x.fillStyle = '#9ba6b3'; x.fillText(k, cx + 18, 1172);
    x.font = `700 32px ${FONT_MONO}`; x.fillStyle = i === 3 ? '#f0a020' : '#eef1f5'; x.fillText(v, cx + 18, 1222, 195);
  });
  x.font = `500 28px ${FONT_MONO}`; x.fillStyle = '#9ba6b3'; x.fillText(APP_URL.replace(/^https?:\/\//, ''), 60, 1300, W - 120);
  return new Promise(r => c.toBlob(b => r(b), 'image/png'));
}
function roundImg(x, img, X, Y, w, h, r) {
  x.save(); x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); x.clip(); x.drawImage(img, X, Y, w, h); x.restore();
  x.strokeStyle = '#2b323c'; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); x.stroke();
}
async function shareFile(blob, name, text, title) {
  const file = blob && new File([blob], name, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title, text, url: APP_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(APP_URL); }
}
async function shareResult() {
  const t = S.t, m = t.mat;
  const blob = S.recap ? await S.recap.catch(() => null) : null;
  shareFile(blob, 'dog-bone-lab-result.png', `I pulled ${m.name} apart in Dog Bone Lab: ${fmtStress(t.Rm)}, stretched ${fmtPct(t.A)} before it broke (#${rankOf(m.id, 'strength')} of ${N} strongest). Try it: ${APP_URL}`, 'Dog Bone Lab');
}
$('#shareApp').addEventListener('click', () => {
  if (S.broken && S.view === 'lab') return shareResult();
  const top = ranked('strength')[0];
  shareFile(null, '', `Dog Bone Lab: pull a tensile specimen of ${N} materials, from foam to ${top.name.toLowerCase()}, and watch them neck and break. ${APP_URL}`, 'Dog Bone Lab');
});


// ---------------- theme + settings ----------------
const mqLight = matchMedia('(prefers-color-scheme: light)');
function curTheme() { return S.theme === 'system' ? (mqLight.matches ? 'light' : 'dark') : S.theme; }
function applyTheme() {
  const th = curTheme();
  document.documentElement.dataset.theme = th;
  document.querySelector('meta[name=theme-color]').content = th === 'light' ? '#f7f8f9' : '#0b0d10';
  dirty = true;
}
mqLight.addEventListener?.('change', () => { if (S.theme === 'system') applyTheme(); });
function setTheme(v) { S.theme = v; store.set('theme', v); applyTheme(); renderSettings(); }

function renderSettings() {
  const seg = (id, items, cur, key) => `<div class="seg" id="${id}">${items.map(([v, n]) => `<button data-${key}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${n}</button>`).join('')}</div>`;
  const sw = (id, on) => `<button class="sw2${on ? ' on' : ''}" id="${id}" role="switch" aria-checked="${on}"></button>`;
  $('#settings').innerHTML = `
    <h2 class="ptitle">Settings</h2>
    <div class="sgrp"><span class="lbl">Appearance</span>
      <div class="srow"><div class="t"><b>Theme</b><small>System follows your phone’s light or dark mode.</small></div>
        ${seg('setTheme', [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']], S.theme, 'th')}</div>
      <div class="srow"><div class="t"><b>Specimen view</b><small>How the dog bone is drawn in the machine.</small></div>
        ${seg('setMode', [['look', 'Look'], ['stress', 'Stress'], ['strain', 'Strain']], S.mode, 'm')}</div>
    </div>
    <div class="sgrp"><span class="lbl">Units</span>
      <div class="srow"><div class="t"><b>Force</b><small>kg means kilogram-force (the weight the bar could hold). You can also tap the force readout.</small></div>
        ${seg('setUF', [['kN', 'kN'], ['kg', 'kg']], S.uF, 'u')}</div>
      <div class="srow"><div class="t"><b>Stress</b><small>1 MPa = 1 N/mm². Tap the stress readout to switch.</small></div>
        ${seg('setUS', [['MPa', 'MPa'], ['N', 'N/mm²']], S.uS, 'u')}</div>
    </div>
    <div class="sgrp"><span class="lbl">Test</span>
      <div class="srow"><div class="t"><b>Test speed</b><small>How fast the crosshead pulls.</small></div>
        ${seg('setSpeed', [[0.5, '½×'], [1, '1×'], [2, '2×'], [4, '4×']], S.speed, 's')}</div>
      <div class="srow"><div class="t"><b>Sound</b><small>Machine hum and the bang at fracture.</small></div>${sw('setSound', !S.muted)}</div>
      <div class="srow"><div class="t"><b>Vibration</b><small>A short buzz when the specimen breaks.</small></div>${sw('setVib', S.vib)}</div>
    </div>
    <div class="sgrp"><span class="lbl">Data</span>
      <div class="srow"><div class="t"><b>Tested materials</b><small>${S.tested.size} of ${N} pulled so far (✓ marks in the lists).</small></div><button class="pill sm" id="setClrTested"${S.tested.size ? '' : ' disabled'}>Clear</button></div>
      <div class="srow"><div class="t"><b>Curves to compare</b><small>${S.cmp.length} kept from this session.</small></div><button class="pill sm" id="setClrCmp"${S.cmp.length ? '' : ' disabled'}>Clear</button></div>
    </div>
    <div class="sgrp"><span class="lbl">About</span>
      <div class="srow"><div class="t"><small>Specimen: ASTM E8 sheet type, ${GEO.W} × ${GEO.T} mm, gauge length ${GEO.L0} mm. Material values are typical room-temperature figures for one common grade each; real products vary with grade, processing, size and test speed. The deformation is a simplified model, not a finite-element simulation.</small></div></div>
    </div>`;
  $$('#setTheme button').forEach(b => b.onclick = () => setTheme(b.dataset.th));
  $$('#setUF button').forEach(b => b.onclick = () => setUnits(b.dataset.u));
  $$('#setUS button').forEach(b => b.onclick = () => setUnits(null, b.dataset.u));
  $$('#setMode button').forEach(b => b.onclick = () => { setMode(b.dataset.m); renderSettings(); });
  $$('#setSpeed button').forEach(b => b.onclick = () => { setSpeed(+b.dataset.s); renderSettings(); });
  $('#setSound').onclick = () => setMuted(!S.muted);
  $('#setVib').onclick = () => { S.vib = !S.vib; store.set('vib', S.vib); if (S.vib) navigator.vibrate?.(15); renderSettings(); };
  $('#setClrTested').onclick = () => { S.tested.clear(); store.set('tested', []); renderSettings(); renderInfo(); toast('Tested marks cleared'); };
  $('#setClrCmp').onclick = () => { S.cmp = []; syncTog(); dirty = true; renderSettings(); toast('Comparison cleared'); };
}

// ---------------- start ----------------
applyTheme(); syncSpeeds(); syncMode(); syncTog(); syncMute();
resize();
newTest();
requestAnimationFrame(frame);
document.fonts?.ready.then(() => { dirty = true; });
window.__dbl = { S, selectMat, ORDER, ST, ranked, show,
  setTime(x) { S.time = x; if (strainAt(S.t, S.time) >= S.t.A - 1e-12) { S.time = S.t.timeline.dur; fracture(); } updateGo(); dirty = true; } };   // for testing
window.appStarted = true;   // tells the boot watchdog in index.html that the code loaded
