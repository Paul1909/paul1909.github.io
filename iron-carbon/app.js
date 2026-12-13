// Iron–Carbon Explorer: pages, info panel, cooling simulator, TTT, treatments, quiz, sharing.
'use strict';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
// All apps in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'iron-carbon';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const APP_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = f => (f * 100 >= 10 ? Math.round(f * 100) : (f * 100).toFixed(1)) + ' %';
const fC = c => (c < 0.1 ? c.toFixed(3) : c.toFixed(2)) + ' % C';
function lighten(h, k = 0.35) { const n = parseInt(h.slice(1), 16), m = v => Math.round(v + (255 - v) * k); return `rgb(${m(n >> 16)},${m(n >> 8 & 255)},${m(n & 255)})`; }
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

// ---------- micrograph helper (renders lazily, one per frame) ----------
const microQ = [];
function micro(spec, cls = 'mic') {
  const cv = document.createElement('canvas'); cv.className = cls;
  microQ.push([cv, spec]); if (microQ.length === 1) requestAnimationFrame(drainMicro);
  return cv;
}
function drainMicro() {
  const t0 = performance.now();
  while (microQ.length && performance.now() - t0 < 24) { const [cv, spec] = microQ.shift(); if (cv.isConnected || true) renderMicro(cv, spec); }
  if (microQ.length) requestAnimationFrame(drainMicro);
}
function bars(list, title) {
  return `<div class="bars">${title ? `<h4>${title}</h4>` : ''}${list.map(b => `<div class="bar"><div class="lab"><span>${esc(b.n)}</span><span>${b.x != null ? fC(b.x) + ' · ' : ''}${pct(b.f)}</span></div><div class="tr"><i style="width:${(b.f * 100).toFixed(1)}%;background:${b.col}"></i></div></div>`).join('')}</div>`;
}

// ---------- tabs ----------
let view = 'dia';
const built = {};
function show(v) {
  view = v; store.set('view', v);
  for (const b of document.querySelectorAll('#tabs button')) b.classList.toggle('on', b.dataset.v === v);
  for (const s of document.querySelectorAll('.view')) s.hidden = s.id !== 'v-' + v;
  const sub = { dia: 'Tap the diagram · pinch to zoom', steel: 'Steels, cast irons, constituents', ttt: 'TTT curves of eutectoid steel', heat: 'Heat treatments of steel', quiz: 'Test yourself' }[v];
  $('#sub').textContent = sub;
  if (!built[v]) { built[v] = true; ({ steel: buildSteel, ttt: buildTTT, heat: buildHeat, quiz: buildQuiz }[v] || (() => {}))(); }
  if (v === 'dia') dia.draw();
}
document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => show(b.dataset.v)));

// =====================================================================
// DIAGRAM
// =====================================================================
const opts = store.get('opts', { labels: 'phase', atomic: true, stable: false });
const dia = new DiagramView($('#dia'), { ...opts, onPick: pick });
function chips() {
  const presets = [['all', 'Whole'], ['steel', 'Steels'], ['eutectoid', 'Eutectoid'], ['peri', 'Peritectic'], ['ferrite', 'Ferrite corner'], ['cast', 'Cast irons']];
  const tg = [['labels', dia.o.labels === 'struct' ? 'Labels: structures' : 'Labels: phases'], ['stable', 'Graphite lines'], ['atomic', 'at % axis']];
  $('#chips').innerHTML = '<button class="pill sm z" data-z="in" aria-label="Zoom in">+</button><button class="pill sm z" data-z="out" aria-label="Zoom out">−</button>' + presets.map(([k, t]) => `<button class="pill sm" data-p="${k}">${t}</button>`).join('') +
    '<span style="width:6px;flex:none"></span>' + tg.map(([k, t]) => `<button class="pill sm ${k === 'labels' || dia.o[k] ? 'on' : ''}" data-t="${k}">${t}</button>`).join('') +
    (dia.o.band ? `<button class="pill sm on" data-t="band">✕ ${dia.o.band} band</button>` : '');
}
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.z) return dia.zoomBy(b.dataset.z === 'in' ? 1.6 : 1 / 1.6);
  if (b.dataset.p) dia.setView(PRESETS[b.dataset.p]);
  const t = b.dataset.t;
  if (t === 'labels') dia.o.labels = dia.o.labels === 'struct' ? 'phase' : 'struct';
  else if (t === 'band') dia.o.band = null;
  else if (t) dia.o[t] = !dia.o[t];
  if (t) { store.set('opts', { labels: dia.o.labels, atomic: dia.o.atomic, stable: dia.o.stable }); chips(); dia.draw(); }
});
chips();

function infoIntro() {
  $('#info').innerHTML = `
    <div class="ihead"><h2>The iron–carbon diagram<small>Fe–Fe₃C, the map of every steel and cast iron</small></h2></div>
    <p class="txt">Carbon content across, temperature up. Each coloured field is where a set of phases is stable; striped fields hold two phases at once.</p>
    <div class="legend">
      ${['L', 'd', 'g', 'a', 'c'].map(k => `<div><span class="sw" style="background:${PHASE[k].col}"></span>${PHASE[k].sym} · ${PHASE[k].name}</div>`).join('')}
      <div><span class="sw" style="background:repeating-linear-gradient(45deg,${COL.a} 0 4px,${COL.c} 4px 8px)"></span>Two phases</div>
    </div>
    <p class="hint">• <b>Tap anywhere</b> to see the phases, their amounts (lever rule) and the microstructure.<br>
    • Tap a <b>letter</b> or a <b>line</b> to learn what it means.<br>
    • <b>Pinch</b> or use + / − to zoom, drag to move, double-tap to zoom in. Try “Ferrite corner”: at full scale ferrite is a hair-thin sliver.<br>
    • Pick a carbon content and press <b>▶ Cool</b> to watch an alloy freeze and transform.<br>
    • The coloured strip by the temperature axis is the glow colour of hot steel.</p>`;
}

function pick(h) {
  if (coolS.run) coolPause();
  if (!h) return;
  if (h.kind === 'point') dia.sel = h;
  else if (h.kind === 'line') dia.sel = h;
  else dia.sel = h;
  dia.draw(); showSel(dia.sel);
}
function showSel(s) {
  const I = $('#info');
  if (s.kind === 'point') {
    const P = POINTS[s.id], [c, T] = PT[s.id];
    I.innerHTML = `<div class="ihead"><div class="badge">${s.id}</div><h2>${esc(P.name)}<small>Point ${s.id} · ${fC(c)} · ${T} °C</small></h2></div>
      <p class="txt">${esc(P.t)}</p>
      <div class="row"><button class="pill sm" id="zoomHere">Zoom here</button>${c > 0.01 && c < 6.69 ? `<button class="pill sm acc" id="coolHere">▶ Cool ${fC(c)}</button>` : ''}</div>`;
    $('#zoomHere').onclick = () => { const sx = Math.max(0.02, (dia.v.x1 - dia.v.x0) / 4), sy = Math.max(15, (dia.v.y1 - dia.v.y0) / 4); dia.setView({ x0: c - sx, x1: c + sx, y0: T - sy, y1: T + sy }); };
    const ch = $('#coolHere'); if (ch) ch.onclick = () => coolStart(c);
    return;
  }
  if (s.kind === 'line') {
    const L = LINES.find(l => l.id === s.id);
    const Tl = yAt(L.pts, s.c);
    I.innerHTML = `<div class="ihead"><div class="badge" style="font-size:14px">${L.id === 'FE3C' ? 'Fe₃C' : L.id}</div><h2>${esc(L.name)}<small>${Tl != null && L.pts[0][1] !== L.pts[L.pts.length - 1][1] ? `At ${fC(s.c)} this line sits at ${Math.round(Tl)} °C` : 'Line of the diagram'}</small></h2></div>
      <p class="txt">${esc(L.t)}</p>`;
    return;
  }
  // a position
  const { c, T } = s, id = s.region, R = REGIONS[id], ph = phasesAt(c, T, id), cons = constituentsAt(c, T), cls = alloyClass(c), g = glowAt(T);
  const phBars = ph.list.map(p => ({ n: `${PHASE[p.p].sym} · ${PHASE[p.p].name}`, f: p.f, x: p.p === 'L' || p.p === 'c' || ph.tie ? p.x : null, col: PHASE[p.p].col }));
  const sameAsPh = cons.length === ph.list.length && cons.every((k, i) => Math.abs(k.f - ph.list[i].f) < 1e-6);
  let lever = '';
  if (ph.tie) {
    const [l, r] = ph.tie, A = PHASE[ph.list[0].p].sym, B = PHASE[ph.list[1].p].sym;
    lever = `<div class="lever">Lever rule at ${Math.round(T)} °C: tie line from <b>${l.toFixed(3)}</b> to <b>${r.toFixed(3)}</b> % C<br>
      ${B} = (${c.toFixed(2)} − ${l.toFixed(2)}) / (${r.toFixed(2)} − ${l.toFixed(2)}) = <b>${pct(ph.list[1].f)}</b> · ${A} = <b>${pct(ph.list[0].f)}</b></div>`;
  }
  I.innerHTML = `<div class="ihead"><h2>${esc(R.name)}<small>${R.sym}</small></h2></div>
    <div class="tags"><span class="tag">${fC(c)}</span><span class="tag">${Math.round(T)} °C</span><span class="tag">${atomicPct(c).toFixed(2)} at %</span>
      <span class="tag fam ${cls.fam === 'Cast iron' ? 'ci' : ''}">${esc(cls.name)}</span></div>
    <div class="two"><div><div id="micHost"></div><div class="miccap">${esc(cons.map(k => k.n).join(' + '))}${cons[0]?.note ? ' (' + cons[0].note + ')' : ''}</div></div>
      <div>${bars(phBars, ph.list.length > 1 ? 'Phases (lever rule)' : 'Phase')}${sameAsPh ? '' : bars(cons.map(k => ({ n: k.n, f: k.f, col: k.col })), 'Constituents (what you see)')}</div></div>
    ${lever}
    <p class="txt">${esc(R.text)}</p>
    ${g.col ? `<div class="glowchip"><i style="background:${g.col};color:${g.col}"></i>At ${Math.round(T)} °C steel glows ${g.name}.</div>` : ''}
    <div class="row"><button class="pill sm acc" id="coolHere">▶ Cool ${fC(c)} from the melt</button>${cls.id !== 'iron' && cls.fam !== 'Carbide' ? `<button class="pill sm" id="famGo">About ${esc(cls.name.toLowerCase())}s</button>` : ''}</div>`;
  $('#micHost').appendChild(micro(microAt(c, T)));
  $('#coolHere').onclick = () => coolStart(c);
  const fg = $('#famGo'); if (fg) fg.onclick = () => { show('steel'); steelSeg('fam'); setTimeout(() => document.getElementById('fam-' + cls.id)?.scrollIntoView({ behavior: 'smooth' }), 80); };
}

