// Every sound is made here with Web Audio: no files.
let ac, out, mus, on = true, noiseB, tm, step = 0, next = 0, mood = 'sole';
export const audio = {
  start() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = on ? .8 : 0; out.connect(c); c.connect(ac.destination); mus = ac.createGain(); mus.gain.value = .42; mus.connect(out);
      noiseB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; next = ac.currentTime + .1; tm = setInterval(tick, 90); } if (ac.state !== 'running') ac.resume().catch(() => {}); },
  set(v) { on = v; if (out) out.gain.setTargetAtTime(v ? .8 : 0, ac.currentTime, .03); },
  mood(m) { mood = m; }, hush(v) { ac && (v ? ac.suspend() : ac.resume()).catch(() => {}); },
};
function tone(f, d = .15, { to = f, type = 'sine', v = .25, at = 0, a = .005, dest = out } = {}) { if (!ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(dest); o.start(t); o.stop(t + d + .03); }
function noise(d = .1, f = 2000, { to = f, q = 1, v = .2, at = 0, type = 'bandpass' } = {}) { if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseB; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.02, d / 3)); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(b).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + d + .03); }
export const sfx = {
  pop: () => tone(320, .12, { to: 760, v: .2 }), tap: () => tone(620, .06, { to: 900, v: .14 }),
  boing: () => { tone(180, .32, { to: 420, type: 'triangle', v: .25 }); tone(360, .2, { to: 250, v: .1, at: .08 }); },
  pen: d => { for (let i = 0; i < d / .07; i++) noise(.05, 2600 + Math.random() * 1800, { q: 2.5, v: .05, at: i * .07 }); },
  step: () => noise(.05, 700, { q: 2, v: .07 }), whoosh: () => noise(1, 260, { to: 1700, q: .9, v: .16 }), flap: (at = 0) => noise(.09, 1100, { to: 400, q: 1, v: .1, at }),
  grumble: () => { for (let i = 0; i < 6; i++) tone(75 + Math.random() * 35, .14, { to: 55, type: 'sawtooth', v: .13, at: i * .1 }); },
  ding: () => { tone(1318, .9, { v: .2 }); tone(2637, .6, { v: .07 }); }, idea: () => [784, 988, 1318, 1568].forEach((f, i) => tone(f, .5, { v: .16, at: i * .07, type: 'triangle' })),
  bonk: () => { tone(230, .2, { to: 70, type: 'triangle', v: .5 }); noise(.06, 900, { v: .25 }); }, slide: () => tone(980, .75, { to: 190, v: .14 }), up: () => tone(240, .4, { to: 900, v: .13 }),
  cry: () => [520, 470, 430, 380].forEach((f, i) => tone(f, .34, { to: f * .9, type: 'triangle', v: .15, at: i * .24 })),
  laugh: () => { for (let i = 0; i < 6; i++) tone(210 - i * 12, .13, { to: 130, type: 'sawtooth', v: .14, at: i * .15 }); }, stomp: () => { tone(95, .28, { to: 36, v: .6 }); noise(.12, 240, { v: .25 }); },
  stretch: k => tone(160 + k * 260, .07, { type: 'triangle', v: .09 }), throw: () => noise(.35, 500, { to: 2600, q: 1.4, v: .22 }), slip: () => { tone(500, .45, { to: 1500, v: .2 }); tone(1500, .8, { to: 160, v: .17, at: .45 }); }, thud: () => { tone(120, .35, { to: 32, v: .7 }); noise(.2, 300, { v: .35 }); },
  yay: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { tone(f, .4, { type: 'triangle', v: .16, at: i * .08 }); tone(f * 1.5, .3, { v: .05, at: i * .08 }); }),
  charge: k => tone(200 + k * 700, .13, { to: 230 + k * 760, type: 'triangle', v: .13 }), bloom: () => { [261, 329, 392, 523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 1.6, { v: .13, at: i * .09, type: 'triangle' })); noise(2.2, 300, { to: 5000, v: .18, q: .6 }); },
  knock: () => { for (let i = 0; i < 3; i++) { tone(190, .1, { to: 110, type: 'triangle', v: .5, at: i * .2 }); noise(.05, 700, { v: .25, at: i * .2 }); } },
  splat: () => { noise(.22, 900, { to: 180, q: .8, v: .4 }); tone(260, .22, { to: 60, v: .35 }); }, puff: () => noise(.6, 1800, { to: 300, q: .5, v: .25 }),
  boom: () => { tone(110, .7, { to: 26, v: .75 }); noise(.8, 500, { to: 90, q: .5, v: .5 }); }, coin: () => { for (let i = 0; i < 6; i++) { const f = 1700 + Math.random() * 900; tone(f, .22, { v: .09, at: i * .06 }); tone(f * 1.5, .16, { v: .05, at: i * .06 + .03 }); } },
  roar: () => { for (const [f, v] of [[78, .22], [117, .14], [62, .2]]) tone(f, 1, { to: f * .6, type: 'sawtooth', v, a: .12 }); noise(.9, 380, { to: 160, q: .8, v: .3 }); }, yuck: () => { tone(330, .5, { to: 150, type: 'sawtooth', v: .13 }); tone(210, .5, { to: 90, type: 'triangle', v: .2, at: .3 }); },
  fanfare: () => [[523, 0], [523, .16], [523, .28], [784, .4], [659, .62], [784, .78]].forEach(([f, at]) => { tone(f, .3, { type: 'sawtooth', v: .08, at }); tone(f * 1.5, .3, { type: 'triangle', v: .08, at }); }),
  crunch: () => { for (let i = 0; i < 5; i++) noise(.05, 1600 + Math.random() * 1500, { v: .28, at: i * .045, q: 1.2 }); }, talk: (n, low) => { for (let i = 0; i < n; i++) tone((low ? 130 : 420) * (1 + Math.random() * .5), .09, { type: low ? 'sawtooth' : 'triangle', v: .12, at: i * .11 }); },
};
// A little plucked waltz; each scene picks its mood.
const M = { cucina: [[-3, 0, 4], [4, 8, 11], [-3, 0, 4], [2, 5, 9]], sole: [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]], triste: [[-3, 0, 4], [2, 5, 9], [-3, 0, 4], [4, 8, 11]], bullo: [[-3, 0, 3], [-4, -1, 3], [-3, 0, 3], [-5, -1, 2]], festa: [[0, 4, 7], [7, 11, 14], [-3, 0, 4], [5, 9, 12]] };
const TUNE = { cucina: [9, 12, 16, 17, 16, 12, 11, 14, 16, 14, 11, 8, 9, 12, 16, 21, 16, 12, 14, 17, 14, 12, 11, 9], sole: [12, , 16, 19, , 16, 12, , 9, 12, , , 17, , 16, 14, 12, , 14, , 11, 7, , ,], triste: [12, , , 9, , , 14, , 12, , , , 12, , 9, 4, , , 8, , , 11, , ,], bullo: [0, , 3, , 0, , -1, , 3, , , , 0, , 3, , 6, , 3, , 2, , , ,], festa: [12, 16, 19, 24, , 19, 19, 23, 26, 23, , 19, 21, , 24, 28, , 24, 24, , 21, 19, , 16] };
function pluck(n, at, v, d = .5) { const f = 261.6 * 2 ** (n / 12), o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2; const g2 = ac.createGain(); g2.gain.value = .25; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .006); g.gain.exponentialRampToValueAtTime(.0006, at + d); o.connect(g); o2.connect(g2).connect(g); g.connect(mus); o.start(at); o2.start(at); o.stop(at + d + .02); o2.stop(at + d + .02); }
function tick() {
  if (!ac || ac.state !== 'running') return; if (next < ac.currentTime - .5) next = ac.currentTime + .05;
  while (next < ac.currentTime + .25) { const s = step % 24, c = M[mood][(s / 6) | 0], b = s % 6, q = mood === 'festa' ? .15 : mood === 'cucina' ? .145 : mood === 'triste' ? .24 : .19;
    if (b === 0) pluck(c[0] - 12, next, .2, .8); else if (b === 2 || b === 4) { pluck(c[1], next, .09, .3); pluck(c[2], next + .012, .09, .3); }
    const t = TUNE[mood][s]; if (t !== undefined && ((step / 24 | 0) % 2 || mood === 'festa')) pluck(t, next, .15, .6); next += q; step++; }
}
