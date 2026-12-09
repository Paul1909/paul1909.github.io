import { COUNTRY_DATA } from './countries.js';
import { MAP_W, MAP_H, SPHERE, GRATICULE, SHAPES, DOTS } from './world.js';
import * as M from './money.js';
import { WEALTH_DIST, INCOME_DIST, HOME_CUR, RATE22_EUR } from './you-data.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'where-is-all-the-money';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');

// ---------- connection ----------
const netBar = $('#net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', () => { showNet(); refreshLive(); });
addEventListener('offline', showNet); showNet();

async function getJSON(url, { ttl = 10 * 60e3, timeout = 10e3, keep = true } = {}) {
  const key = 'cache:' + url, hit = store.get(key);
  if (hit && Date.now() - hit.t < ttl) return hit.d;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeout) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const d = await res.json();
    if (keep) store.set(key, { t: Date.now(), d });
    return d;
  } catch (e) {
    if (hit) return hit.d;
    throw e;
  }
}

// ---------- currency ----------
const CURS = ['USD', 'EUR', 'CHF', 'GBP', 'JPY'];
const SYM = { USD: '$', EUR: '€', CHF: 'CHF ', GBP: '£', JPY: '¥' };
let fx = store.get('fx', null);                 // { date, rates: { EUR: 0.9, ... } } per 1 USD
let cur = store.get('cur', 'USD');
if (cur !== 'USD' && !fx?.rates?.[cur]) cur = 'USD';
const conv = usd => cur === 'USD' ? usd : usd * fx.rates[cur];

// ---------- number formatting ----------
const UNITS = [[1e15, 'quadrillion', 'Q'], [1e12, 'trillion', 'T'], [1e9, 'billion', 'B'], [1e6, 'million', 'M']];
function num(n) {
  const a = Math.abs(n);
  const dec = a < 10 ? 2 : a < 1000 ? 1 : 0;
  return n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: dec });
}
function fmtRaw(v, short) {   // v already in display currency
  for (const [u, w, s] of UNITS) if (Math.abs(v) >= u) return num(v / u) + (short ? s : ' ' + w);
  return Math.round(v).toLocaleString('en-US');
}
const money = (usd, short = false) => SYM[cur] + fmtRaw(conv(usd), short);
const plain = (n, short = false) => fmtRaw(n, short);
const pct = (x, d = 1) => (x * 100).toLocaleString('en-US', { maximumFractionDigits: d }) + '%';
const digits = usd => SYM[cur] + Math.round(conv(usd)).toLocaleString('en-US');
const flag = iso2 => iso2 ? `<span class="cc">${iso2}</span>` : '';
// Real flag images for the richest people (flag-icons, MIT), bundled so they work offline
const pflag = (iso2, cls = 'flag') => `<img class="${cls}" src="flags/${iso2.toLowerCase()}.${['ES', 'MX'].includes(iso2) ? 'png' : 'svg'}" alt="" width="22" height="16">`;
// Line icons (24×24, stroke = currentColor)
const IC = {
  coins: '<circle cx="9" cy="9" r="6"/><path d="M15.9 10.4a6 6 0 1 1-5.5 5.5"/><path d="M9 6.5v5M7.5 8h3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  down: '<path d="M3 6l7 7 4-4 7 7"/><path d="M15 16h6v-6"/>',
  up: '<path d="M3 18l7-7 4 4 7-7"/><path d="M15 8h6v6"/>',
  scale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-2.5 6a2.5 2.5 0 0 0 5 0zM20 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  doc: '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  note: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
  factory: '<path d="M3 21V10l6 4v-4l6 4V5h5v16z"/><path d="M7 17h2M12 17h2"/>',
  gold: '<path d="M2.5 20l2-5.5h6l2 5.5zM11.5 20l2-5.5h6l2 5.5zM7 14.5l2-5.5h6l2 5.5z"/>',
  diamond: '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M12 21L8 9l2-6M12 21l4-12-2-6"/>',
  cash: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v4c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 10v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4M5 14v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"/>',
  crypto: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M9.5 8h4a2 2 0 0 1 0 4h-4zm0 4h4.5a2 2 0 0 1 0 4H9.5zM11 6.5V8M11 16v1.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  stack: '<rect x="4" y="15" width="16" height="5" rx="1"/><rect x="4" y="9.5" width="16" height="5" rx="1"/><rect x="4" y="4" width="16" height="5" rx="1"/>',
  pie: '<path d="M12 3v9h9a9 9 0 1 1-9-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  me: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.6 18.3a6.2 6.2 0 0 1 10.8 0"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
};
const icon = (k, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ''}</svg>`;

// ---------- data ----------
const COUNTRIES = COUNTRY_DATA.countries.map(([iso3, iso2, name, gdpM, year, pop, debtPct]) => {
  const gdp = gdpM * 1e6;
  return { iso3, iso2, name, gdp, year, pop, debtPct, debt: debtPct == null ? null : gdp * debtPct / 100 };
});
const BY_ISO = Object.fromEntries(COUNTRIES.map(c => [c.iso3, c]));
const WORLD_GDP = COUNTRY_DATA.world.gdp, WORLD_POP = COUNTRY_DATA.world.pop;
const WAVG = Object.fromEntries(M.WEALTH_AVG), WMED = Object.fromEntries(M.WEALTH_MEDIAN);
const PEOPLE = M.PEOPLE.map(([name, bn, src, iso2], i) => ({ name, value: bn * 1e9, src, iso2, rank: i + 1 }));
const COMPANIES = M.COMPANIES.map(([name, bn, iso2], i) => ({ name, value: bn * 1e9, iso2, rank: i + 1 }));
const countryName = iso2 => COUNTRIES.find(c => c.iso2 === iso2)?.name || iso2;
const ADULTS = M.PYRAMID.reduce((s, b) => s + b.adults, 0);
const WEALTH = M.POOLS[0].value;

// ---------- live values (gold price, crypto market cap, exchange rates) ----------
const OZ_PER_TONNE = 32150.7466;
let live = store.get('live', { gold: null, crypto: null, goldT: 0, cryptoT: 0 });
const goldPrice = () => live.gold || M.GOLD_PRICE_FALLBACK;
function poolValue(p) {
  if (p.live === 'gold') return M.GOLD_TONNES * OZ_PER_TONNE * goldPrice();
  if (p.live === 'crypto') return live.crypto || M.CRYPTO_FALLBACK;
  return p.value;
}
const pools = () => M.POOLS.map(p => ({ ...p, value: poolValue(p) })).sort((a, b) => b.value - a.value);

async function refreshLive() {
  const jobs = [
    getJSON('https://api.gold-api.com/price/XAU').then(d => {
      const p = +d?.price; if (p > 300 && p < 50000) { live.gold = p; live.goldT = Date.now(); }
    }),
    getJSON('https://api.coingecko.com/api/v3/global').then(d => {
      const c = +d?.data?.total_market_cap?.usd; if (c > 1e11 && c < 1e14) { live.crypto = c; live.cryptoT = Date.now(); }
    }),
    getJSON('https://api.frankfurter.dev/v1/latest?base=USD', { ttl: 6 * 3600e3 }).then(d => {
      if (d?.rates?.EUR) { fx = { date: d.date, rates: d.rates }; store.set('fx', fx); }
    }),
  ];
  const before = JSON.stringify([live, fx]);
  await Promise.allSettled(jobs);
  store.set('live', live);
  if (JSON.stringify([live, fx]) !== before) { dirtyAll(); render(tab); }
}
const liveAge = t => t ? new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'never';

// ---------- entities (anything you can compare) ----------
function entity(id) {
  const [k, v] = id.split(':');
  if (k === 'g') { const p = M.POOLS.find(p => p.id === v); return p && { id, name: p.name, sub: p.short, icon: icon(p.icon), value: poolValue(p), perYear: p.perYear, kind: 'Global pile' }; }
  if (k === 'c') { const c = BY_ISO[v]; return c && { id, name: c.name, sub: `GDP, ${c.year} (per year)`, icon: flag(c.iso2), value: c.gdp, perYear: true, kind: 'Country' }; }
  if (k === 'd') { const c = BY_ISO[v]; return c?.debt && { id, name: c.name + ' government debt', sub: `${c.debtPct}% of GDP`, icon: flag(c.iso2), value: c.debt, kind: 'Debt' }; }
  if (k === 'p') { const p = PEOPLE[+v]; return p && { id, name: p.name, sub: `#${p.rank} richest · ${p.src}`, icon: pflag(p.iso2), value: p.value, kind: 'Person' }; }
  if (k === 'me') { const v2 = v === 'w' ? youWorthUSD() : youIncomeUSD(); return v2 > 0 && { id, name: v === 'w' ? 'My net worth' : 'My yearly income', sub: v === 'w' ? 'what you own minus what you owe' : 'before tax', icon: icon('me'), value: v2, perYear: v === 'i', kind: 'You' }; }
  if (k === 'k') { const c = COMPANIES[+v]; return c && { id, name: c.name, sub: `#${c.rank} company · market value`, icon: icon('building'), value: c.value, kind: 'Company' }; }
  return null;
}
function allEntities() {
  return [
    entity('me:w'), entity('me:i'),
    ...M.POOLS.map(p => entity('g:' + p.id)),
    ...PEOPLE.map((_, i) => entity('p:' + i)),
    ...COMPANIES.map((_, i) => entity('k:' + i)),
    ...COUNTRIES.map(c => entity('c:' + c.iso3)),
    ...COUNTRIES.filter(c => c.debt).map(c => entity('d:' + c.iso3)),
  ].filter(Boolean);
}
// "Bigger than the GDP of N countries" helpers
const smallerCountries = v => COUNTRIES.filter(c => c.gdp < v).length;
const biggestBelow = v => COUNTRIES.filter(c => c.gdp < v).sort((a, b) => b.gdp - a.gdp)[0];

