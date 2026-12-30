import { days, road, urls } from './data.js';
import calendar from './calendar.js';

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const APP = 'gotthard-queue', API = 'https://gotthard.jubr.app/api/', $ = s => document.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const PAGE = new URL('./', location.href).href.replace(/[?#].*$/, '');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- days ---------- */
const DAY = 864e5, T0 = Date.UTC(2020, 0, 1);
const idx = d => Math.round((Date.parse(d) - T0) / DAY), iso = i => new Date(T0 + i * DAY).toISOString().slice(0, 10);
const zurich = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Zurich', dateStyle: 'short', timeStyle: 'short' });
const local = t => { const [d, h] = zurich.format(new Date(t)).split(' '), [a, b] = h.split(':'); return { d, m: a * 60 + +b, h }; };
const today = () => local(Date.now()).d;
const fmtD = (d, o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(Date.parse(d));
const long = d => fmtD(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const short = d => fmtD(d, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const NAME = { n: 'Göschenen', s: 'Airolo' }, WAY = { n: 'southbound', s: 'northbound' };
const kmT = k => (Math.round(k * 10) / 10) + ' km';
const minT = m => { m = Math.round(m); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''); };
const wait = e => e.w ?? e.km * 10;                      // the official messages use 10 min per km
const waitT = e => (e.w == null && e.km ? '≈ ' : '') + minT(wait(e));
const val = e => state.metric === 'km' ? e.km : wait(e);
const valT = e => state.metric === 'km' ? kmT(e.km) : waitT(e);
const sev = e => !e ? 'cx' : e.km < .5 ? 'c0' : e.km < 5 ? 'c1' : e.km < 10 ? 'c2' : e.km < 15 ? 'c3' : 'c4';
let pal = {};
const readPal = () => { const s = getComputedStyle(document.documentElement); for (const k of ['0', '1', '2', '3', '4', 'x']) pal['c' + k] = s.getPropertyValue('--q' + k).trim(); for (const k of ['text', 'muted', 'line', 'panel', 'sign']) pal[k] = s.getPropertyValue('--' + k).trim(); };

const state = { dir: store.get('dir', 'both'), metric: store.get('metric', 'km'), a: 0, b: 0, day: null };
const end = () => idx(today()) + 1;
const dirs = () => state.dir === 'both' ? ['n', 's'] : [state.dir];

/* ---------- live data ---------- */
let live = null, liveErr = false;
async function getJSON(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(12e3) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
function addObserved(list) {
  for (const x of list) for (const k of ['n', 's']) {
    const v = x[k]; if (!Array.isArray(v) || v.every(q => q == null)) continue;
    let km = Math.round(Math.max(...v.map(q => q || 0)) * 10) / 10; if (km < .5) km = 0;
    const o = days[x.d] ??= {}, old = o[k];
    const e = old && old.s !== 'l' && old.km >= km ? old : { km, s: 'm' };
    if (km >= .6 * e.km) e.h = v;
    o[k] = e;
  }
}
function addToday(points) {
  const d = today(), t = {};
  for (const p of points) { const l = local(p.t); if (l.d !== d) continue;
    for (const [k, q, w] of [['n', p.northQueueKm, p.northWaitMinutes], ['s', p.southQueueKm, p.southWaitMinutes]]) {
      const km = q ?? (w ? w / 10 : 0), e = t[k] ??= { km: 0, s: 'l', r: [] };
      if (e.r.at(-1)?.[1] !== km) e.r.push([l.m, km]);
      if (km > e.km) { e.km = km; e.w = w ?? undefined; } else if (km === e.km && w > (e.w || 0)) e.w = w;
    } }
  if (t.n) days[d] = t;
}
const age = L => (Date.now() - Date.parse(L?.updated)) / 6e4, fresh = () => live?.tunnel && live.tunnel.status !== 'unknown' && age(live) < 20;
// the queue right now: a missing figure in a fresh message means there is no queue
const now = k => { if (!fresh()) return null; const p = live.tunnel[k === 'n' ? 'north' : 'south'] || {}, km = p.queueKm ?? (p.waitMinutes ? p.waitMinutes / 10 : 0); return { km, w: p.waitMinutes ?? undefined, cause: p.cause }; };
const CAUSE = [[/berlast/i, ''], [/unfall/i, 'accident'], [/panne/i, 'broken-down vehicle'], [/baustelle|bauarbeit/i, 'roadworks'], [/brand|feuer/i, 'fire'], [/schnee|winter|eis/i, 'snow or ice'], [/transport/i, 'special transport']];
const cause = t => t ? (CAUSE.find(c => c[0].test(t)) || [0, ''])[1] : '';
function trend(k) { // compared with 45 minutes ago
  const e = now(k), R = days[today()]?.[k]?.r; if (!e || !R?.length) return ''; const m = local(Date.now()).m, o = R.filter(x => x[0] <= m - 45).at(-1); if (!o) return '';
  return e.km > o[1] ? 'growing' : e.km < o[1] ? 'shrinking' : e.km >= .5 ? 'steady' : ''; }
const peakAt = e => { const x = e?.r?.find(q => q[1] === e.km); return x ? hm(x[0]) : ''; };
let lastAll = 0;
async function refresh(all) {
  if (!navigator.onLine) { renderNow(); return; }
  const jobs = [getJSON(API + 'gotthard.php').then(j => { live = j; liveErr = false; store.set('live', j); }).catch(() => { liveErr = true; }),
    getJSON(API + 'history.php').then(addToday).catch(() => {})];
  if (all) jobs.push(getJSON(API + 'observed.php').then(j => addObserved(j.days || [])).catch(() => {}));
  if (all) lastAll = Date.now();
  await Promise.all(jobs);
  renderNow(); cal.update(); if (state.day) { if (state.day === today()) renderDay('keep'); } else draw(), renderRank();
}
function renderNow() {
  const L = live || store.get('live'), box = $('#now'); box.textContent = '';
  if (!L?.tunnel) {
    box.innerHTML = `<p>${liveErr || !navigator.onLine ? 'Live queue not available. <button>Retry</button>' : 'Loading the live queue…'}</p>`;
    const b = box.querySelector('button'); if (b) b.onclick = () => refresh(true); return;
  }
  const ok = fresh(), up = local(L.updated);
  for (const k of ['n', 's']) {
    const p = L.tunnel[k === 'n' ? 'north' : 'south'] || {}, km = p.queueKm ?? (p.waitMinutes ? p.waitMinutes / 10 : 0), e = now(k) || { km, w: p.waitMinutes ?? undefined }, tr = trend(k), c = cause(p.cause), pk = days[today()]?.[k];
    const b = document.createElement('button'); b.className = 'side ' + (ok ? sev(e) : 'cx');
    b.innerHTML = `<small>${NAME[k]} <span>${WAY[k]}</span></small><b>${km < .5 ? 'No queue' : kmT(km)}</b><small>${[km < .5 ? '' : waitT(e) + ' wait', tr, c].filter(Boolean).join(', ')}</small><small>${pk?.km > km ? `Peak today ${kmT(pk.km)}, ${peakAt(pk)}` : '&nbsp;'}</small>`;
    b.onclick = () => go(today()); box.append(b);
  }
  const p = document.createElement('p'), T = L.tunnel, plan = T.plannedClosures?.[0], shut = /closed/i.test(T.status || ''), pl = plan?.from && local(plan.from), mins = Math.max(0, Math.round(age(L)));
  p.innerHTML = `<span>${ok ? `Live, ${mins < 1 ? 'just now' : mins + ' min ago'}` : `Not live. Last known ${up.d === today() ? '' : short(up.d) + ', '}${up.h}`}${shut ? `<br><b>Tunnel closed${cause(T.closureReason) ? ': ' + cause(T.closureReason) : ''}</b>` : ''}${pl && !shut ? `<br>Next closure ${pl.d === today() ? '' : fmtD(pl.d, { weekday: 'short', day: 'numeric', month: 'short' }) + ', '}${pl.h}` : ''}</span><button>Map</button><a href="https://www.afbn.ch/verkehr-und-baustellen/webcams" target="_blank" rel="noopener">Webcams</a><a href="https://www.tcs.ch/de/tools/verkehrsinfo-verkehrslage/gotthard-tunnel.php" target="_blank" rel="noopener">TCS</a>`;
  p.querySelector('button').onclick = () => go(today()); box.append(p);
}

/* ---------- histogram ---------- */
const cv = $('#chart'), g = cv.getContext('2d'); let W = 0, H = 0, bins = [];
const PADL = 34, clampV = () => {
  const m = end(); let s = Math.min(m, Math.max(14, state.b - state.a));
  state.a = Math.max(0, Math.min(m - s, state.a)); state.b = state.a + s;
};
const X = i => PADL + (i - state.a) / (state.b - state.a) * (W - PADL);
function draw() {
  const r = cv.parentElement.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1); if (!r.width || !r.height) return;
  W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const D = dirs(), both = D.length === 2, axis = 22, top = 22, bot = both ? 20 : 2;
  const y0 = both ? Math.round(top + (H - top - bot - axis) * .56) : state.dir === 'n' ? H - axis - bot : top + axis;
  const hU = y0 - top, hD = H - bot - y0 - axis, max = state.metric === 'km' ? 23 : 230, step = state.metric === 'km' ? 5 : 60;
  const f = '"Istok Web", system-ui, sans-serif';
  g.font = '12px ' + f; g.textBaseline = 'middle';
  const side = k => k === 'n' ? { y: y0, h: hU, s: -1 } : { y: y0 + axis, h: hD, s: 1 };
  for (const k of D) { const q = side(k); g.textAlign = 'right';
    for (let v = step; v < max; v += step) { if (q.h < 130 && state.metric === 'km' && v % 10) continue; const y = q.y + q.s * v / max * q.h; g.fillStyle = pal.line; g.fillRect(PADL, y, W - PADL, 1); g.fillStyle = pal.muted; g.fillText(state.metric === 'km' ? v : v / 60 + ' h', PADL - 6, y); }
    g.textAlign = 'left'; g.fillStyle = pal.text; g.font = 'bold 13px ' + f; g.fillText(k === 'n' ? '↓ Southbound, before Göschenen' : '↑ Northbound, before Airolo', PADL, k === 'n' ? 9 : H - 8); g.font = '12px ' + f; }
  // time labels between the two halves
  const span = state.b - state.a, ppd = (W - PADL) / span, a = new Date(T0 + state.a * DAY);
  g.fillStyle = pal.muted; g.textAlign = 'left';
  const ym = y0 + axis / 2, tick = (ms, t) => { const x = X((ms - T0) / DAY); if (x > PADL - 1 && x < W - 22) { g.fillRect(x, y0 + 2, 1, axis - 4); g.fillText(t, x + 4, ym); } };
  const mpx = 30.4 * ppd, ms = mpx > 62 ? 1 : mpx > 22 ? 3 : 12;
  for (let y = a.getUTCFullYear(), m = 0; ; m += ms) { const t = Date.UTC(y, m, 1); if (t > T0 + state.b * DAY) break; const dt = new Date(t), mo = dt.getUTCMonth(); tick(t, mo === 0 ? String(dt.getUTCFullYear()) : dt.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })); }
  if (ppd > 12) { const n = ppd > 26 ? 1 : 7; for (let i = Math.ceil(state.a); i < state.b; i++) { const dt = new Date(T0 + i * DAY).getUTCDate(); if (dt > 1 && (n === 1 ? (ppd > 30 && dt > 3 && dt % 2) : dt === 8 || dt === 15 || dt === 22)) { g.textAlign = 'center'; g.fillText(dt, X(i + .5), ym); } } g.textAlign = 'left'; }
  // bars: one per day, or the worst day of a group when days are thinner than 3 px
  const n = Math.max(1, Math.ceil(3 / ppd)), i0 = Math.floor(state.a / n) * n; bins = [];
  g.save(); g.beginPath(); g.rect(PADL, 0, W - PADL, H); g.clip();
  for (let i = i0; i < state.b; i += n) {
    const bin = { i, len: n };
    for (let j = i; j < Math.min(i + n, end()); j++) { const d = iso(j), o = days[d]; if (o) for (const k of D) if (o[k] && (!bin[k] || val(o[k]) > val(bin[k].e))) bin[k] = { d, e: o[k] }; }
    bins.push(bin);
    const x = X(i), w = Math.max(1, n * ppd - (n * ppd > 5 ? Math.min(3, ppd * .15) : .7));
    if (i >= end()) continue;
    for (const k of D) { const q = side(k), e = bin[k]?.e; g.fillStyle = pal[sev(e)];
      const h = e ? Math.max(4, val(e) / max * q.h) : 2; g.fillRect(x, q.s < 0 ? q.y - h : q.y, w, h); }
  }
  g.restore();
  for (const b of $('#years').children) b.setAttribute('aria-pressed', Math.abs(+b.dataset.a - state.a) < 1 && Math.abs(Math.min(+b.dataset.b, end()) - state.b) < 1);
}
const binAt = x => { const i = state.a + (x - PADL) / (W - PADL) * (state.b - state.a); return x < PADL ? null : bins.find(b => i >= b.i && i < b.i + b.len); };
function pick(x, y) {
  const c = binAt(x); if (!c) return null; const D = dirs(), k = i => D.map(z => bins[i]?.[z] && { ...bins[i][z], k: z }).filter(Boolean);
  const at = bins.indexOf(c), reach = Math.max(1, Math.round(10 / Math.max(3, c.len * (W - PADL) / (state.b - state.a))));
  for (let o = 0; o <= reach; o++) { const f = [...k(at + o), ...(o ? k(at - o) : [])]; if (f.length) { const half = f.filter(z => (z.k === 'n') === (y < H * .55)); return (half.length ? half : f).sort((p, q) => val(q.e) - val(p.e))[0]; } }
  return null;
}
function zoom(f, cx = (PADL + W) / 2) { const p = (cx - PADL) / (W - PADL), s = state.b - state.a, at = state.a + p * s, ns = Math.min(end(), Math.max(14, s * f)); state.a = at - p * ns; state.b = state.a + ns; clampV(); changed(); }
let rq = 0, rt = 0; const changed = () => { cancelAnimationFrame(rq); rq = requestAnimationFrame(draw); clearTimeout(rt); rt = setTimeout(renderRank, 120); };
function flyTo(a, b) { const A = state.a, B = state.b, t = performance.now(); if (calm) { state.a = a; state.b = b; clampV(); return changed(); }
  const f = n => { const p = Math.min(1, (n - t) / 350), q = 1 - (1 - p) ** 3; state.a = A + (a - A) * q; state.b = B + (b - B) * q; draw(); p < 1 ? requestAnimationFrame(f) : (clampV(), changed()); }; requestAnimationFrame(f); }
const pts = new Map(); let moved = 0, pinch = 0;
const px = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, px(e)); if (pts.size === 1) moved = 0; else { moved = 99; const [p, q] = [...pts.values()]; pinch = Math.max(20, Math.abs(p[0] - q[0])); } };
cv.onpointermove = e => {
  const p = px(e), o = pts.get(e.pointerId);
  if (!o) { if (e.pointerType === 'mouse') tip(p); return; }
  pts.set(e.pointerId, p);
  if (pts.size === 1) { moved += Math.abs(p[0] - o[0]) + Math.abs(p[1] - o[1]); if (moved > 6) { $('#tip').hidden = true; const d = (p[0] - o[0]) / (W - PADL) * (state.b - state.a); state.a -= d; state.b -= d; clampV(); changed(); } }
  else { const [a, b] = [...pts.values()], w = Math.max(20, Math.abs(a[0] - b[0])); zoom(pinch / w, (a[0] + b[0]) / 2); pinch = w; }
};
cv.onpointerup = e => { const one = pts.size === 1; pts.delete(e.pointerId); if (one && moved <= 6) { const h = pick(...px(e)); if (h) go(h.d); } };
cv.onpointercancel = e => pts.delete(e.pointerId);
cv.onpointerleave = () => { $('#tip').hidden = true; };
cv.addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { const d = e.deltaX / W * (state.b - state.a); state.a += d; state.b += d; clampV(); changed(); } else zoom(Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * .003), px(e)[0]); }, { passive: false });
cv.onkeydown = e => { const s = (state.b - state.a) / 8; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { const d = e.key === 'ArrowLeft' ? -s : s; state.a += d; state.b += d; clampV(); changed(); } else if (e.key === '+' || e.key === '=') zoom(.6); else if (e.key === '-') zoom(1.6); else return; e.preventDefault(); };
function tip(p) {
  const t = $('#tip'), h = pick(...p); if (!h) { t.hidden = true; return; }
  const o = days[h.d]; t.textContent = short(h.d) + dirs().map(k => o[k] ? `  ${k === 'n' ? '↓' : '↑'} ${o[k].km < .5 ? 'clear' : valT(o[k])}` : '').join('');
  t.hidden = false; const w = t.offsetWidth; t.style.transform = `translate(${Math.max(0, Math.min(W - w, p[0] - w / 2))}px,${Math.max(0, p[1] - 48)}px)`;
}