// =====================================================================
// COOLING SIMULATOR
// =====================================================================
const coolS = { c: store.get('coolC', 0.4), T: 1620, run: false, hold: null, log: [], curve: [], t: 0, last: null, done: new Set(), key: '', speed: 1 };
const sl = $('#coolSl');
sl.value = coolS.c; $('#coolC').textContent = (+coolS.c).toFixed(2) + ' %';
sl.addEventListener('input', () => {
  coolS.c = +sl.value; $('#coolC').textContent = coolS.c.toFixed(2) + ' %'; store.set('coolC', coolS.c);
  if (!coolS.run) { coolS.started = false; dia.cool = { c: coolS.c, T: 1620, idle: true }; dia.draw(); }
});
$('#coolGo').onclick = () => {
  if (coolS.run) coolPause();
  else if (coolS.started && coolS.T > 20 && Math.abs(coolS.c - dia.cool?.c) < 1e-9) coolResume();
  else coolStart(coolS.c);
};
const INV = c => {
  const out = [];
  if (c < 0.005) out.push([1536, 'melt'], [1392, 'A4'], [911, 'A3'], [769, 'curie']);
  if (c > 0.10 && c < 0.51) out.push([1493, 'peritectic']);
  if (c > 2.06 && c < 6.69) out.push([1147, 'eutectic']);
  if (c > 0.02 && c < 6.69) out.push([723, 'eutectoid']);
  return out;
};
const HOLD_TXT = {
  melt: 'Pure iron freezes at 1536 °C: one component, two phases, zero freedom, so the temperature stands still.',
  A4: '1392 °C (A4): δ iron (BCC) re-arranges into γ iron (FCC). Another thermal arrest.',
  A3: '911 °C (A3): γ iron (FCC) turns back into body-centred cubic iron.',
  curie: '769 °C (A2, Curie point): iron becomes magnetic. The lattice doesn’t change.',
  peritectic: 'Peritectic at 1493 °C: liquid (0.51 % C) + δ ferrite (0.10 %) → austenite (0.16 %). Temperature holds: 3 phases, v = 0.',
  eutectic: 'Eutectic at 1147 °C: the remaining 4.3 % C liquid freezes all at once into ledeburite (austenite + cementite). Temperature holds.',
  eutectoid: 'Eutectoid at 723 °C (A1): the leftover austenite, now 0.8 % C, splits into pearlite (ferrite + cementite plates). Temperature holds.',
};
const TRANS_TXT = {
  'L>Ld': 'Liquidus AB crossed: the first δ ferrite crystals appear in the melt.',
  'L>Lg': 'Liquidus BC crossed: austenite dendrites start to grow; the liquid gets richer in carbon.',
  'L>Lc': 'Liquidus CD crossed: plates of primary cementite crystallise; the liquid loses carbon.',
  'Ld>d': 'Solidus AH crossed: fully solid δ ferrite.',
  'Ld>dg': 'Below the peritectic: δ ferrite and new austenite.',
  'd>dg': 'NH crossed (A4 start): austenite grains appear inside the δ ferrite.',
  'dg>g': 'NI crossed (A4 end): the whole piece is austenite.',
  'Lg>g': 'Solidus IE crossed: completely solid, all austenite.',
  'g>ag': 'A3 (line GS) crossed: proeutectoid ferrite nucleates on the austenite grain boundaries.',
  'g>gc': 'Acm (line SE) crossed: secondary cementite starts to precipitate along the grain boundaries.',
  'g>a': 'Austenite turns into ferrite.',
  'ag>a': 'Line GP crossed: the last austenite is gone, the alloy is all ferrite.',
  'a>ac': 'Line PQ crossed: ferrite can no longer hold its carbon; tertiary cementite appears at the grain boundaries.',
};
function coolStart(c) {
  if (view !== 'dia') show('dia');
  c = clamp(+(+c).toFixed(3), 0, 6.69);
  Object.assign(coolS, { c, T: 1620, run: true, started: true, hold: null, log: [], curve: [[0, 1620]], t: 0, last: regionAt(c, 1620), done: new Set(), key: '', skipNext: false });
  sl.value = c; $('#coolC').textContent = c.toFixed(2) + ' %'; store.set('coolC', c);
  dia.sel = null; dia.cool = { c, T: 1620 };
  const v = dia.v; if (c < v.x0 || c > v.x1 || v.y1 < 1540 || v.y0 > 700) dia.setView(c <= 2.0 ? { ...PRESETS.steel, y1: 1620 } : HOME);
  buildCoolPanel(); coolLog(1620, `Start: ${alloyClass(c).name.toLowerCase()} with ${fC(c)}, fully liquid.`);
  $('#coolGo').textContent = '❚❚ Pause';
  coolS.prev = performance.now(); requestAnimationFrame(coolTick);
}
function coolPause() { coolS.run = false; $('#coolGo').textContent = coolS.T > 20 ? '▶ Resume' : '▶ Cool'; }
function coolResume() { coolS.run = true; $('#coolGo').textContent = '❚❚ Pause'; if (!$('#coolLive')) buildCoolPanel(true); coolS.prev = performance.now(); requestAnimationFrame(coolTick); }
function coolLog(T, t, inv) {
  coolS.log.push({ T, t, inv });
  const ul = $('#coolLogList'); if (!ul) return;
  const li = document.createElement('li'); if (inv) li.className = 'inv';
  li.innerHTML = `<b>${Math.round(T)} °C</b><span>${esc(t)}</span>`; ul.appendChild(li);
}
function buildCoolPanel(keepLog) {
  $('#info').innerHTML = `<div id="coolLive"></div>
    <div class="sec"><h4 style="margin-top:12px">Cooling curve <span style="text-transform:none;letter-spacing:0;font-weight:500">· flat steps = thermal arrests</span></h4><canvas class="curve" id="curveCv"></canvas></div>
    <div class="sec"><h4 style="margin-top:14px">What happened</h4><ul class="log" id="coolLogList"></ul></div>
    <div class="row"><button class="pill sm" id="spd">Speed ${coolS.speed}×</button><button class="pill sm" id="restart">↺ Restart</button></div>`;
  for (const e of coolS.log) { const li = document.createElement('li'); if (e.inv) li.className = 'inv'; li.innerHTML = `<b>${Math.round(e.T)} °C</b><span>${esc(e.t)}</span>`; $('#coolLogList').appendChild(li); }
  $('#spd').onclick = () => { coolS.speed = coolS.speed === 1 ? 3 : coolS.speed === 3 ? 0.4 : 1; $('#spd').textContent = `Speed ${coolS.speed}×`; };
  $('#restart').onclick = () => coolStart(coolS.c);
  coolS.key = ''; coolLive(true);
}
function coolTick(now) {
  if (!coolS.run) return;
  const dt = Math.min(0.05, (now - coolS.prev) / 1000) * coolS.speed; coolS.prev = now;
  const c = coolS.c;
  if (coolS.hold) {
    coolS.hold.p += dt / coolS.hold.dur;
    if (coolS.hold.p >= 1) { coolS.T = coolS.hold.T - 0.05; coolS.hold = null; coolS.last = regionAt(c, coolS.T); coolS.skipNext = false; }
  } else {
    const r = regionAt(c, coolS.T) || coolS.last;
    const f = { L: 1, Ld: 0.33, Lg: 0.33, Lc: 0.33, dg: 0.55, ag: 0.55, gc: 0.6 }[r] || 1;
    const rate = 70 * f * (coolS.T < 650 ? 2.6 : 1);
    let nT = coolS.T - rate * dt;
    const inv = INV(c).find(([Ti, k]) => coolS.T > Ti && nT <= Ti && !coolS.done.has(k));
    if (inv) {
      const [Ti, k] = inv; coolS.done.add(k); nT = Ti;
      const dur = { melt: 2.4, A4: 1.1, A3: 1.4, curie: 0.5, peritectic: 1.4, eutectic: 1 + 2 * clamp((c - 2.06) / 2.24, 0, 1) * (c < 4.3 ? 1 : (6.69 - c) / 2.39), eutectoid: 0.8 + 1.8 * (c < 0.8 ? (c - 0.02) / 0.78 : 1) }[k] || 1;
      coolS.hold = { kind: k, p: 0, dur, T: Ti };
      coolLog(Ti, HOLD_TXT[k], true);
    }
    coolS.T = Math.max(20, nT);
    const r2 = regionAt(c, coolS.T);
    if (r2 && r2 !== coolS.last && !coolS.hold) {
      const key = coolS.last + '>' + r2;
      const prevHold = coolS.log.length && coolS.log[coolS.log.length - 1].inv && Math.abs(coolS.log[coolS.log.length - 1].T - coolS.T) < 3;
      if (!prevHold) coolLog(coolS.T, TRANS_TXT[key] || `Enters: ${REGIONS[r2].name.toLowerCase()}.`);
      coolS.last = r2;
    }
  }
  coolS.t += dt;
  coolS.curve.push([coolS.t, coolS.hold ? coolS.hold.T : coolS.T]);
  dia.cool = { c, T: coolS.hold ? coolS.hold.T : coolS.T }; dia.draw();
  if (!coolS._lt || now - coolS._lt > 90) { coolS._lt = now; coolLive(); }
  if (coolS.T <= 20 && !coolS.hold) {
    coolS.run = false; coolLive(true);
    const cons = constituentsAt(c, 25);
    coolLog(20, 'Room temperature. Final structure: ' + cons.map(k => `${k.n} ${pct(k.f)}`).join(', ') + '.');
    $('#coolGo').textContent = '▶ Cool';
    return;
  }
  requestAnimationFrame(coolTick);
}
function coolLive(force) {
  const host = $('#coolLive'); if (!host) return;
  const c = coolS.c, h = coolS.hold, T = h ? h.T : coolS.T, g = glowAt(T);
  const Tr = h ? (h.p < 0.5 ? T + 0.6 : T - 0.6) : T;
  const id = regionAt(c, Tr) || coolS.last, R = REGIONS[id];
  const spec = ['peritectic', 'eutectic', 'eutectoid'].includes(h?.kind) ? microAt(c, T, h) : microAt(c, Tr);
  let ph = '';
  if (h && ['peritectic', 'eutectic', 'eutectoid'].includes(h.kind)) {
    const reac = { peritectic: 'L + δ → γ', eutectic: 'L → γ + Fe₃C (ledeburite)', eutectoid: 'γ → α + Fe₃C (pearlite)' }[h.kind];
    ph = `<div class="bars"><h4>Invariant reaction · v = 0</h4><div class="lever" style="white-space:normal"><b>${reac}</b><br>${Math.round(h.p * 100)} % done · temperature held at ${h.T} °C</div></div>`;
  } else {
    const P = phasesAt(c, Tr, id), cons = constituentsAt(c, Tr);
    ph = bars(P.list.map(p => ({ n: `${PHASE[p.p].sym} · ${PHASE[p.p].name}`, f: p.f, x: P.tie ? p.x : null, col: PHASE[p.p].col })), 'Phases');
    if (cons.length && !(cons.length === P.list.length && cons.every((k, i) => Math.abs(k.f - P.list[i].f) < 1e-6))) ph += bars(cons, 'Constituents');
  }
  const r2 = v => Math.round(v * 25) / 25;
  const key = JSON.stringify(spec, (k, v) => typeof v === 'number' ? (k === 'T' ? Math.round(v / 60) : r2(v)) : v);
  const head = `<div class="ihead"><div><div class="bigT" style="color:${g.col ? lighten(g.col) : '#cfd8e3'}">${Math.round(T)} °C</div></div><h2 style="text-align:right">${esc(R?.name || '')}<small>${esc(alloyClass(c).name)} · ${fC(c)}</small></h2></div>`;
  if (!host.firstChild || force) {
    host.innerHTML = `<div id="clHead">${head}</div><div class="two"><div><div id="clMic"></div><div class="miccap" id="clCap"></div></div><div id="clBars"></div></div>`;
  } else $('#clHead').innerHTML = head;
  $('#clBars').innerHTML = ph;
  $('#clCap').textContent = h ? HOLD_TXT[h.kind].split(':')[0] : (g.col ? `glowing ${g.name}` : '');
  if (key !== coolS.key || force) {
    coolS.key = key;
    let cv = $('#clMic canvas'); if (!cv) { cv = document.createElement('canvas'); cv.className = 'mic'; $('#clMic').appendChild(cv); }
    renderMicro(cv, spec);
  }
  drawCurve();
}
function drawCurve() {
  const cv = $('#curveCv'); if (!cv) return;
  const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const x = cv.getContext('2d'); x.scale(dpr, dpr);
  const tMax = Math.max(8, coolS.t * 1.05), sx = t => 34 + t / tMax * (W - 42), sy = T => 8 + (1650 - T) / 1650 * (H - 22);
  x.font = '10px ui-monospace, monospace'; x.fillStyle = '#6b7887'; x.strokeStyle = 'rgba(255,255,255,.07)';
  for (const T of [500, 1000, 1500]) { x.beginPath(); x.moveTo(34, sy(T)); x.lineTo(W - 6, sy(T)); x.stroke(); x.fillText(T, 4, sy(T) + 3); }
  x.fillText('time →', W - 46, H - 4);
  for (const [Ti] of INV(coolS.c)) { x.strokeStyle = 'rgba(94,240,255,.25)'; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(34, sy(Ti)); x.lineTo(W - 6, sy(Ti)); x.stroke(); x.setLineDash([]); }
  x.lineWidth = 2.2; x.lineJoin = 'round';
  const pts = coolS.curve;
  for (let i = 1; i < pts.length; i++) {
    const g = glowAt(pts[i][1]).col || '#9aa8b8';
    x.strokeStyle = g; x.beginPath(); x.moveTo(sx(pts[i - 1][0]), sy(pts[i - 1][1])); x.lineTo(sx(pts[i][0]), sy(pts[i][1])); x.stroke();
  }
}

