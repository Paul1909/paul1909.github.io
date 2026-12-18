// TeleRetro — an original teletext-style viewer for Paolo's Arcade.
// Pages are built from open live data (Open-Meteo, ECB rates via Frankfurter, INGV, Wikipedia) and drawn on a 40x25 grid.

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

const APP = 'teleretro';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

// ---------------------------------------------------------------- connection
const netBar = document.getElementById('net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', () => { showNet(); if (cur?.error) go(cur.page, { replace: true }); });
addEventListener('offline', showNet); showNet();

async function getJSON(url, timeout = 12e3) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeout) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}
// Cache processed (small) results; when the network fails, fall back to the last good copy.
async function cached(key, ttl, fetcher) {
  const hit = store.get('c:' + key);
  if (hit && Date.now() - hit.t < ttl) return hit;
  try {
    const d = await fetcher();
    const v = { t: Date.now(), d };
    store.set('c:' + key, v);
    return v;
  } catch (e) {
    if (hit) return { ...hit, stale: true };
    throw e;
  }
}

// ---------------------------------------------------------------- the 40x25 screen model
const COLS = 40, ROWS = 25, CW = 25, CH = 30, W = COLS * CW, H = ROWS * CH;
const PAL = { k: '#000000', r: '#ff2b2b', g: '#2bff3c', y: '#ffff33', b: '#2236ff', m: '#ff36ff', c: '#33ffff', w: '#ffffff' };

class Screen {
  constructor() { this.c = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => ({ ch: ' ', fg: 'w', bg: 'k' }))); }
  cell(r, c) { return r >= 0 && r < ROWS && c >= 0 && c < COLS ? this.c[r][c] : null; }
  // Write text. o: { bg, dh (double height), dw (double width), flash, conceal, link }
  put(r, c, text, fg = 'w', o = {}) {
    const step = o.dw ? 2 : 1;
    for (const ch of String(text)) {
      const x = this.cell(r, c); if (!x) break;
      Object.assign(x, { ch, fg, mos: 0, dh: !!o.dh, dw: !!o.dw, flash: !!o.flash, conceal: !!o.conceal });
      if (o.bg) { x.bg = o.bg; if (o.dw && this.cell(r, c + 1)) this.c[r][c + 1].bg = o.bg; }
      if (o.dh && this.cell(r + 1, c)) { this.c[r + 1][c].bg = x.bg; if (o.dw && this.cell(r + 1, c + 1)) this.c[r + 1][c + 1].bg = x.bg; }
      if (o.link) x.link = o.link;
      c += step;
    }
    return this;
  }
  center(r, text, fg = 'w', o = {}) { const w = [...String(text)].length * (o.dw ? 2 : 1); return this.put(r, Math.max(0, Math.floor((COLS - w) / 2)), text, fg, o); }
  right(r, text, fg = 'w', o = {}) { return this.put(r, COLS - [...String(text)].length, text, fg, o); }
  bar(r, c, w, bg, h = 1) { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) { const z = this.cell(y, x); if (z) z.bg = bg; } return this; }
  link(r, c, len, page) { for (let x = c; x < c + len; x++) { const z = this.cell(r, x); if (z) z.link = page; } return this; }
  // A page number that can be tapped, e.g. "301" in yellow.
  num(r, c, n, fg = 'w', o = {}) { this.put(r, c, String(n), fg, o); return this.link(r, c, 3, n); }
  // Sextant graphics: 80 x 75 "pixels" (2 per cell across, 3 down).
  pix(x, y, fg) {
    x = Math.round(x); y = Math.round(y);
    const z = this.cell(Math.floor(y / 3), Math.floor(x / 2)); if (!z) return;
    if (z.mos === undefined || z.ch !== null) { z.ch = null; z.mos = 0; }
    z.mos |= 1 << ((y % 3) * 2 + (x % 2)); z.fg = fg;
  }
  block(r, c, w, fg, h = 1) { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) { const z = this.cell(y, x); if (z) { z.ch = null; z.mos = 63; z.fg = fg; } } return this; }
}

function wrap(text, width) {
  const out = []; let line = '';
  for (let w of String(text).replace(/\s+/g, ' ').trim().split(' ')) {
    while (w.length > width) { if (line) { out.push(line); line = ''; } out.push(w.slice(0, width - 1) + '-'); w = w.slice(width - 1); }
    if (!line) line = w; else if ((line + ' ' + w).length <= width) line += ' ' + w; else { out.push(line); line = w; }
  }
  if (line) out.push(line);
  return out;
}
const pad = (s, n) => { s = String(s); return s.length >= n ? s.slice(0, n) : s + ' '.repeat(n - s.length); };
const lpad = (s, n) => { s = String(s); return s.length >= n ? s.slice(-n) : ' '.repeat(n - s.length) + s; };
const up = s => String(s).toLocaleUpperCase('it');
const hhmm = t => new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const GIORNI = ['DOMENICA', "LUNEDI'", "MARTEDI'", "MERCOLEDI'", "GIOVEDI'", "VENERDI'", 'SABATO'];
const GG = ['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'];

// Common page furniture
function title(s, text, fg = 'y', bg = 'b', sub = '') {
  s.bar(1, 0, COLS, bg, 2);
  s.put(1, 1, up(text), fg, { dh: true });
  if (sub) s.right(1, sub + ' ', 'w');
  return s;
}
function footer(s, text, fg = 'c') { s.put(23, 1, pad(text, 38), fg); return s; }
function updated(v, source) { return `Fonte ${source} · agg. ${hhmm(v.t)}${v.stale ? ' (vecchio)' : ''}`; }
function paginate(lines, top, bottom, make) {
  // lines: [{text, fg, ...}] ; returns array of Screens
  const per = bottom - top + 1, subs = [];
  for (let i = 0; i < Math.max(1, lines.length); i += per) {
    const s = make(); lines.slice(i, i + per).forEach((l, j) => l.draw ? l.draw(s, top + j) : s.put(top + j, l.col ?? 1, l.text, l.fg || 'w', l.o || {}));
    subs.push(s);
  }
  return subs;
}

// ---------------------------------------------------------------- weather data
const REGIONS = [
  ['ABRUZZO', [["L'Aquila", 42.35, 13.40], ['Pescara', 42.46, 14.21], ['Teramo', 42.66, 13.70]]],
  ['BASILICATA', [['Potenza', 40.64, 15.80], ['Matera', 40.67, 16.60]]],
  ['CALABRIA', [['Catanzaro', 38.91, 16.59], ['Reggio Cal.', 38.11, 15.65], ['Cosenza', 39.30, 16.25]]],
  ['CAMPANIA', [['Napoli', 40.85, 14.27], ['Salerno', 40.68, 14.77], ['Caserta', 41.07, 14.33]]],
  ['EMILIA-ROMAGNA', [['Bologna', 44.49, 11.34], ['Parma', 44.80, 10.33], ['Rimini', 44.06, 12.57]]],
  ['FRIULI V.G.', [['Trieste', 45.65, 13.78], ['Udine', 46.06, 13.24], ['Pordenone', 45.96, 12.66]]],
  ['LAZIO', [['Roma', 41.89, 12.48], ['Latina', 41.47, 12.90], ['Viterbo', 42.42, 12.11]]],
  ['LIGURIA', [['Genova', 44.41, 8.93], ['La Spezia', 44.10, 9.82], ['Savona', 44.31, 8.48]]],
  ['LOMBARDIA', [['Milano', 45.46, 9.19], ['Brescia', 45.54, 10.22], ['Bergamo', 45.70, 9.67]]],
  ['MARCHE', [['Ancona', 43.62, 13.52], ['Pesaro', 43.91, 12.91], ['Macerata', 43.30, 13.45]]],
  ['MOLISE', [['Campobasso', 41.56, 14.66], ['Isernia', 41.59, 14.23]]],
  ['PIEMONTE', [['Torino', 45.07, 7.69], ['Cuneo', 44.39, 7.55], ['Novara', 45.45, 8.62]]],
  ['PUGLIA', [['Bari', 41.12, 16.87], ['Lecce', 40.35, 18.17], ['Foggia', 41.46, 15.55]]],
  ['SARDEGNA', [['Cagliari', 39.22, 9.12], ['Sassari', 40.73, 8.56], ['Olbia', 40.92, 9.50]]],
  ['SICILIA', [['Palermo', 38.12, 13.36], ['Catania', 37.50, 15.09], ['Messina', 38.19, 15.55]]],
  ['TOSCANA', [['Firenze', 43.77, 11.26], ['Pisa', 43.72, 10.40], ['Siena', 43.32, 11.33]]],
  ['TRENTINO-A.A.', [['Trento', 46.07, 11.12], ['Bolzano', 46.50, 11.35]]],
  ['UMBRIA', [['Perugia', 43.11, 12.39], ['Terni', 42.56, 12.65]]],
  ["VALLE D'AOSTA", [['Aosta', 45.74, 7.32], ['Courmayeur', 45.79, 6.97]]],
  ['VENETO', [['Venezia', 45.44, 12.33], ['Verona', 45.44, 10.99], ['Padova', 45.41, 11.88]]],
];
const EUROPE = [['Zurigo', 47.37, 8.54], ['Berna', 46.95, 7.45], ['Lugano', 46.00, 8.95], ['Parigi', 48.86, 2.35], ['Berlino', 52.52, 13.40],
  ['Londra', 51.51, -0.13], ['Madrid', 40.42, -3.70], ['Lisbona', 38.72, -9.14], ['Vienna', 48.21, 16.37], ['Bruxelles', 50.85, 4.35],
  ['Amsterdam', 52.37, 4.90], ['Praga', 50.08, 14.44], ['Varsavia', 52.23, 21.01], ['Vilnius', 54.69, 25.28], ['Stoccolma', 59.33, 18.07], ['Atene', 37.98, 23.73]];

const SHORT = { 'QUASI SERENO': 'Q.SERENO', 'VARIABILE': 'VARIAB.', 'PIOVIGGINE': 'PIOVIGG.', 'PIOGGIA FORTE': 'P.FORTE', 'ROVESCI NEVE': 'ROV.NEVE', 'TEMPORALE': 'TEMPORAL' };
const wmoS = c => { const [w, k] = wmo(c); return [SHORT[w] || w, k]; };
function wmo(c) {
  if (c === 0) return ['SERENO', 'y'];
  if (c === 1) return ['QUASI SERENO', 'y'];
  if (c === 2) return ['VARIABILE', 'w'];
  if (c === 3) return ['COPERTO', 'w'];
  if (c === 45 || c === 48) return ['NEBBIA', 'w'];
  if (c >= 51 && c <= 57) return ['PIOVIGGINE', 'c'];
  if (c === 65 || c === 67) return ['PIOGGIA FORTE', 'c'];
  if (c >= 61 && c <= 67) return ['PIOGGIA', 'c'];
  if (c >= 71 && c <= 77) return ['NEVE', 'w'];
  if (c >= 80 && c <= 82) return ['ROVESCI', 'c'];
  if (c === 85 || c === 86) return ['ROVESCI NEVE', 'w'];
  if (c >= 95) return ['TEMPORALE', 'm'];
  return ['--', 'w'];
}
const tempCol = t => t <= 0 ? 'c' : t < 10 ? 'w' : t < 20 ? 'g' : t < 28 ? 'y' : 'r';
const deg = t => lpad(Math.round(t) + '°', 4);