/* ---------- ranking of the visible period ---------- */
const ranked = (a = state.a, b = state.b) => { const out = []; for (const d in days) { const i = idx(d); if (i + .5 < a || i + .5 > b) continue; for (const k of dirs()) { const e = days[d][k]; if (e?.km >= .5) out.push({ d, k, e }); } }
  return out.sort((p, q) => val(q.e) - val(p.e) || q.e.km - p.e.km || wait(q.e) - wait(p.e) || (p.d < q.d ? 1 : -1)); };
const period = () => { const a = iso(Math.floor(state.a + .5)), b = iso(Math.max(0, Math.ceil(state.b - .5) - 1)); if (state.b - state.a > 330) { const y = a.slice(0, 4), z = b.slice(0, 4); return y === z ? y : `${y}–${z}`; } const o = { day: 'numeric', month: 'short', year: '2-digit' }; return `${fmtD(a, o)} – ${fmtD(b, o)}`; };
function renderRank() {
  $('#rankTitle').textContent = 'Worst days, ' + period(); const ol = $('#list'), r = ranked().slice(0, 50), top = r.length ? val(r[0].e) : 1; ol.textContent = '';
  if (!r.length) ol.innerHTML = '<li class="none">No queue reported in this period.</li>';
  r.forEach(({ d, k, e }, i) => { const li = document.createElement('li'); li.innerHTML = `<button class="${sev(e)}" style="--w:${val(e) / top * 100}%"><i>${i + 1}</i><span>${short(d)}<small>${NAME[k]}, ${WAY[k]}</small></span><b>${valT(e)}</b><u></u></button>`; li.firstChild.onclick = () => go(d); ol.append(li); });
}

