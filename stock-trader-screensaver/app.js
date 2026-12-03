// Stock Trader Screensaver: a trading terminal with real live prices and a play-money book.
// Prices: Binance spot (crypto, EUR/USDT) and Binance USD-M perpetuals that track US stocks, ETFs,
// gold, silver and oil. All public market data: no API key, WebSockets need no CORS.
// Without data the terminal keeps going on a simulated market around the last real prices.

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'stock-trader-screensaver';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(APP + ':' + k); } catch {} },
};

const $ = s => document.querySelector(s);
const now = () => Date.now();
const MONO = 'Consolas,"Cascadia Mono",Menlo,"Roboto Mono",monospace';
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');

/* ---------- small helpers ---------- */
function randn(r = Math.random) { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
const f = (x, d) => Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—';
const usd = x => (x < 0 ? '-' : '') + '$' + f(Math.abs(x), 0);
const sUsd = x => (x >= 0 ? '+' : '-') + '$' + f(Math.abs(x), 0);
const pct = x => (x >= 0 ? '+' : '') + f(x * 100, 2) + '%';
const short = x => { const a = Math.abs(x); return (x < 0 ? '-' : '') + (a >= 1e9 ? f(a / 1e9, 2) + 'B' : a >= 1e6 ? f(a / 1e6, a >= 1e8 ? 1 : 2) + 'M' : a >= 1e3 ? f(a / 1e3, 1) + 'K' : f(a, a < 10 && a % 1 ? 3 : 0)); };
const cls = x => x > 0 ? 'up' : x < 0 ? 'dn' : '';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- instruments ---------- */
// rg = plausible price range: guards against a same-named crypto token being mistaken for the stock.
const DEF = {
  CRYPTO: { v: 'BINANCE', src: 'spot', ses: 'c', mr: .5, vol: .6, bv: 30 },
  EQ: { v: 'NASDAQ', src: 'fut', ses: 'us', mr: .25, vol: .35, lot: [100, 1000, 5000, 10000, 25000], bv: 4000 },
  ETF: { v: 'NYSE ARCA', src: 'fut', ses: 'us', mr: .2, vol: .18, lot: [100, 1000, 5000, 10000, 25000], bv: 6000 },
  CMDTY: { v: 'COMEX', src: 'fut', ses: 'f', mr: .08, vol: .25, bv: 2000 },
  FX: { v: 'BINANCE', src: 'spot', ses: 'c', mr: .03, vol: .07, lot: [1e5, 1e6, 5e6, 1e7, 2.5e7], bv: 2e5 },
};
const SYMS = [
  { s: 'BTCUSDT', tk: 'BTC/USD', n: 'Bitcoin · spot', g: 'CRYPTO', seed: 86500, vol: .5, lot: [1, 5, 10, 25, 50], bv: 30 },
  { s: 'ETHUSDT', tk: 'ETH/USD', n: 'Ethereum · spot', g: 'CRYPTO', seed: 2950, vol: .65, lot: [10, 100, 250, 500, 1000], bv: 450 },
  { s: 'SOLUSDT', tk: 'SOL/USD', n: 'Solana · spot', g: 'CRYPTO', seed: 132, vol: .85, lot: [100, 1000, 5000, 10000, 25000], bv: 3500 },
  { s: 'NVDAUSDT', tk: 'NVDA', n: 'NVIDIA Corp', g: 'EQ', seed: 197, vol: .5, rg: [40, 900] },
  { s: 'MSFTUSDT', tk: 'MSFT', n: 'Microsoft Corp', g: 'EQ', seed: 470, vol: .26, rg: [150, 1500] },
  { s: 'AAPLUSDT', tk: 'AAPL', n: 'Apple Inc', g: 'EQ', seed: 280, vol: .27, rg: [100, 900] },
  { s: 'TSLAUSDT', tk: 'TSLA', n: 'Tesla Inc', g: 'EQ', seed: 420, vol: .6, rg: [80, 2000] },
  { s: 'AMZNUSDT', tk: 'AMZN', n: 'Amazon.com Inc', g: 'EQ', seed: 230, vol: .32, rg: [80, 900] },
  { s: 'METAUSDT', tk: 'META', n: 'Meta Platforms', g: 'EQ', seed: 640, vol: .38, rg: [200, 2500] },
  { s: 'GOOGLUSDT', tk: 'GOOGL', n: 'Alphabet Inc', g: 'EQ', seed: 300, vol: .3, rg: [80, 1200] },
  { s: 'TSMUSDT', tk: 'TSM', n: 'Taiwan Semiconductor', g: 'EQ', v: 'NYSE', seed: 290, vol: .4, rg: [80, 1200] },
  { s: 'ASMLUSDT', tk: 'ASML', n: 'ASML Holding', g: 'EQ', seed: 1080, vol: .38, rg: [300, 4000] },
  { s: 'SPYUSDT', tk: 'SPY', n: 'SPDR S&P 500 ETF', g: 'ETF', seed: 690, vol: .16, rg: [300, 2000] },
  { s: 'QQQUSDT', tk: 'QQQ', n: 'Invesco QQQ · Nasdaq-100', g: 'ETF', v: 'NASDAQ', seed: 710, vol: .22, rg: [300, 2000] },
  { s: 'XAUUSDT', tk: 'XAU/USD', n: 'Gold · per oz', g: 'CMDTY', seed: 4150, vol: .2, rg: [1500, 12000], lot: [100, 500, 1000, 2500, 5000], bv: 400 },
  { s: 'XAGUSDT', tk: 'XAG/USD', n: 'Silver · per oz', g: 'CMDTY', seed: 60, vol: .35, rg: [10, 300], lot: [1000, 5000, 10000, 50000, 100000], bv: 20000 },
  { s: 'BZUSDT', tk: 'BRENT', n: 'Brent crude · per barrel', g: 'CMDTY', v: 'ICE', seed: 88, vol: .35, rg: [30, 180], lot: [1000, 5000, 10000, 50000, 100000], bv: 15000, mr: .1 },
  { s: 'CLUSDT', tk: 'WTI', n: 'WTI crude · per barrel', g: 'CMDTY', v: 'NYMEX', seed: 84, vol: .36, rg: [30, 180], lot: [1000, 5000, 10000, 50000, 100000], bv: 15000, mr: .1 },
  { s: 'EURUSDT', tk: 'EUR/USD', n: 'Euro / US dollar', g: 'FX', seed: 1.13, rg: [.7, 1.6] },
];
for (const S of SYMS) {
  Object.assign(S, { ...DEF[S.g], ...S });
  S.lot = S.lot || DEF[S.g].lot;
  S.d = S.seed >= 10 ? 2 : S.seed >= 1 ? 4 : 5;
  S.t = 10 ** -S.d;
  S.bin = S.s.toLowerCase();
  S.liveT = 0; S.bookT = 0; S.everLive = false; S.bad = false; S.missing = false; S.shown = null;
}
const BY = Object.fromEntries(SYMS.map(S => [S.s, S]));
const BB = Object.fromEntries(SYMS.map(S => [S.bin, S]));
const GROUPS = [['CRYPTO', 'Crypto'], ['EQ', 'US stocks'], ['ETF', 'ETFs'], ['CMDTY', 'Commodities'], ['FX', 'FX']];
const STRIP = ['SPYUSDT', 'QQQUSDT', 'NVDAUSDT', 'AAPLUSDT', 'TSLAUSDT', 'XAUUSDT', 'XAGUSDT', 'BZUSDT', 'EURUSDT', 'BTCUSDT', 'ETHUSDT', 'MSFTUSDT', 'METAUSDT'];
const visible = S => !S.bad && !S.missing;

/* ---------- time & sessions (shown as badges; the perpetuals themselves trade around the clock) ---------- */
const zf = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit' });
function zNow() { const p = {}; for (const x of zf.formatToParts(new Date())) p[x.type] = x.value; return { wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute, day: p.year + '-' + p.month + '-' + p.day }; }
function sess(ses, z) {
  const { wd, m } = z, wk = wd >= 1 && wd <= 5;
  if (ses === 'c') return 'OPEN';
  if (ses === 'f') { if (wd === 6 || wd === 0 || (wd === 5 && m >= 1380)) return 'CLSD'; return 'OPEN'; }
  if (ses === 'us') {
    if (!wk && !(wd === 6 && m < 120)) return 'CLSD';
    if (wk && m >= 930 && m < 1320) return 'OPEN';
    if (wk && m >= 600 && m < 930) return 'PRE';
    if ((wk && m >= 1320) || (wd >= 2 && wd <= 6 && m < 120)) return 'POST';
    return 'OVN';
  }
  return 'OPEN';
}
let Z = zNow();
const tfmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const ts = t => { t = Math.floor(t); return tfmt.format(t) + '.' + String(t % 1000).padStart(3, '0'); };

/* ---------- state ---------- */
function fresh() { return { v: 2, cap: 50e6, real: 0, comm: 0, sod: null, day: null, pos: {}, fills: [], orders: [], px: {}, prev: {}, set: { confirm: true, auto: true, head: true, sound: false, wake: true }, seq: 1, init: false }; }
let st = store.get('state', null);
if (!st || st.v !== 2) st = fresh();
st.set = { ...fresh().set, ...st.set };
function save() { for (const S of SYMS) { st.px[S.s] = S.tp; st.prev[S.s] = S.prev; } store.set('state', st); }

const fp = (S, p) => f(p, S.d);
const fq = (S, q) => S.g === 'CRYPTO' ? f(q, q % 1 ? 3 : 0) : f(q, 0);
const rt = (x, t) => Math.round(x / t) * t;
function quote(S) { const t = S.t, n = Math.max(1, Math.round(S.tp * .00006 / t)); S.bid = rt(S.tp - n * t / 2, t); S.ask = S.bid + n * t; S.mid = (S.bid + S.ask) / 2; }
for (const S of SYMS) {
  S.tp = st.px[S.s] ?? S.seed;
  if (S.rg && (S.tp < S.rg[0] || S.tp > S.rg[1])) S.tp = S.seed;
  S.prev = st.prev[S.s] ?? S.tp / (1 + randn() * S.vol * .03);
  quote(S); S.last = S.tp;
  S.hi = Math.max(S.tp, S.prev) * (1 + Math.abs(randn()) * S.vol * .01); S.lo = Math.min(S.tp, S.prev) * (1 - Math.abs(randn()) * S.vol * .01);
  S.vlm = S.bv * (300 + Math.random() * 400);
}
const unreal = () => { let u = 0; for (const k in st.pos) { const p = st.pos[k], S = BY[k]; if (S) u += (S.mid - p.a) * p.q; } return u; };
const equity = () => st.cap + st.real - st.comm + unreal();

function roundQ(S, q) { return S.g === 'CRYPTO' ? Math.round(q * 1000) / 1000 : S.g === 'FX' ? Math.max(1000, Math.round(q / 1000) * 1000) : Math.max(1, Math.round(q)); }
function venue(S) { const L = S.g === 'FX' ? ['EBS', 'LMAX', 'CBOE FX', 'FXALL'] : S.ses === 'us' ? ['NASDAQ', 'ARCA', 'EDGX', 'IEX', 'BATS', 'DARK-X'] : S.g === 'CMDTY' ? [S.v] : ['BINANCE', 'COINBASE', 'KRAKEN']; return L[Math.floor(Math.random() * L.length)]; }
function commission(S, q, px) { const n = q * px; return S.g === 'FX' ? n * .000025 : S.g === 'CRYPTO' ? n * .0002 : S.g === 'CMDTY' ? n * .00008 : n * .00035; }
const newId = () => 'ORV' + Z.day.replace(/-/g, '').slice(2) + '-' + String(st.seq++).padStart(6, '0');

/* ---------- opening book (first launch): long winners, short losers, a nice morning ---------- */
const BOOK0 = [['NVDAUSDT', 60000, -.017], ['TSLAUSDT', -15000, .014], ['QQQUSDT', 30000, -.008], ['SPYUSDT', -20000, .006], ['XAUUSDT', 6000, -.009], ['BZUSDT', -60000, .012],
  ['BTCUSDT', 115, -.021], ['ETHUSDT', 2400, -.03], ['EURUSDT', 30e6, -.0034], ['AAPLUSDT', 40000, -.011], ['METAUSDT', 12000, -.013], ['XAGUSDT', -80000, .015]];
if (!st.init) {
  st.day = Z.day;
  for (const [s, q, tl] of BOOK0) { const S = BY[s]; st.pos[s] = { q, a: S.mid * (1 + tl), pend: tl, seed: 1 }; }
  st.real = 642310.55; st.comm = 18420.4; st.sod = st.cap;
  const fl = []; let t = now() - Math.random() * 6e4;
  for (const [s, q, tl] of BOOK0) {
    const S = BY[s], parts = 1 + Math.floor(Math.random() * 3); let rem = Math.abs(q);
    for (let i = 0; i < parts; i++) {
      const pq = i === parts - 1 ? rem : roundQ(S, rem * (.3 + Math.random() * .4)); rem = roundQ(S, rem - pq); t -= 6e4 * (3 + Math.random() * 18);
      fl.push({ t: Math.floor(t), s, side: Math.sign(q), q: pq, p: rt(S.mid * (1 + tl) * (1 + randn() * .0008), S.t), v: venue(S), liq: Math.random() < .35 ? 'A' : 'R', c: commission(S, pq, S.mid), id: newId() });
    }
  }
  st.fills = fl.sort((a, b) => b.t - a.t); st.init = true; save();
}
// Entries of the opening book that haven't seen a live price yet settle on the current price after a while.
setTimeout(() => { for (const k in st.pos) if (st.pos[k].pend != null) { const S = BY[k]; st.pos[k].a = S.mid * (1 + st.pos[k].pend); delete st.pos[k].pend; } }, 15000);

/* ---------- log, toasts, sound ---------- */
const logEl = $('#log');
function log(msg, k = '') { const d = document.createElement('div'); if (k) d.className = k; d.innerHTML = '<b>' + ts(now()) + '</b>' + esc(msg); logEl.prepend(d); while (logEl.children.length > 250) logEl.lastChild.remove(); }
function toast(msg, kind) { const d = document.createElement('div'); d.className = 'toast' + (kind ? ' ' + kind : ''); d.textContent = msg; $('#toasts').prepend(d); setTimeout(() => d.remove(), 4200); while ($('#toasts').children.length > 4) $('#toasts').lastChild.remove(); }
let AC = null;
function beep() { if (!st.set.sound) return; try { AC = AC || new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 1320; g.gain.setValueAtTime(.05, AC.currentTime); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + .09); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + .1); } catch {} }

