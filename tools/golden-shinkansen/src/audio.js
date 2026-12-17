// The sound of the ride, made in code: rolling steel, wind, inverter whine, the thump of a tunnel mouth, birds by
// day and crickets after dark, a two-tone horn and a little arrival chime of our own.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function createSound() {
  const ac = new (window.AudioContext || window.webkitAudioContext)();
  const out = ac.createGain(); out.gain.value = 0;
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5;
  out.connect(comp).connect(ac.destination);

  const noise = (seconds, brown) => {
    const b = ac.createBuffer(1, ac.sampleRate * seconds, ac.sampleRate), d = b.getChannelData(0), n = d.length;
    let last = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.4; } else d[i] = w * 0.5; }
    const f = Math.floor(ac.sampleRate * 0.1);                 // close the loop without a click
    for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * k + d[n - f + i] * (1 - k); }
    const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - f) / ac.sampleRate; s.start();
    return s;
  };
  const gain = (v = 0) => { const g = ac.createGain(); g.gain.value = v; return g; };
  const filter = (type, f, q = 0.7) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const brown = noise(5, true), white = noise(4, false);

  // a short hall for horn, chime and tunnel
  const hall = ac.createConvolver();
  { const n = ac.sampleRate * 1.8, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.2; } hall.buffer = b; }
  const wet = gain(0.25); hall.connect(wet).connect(out);

  const train = gain(1); const tone = filter('lowpass', 9000); train.connect(tone).connect(out);
  const roll = gain(), rollF = filter('bandpass', 180, 0.5); brown.connect(rollF).connect(roll).connect(train);
  const hiss = gain(), hissF = filter('bandpass', 1400, 0.5); white.connect(hissF).connect(hiss).connect(train);
  const wind = gain(), windF = filter('lowpass', 420); brown.connect(windF).connect(wind).connect(out);
  const boom = gain(), boomF = filter('bandpass', 82, 1.6); brown.connect(boomF).connect(boom).connect(out);
  const whine = [1, 1.5, 2.01].map((m, i) => { const o = ac.createOscillator(); o.type = i ? 'sine' : 'triangle'; const g = gain(); o.connect(g).connect(train); o.start(); return { o, g, m }; });

  const cricket = gain(); { const o = ac.createOscillator(); o.frequency.value = 4350; const am = gain(0.5), lfo = ac.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 23; const ld = gain(0.5); lfo.connect(ld).connect(am.gain); const slow = gain(0.5), l2 = ac.createOscillator(); l2.frequency.value = 0.9; const l2g = gain(0.5); l2.connect(l2g).connect(slow.gain); o.connect(am).connect(slow).connect(cricket).connect(out); o.start(); lfo.start(); l2.start(); }

  const set = (p, v, t = 0.12) => p.setTargetAtTime(v, ac.currentTime, t);
  function ping(freq, at, length, level, type = 'sine', dest = out, send = 0.4) {
    const o = ac.createOscillator(), g = gain(); o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0004, at + length);
    o.connect(g); g.connect(dest); if (send) { const s = gain(send); g.connect(s).connect(hall); }
    o.start(at); o.stop(at + length + 0.05);
    return o;
  }
  function bird() {
    let t = ac.currentTime + 0.05; const f = 2400 + Math.random() * 1900, n = 3 + Math.floor(Math.random() * 5), level = 0.012 + Math.random() * 0.02;
    const pan = ac.createStereoPanner?.(); if (pan) { pan.pan.value = Math.random() * 1.6 - 0.8; pan.connect(out); }
    for (let i = 0; i < n; i++) { const o = ping(f * (0.9 + Math.random() * 0.25), t, 0.11, level, 'sine', pan ?? out, 0.15); o.frequency.exponentialRampToValueAtTime(f * (0.75 + Math.random() * 0.7), t + 0.1); t += 0.09 + Math.random() * 0.11; }
  }
  function bells(at, level) {
    const pan = ac.createStereoPanner?.(); if (pan) { pan.pan.value = Math.random() * 0.8 - 0.4; pan.connect(out); }
    for (let i = 0; i < 5; i++) ping(3100 + Math.random() * 3900, at + Math.random() * 0.035, 0.1 + Math.random() * 0.16, level * (0.005 + Math.random() * 0.008), 'sine', pan ?? out, 0.25);
  }
  let trot = 0;
  let joint = 0, wasBore = false, nextBird = 2, on = true;

  return {
    ac,
    get on() { return on; },
    mute(m) { on = !m; set(out.gain, on ? 0.9 : 0, 0.15); if (on) ac.resume(); },
    sleep() { ac.suspend(); }, wake() { ac.resume(); },
    horn() {
      const t = ac.currentTime + 0.01;
      for (const [f, k] of [[311, 1], [370, 0.9], [466, 0.35]]) for (const d of [-2, 2.5]) {
        const o = ac.createOscillator(), g = gain(), lp = filter('lowpass', 2200); o.type = 'sawtooth'; o.frequency.value = f + d * 0.4; o.detune.value = d;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06 * k, t + 0.05); g.gain.setValueAtTime(0.06 * k, t + 0.75); g.gain.exponentialRampToValueAtTime(0.0005, t + 1.25);
        o.connect(lp).connect(g); g.connect(tone); g.connect(hall); o.start(t); o.stop(t + 1.4);
      }
    },
    /** A shake of sleigh bells. */
    sleigh() { const t = ac.currentTime + 0.05; for (let i = 0; i < 6; i++) bells(t + i * 0.2, 0.9); },
    chime(christmas) {
      const t = ac.currentTime + 0.1;
      if (christmas) {                                          // "Jingle Bells", James Lord Pierpont, 1857
        [[7, 0], [7, 1], [7, 2], [7, 4], [7, 5], [7, 6], [7, 8], [10, 9], [3, 10], [5, 11.5], [7, 12]].forEach(([n, b]) => { const f = 392 * 2 ** ((n + 2) / 12), d = t + b * 0.2; ping(f, d, 1.1, 0.045, 'sine'); ping(f * 2, d, 0.6, 0.016, 'sine'); ping(f * 5.4, d, 0.12, 0.005, 'sine'); });
        return;
      }
      [[587.3, 0], [880, 0.32], [740, 0.64], [987.8, 0.96], [880, 1.44]].forEach(([f, d]) => { ping(f, t + d, 1.5, 0.05, 'sine'); ping(f * 2, t + d, 0.8, 0.014, 'sine'); ping(f * 3.01, t + d, 0.3, 0.006, 'sine'); });
    },
    /** v m/s; near 0..1 how close the lens is to the train; inside: 0 outdoors, 1 saloon, 2 cab; bore: train in a tunnel with us; doppler: closing speed m/s; night 0..1 */
    update(dt, { v, near, inside, bore, closing, night, bridge, winter = 0, santa = 0 }) {
      if (!on) return;
      const k = clamp(v / 88, 0, 1.1), indoors = inside > 0, dop = clamp(343 / (343 - closing), 0.75, 1.35);
      set(tone.frequency, inside === 1 ? 900 : inside === 2 ? 2200 : 2500 + near * 9000);
      set(train.gain, indoors ? 1 : near);
      set(roll.gain, (0.12 + k * 0.75) * (k > 0.01 ? 1 : 0) * (bridge ? 1.35 : 1)); set(rollF.frequency, (110 + k * 190) * dop * (bridge ? 0.8 : 1));
      set(hiss.gain, k * k * (indoors ? 0.12 : 0.5)); set(hissF.frequency, (900 + k * 1500) * dop);
      set(wind.gain, indoors ? 0.1 + k * k * 0.5 : 0.07 + near * k * 0.5); set(windF.frequency, 240 + k * 520);
      set(boom.gain, bore ? 1.1 * k : 0, 0.2);
      // the inverters step through their pitches as the train gathers speed
      const step = k < 0.12 ? 220 + k * 1500 : k < 0.3 ? 300 + (k - 0.12) * 1700 : 390 + (k - 0.3) * 620;
      whine.forEach((w, i) => { set(w.o.frequency, step * w.m * dop, 0.06); set(w.g.gain, k > 0.01 ? [0.016, 0.009, 0.006][i] * (1.25 - k * 0.55) : 0); });
      if (bore !== wasBore) { wasBore = bore; const t = ac.currentTime; const g = gain(), f = filter('lowpass', 150); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(2.2 * k, t + 0.04); g.gain.exponentialRampToValueAtTime(0.001, t + 0.7); brown.connect(f).connect(g).connect(out); setTimeout(() => { f.disconnect(); g.disconnect(); brown.disconnect(f); }, 900); }
      // two soft knocks as each bogie crosses a weld
      joint += v * dt;
      if (joint > 50 && v > 3) { joint %= 50; const t = ac.currentTime, l = (indoors ? 0.07 : 0.05 * near) * (0.5 + k * 0.5); for (const d of [0, 2.5 / v]) { const o = ping(74, t + d, 0.09, l, 'triangle', train, 0); o.frequency.exponentialRampToValueAtTime(46, t + d + 0.08); } }
      const quiet = indoors ? 0 : (1 - near) * (1 - k * 0.2) * (bore ? 0.2 : 1);
      set(cricket.gain, quiet * night * 0.02 * (1 - winter), 0.6);
      // the harness bells, two to every stride
      if (santa > 0.02 && ac.state === 'running' && (trot -= dt) < 0) { trot = 0.212; bells(ac.currentTime + 0.02, santa * (indoors ? 0.35 : 0.95) * (bore ? 0.2 : 1)); }
      if ((nextBird -= dt) < 0) { nextBird = 1.4 + Math.random() * 5; if (quiet > 0.25 && winter < 0.5 && night < 0.5 && ac.state === 'running') bird(); }
    },
  };
}