// $100-bill physics: 1 g and 0.11 mm per note
function billFacts(usd) {
  const notes = usd / 100, grams = notes, mm = notes * 0.11;
  const weight = grams >= 1e6 ? plain(grams / 1e6) + ' tonnes' : grams >= 1000 ? plain(grams / 1000) + ' kg' : Math.round(grams) + ' g';
  const km = mm / 1e6;
  const height = km >= 1 ? plain(km) + ' km' : plain(mm / 1000) + ' m';
  let likeH = '';
  if (km > 384400 * 0.5) likeH = `${num(km / 384400)}× the way to the Moon`;
  else if (km > 20000) likeH = `${num(km / 40075)}× around the Earth`;
  else if (km > 408) likeH = `${num(km / 408)}× as high as the Space Station flies`;
  else if (km > 8.849) likeH = `${num(km / 8.849)}× Mount Everest`;
  else if (mm / 1000 > 330) likeH = `${num(mm / 1000 / 330)}× the Eiffel Tower`;
  const days = conv(usd) / 1e6, years = days / 365.25;
  const spend = years >= 1 ? plain(years) + ' years' : Math.round(days) + ' days';
  return { notes: plain(notes), weight, height, likeH, spend, perPerson: usd / WORLD_POP };
}

// ---------- tabs ----------
const VIEWS = { total: renderTotal, map: renderMap, people: renderPeople, companies: renderCompanies, debt: renderDebt, compare: renderCompare, you: renderYou };
const dirty = new Set(Object.keys(VIEWS));
const dirtyAll = () => Object.keys(VIEWS).forEach(k => dirty.add(k));
let tab = store.get('tab', 'total'); if (!VIEWS[tab]) tab = 'total';
function render(t) { if (dirty.has(t)) { VIEWS[t](); dirty.delete(t); } }
function show(t, { scroll = true } = {}) {
  tab = t; store.set('tab', t);
  for (const k of Object.keys(VIEWS)) $('#v-' + k).hidden = k !== t;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  render(t);
  if (scroll) $('#main').scrollTop = 0;
  rainActive(t === 'total');
}
const TAB_ICONS = { total: 'coins', map: 'globe', people: 'user', companies: 'building', debt: 'down', compare: 'scale', you: 'me' };
document.querySelectorAll('#tabs [data-tab]').forEach(b => { b.querySelector('b').innerHTML = icon(TAB_ICONS[b.dataset.tab]); });
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.tab); });

// ---------- sheet (bottom panel) ----------
const sheet = $('#sheet'), sheetBody = $('#sheetBody');
function openSheet(html, onMount) {
  sheetBody.innerHTML = html; sheet.hidden = false;
  sheet.querySelector('.in').scrollTop = 0;
  if (!history.state?.sheet) history.pushState({ sheet: 1 }, '');
  onMount?.(sheetBody);
}
function closeSheet(fromPop) {
  if (sheet.hidden) return;
  sheet.hidden = true; sheetBody.innerHTML = '';
  if (!fromPop && history.state?.sheet) history.back();
}
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close]')) closeSheet(); });
addEventListener('popstate', () => closeSheet(true));

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2200);
}

// Generic click wiring: any element with data-open="country:CHE" etc.
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { const [k, v] = o.dataset.open.split(':'); OPEN[k]?.(v); return; }
  const c = e.target.closest('[data-cmp]'); if (c) { toCompare(c.dataset.cmp); return; }
});
const OPEN = {
  country: iso => openCountry(iso), person: i => openPerson(+i), company: i => openCompany(+i), pool: id => openPool(id),
  sources: () => openSources(), currency: () => openCurrency(),
};

// ================= TOTAL =================
let openedAt = performance.now();
const WEALTH_GROWTH = WEALTH - WEALTH / 1.108;   // $ added in 2025 (+10.8%)
const YEAR_S = 365.25 * 24 * 3600;
function renderTotal() {
  const ps = pools(), billions = M.POOLS.find(p => p.id === 'billionaires').value;
  const top = M.PYRAMID[0], bottom = M.PYRAMID[3];
  $('#v-total').innerHTML = `
    <div class="hero">
      <canvas id="rain"></canvas>
      <div class="label">All the money on Earth</div>
      <div class="big">${money(WEALTH)}</div>
      <div class="digits">${digits(WEALTH)}</div>
      <p>Everything every person owns: homes, land, shares, pensions, savings and cash, minus what they owe. Only <b>${money(M.POOLS.find(p => p.id === 'money').value)}</b> of it is actual money in cash and bank accounts.</p>
      <div class="tick">Since you opened this app the world got <b id="tickW">${SYM[cur]}0</b> richer</div>
    </div>
    <div class="stats">
      <div class="stat"><b>${money(WEALTH / WORLD_POP)}</b><span>for every person on Earth, if it were shared equally</span></div>
      <div class="stat"><b>${pct(top.wealth / WEALTH, 0)}</b><span>of it is owned by the ${pct(top.adults / ADULTS)} of adults who are millionaires</span></div>
      <div class="stat"><b>${pct(bottom.adults / ADULTS, 0)}</b><span>of adults own less than ${SYM[cur]}${fmtRaw(conv(10000))} each</span></div>
      <div class="stat"><b>${pct(M.US_SHARE, 0)}</b><span>of all personal wealth is in the United States</span></div>
    </div>

    <h2>Show me the money<small>Each square's area is its value. They overlap (your home is in "real estate" and in "everything people own"), so don't add them up. Tap one.</small></h2>
    <div class="card" style="padding:10px">
      <div class="squares" id="squares">${squaresSVG(ps)}</div>
      <div class="legend">${ps.map(p => `<button class="leg" data-open="pool:${p.id}" data-id="${p.id}"><i style="background:${p.color};color:${inkOn(p.color)}">${icon(p.icon)}</i>
        <span>${esc(p.name)}${p.live ? ` <small><span class="live-dot ${(p.live === 'gold' ? live.goldT : live.cryptoT) ? '' : 'off'}"></span>${(p.live === 'gold' ? live.goldT : live.cryptoT) ? 'live price' : 'last known price'}</small>` : `<small>${esc(p.src)}</small>`}</span>
        <em>${money(p.value, true)}${p.perYear ? '/yr' : ''}</em></button>`).join('')}</div>
    </div>

    <h2>Who owns it?<small>The world's ${plain(ADULTS)} adults split into four groups by how much they own (UBS Global Wealth Report 2026).</small></h2>
    <div class="card">
      ${pyramidHTML()}
      <p class="note" style="margin-top:12px">At the very top, <b>${M.BILLIONAIRE_COUNT.toLocaleString('en-US')} billionaires</b> own <b>${money(billions)}</b> between them: ${pct(billions / WEALTH)} of everything, held by about 1 in ${plain(ADULTS / M.BILLIONAIRE_COUNT)} adults.</p>
      <button class="btn small" onclick="document.querySelector('[data-tab=people]').click()">See the richest people ${icon('arrow')}</button>
    </div>

    <h2>Where is it?</h2>
    <div class="list">
      ${[['globe', 'Countries', 'GDP, wealth per adult and debt on a world map', 'map'], ['user', 'People', 'The 30 richest people alive', 'people'],
         ['building', 'Companies', 'The 40 most valuable companies', 'companies'], ['down', 'Debt', `${money(M.POOLS.find(p => p.id === 'debt').value)} owed, and by whom`, 'debt'],
         ['scale', 'Compare', 'Elon Musk vs Switzerland? Apple vs Germany? Try it', 'compare'],
         ['me', 'You', 'How rich are you compared with your country and the world?', 'you']]
        .map(([i, t, d, k]) => `<button class="item" onclick="document.querySelector('[data-tab=${k}]').click()"><span class="rk ico">${icon(i)}</span><span class="nm">${t}<small>${d}</small></span><span class="val">${icon('arrow')}</span></button>`).join('')}
    </div>
    <footer>
      <p class="note">Snapshot of ${M.SNAPSHOT_DATE}. Gold, crypto and exchange rates update live.</p>
      <button class="btn small" data-open="sources:">ⓘ Sources &amp; notes</button>
    </footer>`;
  const sq = $('#squares');
  sq.addEventListener('click', e => { const r = e.target.closest('[data-id]'); if (r) openPool(r.dataset.id); });
  startRain();
}

function inkOn(hex) { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255); return (.2126 * r + .7152 * g + .0722 * b) > .55 ? '#0b2e1b' : '#fff'; }
function squaresSVG(ps) {
  const S = 1000, max = ps[0].value;
  const sides = ps.map(p => S * Math.sqrt(p.value / max));
  let out = `<svg viewBox="0 0 ${S} ${S}" role="img" aria-label="Squares sized by value">
    <defs><pattern id="bill" width="64" height="30" patternUnits="userSpaceOnUse">
      <rect x="3" y="3" width="58" height="24" rx="3" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
      <ellipse cx="32" cy="15" rx="7" ry="8" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></pattern></defs>`;
  ps.forEach((p, i) => {
    const s = sides[i], y = S - s, next = sides[i + 1] ?? 0;
    out += `<rect class="sq" data-id="${p.id}" x="0" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="${p.color}" stroke="#fff" stroke-width="4"/>
      <rect data-id="${p.id}" x="0" y="${y.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="url(#bill)" pointer-events="none"/>`;
    if (s - next > 46) {
      const fs = Math.min(40, Math.max(24, (s - next) * 0.4));
      out += `<text x="${(s - 14).toFixed(1)}" y="${(y + fs + 8).toFixed(1)}" text-anchor="end" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="${fs.toFixed(0)}" fill="${inkOn(p.color)}" pointer-events="none">${esc(p.short)} ${money(p.value, true)}</text>`;
    }
  });
  return out + '</svg>';
}