/* ---------- market events ---------- */
let sel = BY.NVDAUSDT, tape = [], tapeDirty = true, evN = 0;
function trade(S, px, q, side, T, own) {
  S.last = px; if (px > S.hi) S.hi = px; if (px < S.lo) S.lo = px; S.vlm += q; evN++;
  if (S === sel) { tape.unshift({ t: T, p: px, q, side, own }); if (tape.length > 70) tape.length = 70; tapeDirty = true; }
  if (S === CH.S) barTick(S, px, q, T);
  const p = st.pos[S.s]; if (p && p.pend != null && S.everLive) { p.a = px * (1 + p.pend); delete p.pend; }
  for (const o of st.orders) if (o.st === 'WORKING' && o.s === S.s && o.type === 'LMT') tryLimit(S, o, false);
}
function noteDecimals(S, str) {
  const m = String(str).match(/\.(\d*?)0*$/); const d = m ? m[1].length : 0;
  if (d > S.d && d <= 5) { S.d = d; S.t = 10 ** -d; }
}
function livePrice(S, px) {
  if (!S.everLive) {
    if (S.rg && (px < S.rg[0] || px > S.rg[1])) { S.bad = true; log(`MD ${S.s}: price ${px} outside expected range, instrument disabled`, 'err'); layoutWL(); return false; }
    S.everLive = true; S.missing = false; layoutWL();
  }
  S.liveT = now(); return true;
}
function simSize(S) { const r = Math.exp(randn() * .9); if (S.g === 'FX') return Math.max(1, Math.round(r * 2)) * 1e5; if (S.g === 'CRYPTO') return Math.round(S.bv / 400 * r * 1000) / 1000 || .001; return Math.max(1, Math.round(r * 3)) * (S.tp > 200 ? 10 : 50); }
function simMove(S) {
  const sig = S.vol * Math.sqrt(.25 / 5.9e6) * 1.6;
  S.tp *= Math.exp(sig * randn()); quote(S); const side = Math.random() < .5 ? 1 : -1; trade(S, side > 0 ? S.ask : S.bid, simSize(S), side, now());
}
const RATE = { OPEN: 1, PRE: .15, POST: .1, OVN: .06, CLSD: 0 };
// Simulated market only for instruments without live data in the last 20 s (offline, blocked, or before the first tick).
setInterval(() => { for (const S of SYMS) { if (!visible(S) || now() - S.liveT < 20000) continue; const r = RATE[sess(S.ses, Z)]; if (r && Math.random() < r * .7) simMove(S); } }, 250);

