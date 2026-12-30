// QR encoder written for this app. It keeps every intermediate result, so the Story tab can show how a code is built.
const QR = (() => {
  const LV = 'LMQH', FMT = { L: 1, M: 0, Q: 3, H: 2 };
  const pad = (a, v) => a.concat(Array(40 - a.length).fill(v));
  const EC = {
    L: pad([7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28], 30),
    M: pad([10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26], 28),
    Q: pad([13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28], 30),
    H: pad([17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24], 30),
  };
  const BL = {
    L: [1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],
    M: [1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],
    Q: [1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],
    H: [1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81],
  };
  const ALNUM = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
  // module kinds
  const K = { DATA: 0, FINDER: 1, GAP: 2, TIMING: 3, ALIGN: 4, FORMAT: 5, VERSION: 6 };

  const rawModules = v => {
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; }
    return r;
  };
  const dataLen = (v, l) => Math.floor(rawModules(v) / 8) - EC[l][v - 1] * BL[l][v - 1];
  const alignPos = v => {
    if (v === 1) return [];
    const a = Math.floor(v / 7) + 2, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (a * 2 - 2)) * 2, out = [6];
    for (let p = v * 4 + 10; out.length < a; p -= step) out.splice(1, 0, p);
    return out;
  };

  // Reed-Solomon over GF(256)
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const divisor = deg => {
    const r = Array(deg - 1).fill(0).concat(1); let root = 1;
    for (let i = 0; i < deg; i++) {
      for (let j = 0; j < deg; j++) { r[j] = mul(r[j], root); if (j + 1 < deg) r[j] ^= r[j + 1]; }
      root = mul(root, 2);
    }
    return r;
  };
  const remainder = (data, div) => {
    const r = div.map(() => 0);
    for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); }
    return r;
  };

  const MASKS = [
    (x, y) => (x + y) % 2, (x, y) => y % 2, (x, y) => x % 3, (x, y) => (x + y) % 3,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3,
    (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2,
  ];

  function penalty(m, n) {
    let p = 0, dark = 0;
    const line = get => {
      let run = 0, last = -1, bits = 0;
      for (let i = 0; i < n; i++) {
        const c = get(i);
        if (c === last) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else { run = 1; last = c; }
        bits = ((bits << 1) | c) & 0x7ff;
        if (i >= 10 && (bits === 0x05d || bits === 0x5d0)) p += 40;
      }
    };
    for (let a = 0; a < n; a++) { line(i => m[a * n + i]); line(i => m[i * n + a]); }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const c = m[y * n + x]; dark += c;
      if (x < n - 1 && y < n - 1 && c === m[y * n + x + 1] && c === m[y * n + n + x] && c === m[y * n + n + x + 1]) p += 3;
    }
    return p + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
  }

  // segs: [{ m: 'number' | 'alnum' | 'byte' | 'eci', t: text, b: bytes, n: ECI number }] repeats another generator's packing; min: smallest version
  function encode(text, { ecc = 'M', mask = -1, min = 1, segs = null } = {}) {
    const all = [...new TextEncoder().encode(text)];
    segs ||= [{ m: /^\d+$/.test(text) ? 'number' : text && [...text].every(c => ALNUM.includes(c)) ? 'alnum' : 'byte', t: text, b: all }];
    const mode = segs.length === 1 ? segs[0].m : 'mixed', bytes = mode === 'byte' ? segs[0].b : all;
    const lenBits = (m, v) => ({ number: [10, 12, 14], alnum: [9, 11, 13], byte: [8, 16, 16] })[m][v < 10 ? 0 : v < 27 ? 1 : 2];
    const size = (s, v) => s.m === 'eci' ? (s.n < 128 ? 12 : 20) : 4 + lenBits(s.m, v) + (s.m === 'byte' ? s.b.length * 8 : s.m === 'alnum' ? Math.floor(s.t.length / 2) * 11 + s.t.length % 2 * 6 : Math.floor(s.t.length / 3) * 10 + [0, 4, 7][s.t.length % 3]);
    let v = Math.max(1, min);
    while (v <= 40 && segs.reduce((a, s) => a + size(s, v), 0) > dataLen(v, ecc) * 8) v++;
    if (v > 40) return null;

    const bits = [], put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    for (const { m, t, b, n } of segs) {
      if (m === 'eci') { put(7, 4); n < 128 ? put(n, 8) : put(0x8000 | n, 16); continue; }
      put({ number: 1, alnum: 2, byte: 4 }[m], 4); put(m === 'byte' ? b.length : t.length, lenBits(m, v));
      if (m === 'byte') b.forEach(x => put(x, 8));
      else if (m === 'alnum') for (let i = 0; i < t.length; i += 2) i + 1 < t.length ? put(ALNUM.indexOf(t[i]) * 45 + ALNUM.indexOf(t[i + 1]), 11) : put(ALNUM.indexOf(t[i]), 6);
      else for (let i = 0; i < t.length; i += 3) { const s = t.slice(i, i + 3); put(+s, s.length * 3 + 1); }
    }
    const cap = dataLen(v, ecc) * 8;
    put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (let b = 0xec; bits.length < cap; b ^= 0xec ^ 0x11) put(b, 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));

    // split into blocks, add repair bytes, interleave
    const nb = BL[ecc][v - 1], el = EC[ecc][v - 1], raw = Math.floor(rawModules(v) / 8), short = Math.floor(raw / nb) - el, longFrom = nb - raw % nb, div = divisor(el);
    const blocks = [], fix = []; let at = 0;
    for (let i = 0; i < nb; i++) { const d = data.slice(at, at += short + (i >= longFrom ? 1 : 0)); blocks.push(d); fix.push(remainder(d, div)); }
    const words = [];
    for (let i = 0; i <= short; i++) blocks.forEach(b => { if (i < b.length) words.push(b[i]); });
    for (let i = 0; i < el; i++) fix.forEach(b => words.push(b[i]));

    // fixed patterns
    const n = v * 4 + 17, base = new Uint8Array(n * n), kind = new Uint8Array(n * n), used = new Uint8Array(n * n);
    const set = (x, y, d, k) => { if (x < 0 || y < 0 || x >= n || y >= n) return; const i = y * n + x; base[i] = d ? 1 : 0; kind[i] = k; used[i] = 1; };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0, K.TIMING); set(i, 6, i % 2 === 0, K.TIMING); }
    for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]])
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4, d === 4 ? K.GAP : K.FINDER); }
    const ap = alignPos(v), last = ap.length - 1;
    ap.forEach((cx, i) => ap.forEach((cy, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1, K.ALIGN);
    }));
    const format = (m, mk) => {
      const d = FMT[ecc] << 3 | mk; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = (d << 10 | r) ^ 0x5412, bit = i => (b >>> i) & 1;
      const w = (x, y, q) => { m[y * n + x] = q; kind[y * n + x] = K.FORMAT; used[y * n + x] = 1; };
      for (let i = 0; i <= 5; i++) w(8, i, bit(i));
      w(8, 7, bit(6)); w(8, 8, bit(7)); w(7, 8, bit(8));
      for (let i = 9; i < 15; i++) w(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) w(n - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) w(8, n - 15 + i, bit(i));
      w(8, n - 8, 1);
    };
    format(base, 0);
    if (v >= 7) {
      let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
      const b = v << 12 | r;
      for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, (b >>> i) & 1, K.VERSION); set(c, a, (b >>> i) & 1, K.VERSION); }
    }
    // zigzag
    const path = [];
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - t : t, i = y * n + x;
        if (!used[i]) { const q = path.length; path.push(i); if (q < words.length * 8) base[i] = (words[q >> 3] >>> (7 - (q & 7))) & 1; }
      }
    }
    const apply = k => { const m = base.slice(); for (const i of path) if (MASKS[k](i % n, Math.floor(i / n)) === 0) m[i] ^= 1; format(m, k); return m; };
    let best = null, scores = [];
    if (mask >= 0) best = { m: apply(mask), k: mask };
    else for (let k = 0; k < 8; k++) { const m = apply(k), s = penalty(m, n); scores.push(s); if (!best || s < best.s) best = { m, k, s }; }
    return { text, mode, bytes, ecc, version: v, n, mods: best.m, plain: base, kind, path, mask: best.k, scores, data, dataCount: data.length, words, flips: i => MASKS[best.k](i % n, Math.floor(i / n)) === 0 };
  }
  return { encode, K, dataLen, LV };
})();
