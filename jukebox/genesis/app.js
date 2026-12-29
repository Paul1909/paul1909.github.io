'use strict';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'genesis-name-that-tune';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

const ROUNDS = 10;     // rounds per game
const CLIP = 15;       // seconds of music per round (also the answer timer)
const OPTIONS = 4;     // answers to choose from
const COUNTRY = 'us';  // Apple store used for the previews
const CACHE_DAYS = 7;  // how long a found preview link is remembered

const $ = id => document.getElementById(id);
const audio = $('audio');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- visitor stats (GoatCounter events) ----------------
   Each event shows up in the GoatCounter dashboard as a path starting with
   "jukebox-genesis-" (type that in the dashboard's filter box). no_session counts every
   game, not just the first one per visitor. Nothing is sent offline or on localhost. */
const GC_NAME = 'Genesis';
function track(what, title) {
  const send = () => { try { window.goatcounter.count({ path: 'jukebox-genesis-' + what, title: GC_NAME + ': ' + title, event: true, no_session: true }); } catch {} };
  if (window.goatcounter && window.goatcounter.count) return send();
  let n = 0;   // the counter script loads async; wait for it a few seconds
  const t = setInterval(() => { if (window.goatcounter && window.goatcounter.count) { clearInterval(t); send(); } else if (++n > 20) clearInterval(t); }, 500);
}
if (matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true) track('launch-installed', 'opened from the home-screen icon');
window.addEventListener('appinstalled', () => track('installed', 'added to a home screen'));
// Taps on "Listen on Apple Music" links (round reveal and results list).
document.addEventListener('click', e => { if (e.target.closest('a[href*="music.apple.com"], a[href*="itunes.apple.com"]')) track('apple-music', 'opened a song on Apple Music'); });

/* ---------------- settings ---------------- */
let muted = store.get('muted', false);
let vibeOn = store.get('vibe', true);
function paintToggles() {
  $('muteBtn').textContent = muted ? '🔇' : '🔊';
  $('vibeBtn').style.opacity = vibeOn ? 1 : .4;
}
$('muteBtn').onclick = () => { muted = !muted; store.set('muted', muted); paintToggles(); fx('tap'); };
$('vibeBtn').onclick = () => { vibeOn = !vibeOn; store.set('vibe', vibeOn); paintToggles(); buzz(20); };
paintToggles();
const buzz = ms => { if (vibeOn) navigator.vibrate?.(ms); };

// iPhone: Web Audio would put the page in 'ambient' mode, where the ring/silent switch mutes
// the song clips too. 'playback' makes it behave like a music app (Safari 16.4+).
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}

/* ---------------- sound effects (Web Audio, no files) ---------------- */
let ac;
function fx(kind) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const notes = { ok: [[660, 0], [880, .09], [1320, .18]], ko: [[220, 0], [165, .14]], tap: [[520, 0]], end: [[523, 0], [659, .12], [784, .24], [1047, .36]] }[kind] || [];
    notes.forEach(([f, t]) => {
      const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + t;
      o.type = kind === 'ko' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.16, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 0.25);
    });
  } catch {}
}

/* ---------------- finding previews on Apple (iTunes Search API) ---------------- */
// JSONP is the documented way to call the Search API from a web page.
function jsonp(url) {
  return new Promise((resolve, reject) => {
    const cb = 'qntt_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const s = document.createElement('script');
    const timer = setTimeout(() => { clean(); reject(new Error('timeout')); }, 12000);
    function clean() { clearTimeout(timer); try { delete window[cb]; } catch { window[cb] = undefined; } s.remove(); }
    window[cb] = data => { clean(); resolve(data); };
    s.onerror = () => { clean(); reject(new Error('network')); };
    s.src = url + '&callback=' + cb;
    document.head.appendChild(s);
  });
}