function meteoUrl(places, { daily = false, days = 5 } = {}) {
  const q = new URLSearchParams({
    latitude: places.map(p => p[1]).join(','), longitude: places.map(p => p[2]).join(','),
    current: 'temperature_2m,weather_code,wind_speed_10m', timezone: 'auto',
  });
  if (daily) { q.set('daily', 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset'); q.set('forecast_days', days); }
  return 'https://api.open-meteo.com/v1/forecast?' + q;
}
const asList = d => Array.isArray(d) ? d : [d];

// ---------------------------------------------------------------- pages
const PAGES = {};
const page = (n, name, build, opt = {}) => { PAGES[n] = { n, name, build, ...opt }; };
const FAST_MAIN = [['OGGI', 101], ['METEO', 300], ['SISMI', 400], ['QUIZ', 700]];

// 100 — index
page(100, 'INDICE', () => {
  const s = new Screen();
  s.bar(1, 0, COLS, 'b', 2);
  s.center(1, 'TELERETRO', 'y', { dh: true, dw: true });
  // 80s stripes
  for (let x = 0; x < 80; x++) { const col = ['r', 'y', 'g', 'c'][Math.floor(x / 20)]; s.pix(x, 9, col); s.pix(x, 10, col); }
  s.center(4, "LE PAGINE DI PAOLO'S ARCADE", 'c');
  const sec = (r, c, label, bg, fg = 'k') => { s.bar(r, c, 19, bg); s.put(r, c + 1, label, fg); };
  const item = (r, c, n, label, nf = 'y') => { s.num(r, c + 1, n, nf); s.put(r, c + 5, label, 'w'); s.link(r, c + 5, label.length, n); };
  sec(6, 0, 'OGGI', 'r', 'w');       item(7, 0, 101, 'ACCADDE OGGI'); item(8, 0, 102, 'NATI OGGI'); item(9, 0, 103, 'RICORRENZE');
  sec(11, 0, 'ECONOMIA', 'g');       item(12, 0, 200, 'MERCATI'); item(13, 0, 201, 'CAMBI EURO'); item(14, 0, 202, 'FRANCO SVIZZ.');
  sec(16, 0, 'SVAGO', 'm', 'w');     item(17, 0, 700, 'TELEQUIZ'); item(18, 0, 800, 'PAGINA PROVA');
  sec(6, 21, 'METEO', 'c');          item(7, 21, 300, 'ITALIA'); item(8, 21, 308, 'LIGURIA'); item(9, 21, 330, 'EUROPA');
  sec(11, 21, 'TERRA E CIELO', 'y'); item(12, 21, 400, 'TERREMOTI'); item(13, 21, 500, 'SOLE E LUNA');
  sec(16, 21, 'TEMPO', 'w');         item(17, 21, 600, 'ORA ESATTA'); item(18, 21, 601, 'CALENDARIO');
  s.bar(20, 0, COLS, 'b'); s.put(20, 1, 'GUIDA, TASTI E FONTI', 'w'); s.num(20, 36, 199, 'y');  s.link(20, 1, 20, 199);
  s.center(22, 'Tocca un numero o digitalo', 'g');
  return { subs: [s], fast: FAST_MAIN };
});

// 199 — guide
page(199, 'GUIDA', () => {
  const s = title(new Screen(), 'GUIDA E FONTI', 'w', 'm');
  const L = [
    ['y', 'TELECOMANDO'],
    ['w', '0-9   digita le 3 cifre della pagina'], ['w', 'P+ P- pagina successiva / precedente'],
    ['w', '◀ ▶   sottopagine (girano da sole)'], ['w', 'HOLD  ferma la sottopagina'],
    ['w', '?     rivela le risposte nascoste'], ['w', 'SIZE  ingrandisce meta\' schermo'],
    ['w', 'TASTI COLORATI  scorciatoie in basso'], ['w', 'SOLO TV  nasconde il telecomando'],
    ['c', 'Tastiera: cifre, frecce, R G Y B, H, ?,'], ['c', 'S, M, Esc. Puoi anche toccare i numeri.'],
    ['y', 'FONTI DEI DATI'],
    ['w', 'Meteo, alba e tramonto: Open-Meteo.com'], ['w', 'Cambi: BCE tramite Frankfurter'],
    ['w', 'Terremoti: INGV (riserva: USGS)'], ['w', 'Oggi nella storia: Wikipedia, CC BY-SA'],
    ['g', 'TeleRetro non e\' legato a nessuna'], ['g', 'emittente televisiva.'],
  ];
  L.forEach(([fg, t], i) => s.put(4 + i, 1, t, fg));
  return { subs: [s], fast: [['INDICE', 100], ['OGGI', 101], ['METEO', 300], ['QUIZ', 700]] };
});

// 101/102/103 — Wikipedia "today" page
async function wikiToday() {
  const now = new Date(), d = now.getDate(), m = now.getMonth();
  const key = `${m + 1}-${d}`, saved = store.get('c:wiki');
  if (saved && saved.d.key === key && Date.now() - saved.t < 6 * 3600e3) return saved;
  const title = (d === 1 ? '1º' : d) + '_' + MESI[m];
  try {
    const j = await getJSON(`https://it.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=wikitext&redirects=1&format=json&formatversion=2&origin=*`);
    const v = { t: Date.now(), d: { key, ...parseDay(j.parse.wikitext) } };
    store.set('c:wiki', v);
    return v;
  } catch (e) { if (saved) return { ...saved, stale: true }; throw e; }
}
function cleanWiki(s) {
  s = s.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '');
  let prev; do { prev = s; s = s.replace(/\{\{[^{}]*\}\}/g, ''); } while (s !== prev);
  s = s.replace(/\[\[(?:File|Immagine|Image):[^\]]*\]\]/gi, '')
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1').replace(/\[\[([^\]]*)\]\]/g, '$1')
    .replace(/\[https?:\S+ ([^\]]*)\]/g, '$1').replace(/'{2,}/g, '').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return s;
}
function parseDay(wt) {
  const out = { eventi: [], nati: [], ricorrenze: [] };
  let sec = '', sub = '';
  for (const raw of wt.split('\n')) {
    const h2 = raw.match(/^==\s*([^=].*?)\s*==\s*$/), h3 = raw.match(/^===+\s*(.*?)\s*===+\s*$/);
    if (h2) { sec = h2[1].toLowerCase(); sub = ''; continue; }
    if (h3) { sub = cleanWiki(h3[1]); if (sec.startsWith('feste')) out.ricorrenze.push({ head: up(sub) }); continue; }
    const b = raw.match(/^(\*+)\s*(.*)$/); if (!b) continue;
    const text = cleanWiki(b[2]); if (!text) continue;
    if (sec.startsWith('eventi') || sec.startsWith('nati')) {
      const m = text.match(/^(\d{1,4}(?:\s?a\.\s?C\.)?)\s*[–—-]\s*(.+)$/);
      if (!m) continue;
      (sec.startsWith('eventi') ? out.eventi : out.nati).push({ y: m[1], t: m[2].replace(/\s*\(?†.*$/, '').replace(/[,;]\s*$/, '') });
    } else if (sec.startsWith('feste')) out.ricorrenze.push({ t: text, deep: b[1].length > 1 });
  }
  out.nati = out.nati.slice(-160);
  return out;
}
function oggiTitle(s, label) {
  const now = new Date();
  title(s, label, 'w', 'r', `${now.getDate()} ${up(MESI[now.getMonth()]).slice(0, 3)}`);
  return s;
}
function yearList(v, key, label, color) {
  const lines = [];
  v.d[key].forEach((e, i) => {
    const w = wrap(e.t, 33), fg = i % 2 ? 'c' : 'w';
    w.forEach((t, j) => lines.push({ draw: (s, r) => { if (!j) s.put(r, 0, lpad(e.y.replace(/\s?a\.\s?C\./, 'aC'), 5), color); s.put(r, 7, t, fg); } }));
  });
  // keep entries whole on a subpage: rebuild pages greedily
  const subs = []; let s = null, r = 0; const top = 4, bottom = 21;
  const groups = []; let g = [];
  v.d[key].forEach((e, i) => { const n = wrap(e.t, 33).length; groups.push(lines.splice(0, n)); });
  for (const grp of groups) {
    if (!s || r + grp.length > bottom + 1) { if (subs.length >= 25) break; s = oggiTitle(new Screen(), label); subs.push(s); r = top; }
    grp.forEach(l => l.draw(s, r++));
  }
  if (!subs.length) { s = oggiTitle(new Screen(), label); s.put(6, 1, 'Nessuna voce per oggi.', 'w'); subs.push(s); }
  subs.forEach(x => footer(x, updated(v, 'Wikipedia CC BY-SA')));
  return subs;
}
const FAST_OGGI = [['INDICE', 100], ['EVENTI', 101], ['NATI', 102], ['FESTE', 103]];
page(101, 'ACCADDE OGGI', async () => ({ subs: yearList(await wikiToday(), 'eventi', 'ACCADDE OGGI', 'y'), fast: FAST_OGGI }));
page(102, 'NATI OGGI', async () => ({ subs: yearList(await wikiToday(), 'nati', 'NATI OGGI', 'g'), fast: FAST_OGGI }));
page(103, 'RICORRENZE', async () => {
  const v = await wikiToday(), lines = [];
  for (const e of v.d.ricorrenze) {
    if (e.head) { lines.push({ text: '', fg: 'w' }); lines.push({ text: e.head, fg: 'y' }); continue; }
    wrap(e.t, e.deep ? 34 : 36).forEach((t, j) => lines.push({ col: e.deep ? 4 : 2, text: (j ? '  ' : (e.deep ? '- ' : '· ')) + t, fg: e.deep ? 'c' : 'w' }));
  }
  while (lines.length && !lines[0].text) lines.shift();
  const subs = paginate(lines, 4, 21, () => oggiTitle(new Screen(), 'RICORRENZE')).slice(0, 15);
  subs.forEach(x => footer(x, updated(v, 'Wikipedia CC BY-SA')));
  return { subs, fast: FAST_OGGI };
});

// 200-205 — economy
const CUR = [['CHF', 'Franco svizzero'], ['USD', 'Dollaro USA'], ['GBP', 'Sterlina'], ['JPY', 'Yen giapponese'], ['CNY', 'Yuan cinese'],
  ['SEK', 'Corona svedese'], ['NOK', 'Corona norvegese'], ['DKK', 'Corona danese'], ['PLN', 'Zloty polacco'], ['CZK', 'Corona ceca'],
  ['HUF', 'Fiorino ungherese'], ['RON', 'Leu romeno'], ['TRY', 'Lira turca'], ['AUD', 'Dollaro austral.'], ['CAD', 'Dollaro canadese'],
  ['BRL', 'Real brasiliano'], ['INR', 'Rupia indiana'], ['MXN', 'Peso messicano']];
async function rates() {
  return cached('fx', 3600e3, async () => {
    const from = new Date(Date.now() - 50 * 864e5).toISOString().slice(0, 10);
    const j = await getJSON(`https://api.frankfurter.dev/v1/${from}..?base=EUR&symbols=${CUR.map(c => c[0]).join(',')}`);
    const days = Object.keys(j.rates).sort();
    return { days, rates: days.map(d => j.rates[d]) };
  });
}
const fmt = v => v >= 1000 ? v.toLocaleString('it-IT', { maximumFractionDigits: 1 }) : v >= 10 ? v.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : v.toLocaleString('it-IT', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
const dmy = iso => iso.slice(8, 10) + '/' + iso.slice(5, 7);
const FAST_ECO = [['INDICE', 100], ['CAMBI', 201], ['CHF', 202], ['USD', 203]];
function change(a, b) { const p = (a / b - 1) * 100; return [(p >= 0 ? '+' : '') + p.toFixed(2).replace('.', ',') + '%', p > 0.005 ? 'g' : p < -0.005 ? 'r' : 'w']; }
page(200, 'MERCATI', async () => {
  const v = await rates(), n = v.d.rates.length, last = v.d.rates[n - 1], prev = v.d.rates[n - 2] || last;
  const s = title(new Screen(), 'ECONOMIA', 'k', 'g', 'BCE ' + dmy(v.d.days[n - 1]));
  const big = (r, code, label) => {
    s.put(r, 1, label, 'c');
    s.put(r + 1, 1, 'EUR/' + code, 'w', { dh: true });
    s.put(r + 1, 13, fmt(last[code]), 'y', { dh: true, dw: true });
    const [p, col] = change(last[code], prev[code]); s.right(r + 1, p + ' ', col);
  };
  big(4, 'CHF', 'FRANCO SVIZZERO'); big(8, 'USD', 'DOLLARO USA');
  const items = [[201, 'TUTTI I CAMBI DELL\'EURO'], [202, 'GRAFICO EURO/FRANCO'], [203, 'GRAFICO EURO/DOLLARO'], [204, 'GRAFICO EURO/STERLINA'], [205, 'GRAFICO EURO/YEN']];
  items.forEach(([pn, t], i) => { s.num(13 + i, 2, pn, 'y'); s.put(13 + i, 7, t, 'w'); s.link(13 + i, 7, t.length, pn); });
  s.put(19, 1, 'Cambi di riferimento della Banca', 'w'); s.put(20, 1, 'centrale europea, nei giorni feriali.', 'w');
  footer(s, updated(v, 'BCE/Frankfurter'));
  return { subs: [s], fast: FAST_ECO };
});
page(201, 'CAMBI EURO', async () => {
  const v = await rates(), n = v.d.rates.length, last = v.d.rates[n - 1], prev = v.d.rates[n - 2] || last;
  const s = title(new Screen(), 'CAMBI DELL\'EURO', 'k', 'g', dmy(v.d.days[n - 1]));
  s.put(3, 1, '1 EURO VALE', 'c'); s.right(3, 'VAR. ', 'c');
  CUR.forEach(([code, name], i) => {
    const r = 4 + i; if (!last[code]) return;
    s.put(r, 1, code, 'y'); s.put(r, 5, pad(name, 17), 'w');
    s.put(r, 22, lpad(fmt(last[code]), 10), 'w');
    const [p, col] = change(last[code], prev[code]); s.right(r, lpad(p, 7), col);
    if (['CHF', 'USD', 'GBP', 'JPY'].includes(code)) { const pn = 202 + ['CHF', 'USD', 'GBP', 'JPY'].indexOf(code); s.link(r, 1, 21, pn); }
  });
  footer(s, updated(v, 'BCE/Frankfurter'));
  return { subs: [s], fast: FAST_ECO };
});
function chartPage(n, code, name) {
  page(n, 'EURO/' + code, async () => {
    const v = await rates(), days = v.d.days.slice(-33), vals = v.d.rates.slice(-33).map(r => r[code]).filter(Boolean);
    const s = title(new Screen(), 'EURO / ' + name, 'k', 'g');
    const last = vals[vals.length - 1], first = vals[0];
    s.put(4, 1, '1 EUR =', 'w'); s.put(4, 10, fmt(last) + ' ' + code, 'y', { dh: true });
    const [p, col] = change(last, first); s.put(4, 28, 'in 6 sett.', 'c'); s.put(5, 28, p, col);
    // area chart in sextants: x from col 7 to 39 (66 px), y rows 7..19 (39 px)
    const lo = Math.min(...vals), hi = Math.max(...vals), span = (hi - lo) || hi * 0.01;
    const x0 = 14, top = 21, bottom = 59;
    vals.forEach((val, i) => {
      const h = Math.round((val - lo) / span * (bottom - top - 3)) + 3, colr = i === vals.length - 1 ? 'y' : 'c';
      for (let k = 0; k < 2; k++) for (let y = bottom; y > bottom - h; y--) s.pix(x0 + i * 2 + k, y, colr);
    });
    s.put(7, 0, lpad(fmt(hi), 6), 'w'); s.put(19, 0, lpad(fmt(lo), 6), 'w');
    s.put(20, 7, dmy(days[0]), 'c'); s.right(20, dmy(days[days.length - 1]) + ' ', 'c');
    s.put(21, 1, 'Ogni barra e\' un giorno lavorativo.', 'w');
    footer(s, updated(v, 'BCE/Frankfurter'));
    return { subs: [s], fast: [['ECONOMIA', 200], ['CAMBI', 201], ['CHF', 202], ['USD', 203]] };
  });
}
chartPage(202, 'CHF', 'FRANCO SVIZZERO'); chartPage(203, 'USD', 'DOLLARO USA'); chartPage(204, 'GBP', 'STERLINA'); chartPage(205, 'JPY', 'YEN');

// 300 — weather Italy, 301-320 regions, 330 Europe
const FAST_METEO = [['INDICE', 100], ['ITALIA', 300], ['LIGURIA', 308], ['EUROPA', 330]];
page(300, 'METEO ITALIA', async () => {
  const caps = REGIONS.map(r => r[1][0]);
  const v = await cached('m300', 15 * 60e3, async () => asList(await getJSON(meteoUrl(caps))).map(x => [x.current.temperature_2m, x.current.weather_code]));
  const s = title(new Screen(), 'METEO ITALIA · ADESSO', 'k', 'c');
  REGIONS.forEach(([reg, cities], i) => {
    const r = 3 + i, [t, code] = v.d[i] || [], [w, wc] = wmoS(code);
    s.num(r, 0, 301 + i, 'y'); s.put(r, 4, pad(reg.replace('EMILIA-ROMAGNA', 'EMILIA-ROM.'), 13), 'w'); s.put(r, 18, pad(cities[0][0], 10), 'c');
    if (t !== undefined) { s.put(r, 27, deg(t), tempCol(t)); s.put(r, 32, pad(w, 8), wc); }
    s.link(r, 0, 40, 301 + i);
  });
  footer(s, updated(v, 'Open-Meteo.com'));
  return { subs: [s], fast: FAST_METEO };
});
REGIONS.forEach(([reg, cities], i) => {
  const n = 301 + i;
  page(n, 'METEO ' + reg, async () => {
    const v = await cached('m' + n, 15 * 60e3, async () => asList(await getJSON(meteoUrl(cities, { daily: true }))).map(x => ({ cur: x.current, day: x.daily })));
    const subs = cities.map((city, ci) => {
      const s = title(new Screen(), 'METEO ' + reg, 'k', 'c');
      s.put(4, 1, 'ADESSO', 'y');
      cities.forEach((c, k) => {
        const cur = v.d[k]?.cur; if (!cur) return; const [w, wc] = wmo(cur.weather_code), r = 5 + k;
        s.put(r, 1, pad(c[0], 12), k === ci ? 'y' : 'w'); s.put(r, 13, deg(cur.temperature_2m), tempCol(cur.temperature_2m));
        s.put(r, 18, pad(w, 13), wc); s.right(r, lpad(Math.round(cur.wind_speed_10m), 3) + 'km/h ', 'w');
      });
      const d = v.d[ci]?.day; if (!d) return s;
      s.bar(9, 0, COLS, 'b'); s.put(9, 1, 'PREVISIONI ' + up(city[0]), 'y');
      s.put(10, 1, 'GIORNO   MIN  MAX  CIELO        PIOGGIA', 'c');
      d.time.forEach((day, k) => {
        const r = 11 + k * 2, dt = new Date(day + 'T12:00'), [w, wc] = wmo(d.weather_code[k]);
        s.put(r, 1, k === 0 ? 'OGGI' : k === 1 ? 'DOMANI' : GG[dt.getDay()] + ' ' + dt.getDate(), 'w');
        s.put(r, 9, deg(d.temperature_2m_min[k]), tempCol(d.temperature_2m_min[k])); s.put(r, 14, deg(d.temperature_2m_max[k]), tempCol(d.temperature_2m_max[k]));
        s.put(r, 20, pad(w, 13), wc); s.put(r, 34, lpad((d.precipitation_probability_max[k] ?? '-') + '%', 4), 'c');
      });
      s.put(21, 1, `Alba ${d.sunrise[0].slice(11)}   Tramonto ${d.sunset[0].slice(11)}`, 'y');
      footer(s, updated(v, 'Open-Meteo.com'));
      return s;
    });
    const prev = n === 301 ? 320 : n - 1, next = n === 320 ? 301 : n + 1;
    return { subs, fast: [['ITALIA', 300], ['◀ ' + REGIONS[prev - 301][0].slice(0, 6), prev], [REGIONS[next - 301][0].slice(0, 6) + ' ▶', next], ['EUROPA', 330]] };
  });
});
page(330, 'METEO EUROPA', async () => {
  const v = await cached('m330', 15 * 60e3, async () => asList(await getJSON(meteoUrl(EUROPE, { daily: true, days: 1 })))
    .map(x => [x.current.temperature_2m, x.current.weather_code, x.daily.temperature_2m_min[0], x.daily.temperature_2m_max[0]]));
  const s = title(new Screen(), 'METEO EUROPA', 'k', 'c');
  s.put(4, 1, 'CITTA\'      ORA  CIELO         MIN MAX', 'c');
  EUROPE.forEach(([c], i) => {
    const r = 5 + i, [t, code, mn, mx] = v.d[i] || []; if (t === undefined) return; const [w, wc] = wmo(code);
    s.put(r, 1, pad(c, 10), 'w'); s.put(r, 11, deg(t), tempCol(t)); s.put(r, 17, pad(w, 13), wc);
    s.put(r, 31, deg(mn), tempCol(mn)); s.put(r, 35, deg(mx), tempCol(mx));
  });
  footer(s, updated(v, 'Open-Meteo.com'));
  return { subs: [s], fast: FAST_METEO };
});

// 400 — earthquakes
page(400, 'TERREMOTI', async () => {
  const since = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 19);
  const v = await cached('q400', 5 * 60e3, async () => {
    let feats, src = 'INGV';
    try {
      const j = await getJSON(`https://webservices.ingv.it/fdsnws/event/1/query?starttime=${since}&minmag=2&minlat=35&maxlat=48&minlon=6&maxlon=19&orderby=time&limit=150&format=geojson`);
      feats = j.features.map(f => ({ t: Date.parse(f.properties.time + 'Z'), m: f.properties.mag, p: f.properties.place, z: f.geometry.coordinates[2] }));
    } catch {
      src = 'USGS';
      const j = await getJSON(`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${since}&minmagnitude=2.5&minlatitude=35&maxlatitude=48&minlongitude=6&maxlongitude=19&orderby=time&limit=150`);
      feats = j.features.map(f => ({ t: f.properties.time, m: f.properties.mag, p: f.properties.place, z: f.geometry.coordinates[2] }));
    }
    return { src, q: feats };
  });
  const q = v.d.q, strong = q.reduce((a, b) => (b.m > (a?.m ?? -9) ? b : a), null);
  const make = () => {
    const s = title(new Screen(), 'TERREMOTI IN ITALIA', 'w', 'r', '3 GIORNI');
    if (strong) { s.put(3, 1, 'IL PIU\' FORTE:', 'y'); s.put(3, 16, `${strong.m.toFixed(1)} ${strong.p}`.slice(0, 23), 'w'); }
    s.put(4, 1, 'DATA  ORA   MAG LOCALITA\'', 'c');
    footer(s, updated(v, v.d.src) + ' · M>=2');
    return s;
  };
  const lines = q.map(e => ({ draw: (s, r) => {
    const d = new Date(e.t), col = e.m >= 4 ? 'r' : e.m >= 3 ? 'y' : 'w';
    s.put(r, 1, `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${hhmm(d)}`, 'w');
    s.put(r, 13, e.m.toFixed(1), col, { flash: e.m >= 4 });
    s.put(r, 17, String(e.p).slice(0, 23), e.m >= 3 ? 'y' : 'c');
  } }));
  const subs = q.length ? paginate(lines, 5, 21, make).slice(0, 8) : [make().put(7, 1, 'Nessun terremoto sopra magnitudo 2.', 'g')];
  return { subs, fast: [['INDICE', 100], ['METEO', 300], ['SOLE LUNA', 500], ['ORA', 600]] };
});

// 500 — sun and moon
const SYN = 29.530588853, NEW0 = Date.UTC(2000, 0, 6, 18, 14) / 864e5;
function moon(t = Date.now()) {
  const age = ((t / 864e5 - NEW0) % SYN + SYN) % SYN, f = age / SYN;
  const illum = (1 - Math.cos(2 * Math.PI * f)) / 2;
  const names = ['LUNA NUOVA', 'LUNA CRESCENTE', 'PRIMO QUARTO', 'GIBBOSA CRESCENTE', 'LUNA PIENA', 'GIBBOSA CALANTE', 'ULTIMO QUARTO', 'LUNA CALANTE'];
  const name = names[Math.floor(f * 8 + 0.5) % 8];
  const toFull = ((0.5 - f + 1) % 1) * SYN, toNew = (1 - f) * SYN;
  return { age, f, illum, name, full: new Date(t + toFull * 864e5), nw: new Date(t + toNew * 864e5) };
}
const SUNCITIES = [['Milano', 45.46, 9.19], ['Genova', 44.41, 8.93], ['Roma', 41.89, 12.48], ['Napoli', 40.85, 14.27], ['Palermo', 38.12, 13.36], ['Zurigo', 47.37, 8.54]];
page(500, 'SOLE E LUNA', async () => {
  const s = title(new Screen(), 'SOLE E LUNA', 'k', 'y');
  const mo = moon(), cx = 15, cy = 25, ry = 14, rx = ry * 10 / 12.5;   // sextant pixels are 12.5 x 10 on screen
  for (let y = -ry; y <= ry; y++) for (let x = -Math.ceil(rx); x <= Math.ceil(rx); x++) {
    const nx = x / rx, ny = y / ry; if (nx * nx + ny * ny > 1) continue;
    const w = Math.sqrt(1 - ny * ny), k = Math.cos(2 * Math.PI * mo.f);
    const lit = mo.f < 0.5 ? nx > k * w : nx < -k * w;
    s.pix(cx + x, cy + y, lit ? 'y' : 'b');
  }
  const fd = d => `${GG[d.getDay()]} ${d.getDate()} ${MESI[d.getMonth()].slice(0, 3)}`;
  s.put(4, 18, mo.name, 'y'); s.put(6, 18, `Illuminata ${Math.round(mo.illum * 100)}%`, 'w');
  s.put(7, 18, `Eta\' ${mo.age.toFixed(1).replace('.', ',')} giorni`, 'w');
  s.put(9, 18, 'Piena:  ' + fd(mo.full), 'c'); s.put(10, 18, 'Nuova:  ' + fd(mo.nw), 'c');
  try {
    const v = await cached('m500', 3 * 3600e3, async () => asList(await getJSON('https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({
      latitude: SUNCITIES.map(c => c[1]).join(','), longitude: SUNCITIES.map(c => c[2]).join(','), daily: 'sunrise,sunset,daylight_duration', timezone: 'auto', forecast_days: 1 })))
      .map(x => [x.daily.sunrise[0].slice(11), x.daily.sunset[0].slice(11), x.daily.daylight_duration[0]]));
    s.bar(14, 0, COLS, 'b'); s.put(14, 1, 'CITTA\'      ALBA   TRAMONTO  LUCE', 'y');
    SUNCITIES.forEach(([c], i) => { const [a, t, dl] = v.d[i] || []; if (!a) return;
      s.put(15 + i, 1, pad(c, 11), 'w'); s.put(15 + i, 13, a, 'y'); s.put(15 + i, 20, t, 'm'); s.put(15 + i, 30, `${Math.floor(dl / 3600)}h${String(Math.round(dl % 3600 / 60)).padStart(2, '0')}`, 'c'); });
    footer(s, updated(v, 'Open-Meteo.com'));
  } catch { s.put(15, 1, 'Alba e tramonto non disponibili:', 'r'); s.put(16, 1, 'serve la connessione.', 'w'); footer(s, 'Fase lunare calcolata sul telefono'); }
  return { subs: [s], fast: [['INDICE', 100], ['METEO', 300], ['SISMI', 400], ['ORA', 600]] };
});

