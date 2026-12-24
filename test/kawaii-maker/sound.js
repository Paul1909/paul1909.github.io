// Kawaii Maker: every sound is made on the spot with the Web Audio API, no audio files.
const Sound = (() => {
  let ac = null, out = null, muted = false;
  const ctx = () => {
    if (!ac) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ac = new AC(); out = ac.createGain(); out.gain.value = .32; out.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  // voice: pitch points [[time, Hz]...], wave shape, formant filter (gives it a mouth), vibrato
  function voice(points, { type = 'sawtooth', f = [900, 1500], q = 3, vol = 1, at = 0, vib = 0, vr = 14, atk = .02 } = {}) {
    if (muted || !ctx()) return;
    const t = ac.currentTime + at + .01, end = points[points.length - 1][0], o = ac.createOscillator(), g = ac.createGain(), b = ac.createBiquadFilter();
    o.type = type; o.frequency.setValueAtTime(points[0][1], t); points.slice(1).forEach(([d, h]) => o.frequency.linearRampToValueAtTime(h, t + d));
    b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f[0], t); b.frequency.linearRampToValueAtTime(f[1], t + end * .4); b.frequency.linearRampToValueAtTime(f[0], t + end);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.setValueAtTime(vol, t + end * .6); g.gain.linearRampToValueAtTime(0, t + end);
    if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = vr; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + end); }
    o.connect(b).connect(g).connect(out); o.start(t); o.stop(t + end + .03);
  }
  const tone = (h, d = .1, at = 0, vol = .35, type = 'sine', to = h) => {
    if (muted || !ctx()) return;
    const t = ac.currentTime + at + .005, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(h, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02);
  };
  const noise = (d, f, q, vol, at = 0) => {
    if (muted || !ctx()) return;
    const n = Math.floor(ac.sampleRate * d), buf = ac.createBuffer(1, n, ac.sampleRate), a = buf.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = vol; s.connect(b).connect(g).connect(out); s.start(ac.currentTime + at);
  };
  const V = {
    meow: () => voice([[0, 520], [.12, 760], [.3, 700], [.55, 430]], { f: [700, 1900], q: 2.5, vol: 1.3 }), woof: () => [0, .22].forEach(at => { voice([[0, 330], [.05, 420], [.14, 190]], { f: [500, 900], q: 1.5, vol: 1.6, at }); noise(.08, 900, 1, .4, at); }), roar: () => { voice([[0, 130], [.2, 190], [.8, 90]], { f: [400, 800], q: 1, vol: 1.8, vib: 26, vr: 27 }); noise(.7, 420, .8, .7); }, howl: () => voice([[0, 330], [.3, 560], [.85, 540], [1.2, 380]], { type: 'triangle', f: [600, 900], q: 1, vol: 1.7, vib: 9, vr: 6 }),
    baa: () => voice([[0, 390], [.1, 440], [.6, 370]], { f: [800, 1200], q: 2, vol: 1.3, vib: 44, vr: 15 }), moo: () => voice([[0, 145], [.25, 190], [.9, 135]], { f: [300, 620], q: 1.6, vol: 2 }), oink: () => [0, .2].forEach(at => { voice([[0, 260], [.05, 330], [.13, 210]], { type: 'square', f: [600, 1300], q: 3, vol: 1, at, vib: 40, vr: 50 }); }), neigh: () => voice([[0, 700], [.15, 980], [.8, 380]], { f: [1100, 1700], q: 2, vol: 1.2, vib: 95, vr: 13 }), squeak: () => [0, .13, .24].forEach((at, i) => tone(1500 + i * 180, .08, at, .28, 'sine', 2200)),
    tweet: () => [0, .11, .2, .33].forEach((at, i) => tone([2100, 2600, 2300, 2900][i], .09, at, .25, 'sine', [2700, 2200, 2900, 2300][i])), quack: () => [0, .2].forEach(at => voice([[0, 420], [.04, 380], [.15, 290]], { f: [1000, 1400], q: 4, vol: 1.7, at })), hoot: () => [0, .32].forEach(at => voice([[0, 330], [.22, 300]], { type: 'sine', f: [330, 330], q: .7, vol: 1.6, at })), ribbit: () => [0, .17].forEach((at, i) => voice([[0, 180 + i * 60], [.13, 270 + i * 70]], { type: 'square', f: [700, 1100], q: 4, vol: 1, at, vib: 60, vr: 42 })), trumpet: () => voice([[0, 420], [.1, 640], [.4, 600], [.62, 860]], { type: 'square', f: [900, 1500], q: 1.5, vol: .8, vib: 18, vr: 22 }), buzz: () => voice([[0, 210], [.3, 260], [.6, 200]], { f: [700, 900], q: 1.4, vol: .9, vib: 16, vr: 30 }), ooh: () => [0, .17, .32].forEach((at, i) => voice([[0, 380 + i * 90], [.08, 520 + i * 110], [.13, 420]], { type: 'triangle', f: [600, 900], q: 1, vol: 1.6, at })), bubble: () => [0, .1, .19, .3].forEach((at, i) => tone(300 + i * 90, .09, at, .4, 'sine', 700 + i * 120)),
    girl: () => [0, .13, .25, .37].forEach((at, i) => voice([[0, 620 - i * 25], [.05, 760 - i * 30], [.1, 560 - i * 25]], { type: 'triangle', f: [900, 1700], q: 1.2, vol: 1.6, at })), boy: () => [0, .15, .29].forEach((at, i) => voice([[0, 430 - i * 20], [.05, 540 - i * 20], [.12, 380 - i * 20]], { type: 'triangle', f: [700, 1300], q: 1.2, vol: 1.7, at })), boing: () => { tone(190, .42, 0, .5, 'triangle', 620); tone(620, .25, .12, .2, 'sine', 240); }, beep: () => [0, .1, .2].forEach((at, i) => tone([880, 1320, 1100][i], .08, at, .2, 'square')), clang: () => [1, 2.4, 3.9].forEach((m, i) => tone(620 * m, .6 - i * .14, 0, .3 / (i + 1))), pop: () => tone(420, .09, 0, .5, 'sine', 980),
  };
  const BY = { cat: 'meow', dog: 'woof', wolf: 'howl', fox: 'woof', goat: 'baa', sheep: 'baa', llama: 'baa', lion: 'roar', tiger: 'roar', leopard: 'roar', panther: 'roar', bear: 'roar', polar: 'roar', panda: 'squeak', cow: 'moo', hippo: 'moo', rhino: 'moo', pig: 'oink', boar: 'oink', horse: 'neigh', zebra: 'neigh', unicorn: 'neigh', donkey: 'neigh', owl: 'hoot', duck: 'quack', hen: 'quack', penguin: 'quack', chick: 'tweet', parrot: 'tweet', flamingo: 'quack', frog: 'ribbit', elephant: 'trumpet', bee: 'buzz', ladybird: 'buzz', butterfly: 'squeak', monkey: 'ooh', gorilla: 'ooh', dino: 'roar', dragon: 'roar', croc: 'roar', axolotl: 'bubble', seal: 'woof', shark: 'bubble', octopus: 'bubble', turtle: 'bubble', computer: 'beep', laptop: 'beep', robot: 'beep', tv: 'beep', phone: 'beep', gamepad: 'beep', camera: 'beep', washer: 'beep', fridge: 'beep', battery: 'beep', clock: 'clang', hammer: 'clang', spoon: 'clang', key: 'clang', train: 'trumpet', car: 'trumpet', drop: 'bubble', boba: 'bubble' };
  return {
    talk(ch) { V[ch.kind === 'person' ? (ch.sex === 'f' ? 'girl' : 'boy') : BY[ch.type] || (ch.kind === 'object' ? 'boing' : 'squeak')](); },
    pick() { tone(620, .07, 0, .22, 'sine', 900); }, dice() { [0, .06, .12, .18].forEach((at, i) => tone(500 + i * 160, .08, at, .2, 'triangle')); }, done() { [523, 659, 784, 1047].forEach((h, i) => tone(h, .28, i * .09, .25, 'triangle')); }, pop: V.pop,
    get muted() { return muted; }, set muted(v) { muted = v; },
  };
})();
