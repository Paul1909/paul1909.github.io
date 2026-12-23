// The beginner's method, layer by layer, white at the bottom and yellow on top.
// next(state, step) looks at the cube and gives the one thing to do now. Pure maths, no drawing.
const Method = (() => {
  const C = typeof Cube !== 'undefined' ? Cube : require('./cube.js');
  const seq = C.parse, W = 0, Y = 3, col = (s, i) => C.faceOf(s[i]), mid = (s, f) => col(s, f * 9 + 4);
  const at = (x, y, z) => C.PIECES.findIndex(q => q.p.join() === [x, y, z].join());
  const has = (s, k, c) => C.PIECES[k].s.some(i => col(s, i) === c), home = (s, k) => C.PIECES[k].s.every(i => col(s, i) === mid(s, C.faceOf(i)));
  const cols = (s, k) => C.PIECES[k].s.map(i => col(s, i)).sort().join(''), want = (s, k) => C.PIECES[k].s.map(i => mid(s, C.faceOf(i))).sort().join('');
  const group = (kind, y) => C.PIECES.map((_, k) => k).filter(k => C.PIECES[k].kind === kind && C.PIECES[k].p[1] === y);
  const UE = group('edge', 1), ME = group('edge', 0), DE = group('edge', -1), UC = group('corner', 1), DC = group('corner', -1);
  const UFR = at(1, 1, 1), DFR = at(1, -1, 1), FR = at(1, 0, 1), below = k => at(C.PIECES[k].p[0], -1, C.PIECES[k].p[2]);
  const top = k => C.PIECES[k].s.find(i => i < 9), side = k => C.PIECES[k].s.find(i => i > 8);
  const T = { corner: "R U R' U'", right: "U R U' R' U' F' U F", left: "U' L' U L U F U' F'", cross: "F R U R' U' F'", sune: "R U R' U R U2 R' U", place: "U R U' L' U R' U' L", twist: "R' D' R D" };
  const petal = (s, k) => col(s, top(k)) === W, up = s => mid(s, 0) === Y, all = (a, f) => a.every(f);
  const done = [
    s => up(s) && all(UE, k => petal(s, k)),
    s => up(s) && all(DE, k => home(s, k)),
    s => done[1](s) && all(DC, k => home(s, k)),
    s => done[2](s) && all(ME, k => home(s, k)),
    s => done[3](s) && all(UE, k => col(s, top(k)) === Y),
    s => done[3](s) && all(UE, k => home(s, k)),
    s => done[5](s) && all(UC, k => cols(s, k) === want(s, k)),
    s => up(s) && C.isSolved(s),
  ];
  const ready = (s, n) => !up(s) ? false : n === 0 ? true : n === 1 ? [...UE, ...DE].filter(k => UE.includes(k) ? petal(s, k) : home(s, k)).length === 4 : n < 7 ? done[n - 1](s) : rolls(s);
  const TURN = ['', "'", '2'];
  // first quarter turns of `f` that make test() true
  const spin = (s, f, test) => { for (const q of [null, ...TURN]) { const r = q === null ? s : C.apply(s, f + q); if (test(r)) return q === null ? [] : [f + q]; } return null; };
  const act = (m, why, focus = []) => ({ m: Array.isArray(m) ? m : seq(m), why, focus });
  const HOLD = 'Turn the cube';

  // where each move sends a sticker
  const send = {}; for (const f of 'URFDLB') for (const q of TURN) { const t = []; C.move(f + q).from.forEach((a, b) => t[a] = b); send[f + q] = t; }
  function daisy(s) {
    const w = []; s.forEach((_, i) => { if (col(s, i) === W && C.PIECES[C.pieceAt[i]].kind === 'edge') w.push(i); });
    const n = p => p.filter(i => i < 9).length, base = n(w); let level = [[w, []]]; const seen = new Set([w.join()]);
    for (let d = 0; d < 6; d++) { const nx = []; for (const [p, m] of level) for (const k in send) { const q = p.map(i => send[k][i]), key = q.join(); if (seen.has(key)) continue; seen.add(key); if (n(q) > base) { const j = q.findIndex((v, a) => v < 9 && w[a] > 8); return act([...m, k], 'White edge to the top', [C.pieceAt[w[j]]]); } nx.push([q, [...m, k]]); } level = nx; }
  }
  const step = [
    daisy,
    s => {
      const go = UE.filter(k => petal(s, k)), hit = go.find(k => col(s, side(k)) === mid(s, C.faceOf(side(k))));
      if (hit !== undefined) return act([C.FACES[C.faceOf(side(hit))] + '2'], 'Colours match: drop it down', [hit]);
      return act(spin(s, 'U', r => UE.some(k => petal(r, k) && col(r, side(k)) === mid(r, C.faceOf(side(k))))), 'Match the side colour', go);
    },
    s => {
      const mine = want(s, DFR); if (!home(s, DFR) && [UFR, DFR].some(k => cols(s, k) === mine)) return act(T.corner, 'Repeat until it drops in', [cols(s, UFR) === mine ? UFR : DFR, DFR]);
      const over = r => UC.find(k => cols(r, k) === want(r, below(k))), o = over(s);
      if (o !== undefined) return act(spin(s, 'y', r => cols(r, UFR) === want(r, DFR)), HOLD + ': gap at front right', [o, below(o)]);
      const loose = UC.filter(k => has(s, k, W));
      if (loose.length) return act(spin(s, 'U', r => over(r) !== undefined), 'Corner above its gap', [loose[0]]);
      if (home(s, DFR)) return act(spin(s, 'y', r => !home(r, DFR)), HOLD + ': wrong corner at front right', DC.filter(k => !home(s, k)).slice(0, 1));
      return act(T.corner, 'Bring it up first', [DFR]);
    },
    s => {
      const free = (r, k) => !has(r, k, Y), UF = at(0, 1, 1), fits = r => [UF, ...UE].find(k => free(r, k) && col(r, side(k)) === mid(r, C.faceOf(side(k)))), k = fits(s), FL = at(-1, 0, 1);
      if (k === UF) { const r = col(s, top(UF)) === mid(s, 1); return act(r ? T.right : T.left, r ? 'It goes right' : 'It goes left', [UF, r ? FR : FL]); }
      if (k !== undefined) return act(spin(s, 'y', r => free(r, UF) && col(r, side(UF)) === mid(r, 2)), HOLD + ': edge to the front', [k]);
      const loose = UE.filter(j => free(s, j)); if (loose.length) return act(spin(s, 'U', r => fits(r) !== undefined), 'Match the side colour', [loose[0]]);
      if (home(s, FR)) return act(spin(s, 'y', r => !home(r, FR)), HOLD + ': wrong edge at front right', ME.filter(j => !home(s, j)).slice(0, 1));
      return act(T.right, 'Bring it up first', [FR]);
    },
    s => {
      const g = r => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([x, z]) => col(r, top(at(x, 1, z))) === Y), n = g(s).filter(Boolean).length; // back right front left
      const line = r => g(r)[1] && g(r)[3], ell = r => g(r)[0] && g(r)[3], shape = n < 2 ? () => true : (g(s)[0] && g(s)[2]) || line(s) ? line : ell;
      const u = spin(s, 'U', shape); return u.length ? act(u, shape === line ? 'Line goes left to right' : 'Corner shape goes back left') : act(T.cross, n < 2 ? 'Only a dot: just do it' : shape === line ? 'Line: last time' : 'Corner shape: do it');
    },
    s => {
      const h = r => [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([x, z]) => home(r, at(x, 1, z))), full = r => h(r).every(Boolean), next2 = r => { const a = h(r); return a.some((v, i) => v && a[(i + 1) % 4]); };
      const u = spin(s, 'U', full); if (u) return act(u, 'Line up the top');
      const v = spin(s, 'U', next2); if (!v) return act(T.sune, 'No two neighbours match: do it');
      if (v.length) return act(v, 'Find two neighbours that match'); const y = spin(s, 'y', r => h(r)[0] && h(r)[1]);
      return y.length ? act(y, HOLD + ': matches at back and right') : act(T.sune, 'Matches at back and right: do it');
    },
    s => {
      const ok = r => cols(r, UFR) === want(r, UFR), y = spin(s, 'y', ok); if (!y) return act(T.place, 'None in place: do it');
      return y.length ? act(y, HOLD + ': good corner at front right') : act(T.place, 'Good corner at front right: do it', [UFR]);
    },
    s => {
      const yel = (r, k) => col(r, top(k)) === Y; if (!yel(s, UFR)) return act(T.twist, 'Repeat until yellow is on top', [UFR]);
      return all(UC, k => yel(s, k)) ? act(spin(s, 'U', C.isSolved) || ['U'], 'Line up the top') : act(spin(s, 'U', r => !yel(r, UFR)), 'Next corner: turn only the top', [UFR]);
    },
  ];
  const next = (s, n) => done[n](s) ? null : step[n](s);
  function rolls(s) { for (let i = 0; i < 40; i++) { const a = next(s, 7); if (!a) return true; if (!a.m.length) return false; s = C.run(s, a.m); } return false; }
  // a mixed cube on which steps 0…n-1 are already done and step n is not
  function start(n) {
    for (;;) {
      let s = C.apply(C.solved(), 'z2'); for (let i = 0; i < 25; i++) s = C.apply(s, 'URFDLB'[Math.random() * 6 | 0] + TURN[Math.random() * 3 | 0]);
      for (let k = 0; k < n; k++) for (let a; (a = next(s, k));) s = C.run(s, a.m); if (!done[n](s)) return s;
    }
  }
  // how much of step n's goal is reached, 0 to 1
  const share = (a, f) => a.filter(f).length / a.length;
  const score = (s, n) => done[n](s) ? 1 : Math.min(.92, [() => share(UE, k => petal(s, k)), () => share(DE, k => home(s, k)), () => share(DC, k => home(s, k)), () => share(ME, k => home(s, k)),
    () => share(UE, k => col(s, top(k)) === Y), () => share(UE, k => home(s, k)), () => share(UC, k => cols(s, k) === want(s, k)), () => share([...UC, ...DC], k => home(s, k))][n]());
  // everything to do from here to the end of step n
  function plan(s, n) { const out = []; for (let a; (a = next(s, n));) { s = C.run(s, a.m); out.push({ ...a, score: score(s, n) }); } return out; }
  // which pieces matter by step n (by sticker id, so it follows the piece around)
  const care = n => new Set(C.PIECES.map((_, k) => k).filter(k => { const c = C.PIECES[k].s.map(C.faceOf), e = C.PIECES[k].kind; return e === 'centre' || (c.includes(W) ? e === 'edge' || n > 1 : c.includes(Y) ? n > 3 && (e === 'edge' || n > 5) : n > 2); }));
  return { T, done, ready, next, start, care, plan };
})();
if (typeof module !== 'undefined') module.exports = Method;