// 600 — clock, 601 — calendar
const DIG = { '0': ['111', '101', '101', '101', '111'], '1': ['010', '110', '010', '010', '111'], '2': ['111', '001', '111', '100', '111'], '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'], '5': ['111', '100', '111', '001', '111'], '6': ['111', '100', '111', '101', '111'], '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'], '9': ['111', '101', '111', '001', '111'] };
function bigDigits(s, text, x0, y0, colr, scaleX = 3, scaleY = 3) {
  let x = x0;
  for (const ch of text) {
    if (ch === ':') { for (const yy of [1, 3]) for (let a = 0; a < 2; a++) for (let b = 0; b < scaleY; b++) s.pix(x + a, y0 + yy * scaleY + b, colr); x += 4; continue; }
    DIG[ch].forEach((row, ry) => [...row].forEach((bit, rx) => { if (bit === '1') for (let a = 0; a < scaleX; a++) for (let b = 0; b < scaleY; b++) s.pix(x + rx * scaleX + a, y0 + ry * scaleY + b, colr); }));
    x += 3 * scaleX + 2;
  }
}
const isoWeek = d => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y0) / 864e5 + 1) / 7); };
page(600, 'ORA ESATTA', () => {
  const s = new Screen(), now = new Date();
  s.bar(1, 0, COLS, 'b', 2); s.center(1, 'ORA ESATTA', 'y', { dh: true });
  const hm = now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }), sec = String(now.getSeconds()).padStart(2, '0');
  bigDigits(s, hm, 6, 12, 'y', 3, 3);
  bigDigits(s, sec, 56, 18, 'c', 2, 2);
  s.center(10, `${GIORNI[now.getDay()]} ${now.getDate()} ${up(MESI[now.getMonth()])} ${now.getFullYear()}`, 'w', { dh: true });
  const doy = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 0)) / 864e5);
  const ylen = (now.getFullYear() % 4 === 0 && now.getFullYear() % 100 !== 0) || now.getFullYear() % 400 === 0 ? 366 : 365;
  s.put(13, 1, `Giorno ${doy} di ${ylen}  ·  settimana ${isoWeek(now)}`, 'c');
  const pct = doy / ylen; for (let x = 0; x < 76; x++) for (let y = 43; y < 45; y++) s.pix(2 + x, y, x / 76 < pct ? 'g' : 'b');
  s.put(15, 1, `Anno ${now.getFullYear()} trascorso al ${Math.round(pct * 100)}%`, 'g');
  const target = (m, d) => { let t = new Date(now.getFullYear(), m, d); if (t < new Date(now.getFullYear(), now.getMonth(), now.getDate())) t = new Date(now.getFullYear() + 1, m, d); return Math.round((t - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5); };
  const xmas = target(11, 25), ny = target(0, 1);
  s.put(17, 1, xmas === 0 ? 'BUON NATALE!' : `Natale tra ${xmas} giorn${xmas === 1 ? 'o' : 'i'}`, 'r', { flash: xmas === 0 });
  s.put(18, 1, ny === 0 ? 'BUON ANNO!' : `Capodanno tra ${ny} giorn${ny === 1 ? 'o' : 'i'}`, 'y');
  s.bar(20, 0, COLS, 'b'); s.put(20, 1, 'NEL MONDO', 'y');
  [['New York', 'America/New_York'], ['Londra', 'Europe/London'], ['Tokyo', 'Asia/Tokyo'], ['Sydney', 'Australia/Sydney']].forEach(([c, tz], i) => {
    const t = now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: tz });
    s.put(21 + (i >> 1), 1 + (i % 2) * 20, pad(c, 10) + t, 'w');
  });
  footer(s, 'Ora del tuo telefono');
  return { subs: [s], fast: [['INDICE', 100], ['CALENDARIO', 601], ['SOLE LUNA', 500], ['QUIZ', 700]] };
}, { live: true });

