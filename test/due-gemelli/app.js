import { CITIES, VIDEO, BASE, YEARS, simulate, firstYear, breakEven } from './model.js';

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const APP = 'due-gemelli', $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const netBar = $('#net'), showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();

const eur = v => (Math.round(v) < 0 ? '−' : '') + Math.abs(Math.round(v)).toString().replace(/\B(?=(\d{3})+$)/g, '.') + ' €';
const short = v => eur(Math.round(v / 1000) * 1000);
const pct = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−') + '%';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ---------- state ----------
const SLIDERS = [
  ['rate', 'Tasso del mutuo', 0, 8, 0.1], ['home', 'Crescita della casa', -3, 6, 0.1],
  ['etf', 'Rendimento ETF', -2, 14, 0.1], ['maint', 'Manutenzione', 0, 3, 0.1],
];
const start = { city: 'mi', size: 60, price: 250000, rent: 1000, y: null, ...BASE, invest: true, sell: false, year: YEARS };
const st = { ...start };
let mine = null;   // the user's own home, kept when they look at a city or leave the app
function restore() {
  const s = store.get('state', null), m = store.get('casa', null);
  if (s) for (const k in start) if (typeof s[k] === typeof start[k] || k === 'y') st[k] = s[k] ?? start[k];
  if (m?.price > 0 && m?.rent > 0) { mine = m; Object.assign(st, m); }
  if (!CITIES[st.city] && !(st.city === 'me' && mine)) st.city = 'mi';
}
function save() {
  const { price, rent, ...rest } = st;
  if (st.city === 'me') { mine = { price, rent }; store.set('casa', mine); }
  store.set('state', rest);
  // From the first change on, the saved choices count, not the shared link the app was opened with.
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}
function readHash() {
  const q = new URLSearchParams(location.hash.slice(1));
  if (![...q.keys()].length) return;
  Object.assign(st, start);
  if (CITIES[q.get('c')] || q.get('c') === 'me') st.city = q.get('c');
  if (q.get('m') === '85') st.size = 85;
  const num = (k, a, b, key) => { const v = parseFloat(q.get(k)); if (Number.isFinite(v)) st[key] = clamp(v, a, b); };
  num('p', 20000, 5e6, 'price'); num('a', 50, 20000, 'rent'); num('n', 2, 8, 'y'); num('t', 1, YEARS, 'year');
  st.year = Math.round(st.year);
  if (st.city === 'me') mine = { price: st.price, rent: st.rent };
  for (const [k, , a, b] of SLIDERS) num(k, a, b, k);
  st.invest = q.get('i') !== '0'; st.sell = q.get('v') === '1';
}
function link() {
  const q = new URLSearchParams({ c: st.city });
  if (st.city === 'me') { q.set('p', st.price); q.set('a', Math.round(st.rent)); }
  else { if (st.size !== 60) q.set('m', st.size); if (st.y != null) q.set('n', st.y); }
  for (const [k] of SLIDERS) if (st[k] !== BASE[k]) q.set(k, +st[k].toFixed(2));
  if (!st.invest) q.set('i', 0);
  if (st.sell) q.set('v', 1);
  if (st.year !== YEARS) q.set('t', st.year);
  return new URL('./', location.href).href.replace(/[?#].*$/, '') + '#' + q;
}
function params() {
  let { price, rent } = st;
  if (st.city !== 'me') {
    const c = CITIES[st.city]; price = c.price * st.size;
    rent = st.y != null ? price * st.y / 1200 : c.rent * st.size;
  }
  return { price, rent, rate: st.rate, home: st.home, etf: st.etf, maint: st.maint, invest: st.invest };
}
const isBase = () => st.city !== 'me' && st.y == null && st.invest && SLIDERS.every(([k]) => st[k] === BASE[k]);
let sim, par;
const at = y => { const r = sim.rows[y]; return { buy: st.sell ? r.sold : r.buyer, rent: r.renter, row: r }; };

// ---------- drawing ----------
const twin = (x, y, s, shirt, mood) => {
  const mouth = mood > 0 ? 'M-9 -44Q0 -34 9 -44' : mood < 0 ? 'M-8 -39Q0 -46 8 -39' : 'M-8 -42H8';
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-42 0C-42 -22 -26 -28 0 -28S42 -22 42 0Z" fill="${shirt}"/><rect x="-8" y="-36" width="16" height="14" fill="var(--skin)"/>
  <ellipse cx="0" cy="-54" rx="22" ry="25" fill="var(--skin)"/><path d="M-23 -54C-27 -84 -8 -88 4 -84C22 -84 27 -70 23 -54C19 -62 16 -68 8 -69C-4 -66 -18 -68 -23 -54Z" fill="var(--hair)"/>
  <circle cx="-8" cy="-55" r="2.6" fill="#1b1b1b"/><circle cx="8" cy="-55" r="2.6" fill="#1b1b1b"/><path d="${mouth}" fill="none" stroke="#1b1b1b" stroke-width="2.4" stroke-linecap="round"/></g>`;
};
// Banknote stack: height is the amount, one line per bundle.
const notes = (x, y, w, h, col) => {
  let o = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${col}"/>`;
  for (let k = 9; k < h - 3; k += 9) o += `<path d="M${x} ${y - k}h${w}" stroke="var(--panel)" stroke-opacity=".5" stroke-width="1.5"/>`;
  if (h > 9) o += `<rect x="${x + w * .42}" y="${y - h}" width="${w * .16}" height="${h}" fill="var(--panel)" fill-opacity=".55"/>`;
  return o;
};
const block = (x, y, w, h) => {
  let o = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="var(--buy)"/>`;
  const cols = Math.max(2, Math.floor(w / 26)), cw = w / cols;
  for (let f = 0; (f + 1) * 27 <= h; f++) for (let c = 0; c < cols; c++) {
    const wx = x + c * cw + cw * .28, wy = y - f * 27 - 21;
    if (f === 0 && c === Math.floor(cols / 2)) o += `<rect x="${wx - 1}" y="${y - 20}" width="${cw * .44 + 2}" height="20" fill="var(--sign)"/>`;
    else o += `<rect x="${wx}" y="${wy}" width="${cw * .44}" height="13" fill="var(--panel)" fill-opacity=".85"/>`;
  }
  return o;
};
function sceneSVG(W, H) {
  const a = at(st.year), top = Math.max(...sim.rows.map((_, y) => Math.max(at(y).buy, at(y).rent)), 1);
  const small = W < 560, fs = clamp(W / 34, 14, 26), ground = H - (small ? 40 : 54), room = ground - fs * 2.3 - 16;
  const bw = clamp(W * .2, 64, 230), gap = clamp(W * .04, 12, 60), mid = W / 2, xa = mid - gap / 2 - bw, xb = mid + gap / 2;
  const h = v => Math.max(0, v) / top * room;
  const ts = clamp(Math.min((xa - 10) / 84, H / 210), .7, 2.3), txA = xa / 2 + 2, txB = W - txA;
  const d = a.buy - a.rent, tie = isTie(a), sv = Math.max(0, a.row.savings), eq = Math.max(0, a.buy - sv);
  const he = h(eq), hs = h(sv), g2 = hs > 3 ? 2 : 0;
  const label = (x, y, v, name) => `<text x="${x}" y="${y - fs * 1.12 - 13}" text-anchor="middle" font-size="${fs * .78}" class="mu">${name}</text><text x="${x}" y="${y - 7}" text-anchor="middle" font-size="${fs * 1.12}" font-weight="800">${eur(v)}</text>`;
  const key = [st.sell ? 'casa venduta' : 'casa, tolto il debito', 'risparmi investiti'];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Dopo ${st.year} anni chi compra ha ${eur(a.buy)}, chi affitta ha ${eur(a.rent)}">
  ${twin(txA, ground, ts, 'var(--buy)', tie ? 0 : d)}${twin(txB, ground, ts, 'var(--rent)', tie ? 0 : -d)}
  ${block(xa, ground, bw, he)}${hs > .5 ? notes(xa, ground - he - g2, bw, Math.max(1, hs - g2), 'var(--buy2)') : ''}${notes(xb, ground, bw, h(a.rent), 'var(--rent)')}
  ${label(xa + bw / 2, ground - he - hs, a.buy, 'Chi compra')}${label(xb + bw / 2, ground - h(a.rent), a.rent, 'Chi affitta')}
  <rect x="${W * .01}" y="${ground}" width="${W * .98}" height="12" rx="3" fill="var(--wood)"/><rect x="${W * .06}" y="${ground + 12}" width="12" height="${H - ground}" fill="var(--wood2)"/><rect x="${W * .94 - 12}" y="${ground + 12}" width="12" height="${H - ground}" fill="var(--wood2)"/>
  ${[['var(--buy)', key[0]], ['var(--buy2)', key[1]]].map(([c, t], i) => { const kx = small ? W * .12 + i * W * .43 : W * .12 + i * fs * 13; return `<rect x="${kx}" y="${ground + 20}" width="12" height="12" fill="${c}"/><text x="${kx + 17}" y="${ground + 31}" font-size="${small ? 12.5 : 15}">${t}</text>`; }).join('')}
  </svg>`;
}
let plot = null;
function linesSVG(W, H) {
  const all = sim.rows.map((_, y) => at(y)), hi = Math.max(...all.map(a => Math.max(a.buy, a.rent))), lo = Math.min(0, ...all.map(a => Math.min(a.buy, a.rent)));
  const raw = (hi - lo) / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
  const y0 = Math.floor(lo / step) * step, y1 = Math.ceil(hi / step) * step;
  const L = 46, R = W - 14, T = 14, B = H - 26, X = y => L + (R - L) * y / YEARS, Y = v => B - (B - T) * (v - y0) / (y1 - y0);
  plot = { L, R };
  let o = '';
  for (let v = y0; v <= y1 + 1; v += step) o += `<path d="M${L} ${Y(v)}H${R}" stroke="var(--line)" stroke-width="${Math.abs(v) < 1 ? 1.5 : 1}"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end" font-size="12" class="mu">${Math.abs(v) < 1 ? 0 : Math.round(v / 1000) + 'k'}</text>`;
  for (let y = 0; y <= YEARS; y += 5) o += `<text x="${X(y)}" y="${H - 6}" text-anchor="${y === YEARS ? 'end' : 'middle'}" font-size="12" class="mu">${y === 0 ? 'oggi' : y + ' anni'}</text>`;
  const line = k => 'M' + all.map((a, y) => `${X(y).toFixed(1)} ${Y(a[k]).toFixed(1)}`).join('L');
  o += `<path d="${line('rent')}" fill="none" stroke="var(--rent)" stroke-width="2.5"/><path d="${line('buy')}" fill="none" stroke="var(--buy)" stroke-width="2.5"/>`;
  const a = all[st.year], x = X(st.year);
  o += `<path d="M${x} ${T}V${B}" stroke="var(--muted)" stroke-dasharray="3 4"/>`;
  for (const [k, c] of [['rent', 'var(--rent)'], ['buy', 'var(--buy)']]) o += `<circle cx="${x}" cy="${Y(a[k])}" r="6" fill="${c}" stroke="var(--panel)" stroke-width="2"/>`;
  // Legend with the values of the chosen year.
  [['var(--buy)', 'Chi compra', a.buy], ['var(--rent)', 'Chi affitta', a.rent]].forEach(([c, t, v], i) => {
    o += `<rect x="${L + 10}" y="${T + 4 + i * 21}" width="225" height="20" fill="var(--panel)" fill-opacity=".85"/><path d="M${L + 14} ${T + 14 + i * 21}h18" stroke="${c}" stroke-width="3"/><text x="${L + 40}" y="${T + 19 + i * 21}" font-size="14">${t} <tspan font-weight="700">${eur(v)}</tspan></text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Patrimonio dei due gemelli in 20 anni">${o}</svg>`;
}
const isTie = a => Math.abs(a.buy - a.rent) < .06 * Math.max(Math.abs(a.buy), Math.abs(a.rent));
const years = n => n === 1 ? '1 anno' : n + ' anni';
function verdict() {
  const a = at(st.year), d = a.buy - a.rent, t = `Dopo ${years(st.year)}`;
  return isTie(a) ? `${t} i due gemelli sono quasi pari` : d > 0 ? `${t} chi ha comprato ha ${short(d)} in più` : `${t} chi è in affitto ha ${short(-d)} in più`;
}

// ---------- update ----------
function draw() {
  const s = $('#scene'), l = $('#lines');
  s.innerHTML = sceneSVG(s.clientWidth, s.clientHeight); l.innerHTML = linesSVG(l.clientWidth, l.clientHeight);
  $('#verdict').textContent = verdict();
  const v = VIDEO[st.city + st.size];
  $('#sub').textContent = isBase() && !st.sell && st.year === YEARS && v ? `Nel video: ${eur(v[0])} contro ${eur(v[1])}`
    : `Rata ${eur(sim.pay)}, affitto ${eur(par.rent)} al mese`;
  $('#yearOut').textContent = years(st.year); $('#year').value = st.year;
}
function update(user = true) {
  if (user) save();
  par = params(); sim = simulate(par);
  const y = par.rent * 1200 / par.price;
  for (const b of $$('#city button')) b.setAttribute('aria-pressed', b.dataset.v === st.city);
  for (const b of $$('#size button')) b.setAttribute('aria-pressed', +b.dataset.v === st.size);
  $('#size').hidden = st.city === 'me'; $('#own').hidden = st.city !== 'me'; $('#zones').hidden = st.city !== 'mi';
  if (document.activeElement !== $('#price')) $('#price').value = Math.round(st.price);
  if (document.activeElement !== $('#rent')) $('#rent').value = Math.round(st.rent);
  $('#yield').value = y; $('#yieldOut').textContent = pct(y, 2);
  for (const b of $$('#zones button')) b.setAttribute('aria-pressed', st.y === +b.dataset.y);
  for (const [k] of SLIDERS) { $('#s-' + k).value = st[k]; $('#o-' + k).textContent = pct(st[k]); }
  $('#invest').checked = st.invest; $('#sell').checked = st.sell;
  $('#crisis').setAttribute('aria-pressed', st.home === 0 && st.etf === 8);
  const fy = firstYear(sim.rows), be = breakEven(par);
  $('#facts').innerHTML = [
    ['Contanti il primo giorno, tra anticipo e spese', eur(sim.upfront)],
    ['Reddito netto al mese, perché la rata resti sotto un terzo', eur(Math.ceil(sim.pay * 3 / 10) * 10)],
    ['Anni da restare, perché comprare convenga anche vendendo', fy ? 'almeno ' + fy : 'più di 20'],
    ['Rendimento lordo annuo con cui l\'affitto pareggia in 20 anni', be > 39 ? 'oltre il 39%' : be < -9.9 ? 'anche in perdita' : pct(be)],
  ].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
  $('#table').innerHTML = '<tr><th>Anno</th><th>Valore casa</th><th>Debito</th><th>Chi compra</th><th>Chi affitta</th></tr>' + sim.rows.map((r, k) => `<tr><td>${k}</td><td>${eur(r.value)}</td><td>${eur(r.debt)}</td><td>${eur(at(k).buy)}</td><td>${eur(at(k).rent)}</td></tr>`).join('');
  draw();
}

// ---------- controls ----------
$('#sliders').innerHTML = SLIDERS.map(([k, t, a, b, s]) => `<label><span>${t}<b id="o-${k}"></b></span><input id="s-${k}" type="range" min="${a}" max="${b}" step="${s}"></label>`).join('');
for (const [k] of SLIDERS) $('#s-' + k).oninput = e => { st[k] = +e.target.value; update(); };
for (const b of $$('#city button')) b.onclick = () => {
  if (b.dataset.v === 'me' && mine) Object.assign(st, mine);
  else if (b.dataset.v === 'me') { st.price = Math.round(par.price); st.rent = Math.round(par.rent); }
  st.city = b.dataset.v; st.y = null; update();
};
for (const b of $$('#size button')) b.onclick = () => { st.size = +b.dataset.v; update(); };
for (const b of $$('#zones button')) b.onclick = () => { st.y = st.y === +b.dataset.y ? null : +b.dataset.y; update(); };
const field = (id, k, a, b) => {
  $(id).oninput = e => { const v = +e.target.value; if (v >= a && v <= b) { st[k] = v; update(); } };
  $(id).onblur = () => update(false);
};
field('#price', 'price', 20000, 5e6); field('#rent', 'rent', 50, 20000);
$('#yield').oninput = e => { const y = +e.target.value; if (st.city === 'me') st.rent = st.price * y / 1200; else st.y = y; update(); };
$('#invest').onchange = e => { st.invest = e.target.checked; update(); };
$('#sell').onchange = e => { st.sell = e.target.checked; update(); };
$('#crisis').onclick = () => { const on = st.home === 0 && st.etf === 8; st.home = on ? BASE.home : 0; st.etf = on ? BASE.etf : 8; update(); };
$('#reset').onclick = () => { Object.assign(st, start, { city: st.city === 'me' ? 'mi' : st.city, size: st.size, price: st.price, rent: st.rent }); update(); };
let timer = 0;
const stop = () => { clearInterval(timer); timer = 0; $('#play').classList.remove('on'); $('#play').setAttribute('aria-label', 'Fai passare gli anni'); };
$('#year').oninput = e => { stop(); st.year = +e.target.value; save(); draw(); };
$('#play').onclick = () => {
  if (timer) return stop();
  if (st.year >= YEARS) st.year = 1;
  draw(); $('#play').classList.add('on'); $('#play').setAttribute('aria-label', 'Ferma');
  timer = setInterval(() => { st.year++; draw(); if (st.year >= YEARS) stop(); }, 220);
};
const scrub = e => {
  if (e.type === 'pointermove' && e.pointerType !== 'mouse' && !e.buttons) return;
  const b = $('#lines').getBoundingClientRect(), y = clamp(Math.round((e.clientX - b.left - plot.L) / (plot.R - plot.L) * YEARS), 1, YEARS);
  if (y !== st.year) { stop(); st.year = y; save(); draw(); }
};
$('#lines').addEventListener('pointermove', scrub); $('#lines').addEventListener('pointerdown', scrub);
$('#theme').onclick = () => { const d = document.documentElement.classList.toggle('dark'); store.set('dark', d); themeBar(); };
const themeBar = () => { $('meta[name=theme-color]').content = document.documentElement.classList.contains('dark') ? '#0e1420' : '#e9eef6'; };
themeBar();
const full = $('#full');
full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
full.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; full.setAttribute('aria-pressed', on); full.title = on ? 'Esci da schermo intero' : 'Schermo intero'; full.setAttribute('aria-label', full.title); });

// ---------- video: loaded only when asked ----------
const CHAPTERS = [[0, 'I due gemelli'], [90, 'Perché i conti online sbagliano'], [180, 'Le regole del test'], [270, 'Roma e Napoli'], [360, 'Milano'], [495, 'Quando vince l\'affitto'], [600, 'La sua scelta ad Amsterdam'], [690, 'Cinque regole pratiche']];
const play = t => {
  if (!navigator.onLine) { netBar.scrollIntoView({ block: 'start' }); return; }
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/6Dza4FZDv0A?autoplay=1&playsinline=1&rel=0&start=${t}`;
  f.title = 'Video di Marco Casario'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  $('#player').replaceChildren(f); $('#player').scrollIntoView({ block: 'nearest' });
};
$('#watch').onclick = () => play(0);
$('#chapters').innerHTML = CHAPTERS.map(([t, n]) => `<li><button data-t="${t}"><span>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</span>${n}</button></li>`).join('');
$('#chapters').onclick = e => { const b = e.target.closest('button'); if (b) play(+b.dataset.t); };

// ---------- share ----------
const place = () => st.city === 'me' ? `Casa da ${short(par.price)}` : `${CITIES[st.city].name}, ${st.size} m²`;
async function buildRecap() {
  const W = 1080, H = 1080, css = getComputedStyle(document.documentElement);
  let svg = sceneSVG(1000, 640);
  svg = svg.replace(/var\((--\w+)\)/g, (_, n) => css.getPropertyValue(n).trim())
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="640" ')
    .replace(/(<svg[^>]*>)/, `$1<style>text{font-family:Archivo,Roboto,Arial,sans-serif;fill:${css.getPropertyValue('--text')}}.mu{fill:${css.getPropertyValue('--muted')}}</style>`);
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), F = 'Archivo, Roboto, Arial, sans-serif';
  const col = n => css.getPropertyValue(n).trim();
  g.fillStyle = col('--panel'); g.fillRect(0, 0, W, H);
  g.fillStyle = col('--sign'); g.fillRect(0, 0, W, 96); g.fillStyle = col('--signText'); g.font = `800 42px ${F}`; g.fillText('Due Gemelli: affitto o mutuo?', 40, 63);
  g.fillStyle = col('--text'); g.font = `800 58px ${F}`;
  let line = '', y = 180; for (const w of verdict().split(' ')) { if (g.measureText(line + w).width > W - 80) { g.fillText(line, 40, y); y += 64; line = ''; } line += w + ' '; } g.fillText(line, 40, y);
  g.fillStyle = col('--muted'); g.font = `400 30px ${F}`; g.fillText(`${place()}. ${details()}`, 40, 296, W - 80);
  g.drawImage(img, 40, 330, 1000, 640);
  g.font = `400 26px ${F}`; g.fillText(new URL('./', location.href).href.replace(/^https?:\/\/|[?#].*$/g, ''), 40, 1040, W - 80);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/png'));
}
const details = () => `Mutuo ${pct(st.rate)}, casa ${pct(st.home)}, ETF ${pct(st.etf)} l'anno`;
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
$('#share').onpointerdown = () => { recap = buildRecap(); recap.catch(() => {}); };
let recap = null;
$('#share').onclick = share;
async function share() {
  stop();
  const url = link(), text = `Affitto o mutuo? ${place()}. ${verdict()}. Prova con i tuoi numeri: ${url}`;
  const blob = await (recap || buildRecap()).catch(() => null); recap = null;
  const file = blob && new File([blob], 'due-gemelli.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text, url);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Due Gemelli', text, url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text, url);
}
function sharePanel(file, text, url) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Condividi');
  d.innerHTML = `<header><h2>Condividi</h2><button type="button" data-a="close" aria-label="Chiudi">✕</button></header>
    ${src ? `<img src="${src}" alt="Immagine da condividere">` : ''}<textarea readonly rows="4" aria-label="Testo da condividere"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copia immagine</button>' : ''}<button type="button" data-a="txt">Copia testo e link</button>${src ? '<button type="button" data-a="save">Scarica immagine</button>' : ''}${navigator.share ? '<button type="button" data-a="more">Altro…</button>' : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Immagine copiata: incollala nella chat.'); } catch { save(); say('Qui non si può copiare: l\'immagine è stata scaricata.'); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Testo e link copiati.'); } catch { box.select(); say('Testo selezionato: premi Ctrl+C.'); }
    if (a === 'save') { save(); say('Immagine scaricata.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Due Gemelli', text, url }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

restore(); readHash(); update(false);
addEventListener('hashchange', () => { readHash(); update(false); });
const ro = new ResizeObserver(() => draw()); ro.observe($('#scene')); ro.observe($('#lines'));
window.appStarted = true;