/* ---------- Binance feeds ---------- */
const FEED = {
  spot: { urls: ['wss://data-stream.binance.vision/stream?streams=', 'wss://stream.binance.com:9443/stream?streams='], label: 'BINANCE SPOT' },
  fmk: { urls: ['wss://fstream.binance.com/market/stream?streams=', 'wss://fstream.binance.com/stream?streams='], label: 'BINANCE USD-M' },
  fpb: { urls: ['wss://fstream.binance.com/public/stream?streams=', 'wss://fstream.binance.com/stream?streams='], label: 'BINANCE USD-M BOOK' },
};
for (const F of Object.values(FEED)) Object.assign(F, { ws: null, ui: 0, got: 0, last: 0, delay: 1000, timer: 0, sid: 1, depth: null });
const futSyms = () => SYMS.filter(S => S.src === 'fut' && !S.bad);
function connect(key) {
  const F = FEED[key];
  if (F.ws || document.hidden || !navigator.onLine) return;
  clearTimeout(F.timer);
  // Spot symbols all exist, so they go in the URL. Futures start from one anchor stream and subscribe symbol by symbol,
  // so one unlisted contract can't break the rest.
  const first = key === 'spot' ? SYMS.filter(S => S.src === 'spot').flatMap(S => [S.bin + '@aggTrade', S.bin + '@bookTicker', S.bin + '@ticker'])
    : [key === 'fmk' ? 'xauusdt@ticker' : 'xauusdt@bookTicker'];
  let ws;
  try { ws = new WebSocket(F.urls[F.ui % F.urls.length] + first.join('/')); } catch { F.ui++; return retry(key); }
  F.ws = ws; F.got = 0;
  ws.onopen = () => {
    if (key !== 'spot') {
      futSyms().forEach((S, i) => setTimeout(() => {
        if (F.ws !== ws || ws.readyState !== 1) return;
        ws.send(JSON.stringify({ method: 'SUBSCRIBE', params: key === 'fmk' ? [S.bin + '@aggTrade', S.bin + '@ticker'] : [S.bin + '@bookTicker'], id: F.sid++ }));
      }, 150 * (i + 1)));
    }
    setTimeout(() => subDepth(key), 150 * (futSyms().length + 2));
  };
  ws.onmessage = e => { F.got++; F.last = now(); F.delay = 1000; onMsg(e.data); };
  ws.onclose = () => { if (F.ws !== ws) return; F.ws = null; F.depth = null; if (!F.got) F.ui++; retry(key); };
  ws.onerror = () => { try { ws.close(); } catch {} };
  setTimeout(() => { if (F.ws === ws && !F.got) { F.ui++; try { ws.close(); } catch {} } }, 10000);
}
function retry(key) { const F = FEED[key]; clearTimeout(F.timer); F.timer = setTimeout(() => connect(key), F.delay); F.delay = Math.min(30000, F.delay * 2); }
function subDepth(key) {
  const F = FEED[key], ws = F.ws; if (!ws || ws.readyState !== 1 || key === 'fmk') return;
  const want = (key === 'spot') === (sel.src === 'spot') && visible(sel) ? sel.bin + '@depth20@100ms' : null;
  if (F.depth === want) return;
  if (F.depth) ws.send(JSON.stringify({ method: 'UNSUBSCRIBE', params: [F.depth], id: F.sid++ }));
  if (want) ws.send(JSON.stringify({ method: 'SUBSCRIBE', params: [want], id: F.sid++ }));
  F.depth = want;
}
function onMsg(raw) {
  let m; try { m = JSON.parse(raw); } catch { return; }
  if (!m.stream || !m.data) return;
  const i = m.stream.indexOf('@'), S = BB[m.stream.slice(0, i)], ty = m.stream.slice(i + 1), d = m.data;
  if (!S || S.bad) return;
  if (ty === 'aggTrade') {
    const px = +d.p; if (!livePrice(S, px)) return; noteDecimals(S, d.p);
    S.tp = px; if (now() - S.bookT > 3000) quote(S);
    trade(S, px, +d.q, d.m ? -1 : 1, d.T || now());
  } else if (ty === 'bookTicker') {
    const b = +d.b, a = +d.a; if (!(b > 0 && a >= b) || !livePrice(S, (a + b) / 2)) return;
    noteDecimals(S, d.b); S.bid = b; S.ask = a; S.mid = (a + b) / 2; S.bookT = now(); if (now() - S.liveT > 5000) S.tp = S.mid;
  } else if (ty === 'ticker') {
    const c = +d.c; if (!livePrice(S, c)) return;
    S.prev = +d.o; S.hi = +d.h; S.lo = +d.l; S.vlm = +d.v;
    if (!S.tickerSeen) { S.tickerSeen = true; S.tp = c; S.last = c; if (now() - S.bookT > 3000) quote(S); }
  } else if (ty.startsWith('depth') && S === sel) {
    liveBook = { a: d.asks || d.a || [], b: d.bids || d.b || [], t: now() };
  }
}
// Futures contracts that never send anything while the feed works aren't listed: hide them.
setInterval(() => {
  const F = FEED.fmk; if (!F.ws || now() - F.last > 5000 || F.got < 30) return;
  let changed = false;
  for (const S of futSyms()) if (!S.everLive && !S.missing && F.got > 200) { S.missing = true; changed = true; const p = st.pos[S.s]; if (p && p.seed) delete st.pos[S.s]; }
  if (changed) { layoutWL(); if (!visible(sel)) select(SYMS.find(visible)); }
}, 5000);
function connectAll() { for (const k in FEED) connect(k); }
function closeAll() { for (const F of Object.values(FEED)) { clearTimeout(F.timer); if (F.ws) { const w = F.ws; F.ws = null; F.depth = null; try { w.close(); } catch {} } } }
document.addEventListener('visibilitychange', () => { if (document.hidden) closeAll(); else { for (const F of Object.values(FEED)) F.delay = 1000; connectAll(); wake(); } });

const API = { spot: ['https://data-api.binance.vision/api/v3', 'https://api.binance.com/api/v3'], fut: ['https://fapi.binance.com/fapi/v1'] };
async function getJSON(src, path) {
  for (const h of API[src]) {
    try { const r = await fetch(h + path, { signal: AbortSignal.timeout(8000) }); if (r.ok) return await r.json(); } catch {}
  }
  return null;
}

