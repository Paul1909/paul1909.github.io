// Cube engine: pure maths, no drawing. Used by the page and by the solver worker.
// A state is an array of 54 sticker ids: state[place] = the sticker now sitting there.
// Places run U R F D L B, nine each, read left to right, top to bottom.
const Cube = (() => {
  const FACES = 'URFDLB';
  const PLACE = [];
  const layout = {
    U: (r, c) => [[c - 1, 1, r - 1], [0, 1, 0]], R: (r, c) => [[1, 1 - r, 1 - c], [1, 0, 0]],
    F: (r, c) => [[c - 1, 1 - r, 1], [0, 0, 1]], D: (r, c) => [[c - 1, -1, 1 - r], [0, -1, 0]],
    L: (r, c) => [[-1, 1 - r, c - 1], [-1, 0, 0]], B: (r, c) => [[1 - c, 1 - r, -1], [0, 0, -1]],
  };
  for (const f of FACES) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const [p, n] = layout[f](r, c); PLACE.push({ p, n, f });
  }
  const key = (p, n) => p.join() + '|' + n.join();
  const at = new Map(PLACE.map((o, i) => [key(o.p, o.n), i]));

  // axis, layers, quarter turns about +axis (negative = clockwise seen from +axis)
  const BASE = {
    R: [0, [1], -1], L: [0, [-1], 1], M: [0, [0], 1], x: [0, [-1, 0, 1], -1], r: [0, [0, 1], -1], l: [0, [-1, 0], 1],
    U: [1, [1], -1], D: [1, [-1], 1], E: [1, [0], 1], y: [1, [-1, 0, 1], -1], u: [1, [0, 1], -1], d: [1, [-1, 0], 1],
    F: [2, [1], -1], B: [2, [-1], 1], S: [2, [0], -1], z: [2, [-1, 0, 1], -1], f: [2, [0, 1], -1], b: [2, [-1, 0], 1],
  };
  const spin = (v, a, q) => {
    let [x, y, z] = v;
    for (let i = ((q % 4) + 4) % 4; i--;) [x, y, z] = a === 0 ? [x, -z, y] : a === 1 ? [z, y, -x] : [-y, x, z];
    return [x + 0, y + 0, z + 0].map(n => n === 0 ? 0 : n);
  };
  const cache = {};
  function move(name) {
    if (cache[name]) return cache[name];
    const m = /^([URFDLBMESxyzurfdlb])(2?)('?)$/.exec(name); if (!m) throw Error('bad move ' + name);
    const [axis, layers, q] = BASE[m[1]];
    const turns = q * (m[2] ? 2 : 1) * (m[3] ? -1 : 1);
    const from = PLACE.map((_, i) => i);
    PLACE.forEach((o, i) => { if (layers.includes(o.p[axis])) from[at.get(key(spin(o.p, axis, turns), spin(o.n, axis, turns)))] = i; });
    return cache[name] = { name, base: m[1], axis, layers, turns, from };
  }
  const solved = () => PLACE.map((_, i) => i);
  const apply = (s, name) => { const { from } = move(name); return from.map(i => s[i]); };
  const parse = t => t.trim().split(/\s+/).filter(Boolean);
  const run = (s, seq) => seq.reduce(apply, s);
  const inverse = n => n.includes('2') ? n : n.endsWith("'") ? n.slice(0, -1) : n + "'";
  // name of the turn "axis, one layer, q quarter turns"
  function nameOf(axis, layer, q) {
    q = ((q % 4) + 4) % 4; if (!q) return null;
    const b = Object.keys(BASE).find(k => BASE[k][0] === axis && BASE[k][1].length === 1 && BASE[k][1][0] === layer);
    return q === 2 ? b + '2' : (q === 1 ? 1 : -1) === BASE[b][2] ? b : b + "'";
  }
  function order(seq) {
    const p = run(solved(), seq), seen = new Set(); let n = 1;
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    p.forEach((_, i) => { let l = 0; while (!seen.has(i)) { seen.add(i); i = p[i]; l++; } if (l) n = n * l / gcd(n, l); });
    return n;
  }
  const faceOf = i => i / 9 | 0;
  const isSolved = s => [0, 1, 2, 3, 4, 5].every(f => s.slice(f * 9, f * 9 + 9).every(i => faceOf(i) === faceOf(s[f * 9])));

  // ---- pieces ----
  const PIECES = []; const pieceAt = [];
  PLACE.forEach((o, i) => {
    let k = PIECES.findIndex(q => q.p.join() === o.p.join());
    if (k < 0) { k = PIECES.length; PIECES.push({ p: o.p, s: [] }); }
    PIECES[k].s.push(i); pieceAt[i] = k;
  });
  PIECES.forEach(q => q.kind = q.s.length === 3 ? 'corner' : q.s.length === 2 ? 'edge' : 'centre');

  // What one run of a sequence does: which pieces travel, which only turn on the spot.
  function effect(seq) {
    const s = run(solved(), seq), to = {}, touched = new Set(), spot = [], cycles = [];
    s.forEach((id, place) => { to[pieceAt[id]] = pieceAt[place]; if (id !== place) touched.add(pieceAt[id]); });
    const seen = new Set();
    for (const k of touched) {
      if (seen.has(k)) continue;
      if (to[k] === k) { if (PIECES[k].kind !== 'centre') spot.push(k); seen.add(k); continue; }
      const c = []; let j = k; while (!seen.has(j)) { seen.add(j); c.push(j); j = to[j]; } cycles.push(c);
    }
    const words = [];
    for (const kind of ['corner', 'edge', 'centre']) {
      const cs = cycles.filter(c => PIECES[c[0]].kind === kind), pl = kind + 's';
      const pairs = cs.filter(c => c.length === 2).length;
      if (pairs) words.push(pairs === 1 ? `2 ${pl} swap` : `${pairs * 2} ${pl} swap in pairs`);
      const by = {}; cs.filter(c => c.length > 2).forEach(c => by[c.length] = (by[c.length] || 0) + 1);
      for (const l in by) words.push(`${by[l] > 1 ? by[l] + ' × ' : ''}${l} ${pl} cycle`);
      const n = spot.filter(k => PIECES[k].kind === kind).length;
      if (n) words.push(`${n} ${n > 1 ? pl : kind} ${kind === 'corner' ? 'twist' : 'flip'}`);
    }
    return { touched, spot, cycles, words };
  }

  // ---- reading a real cube ----
  const CORNERS = [[8, 9, 20], [6, 18, 38], [0, 36, 47], [2, 45, 11], [29, 26, 15], [27, 44, 24], [33, 53, 42], [35, 17, 51]];
  const EDGES = [[5, 10], [7, 19], [3, 37], [1, 46], [32, 16], [28, 25], [30, 43], [34, 52], [23, 12], [21, 41], [50, 39], [48, 14]];
  const cornerName = CORNERS.map(c => c.map(i => FACES[faceOf(i)]).join(''));
  const edgeName = EDGES.map(c => c.map(i => FACES[faceOf(i)]).join(''));
  const parity = a => { let p = 0; for (let i = 0; i < a.length; i++) for (let j = 0; j < i; j++) if (a[j] > a[i]) p ^= 1; return p; };
  // letters: 54 characters of URFDLB (by centre colour)
  function toCubie(t) {
    const cp = [], co = [], ep = [], eo = [], bad = [];
    CORNERS.forEach((c, i) => {
      const w = c.map(j => t[j]).join('');
      for (let o = 0; o < 3; o++) { const k = cornerName.indexOf(w.slice(o) + w.slice(0, o)); if (k >= 0) { cp[i] = k; co[i] = o; return; } }
      bad.push(...c);
    });
    EDGES.forEach((c, i) => {
      const w = c.map(j => t[j]).join(''); let k = edgeName.indexOf(w), o = 0;
      if (k < 0) { k = edgeName.indexOf(w[1] + w[0]); o = 1; }
      if (k >= 0) { ep[i] = k; eo[i] = o; } else bad.push(...c);
    });
    const twice = (perm, slots) => slots.forEach((c, i) => { if (perm[i] !== undefined && perm.some((v, j) => j !== i && v === perm[i])) bad.push(...c); });
    twice(cp, CORNERS); twice(ep, EDGES);
    return { cp, co, ep, eo, bad };
  }
  function check(t) {
    const c = toCubie(t), sum = a => a.reduce((x, y) => x + y, 0);
    if (c.bad.length) return { ok: false, why: 'Check the glowing pieces', bad: c.bad };
    if (sum(c.co) % 3) return { ok: false, why: 'One corner is twisted', bad: [] };
    if (sum(c.eo) % 2) return { ok: false, why: 'One edge is flipped', bad: [] };
    if (parity(c.cp) !== parity(c.ep)) return { ok: false, why: 'Two pieces are swapped', bad: [] };
    return { ok: true, bad: [], cubie: c };
  }
  // colours (face numbers) at each place -> letters named after where each centre sits
  const letters = cols => { const n = {}; for (let f = 0; f < 6; f++) n[cols[f * 9 + 4]] = FACES[f]; return cols.map(c => n[c]).join(''); };

  return { FACES, PLACE, PIECES, pieceAt, move, solved, apply, parse, run, inverse, nameOf, order, isSolved, faceOf, effect, toCubie, check, letters };
})();
if (typeof module !== 'undefined') module.exports = Cube;
