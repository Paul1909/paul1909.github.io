// SHA-256 written out in full (FIPS 180-4), so the explainer can show every number in between.
const PRIMES = (() => { const p = []; for (let n = 2; p.length < 64; n++) if (p.every(q => n % q)) p.push(n); return p; })();
const frac32 = x => Math.floor((x - Math.floor(x)) * 2 ** 32) >>> 0;
const H0 = PRIMES.slice(0, 8).map(p => frac32(Math.sqrt(p)));    // square roots of the first 8 primes
const K = Uint32Array.from(PRIMES, p => frac32(Math.cbrt(p)));   // cube roots of the first 64 primes
const rotr = (x, n) => (x >>> n) | (x << (32 - n));
const F = {
  s0: x => (rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)) >>> 0,
  s1: x => (rotr(x, 17) ^ rotr(x, 19) ^ (x >>> 10)) >>> 0,
  S0: x => (rotr(x, 2) ^ rotr(x, 13) ^ rotr(x, 22)) >>> 0,
  S1: x => (rotr(x, 6) ^ rotr(x, 11) ^ rotr(x, 25)) >>> 0,
  ch: (e, f, g) => ((e & f) ^ (~e & g)) >>> 0,
  maj: (a, b, c) => ((a & b) ^ (a & c) ^ (b & c)) >>> 0,
};
const hex8 = x => (x >>> 0).toString(16).padStart(8, '0');

function schedule(b, o, w = new Uint32Array(64)) {
  for (let i = 0; i < 16; i++, o += 4) w[i] = (b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3];
  for (let i = 16; i < 64; i++) {
    const x = w[i - 15], y = w[i - 2];
    w[i] = (w[i - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3))
      + w[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) | 0;
  }
  return w;
}
const _w = new Uint32Array(64);
function compress(st, buf, off, log) {
  const w = schedule(buf, off, _w);
  let a = st[0], b = st[1], c = st[2], d = st[3], e = st[4], f = st[5], g = st[6], h = st[7];
  if (log) log.push([a, b, c, d, e, f, g, h].map(x => x >>> 0));
  for (let i = 0; i < 64; i++) {
    const t1 = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
    const t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
    h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    if (log) log.push([a, b, c, d, e, f, g, h].map(x => x >>> 0));
  }
  st[0] += a; st[1] += b; st[2] += c; st[3] += d; st[4] += e; st[5] += f; st[6] += g; st[7] += h;
}
// The message, then 0x80, zeros, and the length in bits as a 64-bit number.
function tailPad(rest, total) {
  const n = (rest.length + 9 + 63) & ~63, out = new Uint8Array(n);
  out.set(rest); out[rest.length] = 0x80;
  const v = new DataView(out.buffer);
  v.setUint32(n - 8, Math.floor(total / 2 ** 29)); v.setUint32(n - 4, (total * 8) % 2 ** 32);
  return out;
}
const pad = bytes => tailPad(bytes, bytes.length);
const toHex = st => Array.from(st, hex8).join('');

class Sha256 {
  constructor() { this.st = Uint32Array.from(H0); this.rest = new Uint8Array(0); this.total = 0; }
  push(d) {
    this.total += d.length;
    if (this.rest.length) { const j = new Uint8Array(this.rest.length + d.length); j.set(this.rest); j.set(d, this.rest.length); d = j; }
    const end = d.length & ~63;
    for (let o = 0; o < end; o += 64) compress(this.st, d, o);
    this.rest = d.slice(end);
    return this;
  }
  hex() {
    const p = tailPad(this.rest, this.total);
    for (let o = 0; o < p.length; o += 64) compress(this.st, p, o);
    return toHex(this.st);
  }
}
const sha256 = bytes => new Sha256().push(bytes).hex();

// Reads a file piece by piece, so size doesn't matter and the page stays responsive.
async function hashFile(file, onProgress, cancelled) {
  const s = new Sha256(), step = 1 << 20;
  for (let o = 0; o < file.size; o += step) {
    if (cancelled()) return null;
    s.push(new Uint8Array(await file.slice(o, o + step).arrayBuffer()));
    onProgress(Math.min(1, (o + step) / file.size));
  }
  return s.hex();
}
if (typeof module !== 'undefined') module.exports = { sha256, Sha256, K, H0 };