function pyramidHTML() {
  // "If the world were 100 adults sharing $100": one row per wealth group, people bar vs money bar on the same 0-100 scale
  const names = ['Millionaires', 'Comfortable', 'Getting by', 'Almost nothing'];
  const bands = ['own over $1 million each', 'own $100,000 to $1 million each', 'own $10,000 to $100,000 each', 'own under $10,000 each'];
  return `<p class="own-intro">Imagine the world as <b>100 adults</b> sharing <b>$100</b>:</p>` + M.PYRAMID.map((b, i) => {
    const ppl = b.adults / ADULTS * 100, cash = b.wealth / WEALTH * 100;
    const p1 = ppl < 10 ? ppl.toFixed(1).replace('.0', '') : Math.round(ppl);
    return `<div class="own">
      <div class="own-h"><b>${names[i]}</b><span>${bands[i]}</span></div>
      <div class="own-row"><span class="own-bar ppl"><i style="width:${Math.max(ppl, .8).toFixed(1)}%"></i></span><span class="own-t">${p1} of the 100 adults</span></div>
      <div class="own-row"><span class="own-bar cash"><i style="width:${Math.max(cash, .8).toFixed(1)}%"></i></span><span class="own-t"><b>own $${cash.toFixed(cash < 1 ? 2 : 0)}</b> of the $100</span></div>
    </div>`;
  }).join('') + `<p class="note">Real numbers: ${M.PYRAMID.map((b, i) => `${names[i].toLowerCase()}, ${plain(b.adults)} adults with ${money(b.wealth, true)}`).join('; ')}. Amounts are US$ (UBS, end of 2025).</p>`;
}

// money rain behind the hero
let rainOn = false, rainRAF = 0, bills = [];
function startRain() {
  const cv = $('#rain'); if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = r.width * dpr; cv.height = r.height * dpr;
  bills = Array.from({ length: 16 }, () => ({ x: Math.random() * r.width, y: Math.random() * r.height - r.height, v: 18 + Math.random() * 30, a: Math.random() * 6, s: .6 + Math.random() * .6 }));
  rainActive(tab === 'total');
}
function rainActive(on) {
  rainOn = on && !document.hidden;
  cancelAnimationFrame(rainRAF);
  if (!rainOn) return;
  let last = performance.now();
  const step = now => {
    const cv = $('#rain'); if (!cv || !rainOn) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const ctx = cv.getContext('2d'), dpr = cv.width / (cv.clientWidth || 1), H = cv.clientHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cv.clientWidth, H);
    for (const b of bills) {
      b.y += b.v * dt; b.a += dt * 1.3;
      if (b.y > H + 20) { b.y = -20; b.x = Math.random() * cv.clientWidth; }
      ctx.save(); ctx.translate(b.x + Math.sin(b.a) * 8, b.y); ctx.rotate(Math.sin(b.a * .8) * .5); ctx.scale(b.s, b.s * (.6 + .4 * Math.abs(Math.cos(b.a))));
      ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-16, -8, 32, 16);
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1; ctx.strokeRect(-13, -5.5, 26, 11);
      ctx.restore();
    }
    // tickers piggyback on the same frame loop
    tickers();
    rainRAF = requestAnimationFrame(step);
  };
  rainRAF = requestAnimationFrame(step);
}
function tickers() {
  const s = (performance.now() - openedAt) / 1000;
  const w = $('#tickW'); if (w) w.textContent = digits(WEALTH_GROWTH / YEAR_S * s);
  const d = $('#tickD'); if (d) d.textContent = digits(M.DEBT_GROWTH_PER_YEAR / YEAR_S * s);
}
setInterval(() => { if (!rainOn && !document.hidden) tickers(); }, 200);
document.addEventListener('visibilitychange', () => rainActive(tab === 'total'));

function openPool(id) {
  const p = pools().find(p => p.id === id); if (!p) return;
  const b = billFacts(p.value);
  const liveT = p.live === 'gold' ? live.goldT : p.live === 'crypto' ? live.cryptoT : 0;
  openSheet(`
    <p class="sheet-title">${icon(p.icon)} ${esc(p.name)}</p>
    <div class="sheet-big">${money(p.value)}${p.perYear ? ' <small style="font-size:16px">per year</small>' : ''}</div>
    <div class="note mono">${digits(p.value)}</div>
    <p>${esc(p.what)}</p>
    ${p.live === 'gold' ? `<p class="note">${M.GOLD_TONNES.toLocaleString('en-US')} tonnes × ${money(goldPrice())} per troy ounce${live.goldT ? ` (live, ${liveAge(live.goldT)})` : ' (last known price)'}.</p>` : ''}
    <div class="facts">
      <div class="fact">${icon('user')}<span>${money(b.perPerson)} for every person on Earth</span></div>
      <div class="fact">${icon('globe')}<span>${pct(p.value / WEALTH)} the size of everything people own</span></div>
      <div class="fact">${icon('stack')}<span>In US $100 bills: ${b.notes} notes weighing ${b.weight}, a stack ${b.height} high${b.likeH ? ` (${b.likeH})` : ''}</span></div>
    </div>
    <p class="note">Source: ${esc(p.src)}${liveT ? `, updated ${liveAge(liveT)}` : ''}</p>
    <div class="row"><button class="btn gold" data-cmp="g:${p.id}">${icon('scale')} Compare</button><button class="btn" data-close>Close</button></div>`);
}

function openSources() {
  openSheet(`<p class="sheet-title">Sources &amp; notes</p>
    <p class="note">Snapshot collected ${M.SNAPSHOT_DATE}. Fortunes and market values move every day, so treat these as close estimates.</p>
    <div class="kv">
      <span><span class="live-dot ${live.goldT ? '' : 'off'}"></span>Gold price</span><span>${money(goldPrice())}/oz · ${liveAge(live.goldT)}</span>
      <span><span class="live-dot ${live.cryptoT ? '' : 'off'}"></span>Crypto market</span><span>${money(live.crypto || M.CRYPTO_FALLBACK, true)} · ${liveAge(live.cryptoT)}</span>
      <span><span class="live-dot ${fx ? '' : 'off'}"></span>Exchange rates</span><span>${fx ? 'ECB ' + esc(fx.date) : 'not loaded'}</span>
    </div>
    <ul class="note" style="padding-left:18px">${M.SOURCES.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
    <p class="note">Notes: country GDP is in current US dollars at market exchange rates. Government debt = IMF debt-to-GDP ratio × World Bank GDP, both for 2025. Wealth per adult covers the 30 richest markets in the UBS report. Billionaire fortunes: Forbes real-time list. The big piles overlap and use different years, so they are not meant to be added up.</p>
    <p class="note">Map: Natural Earth via world-atlas (public domain). Flags: flag-icons (MIT). Data licences: World Bank CC BY 4.0.</p>
    <button class="btn" data-close>Close</button>`);
}

function openCurrency() {
  if (!fx) { toast(navigator.onLine ? 'Loading exchange rates…' : 'Exchange rates need an internet connection'); refreshLive(); return; }
  openSheet(`<p class="sheet-title">Show amounts in</p>
    <div class="list" style="margin:12px 0">${CURS.map(c => `<button class="item" data-cur="${c}"><span class="rk">${c === cur ? icon('check') : ''}</span><span class="nm">${c}<small>${c === 'USD' ? 'US dollar' : `1 USD = ${fx.rates[c]} ${c}`}</small></span><span class="val">${SYM[c].trim()}</span></button>`).join('')}</div>
    <p class="note">European Central Bank reference rates of ${esc(fx.date)}, via Frankfurter. The "$100 bill" facts always use US dollar bills.</p>`,
    el => el.addEventListener('click', e => {
      const b = e.target.closest('[data-cur]'); if (!b) return;
      cur = b.dataset.cur; store.set('cur', cur); $('#cur').textContent = cur; closeSheet(); dirtyAll(); render(tab);
    }));
}
$('#cur').textContent = cur;
$('#cur').addEventListener('click', openCurrency);

// ================= COUNTRIES / MAP =================
const METRICS = {
  gdp: { label: 'GDP', get: c => c.gdp, money: true, scheme: 'g', desc: 'What each country produces in a year (2025)' },
  gdppc: { label: 'GDP per person', get: c => c.pop ? c.gdp / c.pop : null, money: true, scheme: 'g', desc: 'Yearly output divided by population (2025)' },
  wavg: { label: 'Wealth per adult', get: c => WAVG[c.iso3], money: true, scheme: 'g', desc: 'Average net wealth per adult, top 30 markets (UBS, end of 2025)' },
  wmed: { label: 'Typical (median) wealth', get: c => WMED[c.iso3], money: true, scheme: 'g', desc: 'Half of adults own more, half less. Top 30 markets (UBS, end of 2025)' },
  debt: { label: 'Government debt', get: c => c.debt, money: true, scheme: 'r', desc: 'What each government owes (IMF ratio × GDP, 2025)' },
  debtpct: { label: 'Debt % of GDP', get: c => c.debtPct, pct: true, lin: true, scheme: 'r', desc: 'Government debt compared with one year of output (IMF, 2025)' },
};
const SCHEMES = { g: ['#dcf3e4', '#8fd9ab', '#22a35a', '#0a5530'], r: ['#fde4e0', '#f7a097', '#e5483a', '#8a1e15'] };
let metric = store.get('metric', 'gdp'); if (!METRICS[metric]) metric = 'gdp';
let selIso = null, showAll = false, query = '';
const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * t).toString(16).padStart(2, '0')).join(''); };
function colorFor(v, lo, hi, m) {
  if (v == null || !(v > 0)) return '#e4ebe6';
  let t = m.lin ? (Math.min(v, hi) - lo) / (hi - lo) : (Math.log(v) - Math.log(lo)) / (Math.log(hi) - Math.log(lo));
  t = Math.max(0, Math.min(1, t)) * 3;
  const s = SCHEMES[m.scheme], i = Math.min(2, Math.floor(t));
  return mix(s[i], s[i + 1], t - i);
}
const metricVal = (m, v) => v == null ? '—' : m.pct ? v.toFixed(0) + '%' : money(v, true);
function metricRange(m) {
  const vals = COUNTRIES.map(m.get).filter(v => v > 0).sort((a, b) => a - b);
  if (m.lin) return [0, 200];
  return [vals[Math.floor(vals.length * .02)] || vals[0], vals[vals.length - 1]];
}