/* ---------- orders ---------- */
function place(S, side, q, type, lim, tif, algo) {
  const id = newId();
  const o = { id, s: S.s, side, q, type, lim, tif, st: 'PENDING', fq: 0, t: now(), algo: !!algo };
  st.orders.unshift(o); if (st.orders.length > 120) st.orders.length = 120;
  log(`${algo ? 'ALGO MOMO-7 ' : ''}35=D ${id} ${side > 0 ? 'BUY' : 'SELL'} ${fq(S, q)} ${S.tk} ${type === 'MKT' ? 'MKT' : 'LMT ' + fp(S, lim)} ${tif} → SOR`, algo ? 'algo' : 'sys');
  if (!(S.mid > 0)) return reject(o, S, 'no market data');
  setTimeout(() => {
    o.st = 'WORKING'; log(`35=8 ${id} 39=0 NEW ack ${(Math.random() * .7 + .18).toFixed(2)}ms`);
    if (type === 'MKT') execMkt(S, o);
    else { tryLimit(S, o, true); if (o.st === 'WORKING') { if (tif === 'IOC') { o.st = 'CANCELLED'; log(`35=8 ${id} 39=4 IOC expired`); } else toast(`WORKING ${side > 0 ? 'BUY' : 'SELL'} ${fq(S, q)} ${S.tk} @ ${fp(S, lim)}`); } }
    renderTabs(); save();
  }, 25 + Math.random() * 90);
  renderTabs();
}
function reject(o, S, why) { o.st = 'REJECTED'; log(`35=8 ${o.id} 39=8 REJECTED: ${why}`, 'err'); toast(`REJECTED ${S.tk}: ${why}`, 'err'); renderTabs(); }
function execMkt(S, o) {
  const n = o.q >= S.lot[3] ? 3 : o.q >= S.lot[2] ? 2 : 1; let rem = o.q, px = o.side > 0 ? S.ask : S.bid;
  for (let i = 0; i < n; i++) { const cq = i === n - 1 ? rem : roundQ(S, o.q / n); rem = roundQ(S, rem - cq); if (i && Math.random() < .45) px += o.side * S.t; doFill(S, o, cq, px, 'R'); }
  o.st = 'FILLED';
}
function tryLimit(S, o, first) {
  if (!(o.side > 0 ? S.ask <= o.lim : S.bid >= o.lim)) return;
  doFill(S, o, roundQ(S, o.q - o.fq), first ? (o.side > 0 ? S.ask : S.bid) : o.lim, first ? 'R' : 'A'); o.st = 'FILLED'; renderTabs();
}
function doFill(S, o, q, px, liq) {
  if (q <= 0) return; o.fq += q; applyPos(S, o.side * q, px); const c = commission(S, q, px); st.comm += c; const v = venue(S);
  st.fills.unshift({ t: now(), s: S.s, side: o.side, q, p: px, v, liq, c, id: o.id }); if (st.fills.length > 300) st.fills.length = 300;
  if (S === sel) { tape.unshift({ t: now(), p: px, q, side: o.side, own: 1 }); tapeDirty = true; }
  log(`35=8 ${o.id} 39=${o.fq >= o.q ? 2 : 1} FILL ${fq(S, q)} @ ${fp(S, px)} ${v} ${liq === 'A' ? 'added' : 'removed'} liq`, 'ok');
  toast(`${o.algo ? 'ALGO ' : ''}FILLED ${o.side > 0 ? 'BUY' : 'SELL'} ${fq(S, q)} ${S.tk} @ ${fp(S, px)}`, o.algo ? 'algo' : ''); beep(); save();
}
function applyPos(S, dq, px) {
  const p = st.pos[S.s];
  if (!p) { st.pos[S.s] = { q: dq, a: px }; return; }
  delete p.pend; delete p.seed;
  if (Math.sign(p.q) === Math.sign(dq)) { const nq = p.q + dq; p.a = (p.a * p.q + px * dq) / nq; p.q = nq; return; }
  const cl = Math.min(Math.abs(dq), Math.abs(p.q)); st.real += (px - p.a) * cl * Math.sign(p.q);
  const nq = Math.round((p.q + dq) * 1e8) / 1e8; if (Math.abs(nq) < 1e-9) { delete st.pos[S.s]; return; }
  if (Math.sign(nq) !== Math.sign(p.q)) p.a = px; p.q = nq;
}
function cancel(id) { const o = st.orders.find(x => x.id === id); if (!o || o.st !== 'WORKING') return; o.st = 'CANCELLED'; log(`35=F ${id} cancel → 39=4 CANCELLED`); toast('CANCELLED ' + BY[o.s].tk); renderTabs(); save(); }
function flatten(s) { const S = BY[s], p = st.pos[s]; if (p) submit(S, -Math.sign(p.q), Math.abs(p.q), 'MKT', null, 'IOC', 'Close position'); }

/* ---------- autopilot: the desk algo keeps the blotter busy ---------- */
let autoT = 0;
function stats() { let g = 0, m = 0, v = 0; for (const k in st.pos) { const p = st.pos[k], S = BY[k]; if (!S) continue; const n = Math.abs(p.q * S.mid); g += n; m += n * S.mr; v += n * S.vol / Math.sqrt(252) * 2.33; } return { g, m, v: v * .48 }; }
function autopilot() {
  clearTimeout(autoT); autoT = setTimeout(autopilot, 18000 + Math.random() * 42000);
  if (!st.set.auto || $('#cfm').classList.contains('on')) return;
  const L = SYMS.filter(S => visible(S) && S.mid > 0); if (!L.length) return;
  const S = L[Math.floor(Math.random() * L.length)], p = st.pos[S.s], r = Math.random(), e = equity(), lev = stats().g / e;
  let side, q;
  if (p && (r < .35 || lev > 5)) { side = -Math.sign(p.q); q = Math.abs(p.q) * (.15 + Math.random() * .35); }
  else if (p && r < .7) { side = Math.sign(p.q); q = Math.abs(p.q) * (.08 + Math.random() * .25); }
  else if (p && r < .8) { side = -Math.sign(p.q); q = Math.abs(p.q); }
  else if (!p && lev < 4.5) { const trend = S.last - S.prev; side = Math.random() < .7 ? (trend >= 0 ? 1 : -1) : (trend >= 0 ? -1 : 1); q = (1e6 + Math.random() * 4e6) / S.mid; }
  else return;
  q = roundQ(S, S.g === 'EQ' || S.g === 'ETF' || S.g === 'CMDTY' ? Math.max(10, Math.round(q / 10) * 10) : q);
  if (q > 0) place(S, side, q, 'MKT', null, 'IOC', true);
}

/* ---------- confirm & submit ---------- */
let pend = null;
function submit(S, side, q, type, lim, tif, title) {
  if (!(q > 0)) return toast('Enter a quantity', 'err');
  if (type === 'LMT' && !(lim > 0)) return toast('Enter a limit price', 'err');
  if (!st.set.confirm) return place(S, side, q, type, lim, tif);
  pend = [S, side, q, type, lim, tif]; const px = type === 'LMT' ? lim : side > 0 ? S.ask : S.bid, n = q * px;
  $('#cfH').textContent = title || 'Confirm order';
  $('#cfB').innerHTML = [['Instrument', `${esc(S.tk)} · ${esc(S.n)}`], ['Side', `<b class="${side > 0 ? 'up' : 'dn'}">${side > 0 ? 'BUY' : 'SELL'}</b>`], ['Quantity', fq(S, q)], ['Order type', type === 'MKT' ? 'Market' : 'Limit ' + fp(S, lim)], ['Time in force', tif], ['Route', 'SOR · ' + S.v], ['Est. notional (USD)', usd(n)], ['Est. commission', usd(commission(S, q, px))]]
    .map(([k, v]) => `<div class="kv"><span>${k}</span><b class="n">${v}</b></div>`).join('');
  $('#cfGo').className = 'btn ' + (side > 0 ? 'go' : 'gs'); $('#cfGo').textContent = (side > 0 ? 'Buy' : 'Sell') + ' · Transmit (Enter)';
  $('#cfm').classList.add('on');
}
function cfGo() { if (!pend) return; $('#cfm').classList.remove('on'); const p = pend; pend = null; place(...p); }
function cfNo() { pend = null; $('#cfm').classList.remove('on'); }
$('#cfGo').onclick = cfGo; $('#cfNo').onclick = cfNo;

