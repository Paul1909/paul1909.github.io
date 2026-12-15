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
const fC = c => (c < 0.1 ? c.toFixed(3) : c.toFixed(2)) + ' wt% C';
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
  const sub = { dia: 'Tap the diagram · pinch to zoom', steel: 'Steels, cast irons, constituents', ttt: 'TTT curves · tap the chart · pinch to zoom', heat: 'Heat treatments of steel', quiz: 'Test yourself' }[v];
  $('#sub').textContent = sub;
  if (!built[v]) { built[v] = true; ({ steel: buildSteel, ttt: buildTTT, heat: buildHeat, quiz: buildQuiz }[v] || (() => {}))(); }
  if (v === 'dia') dia.draw();
  if (v === 'ttt' && built.ttt) tttDraw();
}
document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => show(b.dataset.v)));

// =====================================================================
// DIAGRAM
// =====================================================================
const opts = store.get('opts', { labels: 'phase', atomic: true, stable: false });
const dia = new DiagramView($('#dia'), { ...opts, onPick: pick });
function chips() {
  const presets = [['all', 'Whole'], ['steel', 'Steels'], ['eutectoid', 'Eutectoid'], ['peri', 'Peritectic'], ['ferrite', 'Ferrite corner'], ['cast', 'Cast irons']];
  const tg = [['labels', dia.o.labels === 'struct' ? 'Labels: structures' : 'Labels: phases'], ['stable', 'Graphite lines'], ['atomic', 'at% axis']];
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
    <p class="txt">Carbon content across, in <b>weight percent (wt% C)</b>; the thin top scale gives the same in atomic percent (at%). Temperature up. Each coloured field is where a set of phases is stable; striped fields hold two phases at once.</p>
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
    lever = `<div class="lever">Lever rule at ${Math.round(T)} °C: tie line from <b>${l.toFixed(3)}</b> to <b>${r.toFixed(3)}</b> wt% C<br>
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
sl.value = coolS.c; $('#coolC').textContent = (+coolS.c).toFixed(2) + ' wt%';
sl.addEventListener('input', () => {
  coolS.c = +sl.value; $('#coolC').textContent = coolS.c.toFixed(2) + ' wt%'; store.set('coolC', coolS.c);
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
  peritectic: 'Peritectic at 1493 °C: liquid (0.51 wt% C) + δ ferrite (0.10 wt%) → austenite (0.16 wt%). Temperature holds: 3 phases, v = 0.',
  eutectic: 'Eutectic at 1147 °C: the remaining 4.3 wt% C liquid freezes all at once into ledeburite (austenite + cementite). Temperature holds.',
  eutectoid: 'Eutectoid at 723 °C (A1): the leftover austenite, now 0.8 wt% C, splits into pearlite (ferrite + cementite plates). Temperature holds.',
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
  sl.value = c; $('#coolC').textContent = c.toFixed(2) + ' wt%'; store.set('coolC', c);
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
  ({ fam: steelFam, grades: steelGrades, con: steelCon, iron: steelIron, alloy: steelAlloy }[k])();
}
function buildSteel() {
  $('#steelPage').innerHTML = `<div class="seg" id="steelSeg">
    <button class="pill" data-k="fam">Steel & cast iron types</button><button class="pill" data-k="grades">Alloy grades</button><button class="pill" data-k="con">Constituents</button>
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
    $('#fcv').textContent = c.toFixed(2) + ' wt%';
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
      <table class="t"><tr><th>Example</th><th>wt% C</th><th>Typical use</th></tr>${F.ex.map(r => `<tr><td>${esc(r[0])}</td><td class="n">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>
      <div class="row"><button class="pill sm acc">▶ Cool ${F.c} wt% C</button><button class="pill sm" data-c="${F.c}">Show on slider</button></div>`;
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
// ---------- alloy grades ----------
const gS = { fam: 'all', q: '', open: null };
function steelGrades() {
  $('#steelBody').innerHTML = `<div class="card"><h3>Alloy grades</h3>
    <p class="hint" style="margin:4px 0 10px">${GRADES.length} real steels and cast irons: composition, properties, heat treatment, uses and micrograph. Typical values from EN standards, for orientation only: check the standard before designing.</p>
    <input id="gq" class="search" type="search" placeholder="Search name, number or use (e.g. 4140, gears, 316)" value="${esc(gS.q)}">
    <div class="seg" id="gf" style="margin:10px 0 0">${[['all', 'All']].concat(Object.entries(GFAM).map(([k, f]) => [k, f.name])).map(([k, t]) => `<button class="pill sm ${gS.fam === k ? 'on' : ''}" data-f="${k}">${k !== 'all' ? `<span class="sw" style="background:${GFAM[k].col}"></span>` : ''}${t}</button>`).join('')}</div></div>
    <div class="card"><h3 style="font-size:16px">Strength vs ductility</h3><p class="hint" style="margin:2px 0 6px;font-size:12px">Tensile strength (middle of the range) against elongation at break. Tap a dot.</p><div id="gChart"></div></div>
    <div id="gList"></div>`;
  $('#gq').oninput = e => { gS.q = e.target.value; gList(); gChart(); };
  $('#gf').onclick = e => { const b = e.target.closest('button'); if (!b) return; gS.fam = b.dataset.f; document.querySelectorAll('#gf button').forEach(x => x.classList.toggle('on', x === b)); gList(); gChart(); };
  gChart(); gList();
}
function gFiltered() {
  const q = gS.q.trim().toLowerCase();
  return GRADES.filter(g => (gS.fam === 'all' || g.fam === gS.fam) && (!q || [g.name, g.no, g.us, g.uses, GFAM[g.fam].name, g.notes].join(' ').toLowerCase().includes(q)));
}
function gChart() {
  const list = gFiltered().filter(g => g.rm && g.a != null);
  const W = 360, H = 230, l = 40, r = 10, t = 10, b = 30, X = a => l + a / 50 * (W - l - r), Y = m => t + (1800 - m) / 1800 * (H - t - b);
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" style="max-width:640px"><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="#0b0e12" rx="6"/>`;
  for (const m of [0, 500, 1000, 1500]) s += `<line x1="${l}" x2="${W - r}" y1="${Y(m)}" y2="${Y(m)}" stroke="#fff" stroke-opacity=".06"/><text x="${l - 5}" y="${Y(m) + 4}" text-anchor="end">${m}</text>`;
  for (const a of [0, 10, 20, 30, 40, 50]) s += `<text x="${X(a)}" y="${H - 14}" text-anchor="middle">${a}</text>`;
  s += `<text x="${W - r}" y="${H - 2}" text-anchor="end">elongation A, %</text><text x="${l + 4}" y="${t + 12}">Rm, MPa</text>`;
  // labels only where they don't collide (the open grade first)
  const boxes = [], pts = list.map(g => ({ g, x: X(g.a), y: Y((g.rm[0] + g.rm[1]) / 2) }));
  const order = pts.slice().sort((a, b) => (b.g.id === gS.open) - (a.g.id === gS.open));
  for (const p of pts) boxes.push([p.x - 5, p.y - 5, p.x + 5, p.y + 5]);
  const lab = {};
  for (const p of order) {
    const w = p.g.name.length * 5.3 + 4, h = 11;
    for (const [lx, anc] of [[p.x + 8, 'start'], [p.x - 8, 'end']]) {
      const x0 = anc === 'start' ? lx : lx - w, bx = [x0, p.y - 7, x0 + w, p.y - 7 + h];
      if (bx[0] < l || bx[2] > W - r) continue;
      if (boxes.some(b => !(bx[2] < b[0] || bx[0] > b[2] || bx[3] < b[1] || bx[1] > b[3]))) continue;
      boxes.push(bx); lab[p.g.id] = [lx, anc]; break;
    }
  }
  for (const { g, x, y } of pts) {
    const col = GFAM[g.fam].col, L = lab[g.id];
    s += `<g class="gdot" data-id="${g.id}" style="cursor:pointer"><line x1="${x}" x2="${x}" y1="${Y(g.rm[0])}" y2="${Y(g.rm[1])}" stroke="${col}" stroke-opacity=".45" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${gS.open === g.id ? 7 : 5}" fill="${col}" stroke="${gS.open === g.id ? '#fff' : '#0b0e12'}" stroke-width="1.5"/>${L ? `<text class="lb" x="${L[0]}" y="${y + 3.5}" text-anchor="${L[1]}" fill="${col}" style="font-size:9.5px">${esc(g.name)}</text>` : ''}<circle cx="${x}" cy="${y}" r="13" fill="transparent"/></g>`;
  }
  $('#gChart').innerHTML = s + '</svg>';
  $('#gChart').onclick = e => { const d = e.target.closest('.gdot'); if (d) gOpen(d.dataset.id, true); };
}
function gList() {
  const list = gFiltered();
  $('#gList').innerHTML = list.length ? '' : '<p class="hint">No grade matches.</p>';
  for (const g of list) {
    const d = document.createElement('div'); d.className = 'card gcard'; d.id = 'g-' + g.id;
    const f = GFAM[g.fam];
    const key = g.rm ? `Rm ${g.rm[0]}–${g.rm[1]} MPa${g.a != null ? ` · A ${g.a} %` : ''}` : g.hard;
    d.innerHTML = `<div class="ctop gtop" style="grid-template-columns:64px 1fr auto"><div class="mh"></div><div><h3 style="font-size:18px">${esc(g.name)}</h3>
      <div class="hint" style="font-size:12px">${esc(g.no)}${g.us && g.us !== '—' ? ' · ' + esc(g.us) : ''}</div>
      <div class="tags" style="margin:6px 0 0"><span class="tag" style="font-family:var(--sans)"><span class="sw" style="background:${f.col}"></span>${f.name}</span><span class="tag">${esc(key)}</span></div></div>
      <div class="chev">${gS.open === g.id ? '▴' : '▾'}</div></div><div class="gbody"></div>`;
    d.querySelector('.mh').appendChild(micro(g.micro[0][1]));
    d.querySelector('.gtop').onclick = () => gOpen(g.id);
    $('#gList').appendChild(d);
    if (gS.open === g.id) gBody(g, d);
  }
}
function gOpen(id, scroll) {
  const prev = gS.open; gS.open = prev === id && !scroll ? null : id;
  for (const pid of [prev, gS.open]) {
    if (!pid) continue; const d = document.getElementById('g-' + pid); if (!d) continue;
    const body = d.querySelector('.gbody'), g = GRADES.find(x => x.id === pid);
    d.querySelector('.chev').textContent = gS.open === pid ? '▴' : '▾';
    if (gS.open === pid) gBody(g, d); else body.innerHTML = '';
  }
  gChart();
  if (gS.open && scroll) document.getElementById('g-' + gS.open)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function gBody(g, d) {
  const body = d.querySelector('.gbody');
  const comp = g.comp.map(([el, lo, hi]) => `<div class="cel"><b>${el}</b><span class="cbar"><i style="width:${Math.max(4, Math.sqrt(hi / 25) * 100)}%"></i></span><span>${lo ? `${lo}–${hi}` : `≤ ${hi}`}</span></div>`).join('');
  const why = g.comp.filter(([el]) => ELEM[el] && !['P', 'S'].includes(el) && (el !== 'C' || g.comp.length < 4)).map(([el]) => `<li><b>${el}</b>: ${esc(ELEM[el])}</li>`).join('');
  const rows = [['Condition', g.cond], ['Tensile strength Rm', g.rm ? `${g.rm[0]}–${g.rm[1]} MPa` : '—'], ['Yield strength', g.rp ? `≥ ${g.rp} MPa` : '—'], ['Elongation A', g.a != null ? `${g.a < 1 ? '< 1' : '≥ ' + g.a} %` : '—'], ['Hardness', g.hard]];
  body.innerHTML = `
    <div class="sec"><h4 style="margin-top:12px">Composition, wt% (balance iron)</h4><div class="comp">${comp}</div></div>
    ${why ? `<ul class="dots" style="margin-top:6px">${why}</ul>` : ''}
    <div class="sec"><h4 style="margin-top:12px">Typical properties</h4><table class="t">${rows.map(r => `<tr><td>${r[0]}</td><td class="n">${esc(r[1])}</td></tr>`).join('')}</table></div>
    <div class="sec"><h4 style="margin-top:12px">Heat treatment</h4><ol class="steps">${g.ht.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
    <p class="txt"><b>Used for:</b> ${esc(g.uses)}</p><p class="txt">${esc(g.notes)}</p>
    <div class="gmics"></div>
    <div class="row">${g.fec && g.c <= 2.06 ? `<button class="pill sm acc" data-cool="${g.c}">▶ Cool ${g.c} wt% C on the diagram</button>` : ''}<button class="pill sm" data-share="1">Share ↗</button></div>
    ${!g.fec ? '<p class="hint" style="font-size:12px">High alloy content: the plain Fe–C diagram no longer applies, because alloying elements shift all its lines.</p>' : g.fam === 'castiron' ? '<p class="hint" style="font-size:12px">Graphite cast irons follow the stable (dashed) Fe–graphite lines: switch on “Graphite lines” on the diagram.</p>' : ''}`;
  const mh = body.querySelector('.gmics');
  for (const [lab, spec] of g.micro) { const w = document.createElement('div'); w.className = 'gmic'; w.appendChild(micro(spec)); const c = document.createElement('div'); c.className = 'miccap'; c.textContent = lab; w.appendChild(c); mh.appendChild(w); }
  const cb = body.querySelector('[data-cool]'); if (cb) cb.onclick = () => coolStart(g.c);
  const img = gradeImage(g);   // built now, so the share sheet opens straight away on tap
  body.querySelector('[data-share]').onclick = async () => {
    const url = APP_URL + '#grade=' + g.id;
    shareFile(await img, `${g.name.replace(/[^\w.-]+/g, '-')}.png`, `${g.name} (${g.no}${g.us && g.us !== '—' ? ', ' + g.us : ''}): ${g.uses}. Composition, properties, heat treatment and micrograph: ${url}`, g.name + ' · Iron–Carbon Explorer', url);
  };
}
// picture card for sharing a grade
function gradeImage(g) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'), F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', HF = 'Bahnschrift, "DIN Alternate", "Roboto Condensed", "Arial Narrow", sans-serif', M = 'ui-monospace, Menlo, Consolas, monospace';
  const fam = GFAM[g.fam];
  const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1a1f27'); bg.addColorStop(1, '#0d1015'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  const gs = x.createLinearGradient(0, 0, W, 0); ['#6a0d05', '#d42a10', '#ff7d22', '#ffd35f', '#fff0b5'].forEach((c, i) => gs.addColorStop(i / 4, c)); x.fillStyle = gs; x.fillRect(0, 0, W, 12);
  x.fillStyle = '#ff8a3d'; x.font = `800 30px ${HF}`; x.fillText('IRON–CARBON EXPLORER · ALLOY GRADES', 64, 78);
  // name
  let fs = 92; x.font = `800 ${fs}px ${HF}`; while (x.measureText(g.name).width > 600 && fs > 50) { fs -= 4; x.font = `800 ${fs}px ${HF}`; }
  x.fillStyle = '#e9eef4'; x.fillText(g.name, 64, 190);
  x.fillStyle = '#98a6b6'; x.font = `500 34px ${F}`; x.fillText(`${g.no}${g.us && g.us !== '—' ? '  ·  ' + g.us : ''}`, 64, 245);
  // family pill
  x.font = `700 28px ${F}`; const pw = x.measureText(fam.name).width + 74;
  x.fillStyle = '#1d242d'; x.beginPath(); x.roundRect(64, 278, pw, 54, 27); x.fill();
  x.fillStyle = fam.col; x.beginPath(); x.arc(96, 305, 11, 0, 7); x.fill();
  x.fillStyle = '#e9eef4'; x.fillText(fam.name, 118, 315);
  // micrograph, top right
  const mc = document.createElement('canvas'); renderMicro(mc, g.micro[0][1]);
  const cx = 860, cy = 230, r = 170;
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip(); x.imageSmoothingQuality = 'high'; x.drawImage(mc, cx - r, cy - r, r * 2, r * 2); x.restore();
  x.strokeStyle = '#2c3440'; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, r + 5, 0, 7); x.stroke();
  x.fillStyle = '#98a6b6'; x.font = `500 24px ${F}`; x.textAlign = 'center'; x.fillText(`micrograph · ${g.micro[0][0]}`, cx, cy + r + 44); x.textAlign = 'left';
  // composition
  let y = 470;
  const head = t => { x.fillStyle = '#98a6b6'; x.font = `800 26px ${HF}`; x.fillText(t, 64, y); y += 46; };
  head('COMPOSITION, WT%');
  const cols = 2, cw = (W - 128) / cols;
  g.comp.forEach(([el, lo, hi], i) => {
    const cx0 = 64 + (i % cols) * cw, cy0 = y + Math.floor(i / cols) * 58;
    x.fillStyle = '#ff8a3d'; x.font = `800 34px ${HF}`; x.fillText(el, cx0, cy0 + 12);
    x.fillStyle = '#0b0e12'; x.beginPath(); x.roundRect(cx0 + 60, cy0 - 8, 200, 16, 8); x.fill();
    const bw = Math.max(10, Math.sqrt(hi / 25) * 200), bgr = x.createLinearGradient(cx0 + 60, 0, cx0 + 260, 0); bgr.addColorStop(0, '#ff8a3d'); bgr.addColorStop(1, '#ffd35f');
    x.fillStyle = bgr; x.beginPath(); x.roundRect(cx0 + 60, cy0 - 8, bw, 16, 8); x.fill();
    x.fillStyle = '#d2dae4'; x.font = `500 30px ${M}`; x.fillText(lo ? `${lo}–${hi}` : `≤ ${hi}`, cx0 + 278, cy0 + 11);
  });
  y += Math.ceil(g.comp.length / cols) * 58 + 30;
  // properties
  head('TYPICAL PROPERTIES');
  const rows = [['Condition', g.cond], g.rm && ['Tensile strength', `${g.rm[0]}–${g.rm[1]} MPa`], g.rp && ['Yield strength', `≥ ${g.rp} MPa`], g.a != null && ['Elongation', `${g.a < 1 ? '< 1' : '≥ ' + g.a} %`], ['Hardness', g.hard]].filter(Boolean);
  for (const [k, v] of rows) {
    x.fillStyle = '#98a6b6'; x.font = `500 30px ${F}`; x.fillText(k, 64, y);
    x.fillStyle = '#e9eef4'; x.font = `600 30px ${F}`; let t = v; while (x.measureText(t).width > 600 && t.length > 8) t = t.slice(0, -2); x.fillText(t === v ? t : t.trim() + '…', 400, y);
    y += 48;
  }
  y += 22;
  // uses, wrapped
  head('USED FOR');
  x.fillStyle = '#d2dae4'; x.font = `500 32px ${F}`;
  const words = g.uses.split(' '); let line = '', lines = 0;
  for (const w of words) {
    if (x.measureText(line + w).width > W - 128) { x.fillText(line.trim(), 64, y); y += 44; line = ''; if (++lines >= 3) break; }
    line += w + ' ';
  }
  if (lines < 3 && line) x.fillText(line.trim(), 64, y);
  // footer
  x.fillStyle = '#ff8a3d'; x.font = `700 32px ${F}`; x.fillText((APP_URL + '#grade=' + g.id).replace(/^https?:\/\//, ''), 64, H - 70);
  x.fillStyle = '#6b7887'; x.font = `500 22px ${F}`; x.fillText('Typical values for orientation; check the standard before designing.', 64, H - 32);
  return new Promise(res => cv.toBlob(res, 'image/png'));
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
      <div class="card"><h3>BCC · α, β, δ iron</h3><div style="display:flex;gap:12px;align-items:center">${latticeSVG('bcc', 140)}<ul class="dots" style="margin:0"><li>2 atoms per cell (8 × ⅛ + 1)</li><li>a = 2.86 Å at room temp</li><li>Carbon barely fits: ≤ 0.02 wt%</li><li>Dashed dot: a strained interstitial site</li></ul></div></div>
      <div class="card"><h3>FCC · γ iron (austenite)</h3><div style="display:flex;gap:12px;align-items:center">${latticeSVG('fcc', 140)}<ul class="dots" style="margin:0"><li>4 atoms per cell (8 × ⅛ + 6 × ½)</li><li>a = 3.64 Å, yet denser than BCC</li><li>The big central hole takes a carbon atom (orange)</li><li>Up to 2.06 wt% C: 1 cell in 3</li></ul></div></div>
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
      <p class="hint" style="font-size:12px">Bars relative to 2.06 wt% C. Carbon atom r ≈ 0.75 Å, iron r ≈ 1.25 Å: an interstitial solid solution.</p></div>`;
  // fix bar labels to show % C instead of share
  const lbl = ['2.06 wt% C', '0.8 wt% C', '0.02 wt% C', '0.008 wt% C'];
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
const tttS = { tau: store.get('tau', 4.5), shift: 1, sel: null };
const TTT_HOME = { a0: -1, a1: 6.3, y0: 0, y1: 800 };
const tv = { ...TTT_HOME };
let CRITS = null;
const tFmt = s => s < 1 ? s.toFixed(1) + ' s' : s < 90 ? Math.round(s) + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : s < 172800 ? (s / 3600).toFixed(1) + ' h' : (s / 86400).toFixed(1) + ' days';
const tttBox = () => $('#tttBox');
const TM = { l: 46, r: 10, t: 22, b: 34 };
const tW = () => tttBox().clientWidth || 360, tH = () => tttBox().clientHeight || 360;
const tX = s => TM.l + (Math.log10(Math.max(1e-6, s)) - tv.a0) / (tv.a1 - tv.a0) * (tW() - TM.l - TM.r);
const tY = T => TM.t + (tv.y1 - T) / (tv.y1 - tv.y0) * (tH() - TM.t - TM.b);
const tIX = px => Math.pow(10, tv.a0 + (px - TM.l) / (tW() - TM.l - TM.r) * (tv.a1 - tv.a0));
const tIY = py => tv.y1 - (py - TM.t) / (tH() - TM.t - TM.b) * (tv.y1 - tv.y0);
function tClamp() {
  let w = Math.min(8, Math.max(0.3, tv.a1 - tv.a0)), h = Math.min(860, Math.max(20, tv.y1 - tv.y0));
  let cx = clamp((tv.a0 + tv.a1) / 2, -1.5 + w * 0.3, 7.2 - w * 0.3), cy = clamp((tv.y0 + tv.y1) / 2, -20 + h * 0.3, 820 - h * 0.3);
  Object.assign(tv, { a0: cx - w / 2, a1: cx + w / 2, y0: cy - h / 2, y1: cy + h / 2 });
}
function tZoomAt(px, py, k) {
  const a = Math.log10(tIX(px)), T = tIY(py);
  tv.a0 = a - (a - tv.a0) / k; tv.a1 = a + (tv.a1 - a) / k; tv.y0 = T - (T - tv.y0) / k; tv.y1 = T + (tv.y1 - T) / k;
  tClamp(); tttDraw();
}
function tSetView(v) {
  const a = { ...tv }, t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 320), e = 1 - Math.pow(1 - k, 3); for (const key in v) tv[key] = a[key] + (v[key] - a[key]) * e; tttDraw(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function bindTTT() {
  const el = tttBox().firstElementChild, ptrs = new Map(); let moved = false, pinch = null, lastTap = 0, lastXY = [0, 0];
  const pan = (dx, dy) => { const ka = (tv.a1 - tv.a0) / (tW() - TM.l - TM.r), ky = (tv.y1 - tv.y0) / (tH() - TM.t - TM.b); tv.a0 -= dx * ka; tv.a1 -= dx * ka; tv.y0 += dy * ky; tv.y1 += dy * ky; tClamp(); };
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY, x0: e.offsetX, y0: e.offsetY }); moved = ptrs.size > 1; pinch = null; });
  el.addEventListener('pointermove', e => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const px = e.offsetX, py = e.offsetY;
    if (ptrs.size === 1) {
      if (!moved && Math.hypot(px - p.x0, py - p.y0) > 7) moved = true;
      if (moved) { pan(px - p.x, py - p.y); tttDraw(); }
      p.x = px; p.y = py;
    } else if (ptrs.size === 2) {
      p.x = px; p.y = py;
      const [A, B] = [...ptrs.values()], d = Math.hypot(A.x - B.x, A.y - B.y), cx = (A.x + B.x) / 2, cy = (A.y + B.y) / 2;
      if (pinch) { pan(cx - pinch.cx, cy - pinch.cy); tZoomAt(cx, cy, d / Math.max(10, pinch.d)); }
      pinch = { d, cx, cy };
    }
  });
  const up = e => {
    const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null;
    if (!p || moved || e.type === 'pointercancel') { if (!ptrs.size) moved = false; return; }
    const now = performance.now();
    if (now - lastTap < 300 && Math.hypot(p.x - lastXY[0], p.y - lastXY[1]) < 30) { tZoomAt(p.x, p.y, 2); lastTap = 0; return; }
    lastTap = now; lastXY = [p.x, p.y];
    if (p.x < TM.l || p.x > tW() - TM.r || p.y < TM.t || p.y > tH() - TM.b) return;
    tttS.sel = { t: tIX(p.x), T: clamp(tIY(p.y), 0, 800) }; tttDraw(); tttInfo(true);
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => { e.preventDefault(); tZoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.0016)); }, { passive: false });
  new ResizeObserver(() => tttDraw()).observe(tttBox());
}
function buildTTT() {
  const pre = COOLS.map(c => `<button class="pill sm" data-tau="${c.tau}">${c.name}</button>`).join('') + '<button class="pill sm" data-crit="Vs">Vs critical</button><button class="pill sm" data-crit="Vi">Vi</button>';
  $('#coolPre').innerHTML = '<button class="pill sm z" data-z="in" aria-label="Zoom in">+</button><button class="pill sm z" data-z="out" aria-label="Zoom out">−</button><button class="pill sm" data-z="home">Whole</button><span style="width:6px;flex:none"></span>' + pre;
  $('#coolPre').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.z) { if (b.dataset.z === 'home') tSetView(TTT_HOME); else { const m = TM; tZoomAt(m.l + (tW() - m.l - m.r) / 2, m.t + (tH() - m.t - m.b) / 2, b.dataset.z === 'in' ? 1.6 : 1 / 1.6); } return; }
    tttS.tau = b.dataset.tau ? +b.dataset.tau : CRITS[b.dataset.crit] * (b.dataset.crit === 'Vs' ? 0.98 : 1.03);
    $('#tauSl').value = Math.log10(tttS.tau); tttDraw(); tttInfo(true);
  };
  $('#tauSl').value = Math.log10(tttS.tau);
  $('#tauSl').oninput = () => { tttS.tau = Math.pow(10, +$('#tauSl').value); tttDraw(); tttInfo(); };
  CRITS = criticalTaus(tttS.shift);
  bindTTT(); tttDraw(); tttInfo(true);
}
let _tr = 0;
function tttDraw() { if (_tr) return; _tr = requestAnimationFrame(() => { _tr = 0; tttRender(); }); }
function tttRender() {
  store.set('tau', tttS.tau);
  const svg = tttBox().firstElementChild, W = tW(), H = tH(), m = TM, sh = tttS.shift, X = tX, Y = tY;
  const curve = arr => arr.filter(p => p[0] < 722.5).map(p => `${X(p[1] * sh).toFixed(1)},${Y(p[0]).toFixed(1)}`).join('L');
  const o = [];
  o.push(`<defs><clipPath id="tclip"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath></defs>`);
  o.push(`<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="#11151b"/><g clip-path="url(#tclip)">`);
  // zones
  const st = TTT.start.filter(p => p[0] < 722.5), fi = TTT.finish.filter(p => p[0] < 722.5);
  o.push(`<path d="M${X(1e-3)},${Y(723)}L${X(1e-3)},${Y(TTT.Ms)}L${X(st[st.length - 1][1] * sh)},${Y(TTT.Ms)}L${curve(st.slice().reverse())}Z" fill="${COL.g}" fill-opacity=".2"/>`);
  o.push(`<path d="M${curve(st)}L${fi.slice().reverse().map(p => `${X(p[1] * sh).toFixed(1)},${Y(p[0]).toFixed(1)}`).join('L')}Z" fill="#ffb347" fill-opacity=".16"/>`);
  o.push(`<path d="M${curve(fi)}L${X(1e9)},${Y(TTT.Ms)}L${X(1e9)},${Y(723)}Z" fill="#b48ad8" fill-opacity=".1"/>`);
  o.push(`<rect x="${m.l}" y="${Y(TTT.Ms)}" width="${W - m.l - m.r}" height="${Math.max(0, Y(-50) - Y(TTT.Ms))}" fill="#5ef0ff" fill-opacity=".09"/>`);
  // grid: decades + human time marks
  const span = tv.a1 - tv.a0, mult = span < 2.5 ? [1, 2, 5] : [1];
  for (let e = Math.floor(tv.a0) - 1; e <= Math.ceil(tv.a1); e++) for (const k of mult) {
    const v = k * 10 ** e, x = X(v); if (x < m.l || x > W - m.r) continue;
    o.push(`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${H - m.b}" stroke="#fff" stroke-opacity="${k === 1 ? .07 : .035}"/>`);
  }
  let lastHx = -1e9;
  for (const [v, lab] of [[60, '1 min'], [3600, '1 h'], [86400, '1 day'], [604800, '1 week']]) {
    const x = X(v); if (x < m.l + 10 || x > W - m.r - 10 || x - lastHx < 52) continue; lastHx = x;
    o.push(`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${H - m.b}" stroke="#c39bff" stroke-opacity=".25" stroke-dasharray="2 4"/><text x="${x + 3}" y="${m.t + 12}" class="ax h">${lab}</text>`);
  }
  const yStep = niceStep(tv.y1 - tv.y0, Math.max(3, (H - m.t - m.b) / 50));
  for (let y = Math.ceil(tv.y0 / yStep) * yStep; y <= tv.y1; y += yStep) o.push(`<line x1="${m.l}" x2="${W - m.r}" y1="${Y(y)}" y2="${Y(y)}" stroke="#fff" stroke-opacity=".05"/>`);
  // curves
  o.push(`<path d="M${curve(st)}" fill="none" stroke="#e9eef4" stroke-width="2.4"/><path d="M${curve(fi)}" fill="none" stroke="#e9eef4" stroke-width="2.4" stroke-dasharray="7 5"/>`);
  for (const [T, lab, col] of [[TTT.A1, 'A1 · 723 °C', '#cfd8e3'], [TTT.Ms, 'Ms · 200 °C', '#5ef0ff'], [TTT.Mf, 'Mf · 60 °C', '#5ef0ff'], [130, '50 % martensite', '#5ef0ff']])
    o.push(`<line x1="${m.l}" x2="${W - m.r}" y1="${Y(T)}" y2="${Y(T)}" stroke="${col}" stroke-opacity="${T === 130 ? .3 : .65}" stroke-dasharray="8 3 2 3"/><text x="${W - m.r - 4}" y="${Y(T) - 5}" text-anchor="end" class="tl" fill="${col}" style="fill:${col}">${lab}</text>`);
  const zl = (t, T, txt) => o.push(`<text class="zl" x="${X(t)}" y="${Y(T)}">${txt}</text>`);
  zl(0.13, 690, 'austenite'); zl(3000 * sh, 640, 'pearlite'); zl(400 * sh, 430, 'bainite'); zl(0.13, 100, 'martensite');
  o.push(`<text class="tl" x="${X(1.5 * sh)}" y="${Y(560)}" style="fill:#ffb347">transforming</text>`);
  o.push(`<circle cx="${X(0.7 * sh)}" cy="${Y(550)}" r="5" fill="#ff5f6d" stroke="#0b0e12" stroke-width="1.5"/><text x="${X(0.7 * sh) - 8}" y="${Y(550) + 4}" text-anchor="end" class="pl">P</text>`);
  // cooling curves
  const cpath = (tau, col, dash, w) => {
    const pts = [];
    for (let lt = Math.min(tv.a0, -1) - 0.1; lt <= tv.a1 + 0.1; lt += Math.max(0.01, span / 200)) { const T = coolT(tau, 10 ** lt); if (T < 21) break; pts.push(`${X(10 ** lt).toFixed(1)},${Y(Math.min(800, T)).toFixed(1)}`); }
    return `<path d="M${pts.join('L')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  };
  if (CRITS) {
    o.push(cpath(CRITS.Vs, '#5ef0ff', '5 5', 1.5) + cpath(CRITS.Vi, '#ffb347', '5 5', 1.5));
    o.push(`<text class="tl" x="${X(coolTime(CRITS.Vs, 330)) - 6}" y="${Y(330)}" text-anchor="end" style="fill:#5ef0ff">Vs</text><text class="tl" x="${X(coolTime(CRITS.Vi, 330)) + 6}" y="${Y(330)}" style="fill:#ffb347">Vi</text>`);
  }
  o.push(cpath(tttS.tau, '#ff5f9e', '', 3.4));
  // tapped isothermal hold
  const s = tttS.sel;
  if (s) {
    const x = X(s.t), y = Y(s.T);
    o.push(`<line x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 4"/>`);
    if (s.T < 722.5 && s.T > TTT.Ms) {
      const ts = logInterp(TTT.start, s.T) * sh, tf = logInterp(TTT.finish, s.T) * sh;
      o.push(`<line x1="${X(ts)}" x2="${X(tf)}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="3"/><circle cx="${X(ts)}" cy="${y}" r="5" fill="${COL.g}" stroke="#fff" stroke-width="1.5"/><circle cx="${X(tf)}" cy="${y}" r="5" fill="#b48ad8" stroke="#fff" stroke-width="1.5"/>`);
    }
    o.push(`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`);
  }
  o.push('</g>');
  // axes
  o.push(`<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="none" stroke="#3a4552"/>`);
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '-' ? '⁻' : c)).join('');
  for (let e = Math.floor(tv.a0) - 1; e <= Math.ceil(tv.a1); e++) for (const k of mult) {
    const v = k * 10 ** e, x = X(v); if (x < m.l - 1 || x > W - m.r - 30) continue;
    const lab = e >= -1 && e <= 2 ? String(+v.toPrecision(3)) : (k === 1 ? '10' + sup(e) : k + '·10' + sup(e));
    o.push(`<line x1="${x}" x2="${x}" y1="${H - m.b}" y2="${H - m.b + 4}" stroke="#6b7887"/><text x="${x}" y="${H - m.b + 15}" class="ax" text-anchor="middle">${lab}</text>`);
  }
  o.push(`<text x="${W - m.r}" y="${H - m.b + 15}" class="ax u" text-anchor="end">s</text><text x="${(m.l + W - m.r) / 2}" y="${H - 4}" class="ax" text-anchor="middle">time (log scale)</text>`);
  for (let y = Math.ceil(tv.y0 / yStep) * yStep; y <= tv.y1; y += yStep) o.push(`<text x="${m.l - 8}" y="${Y(y) + 4}" class="ax" text-anchor="end">${fmt(y, yStep)}</text>`);
  o.push(`<text x="${m.l - 8}" y="${m.t - 8}" class="ax u" text-anchor="end">°C</text>`);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = o.join('');
}
function tttInfo(full) {
  const sh = tttS.shift, res = simulateCooling(tttS.tau, sh);
  const t100 = coolTime(tttS.tau, 100), t550 = coolTime(tttS.tau, 550);
  const preset = COOLS.find(c => Math.abs(Math.log(c.tau / tttS.tau)) < 0.02);
  document.querySelectorAll('#coolPre button[data-tau]').forEach(b => b.classList.toggle('on', !!preset && +b.dataset.tau === preset.tau));
  const list = Object.entries(res.prods).filter(([, f]) => f >= 0.001).sort((a, b) => b[1] - a[1]).map(([k, f]) => ({ n: PRODUCT_NAME[k], f, col: PRODUCT_COL[k] }));
  const grains = Object.entries(res.prods).filter(([, f]) => f > 0.01).sort((a, b) => b[1] - a[1]);
  const verdict = res.mart > 0.99 ? 'Full hardening: cooling beat the critical rate Vs.' : res.mart > 0.01 ? 'Partial hardening: between Vi and Vs, part of the austenite transformed before reaching Ms.' : 'No martensite: slower than Vi, all austenite became pearlitic products.';
  if (full || !$('#tRes')) {
    $('#tttInfo').innerHTML = `
      <div class="ihead"><h2>TTT curves<small>Eutectoid steel, 0.8 wt% C · also called S or Bain curves</small></h2></div>
      <div id="tRes"></div><div id="tHold"></div>
      <div class="sec"><h4 style="margin-top:14px">Steel</h4><div class="row" id="shiftRow" style="margin-top:4px">${[[0.3, 'Lower carbon (nose ←)'], [1, 'Plain 0.8 wt% C'], [8, 'Alloyed Cr–Mo–Ni (→)']].map(([k, t]) => `<button class="pill sm ${k === tttS.shift ? 'on' : ''}" data-shift="${k}">${t}</button>`).join('')}</div></div>
      <p class="hint">• <b>Tap</b> anywhere on the chart to hold the steel at that temperature: see when it starts, when it ends and what it becomes.<br>• Pick a cooling curve above or drag the slider. Pinch, scroll or double-tap to zoom.</p>
      <div class="sec"><h4 style="margin-top:14px">Reading the curves</h4><ul class="dots">
        <li>Left (solid) curve: austenite starts to transform. Right (dashed): it’s done.</li>
        <li>Just under 723 °C austenite is in no hurry: transformation can take a week or more, and gives coarse pearlite.</li>
        <li>Near 550 °C (the nose, P) it starts in a fraction of a second: troostite. Here oversaturation (rising as T falls) and diffusion (falling as T falls) balance best.</li>
        <li>Below the nose diffusion slows down: bainite, ever slower to form (at 230 °C it starts after ~5 min, ends after ~3 h).</li>
        <li>Between Ms = 200 °C and Mf ≈ 60 °C austenite flips to martensite instantly, the amount set by temperature, not time (50 % at ~130 °C).</li>
        <li>Real parts cool continuously, so the real (CCT) curves sit a bit lower and to the right, and real critical rates are lower than isothermal TTT suggests.</li>
        <li>Less carbon moves the nose left (harder to quench, iced water); Cr, Mo, Ni and a higher austenitising temperature move it right.</li></ul></div>
      <div class="sec"><h4 style="margin-top:14px">Isothermal transformation data</h4><table class="t"><tr><th>°C</th><th>Start</th><th>End</th><th>HB/HV</th><th>Product</th></tr>
        ${TTT.table.map(r => `<tr><td class="n">${r[0]}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</table></div>`;
    $('#shiftRow').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      tttS.shift = +b.dataset.shift; CRITS = criticalTaus(tttS.shift);
      document.querySelectorAll('#shiftRow button').forEach(x => x.classList.toggle('on', x === b)); tttDraw(); tttInfo();
    };
  }
  $('#tRes').innerHTML = `<div class="tags"><span class="tag" style="font-family:var(--sans)">750 → 550 °C in <b>&nbsp;${tFmt(t550)}</b></span><span class="tag" style="font-family:var(--sans)">750 → 100 °C in <b>&nbsp;${tFmt(t100)}</b></span>${preset ? `<span class="tag fam">${esc(preset.name)}</span>` : ''}</div>
    <div class="two"><div><div id="tMic"></div><div class="miccap">after cooling</div></div><div>
      <div class="bars"><h4>Result of the pink cooling curve</h4></div>
      <div class="stack">${list.map(k => `<i style="width:${k.f * 100}%;background:${k.col}"></i>`).join('')}</div>${bars(list)}
      <div class="tags"><span class="tag">≈ ${Math.round(res.hard)} HB/HV</span></div></div></div>
    <p class="txt">${verdict}${preset ? ' ' + esc(preset.t) : ''}</p>
    <p class="hint" style="font-size:12px">Simulated with the isothermal data and the additivity rule; martensite hardness ≈ ${TTT.martHard} HV is a typical value for 0.8 wt% C.</p>`;
  const cv = document.createElement('canvas'); cv.className = 'mic'; $('#tMic').appendChild(cv); renderMicro(cv, { grains: grains.length ? grains : [['martensite', 1]] });
  // isothermal hold at the tapped point
  const s = tttS.sel, H = $('#tHold');
  if (!s) { H.innerHTML = ''; return; }
  let h = `<div class="card" style="margin:12px 0 0;padding:12px"><h3 style="font-size:17px">Hold at ${Math.round(s.T)} °C for ${tFmt(s.t)}</h3>`;
  if (s.T >= 723) h += '<p class="txt">Above A1 austenite is stable: nothing happens, however long you wait.</p>';
  else if (s.T <= TTT.Ms) {
    const fm = clamp((TTT.Ms - s.T) / (TTT.Ms - TTT.Mf), 0, 1);
    h += `<p class="txt">Below Ms the change no longer depends on time: quenched to ${Math.round(s.T)} °C, about <b>${pct(fm)}</b> of the austenite is already martensite (complete below Mf ≈ 60 °C).</p>`;
  } else {
    const ts = logInterp(TTT.start, s.T) * sh, tf = logInterp(TTT.finish, s.T) * sh;
    const LN = Math.log(Math.log(0.01) / Math.log(0.99)), n = LN / Math.log(tf / ts), bb = -Math.log(0.99) / Math.pow(ts, n);
    const X = 1 - Math.exp(-bb * Math.pow(s.t, n)), k = productAt(s.T, 1), hard = linInterp(TTT.hard, s.T);
    h += `<div class="tags"><span class="tag"><span class="sw" style="background:${COL.g}"></span>starts ${tFmt(ts)}</span><span class="tag"><span class="sw" style="background:#b48ad8"></span>ends ${tFmt(tf)}</span><span class="tag">≈ ${Math.round(hard)} HB/HV</span></div>
      ${bars([{ n: PRODUCT_NAME[k], f: X, col: PRODUCT_COL[k] }, { n: 'austenite still waiting', f: 1 - X, col: COL.g }], 'After ' + tFmt(s.t))}
      <p class="hint" style="font-size:12.5px">Quickly quenched to ${Math.round(s.T)} °C and held there (isothermal treatment). ${X < 0.01 ? 'Still in the incubation time: nothing visible yet.' : X > 0.99 ? 'Transformation complete.' : 'Transformation under way.'}</p>`;
  }
  H.innerHTML = h + '</div>';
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
  for (const [T, lab, left] of [[723, 'A1', true], [850, 'A3 (≈0.4 wt% C)', false]]) s += `<line x1="${l}" x2="${W - r}" y1="${Y(T)}" y2="${Y(T)}" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 3"/><text x="${left ? l + 2 : W - r - 2}" y="${Y(T) + (left ? 10 : -3)}" text-anchor="${left ? 'start' : 'end'}" style="font-size:9px">${lab}</text>`;
  s += `<path d="M${R.curve.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('L')}" fill="none" stroke="${R.col}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const top = R.curve.reduce((a, p) => p[1] > a[1] ? p : a);
  s += `<text x="${X(top[0])}" y="${Y(top[1]) - 4}" class="lb" fill="${R.col}">${top[1]} °C</text><text x="${W - r}" y="${H - 3}" text-anchor="end" style="font-size:9px">time → · cooling: ${esc(R.cool)}</text></svg>`;
  return s;
}

// =====================================================================
// QUIZ
// =====================================================================
const QLEN = { 1: 12, 2: 13, 3: 15 };
const quiz = { lvl: 1, qs: [], i: 0, score: 0, answers: [], done: false };
let qDia = null;
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function buildQuiz() {
  const best = store.get('best', {});
  quiz.done = false;
  $('#quizPage').innerHTML = `<div class="card"><h3>Quiz</h3><p class="txt">${QLEN[1]}–${QLEN[3]} questions per round, drawn at random from a bigger pool, so every round is different. Some ask you to tap the right spot on the diagram.</p></div>
    <div class="lvl">${[1, 2, 3].map(l => `<button data-l="${l}"><div class="num">${l}</div><div><b>${LEVELS[l]}</b><span>${['Phases, points and families', 'Lines, lattices and the lever rule', 'Cooling, TTT and treatments'][l - 1]}${best[l] != null ? ` · best ${typeof best[l] === 'number' ? best[l] + '/10' : best[l].s + '/' + best[l].n}` : ''}<br>${QLEN[l]} questions from a pool of ${QUIZ[l].length}</span></div></button>`).join('')}</div>`;
  $('#quizPage').querySelector('.lvl').onclick = e => { const b = e.target.closest('button'); if (b) startQuiz(+b.dataset.l); };
}
function startQuiz(l) {
  Object.assign(quiz, { lvl: l, qs: shuffle(QUIZ[l]).slice(0, QLEN[l]).map(q => q.tap ? q : { ...q, opts: shuffle(q.o.map((t, i) => ({ t, ok: i === 0 }))) }), i: 0, score: 0, answers: [], done: false });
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
  const best = store.get('best', {}), pb = best[quiz.lvl], pr = pb == null ? -1 : typeof pb === 'number' ? pb / 10 : pb.s / pb.n;
  if (quiz.score / quiz.qs.length > pr) { best[quiz.lvl] = { s: quiz.score, n: quiz.qs.length }; store.set('best', best); }
  const s = quiz.score, n = quiz.qs.length, r = s / n, msg = r >= 0.9 ? 'Master metallurgist!' : r >= 0.7 ? 'Solid as pearlite.' : r >= 0.5 ? 'Getting tempered.' : 'Still austenite: keep cooling!';
  $('#quizPage').innerHTML = `<div class="card" style="text-align:center"><div class="hint">${LEVELS[quiz.lvl]} level</div><div class="score">${s}<span style="font-size:30px;color:var(--dim)">/${n}</span></div><div style="font:700 18px var(--head)">${msg}</div>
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
  x.fillStyle = '#6b7887'; x.font = `800 90px ${HF}`; x.fillText('/' + quiz.qs.length, 80 + sw, 400);
  const n = quiz.answers.length, step = Math.min(64, (H - 190 - 470) / n), fs = step < 52 ? 27 : 30;
  x.font = `500 ${fs}px ${F}`; let y = 490;
  for (const a of quiz.answers) {
    x.fillStyle = a.ok ? '#4be38a' : '#ff5f6d'; x.beginPath(); x.arc(86, y - 9, fs < 30 ? 11 : 13, 0, 7); x.fill();
    x.fillStyle = '#d2dae4'; let t = a.q; while (x.measureText(t).width > 880 && t.length > 10) t = t.slice(0, -2); if (t !== a.q) t = t.trim() + '…';
    x.fillText(t, 118, y); y += step;
  }
  x.fillStyle = '#ff8a3d'; x.font = `700 32px ${F}`; x.fillText('Your turn: ' + APP_URL.replace(/^https?:\/\//, ''), 70, H - 70);
  return new Promise(res => cv.toBlob(res, 'image/png'));
}
// Phones: the system share sheet. Computers: our own panel, because the Windows/macOS share
// dialogs often can't hand a picture to a chat app or the clipboard.
const isDesktop = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
async function shareFile(blob, name, text, title, url = APP_URL) {
  if (isDesktop()) return sharePanel(blob, name, text, title, url);
  const file = blob && new File([blob], name, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title, text, url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(blob, name, text, title, url);
}
function sharePanel(blob, name, text, title, url) {
  document.querySelector('.shpanel')?.remove();
  const src = blob ? URL.createObjectURL(blob) : null;
  const d = document.createElement('div'); d.className = 'shpanel';
  d.innerHTML = `<div class="shbox" role="dialog" aria-label="Share">
    <div class="ihead"><h2 style="font-size:20px">Share<small>${esc(title)}</small></h2><button class="pill sm" data-x aria-label="Close">✕</button></div>
    ${src ? `<img class="shimg" src="${src}" alt="Picture to share">` : ''}
    <textarea class="shtxt" readonly rows="3">${esc(text)}</textarea>
    <div class="row">
      ${src ? '<button class="pill acc" data-a="img">Copy picture</button>' : ''}
      <button class="pill ${src ? '' : 'acc'}" data-a="txt">Copy text + link</button>
      ${src ? '<button class="pill" data-a="dl">Download picture</button>' : ''}
      ${navigator.share ? '<button class="pill" data-a="sys">More…</button>' : ''}
    </div>
    <p class="hint" style="font-size:12.5px;margin:4px 0 0">${src ? 'Copy the picture and paste it (Ctrl+V / ⌘V) into WhatsApp, Telegram, Teams or an email, then copy and paste the text with the link.' : 'Copy the text and paste it into a chat or an email.'}</p>
  </div>`;
  const close = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 1000); document.removeEventListener('keydown', esc_); };
  const esc_ = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc_);
  d.addEventListener('click', async e => {
    if (e.target === d || e.target.closest('[data-x]')) return close();
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'img') {
      try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); toast('Picture copied: paste it in your chat'); }
      catch { download(blob, name); toast('Couldn’t copy the picture here, so it was downloaded'); }
    } else if (a === 'txt') {
      try { await navigator.clipboard.writeText(text); toast('Text and link copied'); }
      catch { const t = d.querySelector('.shtxt'); t.select(); document.execCommand?.('copy'); toast('Text selected: press Ctrl+C'); }
    } else if (a === 'dl') { download(blob, name); toast('Picture downloaded'); }
    else if (a === 'sys') {
      const file = blob && new File([blob], name, { type: 'image/png' });
      try { if (file && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text }); else await navigator.share({ title, text, url }); } catch {}
    }
  });
  document.body.appendChild(d);
  d.querySelector(src ? '[data-a="img"]' : '[data-a="txt"]').focus();
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
async function shareQuiz() {
  const blob = recap ? await recap : null;
  shareFile(blob, 'iron-carbon-quiz.png', `I scored ${quiz.score}/${quiz.qs.length} on the ${LEVELS[quiz.lvl]} level of the Iron–Carbon quiz. Your turn: ${APP_URL}`, 'Iron–Carbon Explorer');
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
// deep link to a grade: …/iron-carbon/#grade=42crmo4
function openFromHash() {
  const m = location.hash.match(/grade=([\w-]+)/), g = m && GRADES.find(x => x.id === m[1].toLowerCase());
  if (!g) return;
  Object.assign(gS, { fam: 'all', q: '', open: null });
  steelCur = 'grades';
  if (built.steel) { show('steel'); steelSeg('grades'); } else show('steel');
  setTimeout(() => gOpen(g.id, true), 60);
}
openFromHash();
window.addEventListener('hashchange', openFromHash);
// warm up the micrograph fields while the user reads the intro
(window.requestIdleCallback || (f => setTimeout(f, 700)))(() => { try { field(); tex('mart'); tex('temper'); } catch {} });