function renderMap() {
  const m = METRICS[metric], [lo, hi] = metricRange(m);
  const paths = Object.entries(SHAPES).map(([iso, d]) => `<path class="c${iso === selIso ? ' sel' : ''}" data-iso="${iso}" d="${d}" fill="${colorFor(BY_ISO[iso] && m.get(BY_ISO[iso]), lo, hi, m)}"/>`).join('');
  const dots = Object.entries(DOTS).filter(([iso]) => BY_ISO[iso]).map(([iso, [x, y]]) => `<circle class="d${iso === selIso ? ' sel' : ''}" data-iso="${iso}" cx="${x}" cy="${y}" r="3.4" fill="${colorFor(m.get(BY_ISO[iso]), lo, hi, m)}"/>`).join('');
  $('#v-map').innerHTML = `
    <div class="scrollx" id="metrics">${Object.entries(METRICS).map(([k, x]) => `<button class="chip${k === metric ? ' on' : ''}" data-m="${k}">${x.label}</button>`).join('')}</div>
    <div class="mapbox" id="mapbox">
      <svg viewBox="0 0 ${MAP_W} ${MAP_H}" id="mapsvg"><g id="mapg">
        <path d="${SPHERE}" fill="#f1f7f3"/><path d="${GRATICULE}" fill="none" stroke="#dbe9df" stroke-width=".6" vector-effect="non-scaling-stroke"/>
        ${paths}${dots}</g></svg>
      <div class="zoom"><button data-z="1.6" aria-label="Zoom in">+</button><button data-z="0.625" aria-label="Zoom out">−</button><button data-z="0" aria-label="Reset">⟲</button></div>
    </div>
    <div class="scale"><span>${metricVal(m, lo)}</span><i style="background:linear-gradient(90deg,${SCHEMES[m.scheme].join(',')})"></i><span>${metricVal(m, hi)}${m.lin ? '+' : ''}</span></div>
    <p class="note">${esc(m.desc)}. Tap a country, pinch to zoom.${metric.startsWith('w') ? ' Grey: not in the UBS top 30.' : ''}</p>
    <h2>${esc(m.label)} ranking</h2>
    <input class="search" id="q" placeholder="Search a country…" value="${esc(query)}" autocomplete="off">
    <div class="list" id="rank" style="margin-top:8px"></div>`;
  $('#metrics').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; metric = b.dataset.m; store.set('metric', metric); showAll = false; renderMap(); });
  $('#q').addEventListener('input', e => { query = e.target.value; renderRank(); });
  setupMapGestures();
  renderRank();
}
function renderRank() {
  const m = METRICS[metric];
  let rows = COUNTRIES.filter(c => m.get(c) != null).sort((a, b) => m.get(b) - m.get(a)).map((c, i) => ({ c, i }));
  const max = rows[0] ? m.get(rows[0].c) : 1;
  const q = query.trim().toLowerCase();
  if (q) rows = rows.filter(r => r.c.name.toLowerCase().includes(q));
  const shown = q || showAll ? rows : rows.slice(0, 20);
  const red = m.scheme === 'r';
  $('#rank').innerHTML = shown.map(({ c, i }) => `<button class="item${red ? ' debt' : ''}" data-open="country:${c.iso3}">
      <span class="rk">${i + 1}</span><span class="nm">${flag(c.iso2)} ${esc(c.name)}</span><span class="val">${metricVal(m, m.get(c))}</span>
      <span class="bar"><i style="width:${Math.max(.5, m.get(c) / max * 100).toFixed(1)}%"></i></span></button>`).join('')
    + (!q && !showAll && rows.length > 20 ? `<button class="btn" id="more">Show all ${rows.length}</button>` : '')
    + (!rows.length ? '<p class="note">No country matches.</p>' : '');
  $('#more')?.addEventListener('click', () => { showAll = true; renderRank(); });
}

// pan + pinch zoom on the map, tap to select
let view = { k: 1, x: 0, y: 0 };
function applyView() {
  view.k = Math.max(1, Math.min(14, view.k));
  view.x = Math.min(0, Math.max(MAP_W * (1 - view.k), view.x));
  view.y = Math.min(0, Math.max(MAP_H * (1 - view.k), view.y));
  $('#mapg')?.setAttribute('transform', `translate(${view.x.toFixed(1)} ${view.y.toFixed(1)}) scale(${view.k.toFixed(3)})`);
  const box = $('#mapbox'); if (box) box.style.touchAction = view.k > 1.01 ? 'none' : 'pan-y';   // let the page scroll until you zoom in
}
function zoomAt(f, cx, cy) { const k = Math.max(1, Math.min(14, view.k * f)); f = k / view.k; view.x = cx - (cx - view.x) * f; view.y = cy - (cy - view.y) * f; view.k = k; applyView(); }
function setupMapGestures() {
  const svg = $('#mapsvg'), box = $('#mapbox'); applyView();
  const toSvg = (x, y) => { const r = svg.getBoundingClientRect(); return [(x - r.left) * MAP_W / r.width, (y - r.top) * MAP_H / r.height]; };
  const pts = new Map(); let start = null, moved = 0, pinch = null;
  box.querySelector('.zoom').addEventListener('click', e => {
    const b = e.target.closest('[data-z]'); if (!b) return;
    if (b.dataset.z === '0') { view = { k: 1, x: 0, y: 0 }; applyView(); } else zoomAt(+b.dataset.z, MAP_W / 2, MAP_H / 2);
  });
  svg.addEventListener('pointerdown', e => {
    svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, t: performance.now(), target: e.target }; moved = 0; }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k: view.k, vx: view.x, vy: view.y, mid: toSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }; moved = 99; }
  });
  svg.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    const r = svg.getBoundingClientRect(), s = MAP_W / r.width;
    if (pts.size === 2 && pinch) {
      const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const k = Math.max(1, Math.min(14, pinch.k * d / pinch.d)), f = k / pinch.k;
      view.k = k; view.x = pinch.mid[0] - (pinch.mid[0] - pinch.vx) * f; view.y = pinch.mid[1] - (pinch.mid[1] - pinch.vy) * f; applyView();
    } else if (pts.size === 1 && start) {
      const dx = e.clientX - start.x, dy = e.clientY - start.y; moved = Math.max(moved, Math.hypot(dx, dy));
      if (moved > 6 && view.k > 1) { view.x = start.vx + dx * s; view.y = start.vy + dy * s; applyView(); }
    }
  });
  const end = e => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (pts.size === 0 && start) {
      if (moved < 8) { const iso = start.target?.dataset?.iso || document.elementFromPoint(e.clientX, e.clientY)?.dataset?.iso; if (iso && BY_ISO[iso]) selectCountry(iso, true); }
      start = null;
    }
  };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  svg.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = toSvg(e.clientX, e.clientY); zoomAt(e.deltaY < 0 ? 1.25 : .8, x, y); }, { passive: false });
  svg.addEventListener('dblclick', e => { const [x, y] = toSvg(e.clientX, e.clientY); zoomAt(2, x, y); });
}
function selectCountry(iso, open) {
  selIso = iso;
  document.querySelectorAll('#mapg .sel').forEach(n => n.classList.remove('sel'));
  const el = document.querySelector(`#mapg [data-iso="${iso}"]`);
  if (el) { el.classList.add('sel'); el.parentNode.appendChild(el); }
  if (open) openCountry(iso);
}