/* ---------- watchlist ---------- */
const wlB = $('#wlB'); let RW = {};
function layoutWL() {
  wlB.innerHTML = GROUPS.map(([g, l]) => { const L = SYMS.filter(S => S.g === g && visible(S)); return L.length ? `<tr class="g"><td colspan="5">${l}</td></tr>` + L.map(S => `<tr class="r" data-s="${S.s}"><td class="sym"><b>${esc(S.tk)}</b><em></em><i></i><small>${esc(S.n)}</small></td><td class="n"></td><td class="n"></td><td class="n dim"></td><td class="n dim"></td></tr>`).join('') : ''; }).join('');
  RW = {};
  for (const tr of wlB.querySelectorAll('tr.r')) { const c = tr.children; RW[tr.dataset.s] = { tr, em: c[0].querySelector('em'), dot: c[0].querySelector('i'), last: c[1], chg: c[2], bid: c[3], ask: c[4], fl: 0 }; tr.classList.toggle('sel', tr.dataset.s === sel.s); }
  $('#wlCount').textContent = SYMS.filter(visible).length + ' instruments';
}
wlB.onclick = e => { const tr = e.target.closest('tr.r'); if (tr) select(BY[tr.dataset.s]); };
function renderWL() {
  for (const k in RW) {
    const S = BY[k], r = RW[k], ss = sess(S.ses, Z), lt = fp(S, S.last);
    if (r.last.textContent !== lt) { if (S.shown != null) { const up = S.last > S.shown; r.fl ^= 1; r.last.className = 'n ' + (up ? (r.fl ? 'f1' : 'f2') : (r.fl ? 'g1' : 'g2')); } r.last.textContent = lt; S.shown = S.last; }
    const ch = (S.last - S.prev) / S.prev; r.chg.textContent = pct(ch); r.chg.className = 'n ' + cls(ch);
    r.bid.textContent = fp(S, S.bid); r.ask.textContent = fp(S, S.ask);
    const b = ss === 'OPEN' ? '' : ss; if (r.em.textContent !== b) { r.em.textContent = b; r.em.className = b; }
    const p = st.pos[S.s]; r.dot.style.background = p ? (p.q > 0 ? 'var(--up)' : 'var(--dn)') : 'transparent';
  }
}

/* ---------- strip & header ---------- */
function renderStrip() {
  const h = STRIP.map(s => BY[s]).filter(visible).map(S => { const ch = (S.last - S.prev) / S.prev; return `<span class="it n"><b>${esc(S.tk)}</b>${fp(S, S.last)} <span class="${cls(ch)}">${pct(ch)}</span></span>`; }).join('');
  $('#stripIn').innerHTML = h + h;
}
const CLK = [['LDN', 'Europe/London'], ['ZRH', 'Europe/Zurich'], ['NYC', 'America/New_York'], ['HKG', 'Asia/Hong_Kong'], ['TYO', 'Asia/Tokyo']]
  .map(([k, tz]) => [k, new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: k === 'ZRH' ? '2-digit' : undefined, hourCycle: 'h23' })]);
function renderClocks() { $('#clocks').innerHTML = CLK.map(([k, fm]) => `<div><span>${k}</span><b class="n" style="color:${k === 'ZRH' ? 'var(--am)' : 'var(--tx)'};font-weight:500">${fm.format(new Date())}</b></div>`).join(''); }
function dayPnl() { return equity() - st.sod; }
function renderHdr() {
  const e = equity(), day = e - st.sod, s = stats();
  $('#kNav').textContent = usd(e);
  const kd = $('#kDay'); kd.textContent = sUsd(day); kd.className = 'n ' + cls(day);
  const dp = $('#kDayP'); dp.textContent = pct(day / st.sod); dp.className = 'n ' + cls(day);
  const kr = $('#kReal'); kr.textContent = sUsd(st.real - st.comm); kr.className = 'n ' + cls(st.real - st.comm);
  $('#kGross').textContent = short(s.g); $('#kLev').textContent = f(s.g / e, 2) + 'x'; $('#kEx').textContent = short(e - s.m); $('#kVar').textContent = short(s.v);
}

/* ---------- positions / orders / fills ---------- */
function renderPos() {
  let h = '', tot = 0, n = 0;
  for (const k in st.pos) {
    const p = st.pos[k], S = BY[k]; if (!S) continue; n++;
    const u = (S.mid - p.a) * p.q, mv = p.q * S.mid, mvp = (S.mid - p.a) / p.a * Math.sign(p.q); tot += u;
    h += `<tr><td class="sym"><b>${esc(S.tk)}</b></td><td class="${p.q > 0 ? 'up' : 'dn'}">${p.q > 0 ? 'LONG' : 'SHORT'}</td><td class="n">${fq(S, Math.abs(p.q))}</td><td class="n">${f(p.a, S.d + 1)}</td><td class="n">${fp(S, S.mid)}</td><td class="n">${usd(mv)}</td><td class="n ${cls(u)}">${sUsd(u)}</td><td class="n ${cls(mvp)}">${pct(mvp)}</td><td><button class="xb" data-close="${k}">Close</button></td></tr>`;
  }
  $('#posB').innerHTML = h || '<tr><td colspan="9" class="dim">Flat. No open positions.</td></tr>';
  $('#nPos').textContent = n; $('#posSum').innerHTML = `Open P&amp;L <b class="${cls(tot)}">${sUsd(tot)}</b>`;
}
function renderTabs() {
  $('#nOrd').textContent = st.orders.filter(o => o.st === 'WORKING').length || '';
  $('#ordB').innerHTML = st.orders.slice(0, 60).map(o => { const S = BY[o.s]; if (!S) return ''; return `<tr><td class="n dim">${ts(o.t)}</td><td class="n dim">${o.id}</td><td class="sym"><b>${esc(S.tk)}</b></td><td class="${o.side > 0 ? 'up' : 'dn'}">${o.side > 0 ? 'BUY' : 'SELL'}</td><td class="n">${fq(S, o.q)}</td><td class="n">${fq(S, o.fq)}</td><td>${o.type}</td><td class="n">${o.lim ? fp(S, o.lim) : '—'}</td><td>${o.tif}</td><td class="${o.st === 'FILLED' ? 'up' : o.st === 'REJECTED' ? 'dn' : o.st === 'WORKING' ? 'am' : 'dim'}">${o.st}</td><td>${o.st === 'WORKING' ? `<button class="xb" data-cx="${o.id}">Cancel</button>` : ''}</td></tr>`; }).join('') || '<tr><td colspan="11" class="dim">No orders today</td></tr>';
  $('#nFil').textContent = st.fills.length;
  $('#filB').innerHTML = st.fills.slice(0, 120).map(x => { const S = BY[x.s]; if (!S) return ''; return `<tr><td class="n dim">${ts(x.t)}</td><td class="sym"><b>${esc(S.tk)}</b></td><td class="${x.side > 0 ? 'up' : 'dn'}">${x.side > 0 ? 'BUY' : 'SELL'}</td><td class="n">${fq(S, x.q)}</td><td class="n">${fp(S, x.p)}</td><td>${x.v}</td><td class="dim">${x.liq}</td><td class="n">${f(x.c, 2)}</td><td class="n dim">${x.id}</td></tr>`; }).join('');
}
$('#posB').onclick = e => { const b = e.target.closest('[data-close]'); if (b) flatten(b.dataset.close); };
$('#ordB').onclick = e => { const b = e.target.closest('[data-cx]'); if (b) cancel(b.dataset.cx); };
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; for (const x of $('#tabs').children) x.classList.toggle('on', x === b); for (const p of document.querySelectorAll('.bp')) p.classList.toggle('on', p.id === b.dataset.p); };

/* ---------- depth & tape ---------- */
let liveBook = null;
function simBook(S) {
  const L = 8, base = S.bv / 40, r = mulberry(hash(S.s + Math.floor(S.bid / S.t)));
  const lv = (p0, dir) => Array.from({ length: L }, (_, i) => { let q = base * (.4 + i * .22) * Math.exp(randn(r) * .6) * (.85 + Math.random() * .3); q = S.g === 'FX' ? Math.max(1, Math.round(q / 1e5)) * 1e5 : S.g === 'CRYPTO' ? Math.round(q * 1000) / 1000 : Math.max(1, Math.round(q)); return [p0 + dir * i * S.t, q]; });
  return { a: lv(S.ask, 1), b: lv(S.bid, -1) };
}
function renderBook() {
  const S = sel, live = liveBook && now() - liveBook.t < 5000;
  const bk = live ? { a: liveBook.a.slice(0, 8).map(x => [+x[0], +x[1]]), b: liveBook.b.slice(0, 8).map(x => [+x[0], +x[1]]) } : simBook(S);
  let ca = 0, cb = 0; const A = bk.a.map(([p, q]) => [p, q, ca += q]), B = bk.b.map(([p, q]) => [p, q, cb += q]), mx = Math.max(ca, cb) || 1;
  const qf = q => S.g === 'FX' ? short(q) : fq(S, q);
  const row = (c, [p, q, cum], col) => `<tr class="${c}"><td>${fp(S, p)}</td><td style="text-align:right">${qf(q)}</td><td style="text-align:right;color:var(--dim)">${qf(cum)}<div class="bar" style="width:${cum / mx * 100}%;background:${col}"></div></td></tr>`;
  const sp = S.ask - S.bid;
  $('#bkB').innerHTML = A.slice().reverse().map(x => row('a', x, '#ff4757')).join('') + `<tr class="mid"><td colspan="3">Spread ${fp(S, sp)} · ${f(sp / S.mid * 1e4, 2)} bp · Mid ${f(S.mid, S.d + 1)}</td></tr>` + B.map(x => row('b', x, '#16c47a')).join('');
  $('#bkVen').textContent = S.g === 'EQ' || S.g === 'ETF' ? S.v + ' + MTF' : S.v;
}
function renderTape() {
  if (!tapeDirty) return; tapeDirty = false; const S = sel;
  $('#tpB').innerHTML = tape.slice(0, 60).map(x => `<tr class="${x.own ? 'own' : ''}"><td style="color:var(--dim)">${ts(x.t).slice(0, 12)}</td><td class="${x.side > 0 ? 'up' : 'dn'}" style="text-align:right">${fp(S, x.p)}</td><td style="text-align:right">${S.g === 'FX' ? short(x.q) : fq(S, x.q)}</td></tr>`).join('');
}