function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
function holidays(y) {
  const e = easter(y), em = new Date(e); em.setDate(e.getDate() + 1);
  const L = [[0, 1, 'Capodanno'], [0, 6, 'Epifania'], [3, 25, 'Liberazione'], [4, 1, 'Festa del Lavoro'], [5, 2, 'Festa della Repubblica'], [7, 15, 'Ferragosto'],
    [10, 1, 'Ognissanti'], [11, 8, 'Immacolata'], [11, 25, 'Natale'], [11, 26, 'Santo Stefano'], [e.getMonth(), e.getDate(), 'Pasqua'], [em.getMonth(), em.getDate(), "Lunedi' dell'Angelo"]];
  return L;
}
page(601, 'CALENDARIO', () => {
  const now = new Date(), subs = [];
  for (let k = 0; k < 3; k++) {
    const first = new Date(now.getFullYear(), now.getMonth() + k, 1), y = first.getFullYear(), m = first.getMonth();
    const s = title(new Screen(), `${up(MESI[m])} ${y}`, 'k', 'y');
    const hol = holidays(y).filter(h => h[0] === m);
    ['LU', 'MA', 'ME', 'GI', 'VE', 'SA', 'DO'].forEach((d, i) => s.put(4, 2 + i * 5, d, i === 6 ? 'r' : 'c', i > 4 ? {} : {}));
    const days = new Date(y, m + 1, 0).getDate(), off = (first.getDay() + 6) % 7;
    for (let d = 1; d <= days; d++) {
      const idx = off + d - 1, r = 6 + Math.floor(idx / 7) * 2, c = 2 + (idx % 7) * 5;
      const today = k === 0 && d === now.getDate(), isHol = hol.some(h => h[1] === d), sun = idx % 7 === 6;
      s.put(r, c, lpad(d, 2), today ? 'k' : sun || isHol ? 'r' : 'w', today ? { bg: 'y' } : {});
    }
    hol.forEach((h, i) => { s.put(18 + i, 2, lpad(h[1], 2) + ' ' + up(MESI[m]).slice(0, 3), 'r'); s.put(18 + i, 10, h[2], 'w'); });
    if (!hol.length) s.put(18, 2, 'Nessuna festa nazionale.', 'c');
    footer(s, 'In rosso domeniche e feste nazionali');
    subs.push(s);
  }
  return { subs, fast: [['INDICE', 100], ['ORA', 600], ['RICORRENZE', 103], ['QUIZ', 700]] };
});

