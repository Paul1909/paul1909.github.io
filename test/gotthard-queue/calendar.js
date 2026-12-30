// Calendar page (one dot per day of a sample year) and the page of one day.
import { days } from './data.js';
import { estimate, feastName } from './model.js';
const DAY = 864e5, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const iso = t => new Date(t).toISOString().slice(0, 10), add = (d, n) => iso(Date.parse(d) + n * DAY), dow = d => new Date(Date.parse(d)).getUTCDay();
export default function calendar({ $, state, store, pal, today, fmtD, minT, kmT, waitT, wait, go, open, NAME, WAY }) {
  const y0 = +today().slice(0, 4), Y1 = +add(today(), 60).slice(0, 4);
  let year = Y1, day = null, memo = {}, cells = {}, built = 0, z = 1, keep = [0, 0], drag = null;
  const est = (d, k) => (memo[d + k] ??= estimate(d, k, days, today()));
  const past = d => d <= today();   // gone by: only what was reported; still to come: the estimate
  const real = (d, k) => d <= today() ? days[d]?.[k] : null;   // what actually happened, for days gone by and today
  const dirs = () => state.dir === 'both' ? ['n', 's'] : [state.dir];
  const rgb = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const heat = km => { const S = [[0, pal.c0], [3, pal.c1], [7, pal.c2], [11, pal.c3], [16, document.documentElement.dataset.theme === 'dark' ? '#ff0f3c' : '#8c0a22']];
    const i = Math.max(1, S.findIndex(s => s[0] >= km)); if (km >= 16) return S[4][1]; const [a, c] = S[i - 1], [b, e] = S[i], f = (km - a) / (b - a), p = rgb(c), q = rgb(e); return `rgb(${p.map((v, j) => Math.round(v + (q[j] - v) * f))})`; };
  const about = km => km < 1 ? 'under 1 km' : '≈ ' + Math.round(km) + ' km';
  const known = d => dirs().map(k => real(d, k)).filter(Boolean), worst = d => { const a = known(d); return Math.max(...(a.length ? a : dirs().map(k => est(d, k))).map(e => e.km)); }, blank = d => past(d) && !known(d).length, seen = d => known(d).length || (!past(d) && dirs().some(k => est(d, k).solid >= 2));
  const say = (d, k) => { const e = real(d, k); return e ? (e.km < .5 ? 'clear' : kmT(e.km)) : past(d) ? 'no report' : about(est(d, k).km); };
  const line = d => dirs().map(k => `${k === 'n' ? '↓' : '↑'} ${say(d, k)}`).join('  ');

  /* year grid */
  const grid = $('#grid'), pane = $('#pane'), bub = $('#bub');
  function build() {
    grid.textContent = ''; cells = {}; built = year;
    const lab = (t, c, m, d) => { const e = document.createElement('span'); e.className = c; e.textContent = t; e.style.cssText = `--m:${m};--d:${d}`; grid.append(e); };
    MON.forEach((m, i) => lab(m, 'mo', i + 1, 0)); for (let d = 1; d <= 31; d++) lab(d, 'dn' + (d === 1 || d % 5 === 0 ? '' : ' minor'), 0, d);
    for (let d = `${year}-01-01`; d.slice(0, 4) == year; d = add(d, 1)) { const b = document.createElement('button'), w = dow(d); b.dataset.d = d; b.style.cssText = `--m:${+d.slice(5, 7)};--d:${+d.slice(8)}`; b.className = w % 6 ? '' : 'we'; b.innerHTML = `<i><span>${'SMTWTFS'[w]}</span><b>${+d.slice(8)}</b></i>`; b.tabIndex = d.endsWith('-01-01') ? 0 : -1; cells[d] = b; grid.append(b); }
    size(); paint();
  }
  function paint() {
    for (const d in cells) { const b = cells[d], no = blank(d), km = no ? 0 : worst(d), c = no ? pal.cx : heat(km); b.classList.toggle('ring', !seen(d)); b.style.setProperty('--c', c); b.style.setProperty('--ink', km > 9 ? '#fff' : '#14211c'); b.setAttribute('aria-label', `${fmtD(d, { weekday: 'long', day: 'numeric', month: 'long' })}: ${dirs().map(k => WAY[k] + ' ' + say(d, k)).join(', ')}`); }
    $('#cyear').value = year; const all = `${year}-01-01` > today(); $('#cnote').hidden = !all; $('#cal').classList.toggle('guess', all);
    $('#rk').textContent = all ? 'Few reports' : 'No report';
    for (const b of $('#cdir').children) b.setAttribute('aria-pressed', b.dataset.v === state.dir);
    $('#scale').style.background = `linear-gradient(90deg,${[0, 3, 7, 11, 16].map(heat)})`;
  }
  function size() { const c = grid.querySelector('button'); if (!c || !grid.offsetWidth) return; const s = Math.min(c.offsetWidth, c.offsetHeight); grid.style.setProperty('--s', s + 'px'); grid.classList.toggle('letters', s >= 19); grid.classList.toggle('dates', s >= 34); }
  const most = () => Math.max(2, Math.min(5, 96 / (parseFloat(grid.style.getPropertyValue('--s')) / z || 20)));   // dots up to 96 px
  function zoom(n, cx, cy) { // keeps the spot under the fingers or the pointer in place
    const r = pane.getBoundingClientRect(), x = (cx ?? r.left + r.width / 2) - r.left, y = (cy ?? r.top + r.height / 2) - r.top, o = z; z = Math.max(1, Math.min(most(), n)); if (z === o) return;
    const X = (pane.scrollLeft + x) / o, Y = (pane.scrollTop + y) / o; bub.hidden = true; grid.style.width = grid.style.height = z * 100 + '%'; size(); pane.scrollLeft = X * z - x; pane.scrollTop = Y * z - y; pane.classList.toggle('in', z > 1.01);
    $('#czout').disabled = z <= 1; $('#czin').disabled = z >= most(); }
  function bubble(e, d) { if (!d) { bub.hidden = true; return; } const f = feastName(d); bub.innerHTML = `<b>${fmtD(d, { weekday: 'short', day: 'numeric', month: 'short' })}${f ? ', ' + f : ''}</b><br>${line(d)}`; bub.hidden = false; const w = bub.offsetWidth, h = bub.offsetHeight; bub.style.transform = `translate(${Math.max(6, Math.min(innerWidth - w - 6, e.clientX - w / 2))}px,${e.clientY - h - 26 < 4 ? e.clientY + 30 : e.clientY - h - 26}px)`; }
  let pinch = null; const gap = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  pane.addEventListener('touchstart', e => { if (e.touches.length === 2) { e.preventDefault(); pinch = { d: gap(e.touches), z }; } }, { passive: false });
  pane.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2) { e.preventDefault(); const t = e.touches; zoom(pinch.z * gap(t) / pinch.d, (t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2); } }, { passive: false });
  pane.addEventListener('touchend', e => { if (e.touches.length < 2) pinch = null; });
  pane.addEventListener('wheel', e => { e.preventDefault(); zoom(z * Math.exp(-Math.max(-120, Math.min(120, e.deltaY)) * .003), e.clientX, e.clientY); }, { passive: false });
  pane.onpointerdown = e => { if (e.pointerType === 'mouse' && !e.button) drag = { x: e.clientX, y: e.clientY, l: pane.scrollLeft, t: pane.scrollTop, moved: false }; };
  addEventListener('pointermove', e => { if (!drag) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; if (Math.hypot(x, y) > 5) drag.moved = true; if (drag.moved && z > 1) { bub.hidden = true; pane.scrollLeft = drag.l - x; pane.scrollTop = drag.t - y; } });
  addEventListener('pointerup', () => { if (drag) { const m = drag.moved && z > 1; drag = null; if (m) addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); }, { capture: true, once: true }); } });
  grid.onclick = e => { const d = e.target.closest('[data-d]')?.dataset.d; if (d) { bub.hidden = true; open('calendar/' + d); } };
  grid.onpointermove = e => { if (e.pointerType === 'mouse' && !drag) bubble(e, e.target.closest('[data-d]')?.dataset.d); };
  grid.onpointerleave = () => { bub.hidden = true; };
  $('#czin').onclick = () => zoom(z * 1.7); $('#czout').onclick = () => zoom(z / 1.7);
  grid.onkeydown = e => { const d = e.target.dataset.d; if (!d) return; const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!n) return; e.preventDefault(); const t = cells[add(d, n)]; if (t) { e.target.tabIndex = -1; t.tabIndex = 0; t.focus(); } };
  new ResizeObserver(size).observe(grid);
  for (let y = y0 + 1; y >= 2020; y--) $('#cyear').add(new Option(y > y0 ? `${y} estimate` : y, y));
  $('#cyear').onchange = e => { year = +e.target.value; build(); };
  $('#cdir').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { state.dir = v; store.set('dir', v); paint(); } };

  /* one day */
  function hours(d, k) { // average shape of the matched past days, scaled to the expected queue
    const sum = Array(24).fill(0); let W = 0;
    for (const { d: x, w } of est(d, k).m) { const e = days[x]?.[k]; if (!e || e.km < 1) continue; let v;
      if (e.h) v = e.h.map(q => q || 0);
      else if (e.r?.length > 2 && e.s !== 'l') v = Array.from({ length: 24 }, (_, i) => { const m = i * 60 + 30, a = e.r.filter(q => q[0] <= m).at(-1), b = e.r.find(q => q[0] > m); return a && b && b[0] - a[0] <= 240 ? a[1] + (b[1] - a[1]) * (m - a[0]) / (b[0] - a[0]) : a && m - a[0] < 45 ? a[1] : b && b[0] - m < 45 ? b[1] : 0; });
      if (!v) continue; const p = Math.max(...v); if (p) { v.forEach((q, i) => { sum[i] += w * q / p; }); W += w; } }
    if (!W) return null; const p = Math.max(...sum); return sum.map(v => v / p);
  }
  // the same day in every year, newest first, plus the day itself
  const own = d => real(d, 'n') || real(d, 's');
  function years(d, k) {
    const L = est(d, k).m.filter(m => m.w === 1).map(m => ({ d: m.d, e: days[m.d]?.[k] })); if (L.some(x => x.d.slice(0, 4) === d.slice(0, 4))) return L.reverse();
    L.push(past(d) ? { d, e: real(d, k), me: true } : { d, e: est(d, k), me: true, guess: true }); return L.sort((p, q) => p.d < q.d ? 1 : -1);
  }
  const val = e => state.metric === 'km' ? e.km : e.w ?? Math.round(e.km * 10), short = (e, g) => e.km < .5 ? '0' : (g ? '≈ ' : '') + (state.metric === 'km' ? (g ? Math.round(e.km) : Math.round(e.km * 10) / 10) + ' km' : minT(g ? Math.round(e.km) * 10 : wait(e)));
  const scale = d => Math.max(state.metric === 'km' ? 10 : 100, ...['n', 's'].flatMap(k => years(d, k).map(x => x.e ? val(x.e) : 0)));
  function bars(d, k, top) {
    const e = est(d, k), u = past(d) && e.solid >= 2 && val({ km: e.km }) / top * 100;
    return `<div class="yrs">${years(d, k).map(x => { const y = x.d.slice(0, 4), v = x.e && val(x.e);
      return `<button ${x.guess || !own(x.d) ? 'disabled' : `data-go="${x.d}"`} class="${x.me ? 'me' : ''}${x.guess ? ' est' : ''}" aria-label="${y}: ${x.e ? short(x.e, x.guess) : 'no report'}"><span>${y}</span><i class="tr">${x.e ? `<i class="b" style="width:${Math.max(1.2, v / top * 100)}%;--c:${heat(x.e.km)}"></i>` : '<i class="none"></i>'}${u ? `<i class="u" style="left:${u}%"></i>` : ''}</i><b>${x.e ? short(x.e, x.guess) : '–'}</b></button>`; }).join('')}
      ${u ? `<div class="ul"><span></span><i><em style="left:${u}%">usual</em></i><b></b></div>` : ''}</div>`;
  }
  function lane(d, k, top) {
    const e = est(d, k), a = real(d, k), gone = past(d), h = !gone && e.km >= 1 && hours(d, k), hot = h && h.map((v, i) => v >= .7 ? i : -1).filter(i => i >= 0);
    return `<div class="lane" style="--c:${gone && !a ? pal.cx : heat((a || e).km)}"><p><span>${k === 'n' ? '↓' : '↑'} ${WAY[k]}</span><b>${a ? (a.km < .5 ? 'No queue' : kmT(a.km)) : gone ? 'No report' : about(e.km)}</b><span>${a ? (a.km < .5 ? '' : waitT(a) + ' wait') : gone || e.km < 1 ? '' : '≈ ' + minT(Math.round(e.km) * 10) + ' wait'}</span></p>
      ${!gone && e.solid < 2 ? '<p class="busy">Rough guess, few past reports.</p>' : ''}${bars(d, k, top)}
      ${h ? `<div class="hrs" role="img" aria-label="Busiest ${hot[0]}:00 to ${hot.at(-1) + 1}:00">${h.map(v => `<i style="height:${Math.max(6, v * 100)}%;background:${heat(v * e.km)}"></i>`).join('')}</div><div class="hx"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>` : ''}</div>`;
  }
  function show(d) {
    day = d; year = +d.slice(0, 4); const f = feastName(d);
    $('#oneTitle').innerHTML = fmtD(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (f ? ` <small>${f}</small>` : '');
    $('#onenote').hidden = past(d); const top = scale(d); $('#oneLanes').innerHTML = lane(d, 'n', top) + lane(d, 's', top);
    for (const b of $('#omet').children) b.setAttribute('aria-pressed', b.dataset.v === state.metric); $('#omap').hidden = !own(d); $('#omap').onclick = () => go(d);
    for (const [id, n] of [['#onePrev', -1], ['#oneNext', 1]]) { const t = add(d, n), b = $(id); b.disabled = !valid(t); b.onclick = () => { history.replaceState(null, '', '#calendar/' + t); show(t); }; }
  }
  const valid = d => +d.slice(0, 4) >= 2020 && +d.slice(0, 4) <= y0 + 1;
  $('#omet').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { state.metric = v; store.set('metric', v); show(day); } };
  $('#oneLanes').onclick = e => { const d = e.target.closest('[data-go]')?.dataset.go; if (d) go(d); };

  /* recap picture */
  function recap(x, f, t, one) {
    if (one) { f(48); t(fmtD(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), 60, 235); f(32, 400); t([past(day) ? '' : 'Estimate from past years', feastName(day)].filter(Boolean).join(', '), 60, 285, pal.muted);
      ['n', 's'].forEach((k, j) => { const a = real(day, k), no = !a && past(day), v = no ? 0 : (a || est(day, k)).km, y = 330 + j * 330, h = !a && v >= 1 && hours(day, k); f(34, 400); t(`${k === 'n' ? '↓' : '↑'} ${WAY[k]}`, 60, y + 40, pal.muted); f(64); t(no ? 'No report' : a ? (v < .5 ? 'No queue' : kmT(v)) : about(v), 60, y + 112, no ? pal.muted : heat(v)); if (v >= 1) { f(32, 400); t(a ? waitT(a) + ' wait' : '≈ ' + minT(Math.round(v) * 10) + ' wait', 60, y + 165); }
        if (h) { h.forEach((q, i) => { const H = Math.max(6, q * 190); x.fillStyle = heat(q * v); x.fillRect(480 + i * 22.5, y + 210 - H, 19, H); }); f(22, 400); ['00', '06', '12', '18', '24'].forEach((c, i) => t(c, 480 + i * 135, y + 240, pal.muted, i === 4 ? 'right' : 'left')); } });
      const top = scale(day); ['n', 's'].forEach((k, j) => { if (!past(day) && est(day, k).km >= 1 && hours(day, k)) return; const Y = years(day, k), y = 330 + j * 330, H = 240 / Y.length;
        Y.forEach((q, i) => { const m = y + 10 + i * H + H / 2; f(24, q.me ? 700 : 400); t(q.d.slice(0, 4), 480, m + 8, q.me ? pal.text : pal.muted); x.fillStyle = q.e ? heat(q.e.km) : pal.cx; x.fillRect(550, m - H * .3, q.e ? Math.max(4, val(q.e) / top * 340) : 3, H * .6); t(q.e ? short(q.e, q.guess) : '–', 1020, m + 8, q.me ? pal.text : pal.muted, 'right'); }); });
      return; }
    f(48); t(`${year > y0 ? 'Estimate: queues' : 'Queues'}${state.dir === 'both' ? '' : state.dir === 'n' ? ' south' : ' north'}, ${year}`, 60, 235);
    for (const d in cells) { const m = +d.slice(5, 7) - 1, n = +d.slice(8) - 1; x.beginPath(); x.arc(142 + n * 29.4, 318 + m * 54, dow(d) % 6 ? 10 : 13.5, 0, 7); if (seen(d)) { x.fillStyle = heat(worst(d)); x.fill(); } else { x.lineWidth = 3; x.strokeStyle = blank(d) ? pal.cx : heat(worst(d)); x.stroke(); } }
    f(26, 400); MON.forEach((m, i) => t(m, 60, 327 + i * 54, pal.muted));
  }
  return {
    show() { if (built !== year) build(); else paint(); size(); pane.scrollLeft = keep[0]; pane.scrollTop = keep[1]; pane.onscroll = () => { if (pane.offsetWidth) keep = [pane.scrollLeft, pane.scrollTop]; }; },
    day: show, valid, recap,
    update() { memo = {}; this.theme(); }, theme() { if (!$('#cal').hidden) paint(); if (!$('#one').hidden) show(day); },
    text: one => one ? `Gotthard on ${fmtD(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}: southbound ${say(day, 'n')}, northbound ${say(day, 's')} of queue${past(day) ? '' : ', estimated from past years'}` : year > y0 ? `Best and worst days to drive through the Gotthard in ${year}, estimated from past years` : `Queues at the Gotthard in ${year}, day by day` };
}