/* ---------- ticket ---------- */
let otype = 'MKT';
const getQ = () => parseFloat(($('#qty').value || '').replace(/,/g, ''));
function renderTicket() {
  const S = sel, ss = sess(S.ses, Z); $('#tkBid').textContent = fp(S, S.bid); $('#tkAsk').textContent = fp(S, S.ask);
  $('#tkSpr').innerHTML = fp(S, S.ask - S.bid).replace(/^0\./, '.') + '<br><span style="font-size:9px">spread</span>';
  const b = $('#tkSes'); b.textContent = ss; b.className = 'badge ' + ss;
  const q = getQ() || 0, n = q * S.mid;
  $('#estN').textContent = 'Notional ' + (q ? usd(n) : '—'); $('#estM').textContent = q ? 'Margin ' + usd(n * S.mr) : '';
}
$('#bBuy').onclick = () => submit(sel, 1, roundQ(sel, getQ()), otype, parseFloat($('#lpx').value), $('#tif').value);
$('#bSell').onclick = () => submit(sel, -1, roundQ(sel, getQ()), otype, parseFloat($('#lpx').value), $('#tif').value);
$('#otype').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; otype = b.dataset.t; for (const x of $('#otype').children) x.classList.toggle('on', x === b);
  $('#lpx').disabled = otype !== 'LMT'; if (otype === 'LMT') { $('#lpx').value = sel.mid.toFixed(sel.d); $('#lpx').focus(); }
};
$('#chips').onclick = e => { const b = e.target.closest('button'); if (b) { $('#qty').value = b.dataset.q; renderTicket(); } };
$('#qty').oninput = renderTicket;

/* ---------- select ---------- */
function select(S) {
  if (!S || (S === sel && CH.S)) return;
  sel = S; tape = []; tapeDirty = true; liveBook = null; store.set('sel', S.s);
  for (const k in RW) RW[k].tr.classList.toggle('sel', k === S.s);
  $('#cTk').textContent = S.tk; $('#cNm').textContent = S.n + ' · ' + S.v; $('#bkSym').textContent = S.tk;
  $('#tkTk').textContent = S.tk; $('#tkNm').textContent = S.n;
  $('#chips').innerHTML = S.lot.map(q => `<button data-q="${q}">${short(q)}</button>`).join(''); $('#qty').value = S.lot[1];
  if (otype === 'LMT') $('#lpx').value = S.mid.toFixed(S.d);
  setChart(S); renderTicket(); renderBook(); subDepth('spot'); subDepth('fpb');
  const tr = RW[S.s]?.tr, sc = tr?.closest('.sc');   // scroll only the watchlist panel, never the page
  if (tr && sc && sc.scrollHeight > sc.clientHeight) { const top = tr.offsetTop - 24, bot = tr.offsetTop + tr.offsetHeight; if (top < sc.scrollTop) sc.scrollTop = top; else if (bot > sc.scrollTop + sc.clientHeight) sc.scrollTop = bot - sc.clientHeight; }
}