function openCountry(iso) {
  const c = BY_ISO[iso]; if (!c) return;
  const gdpRank = COUNTRIES.indexOf(c) + 1;
  const pc = c.pop ? c.gdp / c.pop : null;
  const pcRank = pc ? COUNTRIES.filter(x => x.pop && x.gdp / x.pop > pc).length + 1 : null;
  const richerPeople = PEOPLE.filter(p => p.value > c.gdp);
  const perSec = c.gdp / YEAR_S;
  openSheet(`
    <p class="sheet-title">${flag(c.iso2)} ${esc(c.name)}</p>
    <div class="sheet-big">${money(c.gdp)} <small style="font-size:15px;color:var(--dim)">GDP ${c.year}</small></div>
    <div class="kv">
      <span>Rank by GDP</span><span>#${gdpRank} of ${COUNTRIES.length}</span>
      <span>Share of world GDP</span><span>${pct(c.gdp / WORLD_GDP, 2)}</span>
      ${pc ? `<span>GDP per person</span><span>${money(pc)} (#${pcRank})</span>` : ''}
      ${c.pop ? `<span>Population</span><span>${plain(c.pop)}</span>` : ''}
      ${WAVG[iso] ? `<span>Wealth per adult (average)</span><span>${money(WAVG[iso])}</span>` : ''}
      ${WMED[iso] ? `<span>Wealth per adult (median)</span><span>${money(WMED[iso])}</span>` : ''}
      ${c.debt ? `<span>Government debt</span><span>${money(c.debt)}</span><span>Debt % of GDP</span><span>${c.debtPct}%</span>
      <span>Government debt per person</span><span>${c.pop ? money(c.debt / c.pop) : '—'}</span>` : ''}
    </div>
    <div class="facts">
      <div class="fact">${icon('clock')}<span>Produces about ${money(perSec)} every second</span></div>
      ${richerPeople.length ? `<div class="fact">${icon('diamond')}<span>${richerPeople.length === 1 ? esc(richerPeople[0].name) + ' alone owns' : `${richerPeople.length} people each own`} more than ${esc(c.name)} produces in a year${richerPeople.length > 1 ? `, starting with ${esc(richerPeople[0].name)}` : ''}</span></div>`
      : `<div class="fact">${icon('diamond')}<span>${esc(PEOPLE[0].name)}'s fortune equals ${pct(PEOPLE[0].value / c.gdp, 0)} of a year of ${esc(c.name)}'s output</span></div>`}
      ${WMED[iso] && WAVG[iso] ? `<div class="fact">${icon('pie')}<span>The average adult has ${num(WAVG[iso] / WMED[iso])}× what the typical (median) adult has: wealth is concentrated at the top</span></div>` : ''}
    </div>
    <div class="row" style="flex-wrap:wrap"><button class="btn gold" data-cmp="c:${iso}">${icon('scale')} Compare GDP</button>${c.debt ? `<button class="btn" data-cmp="d:${iso}">${icon('scale')} Compare debt</button>` : ''}<button class="btn" data-close>Close</button></div>
    <p class="note">GDP and population: World Bank${iso === 'TWN' ? ' (Taiwan: DGBAS)' : ''}. Debt: IMF, 2025.</p>`);
  if (tab === 'map') selectCountry(iso, false);
}

// ================= PEOPLE =================
function renderPeople() {
  const all = M.POOLS.find(p => p.id === 'billionaires').value;
  const top30 = PEOPLE.reduce((s, p) => s + p.value, 0), max = PEOPLE[0].value;
  const byCountry = {}; PEOPLE.forEach(p => { byCountry[p.iso2] = (byCountry[p.iso2] || 0) + 1; });
  $('#v-people').innerHTML = `
    <div class="hero" style="padding:18px 14px">
      <div class="label">The richest people on Earth</div>
      <div class="big" style="font-size:clamp(34px,11vw,52px)">${money(all)}</div>
      <p>owned by ${M.BILLIONAIRE_COUNT.toLocaleString('en-US')} billionaires. The 30 below hold ${money(top30)} of it (${pct(top30 / all, 0)}).</p>
    </div>
    <div class="stats">
      <div class="stat"><b>${money(PEOPLE[0].value, true)}</b><span>${esc(PEOPLE[0].name)} has more than the next ${richerThanNext()} people on this list combined</span></div>
      <div class="stat"><b>${byCountry.US}/30</b><span>live in the United States</span></div>
    </div>
    <h2>Top 30<small>${esc(M.PEOPLE_SRC)}. Tap a name.</small></h2>
    <div class="list">${PEOPLE.map((p, i) => `<button class="item" data-open="person:${i}"><span class="rk">${p.rank}</span>
      <span class="nm">${pflag(p.iso2)} ${esc(p.name)}<small>${esc(countryName(p.iso2))} · ${esc(p.src)}</small></span><span class="val">${money(p.value, true)}</span>
      <span class="bar"><i style="width:${(p.value / max * 100).toFixed(1)}%"></i></span></button>`).join('')}</div>`;
}
function richerThanNext() {
  let sum = 0, n = 0;
  for (const p of PEOPLE.slice(1)) { if (sum + p.value >= PEOPLE[0].value) break; sum += p.value; n++; }
  return n;
}
function fortuneFacts(v, name) {
  const b = billFacts(v), below = biggestBelow(v), n = smallerCountries(v);
  return `<div class="facts">
    <div class="fact">${icon('globe')}<span>More than the yearly GDP of ${n} of ${COUNTRIES.length} countries${below ? `, including ${flag(below.iso2)} ${esc(below.name)} (${money(below.gdp, true)})` : ''}</span></div>
    <div class="fact">${icon('bag')}<span>Spending ${SYM[cur].trim()} 1 million every single day, it would last ${b.spend}</span></div>
    <div class="fact">${icon('stack')}<span>In US $100 bills: ${b.weight}, a stack ${b.height} high${b.likeH ? ` (${b.likeH})` : ''}</span></div>
    <div class="fact">${icon('user')}<span>Shared with everyone on Earth: ${money(b.perPerson)} each</span></div>
    <div class="fact">${icon('pie')}<span>${pct(v / WEALTH, 2)} of all the wealth on Earth</span></div>
  </div>`;
}
function openPerson(i) {
  const p = PEOPLE[i]; if (!p) return;
  openSheet(`<p class="sheet-title">${pflag(p.iso2, 'flag big')}${esc(p.name)}</p>
    <div class="note">#${p.rank} richest · ${esc(countryName(p.iso2))} · ${esc(p.src)}</div>
    <div class="sheet-big">${money(p.value)}</div><div class="note mono">${digits(p.value)}</div>
    ${fortuneFacts(p.value, p.name)}
    <div class="row"><button class="btn gold" data-cmp="p:${i}">${icon('scale')} Compare</button><button class="btn" data-close>Close</button></div>
    <p class="note">Net worth: ${esc(M.PEOPLE_SRC)}. Fortunes move with share prices every day.</p>`);
}

// ================= COMPANIES =================
function renderCompanies() {
  const sum = COMPANIES.reduce((s, c) => s + c.value, 0), max = COMPANIES[0].value;
  const stocks = M.POOLS.find(p => p.id === 'stocks').value;
  const us = COMPANIES.filter(c => c.iso2 === 'US').length;
  $('#v-companies').innerHTML = `
    <div class="hero" style="padding:18px 14px">
      <div class="label">The most valuable companies</div>
      <div class="big" style="font-size:clamp(34px,11vw,52px)">${money(sum)}</div>
      <p>is what the 40 biggest companies are worth together: ${pct(sum / stocks, 0)} of every stock market on Earth (${money(stocks, true)}).</p>
    </div>
    <div class="stats">
      <div class="stat"><b>${money(max, true)}</b><span>${esc(COMPANIES[0].name)}, the most valuable company, is worth more than ${flag(biggestBelow(max)?.iso2)} ${esc(biggestBelow(max)?.name || '')}'s yearly GDP</span></div>
      <div class="stat"><b>${us}/40</b><span>are American</span></div>
    </div>
    <h2>Top 40 by market value<small>${esc(M.COMPANIES_SRC)}. Market value = share price × number of shares.</small></h2>
    <div class="list">${COMPANIES.map((c, i) => `<button class="item" data-open="company:${i}"><span class="rk">${c.rank}</span>
      <span class="nm">${esc(c.name)}<small>${flag(c.iso2)} ${esc(countryName(c.iso2))}</small></span><span class="val">${money(c.value, true)}</span>
      <span class="bar"><i style="width:${(c.value / max * 100).toFixed(1)}%"></i></span></button>`).join('')}</div>`;
}
function openCompany(i) {
  const c = COMPANIES[i]; if (!c) return;
  openSheet(`<p class="sheet-title">${esc(c.name)}</p>
    <div class="note">#${c.rank} most valuable company · ${flag(c.iso2)} ${esc(countryName(c.iso2))}</div>
    <div class="sheet-big">${money(c.value)}</div><div class="note mono">${digits(c.value)}</div>
    ${fortuneFacts(c.value, c.name)}
    <div class="row"><button class="btn gold" data-cmp="k:${i}">${icon('scale')} Compare</button><button class="btn" data-close>Close</button></div>
    <p class="note">${esc(M.COMPANIES_SRC)}.</p>`);
}

// ================= DEBT =================
let debtSort = store.get('debtSort', 'total');
function renderDebt() {
  const D = M.POOLS.find(p => p.id === 'debt').value;
  const secSum = M.DEBT_SECTORS.reduce((s, x) => s + x.value, 0);
  const govTotal = COUNTRIES.reduce((s, c) => s + (c.debt || 0), 0);
  $('#v-debt').innerHTML = `
    <div class="hero red">
      <div class="label">All the debt on Earth</div>
      <div class="big">${money(D)}</div>
      <div class="digits">${digits(D)}</div>
      <p>Everything owed by governments, companies, banks and households (IIF, mid-2026). That's ${num(D / WORLD_GDP)}× everything the world produces in a year.</p>
      <div class="tick red">New debt since you opened this app: <b id="tickD">${SYM[cur]}0</b></div>
    </div>
    <div class="stats">
      <div class="stat"><b>${money(D / WORLD_POP)}</b><span>owed per person on Earth</span></div>
      <div class="stat"><b>${money(M.DEBT_GROWTH_PER_YEAR / YEAR_S)}</b><span>of new debt every second (2026 pace)</span></div>
    </div>
    <h2>Who owes it?<small>Split at the end of 2025, when the total was ${money(secSum, true)} (IIF).</small></h2>
    <div class="card">
      <div class="sectors">${M.DEBT_SECTORS.map(s => `<div style="flex:${s.value};background:${s.color}"></div>`).join('')}</div>
      <div class="seckey">${M.DEBT_SECTORS.map(s => `<div><i style="background:${s.color}"></i><span>${s.name} <b class="mono">${money(s.value, true)}</b></span></div>`).join('')}</div>
      <p class="note">Who is it owed to? Mostly to all of us: every loan is someone's savings, pension fund or bank deposit. Debt is the other side of a lot of the world's wealth.</p>
    </div>
    <h2>Government debt by country<small>All governments together owe about ${money(govTotal, true)} (IMF ratios × GDP, 2025).</small></h2>
    <div class="scrollx" id="dsort">${[['total', 'Biggest'], ['pct', '% of GDP'], ['pp', 'Per person']].map(([k, l]) => `<button class="chip${k === debtSort ? ' on' : ''}" data-s="${k}">${l}</button>`).join('')}</div>
    <div class="list" id="dlist"></div>`;
  $('#dsort').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; debtSort = b.dataset.s; store.set('debtSort', debtSort); renderDebt(); });
  const get = { total: c => c.debt, pct: c => c.debtPct, pp: c => c.pop ? c.debt / c.pop : null }[debtSort];
  const show = { total: c => money(c.debt, true), pct: c => c.debtPct + '%', pp: c => money(c.debt / c.pop) }[debtSort];
  const rows = COUNTRIES.filter(c => c.debt && get(c) != null).sort((a, b) => get(b) - get(a)).slice(0, 25), max = get(rows[0]);
  $('#dlist').innerHTML = rows.map((c, i) => `<button class="item debt" data-open="country:${c.iso3}"><span class="rk">${i + 1}</span>
    <span class="nm">${flag(c.iso2)} ${esc(c.name)}<small>${debtSort === 'total' ? c.debtPct + '% of GDP' : money(c.debt, true) + ' in total'}</small></span><span class="val">${show(c)}</span>
    <span class="bar"><i style="width:${(get(c) / max * 100).toFixed(1)}%"></i></span></button>`).join('');
  tickers();
}

// ================= COMPARE =================
const PRESETS = [['p:0', 'c:CHE'], ['k:0', 'c:DEU'], ['g:debt', 'g:wealth'], ['g:gold', 'k:0'], ['p:0', 'g:cash'], ['d:USA', 'c:CHN'], ['g:crypto', 'k:2'], ['g:billionaires', 'c:USA']];
let cmp = store.get('cmp', { a: 'p:0', b: 'c:CHE', next: 'a' });
const hashCmp = location.hash.match(/cmp=([^,&]+),([^&]+)/);
if (hashCmp && entity(decodeURIComponent(hashCmp[1])) && entity(decodeURIComponent(hashCmp[2]))) { cmp = { a: decodeURIComponent(hashCmp[1]), b: decodeURIComponent(hashCmp[2]), next: 'a' }; tab = 'compare'; }
if (!entity(cmp.a)) cmp.a = 'p:0'; if (!entity(cmp.b)) cmp.b = 'c:CHE';
function toCompare(id) {
  if (!entity(id)) return;
  if (cmp.a !== id && cmp.b !== id) { cmp[cmp.next] = id; cmp.next = cmp.next === 'a' ? 'b' : 'a'; }
  store.set('cmp', cmp); closeSheet(); dirty.add('compare'); show('compare');
}
function verdict(A, B) {
  const r = A.value / B.value;
  if (r > .95 && r < 1.05) return { html: `<em>${esc(A.name)}</em> and <em>${esc(B.name)}</em> are about the same`, text: `${A.name} and ${B.name} are about the same`, r };
  const [big, small, x] = r >= 1 ? [A, B, r] : [B, A, 1 / r];
  const xs = x >= 100 ? Math.round(x).toLocaleString('en-US') : num(x);
  return { html: `<em>${esc(big.name)}</em> is <em>${xs}×</em> ${esc(small.name)}`, text: `${big.name} is ${xs}× ${small.name}`, r };
}
let recap = null;
function renderCompare() {
  const A = entity(cmp.a), B = entity(cmp.b), v = verdict(A, B);
  const big = Math.max(A.value, B.value);
  const side = x => Math.max(3, Math.sqrt(x.value / big) * 100);
  const fa = billFacts(A.value), fb = billFacts(B.value);
  const mixed = !!A.perYear !== !!B.perYear;
  $('#v-compare').innerHTML = `
    <h2 style="margin-top:4px">Compare anything<small>People, companies, countries and the world's big piles of money.</small></h2>
    <div class="pick">
      <button class="pickbtn a" data-pick="a"><small>${esc(A.kind)}</small><b>${A.icon} ${esc(A.name)}</b><span>${money(A.value, true)}${A.perYear ? '/yr' : ''}</span></button>
      <button class="swap" id="swap" aria-label="Swap">${icon('swap')}</button>
      <button class="pickbtn b" data-pick="b"><small>${esc(B.kind)}</small><b>${B.icon} ${esc(B.name)}</b><span>${money(B.value, true)}${B.perYear ? '/yr' : ''}</span></button>
    </div>
    <div class="verdict">${v.html}</div>
    <div class="duo" id="duo">
      <div class="A" style="width:${side(A) * .42}%;aspect-ratio:1"></div>
      <div class="B" style="width:${side(B) * .42}%;aspect-ratio:1"></div>
    </div>
    <div class="duo-lbl"><span class="la"><i></i>${esc(A.name)}</span><span class="lb"><i></i>${esc(B.name)}</span></div>
    <p class="note" style="text-align:center">Areas are to scale. Difference: ${money(Math.abs(A.value - B.value))}.</p>
    ${mixed ? `<p class="note card">Heads-up: GDP is earned <b>every year</b>, while fortunes and market values are piles that already exist. It's like comparing a salary with savings.</p>` : ''}
    <div class="card">
      <div class="bills">
        <span class="h"></span><span class="h a">${esc(A.name.slice(0, 18))}</span><span class="h b">${esc(B.name.slice(0, 18))}</span>
        <span>Value</span><span class="a">${money(A.value, true)}</span><span class="b">${money(B.value, true)}</span>
        <span>$100 bills</span><span class="a">${fa.notes}</span><span class="b">${fb.notes}</span>
        <span>Weight</span><span class="a">${fa.weight}</span><span class="b">${fb.weight}</span>
        <span>Stack height</span><span class="a">${fa.height}</span><span class="b">${fb.height}</span>
        <span>Per person on Earth</span><span class="a">${money(fa.perPerson)}</span><span class="b">${money(fb.perPerson)}</span>
        <span>Spending ${SYM[cur].trim()}1M a day lasts</span><span class="a">${fa.spend}</span><span class="b">${fb.spend}</span>
      </div>
    </div>
    <div class="row" style="justify-content:center;margin:12px 0"><button class="btn gold" id="shareCmp">${icon('share')} Share this comparison</button></div>
    <div class="group-h">Try these</div>
    <div class="presets">${PRESETS.map(([a, b]) => { const x = entity(a), y = entity(b); return x && y ? `<button class="chip" data-pre="${a}|${b}">${esc(short(x))} vs ${esc(short(y))}</button>` : ''; }).join('')}</div>`;
  const root = $('#v-compare');
  root.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => openPicker(b.dataset.pick)));
  $('#swap').addEventListener('click', () => { [cmp.a, cmp.b] = [cmp.b, cmp.a]; store.set('cmp', cmp); renderCompare(); });
  $('#shareCmp').addEventListener('click', share);
  root.querySelector('.presets').addEventListener('click', e => { const b = e.target.closest('[data-pre]'); if (!b) return; [cmp.a, cmp.b] = b.dataset.pre.split('|'); store.set('cmp', cmp); renderCompare(); $('#main').scrollTop = 0; });
  recap = buildCompareRecap(A, B, v);
}
const short = e => e.kind === 'Global pile' ? e.sub : e.name.replace(' government debt', ' debt').replace(' & family', '').replace(/ \(.*\)/, '');

function openPicker(slot) {
  const items = allEntities();
  const groups = ['You', 'Global pile', 'Person', 'Company', 'Country', 'Debt'];
  const titles = { You: 'You', 'Global pile': 'The big piles', Person: 'Richest people', Company: 'Companies', Country: 'Countries (GDP per year)', Debt: 'Government debts' };
  const list = q => {
    q = q.trim().toLowerCase();
    return groups.map(g => {
      const xs = items.filter(x => x.kind === g && (!q || x.name.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q)));
      return xs.length ? `<div class="group-h">${titles[g]}</div>` + xs.map(x => `<button class="item" data-id="${x.id}"><span class="rk ico">${x.icon}</span>
        <span class="nm">${esc(x.name)}<small>${esc(x.sub)}</small></span><span class="val">${money(x.value, true)}</span></button>`).join('') : '';
    }).join('') || '<p class="note">Nothing matches.</p>';
  };
  openSheet(`<p class="sheet-title">Pick ${slot === 'a' ? 'the first' : 'the second'} thing</p>
    <input class="search" id="pq" placeholder="Search people, companies, countries…" autocomplete="off" style="margin:10px 0">
    <div class="list" id="plist">${list('')}</div>`, el => {
    const q = $('#pq', el); q.addEventListener('input', () => { $('#plist', el).innerHTML = list(q.value); });
    $('#plist', el).addEventListener('click', e => {
      const b = e.target.closest('[data-id]'); if (!b) return;
      cmp[slot] = b.dataset.id; cmp.next = slot === 'a' ? 'b' : 'a'; store.set('cmp', cmp); closeSheet(); renderCompare();
    });
  });
}


// ================= YOU =================
// Everything typed here stays on this phone (localStorage on this device only); nothing is sent anywhere.
let you = store.get('you', { iso: null, cur: null, worth: '', income: '' });
const ISO2_TO_3 = Object.fromEntries(COUNTRIES.map(c => [c.iso2, c.iso3]));
if (!you.iso || !(WEALTH_DIST[you.iso] || INCOME_DIST[you.iso])) {
  const region = (navigator.languages || [navigator.language || '']).map(l => (l.split('-')[1] || '').toUpperCase()).find(r => ISO2_TO_3[r] && WEALTH_DIST[ISO2_TO_3[r]]);
  you.iso = region ? ISO2_TO_3[region] : 'USA';
}
const nameOf = iso => BY_ISO[iso]?.name || iso;
const THE = new Set(['USA', 'GBR', 'NLD', 'PHL', 'ARE', 'BHS', 'GMB', 'MDV', 'COD', 'DOM', 'CAF', 'SLB', 'CZE']);
const inName = iso => (THE.has(iso) ? 'the ' : '') + nameOf(iso);   // "adults in the United States"
const CSYM = { USD: '$', EUR: '€', GBP: '£', JPY: '¥' };
const fmtC = (v, c) => (CSYM[c] || c + ' ') + fmtRaw(v);
// US dollars per 1 unit of currency c: live ECB rates, else 2022 averages
function usdPer(c) {
  if (c === 'USD') return 1;
  if (fx?.rates?.[c]) return 1 / fx.rates[c];
  if (fx?.rates?.EUR && RATE22_EUR[c]) return (1 / fx.rates.EUR) / RATE22_EUR[c];
  if (RATE22_EUR[c]) return RATE22_EUR.USD / RATE22_EUR[c];
  return null;
}
const youCurs = () => [...new Set(['EUR', 'USD', 'CHF', 'GBP', 'JPY', ...Object.keys(fx?.rates || {}), ...Object.keys(RATE22_EUR)])].filter(usdPer).sort();
const homeCur = iso => (HOME_CUR[iso] && usdPer(HOME_CUR[iso])) ? HOME_CUR[iso] : 'USD';
if (!you.cur || !usdPer(you.cur)) you.cur = homeCur(you.iso);
function parseAmount(s) {
  s = String(s || '').trim().toLowerCase().replace(/[\s'’_]/g, '');
  if (!s) return null;
  const m = s.match(/^(-?)([\d.,]+)(k|m|mio|million|b|bn)?$/); if (!m) return null;
  let n = m[2];
  if (/^\d{1,3}([.,]\d{3})+$/.test(n)) n = n.replace(/[.,]/g, '');      // 1,250,000 or 1.250.000
  else n = n.replace(',', '.');
  let v = parseFloat(n); if (!isFinite(v)) return null;
  v *= { k: 1e3, m: 1e6, mio: 1e6, million: 1e6, b: 1e9, bn: 1e9 }[m[3]] || 1;
  return m[1] ? -v : v;
}
const youWorthUSD = () => { const v = parseAmount(you.worth); return v == null ? null : v * usdPer(you.cur); };
const youIncomeUSD = () => { const v = parseAmount(you.income); return v == null || v <= 0 ? null : v * usdPer(you.cur); };

// Normal distribution helpers
function Phi(z) { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2), p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
function invPhi(p) {
  const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924],
    b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857],
    c = [-.00778489400243029, -.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878],
    d = [.00778469570904146, .32246712907004, 2.445134137143, 3.75440866190742], lo = .02425;
  if (p < lo) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - lo) { const q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const q = p - .5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}
// A distribution from known points [value, share of people below it]: straight lines between them on a
// log-amount / normal-score scale (exact at every published point, lognormal-shaped in between and beyond).
function makeDist(points) {
  const P = points.filter(([v]) => v > 0).map(([v, p]) => [Math.log(v), invPhi(Math.min(.9995, Math.max(.0005, p)))]).sort((a, b) => a[0] - b[0]);
  const Q = []; for (const q of P) if (!Q.length || (q[0] > Q.at(-1)[0] && q[1] > Q.at(-1)[1])) Q.push(q);
  if (Q.length < 2) return null;
  return {
    cdf(v) { if (!(v > 0)) return 0; const x = Math.log(v); let i = 0; while (i < Q.length - 2 && x > Q[i + 1][0]) i++;
      const [x0, z0] = Q[i], [x1, z1] = Q[i + 1]; return Phi(z0 + (x - x0) * (z1 - z0) / (x1 - x0)); },
    quantile(p) { const z = invPhi(p); let i = 0; while (i < Q.length - 2 && z > Q[i + 1][1]) i++;
      const [x0, z0] = Q[i], [x1, z1] = Q[i + 1]; return Math.exp(x0 + (z - z0) * (x1 - x0) / (z1 - z0)); },
  };
}
const wealthDists = {};
function wealthDist(iso) {
  if (!(iso in wealthDists)) {
    const w = WEALTH_DIST[iso];
    wealthDists[iso] = w && makeDist([[1e4, w[3] / 100], [w[2], .5], [1e5, (w[3] + w[4]) / 100], [1e6, (w[3] + w[4] + w[5]) / 100]]);
  }
  return wealthDists[iso];
}
const incomeDist = iso => INCOME_DIST[iso] && makeDist(INCOME_DIST[iso].pts.map(([p, v]) => [v, p]));
function worldWealthShare(usd) {   // share of the world's adults with less wealth (all 164 countries in the UBS table)
  let below = 0, all = 0;
  for (const iso in WEALTH_DIST) { const d = wealthDist(iso), a = WEALTH_DIST[iso][0]; if (d) { below += a * d.cdf(usd); all += a; } }
  return below / all;
}
const pctTxt = p => p >= .99 ? (p * 100).toFixed(1) : p <= .01 ? (p * 100).toFixed(1) : Math.round(p * 100).toString();
const topTxt = p => { const t = 100 - p * 100; return t < 1 ? t.toFixed(1) : Math.round(t).toString(); };

function pbar(p, kind) {
  return `<div class="pbar ${kind}"><div class="pfill" style="width:${(p * 100).toFixed(1)}%"></div><i class="pmark" style="left:${(p * 100).toFixed(1)}%"><b>You</b></i>
    <span class="ptick" style="left:50%"></span></div><div class="pscale"><span>Poorest</span><span>Middle</span><span>Richest</span></div>`;
}

function renderYou() {
  const countries = Object.keys({ ...WEALTH_DIST, ...INCOME_DIST }).filter(i => BY_ISO[i] || i === 'TWN').sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
  $('#v-you').innerHTML = `
    <h2 style="margin-top:4px">How rich are you?<small>See where you stand among the adults in your country and in the whole world.</small></h2>
    <div class="card youform">
      <label>Country you live in<select id="yIso">${countries.map(i => `<option value="${i}"${i === you.iso ? ' selected' : ''}>${esc(nameOf(i))}${INCOME_DIST[i] ? '' : ' (net worth only)'}</option>`).join('')}</select></label>
      <label>Currency<select id="yCur">${youCurs().map(c => `<option${c === you.cur ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
      <label class="wide">Your net worth<input id="yWorth" inputmode="decimal" autocomplete="off" placeholder="e.g. 250,000 or 250k" value="${esc(you.worth)}">
        <small>Everything you own (savings, investments, pension savings, home, car) minus everything you owe (mortgage, loans). Below zero is fine.</small></label>
      <label class="wide">Your yearly income, before tax<input id="yIncome" inputmode="decimal" autocomplete="off" placeholder="e.g. 95,000" value="${esc(you.income)}">
        <small>Gross salary for the whole year, bonuses included.</small></label>
      <p class="privacy">${icon('lock')} Stays on this phone. Nothing you type here is sent anywhere. <button class="linkbtn" id="yClear">Clear</button></p>
    </div>
    <div id="youOut"></div>`;
  const save = () => { store.set('you', you); dirty.add('compare'); renderYouResults(); };
  let t = 0;
  $('#yIso').addEventListener('change', e => { you.iso = e.target.value; you.cur = homeCur(you.iso); $('#yCur').value = you.cur; save(); });
  $('#yCur').addEventListener('change', e => { you.cur = e.target.value; save(); });
  for (const [id, key] of [['#yWorth', 'worth'], ['#yIncome', 'income']])
    $(id).addEventListener('input', e => { you[key] = e.target.value; clearTimeout(t); t = setTimeout(save, 250); });
  $('#yClear').addEventListener('click', () => { you.worth = ''; you.income = ''; $('#yWorth').value = ''; $('#yIncome').value = ''; save(); });
  renderYouResults();
}

function renderYouResults() {
  const out = $('#youOut'); if (!out) return;
  const iso = you.iso, cname = inName(iso), c = you.cur, toC = usd => usd / usdPer(c);
  const wRaw = parseAmount(you.worth), iRaw = parseAmount(you.income);
  const wd = wealthDist(iso), W = WEALTH_DIST[iso], idist = incomeDist(iso), I = INCOME_DIST[iso];
  let html = '';
  // ---- net worth ----
  if (wRaw == null) {
    html += `<div class="card youcard muted">${icon('coins')}<p>Type your net worth above to see how you compare.</p></div>`;
  } else if (wd) {
    const usd = wRaw * usdPer(c), p = wd.cdf(usd), pw = worldWealthShare(usd);
    const ahead = (1 - pw) * ADULTS, musk = PEOPLE[0].value / usd;
    html += `<div class="card youcard">
      <div class="ylabel">Your net worth · ${fmtC(wRaw, c)}</div>
      <div class="yhead">${wRaw <= 0 ? `Your debts are bigger than what you own` : `Richer than <b>${pctTxt(p)}%</b> of adults in ${esc(cname)}`}</div>
      ${wRaw > 0 ? `<div class="ysub">That's the top ${topTxt(p)}%.</div>` : `<div class="ysub">About ${Math.round(W[3])}% of adults in ${esc(cname)} own less than $10,000; you're among them.</div>`}
      ${pbar(Math.max(p, .002), 'w')}
      <div class="kv">
        <span>Typical adult in ${esc(cname)} (median)</span><span>${fmtC(toC(W[2]), c)}</span>
        <span>Average adult</span><span>${fmtC(toC(W[1]), c)}</span>
        <span>The richest 10% start at about</span><span>${fmtC(toC(wd.quantile(.9)), c)}</span>
        <span>Adults who are millionaires (US$)</span><span>${W[6] < .1 ? 'under 0.1' : W[6]}%</span>
      </div>
      <div class="yworld">${icon('globe')}<div><b>Worldwide: richer than ${pctTxt(pw)}% of adults.</b><br>${wRaw > 0 ? `About ${plain(ahead)} adults on Earth own more than you, and ${plain(ADULTS - ahead)} own less.` : 'Most adults on Earth own very little: about 4 in 10 have under $10,000.'}</div></div>
      ${wRaw > 0 ? `<div class="facts">
        <div class="fact">${icon('diamond')}<span>${esc(PEOPLE[0].name)} owns ${musk >= 1e6 ? plain(musk) : Math.round(musk).toLocaleString('en-US')} times what you own.</span></div>
        ${W[2] ? `<div class="fact">${icon('user')}<span>You own ${num(usd / W[2])}× what the typical adult in ${esc(cname)} owns.</span></div>` : ''}
      </div>` : ''}
      <p class="note">Source: UBS Global Wealth Databook 2023, wealth per adult at the end of 2022 (the latest per-country breakdown). Wealth has grown since, so your real rank is likely a little lower. Positions between the published points are estimated.</p>
      <div class="row" style="flex-wrap:wrap">${wRaw > 0 ? `<button class="btn gold" id="cmpMe">${icon('scale')} Compare my net worth</button>` : ''}<button class="btn" id="shareMe">${icon('share')} Share my rank</button></div>
    </div>`;
  } else {
    html += `<div class="card youcard muted">${icon('coins')}<p>There's no per-country wealth breakdown for ${esc(cname)} in the UBS data.</p></div>`;
  }
  // ---- income ----
  if (iRaw == null || iRaw <= 0) {
    html += `<div class="card youcard muted">${icon('note')}<p>${iRaw != null ? 'Enter a yearly income above zero.' : 'Type your yearly income above to see how it compares.'}${I ? '' : ` No earnings breakdown for ${esc(cname)} yet: income comparisons cover ${Object.keys(INCOME_DIST).length} countries (Europe and the US).`}</p></div>`;
  } else if (idist) {
    const inC = iRaw * usdPer(c) / usdPer(I.cur), p = idist.cdf(inC), pts = I.pts;
    const med = pts.find(x => x[0] === .5)[1], d1 = pts[0][1], d9 = pts.at(-1)[1];
    const yearsMusk = PEOPLE[0].value / (iRaw * usdPer(c));
    html += `<div class="card youcard">
      <div class="ylabel">Your yearly income · ${fmtC(iRaw, c)}${c !== I.cur ? ` ≈ ${fmtC(inC, I.cur)}` : ''}</div>
      <div class="yhead">You earn more than <b>${pctTxt(p)}%</b> of full-time employees in ${esc(cname)}</div>
      <div class="ysub">${p > .9 ? `That's the top ${topTxt(p)}% (estimate: above the top 10% the data gets thin).` : `That's the top ${topTxt(p)}%.`}</div>
      ${pbar(p, 'i')}
      <div class="kv">
        <span>Typical full-time salary (median)</span><span>${fmtC(med, I.cur)}</span>
        <span>The lowest-paid 10% earn under</span><span>${fmtC(d1, I.cur)}</span>
        <span>The best-paid 10% earn over</span><span>${fmtC(d9, I.cur)}</span>
        <span>Per month (÷12), the median is</span><span>${fmtC(med / 12, I.cur)}</span>
      </div>
      <div class="facts"><div class="fact">${icon('diamond')}<span>Saving every cent of your income, you'd need ${plain(yearsMusk)} years to match ${esc(PEOPLE[0].name)}'s fortune.</span></div></div>
      <p class="note">Gross yearly pay of full-time employees. Source: ${esc(I.src)}${iso === 'CHE' ? ' (Swiss Federal Statistical Office)' : ''}. Self-employed people and part-timers are not included.</p>
      <div class="row" style="flex-wrap:wrap"><button class="btn" id="cmpMeI">${icon('scale')} Compare my income</button></div>
    </div>`;
  } else {
    html += `<div class="card youcard muted">${icon('note')}<p>No earnings breakdown for ${esc(cname)} yet. Income comparisons cover ${Object.keys(INCOME_DIST).length} countries: Europe (Eurostat) and the US (BLS).</p></div>`;
  }
  out.innerHTML = html;
  $('#cmpMe')?.addEventListener('click', () => { cmp = { a: 'me:w', b: 'p:0', next: 'b' }; store.set('cmp', cmp); dirty.add('compare'); show('compare'); });
  $('#cmpMeI')?.addEventListener('click', () => { cmp = { a: 'me:i', b: 'c:' + (BY_ISO[iso] ? iso : 'CHE'), next: 'b' }; store.set('cmp', cmp); dirty.add('compare'); show('compare'); });
  $('#shareMe')?.addEventListener('click', share);
}

// Share only ranks, never amounts.
function youShare() {
  const wRaw = parseAmount(you.worth), iRaw = parseAmount(you.income), cname = inName(you.iso);
  const wd = wealthDist(you.iso), idist = incomeDist(you.iso);
  const cards = [], parts = [];
  if (wRaw != null && wRaw > 0 && wd) {
    const usd = wRaw * usdPer(you.cur), p = pctTxt(wd.cdf(usd)), pw = pctTxt(worldWealthShare(usd));
    cards.push({ pct: p, a: `of adults in ${cname} own less than me`, b: `(${pw}% of adults worldwide)` });
    parts.push(`richer than ${p}% of adults in ${cname} (and ${pw}% worldwide)`);
  }
  if (iRaw > 0 && idist) {
    const I = INCOME_DIST[you.iso], p = pctTxt(idist.cdf(iRaw * usdPer(you.cur) / usdPer(I.cur)));
    cards.push({ pct: p, a: `of full-time employees in ${cname}`, b: 'earn less than me' });
    parts.push(`earning more than ${p}% of full-time employees there`);
  }
  if (!cards.length) return null;
  return { text: `I'm ${parts.join(', and ')}. Where do you stand? ${GAME_URL}`, url: GAME_URL, blob: buildYouRecap(cards) };
}
function buildYouRecap(cards) {
  return fontsReady().then(() => new Promise(res => {
    const [cv, x] = recapCanvas();
    x.fillStyle = '#1f9d55'; x.font = '700 36px "JetBrains Mono", monospace'; x.fillText('HOW RICH AM I?', 540, cards.length > 1 ? 270 : 400);
    let y = cards.length > 1 ? 300 : 440;
    for (const c of cards) {
      x.fillStyle = '#0b2e1b'; x.font = '800 190px Fraunces, Georgia, serif'; x.fillText(c.pct + '%', 540, y + 170);
      x.fillStyle = '#3d5a48'; x.font = '500 42px system-ui, sans-serif'; x.fillText(c.a, 540, y + 245); x.fillText(c.b, 540, y + 300);
      y += 400;
    }
    x.fillStyle = '#5b7a66'; x.font = '500 34px system-ui, sans-serif'; x.fillText('Where do you stand?', 540, 1215);
    cv.toBlob(b => res(b), 'image/png');
  }));
}
// ================= SHARE =================
async function fontsReady() {   // never wait more than 1.5 s for web fonts
  try { await Promise.race([Promise.all([document.fonts.load('800 60px Fraunces'), document.fonts.load('700 30px "JetBrains Mono"')]), new Promise(r => setTimeout(r, 1500))]); } catch {}
}
function recapCanvas() {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = '#0f7a3f'; x.fillRect(0, 0, 1080, 160);
  x.strokeStyle = '#1f9d55'; x.lineWidth = 6; x.strokeRect(3, 3, 1074, 1344);
  x.textAlign = 'center'; x.fillStyle = '#ffffff'; x.font = '700 34px "JetBrains Mono", monospace'; x.fillText('WHERE IS ALL THE MONEY?', 540, 95);
  x.fillStyle = '#5b7a66'; x.font = '500 30px "JetBrains Mono", monospace'; x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 540, 1280);
  return [c, x];
}
function wrap(x, text, cx, y, maxW, lh) {
  const words = text.split(' '); let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { x.fillText(line, cx, y); y += lh; line = w; } else line = t; }
  if (line) x.fillText(line, cx, y); return y + lh;
}
function buildCompareRecap(A, B, v) {
  return fontsReady().then(() => new Promise(res => {
    const [c, x] = recapCanvas();
    x.fillStyle = '#0b2e1b'; x.font = '800 62px Fraunces, Georgia, serif';
    let y = wrap(x, v.text, 540, 260, 940, 74);
    const big = Math.max(A.value, B.value), base = 1000, maxS = 470;
    const sA = Math.max(6, Math.sqrt(A.value / big) * maxS), sB = Math.max(6, Math.sqrt(B.value / big) * maxS);
    const gap = 40, total = sA + sB + gap, x0 = 540 - total / 2;
    const drawSq = (sx, s, col) => { x.fillStyle = col; x.fillRect(sx, base - s, s, s); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2;
      for (let yy = base - s + 6; yy < base - 14; yy += 22) for (let xx = sx + 6; xx < sx + s - 40; xx += 52) x.strokeRect(xx, yy, 44, 16); };
    drawSq(x0, sA, '#1f9d55'); drawSq(x0 + sA + gap, sB, '#0a3d22');
    x.font = '700 34px "JetBrains Mono", monospace';
    x.fillStyle = '#1f9d55'; x.fillText(money(A.value, true), x0 + sA / 2, base + 50);
    x.fillStyle = '#0a3d22'; x.fillText(money(B.value, true), x0 + sA + gap + sB / 2, base + 50);
    x.font = '600 34px system-ui, sans-serif'; x.fillStyle = '#0b2e1b';
    x.fillText(short(A).slice(0, 40), 540, base + 120);
    x.fillStyle = '#5b7a66'; x.fillText('vs', 540, base + 165);
    x.fillStyle = '#0b2e1b'; x.fillText(short(B).slice(0, 40), 540, base + 210);
    c.toBlob(b => res(b), 'image/png');
  }));
}
function buildTotalRecap(label, value, line, color = '#1f9d55') {
  return fontsReady().then(() => new Promise(res => {
    const [c, x] = recapCanvas();
    x.fillStyle = color; x.font = '700 34px "JetBrains Mono", monospace'; x.fillText(label.toUpperCase(), 540, 420);
    x.fillStyle = '#0b2e1b'; x.font = '800 150px Fraunces, Georgia, serif'; x.fillText(money(value, true), 540, 600);
    x.fillStyle = '#1f9d55'; x.font = '700 30px "JetBrains Mono", monospace'; x.fillText(digits(value), 540, 670);
    x.fillStyle = '#3d5a48'; x.font = '500 40px system-ui, sans-serif'; wrap(x, line, 540, 800, 900, 56);
    c.toBlob(b => res(b), 'image/png');
  }));
}
function shareContent() {
  if (tab === 'you') { const y = youShare(); if (y) return y; }
  if (tab === 'compare') {
    const A = entity(cmp.a), B = entity(cmp.b), v = verdict(A, B);
    const url = GAME_URL + '#cmp=' + encodeURIComponent(cmp.a) + ',' + encodeURIComponent(cmp.b);
    return { text: `${v.text} (${money(A.value, true)} vs ${money(B.value, true)}). Compare anything here: ${url}`, url, blob: recap || buildCompareRecap(A, B, v) };
  }
  if (tab === 'debt') { const D = M.POOLS.find(p => p.id === 'debt').value;
    return { text: `The world owes ${money(D)}. That's ${money(D / WORLD_POP)} per person. Where is all the money? ${GAME_URL}`, url: GAME_URL, blob: buildTotalRecap('All the debt on Earth', D, `That's ${money(D / WORLD_POP)} for every person alive.`, '#d63a2c') }; }
  if (tab === 'people') return { text: `${PEOPLE[0].name} alone has ${money(PEOPLE[0].value)}. See who owns all the money: ${GAME_URL}`, url: GAME_URL,
    blob: buildTotalRecap(PEOPLE[0].name, PEOPLE[0].value, `More than the yearly GDP of ${smallerCountries(PEOPLE[0].value)} of ${COUNTRIES.length} countries.`) };
  return { text: `All the money on Earth: people own ${money(WEALTH)} in total. Where is it? ${GAME_URL}`, url: GAME_URL,
    blob: buildTotalRecap('All the money on Earth', WEALTH, `${money(WEALTH / WORLD_POP)} for every person, if it were shared equally. It isn't.`) };
}
async function share() {
  const { text, url, blob: bp } = shareContent();
  const blob = bp ? await bp.catch(() => null) : null;
  const file = blob && new File([blob], APP + '.png', { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Where is all the money?', text, url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = APP + '.png'; a.click(); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(url); }
}
$('#shareBtn').addEventListener('click', share);

addEventListener('hashchange', () => {
  const m = location.hash.match(/cmp=([^,&]+),([^&]+)/); if (!m) return;
  const a = decodeURIComponent(m[1]), b = decodeURIComponent(m[2]);
  if (entity(a) && entity(b)) { cmp = { a, b, next: 'a' }; store.set('cmp', cmp); dirty.add('compare'); show('compare'); }
});

// ---------- start ----------
show(tab, { scroll: false });
if (hashCmp) history.replaceState(null, '', location.pathname);
refreshLive();
window.appStarted = true;   // tells the boot watchdog in index.html that the code loaded