// 700 — teletext quiz (original questions)
const QUIZ = [
  ["Qual e' il fiume piu' lungo d'Italia?", ['Tevere', 'Po', 'Adige'], 1, 'Il Po, circa 650 km.'],
  ["In che anno l'uomo ha messo piede sulla Luna?", ['1965', '1969', '1972'], 1, 'Apollo 11, luglio 1969.'],
  ['Quanti cantoni ha la Svizzera?', ['20', '23', '26'], 2, 'Sono 26.'],
  ["Qual e' il simbolo chimico dell'oro?", ['Au', 'Ag', 'Or'], 0, 'Au, dal latino aurum.'],
  ['Chi affresco\' la volta della Cappella Sistina?', ['Raffaello', 'Michelangelo', 'Leonardo'], 1, 'Michelangelo, 1508-1512.'],
  ["Qual e' il pianeta piu' grande del Sistema solare?", ['Saturno', 'Giove', 'Nettuno'], 1, 'Giove.'],
  ['Quante corde ha un violino?', ['4', '5', '6'], 0, 'Quattro: sol, re, la, mi.'],
  ["Qual e' la capitale della Lituania?", ['Riga', 'Tallinn', 'Vilnius'], 2, 'Vilnius.'],
  ['In che citta\' si trova la Mole Antonelliana?', ['Milano', 'Torino', 'Genova'], 1, 'Torino.'],
  ["Qual e' la vetta piu' alta delle Alpi?", ['Monte Bianco', 'Cervino', 'Monte Rosa'], 0, 'Il Monte Bianco, oltre 4800 m.'],
  ['Chi scrisse "I Promessi Sposi"?', ['Manzoni', 'Leopardi', 'Verga'], 0, 'Alessandro Manzoni.'],
  ["Quale gas e' piu' abbondante nell'aria?", ['Ossigeno', 'Azoto', 'Anidride carbonica'], 1, "L'azoto, circa il 78%."],
  ['In che anno cadde il Muro di Berlino?', ['1987', '1989', '1991'], 1, 'Il 9 novembre 1989.'],
  ['In che unita\' si misura la potenza?', ['Volt', 'Ampere', 'Watt'], 2, 'In watt.'],
  ["Qual e' l'isola piu' grande del Mediterraneo?", ['Sardegna', 'Sicilia', 'Cipro'], 1, 'La Sicilia.'],
  ["Qual e' il lago piu' grande d'Italia?", ['Maggiore', 'Como', 'Garda'], 2, 'Il lago di Garda.'],
  ['Quanto fa 7 x 8?', ['54', '56', '64'], 1, '56.'],
  ['Chi formulo\' la teoria della relativita\'?', ['Newton', 'Einstein', 'Fermi'], 1, 'Albert Einstein.'],
  ['Quanti giocatori per squadra in campo nel calcio?', ['10', '11', '12'], 1, 'Undici.'],
  ['Quale metallo e\' liquido a temperatura ambiente?', ['Mercurio', 'Piombo', 'Stagno'], 0, 'Il mercurio.'],
  ["In che anno fu proclamata la Repubblica Italiana?", ['1946', '1948', '1861'], 0, 'Referendum del 2 giugno 1946.'],
  ['Quante ossa ha circa un adulto?', ['106', '206', '306'], 1, 'Circa 206.'],
];
let quizAns = (() => { const q = store.get('quiz', null), day = Math.floor(Date.now() / 864e5); return q && q.day === day ? q.ans : {}; })();
function quizAnswer(i) {
  if (cur?.page !== 700 || quizAns[sub] !== undefined) return;
  quizAns[sub] = i; store.set('quiz', { day: Math.floor(Date.now() / 864e5), ans: quizAns });
  cur.subs = PAGES[700].build().subs; draw(); scheduleRecap();
}
function quizNext() { if (cur?.page === 700) subStep(1); }
function quizScore() { const ord = quizOrder(); let ok = 0, n = 0; for (const k in quizAns) { n++; if (QUIZ[ord[k]][2] === quizAns[k]) ok++; } return [ok, n]; }
function quizOrder() { const day = Math.floor(Date.now() / 864e5); return QUIZ.map((q, i) => i).sort((a, b) => ((a * 7919 + day * 104729) % 97) - ((b * 7919 + day * 104729) % 97)); }
page(700, 'TELEQUIZ', () => {
  const [pts, done] = quizScore();
  const subs = quizOrder().map((qi, k) => {
    const [q, opts, ok, why] = QUIZ[qi], s = new Screen(), ans = quizAns[k];
    s.bar(1, 0, COLS, 'm', 2); s.put(1, 1, 'TELEQUIZ', 'y', { dh: true, dw: true }); s.right(1, `DOMANDA ${k + 1} `, 'w');
    if (done) s.right(2, `PUNTI ${pts}/${done} `, 'y');
    wrap(q, 38).forEach((l, i) => s.put(5 + i * 2, 1, l, 'w', { dh: true }));
    opts.forEach((o, i) => {
      const r = 11 + i * 2, key = 'rgy'[i];
      let bg = 'b', fg = 'y';
      if (ans !== undefined && i === ok) { bg = 'g'; fg = 'k'; } else if (ans === i) { bg = 'r'; fg = 'w'; }
      s.bar(r, 0, 2, key); s.bar(r, 2, 30, bg); s.put(r, 3, 'ABC'[i] + '  ' + o, fg);
      if (ans !== undefined && (i === ok || ans === i)) s.put(r, 34, i === ok ? 'OK' : 'NO', i === ok ? 'g' : 'r');
      s.link(r, 0, 34, () => quizAnswer(i));
    });
    if (ans === undefined) {
      s.put(18, 1, 'Scegli con i tasti colorati:', 'c'); s.put(19, 1, 'ROSSO A  VERDE B  GIALLO C', 'w');
      s.put(19, 1, 'ROSSO', 'r'); s.put(19, 10, 'VERDE', 'g'); s.put(19, 19, 'GIALLO', 'y');
      s.put(20, 1, 'oppure tocca la risposta.', 'c');
    } else {
      s.bar(18, 0, COLS, ans === ok ? 'g' : 'r', 2);
      s.center(18, ans === ok ? 'GIUSTO!' : 'SBAGLIATO', ans === ok ? 'k' : 'w', { dh: true, dw: true });
      s.put(20, 1, why.slice(0, 38), 'g');
      s.put(21, 1, 'BLU: prossima domanda', 'c');
    }
    footer(s, `◀ ▶ altre domande · ? svela`, 'w');
    if (ans === undefined) { s.bar(22, 0, COLS, 'k'); s.put(22, 1, `RISPOSTA ${'ABC'[ok]}: ${opts[ok]}`.slice(0, 38), 'g', { conceal: true }); }
    return s;
  });
  return { subs, fast: [['A', () => quizAnswer(0)], ['B', () => quizAnswer(1)], ['C', () => quizAnswer(2)], ['AVANTI', quizNext]] };
}, { noRotate: true });

// 800 — test page
page(800, 'PAGINA PROVA', () => {
  const s = new Screen(), cols = ['w', 'y', 'c', 'g', 'm', 'r', 'b', 'k'];
  cols.forEach((c, i) => s.block(1, i * 5, 5, c, 12));
  s.bar(13, 0, COLS, 'k', 3); s.center(13, 'TELERETRO', 'w', { dh: true, dw: true });
  for (let x = 0; x < 80; x++) for (let y = 48; y < 54; y++) if ((x + y) % 2 === 0) s.pix(x, y, 'w');
  s.put(19, 0, ' ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789', 'y');
  s.put(20, 0, ' abcdefghijklmnopqrstuvwxyz àèéìòù@#&', 'c');
  s.put(21, 1, 'LAMPEGGIO', 'r', { flash: true }); s.put(21, 12, 'NASCOSTO', 'g', { conceal: true }); s.put(21, 22, '(premi ?)', 'w');
  footer(s, 'Pagina di prova colori e caratteri', 'w');
  return { subs: [s], fast: [['INDICE', 100], ['QUIZ', 700], ['ORA', 600], ['GUIDA', 199]] };
});