/* ---------- day + map ---------- */
const go = d => { if (location.hash !== '#' + d) location.hash = d; else route(); };
const known = () => Object.keys(days).sort();
let map, base, sat, grp, at = null, cur = { n: 0, s: 0 }, anim = 0, wide = false;
const LEN = {}; for (const k of ['n', 's']) { let t = 0; LEN[k] = road[k].map((p, i, a) => i ? t += Math.hypot((p[0] - a[i - 1][0]) * 111.2, (p[1] - a[i - 1][1]) * 111.3 * Math.cos(p[0] * Math.PI / 180)) : 0); }
function along(k, km) { const P = road[k], S = LEN[k], out = [P[0]]; for (let i = 1; i < P.length; i++) { if (S[i] >= km) { const f = (km - S[i - 1]) / (S[i] - S[i - 1]); out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]); return out; } out.push(P[i]); } return out; }
const tag = (p, t, c = '') => L.marker(p, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'tag ' + c, html: `<span>${t}</span>` }) });
function initMap() {
  if (map) return true;
  if (!window.L) { $('#mapErr').hidden = false; return false; }
  $('#mapErr').hidden = true;
  const url = l => `https://wmts.geo.admin.ch/1.0.0/${l}/default/current/3857/{z}/{x}/{y}.jpeg`, o = { attribution: '© <a href="https://www.swisstopo.admin.ch">swisstopo</a> · road © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 18, minZoom: 7 };
  map = L.map('map', { zoomControl: false, maxBounds: [[45.2, 5], [48.4, 11.5]], zoomSnap: .5 }); map.attributionControl.setPrefix(false);
  L.control.zoom({ position: 'topleft' }).addTo(map);
  base = L.tileLayer(url('ch.swisstopo.pixelkarte-grau'), { ...o, className: 'topo' }).addTo(map); sat = L.tileLayer(url('ch.swisstopo.swissimage'), o);
  L.polyline(road.t, { color: '#0b6b4a', weight: 5, dashArray: '2 9', interactive: false }).addTo(map);
  grp = L.layerGroup().addTo(map); map.setView([46.8, 8.3], 7.5, { animate: false });
  return true;
}
const SWISS = [[45.8, 5.95], [47.85, 10.5]];
function frame(first) {
  if (!map) return; map.invalidateSize({ animate: false }); const o = days[state.day] || {};
  const b = wide ? L.latLngBounds(SWISS) : L.latLngBounds([...along('n', Math.max(6, (o.n?.km || 0) + 1)), ...along('s', Math.max(6, (o.s?.km || 0) + 1))]);
  const opt = { paddingTopLeft: [30, 70], paddingBottomRight: [70, 34], maxZoom: 13 }; calm || !first ? map.fitBounds(b, { ...opt, animate: false }) : map.flyToBounds(b, { ...opt, duration: 1.4 });
}
function paint(q) { // q: { n: km|null, s: km|null }
  if (!map) return; cancelAnimationFrame(anim); const from = { n: cur.n || 0, s: cur.s || 0 }, t0 = performance.now();
  const step = now => { const p = calm ? 1 : Math.min(1, (now - t0) / 900), z = 1 - (1 - p) ** 3; grp.clearLayers();
    for (const k of ['n', 's']) {
      const known = q[k] != null, km = known ? from[k] + (q[k] - from[k]) * z : 0; cur[k] = km;
      L.polyline(along(k, 26), { color: '#fff', weight: 8, opacity: .9, interactive: false }).addTo(grp);
      L.polyline(along(k, 26), known ? { color: pal.c0, weight: 5, interactive: false } : { color: '#7b8781', weight: 4, dashArray: '6 8', interactive: false }).addTo(grp);
      if (km >= .1) { const c = sev({ km: Math.max(1, q[k] || km) }), l = along(k, km);
        L.polyline(l, { color: '#fff', weight: 15, interactive: false }).addTo(grp); L.polyline(l, { color: pal[c], weight: 11, interactive: false }).addTo(grp);
        tag(l.at(-1), kmT(p < 1 ? Math.round(km) : km), 'q ' + c).addTo(grp); }
      tag(road[k][0], NAME[k], 'left').addTo(grp);
    }
    if (p < 1) anim = requestAnimationFrame(step); };
  step(calm ? t0 + 1e4 : t0); if (!calm) anim = requestAnimationFrame(step);
}
// readings of one day: [minute, km]
const reads = e => e?.h ? e.h.map((v, i) => [i * 60, v]).filter(r => r[1] != null) : e?.r || [];
const atTime = (e, m) => { const r = reads(e); if (!r.length) return null; if (e.s === 'l') return (r.filter(x => x[0] <= m).at(-1) || r[0])[1]; const n = r.reduce((a, b) => Math.abs(b[0] - m) < Math.abs(a[0] - m) ? b : a); return Math.abs(n[0] - m) <= (e.h ? 31 : 75) ? n[1] : null; };
function renderDay(first) {
  const d = state.day, o = days[d] || {}, k = known(), i = k.indexOf(d); $('#date').textContent = d === today() ? 'Today, ' + fmtD(d, { day: 'numeric', month: 'long' }) : long(d);
  const before = k.filter(x => x < d).at(-1), after = k.find(x => x > d); $('#prev').disabled = !before; $('#next').disabled = !after;
  $('#prev').onclick = () => step(before); $('#next').onclick = () => step(after);
  const nowOn = d === today() && at == null && fresh(), q = nowOn ? { n: now('n').km, s: now('s').km } : at == null ? { n: o.n?.km ?? null, s: o.s?.km ?? null } : { n: atTime(o.n, at), s: atTime(o.s, at) };
  $('#when').textContent = d !== today() ? '' : at != null ? 'At ' + hm(at) + '. Tap the time again for now.' : nowOn ? `Now, message from ${local(live.updated).h}` : 'Longest queue today. The live queue is not available.';
  $('#sides').innerHTML = ['n', 's'].map(z => { const e = q[z] == null ? null : { km: q[z], w: nowOn ? now(z).w : at == null ? o[z]?.w : undefined }, tr = nowOn && trend(z), pk = nowOn && o[z]?.km > q[z] && `Peak ${kmT(o[z].km)}, ${peakAt(o[z])}`;
    return `<div class="${sev(e)}"><small>${NAME[z]} <span>${WAY[z]}</span></small><b${e ? '' : ' class="nr"'}>${!e ? 'No report' : e.km < .5 ? 'No queue' : kmT(e.km)}</b><span>${e && e.km >= .5 ? waitT(e) + ' wait' : '&nbsp;'}</span>${tr ? `<span class="tr">${tr[0].toUpperCase() + tr.slice(1)}</span>` : ''}${pk ? `<span class="tr">${pk}</span>` : ''}</div>`; }).join('');
  curve(o); const src = new Set(['n', 's'].map(z => o[z]?.s).filter(Boolean)), u = [...new Set(['n', 's'].map(z => o[z]?.u).filter(x => x != null))];
  const tcs = src.has('t') || ['n', 's'].some(z => o[z]?.r && o[z].s !== 'l');
  $('#src').innerHTML = (src.has('l') ? 'ASTRA messages, checked every 3 minutes, in whole km' : src.has('m') ? 'ASTRA messages' : tcs ? 'TCS reports' : '') + (u.length ? (src.has('m') || tcs ? ', ' : '') + u.map(x => `<a href="${urls[x]}" target="_blank" rel="noopener">${new URL(urls[x]).hostname.replace('www.', '')}</a>`).join(', ') : '');
  if (initMap()) { if (first !== 'keep') frame(first); paint(q); }
}
function step(d) { if (!d) return; history.replaceState(null, '', '#' + d); at = null; state.day = d; renderDay(); }
const hm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60)).padStart(2, '0');
function curve(o) {
  const box = $('#curve'), has = ['n', 's'].filter(z => reads(o[z]).length && o[z].km >= .5); box.textContent = ''; if (!has.length) return;
  const w = 400, h = 150, L0 = 4, mx = Math.max(5, ...has.map(z => Math.max(...reads(o[z]).map(r => r[1])))), x = m => L0 + m / 1440 * (w - 8), y0 = has.length > 1 ? 74 : has[0] === 'n' ? 124 : 26, uh = has.length > 1 ? 56 : 98;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Queue through the day"><g>`;
  for (const z of has) { const g0 = z === 'n' ? y0 : has.length > 1 ? y0 + 18 : y0, sg = z === 'n' ? -1 : 1, e = o[z];
    let R = reads(e); if (e.s === 'l') R = Array.from({ length: 96 }, (_, i) => [i * 15, atTime(e, i * 15)]).filter(r => r[0] <= local(Date.now()).m && r[0] >= e.r[0][0] - 15);
    const bw = e.h ? 13 : e.s === 'l' ? 3.6 : 4;
    for (const [m, km] of R) if (km >= .1) { const bh = Math.max(2, km / mx * uh); s += `<rect x="${x(m) - bw / 2}" y="${sg < 0 ? g0 - bh : g0}" width="${bw}" height="${bh}" rx="1.5" fill="var(--q${sev({ km: Math.max(km, .5) })[1]})"/>`; } }
  const ty = has.length > 1 ? y0 + 13 : has[0] === 'n' ? 140 : 18;
  for (const t of [0, 6, 12, 18, 24]) s += `<text x="${x(t * 60)}" y="${ty}" text-anchor="${t === 0 ? 'start' : t === 24 ? 'end' : 'middle'}">${String(t).padStart(2, '0')}:00</text>`;
  if (at != null) { s += `<rect x="${x(at) - 1}" y="0" width="2" height="${h}" fill="var(--text)"/><text x="${Math.min(w - 40, x(at) + 6)}" y="${has[0] === 's' ? h - 4 : 11}" style="fill:var(--text);font-weight:700">${hm(at)}</text>`; }
  box.innerHTML = s + '</g></svg>'; const sv = box.firstChild;
  sv.onclick = e => { const r = sv.getBoundingClientRect(), m = Math.max(0, Math.min(1439, ((e.clientX - r.left) / r.width * w - L0) / (w - 8) * 1440)), all = has.flatMap(z => reads(o[z]).map(q => q[0]));
    const nl = has.some(z => o[z].s === 'l') ? Math.min(m, local(Date.now()).m) : all.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a); at = at != null && Math.abs(at - nl) < 8 ? null : nl; renderDay('keep'); };
}
const open = h => { location.hash = h; };
const real = d => /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(Date.parse(d));
function route() {
  const [h, a] = location.hash.slice(1).split('/'), was = state.day; at = null;
  const v = real(h) ? 'day' : h === 'calendar' ? (real(a) && cal.valid(a) ? 'one' : 'cal') : 'home';
  state.view = v; state.day = v === 'day' ? h : null; for (const id of ['home', 'cal', 'one', 'day']) $('#' + id).hidden = id !== v; $('#bub').hidden = true; scrollTo(0, 0);
  for (const t of $('#tabs').children) t.setAttribute('aria-current', (t.dataset.t === 'calendar') === (v === 'cal' || v === 'one') && v !== 'day' ? 'page' : 'false');
  if (v !== 'day') cancelAnimationFrame(anim);
  if (v === 'day') renderDay(!was); else if (v === 'cal') cal.show(); else if (v === 'one') cal.day(a); else { markDir(); renderNow(); draw(); renderRank(); }
}
let prev = null;   // the view before this one, so Back returns to it
addEventListener('hashchange', () => { prev = state.view; route(); });
$('#back').onclick = () => { if (prev && prev !== 'day') history.back(); else { history.replaceState(null, '', PAGE); route(); } };
$('#oneBack').onclick = () => { if (prev === 'cal') history.back(); else { history.replaceState(null, '', '#calendar'); route(); } };
$('#tabs').onclick = e => { const t = e.target.closest('button')?.dataset.t; if (t == null) return; if (t) open(t); else { history.pushState(null, '', PAGE); prev = state.view; route(); } };
$('#wide').onclick = e => { wide = !wide; e.target.setAttribute('aria-pressed', wide); frame(true); };
$('#sat').onclick = e => { if (!map) return; const on = !map.hasLayer(sat); on ? (map.removeLayer(base), sat.addTo(map)) : (map.removeLayer(sat), base.addTo(map)); e.target.setAttribute('aria-pressed', on); };
$('#mapRetry').onclick = () => location.reload();