/* ---------- chart ---------- */
const TF = { '1m': 60, '5m': 300, '15m': 900, '1H': 3600 };
const CH = { S: null, tf: '1m', bars: [], bw: 8, ema: true, vwap: true, mx: -1, my: -1, dirty: true, req: 0 };
const cv = $('#cv'), cx = cv.getContext('2d');
function genBars(S, tf) {
  const sec = TF[tf], ms = sec * 1e3, r = mulberry(hash(S.s + tf + st.day)), sig = S.vol * Math.sqrt(sec / 5.9e6) * 1.25, out = []; let c = S.tp; const t0 = Math.floor(now() / ms) * ms;
  for (let i = 0; i < 260; i++) { const o = c / Math.exp(sig * randn(r)), h = Math.max(o, c) * Math.exp(Math.abs(randn(r)) * sig * .45), l = Math.min(o, c) / Math.exp(Math.abs(randn(r)) * sig * .45); out.push({ t: t0 - i * ms, o, h, l, c, v: S.bv * sec / 60 * Math.exp(randn(r) * .55) }); c = o; }
  return out.reverse();
}
function setChart(S, tf) { CH.S = S; if (tf) CH.tf = tf; CH.bars = genBars(S, CH.tf); CH.dirty = true; $('#cload').textContent = ''; loadKlines(S, CH.tf); }
async function loadKlines(S, tf) {
  const id = ++CH.req; $('#cload').textContent = 'loading history…';
  const k = await getJSON(S.src, `/klines?symbol=${S.s}&interval=${tf === '1H' ? '1h' : tf}&limit=260`);
  if (id !== CH.req) return; $('#cload').textContent = '';
  const last = Array.isArray(k) && k.length ? +k[k.length - 1][4] : 0;
  if (last && (!S.rg || (last >= S.rg[0] && last <= S.rg[1]))) { CH.bars = k.map(x => ({ t: x[0], o: +x[1], h: +x[2], l: +x[3], c: +x[4], v: +x[5] })); CH.dirty = true; }
}
function barTick(S, px, q, T) {
  const ms = TF[CH.tf] * 1e3, b0 = Math.floor(T / ms) * ms, B = CH.bars, l = B[B.length - 1]; if (!l) return;
  if (b0 > l.t) { B.push({ t: b0, o: l.c, h: Math.max(l.c, px), l: Math.min(l.c, px), c: px, v: q }); if (B.length > 600) B.shift(); }
  else { l.c = px; if (px > l.h) l.h = px; if (px < l.l) l.l = px; l.v += q; }
  CH.dirty = true;
}
function nice(x) { const m = 10 ** Math.floor(Math.log10(x)), n = x / m; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * m; }
const hm = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const dhm = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
function draw() {
  if (!CH.dirty) return; CH.dirty = false; const S = CH.S; if (!S) return;
  const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const AX = W < 520 ? 64 : 78, TB = 20, PW = W - AX, PH = H - TB, VH = PH * .17, PP = PH - VH - 6, bw = CH.bw, n = Math.max(10, Math.floor((PW - 10) / bw));
  const all = CH.bars, off = Math.max(0, all.length - n), B = all.slice(off); if (!B.length) return;
  let mn = Infinity, mx = -Infinity, vm = 0; for (const b of B) { if (b.l < mn) mn = b.l; if (b.h > mx) mx = b.h; if (b.v > vm) vm = b.v; }
  const pad = (mx - mn) * .08 || mx * .001; mn -= pad; mx += pad;
  const y = p => 10 + (mx - p) / (mx - mn) * (PP - 10), x0 = PW - 10 - B.length * bw, xi = i => x0 + i * bw + bw / 2;
  cx.font = '11px ' + MONO; cx.textBaseline = 'middle';
  const step = nice((mx - mn) / (H < 300 ? 4 : 7)); cx.strokeStyle = '#131922'; cx.lineWidth = 1; cx.fillStyle = '#647083';
  for (let p = Math.ceil(mn / step) * step; p <= mx; p += step) { const yy = Math.round(y(p)) + .5; cx.beginPath(); cx.moveTo(0, yy); cx.lineTo(PW, yy); cx.stroke(); cx.fillText(fp(S, p), PW + 6, yy); }
  const ev = Math.max(1, Math.round((W < 520 ? 120 : 95) / bw)), tf = CH.tf === '1H' ? dhm : hm; cx.textAlign = 'center';
  for (let i = B.length - 1; i >= 0; i -= ev) { const xx = Math.round(xi(i)) + .5; cx.beginPath(); cx.moveTo(xx, 0); cx.lineTo(xx, PH); cx.stroke(); if (xx > 30 && xx < PW - 30) cx.fillText(tf.format(B[i].t), xx, PH + 10); }
  cx.textAlign = 'left';
  cx.strokeStyle = '#1d2531'; cx.beginPath(); cx.moveTo(PW + .5, 0); cx.lineTo(PW + .5, H); cx.moveTo(0, PH + .5); cx.lineTo(W, PH + .5); cx.stroke();
  const cw = Math.max(1, Math.floor(bw * .68));
  B.forEach((b, i) => {
    const up = b.c >= b.o, xx = Math.round(xi(i)), h = b.v / vm * VH;
    cx.fillStyle = up ? 'rgba(22,196,122,.28)' : 'rgba(255,71,87,.28)'; cx.fillRect(xx - cw / 2, PH - h, cw, h);
    cx.fillStyle = up ? '#16c47a' : '#ff4757'; const yh = y(b.h), yl = y(b.l), yo = y(b.o), yc = y(b.c);
    cx.fillRect(xx, yh, 1, Math.max(1, yl - yh)); cx.fillRect(xx - Math.floor(cw / 2), Math.min(yo, yc), cw, Math.max(1, Math.abs(yc - yo)));
  });
  const line = (vals, col, dash) => { cx.strokeStyle = col; cx.lineWidth = 1.3; cx.setLineDash(dash || []); cx.beginPath(); let s0 = false; vals.forEach((v, i) => { if (v == null) return; const X = xi(i), Y = y(v); s0 ? cx.lineTo(X, Y) : cx.moveTo(X, Y); s0 = true; }); cx.stroke(); cx.setLineDash([]); cx.lineWidth = 1; };
  let emaL = null, vwL = null;
  if (CH.ema) { const k = 2 / 21; let e = all[0].c; emaL = all.map(b => e = b.c * k + e * (1 - k)).slice(off); line(emaL, '#f5a623'); }
  if (CH.vwap) { let pv = 0, vv = 0; vwL = all.map(b => { pv += (b.h + b.l + b.c) / 3 * b.v; vv += b.v; return vv ? pv / vv : b.c; }).slice(off); line(vwL, '#5b9bff', [4, 3]); }
  const last = B[B.length - 1].c, ly = Math.round(y(last)) + .5, upd = last >= B[B.length - 1].o;
  cx.strokeStyle = upd ? '#16c47a' : '#ff4757'; cx.setLineDash([2, 3]); cx.beginPath(); cx.moveTo(0, ly); cx.lineTo(PW, ly); cx.stroke(); cx.setLineDash([]);
  cx.fillStyle = upd ? '#0f8f59' : '#c9303f'; cx.fillRect(PW + 1, ly - 9, AX - 1, 18); cx.fillStyle = '#fff'; cx.fillText(fp(S, last), PW + 6, ly);
  let hi = B.length - 1;
  if (CH.mx >= 0 && CH.mx < PW && CH.my >= 0 && CH.my < PH) {
    hi = Math.max(0, Math.min(B.length - 1, Math.floor((CH.mx - x0) / bw)));
    cx.strokeStyle = '#5b6778'; cx.setLineDash([3, 3]); cx.beginPath(); cx.moveTo(Math.round(xi(hi)) + .5, 0); cx.lineTo(Math.round(xi(hi)) + .5, PH); cx.moveTo(0, CH.my + .5); cx.lineTo(PW, CH.my + .5); cx.stroke(); cx.setLineDash([]);
    if (CH.my < PP) { const pv = mx - (CH.my - 10) / (PP - 10) * (mx - mn); cx.fillStyle = '#2a3442'; cx.fillRect(PW + 1, CH.my - 9, AX - 1, 18); cx.fillStyle = '#fff'; cx.fillText(fp(S, pv), PW + 6, CH.my); }
    cx.fillStyle = '#2a3442'; const tl = tf.format(B[hi].t), tw = cx.measureText(tl).width + 12; cx.fillRect(xi(hi) - tw / 2, PH + 1, tw, TB - 1); cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.fillText(tl, xi(hi), PH + 10); cx.textAlign = 'left';
  }
  const b = B[hi], c = b.c >= b.o ? 'up' : 'dn';
  $('#leg').innerHTML = `<b style="color:var(--hi)">${esc(S.tk)} · ${CH.tf}</b> O <b class="${c}">${fp(S, b.o)}</b>H <b class="${c}">${fp(S, b.h)}</b>L <b class="${c}">${fp(S, b.l)}</b>C <b class="${c}">${fp(S, b.c)}</b>V <b>${short(b.v)}</b>` + (emaL ? `<span class="e">EMA20 ${fp(S, emaL[hi])}</span>  ` : '') + (vwL ? `<span class="v">VWAP ${fp(S, vwL[hi])}</span>` : '');
}
const pointer = e => { const r = cv.getBoundingClientRect(); CH.mx = e.clientX - r.left; CH.my = e.clientY - r.top; CH.dirty = true; };
cv.addEventListener('pointermove', pointer); cv.addEventListener('pointerdown', pointer);
cv.addEventListener('pointerleave', () => { CH.mx = CH.my = -1; CH.dirty = true; });
cv.addEventListener('wheel', e => { e.preventDefault(); CH.bw = Math.max(3, Math.min(24, CH.bw + (e.deltaY < 0 ? 1 : -1))); CH.dirty = true; }, { passive: false });
new ResizeObserver(() => { CH.dirty = true; }).observe(cv);
$('#tfs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tf) { for (const x of $('#tfs').querySelectorAll('[data-tf]')) x.classList.toggle('on', x === b); setChart(CH.S, b.dataset.tf); }
  else if (b.dataset.ind) { CH[b.dataset.ind] = !CH[b.dataset.ind]; b.classList.toggle('on', CH[b.dataset.ind]); CH.dirty = true; }
  else if (b.dataset.z) { CH.bw = Math.max(3, Math.min(24, CH.bw + +b.dataset.z * 2)); CH.dirty = true; }
};
function renderCbar() {
  const S = sel, ch = (S.last - S.prev) / S.prev; $('#cPx').textContent = fp(S, S.last);
  const c = $('#cChg'); c.textContent = (S.last - S.prev >= 0 ? '+' : '') + fp(S, S.last - S.prev) + '  ' + pct(ch); c.className = 'cchg ' + cls(ch);
  $('#cHL').textContent = `H ${fp(S, S.hi)}  L ${fp(S, S.lo)}  Vol ${short(S.vlm)}`;
}

