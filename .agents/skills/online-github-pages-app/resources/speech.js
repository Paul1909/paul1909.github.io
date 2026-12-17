// Text-to-speech with the phone's own voices. Uses `store` from app.js.
const synth = window.speechSynthesis;
let voices = [], speechRun = 0;
const loadVoices = () => { voices = synth?.getVoices() || []; };
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }   // voices arrive late
function pickVoice(lang) {
  const want = lang.toLowerCase(), saved = store.get('voice');
  const m = voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(want));
  return m.find(v => v.name === saved) || m.find(v => v.localService) || m[0] || null;
}
function chunks(text, max = 180) {   // Chrome stops long utterances after ~15 s, so speak sentence by sentence
  const out = [];
  for (const s of text.match(/[^.!?…]+[.!?…]*/g) || []) {
    let cur = '';
    for (const w of s.trim().split(/\s+/)) {
      if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    if (cur) out.push(cur);
  }
  return out;
}
function stopSpeaking() { speechRun++; synth?.cancel(); }
// Resolves when finished (or stopped), so a game can wait for a line before moving on.
function speak(text, { lang = document.documentElement.lang, rate = store.get('rate', 1), pitch = 1 } = {}) {
  if (!synth || store.get('muted', false)) return Promise.resolve();
  stopSpeaking(); if (!voices.length) loadVoices();
  const run = speechRun, voice = pickVoice(lang);
  return chunks(text).reduce((p, part) => p.then(() => run !== speechRun ? null : new Promise(done => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = voice?.lang || lang; if (voice) u.voice = voice; u.rate = rate; u.pitch = pitch;
    const t = setTimeout(done, 2000 + part.length * 120 / rate);   // onend doesn't always fire on Android
    u.onend = u.onerror = () => { clearTimeout(t); done(); };
    synth.speak(u);
  })), Promise.resolve());
}
// iPhones only allow speech that starts from a tap: unlock it on the first one.
addEventListener('pointerdown', () => synth?.speak(new SpeechSynthesisUtterance('')), { once: true });
addEventListener('pagehide', stopSpeaking);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });
