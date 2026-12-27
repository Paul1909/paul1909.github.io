// Measurement core. Runs on the audio thread, sample by sample.
// Everything is kept as mean square relative to digital full scale; app.js adds the calibration offset.

/* ---------- filter design ---------- */
// First-order high-pass (bilinear). The corner frequencies used here are far below Nyquist.
function highpass1(fc, fs) {
  const k = Math.tan(Math.PI * fc / fs), g = 1 / (1 + k);
  return [g, -g, (k - 1) / (k + 1)];
}
// First-order low-pass whose magnitude is fitted to the analogue one at two frequencies.
// A plain bilinear transform would read several dB low above 10 kHz.
function lowpass1(fc, fs) {
  const s = f => Math.sin(Math.PI * f / fs) ** 2, T = f => 1 / (1 + (f / fc) ** 2);
  const f1 = fs * 0.21, f2 = fs * 0.415, s1 = s(f1), s2 = s(f2), t1 = T(f1), t2 = T(f2);
  // |H|^2 = (1 + B s) / (1 + A s), so B s - A T s = T - 1 at both frequencies
  const r1 = (t1 - 1) / s1, r2 = (t2 - 1) / s2;
  const A = (r1 - r2) / (t2 - t1), B = Math.max(-1, r1 + A * t1);
  const root = q => Math.abs(q) < 1e-12 ? 0 : (-(q + 2) + 2 * Math.sqrt(1 + q)) / q; // of q(1+c)^2 + 4c = 0 inside the unit circle
  const a = root(A), b = root(B), g = (1 + a) / (1 + b);
  return [g, g * b, a];
}
function gain1(sections, f, fs) {
  const w = 2 * Math.PI * f / fs, c = Math.cos(w), s = Math.sin(w);
  let m = 1;
  for (const [b0, b1, a1] of sections) m *= Math.hypot(b0 + b1 * c, b1 * s) / Math.hypot(1 + a1 * c, a1 * s);
  return m;
}
// IEC 61672-1 pole frequencies
const F1 = 20.598997, F2 = 107.65265, F3 = 737.86223, F4 = 12194.217;
function weighting(kind, fs) {
  const sec = [highpass1(F1, fs), highpass1(F1, fs), lowpass1(F4, fs), lowpass1(F4, fs)];
  if (kind === 'A') sec.push(highpass1(F2, fs), highpass1(F3, fs));
  const g = 1 / gain1(sec, 1000, fs);
  sec[0] = [sec[0][0] * g, sec[0][1] * g, sec[0][2]];
  return sec;
}
// Sixth-order Butterworth band-pass as three biquads, each [g, a1, a2] with zeros at z = 1 and z = -1
function thirdOctave(fc, fs) {
  const k = 10 ** 0.05, warp = f => Math.tan(Math.PI * f / fs);
  const lo = warp(fc / k), hi = warp(fc * k), bw = hi - lo, w0 = lo * hi, out = [];
  const csqrt = (re, im) => { const r = Math.hypot(re, im), a = Math.sqrt((r + re) / 2); return [a, (im < 0 ? -1 : 1) * Math.sqrt((r - re) / 2)]; };
  const digital = (re, im) => { // z = (1 + p) / (1 - p)
    const d = (1 - re) ** 2 + im * im;
    return [((1 + re) * (1 - re) - im * im) / d, 2 * im / d];
  };
  const add = (re, im) => { const [x, y] = digital(re, im); out.push([1, -2 * x, x * x + y * y]); };
  // prototype poles -1/2 ± j√3/2 and -1; s -> (s² + w0) / (bw s)
  const pr = -0.5 * bw, pi = Math.sqrt(3) / 2 * bw;
  const [dr, di] = csqrt(pr * pr - pi * pi - 4 * w0, 2 * pr * pi);
  add((pr + dr) / 2, (pi + di) / 2);
  add((pr - dr) / 2, (pi - di) / 2);
  add(-bw / 2, Math.sqrt(Math.max(0, 4 * w0 - bw * bw)) / 2);
  const w = 2 * Math.PI * (Math.atan(Math.sqrt(w0)) / Math.PI);
  for (const q of out) {
    const re = 1 + q[1] * Math.cos(w) + q[2] * Math.cos(2 * w), im = q[1] * Math.sin(w) + q[2] * Math.sin(2 * w);
    q[0] = Math.hypot(re, im) / (2 * Math.abs(Math.sin(w)));
  }
  return out;
}
const CENTRES = Array.from({ length: 31 }, (_, i) => 1000 * 10 ** ((i - 17) / 10)); // 20 Hz to 20 kHz