/* ---------- share: a picture of today's P&L ---------- */
let recap = null;
function buildRecap() {
  const W = 1080, H = 1080, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const e = equity(), day = e - st.sod;
  g.fillStyle = '#06080c'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#1a212b'; g.lineWidth = 2; for (let yy = 300; yy < 980; yy += 68) { g.beginPath(); g.moveTo(80, yy); g.lineTo(W - 80, yy); g.stroke(); }
  g.strokeStyle = '#f5a623'; g.lineWidth = 7; g.beginPath(); g.moveTo(84, 150); g.lineTo(116, 110); g.lineTo(148, 150); g.stroke();
  g.fillStyle = '#eef2f6'; g.font = '700 44px "Segoe UI",system-ui,sans-serif'; g.fillText('ORVANE  PRIME', 170, 148);
  g.fillStyle = '#6a7687'; g.font = '500 30px "Segoe UI",system-ui,sans-serif'; g.fillText('Day P&L · ' + Z.day, 84, 270);
  g.fillStyle = day >= 0 ? '#16c47a' : '#ff4757'; g.font = `700 ${Math.min(150, 1700 / sUsd(day).length)}px ${MONO}`; g.fillText(sUsd(day), 80, 420);
  g.font = `600 48px ${MONO}`; g.fillText(pct(day / st.sod), 84, 500);
  g.fillStyle = '#c9d1db'; g.font = `500 36px ${MONO}`; g.fillText('NAV ' + usd(e), 84, 580);
  const top = Object.entries(st.pos).filter(([k]) => BY[k]).map(([k, p]) => [BY[k], (BY[k].mid - p.a) * p.q]).sort((a, b) => b[1] - a[1]).slice(0, 4);
  top.forEach(([S, u], i) => { const yy = 690 + i * 68; g.fillStyle = '#eef2f6'; g.font = '600 34px "Segoe UI",system-ui,sans-serif'; g.fillText(S.tk, 84, yy); g.fillStyle = u >= 0 ? '#16c47a' : '#ff4757'; g.font = `600 34px ${MONO}`; g.textAlign = 'right'; g.fillText(sUsd(u), W - 84, yy); g.textAlign = 'left'; });
  g.fillStyle = '#f5a623'; g.font = '600 30px "Segoe UI",system-ui,sans-serif'; g.fillText("Stock Trader Screensaver · Paolo's Arcade", 84, 1000);
  g.fillStyle = '#6a7687'; g.font = '26px "Segoe UI",system-ui,sans-serif'; g.fillText(GAME_URL.replace(/^https?:\/\//, ''), 84, 1040);
  return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('no blob')), 'image/png'));
}
async function share() {
  const day = dayPnl(), text = `Up ${sUsd(day).slice(1)} today on the trading desk (${pct(day / st.sod)}). How's your index fund doing? ${GAME_URL}`;
  const blob = recap ? await recap.catch(() => null) : null; recap = null;
  const file = blob && new File([blob], APP + '-pnl.png', { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Stock Trader Screensaver', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = APP + '-pnl.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(GAME_URL); }
}
const shareBtn = $('#shareBtn');
shareBtn.addEventListener('pointerdown', () => { recap = buildRecap(); });
shareBtn.addEventListener('click', () => { if (!recap) recap = buildRecap(); share(); });

/* ---------- autopilot button, settings ---------- */
function renderAuto() { $('#autoBtn').classList.toggle('on', st.set.auto); }
$('#autoBtn').onclick = () => { st.set.auto = !st.set.auto; renderAuto(); save(); toast(st.set.auto ? 'Autopilot engaged' : 'Autopilot off', st.set.auto ? 'algo' : ''); if (st.set.auto) { clearTimeout(autoT); autoT = setTimeout(autopilot, 4000); } };
function openSet() {
  $('#sAuto').checked = st.set.auto; $('#sHead').checked = st.set.head; $('#sCf').checked = st.set.confirm; $('#sSnd').checked = st.set.sound; $('#sWake').checked = st.set.wake;
  $('#srcB').innerHTML = [['Spot (crypto, EUR)', FEED.spot], ['Perpetuals (stocks, ETFs, metals, oil)', FEED.fmk], ['Order books', FEED.fpb]]
    .map(([l, F]) => `<tr><td>${l}</td><td class="${now() - F.last < 8000 ? 'up' : 'am'}">${now() - F.last < 8000 ? 'live' : 'not connected · simulated'}</td></tr>`).join('');
  $('#setM').classList.add('on');
}
function saveSet() {
  st.set.auto = $('#sAuto').checked; st.set.head = $('#sHead').checked; st.set.confirm = $('#sCf').checked; st.set.sound = $('#sSnd').checked; st.set.wake = $('#sWake').checked;
  save(); renderAuto(); wake(); $('#setM').classList.remove('on'); toast('Settings saved');
}
$('#setBtn').onclick = openSet; $('#sNo').onclick = () => $('#setM').classList.remove('on'); $('#sGo').onclick = saveSet;
let rs = 0;
$('#sReset').onclick = () => {
  if (!rs) { rs = 1; $('#sReset').textContent = 'Tap again to reset'; setTimeout(() => { rs = 0; $('#sReset').textContent = 'Reset book'; }, 3000); return; }
  store.del('state'); location.reload();
};

/* ---------- keep the screen on ---------- */
let lock = null;
async function wake() {
  if (!st.set.wake) { try { await lock?.release(); } catch {} lock = null; return; }
  if (lock || document.hidden || !navigator.wakeLock) return;
  try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } catch {}
}
addEventListener('pointerdown', () => { wake(); try { AC?.resume(); } catch {} }, { once: true });

/* ---------- keyboard ---------- */
document.addEventListener('keydown', e => {
  if ($('#cfm').classList.contains('on')) { if (e.key === 'Enter') { e.preventDefault(); cfGo(); } else if (e.key === 'Escape') cfNo(); return; }
  if ($('#setM').classList.contains('on')) { if (e.key === 'Escape') $('#setM').classList.remove('on'); return; }
  if (/INPUT|SELECT/.test(document.activeElement.tagName)) { if (e.key === 'Escape') document.activeElement.blur(); return; }
  const L = SYMS.filter(visible);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const i = L.indexOf(sel) + (e.key === 'ArrowDown' ? 1 : -1); select(L[(i + L.length) % L.length]); }
  else if (e.key === 'b' || e.key === 'B') $('#bBuy').click();
  else if (e.key === 's' || e.key === 'S') $('#bSell').click();
  else if (e.key === 'q' || e.key === 'Q') { e.preventDefault(); $('#qty').select(); }
  else if (e.key === 'a' || e.key === 'A') $('#autoBtn').click();
});

/* ---------- connection banner ---------- */
const netBar = $('#net');
const showNet = () => { netBar.hidden = navigator.onLine; if (navigator.onLine) connectAll(); };
addEventListener('online', showNet); addEventListener('offline', showNet);

/* ---------- loops ---------- */
let lastEv = 0;
function feedDots() {
  const sp = now() - FEED.spot.last < 8000, fu = now() - FEED.fmk.last < 8000;
  $('#feeds').innerHTML = ['NASDAQ', 'NYSE', 'COMEX', 'ICE'].map(v => `<span class="d${fu ? '' : ' w'}"></span>${v}`).join(' ') + ` <span class="d${sp ? '' : ' w'}"></span>CRYPTO <span class="d${sp ? '' : ' w'}"></span>FX`;
}
setInterval(() => { renderWL(); renderHdr(); renderCbar(); renderTicket(); renderTape(); }, 250);
setInterval(renderBook, 400);
setInterval(renderPos, 700);
setInterval(renderStrip, 2000);
setInterval(() => {
  renderClocks(); const r = evN - lastEv; lastEv = evN;
  $('#fMsg').textContent = f(r * 37 + 3800 + Math.floor(Math.random() * 900), 0) + ' msg/s'; $('#fRtt').textContent = 'RTT ' + (0.6 + Math.random() * .5).toFixed(2) + ' ms'; feedDots();
}, 1000);
function dayRoll() {
  Z = zNow();
  if (Z.day !== st.day) {
    st.day = Z.day; st.sod = equity() - (st.set.head ? 1.1e6 + Math.random() * 1.8e6 : 0);
    for (const S of SYMS) if (!S.everLive) { S.prev = S.tp; S.hi = S.lo = S.tp; }
    log('Start of day · P&L baseline set', 'sys');
  }
  save();
}
setInterval(dayRoll, 3000);
const HB = ['35=0 heartbeat', 'Risk engine: intraday VaR recalculated · within limits', 'Margin check: OK · no breaches', 'Drop copy ORV-DC-01 in sync', 'SOR venue table refreshed · 23 venues', 'Pre-trade risk limits loaded · desk GM-ZRH'];
setInterval(() => log(HB[Math.floor(Math.random() * HB.length)] + ' · seq ' + (480000 + evN)), 9000 + Math.random() * 4000);
(function loop() { draw(); requestAnimationFrame(loop); })();

/* ---------- boot ---------- */
log('FIX 4.4 logon ORV-OMS-02 · 35=A accepted · HeartBtInt=30', 'sys');
log('Pre-trade risk limits loaded · desk GM-ZRH · max gross $400M', 'sys');
log(`Positions restored · ${Object.keys(st.pos).length} open · ${st.fills.length} executions today`, 'sys');
dayRoll(); layoutWL();
select(BY[store.get('sel', 'NVDAUSDT')] || BY.NVDAUSDT);
renderStrip(); renderClocks(); renderTabs(); renderPos(); renderAuto(); feedDots(); showNet();
connectAll();
autoT = setTimeout(autopilot, 12000);
window.appStarted = true;