/* ---------- share ---------- */
async function recap() {
  await Promise.all([document.fonts.load('700 40px "Istok Web"'), document.fonts.load('400 40px "Istok Web"')]).catch(() => {});
  const c = document.createElement('canvas'), x = c.getContext('2d'), f = (s, b = 700) => { x.font = `${b} ${s}px "Istok Web", system-ui, sans-serif`; }; c.width = c.height = 1080;
  const t = (s, X0, Y, col = pal.text, al = 'left') => { x.fillStyle = col; x.textAlign = al; x.fillText(s, X0, Y); };
  x.fillStyle = pal.panel; x.fillRect(0, 0, 1080, 1080); x.fillStyle = pal.sign; x.fillRect(0, 0, 1080, 150);
  f(60); t('Gotthard Queue', 60, 96, '#fff');
  if (state.view === 'cal' || state.view === 'one') cal.recap(x, f, t, state.view === 'one');
  else if (state.day) {
    const nw = state.day === today() && fresh(), o = nw ? { n: now('n'), s: now('s') } : days[state.day] || {}; f(48); t(nw ? `${short(state.day)}, ${local(live.updated).h}` : long(state.day), 60, 235);
    const pr = p => [250 + (p[1] - 8.74) * 111.3 * Math.cos(46.65 * Math.PI / 180) * 13.5, 300 + (46.93 - p[0]) * 111.2 * 11.8];
    const line = (P, w, col, dash = []) => { x.beginPath(); P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...pr(p))); x.lineWidth = w; x.strokeStyle = col; x.setLineDash(dash); x.lineCap = x.lineJoin = 'round'; x.stroke(); x.setLineDash([]); };
    line(road.t, 7, pal.muted, [3, 16]);
    for (const k of ['n', 's']) { const e = o[k]; line(along(k, 26), 9, e ? pal.c0 : pal.cx); if (e?.km >= .5) line(along(k, e.km), 24, pal[sev(e)]);
      const y = k === 'n' ? 400 : 700; f(36, 400); t(`${NAME[k]}, ${WAY[k]}`, 560, y, pal.muted); f(92); t(!e ? 'No report' : e.km < .5 ? 'No queue' : kmT(e.km), 560, y + 96, e ? pal[sev(e)] : pal.muted); if (e?.km >= .5) { f(40, 400); t(waitT(e) + ' wait', 560, y + 156); } }
  } else {
    f(48); t('Worst days, ' + period(), 60, 235); const r = ranked().slice(0, 6), top = r.length ? val(r[0].e) : 1;
    r.forEach(({ d, k, e }, i) => { const y = 325 + i * 112; f(38); t(short(d), 60, y); f(28, 400); t(WAY[k], 420, y, pal.muted); f(44); t(valT(e), 1020, y, pal.text, 'right'); x.fillStyle = pal[sev(e)]; x.fillRect(60, y + 18, 960 * val(e) / top, 22); });
  }
  f(28, 400); t(PAGE.replace('https://', ''), 60, 1040, pal.muted);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let pic = null; const prep = () => { pic = recap(); };
