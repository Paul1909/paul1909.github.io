// Sample bank for the punchy arcade sound effects in assets/audio/sfx (added in this fork).
// AudioFX, SoundStage, RailAudio and Tunes play these; until a sample has decoded
// they fall back to the original synthesized sounds.
const SFX = (() => {
  const names = [
    'ui','shoot','slash','punch','kick','heavy','rocket','jump','airJump','glass','land','grenade',
    'explode1','explode2','hurt','die','pickup','engine','siren-lo','siren-hi','dent',
    'smash-elec','smash-glass','smash-soft','smash-metal','collapse','collapse-big','alarm','clear',
    'acc-perfect','acc-counter','acc-finish','acc-rage','acc-low','acc-hurt','acc-combo','acc-victory',
    'rail-loop','rail-station','rail-arrival','rail-door','rail-depart','rail-inspect','rail-shove','rail-brake','rail-fall',
    ...['lucky','uli','marco','bibi'].flatMap(id=>[id+'-attack',id+'-hit',id+'-special',id+'-specialHit'])
      .filter(n=>n!=='lucky-special' && n!=='lucky-specialHit')
  ];
  const buffers = new Map();
  let ac = null;
  // A private random sequence, so sound variation never changes a seeded run.
  let seed = 1909;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;

  function load(context) {
    if (ac || !context?.decodeAudioData || typeof fetch !== 'function' || location.protocol === 'file:') return;
    ac = context;
    for (const name of names) {
      fetch('assets/audio/sfx/' + name + '.wav')
        .then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(name)))
        .then(bytes => ac.decodeAudioData(bytes))
        .then(buffer => buffers.set(name, buffer))
        .catch(() => {});
    }
  }
  // Returns the source node, or null when the sample is not ready (the caller then falls back).
  function play(name, output, {vol = 1, rate = 1, vary = .04, delay = 0, loop = false, offset = 0} = {}) {
    const buffer = buffers.get(name);
    if (!buffer || !ac || !output || ac.state !== 'running') return null;
    const src = ac.createBufferSource(), gain = ac.createGain();
    src.buffer = buffer; src.loop = loop;
    src.playbackRate.value = rate * (1 + (random() * 2 - 1) * vary);
    gain.gain.value = vol;
    src.connect(gain); gain.connect(output);
    src.onended = () => gain.disconnect();
    src.start(ac.currentTime + delay, offset % buffer.duration);
    src.gain = gain;
    return src;
  }
  return {load, play, has: name => buffers.has(name), names};
})();