// =====================================================================
// STEELS PAGE
// =====================================================================
let steelCur = 'fam';
function steelSeg(k) {
  steelCur = k;
  document.querySelectorAll('#steelSeg button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
  ({ fam: steelFam, con: steelCon, iron: steelIron, alloy: steelAlloy }[k])();
}
function buildSteel() {
  $('#steelPage').innerHTML = `<div class="seg" id="steelSeg">
    <button class="pill" data-k="fam">Steel & cast iron types</button><button class="pill" data-k="con">Constituents</button>
    <button class="pill" data-k="iron">Iron & its lattices</button><button class="pill" data-k="alloy">Alloying elements</button></div><div id="steelBody"></div>`;
  $('#steelSeg').onclick = e => { const b = e.target.closest('button'); if (b) steelSeg(b.dataset.k); };
  steelSeg(steelCur);
}
function famStrip() {
  const seg = [[0.02, '#3a4a5c', ''], [0.78, '#2b4f72', 'HYPO'], [0.04, '#7a4fb0', ''], [1.24, '#365d8a', 'HYPER'], [2.24, '#6a3c26', 'HYPOEUTECTIC'], [0.02, '#a0522d', ''], [2.37, '#7a3f22', 'HYPER']];
  return `<div class="famstrip">${seg.map(([w, c, t]) => `<span style="width:${w / 6.69 * 100}%;background:${c}">${t}</span>`).join('')}</div>
    <div style="position:relative;height:14px;font:500 10.5px var(--mono);color:var(--mute)">${[[0, '0'], [0.8, '0.8'], [2.06, '2.06'], [4.3, '4.3'], [6.69, '6.69']].map(([c, t]) => `<span style="position:absolute;left:${c / 6.69 * 100}%;transform:translateX(${c === 0 ? 0 : c > 6 ? -100 : -50}%)">${t}</span>`).join('')}</div>`;
}
function steelFam() {
  const c0 = store.get('famC', 0.45);
  $('#steelBody').innerHTML = `<div class="card">
    <h3>Slow-cooled structure at room temperature</h3>
    <p class="hint" style="margin:4px 0 10px">Slide the carbon content. Fractions come from the lever rule on the diagram.</p>
    <div class="slider"><b id="fcv"></b><input type="range" id="fcs" min="0" max="6.69" step="0.01" value="${c0}"></div>
    ${famStrip()}
    <div class="two" style="margin-top:14px"><div><div id="fMic"></div><div class="miccap" id="fCap"></div></div><div><div id="fClass"></div><div class="stack" id="fStack"></div><div id="fBars"></div></div></div>
    <div id="fProps"></div>
    <div class="row"><button class="pill sm acc" id="fCool">▶ Cool it on the diagram</button></div></div>
    <div id="famCards"></div>`;
  const cv = document.createElement('canvas'); cv.className = 'mic'; $('#fMic').appendChild(cv);
  let key = '';
  const upd = () => {
    const c = +$('#fcs').value; store.set('famC', c);
    $('#fcv').textContent = c.toFixed(2) + ' %';
    const cons = constituentsAt(c, 25), cl = alloyClass(c);
    $('#fClass').innerHTML = `<span class="tag fam ${cl.fam === 'Cast iron' ? 'ci' : ''}">${esc(cl.name)}</span>`;
    $('#fStack').innerHTML = cons.map(k => `<i style="width:${k.f * 100}%;background:${k.col}"></i>`).join('');
    $('#fBars').innerHTML = bars(cons);
    $('#fCap').textContent = cons.map(k => k.n).join(' + ');
    const spec = microAt(c, 25), k = JSON.stringify(spec, (kk, v) => typeof v === 'number' ? Math.round(v * 40) / 40 : v);
    if (k !== key) { key = k; renderMicro(cv, spec); }
    $('#fProps').innerHTML = c <= 1.4 ? propChart(c) : '';
  };
  $('#fcs').oninput = upd; upd();
  $('#fCool').onclick = () => coolStart(+$('#fcs').value);
  $('#famCards').innerHTML = '';
  for (const F of FAMILIES) {
    const d = document.createElement('div'); d.className = 'card'; d.id = 'fam-' + F.id;
    d.innerHTML = `<div class="ctop"><div class="mh"></div><div><h3>${esc(F.name)}</h3><div class="hint" style="font-size:12.5px"><b style="color:var(--ink);font-family:var(--mono)">${F.range}</b></div>
      <div class="tags" style="margin:8px 0 0"><span class="tag" style="font-family:var(--sans)">At room temp: ${esc(F.room)}</span></div></div></div>
      <p class="txt">${esc(F.t)}</p>
      <h4 style="margin:10px 0 0;font:700 11.5px var(--head);letter-spacing:.12em;color:var(--dim)">ON COOLING</h4>
      <ol class="steps">${F.path.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      <table class="t"><tr><th>Example</th><th>C</th><th>Typical use</th></tr>${F.ex.map(r => `<tr><td>${esc(r[0])}</td><td class="n">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
      <div class="row"><button class="pill sm acc">▶ Cool ${F.c} % C</button><button class="pill sm" data-c="${F.c}">Show on slider</button></div>`;
    d.querySelector('.mh').appendChild(micro(F.micro));
    d.querySelector('.acc').onclick = () => coolStart(F.c);
    d.querySelector('[data-c]').onclick = () => { $('#fcs').value = F.c; upd(); $('#steelPage').parentElement.scrollTo({ top: 0, behavior: 'smooth' }); };
    $('#famCards').appendChild(d);
  }
  const ex = document.createElement('p'); ex.className = 'hint'; ex.style.fontSize = '12px';
  ex.textContent = 'Example grades and uses are common engineering practice, added for orientation.'; $('#famCards').appendChild(ex);
}
function propChart(c) {
  const W = 340, H = 150, l = 34, r = 10, t = 12, b = 22, x = v => l + v / 1.4 * (W - l - r);
  const ser = [[1, 900, '#ff8a3d', 'Tensile strength (MPa)'], [3, 300, '#5ef0ff', 'Hardness (HB)'], [2, 50, '#4be38a', 'Elongation (%)']];
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}"><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="#0b0e12" rx="6"/>`;
  for (const v of [0, 0.4, 0.8, 1.2]) s += `<text x="${x(v)}" y="${H - 6}" text-anchor="middle">${v}</text>`;
  s += `<line x1="${x(0.8)}" x2="${x(0.8)}" y1="${t}" y2="${H - b}" stroke="#fff" stroke-opacity=".15" stroke-dasharray="4 3"/>`;
  for (const [k, max, col] of ser) {
    s += `<path d="M${PROPS.map(p => `${x(p[0]).toFixed(1)},${(H - b - p[k] / max * (H - t - b)).toFixed(1)}`).join('L')}" fill="none" stroke="${col}" stroke-width="2.2"/>`;
    const v = linInterp(PROPS.map(p => [-p[0], p[k]]), -c);
    s += `<circle cx="${x(c)}" cy="${H - b - v / max * (H - t - b)}" r="4" fill="${col}" stroke="#0b0e12" stroke-width="1.5"/>`;
  }
  s += `<line x1="${x(c)}" x2="${x(c)}" y1="${t}" y2="${H - b}" stroke="#fff" stroke-opacity=".5"/></svg>`;
  const vals = ser.map(([k, , col, n]) => `<span class="tag" style="font-family:var(--sans)"><span class="sw" style="background:${col}"></span>${n.split(' (')[0]} ≈ <b>${Math.round(linInterp(PROPS.map(p => [-p[0], p[k]]), -c))}</b> ${n.match(/\((.*)\)/)[1]}</span>`).join('');
  return `<h4 style="margin:14px 0 4px;font:700 11.5px var(--head);letter-spacing:.12em;color:var(--dim)">TYPICAL PROPERTIES, SLOW-COOLED PLAIN CARBON STEEL</h4>${s}<div class="tags">${vals}</div>
    <p class="hint" style="font-size:12px;margin:0">Indicative handbook trends. Strength peaks near the eutectoid; beyond it the brittle cementite network takes over.</p>`;
}
function steelCon() {
  $('#steelBody').innerHTML = '<div class="grid" id="conGrid"></div>';
  for (const K of CONSTITUENTS) {
    const d = document.createElement('div'); d.className = 'card';
    d.innerHTML = `<div class="ctop"><div class="mh"></div><div><h3>${esc(K.name)}</h3>
      <div style="margin-top:8px;font-size:12px;color:var(--dim)">Hardness <span class="meter">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= K.hard ? 'on' : ''}"></i>`).join('')}</span></div></div></div>
      <p class="txt">${esc(K.t)}</p><ul class="dots">${K.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`;
    d.querySelector('.mh').appendChild(micro(K.micro));
    $('#conGrid').appendChild(d);
  }
  const n = document.createElement('p'); n.className = 'hint'; n.style.fontSize = '12px';
  n.textContent = 'Micrographs are drawn by the app to show each structure’s typical look (light = ferrite / cementite, dark = etched pearlite), not photographs.';
  $('#steelBody').appendChild(n);
}
function steelIron() {
  const lp = latticeChart();
  $('#steelBody').innerHTML = `
    <div class="grid">
      <div class="card"><h3>BCC · α, β, δ iron</h3><div style="display:flex;gap:12px;align-items:center">${latticeSVG('bcc', 140)}<ul class="dots" style="margin:0"><li>2 atoms per cell (8 × ⅛ + 1)</li><li>a = 2.86 Å at room temp</li><li>Carbon barely fits: ≤ 0.02 %</li><li>Dashed dot: a strained interstitial site</li></ul></div></div>
      <div class="card"><h3>FCC · γ iron (austenite)</h3><div style="display:flex;gap:12px;align-items:center">${latticeSVG('fcc', 140)}<ul class="dots" style="margin:0"><li>4 atoms per cell (8 × ⅛ + 6 × ½)</li><li>a = 3.64 Å, yet denser than BCC</li><li>The big central hole takes a carbon atom (orange)</li><li>Up to 2.06 % C: 1 cell in 3</li></ul></div></div>
      <div class="card"><h3>BCT · martensite</h3><div style="display:flex;gap:12px;align-items:center">${latticeSVG('bct', 140)}<ul class="dots" style="margin:0"><li>Carbon trapped by a fast quench</li><li>The cell is stretched: tetragonal</li><li>The distortion is what makes it hard</li><li>Tempering lets carbon escape</li></ul></div></div>
    </div>
    <div class="card" style="margin-top:12px"><h3>The four forms of pure iron</h3>
      <table class="t"><tr><th>Form</th><th>Lattice</th><th>Stable</th><th>a</th><th>Notes</th></tr>
      ${ALLOTROPES.map(a => `<tr><td style="font:800 18px var(--head)">Fe ${a.sym}</td><td class="n">${a.lat}</td><td class="n">${a.range}</td><td class="n">${a.a}</td><td>${esc(a.mag)}. ${esc(a.t)}</td></tr>`).join('')}</table></div>
    <div class="card"><h3>Lattice size vs temperature</h3><p class="hint" style="margin:2px 0 6px">Dilatometry sees each change as a jump in cell size and volume.</p>${lp}</div>
    <div class="card"><h3>Critical points</h3><table class="t">${CRIT.map(r => `<tr><td style="font:800 17px var(--head);color:var(--acc)">${r[0]}</td><td class="n">${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
      <p class="txt">The letter A stands for “anomaly”: a kink in the heating or cooling curve. Carbon moves A3 down (GS) and A4 up (NH), widening the austenite field.</p></div>
    <div class="card"><h3>Carbon solubility</h3>
      ${bars([{ n: 'Austenite, 1147 °C', f: 2.06 / 2.06, col: COL.g }, { n: 'Austenite, 723 °C', f: 0.8 / 2.06, col: COL.g }, { n: 'Ferrite, 723 °C', f: 0.02 / 2.06, col: COL.a }, { n: 'Ferrite, room temp', f: 0.008 / 2.06, col: COL.a }]).replace(/(\d+(\.\d)?) %<\/span>/g, (m) => m)}
      <p class="hint" style="font-size:12px">Bars relative to 2.06 % C. Carbon atom r ≈ 0.75 Å, iron r ≈ 1.25 Å: an interstitial solid solution.</p></div>`;
  // fix bar labels to show % C instead of share
  const lbl = ['2.06 % C', '0.8 % C', '0.02 % C', '0.008 % C'];
  document.querySelectorAll('#steelBody .card:last-child .bar .lab span:last-child').forEach((s, i) => s.textContent = lbl[i]);
}
function latticeChart() {
  const W = 340, H = 170, l = 38, r = 10, t = 10, b = 24;
  const x = T => l + T / 1600 * (W - l - r), y = a => t + (3.75 - a) / (3.75 - 2.8) * (H - t - b);
  const seg = [[[20, 2.86], [911, 2.90], '#8db6ff', 'α/β'], [[911, 3.63], [1392, 3.69], '#2fc1ae', 'γ'], [[1392, 2.93], [1536, 2.94], '#b07cff', 'δ']];
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}"><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="#0b0e12" rx="6"/>`;
  for (const T of [0, 400, 800, 1200, 1600]) s += `<text x="${x(T)}" y="${H - 7}" text-anchor="middle">${T}</text>`;
  for (const a of [2.9, 3.3, 3.7]) s += `<text x="${l - 5}" y="${y(a) + 4}" text-anchor="end">${a}</text>`;
  for (const T of [769, 911, 1392]) s += `<line x1="${x(T)}" x2="${x(T)}" y1="${t}" y2="${H - b}" stroke="#fff" stroke-opacity=".12" stroke-dasharray="3 3"/>`;
  for (const [[T1, a1], [T2, a2], col, lab] of seg) s += `<line x1="${x(T1)}" y1="${y(a1)}" x2="${x(T2)}" y2="${y(a2)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/><text class="lb" x="${(x(T1) + x(T2)) / 2}" y="${y((a1 + a2) / 2) - 8}" text-anchor="middle" fill="${col}">${lab}</text>`;
  s += `<text x="${W - r}" y="${t + 12}" text-anchor="end">a (Å) vs °C</text></svg>`;
  return s;
}
function steelAlloy() {
  $('#steelBody').innerHTML = `<div class="card"><h3>Opening or closing the austenite field</h3>
    <p class="txt">Other elements move the critical points. Pick one to see what it does to the γ field (schematic, iron + that element).</p>
    <div class="hint" style="margin:8px 0 4px">Austenite formers (gammagenic): lower A3, raise A4</div>
    <div class="row" style="margin:4px 0">${ELEMENTS.gamma.map(e => `<button class="pill sm elbtn g" data-e="${e}" data-k="g">${e}</button>`).join('')}</div>
    <div class="hint" style="margin:8px 0 4px">Ferrite formers (alphagenic): raise A3, shrink γ into a loop</div>
    <div class="row" style="margin:4px 0">${ELEMENTS.alpha.map(e => `<button class="pill sm elbtn a" data-e="${e}" data-k="a">${e}</button>`).join('')}</div>
    <div id="loop"></div><p class="txt" id="loopTxt"></p></div>
    <div class="card"><h3>Good to know</h3><ul class="dots">
      <li>Enough Ni or Mn keeps austenite down to room temperature: austenitic steels, which can’t be hardened by quenching.</li>
      <li>Enough Cr, Si, Mo… removes γ altogether: ferrite at every temperature, again not hardenable.</li>
      <li>All alloying elements except vanadium shift the eutectoid point to lower carbon.</li>
      <li>With one element from each group they fight each other: Fe–C–Cr needs more chromium to suppress γ than plain Fe–Cr.</li>
      <li>γ-formers dissolve better in γ iron than in α or δ.</li>
      <li>Cr, Mo, Ni push the TTT curves to the right: thick parts harden right through.</li></ul></div>`;
  const draw = (el, k) => {
    const W = 340, H = 200, l = 40, r = 10, t = 10, b = 26, X = v => l + v * (W - l - r), Y = T => t + (1600 - T) / 1100 * (H - t - b);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}"><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="#0b0e12" rx="6"/>`;
    for (const T of [600, 900, 1200, 1500]) s += `<text x="${l - 5}" y="${Y(T) + 4}" text-anchor="end">${T}</text>`;
    s += `<text x="${W - r}" y="${H - 8}" text-anchor="end">% ${el || 'element'} →</text>`;
    const n = 40, pts = [];
    let path;
    if (k === 'a') {
      // closed γ loop
      for (let i = 0; i <= n; i++) { const u = i / n, ang = Math.PI * u; pts.push([0.4 * Math.sin(ang) * 0.95, 1150 + (Math.cos(ang)) * 240]); }
      path = 'M' + pts.map(p => `${X(p[0])},${Y(p[1] + (p[1] < 1150 ? (911 - 910) : 0))}`).join('L') + 'Z';
      const loop = [];
      for (let i = 0; i <= n; i++) { const ang = Math.PI * i / n; loop.push([0.38 * Math.sin(ang), (1392 + 911) / 2 + Math.cos(ang) * (1392 - 911) / 2]); }
      path = 'M' + loop.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('L') + 'Z';
      s += `<rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="${COL.a}" fill-opacity=".22" rx="6"/>`;
      s += `<path d="${path}" fill="${COL.g}" fill-opacity=".5" stroke="${COL.g}" stroke-width="2"/>`;
      s += `<text class="lb" x="${X(0.12)}" y="${Y(1150)}" fill="#e9eef4">γ</text><text class="lb" x="${X(0.65)}" y="${Y(1150)}" fill="#e9eef4">α (δ) everywhere</text>`;
    } else {
      // open γ field
      const A3 = v => 911 - 620 * v, A4 = v => 1392 + 300 * v;
      for (let i = 0; i <= n; i++) pts.push([i / n, A4(i / n)]);
      for (let i = n; i >= 0; i--) pts.push([i / n, Math.max(500, A3(i / n))]);
      s += `<rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="${COL.a}" fill-opacity=".18" rx="6"/>`;
      s += `<path d="M${pts.map(p => `${X(p[0]).toFixed(1)},${Y(Math.min(1600, p[1])).toFixed(1)}`).join('L')}Z" fill="${COL.g}" fill-opacity=".5" stroke="${COL.g}" stroke-width="2"/>`;
      s += `<text class="lb" x="${X(0.45)}" y="${Y(1050)}" fill="#e9eef4">γ (widening)</text><text class="lb" x="${X(0.05)}" y="${Y(640)}" fill="#e9eef4">α</text>`;
    }
    s += `<text x="${l + 4}" y="${Y(911) - 4}" fill="#cfd8e3">911</text><text x="${l + 4}" y="${Y(1392) - 4}" fill="#cfd8e3">1392</text></svg>`;
    return s;
  };
  const set = (el, k) => {
    document.querySelectorAll('.elbtn').forEach(b => b.classList.toggle('sel', b.dataset.e === el));
    $('#loop').innerHTML = draw(el, k);
    $('#loopTxt').textContent = k === 'g'
      ? `${el} is an austenite former: it lowers A3 and raises A4, so the γ field grows. With enough of it the steel stays austenitic at room temperature.`
      : `${el} is a ferrite former: it raises A3 and lowers A4 until the γ field closes into a loop. Beyond the loop the alloy is ferritic at all temperatures and can’t be quench-hardened.`;
  };
  $('#steelBody').onclick = e => { const b = e.target.closest('.elbtn'); if (b) set(b.dataset.e, b.dataset.k); };
  set('Ni', 'g');
}

// =====================================================================
// TTT PAGE
// =====================================================================
const tttS = { tau: store.get('tau', 4.5), shift: 1 };
let CRITS = null;
function buildTTT() {
  $('#tttPage').innerHTML = `
    <div class="card"><h3>TTT curves · eutectoid steel (0.8 % C)</h3>
      <p class="hint" style="margin:4px 0 8px">Time–Temperature–Transformation, also called S or Bain curves. Left curve: austenite starts to transform; right curve: it’s done. Pick a cooling curve and see what you get.</p>
      <div class="ttt" id="tttBox"></div>
      <div class="row" id="coolPre"></div>
      <div class="slider"><span class="hint" style="font-size:12px">fast</span><input type="range" id="tauSl" min="-1" max="5.3" step="0.01"><span class="hint" style="font-size:12px">slow</span></div>
      <div class="hint" id="tauTxt" style="margin-top:4px"></div>
      <div class="row" id="shiftRow"></div></div>
    <div class="card" id="tttRes"></div>
    <div class="card"><h3>Reading the curves</h3><ul class="dots">
      <li>Just under 723 °C austenite is in no hurry: transformation can take a week or more, and gives coarse pearlite.</li>
      <li>Near 550 °C (the nose, P) it starts in a fraction of a second: troostite. Here oversaturation (rising as T falls) and diffusion (falling as T falls) balance best.</li>
      <li>Below the nose diffusion slows down: bainite, ever slower to form (at 230 °C it starts after ~5 min, ends after ~2 h).</li>
      <li>Between Ms = 200 °C and Mf ≈ 60 °C austenite flips to martensite instantly, the amount set by temperature, not time (50 % at ~130 °C).</li>
      <li>Real parts cool continuously, so the real (CCT) curves sit a bit lower and to the right, and real critical rates are lower than isothermal TTT suggests.</li>
      <li>Less carbon moves the nose left (harder to quench, iced water); Cr, Mo, Ni and a higher austenitising temperature move it right.</li></ul></div>
    <div class="card"><h3>Isothermal transformation data</h3><table class="t"><tr><th>°C</th><th>Start</th><th>End</th><th>HB/HV</th><th>Product</th></tr>
      ${TTT.table.map(r => `<tr><td class="n">${r[0]}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</table></div>`;
  $('#coolPre').innerHTML = COOLS.map(c => `<button class="pill sm" data-tau="${c.tau}">${c.name}</button>`).join('') + '<button class="pill sm" data-crit="Vs">Vs critical</button><button class="pill sm" data-crit="Vi">Vi</button>';
  $('#shiftRow').innerHTML = [[0.3, 'Lower carbon (nose ←)'], [1, 'Plain 0.8 % C'], [8, 'Alloyed Cr–Mo–Ni (→)']].map(([k, t]) => `<button class="pill sm ${k === tttS.shift ? 'on' : ''}" data-shift="${k}">${t}</button>`).join('');
  $('#coolPre').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    tttS.tau = b.dataset.tau ? +b.dataset.tau : CRITS[b.dataset.crit] * (b.dataset.crit === 'Vs' ? 0.98 : 1.03);
    $('#tauSl').value = Math.log10(tttS.tau); drawTTT();
  };
  $('#shiftRow').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    tttS.shift = +b.dataset.shift; CRITS = criticalTaus(tttS.shift);
    document.querySelectorAll('#shiftRow button').forEach(x => x.classList.toggle('on', x === b)); drawTTT();
  };
  $('#tauSl').value = Math.log10(tttS.tau);
  $('#tauSl').oninput = () => { tttS.tau = Math.pow(10, +$('#tauSl').value); drawTTT(); };
  CRITS = criticalTaus(tttS.shift);
  drawTTT();
}
const tFmt = s => s < 1 ? s.toFixed(1) + ' s' : s < 90 ? Math.round(s) + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : s < 172800 ? (s / 3600).toFixed(1) + ' h' : (s / 86400).toFixed(1) + ' days';
function drawTTT() {
  store.set('tau', tttS.tau);
  const W = 360, H = 330, l = 40, r = 10, t = 12, b = 30, lt0 = -1, lt1 = 6.3;
  const X = s => l + (Math.log10(Math.max(1e-3, s)) - lt0) / (lt1 - lt0) * (W - l - r), Y = T => t + (800 - T) / 800 * (H - t - b);
  const sh = tttS.shift;
  const curve = arr => arr.filter(p => p[0] < 722.5).map(p => `${X(p[1] * sh).toFixed(1)},${Y(p[0]).toFixed(1)}`).join('L');
  let s = `<svg viewBox="0 0 ${W} ${H}"><defs><clipPath id="tclip"><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}"/></clipPath></defs><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="#0b0e12" rx="6"/><g clip-path="url(#tclip)">`;
  for (let e = 0; e <= 6; e++) s += `<line x1="${X(10 ** e)}" x2="${X(10 ** e)}" y1="${t}" y2="${H - b}" stroke="#fff" stroke-opacity=".06"/><text x="${X(10 ** e)}" y="${H - 14}" text-anchor="middle">${e === 0 ? 1 : '10' + ['', '', '²', '³', '⁴', '⁵', '⁶'][e]}${e === 1 ? '' : ''}</text>`;
  s += `<text x="${W - r}" y="${H - 2}" text-anchor="end">time, s (log)</text>`;
  for (const T of [0, 200, 400, 600, 800]) s += `<text x="${l - 5}" y="${Y(T) + 4}" text-anchor="end">${T}</text>`;
  // zones
  const st = TTT.start.filter(p => p[0] < 722.5), fi = TTT.finish.filter(p => p[0] < 722.5);
  s += `<path d="M${X(0.1)},${Y(722)}L${curve(st)}L${X(0.1)},${Y(200)}Z" fill="${COL.g}" fill-opacity=".14"/>`;
  s += `<path d="M${curve(st)}L${fi.slice().reverse().map(p => `${X(p[1] * sh).toFixed(1)},${Y(p[0]).toFixed(1)}`).join('L')}Z" fill="#ffb347" fill-opacity=".13"/>`;
  s += `<rect x="${l}" y="${Y(TTT.Ms)}" width="${W - l - r}" height="${Y(TTT.Mf) - Y(TTT.Ms)}" fill="#5ef0ff" fill-opacity=".1"/>`;
  s += `<path d="M${curve(st)}" fill="none" stroke="#e9eef4" stroke-width="2"/><path d="M${curve(fi)}" fill="none" stroke="#e9eef4" stroke-width="2" stroke-dasharray="6 4"/>`;
  for (const [T, lab, col] of [[TTT.A1, 'A1 723', '#cfd8e3'], [TTT.Ms, 'Ms', '#5ef0ff'], [TTT.Mf, 'Mf', '#5ef0ff']]) s += `<line x1="${l}" x2="${W - r}" y1="${Y(T)}" y2="${Y(T)}" stroke="${col}" stroke-opacity=".6" stroke-dasharray="8 3 2 3"/><text x="${W - r - 3}" y="${Y(T) - 4}" text-anchor="end" fill="${col}">${lab}</text>`;
  s += `<text class="zl" x="${X(0.13)}" y="${Y(670)}">austenite</text><text class="zl" x="${X(3000 * sh)}" y="${Y(620)}">pearlite</text><text class="zl" x="${X(200 * sh)}" y="${Y(440)}">bainite</text><text class="zl" x="${X(2)}" y="${Y(120)}">martensite</text>`;
  s += `<circle cx="${X(0.7 * sh)}" cy="${Y(550)}" r="3.5" fill="#ff5f6d"/><text x="${X(0.7 * sh) - 6}" y="${Y(550) + 4}" text-anchor="end" fill="#ff8b8b">P</text>`;
  // critical rates
  const cpath = (tau, col, dash, w) => { const pts = []; for (let lt = lt0; lt <= lt1; lt += 0.04) { const tt = 10 ** lt, T = coolT(tau, tt); if (T < 20) break; pts.push(`${X(tt).toFixed(1)},${Y(Math.min(790, T)).toFixed(1)}`); } return `<path d="M${pts.join('L')}" fill="none" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`; };
  if (CRITS) { s += cpath(CRITS.Vs, '#5ef0ff', '4 4', 1.3) + cpath(CRITS.Vi, '#ffb347', '4 4', 1.3);
    s += `<text x="${X(coolTime(CRITS.Vs, 120)) + 4}" y="${Y(120)}" fill="#5ef0ff">Vs</text><text x="${X(coolTime(CRITS.Vi, 300)) + 4}" y="${Y(300)}" fill="#ffb347">Vi</text>`; }
  s += cpath(tttS.tau, '#ff5f9e', '', 3);
  s += '</g></svg>';
  $('#tttBox').innerHTML = s;
  const res = simulateCooling(tttS.tau, sh);
  const t100 = coolTime(tttS.tau, 100), t550 = coolTime(tttS.tau, 550);
  const preset = COOLS.find(c => Math.abs(Math.log(c.tau / tttS.tau)) < 0.02);
  $('#tauTxt').innerHTML = `750 → 550 °C in <b>${tFmt(t550)}</b> · 750 → 100 °C in <b>${tFmt(t100)}</b>${preset ? ` · <span style="color:var(--acc)">${preset.name}</span>` : ''}`;
  document.querySelectorAll('#coolPre button').forEach(b => b.classList.toggle('on', !!b.dataset.tau && preset && +b.dataset.tau === preset.tau));
  const list = Object.entries(res.prods).filter(([, f]) => f >= 0.001).sort((a, b) => b[1] - a[1]).map(([k, f]) => ({ n: PRODUCT_NAME[k], f, col: PRODUCT_COL[k] }));
  const grains = Object.entries(res.prods).filter(([, f]) => f > 0.01).sort((a, b) => b[1] - a[1]).map(([k, f]) => [k === 'pearlite-fine' ? 'pearlite-fine' : k, f]);
  const verdict = res.mart > 0.99 ? 'Full hardening: cooling beat the critical rate Vs.' : res.mart > 0.01 ? 'Partial hardening: between Vi and Vs, part of the austenite transformed before reaching Ms.' : 'No martensite: slower than Vi, all austenite became pearlitic products.';
  $('#tttRes').innerHTML = `<h3>Result</h3><div class="two" style="margin-top:10px"><div><div id="tMic"></div></div><div>
    <div class="stack">${list.map(k => `<i style="width:${k.f * 100}%;background:${k.col}"></i>`).join('')}</div>${bars(list)}
    <div class="tags"><span class="tag">≈ ${Math.round(res.hard)} HB/HV</span></div></div></div>
    <p class="txt">${verdict}${preset ? ' ' + esc(preset.t) : ''}</p>
    <p class="hint" style="font-size:12px">Simulated with the isothermal data and the additivity rule; martensite hardness ≈ ${TTT.martHard} HV is a typical value for 0.8 % C.</p>`;
  const cv = document.createElement('canvas'); cv.className = 'mic'; $('#tMic').appendChild(cv); renderMicro(cv, { grains: grains.length ? grains : [['martensite', 1]] });
}

// =====================================================================
// TREATMENTS PAGE
// =====================================================================
function buildHeat() {
  $('#heatPage').innerHTML = `<div class="card"><h3>Heat treatments of steel</h3><p class="txt">Heat in the solid state, hold, cool at a chosen speed: the same steel can be soft as butter or hard as glass. Always degrease (and dry) parts first; avoid sulphur contamination in the furnace.</p>
    <p class="hint">Salt baths heat about twice as fast as air furnaces and don’t oxidise, but must be rinsed off completely (never water on a salt fire: dry sand). Air furnaces are simpler; controlled-atmosphere furnaces stop oxidation and decarburisation.</p></div><div class="grid" id="trGrid"></div>`;
  for (const R of TREATMENTS) {
    const d = document.createElement('div'); d.className = 'card';
    d.innerHTML = `<div class="ctop"><div class="mh"></div><div><h3 style="color:${R.col}">${esc(R.name)}</h3></div></div>
      ${trChart(R)}<p class="txt"><b>Goal:</b> ${esc(R.goal)}</p><ol class="steps">${R.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      <p class="txt"><b>Result:</b> ${esc(R.result)}</p><div class="warnbox">${esc(R.warn)}</div>
      <div class="row"><button class="pill sm acc">Show on the diagram</button></div>`;
    d.querySelector('.mh').appendChild(micro(R.micro));
    d.querySelector('.acc').onclick = () => { dia.o.band = R.band; chips(); show('dia'); dia.setView(PRESETS.treat); toast(R.name + ' range shown'); };
    $('#trGrid').appendChild(d);
  }
}
function trChart(R) {
  const W = 300, H = 96, l = 8, r = 8, t = 8, b = 14, tm = Math.max(...R.curve.map(p => p[0]));
  const X = v => l + v / tm * (W - l - r), Y = T => t + (1000 - T) / 1000 * (H - t - b);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" style="margin-top:10px"><rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#0b0e12"/>`;
  for (const [T, lab, left] of [[723, 'A1', true], [850, 'A3 (≈0.4 % C)', false]]) s += `<line x1="${l}" x2="${W - r}" y1="${Y(T)}" y2="${Y(T)}" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 3"/><text x="${left ? l + 2 : W - r - 2}" y="${Y(T) + (left ? 10 : -3)}" text-anchor="${left ? 'start' : 'end'}" style="font-size:9px">${lab}</text>`;
  s += `<path d="M${R.curve.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('L')}" fill="none" stroke="${R.col}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const top = R.curve.reduce((a, p) => p[1] > a[1] ? p : a);
  s += `<text x="${X(top[0])}" y="${Y(top[1]) - 4}" class="lb" fill="${R.col}">${top[1]} °C</text><text x="${W - r}" y="${H - 3}" text-anchor="end" style="font-size:9px">time → · cooling: ${esc(R.cool)}</text></svg>`;
  return s;
}

// =====================================================================
// QUIZ
// =====================================================================
const quiz = { lvl: 1, qs: [], i: 0, score: 0, answers: [], done: false };
let qDia = null;
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function buildQuiz() {
  const best = store.get('best', {});
  quiz.done = false;
  $('#quizPage').innerHTML = `<div class="card"><h3>Quiz</h3><p class="txt">10 questions per level. Some ask you to tap the right spot on the diagram.</p></div>
    <div class="lvl">${[1, 2, 3].map(l => `<button data-l="${l}"><div class="num">${l}</div><div><b>${LEVELS[l]}</b><span>${['Phases, points and families', 'Lines, lattices and the lever rule', 'Cooling, TTT and treatments'][l - 1]}${best[l] != null ? ` · best ${best[l]}/10` : ''}</span></div></button>`).join('')}</div>`;
  $('#quizPage').querySelector('.lvl').onclick = e => { const b = e.target.closest('button'); if (b) startQuiz(+b.dataset.l); };
}
function startQuiz(l) {
  Object.assign(quiz, { lvl: l, qs: shuffle(QUIZ[l]).slice(0, 10).map(q => q.tap ? q : { ...q, opts: shuffle(q.o.map((t, i) => ({ t, ok: i === 0 }))) }), i: 0, score: 0, answers: [], done: false });
  askQ();
}
function askQ() {
  const q = quiz.qs[quiz.i], n = quiz.qs.length;
  quiz.locked = false;
  $('#quizPage').innerHTML = `<div class="qhead"><span>${LEVELS[quiz.lvl].toUpperCase()} · ${quiz.i + 1}/${n}</span><span>Score ${quiz.score}</span></div>
    <div class="qprog"><i style="width:${quiz.i / n * 100}%"></i></div>
    <h2 class="qq">${esc(q.q)}</h2>
    ${q.tap ? '<div class="qdia"><div id="qd"></div></div><p class="hint" style="margin:8px 2px">Tap on the diagram.</p>' : `<div class="opts">${q.opts.map((o, i) => `<button data-i="${i}">${esc(o.t)}</button>`).join('')}</div>`}
    <div id="why"></div>`;
  $('#v-quiz').scrollTo(0, 0);
  if (q.tap) {
    qDia = new DiagramView($('#qd'), { quiz: true, labels: 'none', atomic: false, glow: false, points: q.tap.k === 'point', onPick: (h, px, py) => tapAnswer(q, h, px, py) });
    qDia.v = { x0: -0.15, x1: 7.0, y0: 470, y1: 1620 };
    if (q.tap.k === 'point' && ['S', 'P', 'H', 'I', 'B'].includes(q.tap.id) && false) qDia.v = PRESETS.steel;
    qDia.draw();
  } else {
    $('#quizPage .opts').onclick = e => {
      const b = e.target.closest('button'); if (!b || quiz.locked) return; quiz.locked = true;
      const o = q.opts[+b.dataset.i];
      document.querySelectorAll('.opts button').forEach((x, i) => { if (q.opts[i].ok) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      answered(q, o.ok);
    };
  }
}
function tapAnswer(q, h, px, py) {
  if (quiz.locked || !h) return;
  const v = qDia, tg = q.tap; let ok = false;
  if (tg.k === 'point') { const [c, T] = PT[tg.id]; ok = Math.hypot(v.sx(c) - px, v.sy(T) - py) < 22; }
  else if (tg.k === 'line') {
    const L = LINES.find(x => x.id === tg.id);
    for (let i = 0; i < L.pts.length - 1; i++) if (distSeg(px, py, v.sx(L.pts[i][0]), v.sy(L.pts[i][1]), v.sx(L.pts[i + 1][0]), v.sy(L.pts[i + 1][1])) < 14) ok = true;
  } else ok = regionAt(clamp(v.ix(px), 0, FE3C), v.iy(py)) === tg.id;
  quiz.locked = true;
  v.mark = { x: px, y: py, ok };
  v.sel = tg.k === 'region' ? { kind: 'region', id: tg.id } : tg.k === 'line' ? { kind: 'line', id: tg.id } : { kind: 'point', id: tg.id };
  v.draw();
  answered(q, ok);
}
function answered(q, ok) {
  if (ok) quiz.score++;
  quiz.answers.push({ q: q.q, ok, a: q.tap ? '' : q.o[0] });
  $('#why').innerHTML = `<div class="why"><b style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? 'Correct!' : 'Not quite.'}</b>${q.tap ? 'The right spot is highlighted. ' : ''}${esc(q.why)}</div>
    <div class="row"><button class="pill acc" id="next">${quiz.i + 1 < quiz.qs.length ? 'Next →' : 'See result'}</button></div>`;
  navigator.vibrate?.(ok ? 12 : [20, 40, 20]);
  $('#next').onclick = () => { quiz.i++; if (quiz.i < quiz.qs.length) askQ(); else endQuiz(); };
  $('#next').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
let recap = null;
function endQuiz() {
  quiz.done = true;
  const best = store.get('best', {}); if (best[quiz.lvl] == null || quiz.score > best[quiz.lvl]) { best[quiz.lvl] = quiz.score; store.set('best', best); }
  const s = quiz.score, msg = s >= 9 ? 'Master metallurgist!' : s >= 7 ? 'Solid as pearlite.' : s >= 5 ? 'Getting tempered.' : 'Still austenite: keep cooling!';
  $('#quizPage').innerHTML = `<div class="card" style="text-align:center"><div class="hint">${LEVELS[quiz.lvl]} level</div><div class="score">${s}<span style="font-size:30px;color:var(--dim)">/10</span></div><div style="font:700 18px var(--head)">${msg}</div>
    <div class="row" style="justify-content:center"><button class="pill acc" id="qShare">Share ↗</button><button class="pill" id="qAgain">↺ Again</button><button class="pill" id="qLv">Levels</button></div></div>
    <div class="card"><h3>Your answers</h3><ul class="recap">${quiz.answers.map(a => `<li><span>${a.ok ? '✅' : '❌'}</span><span>${esc(a.q)}${!a.ok && a.a ? `<br><span class="hint">→ ${esc(a.a)}</span>` : ''}</span></li>`).join('')}</ul></div>`;
  recap = buildRecap();
  $('#qShare').onclick = shareQuiz;
  $('#qAgain').onclick = () => startQuiz(quiz.lvl);
  $('#qLv').onclick = buildQuiz;
}
function buildRecap() {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'), F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', HF = 'Bahnschrift, "DIN Alternate", "Roboto Condensed", "Arial Narrow", sans-serif';
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1f27'); g.addColorStop(1, '#0d1015'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // glow strip
  const gs = x.createLinearGradient(0, 0, W, 0); ['#6a0d05', '#d42a10', '#ff7d22', '#ffd35f', '#fff0b5'].forEach((c, i) => gs.addColorStop(i / 4, c)); x.fillStyle = gs; x.fillRect(0, 0, W, 14);
  x.fillStyle = '#ff8a3d'; x.font = `800 64px ${HF}`; x.fillText('IRON–CARBON QUIZ', 70, 130);
  x.fillStyle = '#98a6b6'; x.font = `500 34px ${F}`; x.fillText(`${LEVELS[quiz.lvl]} level`, 70, 185);
  x.fillStyle = '#e9eef4'; x.font = `800 200px ${HF}`; x.fillText(`${quiz.score}`, 70, 400); const sw = x.measureText(`${quiz.score}`).width;
  x.fillStyle = '#6b7887'; x.font = `800 90px ${HF}`; x.fillText('/10', 80 + sw, 400);
  x.font = `500 30px ${F}`; let y = 490;
  for (const a of quiz.answers) {
    x.fillStyle = a.ok ? '#4be38a' : '#ff5f6d'; x.beginPath(); x.arc(86, y - 10, 13, 0, 7); x.fill();
    x.fillStyle = '#d2dae4'; let t = a.q; while (x.measureText(t).width > 880 && t.length > 10) t = t.slice(0, -2); if (t !== a.q) t = t.trim() + '…';
    x.fillText(t, 118, y); y += 64;
  }
  x.fillStyle = '#ff8a3d'; x.font = `700 32px ${F}`; x.fillText('Your turn: ' + APP_URL.replace(/^https?:\/\//, ''), 70, H - 70);
  return new Promise(res => cv.toBlob(res, 'image/png'));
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
async function shareQuiz() {
  const blob = recap ? await recap : null;
  shareFile(blob, 'iron-carbon-quiz.png', `I scored ${quiz.score}/10 on the ${LEVELS[quiz.lvl]} level of the Iron–Carbon quiz. Your turn: ${APP_URL}`, 'Iron–Carbon Explorer');
}
// snapshot of the current diagram view
function diagramPNG() {
  return new Promise(res => {
    const svg = dia.svg.cloneNode(true), W = dia.W, H = dia.H, S = 2;
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    const st = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    st.textContent = `.rl{font:600 12.5px sans-serif;fill:#f2f5f9;paint-order:stroke;stroke:#0d1015;stroke-width:3.2px}.pl{font:800 12.5px sans-serif;fill:#ffd9a8;paint-order:stroke;stroke:#0d1015;stroke-width:3px}.pl.on{fill:#ffb347}.ax{font:500 10.5px monospace;fill:#8c9aab}.ax.u{fill:#b8c4d1;font-weight:700}.tl{font:600 10.5px monospace;fill:#cfd8e3;paint-order:stroke;stroke:#0d1015;stroke-width:3px}.tl.dim{fill:#9aa8b8}.tl.warn{fill:#ff8b8b}.bd{font:800 9.5px sans-serif;letter-spacing:.14em;fill:#d6dee8}`;
    svg.insertBefore(st, svg.firstChild);
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = W * S; cv.height = (H + 60) * S;
      const x = cv.getContext('2d'); x.scale(S, S); x.fillStyle = '#0d1015'; x.fillRect(0, 0, W, H + 60);
      x.fillStyle = '#ff8a3d'; x.font = '800 20px sans-serif'; x.fillText('IRON–CARBON EXPLORER', 14, 30);
      x.fillStyle = '#98a6b6'; x.font = '12px sans-serif'; x.fillText(APP_URL.replace(/^https?:\/\//, ''), 14, 48);
      x.drawImage(img, 0, 60); cv.toBlob(res, 'image/png');
    };
    img.onerror = () => res(null);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  });
}
$('#shareApp').addEventListener('click', async () => {
  if (view === 'quiz' && quiz.done) return shareQuiz();
  const text = `An interactive iron–carbon diagram: tap any spot for phases, lever rule and microstructure, cool alloys, play with TTT curves. ${APP_URL}`;
  const blob = view === 'dia' ? await diagramPNG() : null;
  shareFile(blob, 'iron-carbon-diagram.png', text, 'Iron–Carbon Explorer');
});

// ---------- go ----------
infoIntro();
dia.cool = { c: coolS.c, T: 1620, idle: true };
show(store.get('view', 'dia'));