$('#share').onpointerdown = prep;
$('#share').onclick = async () => {
  const od = days[state.day] || {}, o = state.day === today() && fresh() ? { n: now('n'), s: now('s') } : od, link = PAGE + (state.view === 'home' ? '' : location.hash), best = ['n', 's'].filter(k => o[k]).sort((a, b) => o[b].km - o[a].km)[0];
  const text = (state.view === 'cal' || state.view === 'one' ? cal.text(state.view === 'one') : !state.day ? 'Every reported Gotthard queue since 2020' : best && o[best].km >= .5 ? `Gotthard, ${state.day === today() && fresh() ? 'now (' + local(live.updated).h + ')' : short(state.day)}: ${kmT(o[best].km)} of queue ${WAY[best]}, ${waitT(o[best])} wait` : `Gotthard, ${short(state.day)}`) + `: ${link}`;
  const blob = await (pic || recap()).catch(() => null); pic = null; const file = blob && new File([blob], 'gotthard-queue.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text, link);
  try { if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text }); if (navigator.share) return await navigator.share({ title: 'Gotthard Queue', text }); } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text, link);
};
function sharePanel(file, text) {
  $('#sharePanel')?.close(); const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" class="ico" data-a="close" aria-label="Close">✕</button></header>${src ? `<img src="${src}" alt="Picture to share">` : ''}<textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; }; box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => { if (e.target === d) return d.close(); const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Gotthard Queue', text }); } catch {} };
  document.body.append(d); d.showModal();
}