/* ---------- processor ---------- */
class Meter extends AudioWorkletProcessor {
  constructor() {
    super();
    const fs = sampleRate;
    this.A = weighting('A', fs); this.C = weighting('C', fs);
    this.sa = new Float64Array(6); this.sc = new Float64Array(4);
    this.bands = CENTRES.filter(f => f * 10 ** 0.05 < fs / 2).length;
    const co = this.co = new Float64Array(this.bands * 9);
    for (let b = 0; b < this.bands; b++) thirdOctave(CENTRES[b], fs).forEach((q, i) => co.set(q, b * 9 + i * 3));
    this.bs = new Float64Array(this.bands * 6);
    this.bl = new Float64Array(this.bands); this.be = new Float64Array(this.bands);
    this.kf = 1 - Math.exp(-1 / (0.125 * fs)); this.ks = 1 - Math.exp(-1 / fs);
    this.ki = 1 - Math.exp(-1 / (0.035 * fs)); this.kd = Math.exp(-1 / (1.5 * fs));
    this.lv = new Float64Array(9);  // A,C,Z × Fast,Slow,Impulse
    this.im = new Float64Array(3);
    this.kb = this.kf;
    this.port.onmessage = e => { if (e.data.stop) this.dead = true; else this.kb = e.data.slow ? this.ks : this.kf; };
    // The first moments hold the microphone's switch-on click and the filters settling: listen, but don't count.
    this.warm = Math.round(fs * 0.6); this.seedFrom = Math.round(fs * 0.3);
    this.block = Math.round(fs / 16);
    this.clear();
  }
  clear() {
    this.n = 0; this.e = [0, 0, 0]; this.pk = [0, 0, 0]; this.top = 0;
    this.mx = new Float64Array(9); this.mn = new Float64Array(9).fill(Infinity); this.be.fill(0);
  }
  process(inputs) {
    if (this.dead) return false;
    const x = inputs[0] && inputs[0][0];
    if (!x) return true;
    const { A, C, sa, sc, co, bs, bl, be, lv, im, kf, ks, ki, kd, bands } = this;
    for (let i = 0; i < x.length; i++) {
      const raw = x[i], z = raw + (i & 1 ? 1e-15 : -1e-15); // keeps the filters out of slow denormal numbers
      let a = z, c = z, y;
      for (let s = 0; s < 6; s++) { const q = A[s]; y = q[0] * a + sa[s]; sa[s] = q[1] * a - q[2] * y; a = y; }
      for (let s = 0; s < 4; s++) { const q = C[s]; y = q[0] * c + sc[s]; sc[s] = q[1] * c - q[2] * y; c = y; }
      const p0 = a * a, p1 = c * c, p2 = z * z;
      const kb = this.warm > 0 ? kf : this.kb;
      for (let b = 0, k = 0, t = 0; b < bands; b++) {
        let v = z;
        for (let s = 0; s < 3; s++, k += 3, t += 2) {
          const g = co[k] * v; y = g + bs[t];
          bs[t] = bs[t + 1] - co[k + 1] * y; bs[t + 1] = -g - co[k + 2] * y; v = y;
        }
        v *= v; bl[b] += kb * (v - bl[b]); be[b] += v;
      }
      if (this.warm > 0) {
        this.warm--;
        if (this.warm < this.seedFrom) { this.e[0] += p0; this.e[1] += p1; this.e[2] += p2; }
        if (this.warm === 0) {
          for (let w = 0; w < 3; w++) { const m = this.e[w] / this.seedFrom; lv[w * 3] = lv[w * 3 + 1] = lv[w * 3 + 2] = im[w] = m; }
          this.clear();
        }
        continue;
      }
      for (let w = 0; w < 3; w++) {
        const p = w === 0 ? p0 : w === 1 ? p1 : p2, j = w * 3;
        this.e[w] += p; if (p > this.pk[w]) this.pk[w] = p;
        lv[j] += kf * (p - lv[j]); lv[j + 1] += ks * (p - lv[j + 1]);
        im[w] += ki * (p - im[w]); lv[j + 2] = Math.max(im[w], lv[j + 2] * kd);
      }
      for (let j = 0; j < 9; j++) { if (lv[j] > this.mx[j]) this.mx[j] = lv[j]; if (lv[j] < this.mn[j]) this.mn[j] = lv[j]; }
      const r = raw < 0 ? -raw : raw; if (r > this.top) this.top = r;
      if (++this.n >= this.block) {
        this.port.postMessage({ n: this.n, fs: sampleRate, e: this.e, pk: this.pk, top: this.top, lv: lv.slice(), mx: this.mx, mn: this.mn, bl: bl.slice(), be: be.slice() });
        this.clear();
      }
    }
    return true;
  }
}
registerProcessor('meter', Meter);