function notFound(n) {
  const s = title(new Screen(), `PAGINA ${n}`, 'w', 'r');
  s.put(4, 1, 'Questa pagina non esiste.', 'y', { dh: true });
  s.put(7, 1, 'Prova una di queste:', 'w');
  const list = Object.values(PAGES).filter(p => p.n < 301 || p.n > 320 || p.n === 308);
  list.forEach((p, i) => { const r = 9 + (i % 12), c = 1 + Math.floor(i / 12) * 20; s.num(r, c, p.n, 'y'); s.put(r, c + 4, p.name.slice(0, 15), 'w'); s.link(r, c + 4, 15, p.n); });
  return { subs: [s], fast: FAST_MAIN, notFound: true };
}
function noSignal(n) {
  const s = new Screen();
  for (let i = 0; i < 900; i++) s.pix(Math.random() * 80, 3 + Math.random() * 30, Math.random() < .5 ? 'w' : 'c');
  s.bar(13, 0, COLS, 'r', 2); s.center(13, 'NESSUN SEGNALE', 'w', { dh: true });
  s.center(16, `La pagina ${n} non e' arrivata.`, 'y');
  s.center(17, navigator.onLine ? 'Il servizio non risponde.' : 'Sei senza connessione.', 'w');
  s.center(19, 'Premi il tasto ROSSO per riprovare', 'c');
  s.link(19, 0, 40, n);
  return { subs: [s], fast: [['RIPROVA', n], ['INDICE', 100], ['ORA', 600], ['QUIZ', 700]], error: true };
}

// ---------------------------------------------------------------- renderer
const scr = document.getElementById('screen'), glow = document.getElementById('glow'), crt = document.getElementById('crt');
const off = document.createElement('canvas'); off.width = W; off.height = H;
const ox = off.getContext('2d'), sx = scr.getContext('2d'), gx = glow.getContext('2d');
let FONT = '"VT323", ui-monospace, monospace', glyphScale = 1;
function measure() { ox.font = `${CH}px ${FONT}`; const w = ox.measureText('M').width || CH * 0.5; glyphScale = (CW - 1) / w; }

let flashOn = true, reveal = false, size = 0, hold = store.get('hold', false), muted = store.get('muted', false);
let cur = null, sub = 0, typed = '', loadingTarget = null, rolling = 100;

function draw() {
  if (!cur) return;
  const s = cur.subs[sub] || cur.subs[0];
  // header row 0 and fastext row 24 are drawn on a copy
  const head = new Screen(); head.c = s.c.map(r => r.map(x => ({ ...x })));
  for (let x = 0; x < COLS; x++) head.c[0][x] = { ch: ' ', fg: 'w', bg: 'k' }, head.c[24][x] = { ch: ' ', fg: 'w', bg: 'k' };
  const shown = typed ? ('P' + typed + '---').slice(0, 4) : loadingTarget ? 'P' + rolling : 'P' + cur.page;
  head.put(0, 1, shown, typed ? 'y' : 'w');
  if (hold) head.put(0, 6, 'HOLD', 'r'); else head.put(0, 6, 'TELERETRO', 'c');
  if (cur.subs.length > 1) head.put(0, 16, `${sub + 1}/${cur.subs.length}`, 'w');
  const now = new Date();
  head.right(0, `${now.getDate()} ${up(MESI[now.getMonth()]).slice(0, 3)} ${now.toLocaleTimeString('it-IT')} `, 'y');
  (cur.fast || []).forEach(([label, n], i) => { head.put(24, i * 10 + 1, label.slice(0, 9), 'rgyc'[i]); head.link(24, i * 10, 10, n); });

  ox.fillStyle = '#000'; ox.fillRect(0, 0, W, H);
  ox.textBaseline = 'alphabetic';
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const z = head.c[r][c]; if (z.bg !== 'k') { ox.fillStyle = PAL[z.bg]; ox.fillRect(c * CW, r * CH, CW + 0.5, CH + 0.5); }
  }
  const skip = new Set();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (skip.has(r * 100 + c)) continue;
    const z = head.c[r][c], x = c * CW, y = r * CH;
    const hidden = (z.flash && !flashOn) || (z.conceal && !reveal);
    if (z.ch === null) {
      if (hidden) continue;
      ox.fillStyle = PAL[z.fg];
      for (let b = 0; b < 6; b++) if (z.mos & (1 << b)) {
        const bx = b % 2, by = Math.floor(b / 2);
        const x0 = x + Math.round(bx * CW / 2), x1 = x + Math.round((bx + 1) * CW / 2), y0 = y + by * 10, y1 = y + (by + 1) * 10;
        ox.fillRect(x0, y0, x1 - x0 + 0.5, y1 - y0 + 0.5);
      }
      continue;
    }
    if (z.dh) { skip.add((r + 1) * 100 + c); if (z.dw) skip.add((r + 1) * 100 + c + 1); }
    if (z.dw) skip.add(r * 100 + c + 1);
    if (z.ch === ' ' || hidden) continue;
    ox.fillStyle = PAL[z.fg];
    ox.setTransform(glyphScale * (z.dw ? 2 : 1), 0, 0, z.dh ? 2 : 1, x + (z.dw ? 1 : 0.5), y + CH * (z.dh ? 1.56 : 0.78));
    ox.font = `${CH}px ${FONT}`;
    ox.fillText(z.ch, 0, 0);
    ox.setTransform(1, 0, 0, 1, 0, 0);
  }
  cur.drawn = head;
  blit();
}
function blit() {
  sx.fillStyle = '#000'; sx.fillRect(0, 0, W, H);
  if (size === 0) sx.drawImage(off, 0, 0);
  else sx.drawImage(off, 0, size === 1 ? 0 : H / 2, W, H / 2, 0, 0, W, H);
  gx.clearRect(0, 0, glow.width, glow.height); gx.drawImage(scr, 0, 0, glow.width, glow.height);
}

function fit() {
  const tv = document.getElementById('tv'), cw = tv.clientWidth, ch = tv.clientHeight;
  let w = Math.min(cw, ch * 4 / 3), h = w * 3 / 4;
  crt.style.width = Math.floor(w) + 'px'; crt.style.height = Math.floor(h) + 'px';
}
addEventListener('resize', fit);

// ---------------------------------------------------------------- navigation
const ORDER = () => Object.keys(PAGES).map(Number).sort((a, b) => a - b);
let navSeq = 0, rollTimer = null;
async function go(n, { replace = false, fromHistory = false } = {}) {
  n = Number(n); typed = ''; const seq = ++navSeq;
  const p = PAGES[n];
  if (!p) { show(n, notFound(n), seq, replace, fromHistory); return; }
  loadingTarget = n; rolling = cur?.page || 100;
  clearInterval(rollTimer);
  rollTimer = setInterval(() => { rolling = rolling >= 899 ? 100 : rolling + 1; draw(); }, 55);
  let res;
  try { res = await p.build(); }
  catch (e) { res = noSignal(n); }
  if (seq !== navSeq) return;
  show(n, res, seq, replace, fromHistory);
}
function show(n, res, seq, replace, fromHistory) {
  clearInterval(rollTimer); loadingTarget = null;
  const same = cur && cur.page === n;
  cur = { page: n, ...res }; reveal = false;
  sub = same ? Math.min(sub, cur.subs.length - 1) : 0;
  const st = { p: n, tv: document.body.classList.contains('tvonly') ? 1 : 0 };
  if (!fromHistory && !same) history.pushState(st, '', '#' + n);
  else history.replaceState({ ...(history.state || {}), p: n }, '', '#' + n);
  updateRemote(); draw(); scheduleRecap(); restartRotate();
}
addEventListener('popstate', e => {
  if (document.body.classList.contains('tvonly') && !e.state?.tv) setTvOnly(false, true);
  const n = e.state?.p ?? (Number(location.hash.slice(1)) || 100);
  if (n !== cur?.page) go(n, { fromHistory: true });
});

let rotTimer = null;
function restartRotate() {
  clearInterval(rotTimer);
  rotTimer = setInterval(() => {
    if (!cur || hold || PAGES[cur.page]?.noRotate || cur.subs.length < 2 || loadingTarget) return;
    sub = (sub + 1) % cur.subs.length; reveal = false; draw(); updateRemote(); scheduleRecap();
  }, 18000);
}
function step(d) { const o = ORDER(); let i = o.indexOf(cur?.page); if (i < 0) i = o.findIndex(x => x > (cur?.page || 100)) - (d > 0 ? 1 : 0); go(o[(i + d + o.length) % o.length]); }
function subStep(d) { if (!cur || cur.subs.length < 2) return; sub = (sub + d + cur.subs.length) % cur.subs.length; reveal = false; draw(); updateRemote(); scheduleRecap(); restartRotate(); }
function digit(d) {
  if (!typed && d === '0') return;
  typed += d; draw(); updateRemote();
  if (typed.length === 3) { const n = typed; setTimeout(() => go(n), 150); }
}

// clock, flashing and live pages
setInterval(() => {
  flashOn = !flashOn;
  if (cur && PAGES[cur.page]?.live && !loadingTarget && !document.hidden) {
    const r = PAGES[cur.page].build(); cur.subs = r.subs;
  }
  if (!document.hidden) draw();
}, 500);
// refresh live-data pages every 10 minutes while open
setInterval(() => { if (cur && !loadingTarget && !document.hidden && cur.page !== 700) go(cur.page, { replace: true }); }, 10 * 60e3);