// "The Carpet Crawlers (2007 Stereo Mix)" and "Carpet Crawlers - Remastered" both become "carpet crawlers".
const norm = s => String(s).toLowerCase()
  .replace(/\(.*?\)|\[.*?\]/g, ' ')
  .replace(/\s+-\s+.*$/, '')
  .replace(/['’`]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ').trim().replace(/^the /, '');
// Medleys: "Dodo / Lurker" and "Supper's Ready: ..." also match on their first part.
const names = s => [norm(s), norm(String(s).split(/[:\/]/)[0])];
// Other acts are called Genesis too, so the genre has to fit, and the band's own albums win.
const isBand = r => /^genesis$/i.test(String(r.artistName).trim()) && (!r.primaryGenreName || /rock|pop/i.test(r.primaryGenreName));
const ALBUMS = /genesis|trespass|nursery cryme|foxtrot|selling england|lamb lies down|trick of the tail|wind (&|and) wuthering|then there were three|duke|abacab|invisible touch|can't dance|calling all stations|turn it on again|platinum collection|r-kive|last domino|archive|spot the pigeon|3 ?x ?3/i;
const LIVE_ALBUMS = /seconds out|three sides live|way we walk|live over europe/i;
const AVOID = /\b(live|remix|instrumental|demo|a ?cappella|karaoke|bbc|session|alternat\w*|backing|rehearsal|take \d|outtake|rough mix|early version|spanish version|unplugged|acoustic)\b/i;

const LIVE = /\blive\b|in concert|on tour/i;
const OTHER = /\b(remix|instrumental|demo|a ?cappella|karaoke|bbc|session|alternat\w*|backing|rehearsal|take \d|outtake|rough mix|early version)\b/i;
const GABRIEL_SONGS = new Set(Object.values(GABRIEL_LEVELS).flatMap(L => L.songs.map(norm)));
let cache = store.get('tracks2', {});
// live = true looks for a concert recording instead of the studio version.
async function findTrack(title, live) {
  const key = title + (live ? '|live' : '');
  const hit = cache[key];
  if (hit && Date.now() - hit.at < CACHE_DAYS * 864e5) return hit;
  const url = 'https://itunes.apple.com/search?media=music&entity=song&limit=' + 50 + '&country=' + COUNTRY +
    '&term=' + encodeURIComponent('genesis ' + title + (live ? ' live' : ''));
  const data = await jsonp(url);
  const want = norm(title);
  // Later concerts have Phil Collins singing the early songs, so those only count as studio versions.
  const studioOnly = !live && GABRIEL_SONGS.has(want);
  const picks = (data.results || [])
    .filter(r => r.previewUrl && isBand(r) && names(r.trackName).includes(want))
    .filter(r => !studioOnly || !(LIVE.test(r.trackName) || LIVE.test(r.collectionName || '') || LIVE_ALBUMS.test(r.collectionName || '')))
    .filter(r => !live || LIVE.test(r.trackName) || LIVE.test(r.collectionName || ''))
    .map(r => {
      const name = r.trackName, alb = r.collectionName || '';
      const bad = live
        ? (OTHER.test(name) ? 4 : 0) + (LIVE.test(name) ? 0 : 1)
        : (AVOID.test(name) ? 2 : 0) + (AVOID.test(alb) || LIVE_ALBUMS.test(alb) ? 2 : 0) + (ALBUMS.test(alb.replace(/’/g, "'")) ? 0 : 3);
      return { r, bad };
    })
    .sort((a, b) => a.bad - b.bad);
  if (!picks.length) return null;
  const r = picks[0].r;
  const t = {
    preview: r.previewUrl,
    link: r.trackViewUrl || r.collectionViewUrl || '',
    art: (r.artworkUrl100 || '').replace('100x100', '200x200'),
    album: r.collectionName || '',
    year: (r.releaseDate || '').slice(0, 4),
    live: !!live,
    at: Date.now(),
  };
  cache[key] = t; store.set('tracks2', cache);
  return t;
}
function forget(song) { delete cache[song.title + (song.live ? '|live' : '')]; store.set('tracks2', cache); }

/* ---------------- eras and levels ---------------- */
let era = ERAS[store.get('era')] ? store.get('era') : 'all';
let LEVELS = ERAS[era].levels;
const levelKey = level => era === 'all' ? level : era + '-' + level;   // "all" keeps the scores from before the split
const levelLabel = level => (era === 'all' ? '' : ERAS[era].name + ' · ') + LEVELS[level].name;
function setEra(id) { era = id; LEVELS = ERAS[id].levels; store.set('era', id); paintHome(); }
const uniq = list => { const seen = new Set(); return list.filter(t => { const n = norm(t); if (seen.has(n)) return false; seen.add(n); return true; }); };
// Titles offered as wrong answers on each level.
function answerPool(level) {
  if (level === 'hard') return uniq([...LEVELS.hard.songs, ...(LEVELS.hard.live || []), ...LEVELS.medium.songs]);
  return uniq(LEVELS[level].songs);
}
const bestOf = level => store.get('best-' + levelKey(level), 0);

/* ---------------- screens ---------------- */
const screens = ['home', 'loading', 'play', 'results'];
function show(id) { screens.forEach(s => $(s).classList.toggle('hidden', s !== id)); window.scrollTo(0, 0); }

const LEVEL_UI = { easy: ['✦', '#0b7f86'], medium: ['✦✦', '#6a45cf'], hard: ['✦✦✦', '#b0307f'] };
function paintHome() {
  $('eras').innerHTML = Object.entries(ERAS).map(([id, E]) =>
    `<button data-era="${id}" aria-pressed="${id === era}"><b>${esc(E.name)}</b><small>${esc(E.years)}</small></button>`).join('');
  $('eras').querySelectorAll('button').forEach(b => b.onclick = () => { fx('tap'); setEra(b.dataset.era); });
  $('levels').innerHTML = Object.entries(LEVELS).map(([id, L]) => {
    const best = bestOf(id);
    return `<button class="lvl" data-level="${id}" style="--c:${LEVEL_UI[id][1]}">
      <span class="crowns">${LEVEL_UI[id][0]}</span>
      <span class="a">${esc(L.answer)}</span>
      <span class="lv">${esc(L.name)}${best ? `<small>best ${best}</small>` : ''}</span>
    </button>`;
  }).join('');
  $('levels').querySelectorAll('.lvl').forEach(b => b.onclick = () => startGame(b.dataset.level));
  $('offlineWarn').classList.toggle('hidden', navigator.onLine !== false);
}
window.addEventListener('online', paintHome);
window.addEventListener('offline', paintHome);

/* ---------------- game state ---------------- */
let game = null;   // { rounds: [...], spares: [...], i, score }
let timer = null;  // { start, raf, left, paused }
let clipStop = null;
let loadToken = 0;
let lastLevel = null;

async function startGame(level) {
  level = LEVELS[level] ? level : (game && game.level) || lastLevel || 'easy';
  lastLevel = level;
  if (navigator.onLine === false) { paintHome(); show('home'); buzz(40); return; }
  fx('tap');
  show('loading');
  $('loadRetry').classList.add('hidden'); $('loadHome').classList.add('hidden');
  const token = ++loadToken;
  const L = LEVELS[level];
  // How many live recordings this game needs (hard level only); the rest are studio versions.
  const liveWanted = level === 'hard' ? (L.liveRounds || 0) : 0;
  const pool = [
    ...shuffle(uniq(L.live || [])).map(title => ({ title, live: true })),
    ...shuffle(uniq(L.songs)).map(title => ({ title, live: false })),
  ];
  const found = [];
  const used = new Set();
  let failures = 0;
  const count = live => found.filter(f => f.live === live).length;
  const need = live => live ? count(true) < liveWanted + 1 : count(false) < ROUNDS - liveWanted + 1;
  const update = () => { $('loadText').textContent = `Finding song previews… ${Math.min(found.length, ROUNDS)}/${ROUNDS}`; };
  update();
  // Look songs up a few at a time until we have 10 (+ spares in case a clip won't play).
  async function worker() {
    while (token === loadToken) {
      const item = pool.find(p => !p.taken && need(p.live) && !used.has(norm(p.title)));
      if (!item) break;
      item.taken = true;
      try {
        const t = await findTrack(item.title, item.live);
        if (t && !used.has(norm(item.title)) && need(item.live)) { used.add(norm(item.title)); found.push({ title: item.title, ...t, live: item.live }); }
      } catch { failures++; }
      update();
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  if (token !== loadToken) return;
  // Put the live rounds at random places among the studio ones, keep the leftovers as spares.
  const live = shuffle(found.filter(f => f.live)), studio = shuffle(found.filter(f => !f.live));
  const nLive = Math.min(live.length, liveWanted);
  const picked = shuffle([...live.slice(0, nLive), ...studio.slice(0, ROUNDS - nLive)]);
  const spares = [...studio.slice(ROUNDS - nLive), ...live.slice(nLive)];
  if (picked.length < ROUNDS) {
    $('loadText').textContent = failures
      ? "Couldn't reach Apple Music. Check your connection and try again."
      : 'Not enough song previews were found right now. Try again in a minute.';
    $('loadRetry').classList.remove('hidden'); $('loadHome').classList.remove('hidden');
    track(failures ? 'error-apple-unreachable' : 'error-few-previews', failures ? "couldn't reach Apple Music" : 'not enough previews found');
    return;
  }
  game = { level, rounds: [], spares, i: 0, score: 0 };
  track('start-' + levelKey(level), 'started a game (' + levelLabel(level) + ')');
  game.rounds = picked.map(makeRound);
  $('levelName').textContent = L.name;
  history.pushState({ qntt: 1 }, '');
  wake(true);
  show('play');
  setupRound();
}

function makeRound(song) {
  const wrong = shuffle(answerPool(game.level).filter(s => norm(s) !== norm(song.title))).slice(0, OPTIONS - 1);
  return { song, options: shuffle([song.title, ...wrong]), picked: null, points: 0 };
}

function setupRound() {
  const r = game.rounds[game.i];
  stopAudio(); stopTimer();
  $('roundNo').textContent = game.i + 1;
  $('scoreNo').textContent = game.score;
  $('playBtn').classList.remove('hidden');
  $('countWrap').classList.add('hidden');
  $('hint').textContent = 'Tap to play the clip';
  $('ring').classList.remove('low');
  setRing(1);
  $('after').classList.add('hidden');
  const opts = $('options');
  opts.classList.add('waiting');
  opts.innerHTML = r.options.map((o, k) =>
    `<button class="opt" data-k="${k}" disabled><span class="k">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('');
  opts.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.k));
}

// Called from a tap (Play or Next), which phones need before they allow audio.
function playClip() {
  const r = game.rounds[game.i];
  fx('tap');
  $('playBtn').classList.add('hidden');
  $('countWrap').classList.remove('hidden');
  $('count').textContent = CLIP;
  $('hint').textContent = 'Loading clip…';
  $('stage').classList.add('paused');
  audio.src = r.song.preview;
  audio.currentTime = 0;
  audio.volume = 1;
  const p = audio.play();
  if (p && p.catch) p.catch(() => clipFailed());
}

audio.addEventListener('playing', () => {
  if (!game || !$('play').offsetParent) return;
  const r = game.rounds[game.i];
  $('stage').classList.remove('paused');
  if (r.picked !== null) return;              // already answered, just finishing the clip
  if (timer && timer.paused) { resumeTimer(); return; }
  if (!timer) startTimer();
});
audio.addEventListener('error', () => { if (game && audio.getAttribute('src')) clipFailed(); });

function clipFailed() {
  if (!game) return;
  const r = game.rounds[game.i];
  if (r.picked !== null || timer) return;
  forget(r.song);
  track('clip-failed', 'a song clip did not play');
  if (game.spares.length) {
    // Swap in a spare song and let the player tap again.
    game.rounds[game.i] = makeRound(game.spares.shift());
    setupRound();
    $('hint').textContent = "That clip didn't load. Here's another song, tap to play";
  } else {
    $('playBtn').classList.remove('hidden');
    $('countWrap').classList.add('hidden');
    $('hint').textContent = "The clip didn't load. Tap to try again";
  }
}

/* ---------------- timer ---------------- */
const RING = 276.46;
function setRing(frac) { $('ringBar').style.strokeDashoffset = String(RING * (1 - Math.max(0, Math.min(1, frac)))); }
function startTimer() {
  timer = { start: performance.now(), used: 0, paused: false, raf: 0 };
  $('options').classList.remove('waiting');
  $('options').querySelectorAll('.opt').forEach(b => b.disabled = false);
  $('hint').textContent = game.rounds[game.i].song.live ? 'Live recording! Which song is this?' : 'Which song is this?';
  tick();
}
function elapsed() { return timer ? timer.used + (timer.paused ? 0 : (performance.now() - timer.start) / 1000) : 0; }
function tick() {
  if (!timer || timer.paused) return;
  const left = CLIP - elapsed();
  setRing(left / CLIP);
  $('count').textContent = Math.max(0, Math.ceil(left));
  $('ring').classList.toggle('low', left <= 5);
  if (left <= 0) { answer(-1); return; }
  timer.raf = requestAnimationFrame(tick);
}
function pauseTimer() {
  if (!timer || timer.paused) return;
  timer.used = elapsed(); timer.paused = true; cancelAnimationFrame(timer.raf);
}
function resumeTimer() {
  if (!timer || !timer.paused) return;
  timer.start = performance.now(); timer.paused = false; tick();
}
function stopTimer() { if (timer) cancelAnimationFrame(timer.raf); timer = null; }

/* ---------------- answering ---------------- */
function answer(k) {
  const r = game.rounds[game.i];
  if (r.picked !== null || !timer) return;
  const left = Math.max(0, CLIP - elapsed());
  const playedFor = elapsed();
  stopTimer();
  r.picked = k;
  const correct = k >= 0 && r.options[k] === r.song.title;
  r.points = correct ? 50 + Math.ceil(left) * 10 : 0;
  game.score += r.points;
  $('scoreNo').textContent = game.score;

  // Let the clip finish its 15 seconds, then stop.
  clearTimeout(clipStop);
  clipStop = setTimeout(stopAudio, Math.max(0, (CLIP - playedFor) * 1000));

  $('options').querySelectorAll('.opt').forEach((b, j) => {
    b.disabled = true;
    if (r.options[j] === r.song.title) b.classList.add('right');
    else if (j === k) b.classList.add('wrong');
    else b.classList.add('dim');
  });
  $('ring').classList.remove('low');
  $('count').textContent = correct ? '✓' : '✗';
  $('hint').textContent = '';
  const v = $('verdict');
  v.className = 'verdict ' + (correct ? 'ok' : 'ko');
  v.textContent = correct ? `+${r.points} points!` : k < 0 ? "Time's up!" : 'Not this time';
  const s = r.song;
  $('reveal').innerHTML = `
    ${s.art ? `<img src="${esc(s.art)}" alt="">` : ''}
    <div style="min-width:0">
      <div class="t">${s.live ? '<span class="livetag">LIVE</span>' : ''}${esc(s.title)}</div>
      <div class="s">${esc([s.album, s.year].filter(Boolean).join(' · '))}</div>
      ${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">Listen on Apple Music ↗</a>` : ''}
    </div>`;
  $('nextBtn').textContent = game.i + 1 < ROUNDS ? 'Next song ▶' : 'See results ▶';
  $('after').classList.remove('hidden');
  fx(correct ? 'ok' : 'ko');
  buzz(correct ? 25 : [40, 60, 40]);
  setTimeout(() => $('after').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
}

function next() {
  game.i++;
  if (game.i >= ROUNDS) { finish(); return; }
  setupRound();
  playClip();   // the Next tap starts the next clip straight away
}

function finish() {
  stopAudio(); stopTimer(); wake(false);
  const best = bestOf(game.level);
  const isBest = game.score > best;
  if (isBest) store.set('best-' + levelKey(game.level), game.score);
  $('finalLevel').textContent = levelLabel(game.level) + ' level';
  const right = game.rounds.filter(r => r.points > 0).length;
  $('finalScore').textContent = game.score;
  $('finalLine').textContent = `${right} of ${ROUNDS} songs right · best ${Math.max(best, game.score)}`;
  $('rank').textContent = rankFor(right);
  recap = buildRecap();
  $('newBest').classList.toggle('hidden', !isBest);
  $('summary').innerHTML = game.rounds.map(r => `
    <li><span class="mk ${r.points ? 'ok' : 'ko'}">${r.points ? '✓' : '✗'}</span>
      <span class="nm">${r.song.live ? '<span class="livetag">LIVE</span>' : ''}${esc(r.song.title)}</span>
      <span class="pts">${r.points ? '+' + r.points : '0'}</span>
      ${r.song.link ? `<a href="${esc(r.song.link)}" target="_blank" rel="noopener" aria-label="Listen on Apple Music">↗</a>` : ''}
    </li>`).join('');
  fx('end');
  track('finish-' + levelKey(game.level), 'finished a game (' + levelLabel(game.level) + ')');
  track('score-' + right + 'of' + ROUNDS, right + '/' + ROUNDS + ' songs right');
  show('results');
}

/* ---------------- sharing ---------------- */
const TITLE = 'Name That Tune: Genesis Edition';
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const SHARE_URL = GAME_URL + '#shared';   // GoatCounter lists visits from it as referrer "shared-link"
const rankFor = right => right === 10 ? 'Sixth member of the band' : right >= 8 ? 'Front row' : right >= 5 ? 'Real fan' : right >= 3 ? 'Misunderstanding' : 'Land of Confusion';
let recap = null;   // promise of the recap picture, built when the results screen opens

function shareText() {
  const right = game.rounds.filter(r => r.points > 0).length;
  const grid = game.rounds.map(r => r.points ? '🟣' : '⬜').join('');
  return {
    text: `🎹 ${TITLE} (${levelLabel(game.level)})\n` +
          `I scored ${game.score} points and named ${right}/${ROUNDS} songs!\n${grid}\nCan you beat me?` +
          (/^https?:/.test(SHARE_URL) ? `\n${SHARE_URL}` : ''),
    url: /^https?:/.test(SHARE_URL) ? SHARE_URL : '',
  };
}

// 1080x1350 picture of the result: title, score, the ten songs, the app address.
function buildRecap() {
  const g = game, right = g.rounds.filter(r => r.points > 0).length;
  const W = 1080, H = 1350, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  const sans = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#faf8ff'); bg.addColorStop(1, '#e9e3f7');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  // three stage-light beams
  [[180, 420, '111,75,216'], [540, 540, '20,160,168'], [900, 660, '196,60,143']].forEach(([from, to, rgb]) => {
    const b = x.createLinearGradient(0, 0, 0, 640); b.addColorStop(0, `rgba(${rgb},.30)`); b.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = b; x.beginPath(); x.moveTo(from - 14, 0); x.lineTo(from + 14, 0); x.lineTo(to + 210, 640); x.lineTo(to - 210, 640); x.fill();
  });
  const hot = x.createLinearGradient(200, 0, 880, 0); hot.addColorStop(0, '#6a45cf'); hot.addColorStop(1, '#b0307f');
  x.fillStyle = hot; x.fillRect(0, 0, W, 16);
  x.textAlign = 'center';
  x.fillStyle = '#5f5678'; x.font = `700 34px ${sans}`; x.fillText('N A M E   T H A T   T U N E', W / 2, 150);
  x.fillStyle = hot; x.font = `900 112px ${sans}`; x.fillText('GENESIS', W / 2, 270);
  x.fillStyle = '#5f5678'; x.font = `500 34px ${sans}`;
  x.fillText(`${levelLabel(g.level)} level · ${right}/${ROUNDS} songs`, W / 2, 335);
  x.fillStyle = '#221a3a'; x.font = `900 150px ${sans}`; x.fillText(String(g.score), W / 2, 500);
  x.fillStyle = '#0b7f86'; x.font = `800 46px ${sans}`; x.fillText(rankFor(right), W / 2, 575);
  x.textAlign = 'left';
  g.rounds.forEach((r, i) => {
    const y = 670 + i * 56;
    x.fillStyle = i % 2 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.85)';
    x.fillRect(90, y - 39, W - 180, 52);
    x.fillStyle = r.points ? '#15803d' : '#c62839'; x.font = `800 34px ${sans}`;
    x.fillText(r.points ? '✓' : '✗', 112, y);
    x.fillStyle = '#221a3a'; x.font = `600 32px ${sans}`;
    let t = r.song.title; while (x.measureText(t).width > 720 && t.length > 4) t = t.slice(0, -2);
    x.fillText(t === r.song.title ? t : t + '…', 160, y);
    x.textAlign = 'right'; x.fillStyle = '#5f5678'; x.fillText(r.points ? '+' + r.points : '0', W - 112, y); x.textAlign = 'left';
  });
  x.textAlign = 'center'; x.fillStyle = '#6b6284'; x.font = `500 30px ${sans}`;
  x.fillText(GAME_URL.replace(/^https?:\/\//, ''), W / 2, H - 50);
  return new Promise(res => c.toBlob(b => res(b), 'image/png'));
}

const FILE_NAME = 'genesis-score.png';
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
// Phones get the system share sheet; computers get the game's own panel.
async function share() {
  if (!game) return;
  fx('tap');
  track('share', 'shared a score');
  const { text, url } = shareText();
  const blob = recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], FILE_NAME, { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    // The link is inside the text too, since WhatsApp drops `url` when a picture is attached.
    if (file && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
    if (navigator.share) { await navigator.share({ title: TITLE, text, ...(url ? { url } : {}) }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  sharePanel(file, text);
}

function sharePanel(file, text) {
  document.querySelector('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}
    <textarea readonly rows="6" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div>
    <p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Paste it into your chat.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: TITLE, text }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

function stopAudio() {
  clearTimeout(clipStop);
  try { audio.pause(); } catch {}
}

function quit() {
  if (game && game.i < ROUNDS) track('quit', 'left a game halfway');
  stopAudio(); stopTimer(); wake(false);
  game = null; loadToken++;
  paintHome(); show('home');
}

/* ---------------- phone niceties ---------------- */
let lock = null;
async function wake(on) {
  try {
    if (on && 'wakeLock' in navigator) lock = await navigator.wakeLock.request('screen');
    else if (!on && lock) { await lock.release(); lock = null; }
  } catch {}
}
document.addEventListener('visibilitychange', () => {
  if (!game) return;
  if (document.hidden) {
    pauseTimer(); try { audio.pause(); } catch {}
  } else {
    wake(true);
    const r = game.rounds[game.i];
    if (timer && timer.paused && r.picked === null && $('play').offsetParent) {
      $('hint').textContent = 'Paused. Tap ▶ to continue';
      $('countWrap').classList.add('hidden');
      $('playBtn').classList.remove('hidden');
      $('playBtn').onclick = () => {
        $('playBtn').onclick = onPlayTap;
        $('playBtn').classList.add('hidden'); $('countWrap').classList.remove('hidden');
        $('hint').textContent = 'Which song is this?';
        audio.play().catch(() => {});
      };
    }
  }
});
// Android back swipe quits to the start screen instead of closing the app.
window.addEventListener('popstate', () => { if (game) quit(); });

/* ---------------- buttons ---------------- */
const onPlayTap = () => playClip();
$('playBtn').onclick = onPlayTap;
$('loadRetry').onclick = () => startGame(lastLevel);
$('loadHome').onclick = quit;
$('nextBtn').onclick = next;
$('shareBtn').onclick = share;
$('againBtn').onclick = () => { track('play-again', 'played again'); startGame(game ? game.level : lastLevel); };
$('levelBtn').onclick = () => { game = null; paintHome(); show('home'); };
$('quitBtn').onclick = () => { if (history.state && history.state.qntt) history.back(); else quit(); };

paintHome();
