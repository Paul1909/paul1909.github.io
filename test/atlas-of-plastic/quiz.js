// Atlas of Plastic: quiz. Questions are generated from the atlas data, so every round is different.
import { FAMILIES, PROPS, CODES, LEVELS, MATERIALS } from './data.js';

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const short = m => m.name.replace(/ \(.*\)$/, '');
const label = m => `${short(m)} (${m.abbr})`;
const isNum = v => typeof v === 'number' && isFinite(v);
const num = (v, log) => isNum(v) ? v : Array.isArray(v) && v.every(isNum) ? (log ? Math.sqrt(v[0] * v[1]) : (v[0] + v[1]) / 2) : NaN;
const fmt = x => Math.abs(x) >= 100 ? String(Math.round(x)) : Math.abs(x) >= 10 ? String(Math.round(x * 10) / 10) : String(Number(x.toPrecision(2)));
const fmtV = v => Array.isArray(v) ? `${fmt(v[0])}–${fmt(v[1])}` : fmt(v);
const unitOf = k => PROPS[k].unit === '°C' ? ' °C' : PROPS[k].unit === '%' ? ' %' : ' ' + PROPS[k].unit;
const words = s => (s.toLowerCase().match(/[a-z]{4,}/g) || []).filter(w => !['with', 'from', 'that', 'and', 'parts', 'cases', 'used'].includes(w));
const stripEmoji = s => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();
const PLAIN = /\(|Nylon|Polyester|Rayon|Viscose|Celluloid|SMR|Crepe|Ebonite|Buna|GR-S|Parkesine|original/;
const SOLID = MATERIALS.filter(m => m.family !== 'elastomer' && !['aramid', 'eps', 'pur'].includes(m.id));

function Q(text, correct, wrongs, explain, open) {
  const opts = [...new Set([correct, ...wrongs])];
  if (opts.length < 4) return null;
  return { text, options: shuffle(opts.slice(0, 4)), correct, explain, open };
}
function others(m, n, ok = () => true) { return shuffle(MATERIALS.filter(x => x !== m && ok(x))).slice(0, n); }

// ---------- Easy: everyday names, uses and recycling ----------
const easy = [
  () => {
    const m = rnd(MATERIALS.filter(x => x.trade.some(t => !PLAIN.test(t))));
    const t = rnd(m.trade.filter(t => !PLAIN.test(t))), w0 = t.split(' ')[0].toLowerCase();
    return Q(`“${t}” is a trade name for which plastic?`, label(m), others(m, 3, x => !x.trade.join(' ').toLowerCase().includes(w0)).map(label), m.hook, m.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => !['alkyd', 'cellophane', 'cs', 'nr'].includes(x.id)));
    return Q(`What does ${m.abbr} stand for?`, short(m), others(m, 3, x => x.family === m.family || Math.random() < .4).map(short), m.hook, m.id);
  },
  () => {
    const m = rnd(MATERIALS), app = stripEmoji(rnd(m.apps)), ws = words(app);
    return Q(`Which plastic is used for: ${app}?`, label(m), others(m, 3, x => !ws.some(w => x.apps.join(' ').toLowerCase().includes(w) || x.hook.toLowerCase().includes(w))).map(label), m.hook, m.id);
  },
  () => {
    const c = rnd([1, 2, 3, 4, 5, 6]);
    return Q(`Which plastic carries resin code ${c} in the recycling triangle?`, `${CODES[c].name} (${CODES[c].abbr})`,
      shuffle([1, 2, 3, 4, 5, 6].filter(x => x !== c)).slice(0, 3).map(x => `${CODES[x].name} (${CODES[x].abbr})`), CODES[c].text);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => x.recycle.level === 3));
    return Q('Which of these is widely recycled?', label(m), others(m, 3, x => x.recycle.level <= 1).map(label), m.recycle.how, m.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => x.recycle.level === 0 && x.family === 'thermoset'));
    return Q('Which of these can NOT be melted down and recycled like a bottle?', label(m), others(m, 3, x => x.type === 'thermoplastic' && x.recycle.level >= 1).map(label),
      'Thermosets are cured into one 3D network: they never melt again. ' + m.recycle.how, m.id);
  },
];