/* ---------- controls ---------- */
const cal = calendar({ $, state, store, pal, today, fmtD, minT, kmT, waitT, wait, go, open, NAME, WAY });
const markDir = () => { for (const b of $('#metric').children) b.setAttribute('aria-pressed', b.dataset.v === state.metric); for (const b of $('#dir').children) b.setAttribute('aria-pressed', b.dataset.v === state.dir); };
for (const id of ['dir', 'metric']) { const el = $('#' + id), mark = () => { for (const b of el.children) b.setAttribute('aria-pressed', b.dataset.v === state[id]); }; mark(); el.onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { state[id] = v; store.set(id, v); mark(); changed(); } }; }
$('#zin').onclick = () => zoom(.5); $('#zout').onclick = () => zoom(2);
{ const y1 = +today().slice(0, 4), add = (t, a, b) => { const e = document.createElement('button'); e.textContent = t; e.dataset.a = a; e.dataset.b = b; e.onclick = () => flyTo(a, Math.min(b, end())); $('#years').append(e); };
  add('All', 0, 1e6); for (let y = 2020; y <= y1; y++) add(y, idx(y + '-01-01'), idx(y + 1 + '-01-01')); }
const setTheme = t => { document.documentElement.dataset.theme = t; readPal(); }; setTheme(store.get('theme', 'light'));
$('#theme').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', t); setTheme(t); cal.theme(); state.day ? renderDay('keep') : draw(); };
$('#info').onclick = () => $('#about').showModal(); $('#about').onclick = e => { if (e.target === $('#about') || e.target.closest('[data-x]')) $('#about').close(); };
const full = $('#full'); full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
full.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; full.setAttribute('aria-pressed', on); full.title = on ? 'Leave fullscreen' : 'Fullscreen'; full.setAttribute('aria-label', full.title); });
const net = () => { $('#net').hidden = navigator.onLine; }; addEventListener('online', () => { net(); refresh(true); }); addEventListener('offline', net); net();
new ResizeObserver(() => { if (!state.day) draw(); }).observe($('.plot')); new ResizeObserver(() => map?.invalidateSize()).observe($('#mapWrap'));
document.fonts?.ready.then(() => { if (!state.day) draw(); });
let last = Date.now(); const poll = () => { if (!document.hidden && Date.now() - last > 6e4) { last = Date.now(); refresh(Date.now() - lastAll > 36e5); } else if (!document.hidden && state.view === 'home') renderNow(); }; setInterval(poll, 2e4); document.addEventListener('visibilitychange', poll);

state.b = end(); window.appStarted = true;
const boot = () => { route(); refresh(true); };
document.readyState === 'complete' || window.L ? boot() : addEventListener('DOMContentLoaded', boot, { once: true });
