// The sample year: what past years say about a date, laid onto the calendar of the chosen year.
// Easter, Ascension, Pentecost and Corpus Christi are matched by their distance from Easter, the days around
// Christmas and New Year by date, every other day by the same weekday in the same week.
const DAY = 864e5, U = (y, m, d) => Date.UTC(y, m - 1, d), iso = t => new Date(t).toISOString().slice(0, 10);
const easterOf = {};
export function easter(y) {
  if (easterOf[y]) return easterOf[y];
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return easterOf[y] = U(y, Math.floor((h + l - 7 * m + 114) / 31), (h + l - 7 * m + 114) % 31 + 1);
}
const feast = o => (o >= -4 && o <= 2) || (o >= 38 && o <= 42) || (o >= 47 && o <= 51) || (o >= 59 && o <= 63);
const xmas = t => { const s = iso(t).slice(5); return s >= '12-23' || s <= '01-06'; };
const still = d => ['12-24', '12-25', '12-31'].includes(d.slice(5));   // reliably clear, so they say nothing about their neighbours
const FEASTS = { '-2': 'Good Friday', 0: 'Easter Sunday', 1: 'Easter Monday', 39: 'Ascension', 49: 'Pentecost', 50: 'Whit Monday', 60: 'Corpus Christi' };
const FIXED = { '01-01': 'New Year', '05-01': 'Labour Day', '08-01': 'Swiss National Day', '08-15': 'Assumption', '11-01': "All Saints' Day", '12-08': 'Immaculate Conception', '12-25': 'Christmas Day', '12-26': "St Stephen's Day" };
export const feastName = d => { const t = Date.parse(d); return FEASTS[Math.round((t - easter(+d.slice(0, 4))) / DAY)] || FIXED[d.slice(5)] || ''; };
// Queue assumed for a past day that nobody reported, by month: the lower third of measured days (Jul to Dec), cautious guesses before.
export const QUIET = { n: [.3, .5, .7, 1.2, 1.5, 2, 4, 2, 2, .3, 0, 0], s: [.5, .3, .5, 1.5, 1.5, 2, 3.5, 4, 3.5, 2, 0, 0] };
// Holiday travel days around New Year are busier than the rest of December and January, reported or not.
const quiet = (d, k) => { const s = d.slice(5); if (still(d)) return 0; if (s >= '12-26') return k === 'n' ? 2 : 1.5; if (s <= '01-06') return k === 'n' ? .5 : 3; return QUIET[k][+d.slice(5, 7) - 1]; };
export function matches(d, before, from = 2021) {
  const t = Date.parse(d), Y = +d.slice(0, 4), off = Math.round((t - easter(Y)) / DAY), out = [];
  const put = (x, w) => { if (iso(x) < before && iso(x) !== d) out.push({ d: iso(x), w }); };
  for (let y = from; y <= +before.slice(0, 4); y++) {
    if (feast(off)) { put(easter(y) + off * DAY, 1); continue; }
    if (xmas(t)) { const b = U(y, +d.slice(5, 7), +d.slice(8)); put(b, 1); for (const s of [-1, 1]) if (xmas(b + s * DAY) && !still(d) && !still(iso(b + s * DAY))) put(b + s * DAY, .25); continue; }
    let b = U(y, +d.slice(5, 7), +d.slice(8)); b += ((new Date(t).getUTCDay() - new Date(b).getUTCDay() + 10) % 7 - 3) * DAY;   // same weekday, at most 3 days away
    for (const [s, w] of [[0, 1], [-7, .5], [7, .5]]) { const x = b + s * DAY, yy = +iso(x).slice(0, 4); if (!feast(Math.round((x - easter(yy)) / DAY)) && !xmas(x)) put(x, w); }
  }
  return out;
}
export function estimate(d, k, days, before, from) {
  const m = matches(d, before, from), q = quiet(d, k); let s = q * .8, w = .8, known = 0, solid = 0;
  for (const x of m) { const e = days[x.d]?.[k], ww = x.w * (e ? 1 : .35); s += ww * (e ? e.km : q); w += ww; if (e) { known++; solid += x.w; } }
  return { km: Math.round(s / w * 10) / 10, known, solid, m };
}