// ---------- Medium: history, people and families ----------
const decade = y => `${Math.floor(y / 10) * 10}s`;
const whoShort = m => m.who.split(/[;(]/)[0].replace(/,\s*$/, '').trim();
const medium = [
  () => {
    const m = rnd(MATERIALS), d = decade(m.year);
    const pool = shuffle([...new Set(MATERIALS.map(x => decade(x.year)))].filter(x => x !== d));
    return Q(`In which decade did ${label(m)} appear?`, d, pool.slice(0, 3), `${m.year}: ${m.who}.`, m.id);
  },
  () => {
    const m = rnd(MATERIALS);
    return Q(`Who is behind ${label(m)}?`, whoShort(m), others(m, 3, x => whoShort(x) !== whoShort(m)).map(whoShort), m.fact, m.id);
  },
  () => {
    const m = rnd(MATERIALS);
    const fams = shuffle(Object.keys(FAMILIES).filter(f => f !== m.family)).slice(0, 3).map(f => FAMILIES[f].name);
    return Q(`Which family does ${label(m)} belong to?`, FAMILIES[m.family].name, fams, FAMILIES[m.family].blurb, m.id);
  },
  () => {
    const set = []; for (const m of shuffle([...MATERIALS])) if (set.every(x => Math.abs(x.year - m.year) >= 8)) { set.push(m); if (set.length === 4) break; }
    const old = set.reduce((a, b) => a.year < b.year ? a : b);
    return Q('Which of these is the oldest?', label(old), set.filter(x => x !== old).map(label), set.sort((a, b) => a.year - b.year).map(x => `${x.abbr} ${x.year}`).join(' · '), old.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => x.type === 'thermoset'));
    return Q('Which of these is a thermoset?', label(m), others(m, 3, x => x.type === 'thermoplastic').map(label), 'A thermoset cures into a 3D network once and never melts again. ' + m.hook, m.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => /^semicrystalline$/.test(x.structure)));
    return Q('Which of these is semicrystalline, with a sharp melting point?', label(m), others(m, 3, x => /^amorphous$/.test(x.structure)).map(label),
      'Semicrystalline plastics have ordered regions that melt at one temperature; amorphous ones soften gradually over a range.', m.id);
  },
];

