// Calendar page (one dot per day of a sample year) and trip page (the selected days in detail).
import { days } from './data.js';
import { estimate, feastName } from './model.js';
const DAY = 864e5, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const iso = t => new Date(t).toISOString().slice(0, 10), add = (d, n) => iso(Date.parse(d) + n * DAY), dow = d => new Date(Date.parse(d)).getUTCDay();
export default function calendar({ $, state, store, pal, today, fmtD, minT, kmT, go, open, NAME, WAY }) {
  const y0 = +today().slice(0, 4), Y1 = +add(today(), 60).slice(0, 4);
  let year = Y1, sel = null, memo = {}, cells = {}, down = null;
  const est = (d, k) => (memo[d + k] ??= estimate(d, k, days, today()));
  const dirs = () => state.dir === 'both' ? ['n', 's'] : [state.dir];
  const rgb = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const heat = km => { const S = [[0, pal.c0], [3, pal.c1], [7, pal.c2], [11, pal.c3], [16, document.documentElement.dataset.theme === 'dark' ? '#ff0f3c' : '#8c0a22']];
    const i = Math.max(1, S.findIndex(s => s[0] >= km)); if (km >= 16) return S[4][1]; const [a, c] = S[i - 1], [b, e] = S[i], f = (km - a) / (b - a), p = rgb(c), q = rgb(e); return `rgb(${p.map((v, j) => Math.round(v + (q[j] - v) * f))})`; };
  const about = km => km < 1 ? 'under 1 km' : '≈ ' + Math.round(km) + ' km';
  const worst = d => Math.max(...dirs().map(k => est(d, k).km)), seen = d => dirs().some(k => est(d, k).known);
  const range = () => { const o = []; for (let d = sel[0]; d <= sel[1]; d = add(d, 1)) o.push(d); return o; };
  const span = (a, b) => a === b ? fmtD(a, { weekday: 'short', day: 'numeric', month: 'long' }) : a.slice(0, 7) === b.slice(0, 7) ? `${+a.slice(8)}–${fmtD(b, { day: 'numeric', month: 'long' })}` : `${fmtD(a, { day: 'numeric', month: 'short' })} – ${fmtD(b, { day: 'numeric', month: 'short' })}`;
  const count = n => n === 1 ? '1 day' : n + ' days';
  const line = d => dirs().map(k => `${k === 'n' ? '↓' : '↑'} ${about(est(d, k).km)}`).join('  ');

  /* year grid */
  const grid = $('#grid'), bub = $('#bub');
  function build() {
    grid.textContent = ''; cells = {};
    const lab = (t, c, m, d) => { const e = document.createElement('span'); e.className = c; e.textContent = t; e.style.cssText = `--m:${m};--d:${d}`; grid.append(e); };
    MON.forEach((m, i) => lab(m, 'mo', i + 1, 0)); for (let d = 1; d <= 31; d++) lab(d, 'dn' + (d === 1 || d % 5 === 0 ? '' : ' minor'), 0, d);
    for (let d = `${year}-01-01`; d.slice(0, 4) == year; d = add(d, 1)) { const b = document.createElement('button'), w = dow(d); b.dataset.d = d; b.style.cssText = `--m:${+d.slice(5, 7)};--d:${+d.slice(8)}`; b.className = w % 6 ? '' : 'we'; b.innerHTML = `<i>${'SMTWTFS'[w]}</i>`; b.tabIndex = -1; cells[d] = b; grid.append(b); }
    size(); paint();
  }
  function paint() {
    for (const d in cells) { const b = cells[d], km = worst(d), c = heat(km); b.classList.toggle('ring', !seen(d)); b.style.setProperty('--c', c); b.style.setProperty('--ink', km > 9 ? '#fff' : '#14211c'); b.setAttribute('aria-label', `${fmtD(d, { weekday: 'long', day: 'numeric', month: 'long' })}: ${dirs().map(k => WAY[k] + ' ' + about(est(d, k).km)).join(', ')}`); }
    for (const b of $('#cyears').children) b.setAttribute('aria-pressed', +b.dataset.v === year);
    for (const b of $('#cdir').children) b.setAttribute('aria-pressed', b.dataset.v === state.dir);
    $('#scale').style.background = `linear-gradient(90deg,${[0, 3, 7, 11, 16].map(heat)})`; mark();
  }
  function mark() {
    for (const d in cells) { const b = cells[d], on = sel && d >= sel[0] && d <= sel[1]; b.classList.toggle('on', !!on); b.classList.toggle('a', on && d === sel[0]); b.classList.toggle('z', on && d === sel[1]); b.setAttribute('aria-pressed', !!on); }
    (cells[sel?.[0]] || cells[`${year}-01-01`]).tabIndex = 0;
    const bar = $('#pickbar'); bar.classList.toggle('has', !!sel);
    if (!sel) { bar.innerHTML = '<p>Tap a day, then the last day of your trip.</p>'; return; }
    const r = range(), f = r.length === 1 && feastName(r[0]);
    bar.innerHTML = `<button id="clear" class="ico" aria-label="Clear selection"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><p><b>${span(...sel)}</b><span>${r.length === 1 ? (f ? f + '  ' : '') + line(r[0]) : count(r.length)}</span></p><button id="details" class="pri">See details</button>`;
    $('#clear').onclick = () => { sel = null; mark(); }; $('#details').onclick = detail;
  }
  const detail = () => open(`trip/${sel[0]}/${sel[1]}`);
  function size() { const c = grid.querySelector('button'); if (!c || !grid.offsetWidth) return; const s = Math.min(c.offsetWidth, c.offsetHeight); grid.style.setProperty('--s', s + 'px'); grid.classList.toggle('letters', s >= 19); }
  function tap(d) {
    if (sel && d >= sel[0] && d <= sel[1]) return detail();
    sel = sel && sel[0] === sel[1] ? [sel[0], d].sort() : [d, d]; mark();
  }
  const at = e => { const r = grid.getBoundingClientRect(), x = Math.max(r.left + 2, Math.min(r.right - 2, e.clientX)), y = Math.max(r.top + 2, Math.min(r.bottom - 2, e.clientY)); return document.elementsFromPoint(x, y).find(q => q.dataset?.d)?.dataset.d; };
  function bubble(e, d) { if (!d) { bub.hidden = true; return; } const f = feastName(d); bub.innerHTML = `<b>${fmtD(d, { weekday: 'short', day: 'numeric', month: 'short' })}${f ? ', ' + f : ''}</b><br>${line(d)}`; bub.hidden = false; const w = bub.offsetWidth, h = bub.offsetHeight; bub.style.transform = `translate(${Math.max(6, Math.min(innerWidth - w - 6, e.clientX - w / 2))}px,${e.clientY - h - 26 < 4 ? e.clientY + 30 : e.clientY - h - 26}px)`; }
  grid.onpointerdown = e => { const d = at(e); if (!d || e.button) return; grid.setPointerCapture(e.pointerId); down = { d, last: d, drag: false }; if (e.pointerType !== 'mouse') bubble(e, d); };
  grid.onpointermove = e => { const d = at(e); if (!down) { if (e.pointerType === 'mouse') bubble(e, d); return; } bubble(e, d); if (d && d !== down.last) { down.drag = true; down.last = d; sel = [down.d, d].sort(); mark(); } };
  grid.onpointerup = e => { if (!down) return; const { d, drag } = down; down = null; if (e.pointerType !== 'mouse') bub.hidden = true; if (!drag) { bub.hidden = true; tap(d); } };
  grid.onpointercancel = () => { down = null; bub.hidden = true; }; grid.onpointerleave = () => { if (!down) bub.hidden = true; };
  grid.onkeydown = e => { const d = e.target.dataset.d; if (!d) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); return tap(d); }
    const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!n) return; e.preventDefault(); const t = cells[add(d, n)]; if (t) { e.target.tabIndex = -1; t.tabIndex = 0; t.focus(); } };
  new ResizeObserver(size).observe(grid);
  for (const y of new Set([y0, Y1, y0 + 1])) { const b = document.createElement('button'); b.textContent = b.dataset.v = y; b.onclick = () => { if (y !== year) { year = y; sel = null; build(); } }; $('#cyears').append(b); }
  $('#cdir').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { state.dir = v; store.set('dir', v); paint(); } };

  /* trip */
  function hours(d, k) { // average shape of the matched past days, scaled to the expected queue
    const sum = Array(24).fill(0); let W = 0;
    for (const { d: x, w } of est(d, k).m) { const e = days[x]?.[k]; if (!e || e.km < 1) continue; let v;
      if (e.h) v = e.h.map(q => q || 0);
      else if (e.r?.length > 2 && e.s !== 'l') v = Array.from({ length: 24 }, (_, i) => { const m = i * 60 + 30, a = e.r.filter(q => q[0] <= m).at(-1), b = e.r.find(q => q[0] > m); return a && b && b[0] - a[0] <= 240 ? a[1] + (b[1] - a[1]) * (m - a[0]) / (b[0] - a[0]) : a && m - a[0] < 45 ? a[1] : b && b[0] - m < 45 ? b[1] : 0; });
      if (!v) continue; const p = Math.max(...v); if (p) { v.forEach((q, i) => { sum[i] += w * q / p; }); W += w; } }
    if (!W) return null; const p = Math.max(...sum); return sum.map(v => v / p);
  }
  function lane(d, k) {
    const e = est(d, k), h = e.km >= 1 && hours(d, k), hot = h && h.map((v, i) => v >= .7 ? i : -1).filter(i => i >= 0);
    const yrs = e.m.filter(m => m.w === 1).reverse().map(m => { const r = days[m.d]?.[k]; return r ? `<button data-go="${m.d}"><i style="background:${heat(r.km)}"></i>${m.d.slice(0, 4)}: ${r.km < .5 ? 'clear' : kmT(r.km)}</button>` : ''; }).join('');
    return `<div class="lane" style="--c:${heat(e.km)}"><p><span>${k === 'n' ? '↓' : '↑'} ${WAY[k]}</span><b>${about(e.km)}</b><span>${e.km < 1 ? '' : '≈ ' + minT(Math.round(e.km) * 10) + ' wait'}</span></p>
      ${h ? `<div class="hrs" role="img" aria-label="Busiest ${hot[0]}:00 to ${hot.at(-1) + 1}:00">${h.map(v => `<i style="height:${Math.max(6, v * 100)}%;background:${heat(v * e.km)}"></i>`).join('')}</div><div class="hx"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div><p class="busy">Busiest ${String(hot[0]).padStart(2, '0')}:00–${String(hot.at(-1) + 1).padStart(2, '0')}:00</p>` : ''}
      <div class="past">${yrs || '<span>No past reports</span>'}</div></div>`;
  }
  function trip(a, b) {
    sel = [a, b]; const r = range(); $('#tripTitle').textContent = `${span(a, b)} ${b.slice(0, 4)}`;
    $('#tripBest').innerHTML = r.length < 2 ? '' : ['n', 's'].map(k => { const m = Math.min(...r.map(d => est(d, k).km)), x = Math.max(...r.map(d => est(d, k).km)), f = bestDay(k), w = r.find(d => est(d, k).km === x), nm = d => fmtD(d, { weekday: 'short', day: 'numeric', month: 'short' });
      return `<div style="--c:${heat(m)}"><small>Best day ${k === 'n' ? 'south' : 'north'}</small><b>${nm(f)}</b><span>${about(m)}${est(f, k).known ? '' : ', no past reports'}${x - m > 1 ? `. Worst: ${nm(w)}, ${about(x)}` : ''}</span></div>`; }).join('');
    $('#tripDays').className = r.length < 4 ? 'few' : '';
    $('#tripDays').innerHTML = r.map(d => { const f = feastName(d); return `<article><h3>${fmtD(d, { weekday: 'long', day: 'numeric', month: 'long' })}${f ? ` <small>${f}</small>` : ''}</h3>${lane(d, 'n')}${lane(d, 's')}</article>`; }).join('');
  }
  $('#tripDays').onclick = e => { const d = e.target.closest('[data-go]')?.dataset.go; if (d) go(d); };

  /* recap picture */
  function recap(x, f, t, trp) {
    if (trp) { f(48); t(`${span(...sel)} ${sel[1].slice(0, 4)}`, 60, 235); const r = range(), s = r.slice(0, 9), h = Math.min(104, 720 / s.length);
      f(28, 400); t('↓ southbound', 430, 300, pal.muted); t('↑ northbound', 760, 300, pal.muted);
      s.forEach((d, i) => { const y = 320 + i * h, m = y + h / 2; f(32); t(fmtD(d, { weekday: 'short', day: 'numeric', month: 'short' }), 60, m + 11); ['n', 's'].forEach((k, j) => { const v = est(d, k).km, X = 430 + j * 330; x.beginPath(); x.arc(X + 16, m, 16, 0, 7); x.fillStyle = heat(v); x.fill(); f(32); t(about(v), X + 46, m + 11); }); });
      if (r.length > s.length) { f(26, 400); t(`and ${r.length - s.length} more`, 1020, 1000, pal.muted, 'right'); } return; }
    f(48); t(`Best days to drive${state.dir === 'both' ? '' : state.dir === 'n' ? ' south' : ' north'}, ${year}`, 60, 235);
    for (const d in cells) { const m = +d.slice(5, 7) - 1, n = +d.slice(8) - 1; x.beginPath(); x.arc(142 + n * 29.4, 318 + m * 54, dow(d) % 6 ? 10 : 13.5, 0, 7); if (seen(d)) { x.fillStyle = heat(worst(d)); x.fill(); } else { x.lineWidth = 3; x.strokeStyle = heat(worst(d)); x.stroke(); } }
    f(26, 400); MON.forEach((m, i) => t(m, 60, 327 + i * 54, pal.muted));
  }
  return { show() { build(); }, trip, recap, update() { memo = {}; if (cells && !$('#cal').hidden) paint(); if (!$('#trip').hidden && sel) trip(...sel); }, theme() { if (!$('#cal').hidden) paint(); if (!$('#trip').hidden) trip(...sel); },
    setYear(y) { if (y !== year && y >= y0 && y <= y0 + 1) year = y; }, text: trp => trp ? `Gotthard, ${span(...sel)} ${sel[1].slice(0, 4)}: best day south ${best('n')}, best day north ${best('s')}` : `Best and worst days to drive through the Gotthard in ${year}` };
  function bestDay(k) { return range().reduce((a, b) => est(b, k).km < est(a, k).km ? b : a); }
  function best(k) { return fmtD(bestDay(k), { weekday: 'short', day: 'numeric', month: 'short' }); }
}
