// Two-phase solver (Kociemba's method), run as a worker so the page never freezes.
if (typeof importScripts === 'function') importScripts('cube.js');
const Solver = (() => {
  const C = typeof Cube !== 'undefined' ? Cube : require('./cube.js');
  const NAMES = [...'URFDLB'].flatMap(f => [f, f + '2', f + "'"]);
  const SECOND = [0, 1, 2, 4, 7, 9, 10, 11, 13, 16];           // U* R2 F2 D* L2 B2
  let T = null;
  const cubieMove = n => C.toCubie(C.run(C.solved(), [n]).map(i => 'URFDLB'[i / 9 | 0]).join(''));
  const mul = (a, m) => ({
    cp: m.cp.map(i => a.cp[i]), co: m.cp.map((i, k) => (a.co[i] + m.co[k]) % 3),
    ep: m.ep.map(i => a.ep[i]), eo: m.ep.map((i, k) => a.eo[i] ^ m.eo[k]),
  });
  const rank = p => { let r = 0; for (let i = 0; i < p.length; i++) { let c = 0; for (let j = i + 1; j < p.length; j++) if (p[j] < p[i]) c++; r = r * (p.length - i) + c; } return r; };
  const unrank = (r, n) => { const d = []; for (let i = 1; i <= n; i++) { d.unshift(r % i); r = r / i | 0; } const pool = [...Array(n).keys()]; return d.map(k => pool.splice(k, 1)[0]); };
  const base = (a, b, n) => a.slice(0, n).reduce((r, v) => r * b + v, 0);

  function build() {
    const M = NAMES.map(cubieMove), t = {};
    // orientation coordinates
    const orient = (n, size, b) => {
      const tab = new Uint16Array(size * 18);
      for (let v = 0; v < size; v++) {
        const o = Array(n); let s = 0, x = v; for (let i = n - 2; i >= 0; i--) { s += o[i] = x % b; x = x / b | 0; } o[n - 1] = (b - s % b) % b;
        for (let m = 0; m < 18; m++) { const p = n === 8 ? M[m].cp : M[m].ep, q = n === 8 ? M[m].co : M[m].eo; let r = 0; for (let i = 0; i < n - 1; i++) r = r * b + (o[p[i]] + q[i]) % b; tab[v * 18 + m] = r; }
      }
      return tab;
    };
    t.twist = orient(8, 2187, 3); t.flip = orient(12, 2048, 2);
    // which 4 places hold the middle-layer edges
    t.sliceId = new Int16Array(4096).fill(-1); const masks = [];
    for (let k = 0; k < 4096; k++) { let c = 0; for (let i = 0; i < 12; i++) c += k >> i & 1; if (c === 4) { t.sliceId[k] = masks.length; masks.push(k); } }
    t.slice = new Uint16Array(495 * 18);
    masks.forEach((k, v) => { for (let m = 0; m < 18; m++) { let r = 0; for (let i = 0; i < 12; i++) if (k >> M[m].ep[i] & 1) r |= 1 << i; t.slice[v * 18 + m] = t.sliceId[r]; } });
    t.slice0 = t.sliceId[0xF00];
    // permutation coordinates for phase two
    const perm = (n, get) => {
      let size = 1; for (let i = 2; i <= n; i++) size *= i;
      const tab = new Uint16Array(size * 10);
      for (let v = 0; v < size; v++) { const p = unrank(v, n); SECOND.forEach((m, k) => { const q = get(M[m]); tab[v * 10 + k] = rank(q.map(i => p[i])); }); }
      return tab;
    };
    t.cp = perm(8, m => m.cp); t.ud = perm(8, m => m.ep.slice(0, 8)); t.sp = perm(4, m => m.ep.slice(8).map(i => i - 8));
    // distance tables
    const dist = (na, nb, ta, tb, a0, b0, k) => {
      const d = new Int8Array(na * nb).fill(-1), q = new Int32Array(na * nb); let h = 0, e = 1; q[0] = a0 * nb + b0; d[q[0]] = 0;
      while (h < e) { const v = q[h++], a = v / nb | 0, b = v % nb; for (let m = 0; m < k; m++) { const w = ta[a * k + m] * nb + tb[b * k + m]; if (d[w] < 0) { d[w] = d[v] + 1; q[e++] = w; } } }
      return d;
    };
    t.dT = dist(2187, 495, t.twist, t.slice, 0, t.slice0, 18); t.dF = dist(2048, 495, t.flip, t.slice, 0, t.slice0, 18);
    t.dC = dist(40320, 24, t.cp, t.sp, 0, 0, 10); t.dU = dist(40320, 24, t.ud, t.sp, 0, 0, 10);
    t.M = M; return t;
  }

  const clash = (last, m) => last >= 0 && ((last / 3 | 0) === (m / 3 | 0) || (last / 3 | 0) - 3 === (m / 3 | 0));
  function solve(text, ms = 1200) {
    T = T || build(); const t = T;
    const start = C.toCubie(text), t0 = Date.now(); let best = null, nodes = 0, stop = false;
    const path = [];
    const late = () => { if (!(++nodes & 1023) && best && Date.now() - t0 > ms) stop = true; return stop; };
    function two(cp, ud, sp, left, last) {
      if (!cp && !ud && !sp) return true;
      if (!left || late()) return false;
      for (let k = 0; k < 10; k++) {
        const m = SECOND[k]; if (clash(last, m)) continue;
        const a = t.cp[cp * 10 + k], b = t.ud[ud * 10 + k], c = t.sp[sp * 10 + k];
        if (t.dC[a * 24 + c] >= left || t.dU[b * 24 + c] >= left) continue;
        path.push(m); if (two(a, b, c, left - 1, m)) return true; path.pop();
      }
      return false;
    }
    function handover() {
      const n = path.length; let c = start; for (const m of path) c = mul(c, t.M[m]);
      const cp = rank(c.cp), ud = rank(c.ep.slice(0, 8)), sp = rank(c.ep.slice(8).map(i => i - 8));
      const room = Math.min(best ? best.length - n - 1 : 99, 11);
      for (let d = Math.max(t.dC[cp * 24 + sp], t.dU[ud * 24 + sp]); d <= room && !stop; d++) {
        if (two(cp, ud, sp, d, n ? path[n - 1] : -1)) { best = path.slice(); path.length = n; return; }
        path.length = n;
      }
    }
    function one(tw, fl, sl, left, last) {
      if (stop || late()) return;
      if (!left) { if (!tw && !fl && sl === t.slice0 && !(last >= 0 && SECOND.includes(last))) handover(); return; }
      for (let m = 0; m < 18; m++) {
        if (clash(last, m)) continue;
        const a = t.twist[tw * 18 + m], b = t.flip[fl * 18 + m], c = t.slice[sl * 18 + m];
        if (t.dT[a * 495 + c] >= left || t.dF[b * 495 + c] >= left) continue;
        path.push(m); one(a, b, c, left - 1, m); path.pop(); if (stop) return;
      }
    }
    let mask = 0; start.ep.forEach((e, i) => { if (e > 7) mask |= 1 << i; });
    const tw = base(start.co, 3, 7), fl = base(start.eo, 2, 11), sl = t.sliceId[mask];
    for (let d = 0; d < 21 && !stop && !(best && d >= best.length); d++) one(tw, fl, sl, d, -1);
    return best.map(m => NAMES[m]);
  }
  return { solve, warm: () => { T = T || build(); } };
})();
if (typeof module !== 'undefined') module.exports = Solver;
else onmessage = e => { if (!e.data) return Solver.warm(); postMessage({ id: e.data.id, moves: Solver.solve(e.data.text, e.data.ms) }); };