// ---------- Hard: engineering data ----------
const CMP = ['E', 'ts', 'el', 'izod', 'tg', 'tmax', 'rho', 'loi', 'cte', 'wa'];
function spread(k) {
  const log = PROPS[k].log;
  const items = shuffle(SOLID.map(m => ({ m, v: num(m.props?.[k], log) })).filter(x => isFinite(x.v) && (!log || x.v > 0)));
  const out = [];
  const far = (a, b) => log ? Math.max(a, b) / Math.min(a, b) > 1.35 : Math.abs(a - b) > (k === 'rho' ? 0.12 : k === 'tg' || k === 'tmax' ? 18 : k === 'cte' ? 25 : k === 'loi' ? 4 : 0.15 * Math.max(Math.abs(a), Math.abs(b)));
  for (const it of items) if (out.every(o => far(o.v, it.v))) { out.push(it); if (out.length === 4) break; }
  return out.length === 4 ? out : null;
}
const hard = [
  () => {
    const k = rnd(CMP), set = spread(k); if (!set) return null;
    const hi = Math.random() < .6, best = set.reduce((a, b) => (hi ? a.v > b.v : a.v < b.v) ? a : b);
    return Q(`Which has the ${hi ? 'highest' : 'lowest'} ${PROPS[k].label.toLowerCase()}?`, label(best.m), set.filter(x => x !== best).map(x => label(x.m)),
      set.sort((a, b) => b.v - a.v).map(x => `${x.m.abbr} ${fmtV(x.m.props[k])}`).join(' · ') + unitOf(k), best.m.id);
  },
  () => {
    const k = rnd(['E', 'ts', 'tg', 'tmax', 'rho', 'el']), set = spread(k); if (!set) return null;
    const t = set[0];
    return Q(`About how much is the ${PROPS[k].label.toLowerCase()} of ${label(t.m)}?`, fmtV(t.m.props[k]) + unitOf(k), set.slice(1).map(x => fmtV(x.m.props[k]) + unitOf(k)),
      set.map(x => `${x.m.abbr} ${fmtV(x.m.props[k])}`).join(' · ') + unitOf(k), t.m.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => x.proc && /^Yes/.test(x.proc.dry)));
    return Q('Which of these must be dried before injection moulding?', label(m), others(m, 3, x => x.proc && x.proc.dry === 'No').map(label), `${m.abbr}: ${m.proc.dry}. Moisture in the melt causes bubbles or breaks the chains.`, m.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => x.chem && ['E', 'G'].includes(x.chem.solvents)));
    return Q('Which of these resists organic solvents best?', label(m), others(m, 3, x => x.chem && x.chem.solvents === 'P').map(label), m.pros.join(' · '), m.id);
  },
  () => {
    const m = rnd(MATERIALS.filter(x => (x.props?.loi ?? 0) >= 30 || x.props?.ul === 'V0'));
    return Q('Which of these is the most fire-resistant?', label(m), others(m, 3, x => x.props?.ul === 'HB' && (x.props?.loi ?? 99) < 21).map(label),
      `${m.abbr}: ${m.props.loi ? 'oxygen index ' + m.props.loi + ' %' : ''}${m.props.ul ? ', UL 94 ' + m.props.ul : ''}. Plastics with an oxygen index above 21 % stop burning in normal air.`, m.id);
  },
  () => rnd(FIXED_HARD)(),
];
const FIXED_HARD = [
  () => Q('A part is marked >PA66-GF30<. What does “GF30” mean?', '30 % glass fibre', ['Grade F, 30 mm thick', 'Flame class 30', '30 % graphite filler'],
    'ISO 1043 / 11469 marking: polyamide 66 with 30 % glass fibre. Dismantlers sort parts by it.', 'pa66'),
  () => Q('What happens to an amorphous plastic above its glass transition temperature (Tg)?', 'It goes from rigid and glassy to soft and rubbery', ['It melts into a thin liquid at once', 'It cross-links and hardens', 'It turns crystalline'],
    'Below Tg the chains are frozen; above it they can move, so stiffness drops sharply over a few degrees.'),
  () => Q('What does the limiting oxygen index (LOI) measure?', 'The minimum oxygen level that keeps it burning', ['How fast it absorbs oxygen from air', 'How much oxygen passes through a film', 'Its resistance to oxidising acids'],
    'Air is ~21 % oxygen, so plastics with LOI above about 21 % self-extinguish. PTFE is above 95 %.', 'ptfe'),
  () => Q('Why do semicrystalline plastics usually shrink more in the mould than amorphous ones?', 'Crystals pack the chains more densely as they form', ['They absorb water while cooling', 'They contain more filler', 'Their moulds are hotter'],
    'Typical shrinkage: 1–5 % for semicrystalline (PE, PP, POM, PA) against 0.3–0.9 % for amorphous (PS, ABS, PC, PMMA).'),
  () => Q('Which property makes PTFE ideal for bearings that must not stick when starting?', 'Its static and dynamic friction are equal', ['Its very high stiffness', 'Its high melting flow', 'Its transparency'],
    'No stick-slip: PTFE starts moving as easily as it keeps moving, with the lowest friction of any solid.', 'ptfe'),
  () => Q('A nylon (PA 6) gear swells and gets softer in a humid room. Why?', 'Polyamides absorb water, which plasticises them', ['UV light breaks the chains', 'It keeps crystallising slowly', 'It loses its glass fibres'],
    'PA 6 takes up 2.5–3 % water in 24 h and up to ~9 % at saturation, so stiffness drops from ~2.5 GPa dry to ~0.7 GPa wet.', 'pa6'),
];

const GEN = { easy, medium, hard };
export const LEVEL_INFO = {
  easy: { name: 'Easy', blurb: 'Trade names, everyday uses and recycling codes' },
  medium: { name: 'Medium', blurb: 'History, inventors and plastic families' },
  hard: { name: 'Hard', blurb: 'Engineering data, processing and fire behaviour' },
};
export function makeRound(level, n = 10) {
  const gens = GEN[level], out = [], seen = new Set();
  let tries = 0;
  while (out.length < n && tries++ < 400) {
    const g = gens[out.length % gens.length === 0 ? Math.floor(Math.random() * gens.length) : Math.floor(Math.random() * gens.length)];
    let q = null; try { q = g(); } catch { q = null; }
    if (!q || seen.has(q.text)) continue;
    seen.add(q.text); out.push(q);
  }
  return out;
}