// ---------------------------------------------------------------- remote control
const led = document.getElementById('led'), lampEl = document.getElementById('lamp');
const SEG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
function seg7(str) {
  const P = { a: '2,1 10,1 9,3 3,3', b: '10.5,1.5 10.5,9 9,8.2 9,3', c: '10.5,11 10.5,18.5 9,17 9,11.8', d: '2,19 10,19 9,17 3,17', e: '1.5,11 1.5,18.5 3,17 3,11.8', f: '1.5,1.5 1.5,9 3,8.2 3,3', g: '2.3,10 3,9 9,9 9.7,10 9,11 3,11' };
  let out = '';
  [...str].forEach((ch, i) => { const on = SEG[ch] || ''; for (const k in P) out += `<polygon transform="translate(${i * 14},0)" points="${P[k]}" fill="${on.includes(k) ? '#ff3b2f' : '#3a0a0a'}"/>`; });
  return `<svg viewBox="0 0 ${str.length * 14 - 2} 20" preserveAspectRatio="xMidYMid meet">${out}</svg>`;
}
function updateRemote() {
  const txt = typed ? (typed + '---').slice(0, 3) : String(loadingTarget || cur?.page || 100);
  led.innerHTML = seg7(txt); led.setAttribute('aria-label', 'Pagina ' + txt);
  (cur?.fast || []).forEach(([label], i) => { const b = document.querySelector(`[data-k=f${i}]`); b.querySelector('span').textContent = label.replace(/[◀▶]\s?|\s?[◀▶]/g, '').slice(0, 7); b.setAttribute('aria-label', label); });
  document.getElementById('kHold').classList.toggle('on', hold);
  document.getElementById('kReveal').classList.toggle('on', reveal);
  document.getElementById('kSize').classList.toggle('on', size > 0);
  document.getElementById('kMute').classList.toggle('on', muted);
}
let actx = null;
function lamp() {
  lampEl.classList.add('on'); setTimeout(() => lampEl.classList.remove('on'), 120);
  if (muted) return;
  navigator.vibrate?.(8);
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    const o = actx.createOscillator(), g = actx.createGain(); o.type = 'square'; o.frequency.value = 1500;
    g.gain.setValueAtTime(0.04, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.03);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.035);
  } catch {}
}
function press(k) {
  lamp();
  if (/^\d$/.test(k)) return digit(k);
  if (k === 'pplus') return step(1);
  if (k === 'pminus') return step(-1);
  if (k === 'subnext') return subStep(1);
  if (k === 'subprev') return subStep(-1);
  if (k === 'index') return go(100);
  if (/^f\d$/.test(k)) { const f = cur?.fast?.[+k[1]]; if (f) typeof f[1] === 'function' ? f[1]() : go(f[1]); return; }
  if (k === 'hold') { hold = !hold; store.set('hold', hold); }
  if (k === 'reveal') reveal = !reveal;
  if (k === 'size') size = (size + 1) % 3;
  if (k === 'mute') { muted = !muted; store.set('muted', muted); }
  if (k === 'share') return share();
  if (k === 'tvonly') return setTvOnly(true);
  draw(); updateRemote();
}
document.getElementById('remote').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); });

// TV-only mode (remote hidden): the screen fills the display like an old TV
let wake = null;
async function keepAwake() { try { if (document.body.classList.contains('tvonly') && !document.hidden) wake = await navigator.wakeLock?.request('screen'); } catch {} }
const hint = document.getElementById('hint');
function setTvOnly(on, fromHistory = false) {
  document.body.classList.toggle('tvonly', on); fit();
  if (on) {
    if (!fromHistory) history.pushState({ p: cur?.page, tv: 1 }, '', location.hash);
    hint.classList.add('show'); setTimeout(() => hint.classList.remove('show'), 2500); keepAwake();
  } else { wake?.release?.(); wake = null; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { keepAwake(); draw(); } });

// tapping the screen: page numbers are links; elsewhere in TV-only mode brings back the remote
let touchX = null;
scr.addEventListener('pointerdown', e => { touchX = e.clientX; });
scr.addEventListener('pointerup', e => {
  const rect = scr.getBoundingClientRect(), dx = e.clientX - (touchX ?? e.clientX);
  if (Math.abs(dx) > rect.width * 0.12) { subStep(dx < 0 ? 1 : -1); lamp(); return; }
  let cx = (e.clientX - rect.left) / rect.width * COLS, cy = (e.clientY - rect.top) / rect.height * ROWS;
  if (size === 1) cy = cy / 2; else if (size === 2) cy = ROWS / 2 + cy / 2;
  const z = cur?.drawn?.cell(Math.floor(cy), Math.floor(cx));
  if (z?.link) { lamp(); typeof z.link === 'function' ? z.link() : go(z.link); return; }
  if (document.body.classList.contains('tvonly')) history.back();
});
scr.addEventListener('mousemove', e => {
  const rect = scr.getBoundingClientRect(); let cy = (e.clientY - rect.top) / rect.height * ROWS;
  if (size === 1) cy = cy / 2; else if (size === 2) cy = ROWS / 2 + cy / 2;
  const z = cur?.drawn?.cell(Math.floor(cy), Math.floor((e.clientX - rect.left) / rect.width * COLS));
  scr.style.cursor = z?.link ? 'pointer' : 'default';
});

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('#sharePanel')) return;
  const k = e.key, map = { ArrowUp: 'pplus', ArrowDown: 'pminus', ArrowRight: 'subnext', ArrowLeft: 'subprev', PageUp: 'pplus', PageDown: 'pminus',
    r: 'f0', g: 'f1', y: 'f2', b: 'f3', h: 'hold', '?': 'reveal', s: 'size', m: 'mute', i: 'index', Home: 'index' };
  if (/^\d$/.test(k)) { press(k); e.preventDefault(); return; }
  if (k === 'Escape') { setTvOnly(!document.body.classList.contains('tvonly')); return; }
  const a = map[k] || map[k.toLowerCase()];
  if (a) { press(a); e.preventDefault(); }
});

// ---------------------------------------------------------------- share
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let recap = null, recapTimer = null;
function scheduleRecap() {
  clearTimeout(recapTimer);
  recapTimer = setTimeout(() => {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 960; const x = c.getContext('2d');
    x.fillStyle = '#111'; x.fillRect(0, 0, 1080, 960);
    x.drawImage(off, 40, 40, 1000, 750);
    x.fillStyle = '#2236ff'; x.fillRect(40, 810, 1000, 110);
    x.fillStyle = '#ffff33'; x.font = `64px ${FONT}`; x.fillText(`TELERETRO · PAGINA ${cur.page}`, 64, 870);
    x.fillStyle = '#ffffff'; x.font = `36px ${FONT}`; x.fillText(GAME_URL.replace(/^https?:\/\//, '') + '#' + cur.page, 64, 906);
    recap = new Promise(res => c.toBlob(res, 'image/png'));
  }, 400);
}
async function share() {
  const link = GAME_URL + '#' + (cur?.page || 100);
  const [qp, qn] = quizScore();
  const text = cur?.page === 700 && qn ? `Ho fatto ${qp} su ${qn} al TeleQuiz di TeleRetro. Prova anche tu: ${link}` : `Pagina ${cur?.page || 100} di TeleRetro, il teletext del Paolo's Arcade: ${link}`;
  const blob = recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], `teleretro-${cur?.page || 100}.png`, { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text, link);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'TeleRetro', text, url: link });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text, link);
}
function sharePanel(file, text, link) {
  document.querySelector('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Condividi');
  d.innerHTML = `<header><h2>CONDIVIDI</h2><button type="button" data-a="close" aria-label="Chiudi">✕</button></header>
    ${src ? `<img src="${src}" alt="Immagine della pagina">` : ''}
    <textarea readonly rows="3" aria-label="Testo da condividere"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copia immagine</button>' : ''}<button type="button" data-a="txt">Copia testo + link</button>${src ? '<button type="button" data-a="save">Scarica immagine</button>' : ''}${navigator.share ? '<button type="button" data-a="more">Altro…</button>' : ''}</div>
    <p role="status">${src ? "Copia l'immagine e incollala (Ctrl+V, ⌘V su Mac) in una chat o in una mail. Poi fai lo stesso con testo e link." : 'Copia il testo e incollalo in una chat o in una mail.'}</p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Immagine copiata. Ora incollala nella chat.'); } catch { save(); say("Qui l'immagine non si puo' copiare, quindi e' stata scaricata."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Testo e link copiati.'); } catch { box.select(); say('Testo selezionato: premi Ctrl+C per copiarlo.'); }
    if (a === 'save') { save(); say('Immagine scaricata.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'TeleRetro', text, url: link }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

// ---------------------------------------------------------------- start
(async () => {
  fit();
  try { await Promise.race([document.fonts.load(`${CH}px "VT323"`), new Promise(r => setTimeout(r, 2500))]); } catch {}
  if (!document.fonts.check(`${CH}px "VT323"`)) FONT = 'ui-monospace, "Courier New", monospace';
  measure(); updateRemote();
  const start = Number(location.hash.slice(1)) || 100;
  history.replaceState({ p: start }, '', '#' + start);
  cur = { page: start, subs: [new Screen()], fast: FAST_MAIN };
  go(start, { fromHistory: true });
  window.appStarted = true;
})();
