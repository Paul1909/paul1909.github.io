'use strict';
/* Iron Log: a calm gym logbook. Calendar, routines, exercise library with pictures,
   progress charts, profile + BMI, export/import. Everything stays on this phone. */

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'iron-log';
const IMG_CACHE = APP + '-img'; // exercise pictures; kept across app updates (see sw.js)
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(APP + ':' + k); } catch {} },
};
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const SKINS = [
  { id: 'system', name: 'Automatic', sub: 'Follows your phone (dark or light)', sw: ['#121419', '#f4f2ee', '#ffa53a'] },
  { id: 'dark', name: 'Dark', sub: 'Charcoal and amber', sw: ['#121419', '#1b1e25', '#ffa53a'], theme: '#121419' },
  { id: 'light', name: 'Light', sub: 'Warm white and orange', sw: ['#f4f2ee', '#ffffff', '#e07c00'], theme: '#f4f2ee' },
  { id: 'gta', name: 'GTA VI', sub: 'Vice City sunset: pink, orange, purple night', sw: ['#150926', '#ff3d8b', '#ff9e3d'], theme: '#150926' },
];
function applySkin() {
  const id = store.get('skin', 'system'), sk = SKINS.find(x => x.id === id) || SKINS[0];
  if (sk.id === 'system') delete document.documentElement.dataset.skin; else document.documentElement.dataset.skin = sk.id;
  const theme = sk.theme || (matchMedia('(prefers-color-scheme: light)').matches ? '#f4f2ee' : '#121419');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme);
}
applySkin();

/* ---------------- icons ---------------- */
const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const I = {
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  next: sv('<path d="M9 5l7 7-7 7"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  more: sv('<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>'),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>'),
  trash: sv('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  copy: sv('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
  edit: sv('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>'),
  share: sv('<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'),
  down: sv('<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>'),
  up: sv('<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>'),
  arrowUp: sv('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  arrowDown: sv('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  x: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  save: sv('<path d="M6 3h12v18l-6-4-6 4z"/>'),
  swap: sv('<path d="M4 8h13l-3-3M20 16H7l3 3"/>'),
  image: sv('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
  cal: sv('<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>'),
  user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  table: sv('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>'),
  cloud: sv('<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7z"/><path d="M12 11v6M9.5 14.5L12 17l2.5-2.5"/>'),
  gear: sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  db: sv('<path d="M2.5 9.5v5M21.5 9.5v5M5.5 7v10M18.5 7v10M5.5 12h13"/><rect x="4" y="7" width="3" height="10" rx="1"/><rect x="17" y="7" width="3" height="10" rx="1"/>'),
};

/* ---------------- small helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const todayKey = () => keyOf(new Date());
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtN = n => { const v = Math.round((+n || 0) * 100) / 100; return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, ''); };
const fmtThousands = n => Math.round(n).toLocaleString('en-GB');
const fmtTonnes = kg => kg >= 1000 ? fmtN(Math.round(kg / 100) / 10) + ' t' : fmtThousands(kg) + ' kg';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const DAYNAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const longDate = k => { const d = parseKey(k); return `${DAYNAME[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''}`; };
const shortDate = k => { const d = parseKey(k); return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`; };
const relDate = k => { const t = todayKey(); if (k === t) return 'Today'; const y = new Date(); y.setDate(y.getDate() - 1); if (k === keyOf(y)) return 'Yesterday'; return longDate(k); };
const clone = o => JSON.parse(JSON.stringify(o));
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n >= 0 ? n : 0; };

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2300); }

/* ---------------- data ---------------- */
const blank = () => ({ v: 1, days: {}, routines: [], custom: {}, alias: {}, profile: { name: '', sex: '', height: '', weight: '' }, bw: [] });
const DBKEY = APP + ':db';
const dayPics = new Map();   // shared training pictures, per date: redrawn only when that day changes
const readRaw = () => { try { return localStorage.getItem(DBKEY); } catch { return undefined; } };
let lastRaw = readRaw();   // what this copy of the app last read or wrote
let db = Object.assign(blank(), store.get('db', {}));
db.alias = db.alias || {};
let saveT, dirty = false;
function save(now) {
  dirty = true; clearTimeout(saveT);
  const go = () => {
    const raw = JSON.stringify(db);
    try { localStorage.setItem(DBKEY, raw); lastRaw = raw; dirty = false; } catch { toast('Storage is full: export a backup'); }
    snapshotSoon(); ghSoon();
  };
  now ? go() : (saveT = setTimeout(go, 250));
}
// Write only unsaved changes. A copy of the app left open in the background (an old tab, another window)
// must never write its out-of-date data over what was saved meanwhile.
const flush = () => { if (dirty) save(true); if (ghPending) ghSync(); };
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); else { syncFromStorage(); ghSync({ pull: Date.now() - ghPulled > 60e3 }); } });
addEventListener('online', () => ghSync());
addEventListener('focus', () => syncFromStorage());
addEventListener('storage', e => { if (e.key === DBKEY || e.key === null) syncFromStorage(); });
// Another copy saved newer data: load it instead of showing stale data.
function syncFromStorage() {
  if (dirty) return;
  const raw = readRaw();
  if (raw === undefined || raw === lastRaw) return;
  let d; try { d = raw === null ? {} : JSON.parse(raw); } catch { return; }
  db = Object.assign(blank(), d); db.alias = db.alias || {}; lastRaw = raw;
  if (document.getElementById('boot')) return;
  dayPics.clear();
  if (stack.length || sheet) { history.go(-(stack.length + (sheet ? 1 : 0))); setTimeout(renderTab, 80); } else renderTab();
}

/* Automatic safety copy in IndexedDB, offered back if the log is ever found empty. */
const idb = (() => { let p; return () => p ||= new Promise((res, rej) => {
  const r = indexedDB.open(APP, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); })();
const idbDo = (mode, fn) => idb().then(d => new Promise((res, rej) => { const t = d.transaction('kv', mode), q = fn(t.objectStore('kv')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
const snapGet = () => idbDo('readonly', s => s.get('snap')).catch(() => null);
const snapDel = () => idbDo('readwrite', s => s.delete('snap')).catch(() => {});
let snapT;
function snapshotSoon() { clearTimeout(snapT); snapT = setTimeout(snapshot, 2000); }
async function snapshot() {
  const n = Object.keys(db.days).length; if (!n) return;
  try {
    const prev = await snapGet();
    // a sudden big drop is more likely a mishap than a choice: keep the fuller copy for a month
    if (prev && n < prev.n / 2 && Date.now() - prev.at < 30 * 864e5) return;
    const raw = JSON.stringify(db), photo = store.get('photo', null);
    await idbDo('readwrite', s => s.put({ at: Date.now(), n, db: raw, photo }, 'snap'));
  } catch {}
}
/* ---------- sync with a private GitHub repo ----------
   The whole log is one file (the same format as Export backup) in a repo the user owns.
   Every sync is a commit, so the repo also keeps a dated history. */
const GH_FILE = 'iron-log.json';
let gh = store.get('gh', null);            // { repo, token, sha, hash, at, err }
let ghT, ghBusy = false, ghPending = false, ghPulled = 0, ghForce = false;
const ghSaveCfg = () => store.set('gh', gh);
const payload = () => JSON.stringify({ app: 'iron-log', version: 1, exported: new Date().toISOString(), db, photo: store.get('photo', '') });
const hashStr = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); return (h >>> 0).toString(36) + t.length.toString(36); };
const localHash = () => hashStr(JSON.stringify([db, store.get('photo', '')]));
const toB64 = t => { const b = new TextEncoder().encode(t); let r = ''; for (let i = 0; i < b.length; i += 0x8000) r += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(r); };
const fromB64 = c => new TextDecoder().decode(Uint8Array.from(atob(c.replace(/\s/g, '')), ch => ch.charCodeAt(0)));
function ghFetch(path, opt = {}, cfg = gh) {
  return fetch(`https://api.github.com/repos/${cfg.repo}${path}`, { ...opt, cache: 'no-store', headers: {
    Authorization: `Bearer ${cfg.token}`, Accept: opt.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28',
    ...(opt.body ? { 'Content-Type': 'application/json' } : {}) } });
}
const ghError = r => r.status === 401 ? 'The token was refused: connect again with a new one'
  : r.status === 403 || r.status === 404 ? 'No access to this repo: check its name and the token\'s permissions' : `GitHub error ${r.status}`;
async function ghPull(cfg = gh) {
  const r = await ghFetch(`/contents/${GH_FILE}`, {}, cfg);
  if (r.status === 404) { const repo = await ghFetch('', {}, cfg); if (repo.ok) return null; throw new Error(ghError(repo)); }
  if (!r.ok) throw new Error(ghError(r));
  const j = await r.json();
  let text = j.content && j.encoding === 'base64' ? fromB64(j.content) : null;
  if (text === null) { const rr = await ghFetch(`/contents/${GH_FILE}`, { raw: true }, cfg); if (!rr.ok) throw new Error(ghError(rr)); text = await rr.text(); }
  const data = JSON.parse(text);
  if (!data || data.app !== 'iron-log' || !data.db) throw new Error(`${GH_FILE} in the repo is not an Iron Log file`);
  return { sha: j.sha, data };
}
// both sides changed: keep everything, and this phone's version of anything edited on both
function mergeDb(local, remote) {
  const m = Object.assign(blank(), remote, { days: { ...remote.days, ...local.days }, custom: { ...remote.custom, ...local.custom }, alias: { ...(remote.alias || {}), ...(local.alias || {}) } });
  const ids = new Set(local.routines.map(r => r.id)); m.routines = [...local.routines, ...(remote.routines || []).filter(r => !ids.has(r.id))];
  m.profile = { ...remote.profile }; for (const [k, v] of Object.entries(local.profile || {})) if (v) m.profile[k] = v;
  const bwd = new Set(local.bw.map(x => x.d)); m.bw = [...local.bw, ...(remote.bw || []).filter(x => !bwd.has(x.d))].sort((a, b) => a.d < b.d ? -1 : 1);
  return m;
}
function adopt(d, photo) {
  db = Object.assign(blank(), d); db.alias = db.alias || {};
  if (photo !== undefined) photo ? store.set('photo', photo) : store.del('photo');
  dirty = true; clearTimeout(saveT); const raw = JSON.stringify(db);
  try { localStorage.setItem(DBKEY, raw); lastRaw = raw; dirty = false; } catch {}
  snapshotSoon(); dayPics.clear();
  if (!document.getElementById('boot') && !stack.length && !sheet) renderTab();
}
const ghSync = opt => ghSyncRetry(opt);
function ghSoon() { if (!gh) return; ghPending = true; clearTimeout(ghT); ghT = setTimeout(() => ghSync(), 15e3); }
async function ghSyncOnce({ pull = false } = {}) {
  if (!gh || !gh.token) return;
  if (ghBusy) { ghPending = true; return; }
  if (!navigator.onLine) { ghPending = true; return; }
  clearTimeout(ghT); ghBusy = true; ghPending = false;
  try {
    let h = localHash(), sha = gh.sha;
    const changedHere = h !== gh.hash || ghForce;
    if (pull || !changedHere || !sha) {
      const rem = await ghPull(); ghPulled = Date.now();
      if (rem && rem.sha !== gh.sha) {
        // a wiped or new phone takes the repo's copy as it is; otherwise both sides are merged
        if (!changedHere || (!Object.keys(db.days).length && !ghForce)) adopt(rem.data.db, rem.data.photo || '');
        else adopt(mergeDb(db, rem.data.db), store.get('photo', '') || rem.data.photo || '');
        h = localHash(); gh.hash = hashStr(JSON.stringify([rem.data.db, rem.data.photo || '']));
      }
      sha = rem ? rem.sha : undefined;
    }
    if (h !== gh.hash || !sha || ghForce) {
      const n = Object.keys(db.days).length;
      const r = await ghFetch(`/contents/${GH_FILE}`, { method: 'PUT', body: JSON.stringify({ message: `Iron Log: ${n} trainings`, content: toB64(payload()), ...(sha ? { sha } : {}) }) });
      if ((r.status === 409 || r.status === 422) && !ghSync.retried) { gh.sha = null; ghSync.retry = true; return; }  // changed elsewhere meanwhile
      if (!r.ok) throw new Error(ghError(r));
      sha = (await r.json()).content.sha; ghForce = false;
    }
    Object.assign(gh, { sha, hash: h, at: Date.now(), err: '' });
  } catch (e) {
    gh.err = e instanceof TypeError ? 'Offline: it will sync later' : (e.message || 'Sync failed');
    if (!(e instanceof TypeError)) ghPending = false; else ghPending = true;
  } finally {
    ghBusy = false; ghSaveCfg(); ghShowStatus();
    if (ghPending && gh && !gh.err) ghSoon();
  }
}
// sync, and once more if the repo changed elsewhere while this phone was writing
async function ghSyncRetry(opt) {
  ghSync.retry = false;
  await ghSyncOnce(opt);
  if (ghSync.retry) { ghSync.retry = false; ghSync.retried = true; try { await ghSyncOnce({ pull: true }); } finally { ghSync.retried = false; } }
}
function ghStatusText() {
  if (!gh) return 'Off: your log is only on this phone';
  if (gh.err) return gh.err;
  if (!gh.at) return `${gh.repo} · syncing…`;
  const m = Math.round((Date.now() - gh.at) / 60e3);
  return `${gh.repo} · synced ${m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : shortDate(keyOf(new Date(gh.at)))}`;
}
function ghShowStatus() { const m = $('#ghmsg'); if (m) { m.textContent = ghStatusText(); m.style.color = gh && gh.err ? 'var(--danger)' : ''; } }
async function ghConnect(repo, token) {
  repo = repo.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/+$/, '');
  token = token.trim();
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return 'Write the repo as owner/name';
  if (!token) return 'Paste the token';
  const cfg = { repo, token };
  let rem; try { rem = await ghPull(cfg); } catch (e) { return e instanceof TypeError ? 'No connection to GitHub' : e.message; }
  gh = { repo, token, sha: null, hash: null, at: 0, err: '' };
  if (rem) {
    if (!Object.keys(db.days).length) adopt(rem.data.db, rem.data.photo || '');
    else adopt(mergeDb(db, rem.data.db), store.get('photo', '') || rem.data.photo || '');
    gh.sha = rem.sha; gh.hash = hashStr(JSON.stringify([rem.data.db, rem.data.photo || '']));
  }
  ghSaveCfg(); await ghSync();
  return gh.err || '';
}
function openGitHub() {
  if (gh) return choose('Sync with GitHub', esc(ghStatusText()), [
    { v: 'now', label: 'Sync now', icon: I.cloud },
    { v: 'off', label: 'Disconnect', sub: 'The repo keeps its copy', icon: I.trash, danger: true },
  ]).then(v => {
    if (v === 'now') { toast('Syncing…'); ghSync({ pull: true }).then(() => toast(gh && gh.err ? gh.err : 'Synced')); }
    if (v === 'off') { gh = null; store.del('gh'); ghShowStatus(); toast('Disconnected'); }
  });
  return openSheet(`<h3>Sync with GitHub</h3>
    <p>Your log is saved to a private repo of yours after every change. If this phone ever loses it, connect again here and it comes back.</p>
    <form autocomplete="on">
      <input class="input" name="username" autocomplete="username" placeholder="owner/repo, e.g. Paul1909/iron-log-data" value="${esc(store.get('ghrepo', ''))}" style="margin:6px 0 10px">
      <input class="input" name="password" type="password" autocomplete="current-password" placeholder="Token (github_pat_…)" style="margin-bottom:8px">
      <p class="sub" style="font-size:13px;margin:0 0 12px"><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener" style="color:var(--acc)">Create a token</a>: repository access <b>Only select repositories</b> → your repo, permission <b>Contents: Read and write</b>.</p>
      <p class="sub" id="gherr" style="color:var(--danger);margin:0 0 10px" hidden></p>
      <div class="row"><button type="button" class="btn grow" data-x>Cancel</button><button class="btn pri grow">Connect</button></div>
    </form>`, (el, done) => {
    const f = $('form', el), [ri, ti] = $$('input', el), err = $('#gherr', el), go = $('.btn.pri', el);
    $('[data-x]', el).onclick = () => done(undefined);
    f.onsubmit = async e => {
      e.preventDefault(); go.disabled = true; go.textContent = 'Connecting…'; err.hidden = true;
      store.set('ghrepo', ri.value.trim());
      const msg = await ghConnect(ri.value, ti.value);
      go.disabled = false; go.textContent = 'Connect';
      if (msg) { err.textContent = msg; err.hidden = false; return; }
      toast(`Synced with ${gh.repo}`); done(true); renderTab();
    };
  });
}
const browserName = () => { const u = navigator.userAgent;
  return /SamsungBrowser/.test(u) ? 'Samsung Internet' : /EdgA?\//.test(u) ? 'Edge' : /Firefox\//.test(u) ? 'Firefox' : /OPR\//.test(u) ? 'Opera' : /Chrome\//.test(u) ? 'Chrome' : 'this browser'; };
async function storageStatus() {
  let p = null, used = '';
  try { p = await navigator.storage.persisted(); if (!p) p = await navigator.storage.persist(); } catch {}
  try { const e = await navigator.storage.estimate(); used = ` · ${(e.usage / 1e6).toFixed(1)} MB used`; } catch {}
  const b = browserName(), app = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches ? 'installed app' : 'browser tab';
  return (p ? `Protected: the phone will not clear it on its own` : `Not protected: the browser may clear it`) + ` · ${b}, ${app}${used}`;
}
async function restoreSnap(snap) {
  db = Object.assign(blank(), JSON.parse(snap.db)); db.alias = db.alias || {};
  if (snap.photo) store.set('photo', snap.photo);
  save(true); dayPics.clear(); renderTab(); toast(`Restored ${snap.n} trainings`); cacheImgs(usedIds());
}

function getDay(k, create) {
  if (!db.days[k] && create) db.days[k] = { title: '', items: [] };
  return db.days[k];
}
function tidyDay(k) { const d = db.days[k]; if (d && !d.items.length) delete db.days[k]; }
const isPast = k => k <= todayKey();
const dayKeys = () => Object.keys(db.days).filter(k => db.days[k].items.length).sort();
const doneKeys = () => dayKeys().filter(isPast);
const setVol = sets => sets.reduce((a, s) => a + num(s.r) * num(s.kg), 0);
const maxKg = sets => sets.reduce((a, s) => Math.max(a, num(s.kg)), 0);
const dayVol = d => d.items.reduce((a, it) => a + setVol(it.sets), 0);

/* ---------------- exercises ---------------- */
let EX = {}, EXLIST = [];
const GROUPS = {
  Chest: ['chest'], Back: ['lats', 'middle back', 'lower back', 'traps'], Shoulders: ['shoulders'],
  Arms: ['biceps', 'triceps', 'forearms'], Legs: ['quadriceps', 'hamstrings', 'calves', 'glutes', 'adductors', 'abductors'],
  Core: ['abdominals'], Neck: ['neck'],
};
const EQUIP = { Machine: ['machine'], Cable: ['cable'], Dumbbell: ['dumbbell'], Barbell: ['barbell', 'e-z curl bar'], Bodyweight: ['body only'], Kettlebell: ['kettlebells'], Other: ['other', 'bands', 'medicine ball', 'exercise ball', 'foam roll'] };
const MUSCLES = Object.values(GROUPS).flat();

function ex(id) {
  if (id && id.startsWith('c_')) {
    const c = db.custom[id], b = c && c.base && EX[c.base];
    if (!c) return { i: id, n: 'Deleted exercise', p: [], s: [], e: 'other', t: [], m: 0, custom: true };
    return { i: id, n: c.n, p: c.p && c.p.length ? c.p : (b ? b.p : []), s: b ? b.s : [], e: c.e || (b ? b.e : 'other'), c: b ? b.c : 'strength', l: b ? b.l : '', t: b ? b.t : [], q: b ? b.q : [], m: b ? b.m : 0, base: c.base || null, custom: true };
  }
  const e = EX[id] || { i: id, n: String(id).replace(/_/g, ' '), p: [], s: [], e: 'other', t: [], m: 0 };
  return db.alias[id] ? Object.assign({}, e, { n: db.alias[id], orig: e.n }) : e;
}
function imgUrl(id, f = 0) {
  const e = ex(id), b = e.custom ? e.base : id;
  return b && EX[b] && EX[b].m > f ? `ex/${b}_${f}.webp` : null;
}
const thumb = id => { const u = imgUrl(id, 0); return `<span class="thumb">${I.db}${u ? `<img src="${u}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>`; };
const anim = id => {
  const a = imgUrl(id, 0), b = imgUrl(id, 1);
  if (!a) return `<div class="anim"><div class="noimg"><div>${I.db}No picture for this one yet.${ex(id).custom ? `<br><button class="btn small pri" data-act="setbase" data-id="${id}" style="margin-top:12px">${I.image}Choose a picture</button>` : ''}</div></div></div>`;
  return `<div class="anim${b ? ' play' : ''}"><div class="noimg"><div>${I.db}Picture not saved offline yet</div></div><img src="${a}" alt="Start position" onerror="this.remove()">${b ? `<img class="f1" src="${b}" alt="End position" onerror="this.remove()">` : ''}<span class="tag">${b ? 'Start ⇄ finish' : 'Position'}</span></div>`;
};
const steps = e => (e.q && e.q.length ? `<ol class="steps">${e.q.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : '<p class="sub" style="margin-top:8px">No instructions for this exercise.</p>');
const muscleChips = e => `<div class="muscles">${e.p.map(m => `<span class="p">${esc(m)}</span>`).join('')}${e.s.map(m => `<span>${esc(m)}</span>`).join('')}${e.e && e.e !== 'other' ? `<span>${esc(e.e)}</span>` : ''}</div>`;

// cache pictures of exercises the user actually uses, so they work offline
async function cacheImgs(ids) {
  if (!('caches' in window)) return;
  try {
    const c = await caches.open(IMG_CACHE);
    for (const id of new Set(ids)) for (const f of [0, 1]) {
      const u = imgUrl(id, f); if (!u) continue;
      if (!(await c.match(u))) await c.add(u).catch(() => {});
    }
  } catch {}
}
const usedIds = () => { const s = new Set(); Object.values(db.days).forEach(d => d.items.forEach(it => s.add(it.ex))); db.routines.forEach(r => r.items.forEach(it => s.add(it.ex))); return [...s]; };

/* search: forgiving, understands gym slang ("DBs", "pulley", "machine") */
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const stem = w => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
const SYN = {
  db: ['dumbbell'], dbs: ['dumbbell'], dumbell: ['dumbbell'], dumbells: ['dumbbell'], bb: ['barbell'], kb: ['kettlebell'],
  pulley: ['cable', 'pulley'], cables: ['cable'], machine: ['machine', 'leverage', 'lever', 'smith', 'sled'], lever: ['leverage', 'lever'],
  abs: ['abdominal', 'crunch', 'ab'], bicep: ['bicep'], biceps: ['bicep'], tricep: ['tricep'], triceps: ['tricep'],
  quad: ['quadricep'], quads: ['quadricep'], glute: ['glute'], ham: ['hamstring'], pec: ['pec', 'chest', 'fly', 'flye', 'butterfly'], pecs: ['pec', 'chest', 'fly', 'butterfly'],
  fly: ['fly', 'flye', 'butterfly'], flies: ['fly', 'flye'], flyes: ['fly', 'flye'], pulldown: ['pulldown'], 'lat': ['lat'],
  one: ['one'],
};
// words that help when they match but never rule an exercise out
const SOFT = new Set(['horizontal', 'vertical', 'left', 'right', 'the', 'with', 'a', 'on', 'and', 'of', 'to', 'machine', 'seated', 'standing', 'lying', 'press', 'single', 'unilateral', 'sx', 'dx']);
function hayOf(e) { return { name: norm(e.n + ' ' + (e.orig || '')).split(' ').map(stem), rest: norm([e.e, ...e.p, ...e.s, e.c].join(' ')).split(' ').map(stem) }; }
let HAY = new Map();
function allExercises() { return [...Object.keys(db.custom).map(ex), ...EXLIST.map(e => db.alias[e.i] ? ex(e.i) : e)]; }
function search(q, mus, eq, flags) {
  const toks = norm(q).split(' ').filter(Boolean);
  const res = [];
  for (const e of allExercises()) {
    if (mus && !e.p.some(m => GROUPS[mus].includes(m))) continue;
    if (eq && !EQUIP[eq].includes(e.e)) continue;
    if (!toks.length) { res.push({ e, s: e.custom ? 1 : 0, all: true }); continue; }
    let h = HAY.get(e.i); if (!h || e.custom || e.orig) { h = hayOf(e); HAY.set(e.i, h); }
    let s = 0, all = true, used = 0;
    for (const t of toks) {
      const alts = [t, ...(Object.hasOwn(SYN, t) ? SYN[t] : [])].map(stem), soft = SOFT.has(t); used++;
      if (h.name.some(w => alts.some(a => w.startsWith(a)))) s += soft ? 1 : 3;
      else if (h.rest.some(w => alts.some(a => w.startsWith(a)))) s += 1;
      else if (!soft) all = false;
    }
    if (!used) { res.push({ e, s: 0, all: true }); continue; }
    if (s > 0) { if (norm(e.n).startsWith(norm(q))) s += 6; if (e.custom || e.orig) s += 2; res.push({ e, s, all }); }
  }
  if (flags) return res.sort((a, b) => (b.all - a.all) || (b.s - a.s) || a.e.n.length - b.e.n.length);
  if (!toks.length) res.sort((a, b) => (b.s - a.s) || a.e.n.localeCompare(b.e.n));
  else res.sort((a, b) => (b.all - a.all) || (b.s - a.s) || a.e.n.length - b.e.n.length || a.e.n.localeCompare(b.e.n));
  const full = res.filter(r => r.all);
  return (full.length >= 8 || !toks.length ? full : res).map(r => r.e);
}

// Common names in Strong / Hevy exports -> the best picture in the library, by equipment in brackets
const PREFER_RAW = {"bench press":{"_":"Barbell_Bench_Press_-_Medium_Grip","dumbbell":"Dumbbell_Bench_Press","machine":"Machine_Bench_Press","smith machine":"Smith_Machine_Bench_Press"},"incline bench press":{"_":"Barbell_Incline_Bench_Press_-_Medium_Grip","dumbbell":"Incline_Dumbbell_Press","smith machine":"Smith_Machine_Incline_Bench_Press"},"decline bench press":{"_":"Decline_Barbell_Bench_Press","dumbbell":"Decline_Dumbbell_Bench_Press"},"chest press":{"_":"Machine_Bench_Press","cable":"Cable_Chest_Press"},"chest fly":{"_":"Dumbbell_Flyes","cable":"Cable_Crossover","machine":"Butterfly"},"pec deck":{"_":"Butterfly"},"cable crossover":{"_":"Cable_Crossover"},"squat":{"_":"Barbell_Squat","dumbbell":"Dumbbell_Squat","smith machine":"Smith_Machine_Squat","bodyweight":"Bodyweight_Squat"},"front squat":{"_":"Front_Barbell_Squat"},"goblet squat":{"_":"Goblet_Squat"},"hack squat":{"_":"Hack_Squat"},"bulgarian split squat":{"_":"Split_Squat_with_Dumbbells"},"split squat":{"_":"Split_Squat_with_Dumbbells"},"deadlift":{"_":"Barbell_Deadlift","trap bar":"Trap_Bar_Deadlift","dumbbell":"Stiff-Legged_Dumbbell_Deadlift"},"romanian deadlift":{"_":"Romanian_Deadlift","dumbbell":"Stiff-Legged_Dumbbell_Deadlift"},"sumo deadlift":{"_":"Sumo_Deadlift"},"overhead press":{"_":"Standing_Military_Press","dumbbell":"Dumbbell_Shoulder_Press","machine":"Machine_Shoulder_Military_Press"},"shoulder press":{"_":"Dumbbell_Shoulder_Press","machine":"Machine_Shoulder_Military_Press","barbell":"Barbell_Shoulder_Press","smith machine":"Smith_Machine_Overhead_Shoulder_Press"},"arnold press":{"_":"Arnold_Dumbbell_Press"},"leg press":{"_":"Leg_Press"},"leg extension":{"_":"Leg_Extensions"},"leg curl":{"_":"Lying_Leg_Curls"},"lying leg curl":{"_":"Lying_Leg_Curls"},"seated leg curl":{"_":"Seated_Leg_Curl"},"lat pulldown":{"_":"Wide-Grip_Lat_Pulldown"},"pull up":{"_":"Pullups"},"pullup":{"_":"Pullups"},"chin up":{"_":"Chin-Up"},"seated row":{"_":"Seated_Cable_Rows"},"seated cable row":{"_":"Seated_Cable_Rows"},"cable row":{"_":"Seated_Cable_Rows"},"bent over row":{"_":"Bent_Over_Barbell_Row","dumbbell":"Bent_Over_Two-Dumbbell_Row"},"dumbbell row":{"_":"One-Arm_Dumbbell_Row"},"t bar row":{"_":"T-Bar_Row_with_Handle"},"bicep curl":{"_":"Dumbbell_Bicep_Curl","barbell":"Barbell_Curl","cable":"Standing_Biceps_Cable_Curl","machine":"Machine_Bicep_Curl","ez bar":"EZ-Bar_Curl"},"biceps curl":{"_":"Dumbbell_Bicep_Curl","barbell":"Barbell_Curl","cable":"Standing_Biceps_Cable_Curl","machine":"Machine_Bicep_Curl"},"hammer curl":{"_":"Hammer_Curls"},"preacher curl":{"_":"Preacher_Curl"},"triceps pushdown":{"_":"Triceps_Pushdown"},"tricep pushdown":{"_":"Triceps_Pushdown"},"triceps rope pushdown":{"_":"Triceps_Pushdown_-_Rope_Attachment"},"triceps extension":{"_":"Standing_Dumbbell_Triceps_Extension","cable":"Triceps_Overhead_Extension_with_Rope","machine":"Machine_Triceps_Extension"},"skullcrusher":{"_":"EZ-Bar_Skullcrusher"},"skull crusher":{"_":"EZ-Bar_Skullcrusher"},"lateral raise":{"_":"Side_Lateral_Raise","cable":"Cable_Seated_Lateral_Raise"},"front raise":{"_":"Front_Dumbbell_Raise"},"reverse fly":{"_":"Reverse_Flyes","machine":"Reverse_Machine_Flyes","cable":"Cable_Rear_Delt_Fly"},"rear delt fly":{"_":"Reverse_Flyes","machine":"Reverse_Machine_Flyes"},"face pull":{"_":"Face_Pull"},"shrug":{"_":"Barbell_Shrug","dumbbell":"Dumbbell_Shrug"},"upright row":{"_":"Upright_Barbell_Row"},"hip thrust":{"_":"Barbell_Hip_Thrust"},"glute bridge":{"_":"Barbell_Glute_Bridge","bodyweight":"Butt_Lift_Bridge"},"calf raise":{"_":"Standing_Calf_Raises"},"standing calf raise":{"_":"Standing_Calf_Raises"},"seated calf raise":{"_":"Seated_Calf_Raise"},"hip abductor":{"_":"Thigh_Abductor"},"hip adductor":{"_":"Thigh_Adductor"},"plank":{"_":"Plank"},"crunch":{"_":"Crunches","machine":"Ab_Crunch_Machine","cable":"Cable_Crunch"},"cable crunch":{"_":"Cable_Crunch"},"push up":{"_":"Pushups"},"dip":{"_":"Dips_-_Triceps_Version"},"lunge":{"_":"Dumbbell_Lunges","barbell":"Barbell_Lunge","bodyweight":"Bodyweight_Walking_Lunge"},"walking lunge":{"_":"Bodyweight_Walking_Lunge","dumbbell":"Dumbbell_Lunges","barbell":"Barbell_Walking_Lunge"},"back extension":{"_":"Hyperextensions_Back_Extensions"},"hyperextension":{"_":"Hyperextensions_Back_Extensions"},"russian twist":{"_":"Russian_Twist"},"hanging leg raise":{"_":"Hanging_Leg_Raise"},"ab wheel":{"_":"Ab_Roller"},"good morning":{"_":"Good_Morning"},"farmer walk":{"_":"Farmers_Walk"},"kettlebell swing":{"_":"One-Arm_Kettlebell_Swings"}};
let PREFER = null;
function preferId(name) {
  if (!PREFER) { PREFER = {}; for (const [k, v] of Object.entries(PREFER_RAW)) PREFER[norm(k).split(' ').map(stem).join(' ')] = v; }
  const m = String(name).match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  const base = (m ? m[1] : name).split(/\s+-\s+/)[0], equip = m ? norm(m[2]) : '';
  const key = t => norm(t).split(' ').map(stem).join(' ');
  let p = PREFER[key(base)], e = equip;
  if (!p) { // FitNotes-style names put the equipment in the name: "Flat Barbell Bench Press", "Seated Calf Raise Machine"
    let t = norm(base).replace(/^flat /, '');
    for (const q of ['smith machine', 'ez bar', 'barbell', 'dumbbell', 'cable', 'machine', 'kettlebell']) {
      if (t.startsWith(q + ' ')) { e = e || q; t = t.slice(q.length + 1); }
      if (t.endsWith(' ' + q)) { e = e || q; t = t.slice(0, -q.length - 1); }
    }
    p = PREFER[key(t.replace(/^flat /, ''))];
  }
  const id = p && (p[e] || p._);
  return id && EX[id] ? id : null;
}
function guessBase(name) {
  const pre = preferId(name); if (pre) return pre;
  const q = name.replace(/\(([^)]*)\)/g, ' $1 ');
  const r = search(q, '', '', true).filter(x => !x.e.custom && x.e.m && EX[x.e.i]);
  return r[0] && r[0].all && r[0].s >= 6 ? r[0].e.i : null;
}

/* ---------------- set helpers ---------------- */
function summary(sets) {
  if (!sets || !sets.length) return 'No sets yet';
  const rs = sets.map(s => num(s.r)), ks = sets.map(s => num(s.kg));
  const sameR = rs.every(r => r === rs[0]), sameK = ks.every(k => k === ks[0]);
  const kg = sameK ? (ks[0] ? fmtN(ks[0]) + ' kg' : 'bodyweight') : `${fmtN(Math.min(...ks))}–${fmtN(Math.max(...ks))} kg`;
  return `${sameR ? `${sets.length} × ${rs[0]}` : rs.join(' · ') + ' reps'} · ${kg}`;
}
function sessionsOf(id, upTo = todayKey()) {
  const out = [];
  for (const [d, day] of Object.entries(db.days)) if (d <= upTo) for (const it of day.items) if (it.ex === id && it.sets.length) out.push({ d, sets: it.sets, max: maxKg(it.sets), vol: setVol(it.sets) });
  return out.sort((a, b) => (a.d < b.d ? -1 : 1));
}
function lastSets(id, before) {
  let best = null;
  for (const [d, day] of Object.entries(db.days)) if (d < before && (!best || d > best.d)) for (const it of day.items) if (it.ex === id && it.sets.length) { best = { d, sets: it.sets }; break; }
  return best;
}
function defaultSets(id, ctx) {
  const last = lastSets(id, ctx.kind === 'day' ? ctx.date : '9999-12-31');
  if (last) return clone(last.sets);
  if (ctx.kind === 'day') for (const r of db.routines) { const it = r.items.find(i => i.ex === id); if (it) return clone(it.sets); }
  const bw = ex(id).e === 'body only';
  return [1, 2, 3].map(() => ({ r: bw ? 10 : 12, kg: 0 }));
}

/* ---------------- navigation: tabs, pages, sheets ---------------- */
let tab = 'cal';
const stack = [];
let sheet = null;
const navWait = [];
history.replaceState({ depth: 0 }, '');

function go(t) {
  tab = t;
  $$('.tab').forEach(s => s.classList.toggle('on', s.dataset.tab === t));
  $$('nav.bar button').forEach(b => b.dataset.go === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  renderTab();
  $('#tabs').scrollTop = 0;
}
function renderTab() { ({ cal: renderCal, day: renderDay, routines: renderRoutines, progress: renderProgress, me: renderMe })[tab](); }

function pushPage(render, onClose) {
  const el = document.createElement('div');
  el.className = 'page';
  document.body.appendChild(el);
  const p = { el, render, onClose };
  stack.push(p);
  render(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  history.pushState({ depth: stack.length }, '');
  return p;
}
function dropPage() {
  const p = stack.pop(); if (!p) return;
  p.onClose && p.onClose();
  p.el.classList.remove('in');
  setTimeout(() => p.el.remove(), 280);
}
function refreshTop() { const top = stack[stack.length - 1]; if (top) top.render(top.el); renderTab(); }
// go back n layers; resolves once the history change has been handled
function navBack(n = 1) { return new Promise(res => { navWait.push(res); history.go(-n); }); }
addEventListener('popstate', e => {
  const depth = (e.state && e.state.depth) || 0;
  if (sheet && !(e.state && e.state.sheet)) closeSheet();
  let popped = false;
  while (stack.length > depth) { dropPage(); popped = true; }
  if (popped) refreshTop();
  while (navWait.length) navWait.shift()();
});
const pbar = (title, right = '') => `<div class="pbar"><button class="iconbtn" data-act="back" aria-label="Back">${I.back}</button><h1>${esc(title)}</h1>${right || '<span class="iconbtn"></span>'}</div>`;

/* bottom sheets: choose(), confirm-like dialogs, prompts. Resolve after closing. */
function openSheet(html, bind) {
  return new Promise(res => {
    const scrim = document.createElement('div'); scrim.className = 'scrim';
    const el = document.createElement('div'); el.className = 'sheet'; el.setAttribute('role', 'dialog');
    el.innerHTML = html;
    document.body.append(scrim, el);
    sheet = { scrim, el, res, val: undefined };
    const done = v => { if (!sheet) return; sheet.val = v; history.back(); };
    scrim.onclick = () => done(undefined);
    bind && bind(el, done);
    history.pushState({ depth: stack.length, sheet: 1 }, '');
    requestAnimationFrame(() => requestAnimationFrame(() => { scrim.classList.add('in'); el.classList.add('in'); }));
  });
}
function closeSheet() {
  const s = sheet; sheet = null;
  s.scrim.classList.remove('in'); s.el.classList.remove('in');
  setTimeout(() => { s.scrim.remove(); s.el.remove(); }, 260);
  setTimeout(() => s.res(s.val), 0);
}
function choose(title, text, opts) {
  return openSheet(`<h3>${esc(title)}</h3>${text ? `<p>${text}</p>` : ''}<div class="opts">${opts.map((o, i) => `<button class="opt${o.danger ? ' danger' : ''}" data-i="${i}">${o.icon || ''}<span>${esc(o.label)}${o.sub ? `<br><small class="sub">${esc(o.sub)}</small>` : ''}</span></button>`).join('')}</div>`,
    (el, done) => el.onclick = e => { const b = e.target.closest('[data-i]'); if (b) done(opts[+b.dataset.i].v); });
}
const confirmSheet = (title, text, yes, danger) => choose(title, text, [{ v: true, label: yes, danger, icon: danger ? I.trash : I.next }, { v: false, label: 'Cancel', icon: I.x }]);
function promptSheet(title, value = '', placeholder = '') {
  return openSheet(`<h3>${esc(title)}</h3><form><input class="input" name="v" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off" style="margin:10px 0 14px"><div class="row"><button type="button" class="btn grow" data-x>Cancel</button><button class="btn pri grow">Save</button></div></form>`,
    (el, done) => {
      const f = $('form', el), i = $('input', el);
      setTimeout(() => { i.focus(); i.select(); }, 280);
      f.onsubmit = e => { e.preventDefault(); done(i.value.trim()); };
      $('[data-x]', el).onclick = () => done(undefined);
    });
}

/* ---------------- calendar tab ---------------- */
let calMonth = (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); })();
let selDay = todayKey();

function calGrid(month, cls) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
  const t = todayKey();
  let h = DOW.map(d => `<div class="dow">${d}</div>`).join('');
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const cells = Math.ceil(((first.getDay() + 6) % 7 + last.getDate()) / 7) * 7;
  for (let i = 0; i < cells; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const k = keyOf(d), day = db.days[k], has = day && day.items.length;
    const c = ['d', d.getMonth() !== month.getMonth() ? 'out' : '', k === t ? 'today' : '', cls ? cls(k) : ''].join(' ');
    h += `<button class="${c}" data-day="${k}" aria-label="${longDate(k)}${has ? ', training logged' : ''}"><span>${d.getDate()}</span>${has ? `<i class="mk${day.items.every(it => it.done) ? '' : ' plan'}"></i>` : ''}</button>`;
  }
  return `<div class="cal">${h}</div>`;
}
function swipeMonths(el, onMove) {
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) onMove(dx < 0 ? 1 : -1);
  }, { passive: true });
}
const avatarHtml = () => { const p = store.get('photo', ''); return `<span class="avatar" ${p ? `style="background-image:url('${p}')"` : ''}>${p ? '' : I.user}</span>`; };

function renderCal() {
  const el = $('#tab-cal');
  const m = calMonth, ym = `${m.getFullYear()}-${pad(m.getMonth() + 1)}`;
  const done = doneKeys();
  const inMonth = done.filter(k => k.startsWith(ym)).length, inYear = done.filter(k => k.startsWith(String(m.getFullYear()))).length;
  const name = (db.profile.name || '').trim().split(' ')[0];
  el.innerHTML = `
    <header class="top"><h1>${name ? 'Hi ' + esc(name) : 'Iron Log'}</h1><button data-act="me" aria-label="Profile">${avatarHtml()}</button></header>
    <div class="card" id="calcard">
      <div class="cal-head">
        <button data-act="jump" style="flex:1;text-align:left"><h2>${MONTH[m.getMonth()]} <span style="color:var(--muted);font-weight:600">${m.getFullYear()}</span> <span style="color:var(--faint);font-size:14px">▾</span></h2></button>
        ${ym !== todayKey().slice(0, 7) ? '<button class="btn small" data-act="today">Today</button>' : ''}
        <button class="iconbtn" data-act="prev" aria-label="Previous month">${I.back}</button>
        <button class="iconbtn" data-act="next" aria-label="Next month">${I.next}</button>
      </div>
      ${calGrid(m, k => k === selDay ? 'sel' : '')}
      <div class="month-stats"><span><b class="num">${inMonth}</b> trainings in ${MONTH[m.getMonth()]}</span><span><b class="num">${inYear}</b> in ${m.getFullYear()}</span></div>
    </div>
    ${!Object.keys(db.days).length ? `<p class="empty">Tap a day to open it, then add exercises or log one of your routines.<br>Coming from another app? Import a spreadsheet under <b>Me → Your data</b>.</p>` : ''}`;
  swipeMonths($('#calcard', el), dir => { calMonth = new Date(m.getFullYear(), m.getMonth() + dir, 1); renderCal(); });
  el.onclick = e => {
    const b = e.target.closest('[data-day],[data-act]'); if (!b) return;
    if (b.dataset.day) { selDay = b.dataset.day; const d = parseKey(selDay); calMonth = new Date(d.getFullYear(), d.getMonth(), 1); go('day'); return; }
    const a = b.dataset.act;
    if (a === 'prev' || a === 'next') { calMonth = new Date(m.getFullYear(), m.getMonth() + (a === 'next' ? 1 : -1), 1); renderCal(); }
    else if (a === 'today') { selDay = todayKey(); calMonth = new Date(); calMonth.setDate(1); renderCal(); }
    else if (a === 'jump') jumpSheet();
    else if (a === 'me') go('me');
  };
}

/* ---------------- today tab: one day's training, focused ---------------- */
const shiftDay = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
let lpSuppress = false;
function renderDay() {
  const el = $('#tab-day'), k = selDay, t = todayKey(), d = parseKey(k);
  const big = k === t ? 'Today' : relDate(k) === 'Yesterday' ? 'Yesterday' : `${DAYNAME[d.getDay()].slice(0, 3)} ${d.getDate()} ${MON[d.getMonth()]}`;
  el.innerHTML = `
    <header class="top"><div class="grow"><h1>${esc(big)}</h1><div class="sub">${esc(longDate(k))}${d.getFullYear() !== new Date().getFullYear() ? '' : ' ' + d.getFullYear()}</div></div>
      ${k !== t ? '<button class="btn small" data-act="today">Today</button>' : ''}
      <button class="iconbtn" data-act="prevday" aria-label="Previous day">${I.back}</button>
      <button class="iconbtn" data-act="nextday" aria-label="Next day">${I.next}</button></header>
    <div class="card" id="daycard">${dayCard(k)}</div>`;
  swipeMonths($('#daycard', el), dir => { selDay = shiftDay(selDay, dir); renderDay(); });
  if ($('[data-act="shareday"]', el)) setTimeout(() => dayPic(k), 250);
  el.onclick = e => {
    if (lpSuppress) { lpSuppress = false; return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'today') { selDay = todayKey(); renderDay(); }
    else if (a === 'prevday' || a === 'nextday') { selDay = shiftDay(selDay, a === 'nextday' ? 1 : -1); renderDay(); }
    else dayAction(a, b, selDay);
  };
  // long-press an exercise: mark done / not done
  let lp = null;
  const cancel = () => { if (lp) { clearTimeout(lp.t); lp = null; } };
  el.onpointerdown = e => {
    const row = e.target.closest('.ex-item[data-act="edit"]'); if (!row) return;
    cancel();
    lp = { x: e.clientX, y: e.clientY, t: setTimeout(() => {
      lp = null; lpSuppress = true; setTimeout(() => { lpSuppress = false; }, 700);
      const it = getDay(selDay) && getDay(selDay).items[+row.dataset.i]; if (!it) return;
      it.done = !it.done; save(); navigator.vibrate?.(35);
      const all = getDay(selDay).items.every(i => i.done);
      renderDay(); toast(it.done ? (all ? 'All exercises done ✅' : 'Done ✅') : 'Marked as not done');
    }, 480) };
  };
  el.onpointermove = e => { if (lp && Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 10) cancel(); };
  el.onpointerup = el.onpointercancel = el.onpointerleave = cancel;
  el.oncontextmenu = e => { if (e.target.closest('.ex-item')) e.preventDefault(); };
}
function dayCard(k) {
  const day = getDay(k), items = day ? day.items : [];
  const head = `<div class="day-head"><div class="grow"><h2>${items.length ? esc(day.title || 'Training') : (k > todayKey() ? 'Nothing planned' : 'Nothing logged')}</h2><div class="sub">${items.length ? items.length + ' exercise' + (items.length > 1 ? 's' : '') : 'Log a routine or add exercises'}</div></div>${items.length ? `<button class="iconbtn" data-act="daymenu" aria-label="Training options">${I.more}</button>` : ''}</div>`;
  if (!items.length) {
    return head + (db.routines.length ? `<div class="label" style="margin-top:16px">Log a routine</div><div class="routine-chips">${db.routines.map(r => `<button class="rchip" data-act="apply" data-id="${r.id}">${esc(r.name)}</button>`).join('')}</div>` : '') +
      `<div class="actions"><button class="btn pri" data-act="add">${I.plus}Add exercise</button>${doneKeys().length ? `<button class="btn" data-act="copyfrom">${I.copy}Copy a day</button>` : ''}</div>`;
  }
  const sets = items.reduce((a, it) => a + it.sets.length, 0), vol = dayVol(day);
  const allDone = items.every(it => it.done), nDone = items.filter(it => it.done).length;
  const shareBtn = nDone && isPast(k) ? `<button class="btn fun block" data-act="shareday" style="margin-top:8px">${I.share}Share ${k === todayKey() ? "today's" : 'this'} training</button>` : '';
  return head + `<div class="sub" style="margin-top:2px">${sets} sets${vol ? ' · ' + fmtTonnes(vol) + ' lifted' : ''}</div>` +
    (allDone ? `<div class="alldone">✅ All exercises done</div>` + shareBtn : '') + itemList(items) +
    (allDone ? '' : `<button class="btn pri block" data-act="alldone" style="margin-top:6px">✅ Mark all as done${nDone ? ` (${items.length - nDone} left)` : ''}</button>` + shareBtn) +
    `<div class="actions"><button class="btn" data-act="add">${I.plus}Add exercise</button><button class="btn" data-act="dup">${I.copy}Duplicate</button></div>`;
}
const itemList = items => `<div class="ex-list">${items.map((it, i) => `<button class="ex-item" data-act="edit" data-i="${i}"><span class="thumbwrap">${thumb(it.ex)}${it.done ? '<i class="ok" aria-label="done">✓</i>' : ''}</span><span class="grow"><div class="nm">${esc(ex(it.ex).n)}</div><div class="sm num">${esc(summary(it.sets))}</div></span><span class="chev">${I.next}</span></button>`).join('')}</div>`;

async function dayAction(a, b, k) {
  const ctx = { kind: 'day', date: k };
  if (a === 'edit') openEditor(ctx, +b.dataset.i);
  else if (a === 'add') openPicker(ctx);
  else if (a === 'alldone') { getDay(k).items.forEach(it => it.done = true); save(); navigator.vibrate?.(20); renderTab(); toast('All exercises done ✅'); }
  else if (a === 'apply') applyRoutine(db.routines.find(r => r.id === b.dataset.id), k);
  else if (a === 'dup') openDuplicate(k);
  else if (a === 'copyfrom') openCopyFrom(k);
  else if (a === 'shareday') shareDay(k);
  else if (a === 'daymenu') {
    const day = getDay(k);
    const v = await choose(relDate(k), esc(day.title || 'Training'), [
      { v: 'dup', label: 'Duplicate to other days', icon: I.copy },
      ...(isPast(k) ? [{ v: 'share', label: 'Share this training', icon: I.share }] : []),
      { v: 'routine', label: 'Save as a routine', icon: I.save },
      { v: 'rename', label: 'Rename training', icon: I.edit },
      ...(day.items.some(it => it.done) ? [{ v: 'undone', label: 'Mark all as not done', icon: I.x }] : []),
      ...(db.routines.length ? [{ v: 'addr', label: 'Add a routine to this day', icon: I.plus }] : []),
      { v: 'del', label: 'Delete this training', icon: I.trash, danger: true },
    ]);
    if (v === 'dup') openDuplicate(k);
    else if (v === 'share') shareDay(k);
    else if (v === 'undone') { day.items.forEach(it => delete it.done); save(); renderTab(); }
    else if (v === 'rename') { const t = await promptSheet('Training name', day.title, 'e.g. Saturday activities'); if (t !== undefined) { day.title = t; save(); renderTab(); } }
    else if (v === 'routine') { const t = await promptSheet('Name the routine', day.title || 'My routine'); if (t) { db.routines.push({ id: uid('r_'), name: t, items: clone(day.items).map(({ done, ...i }) => i) }); save(); toast(`Saved “${t}” as a routine`); renderTab(); } }
    else if (v === 'addr') { const id = await choose('Add a routine', '', db.routines.map(r => ({ v: r.id, label: r.name, sub: r.items.length + ' exercises', icon: I.save }))); if (id) applyRoutine(db.routines.find(r => r.id === id), k, 'add'); }
    else if (v === 'del') { if (await confirmSheet('Delete this training?', `${esc(longDate(k))} · ${day.items.length} exercises. This can't be undone.`, 'Delete', true)) { delete db.days[k]; save(); renderTab(); toast('Training deleted'); } }
  }
}
function applyRoutine(r, k, mode) {
  if (!r) return;
  const day = getDay(k, true);
  if (!mode && day.items.length) mode = 'replace';
  const items = r.items.map(it => { const last = lastSets(it.ex, k); return { ex: it.ex, sets: clone(last ? last.sets : it.sets), note: '' }; });
  day.items = mode === 'add' ? day.items.concat(items) : items;
  if (!day.title || mode !== 'add') day.title = r.name;
  save(); renderTab(); refreshTop();
  cacheImgs(items.map(i => i.ex));
  toast(items.some(it => lastSets(it.ex, k)) ? `Logged “${r.name}” with your last weights` : `Logged “${r.name}”`);
}
async function jumpSheet() {
  const first = doneKeys()[0], y0 = Math.min(first ? +first.slice(0, 4) : new Date().getFullYear(), new Date().getFullYear() - 3), y1 = new Date().getFullYear() + 1;
  let y = calMonth.getFullYear();
  const html = () => `<h3>Jump to</h3><div class="chips" style="margin:10px 0 14px">${Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i).map(v => `<button class="chip" data-y="${v}" aria-pressed="${v === y}">${v}</button>`).join('')}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${MON.map((mn, i) => { const n = doneKeys().filter(k => k.startsWith(`${y}-${pad(i + 1)}`)).length; return `<button class="btn" style="flex-direction:column;gap:0;min-height:56px;border-radius:14px" data-m="${i}">${mn}<small class="sub num">${n || ''}</small></button>`; }).join('')}</div>`;
  const v = await openSheet(html(), (el, done) => el.onclick = e => {
    const b = e.target.closest('[data-y],[data-m]'); if (!b) return;
    if (b.dataset.y) { y = +b.dataset.y; el.innerHTML = html(); } else done(+b.dataset.m);
  });
  if (v !== undefined) { calMonth = new Date(y, v, 1); const d = keyOf(calMonth); if (!selDay.startsWith(d.slice(0, 7))) selDay = d; renderCal(); }
}

/* ---------------- exercise editor (a day's item or a routine's item) ---------------- */
function ctxItems(ctx, create) {
  if (ctx.kind === 'day') { const d = getDay(ctx.date, create); return d ? d.items : []; }
  const r = db.routines.find(r => r.id === ctx.id); return r ? r.items : [];
}
function openEditor(ctx, idx) {
  let showSteps = false;
  pushPage(el => {
    const items = ctxItems(ctx), it = items[idx];
    if (!it) { el.innerHTML = pbar('') + '<div class="inner"><p class="empty">This exercise was removed.</p></div>'; el.onclick = e => e.target.closest('[data-act="back"]') && navBack(); return; }
    const e = ex(it.ex);
    const last = ctx.kind === 'day' ? lastSets(it.ex, ctx.date) : null;
    const sameAsLast = last && JSON.stringify(last.sets) === JSON.stringify(it.sets);
    el.innerHTML = pbar(e.n, `<button class="iconbtn" data-act="info" aria-label="How to do it">${I.info}</button>`) + `<div class="inner">
      ${anim(it.ex)}
      <div class="row"><div class="grow"><div class="sub">${ctx.kind === 'day' ? esc(relDate(ctx.date)) : 'Routine default'} · ${idx + 1} of ${items.length}</div></div><button class="btn small ghost" data-act="steps">${showSteps ? 'Hide' : 'How to'}</button></div>
      ${muscleChips(e)}
      ${showSteps ? steps(e) : ''}
      <div class="label">Sets</div>
      <div class="sets">${it.sets.map((s, i) => `
        <div class="set" data-s="${i}">
          <span class="n">${i + 1}</span>
          <div class="stepper"><button data-act="dec" data-f="r" aria-label="Fewer reps">−</button><label><input inputmode="numeric" data-f="r" value="${fmtN(s.r)}" aria-label="Reps, set ${i + 1}"><small>reps</small></label><button data-act="inc" data-f="r" aria-label="More reps">+</button></div>
          <div class="stepper"><button data-act="dec" data-f="kg" aria-label="Less weight">−</button><label><input inputmode="decimal" data-f="kg" value="${fmtN(s.kg)}" aria-label="Kilograms, set ${i + 1}"><small>kg</small></label><button data-act="inc" data-f="kg" aria-label="More weight">+</button></div>
          <button class="x" data-act="delset" aria-label="Remove set ${i + 1}">${I.x}</button>
        </div>`).join('')}</div>
      <div class="actions"><button class="btn" data-act="addset">${I.plus}Add set</button>
      ${last && !sameAsLast ? `<button class="btn ghost" data-act="last" style="text-align:left;line-height:1.2">${I.copy}<span>Same as ${esc(shortDate(last.d))}<br><small class="sub num">${esc(summary(last.sets))}</small></span></button>` : ''}</div>
      ${ctx.kind === 'day' ? `<button class="btn block donebtn${it.done ? ' on' : ''}" data-act="done" aria-pressed="${!!it.done}">${it.done ? '✅ Done' : 'Mark as done'}</button>` : ''}
      <div class="actions" style="margin-top:20px">
        <button class="btn small" data-act="swap">${I.swap}Replace</button>
        ${idx > 0 ? `<button class="btn small" data-act="up">${I.arrowUp}Up</button>` : ''}
        ${idx < items.length - 1 ? `<button class="btn small" data-act="down">${I.arrowDown}Down</button>` : ''}
        <button class="btn small danger" data-act="remove">${I.trash}Remove</button>
      </div></div>`;
    // live edits without re-rendering (keeps the keyboard open)
    $$('input[data-f]', el).forEach(inp => {
      inp.onfocus = () => setTimeout(() => inp.select(), 0);
      inp.oninput = () => { const s = it.sets[+inp.closest('[data-s]').dataset.s]; s[inp.dataset.f] = num(inp.value); save(); };
      inp.onblur = () => { inp.value = fmtN(it.sets[+inp.closest('[data-s]').dataset.s][inp.dataset.f]); };
    });
    el.onclick = async ev => {
      const b = ev.target.closest('[data-act]'); if (!b) return;
      const a = b.dataset.act, row = b.closest('[data-s]'), s = row && it.sets[+row.dataset.s];
      if (a === 'back') return navBack();
      if (a === 'inc' || a === 'dec') {
        const f = b.dataset.f, step = f === 'r' ? 1 : (num(s.kg) < 10 ? 1 : 2.5), sign = a === 'inc' ? 1 : -1;
        let v = num(s[f]) + sign * step; if (f === 'kg' && step === 2.5) v = Math.round(v / 1.25) * 1.25;
        s[f] = Math.max(0, Math.round(v * 100) / 100); $(`input[data-f="${f}"]`, row).value = fmtN(s[f]); save(); navigator.vibrate?.(8); return;
      }
      if (a === 'steps') { showSteps = !showSteps; return el.__render(); }
      if (a === 'info') return openInfo(it.ex);
      if (a === 'setbase') return openBasePicker(v => { db.custom[it.ex].base = v; HAY.delete(it.ex); save(); cacheImgs([it.ex]); });
      if (a === 'done') { it.done = !it.done; save(); navigator.vibrate?.(15); if (it.done && items.every(i => i.done)) toast('All exercises done ✅'); return el.__render(); }
      if (a === 'addset') { it.sets.push(clone(it.sets[it.sets.length - 1] || { r: 12, kg: 0 })); save(); return el.__render(); }
      if (a === 'delset') { it.sets.splice(+row.dataset.s, 1); save(); return el.__render(); }
      if (a === 'last') { it.sets = clone(last.sets); save(); return el.__render(); }
      if (a === 'up' || a === 'down') { const j = idx + (a === 'up' ? -1 : 1); [items[idx], items[j]] = [items[j], items[idx]]; idx = j; save(); return el.__render(); }
      if (a === 'swap') return openPicker(ctx, id => { it.ex = id; save(); cacheImgs([id]); });
      if (a === 'remove') {
        if (await confirmSheet('Remove exercise?', esc(e.n), 'Remove', true)) { items.splice(idx, 1); if (ctx.kind === 'day') tidyDay(ctx.date); save(); navBack(); }
      }
    };
  });
  const p = stack[stack.length - 1];
  p.el.__render = () => { const y = p.el.scrollTop; p.render(p.el); p.el.scrollTop = y; };
  p.onClose = () => { if (ctx.kind === 'day') tidyDay(ctx.date); save(); };
}

/* ---------------- exercise info ---------------- */
function openInfo(id) {
  pushPage(el => {
    const e = ex(id), hist = sessionsOf(id);
    el.innerHTML = pbar(e.n, `<button class="iconbtn" data-act="${e.custom ? 'editc' : 'alias'}" aria-label="${e.custom ? 'Edit exercise' : 'Use your own name'}">${I.edit}</button>`) + `<div class="inner">
      ${anim(id)}
      <h2 style="font-size:22px">${esc(e.n)}</h2>
      ${e.orig ? `<div class="sub">Library name: ${esc(e.orig)}</div>` : ''}
      <div class="sub" style="text-transform:capitalize;margin-top:2px">${esc([e.e !== 'other' ? e.e : '', e.l, e.c].filter(Boolean).join(' · '))}${e.custom && e.base ? ` · pictures from “${esc(ex(e.base).n)}”` : ''}</div>
      ${muscleChips(e)}
      <div class="label">Instructions</div>${steps(e)}
      ${e.t.length ? `<details class="more-detail"><summary>More detail</summary>${e.t.map(s => `<p>${esc(s)}</p>`).join('')}</details>` : ''}
      ${hist.length ? `<div class="label">Your max weight</div><div class="card">${hist.length > 1 ? '<div class="chart" id="ichart"></div>' : `<p class="sub">${esc(shortDate(hist[0].d))}: ${esc(summary(hist[0].sets))}</p>`}</div>` : ''}
    </div>`;
    if (hist.length > 1) lineChart($('#ichart', el), hist.map(s => ({ t: +parseKey(s.d), y: s.max, d: s.d, sub: summary(s.sets) })), { h: 170 });
    el.onclick = async ev => {
      const b = ev.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
      if (a === 'back') navBack();
      if (a === 'editc') openCustom(null, id);
      if (a === 'setbase') openBasePicker(v => { db.custom[id].base = v; HAY.delete(id); save(); cacheImgs([id]); });
      if (a === 'alias') {
        const t = await promptSheet('Your name for it', db.alias[id] || '', EX[id] ? EX[id].n : '');
        if (t === undefined) return;
        if (t && t !== (EX[id] && EX[id].n)) db.alias[id] = t; else delete db.alias[id];
        HAY.delete(id); save(); refreshTop(); toast(t ? 'Renamed everywhere in your log' : 'Back to the library name');
      }
    };
  });
}

/* ---------------- picker ---------------- */
function openPicker(ctx, onSwap) {
  let q = '', mus = '', eq = '', shown = 60, results = [];
  const pick = async id => {
    await navBack();
    if (onSwap) { onSwap(id); refreshTop(); return; }
    const items = ctxItems(ctx, true);
    items.push({ ex: id, sets: defaultSets(id, ctx), note: '' });
    save(); cacheImgs([id]); renderTab();
    openEditor(ctx, items.length - 1);
  };
  pushPage(el => {
    el.innerHTML = pbar(onSwap ? 'Replace exercise' : 'Add exercise') + `<div class="inner">
      <div class="search">
        <input class="input" type="search" placeholder="Search 870+ exercises: leg press, DB bench…" value="${esc(q)}" autocomplete="off" enterkeyhint="search">
        <div class="chips" style="margin-top:10px" data-g="mus">${Object.keys(GROUPS).map(g => `<button class="chip" data-v="${g}" aria-pressed="${g === mus}">${g}</button>`).join('')}</div>
        <div class="chips" style="margin-top:6px" data-g="eq">${Object.keys(EQUIP).map(g => `<button class="chip" data-v="${g}" aria-pressed="${g === eq}">${g}</button>`).join('')}</div>
      </div>
      <div id="plist"></div></div>`;
    const list = $('#plist', el), input = $('input', el);
    const draw = (reset = true) => {
      if (reset) { results = search(q, mus, eq); shown = 60; }
      const mine = !q && !mus && !eq ? usedIds().filter(id => !id.startsWith('c_') || db.custom[id]) : [];
      const counts = {}; Object.values(db.days).forEach(d => d.items.forEach(it => counts[it.ex] = (counts[it.ex] || 0) + 1));
      mine.sort((a, b) => (counts[b] || 0) - (counts[a] || 0));
      const row = e => `<div class="pick-row"><button class="main" data-pick="${esc(e.i)}">${thumb(e.i)}<span class="grow"><div class="nm">${esc(e.n)}</div><div class="sm">${esc([e.p[0], e.e !== 'other' ? e.e : ''].filter(Boolean).join(' · '))}${e.custom ? ' · yours' : ''}</div></span></button><button class="iconbtn" data-info="${esc(e.i)}" aria-label="About ${esc(e.n)}">${I.info}</button></div>`;
      list.innerHTML = `<button class="btn block ghost" data-act="custom" style="margin:2px 0 6px;justify-content:flex-start">${I.plus}${q ? `Create “${esc(q)}”` : 'Create your own exercise'}</button>` +
        (mine.length ? `<div class="label">Your exercises</div>${mine.slice(0, 40).map(id => row(ex(id))).join('')}<div class="label">All exercises</div>` : '') +
        (results.length ? results.slice(0, shown).map(row).join('') : '<p class="empty">No match. Try another word, or create it as your own exercise.</p>') +
        (results.length > shown ? `<div class="more" id="more">Showing ${shown} of ${results.length}…</div>` : '');
      const more = $('#more', list);
      if (more && 'IntersectionObserver' in window) new IntersectionObserver((en, ob) => { if (en[0].isIntersecting) { ob.disconnect(); shown += 80; draw(false); } }, { root: el }).observe(more);
    };
    draw();
    input.oninput = () => { q = input.value; draw(); };
    el.onclick = ev => {
      const b = ev.target.closest('[data-pick],[data-info],[data-act],.chip'); if (!b) return;
      if (b.dataset.act === 'back') return navBack();
      if (b.dataset.pick) return pick(b.dataset.pick);
      if (b.dataset.info) return openInfo(b.dataset.info);
      if (b.dataset.act === 'custom') return openCustom(q, null, pick);
      if (b.classList.contains('chip')) {
        const g = b.parentElement.dataset.g, v = b.dataset.v;
        if (g === 'mus') mus = mus === v ? '' : v; else eq = eq === v ? '' : v;
        $$('.chip', b.parentElement).forEach(c => c.setAttribute('aria-pressed', c.dataset.v === (g === 'mus' ? mus : eq)));
        draw(); el.scrollTop = 0;
      }
    };
  });
  stack[stack.length - 1].render = () => {}; // keep search + scroll when coming back from an info page
}

/* custom exercise form: name, "looks like" exercise for pictures, muscle, equipment */
function openCustom(name, id, onCreate) {
  const c = id ? clone(db.custom[id]) : { n: name || '', base: null, p: [], e: '' };
  if (!id && name) c.base = guessBase(name);
  pushPage(el => {
    const b = c.base ? ex(c.base) : null;
    el.innerHTML = pbar(id ? 'Edit exercise' : 'New exercise') + `<div class="inner">
      <label class="field"><span>Name (as you call it)</span><input class="input" data-k="n" value="${esc(c.n)}" placeholder="e.g. Leg extension machine, left"></label>
      <div class="field"><span>Looks like (for the pictures and how-to)</span>
        <button class="ex-item" data-act="base" style="background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:8px">${b ? thumb(b.i) : `<span class="thumb">${I.image}</span>`}<span class="grow"><div class="nm">${b ? esc(b.n) : 'Choose an exercise'}</div><div class="sm">${b ? 'Tap to change' : 'Optional'}</div></span><span class="chev">${I.next}</span></button>
        ${b ? '<button class="btn small ghost" data-act="nobase" style="margin-top:6px">No picture</button>' : ''}</div>
      <label class="field"><span>Main muscle</span><select class="input" data-k="p"><option value="">${b ? 'Same as the picture' : 'Choose…'}</option>${MUSCLES.map(m => `<option ${c.p[0] === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
      <label class="field"><span>Equipment</span><select class="input" data-k="e"><option value="">${b ? 'Same as the picture' : 'Choose…'}</option>${[...new Set(Object.values(EQUIP).flat())].map(m => `<option ${c.e === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
      <button class="btn pri block" data-act="save" style="margin-top:8px">${id ? 'Save' : 'Create exercise'}</button>
      ${id ? '<button class="btn block danger ghost" data-act="del" style="margin-top:8px">Delete exercise</button>' : ''}
    </div>`;
    $('[data-k="n"]', el).oninput = e => c.n = e.target.value;
    $('[data-k="p"]', el).onchange = e => c.p = e.target.value ? [e.target.value] : [];
    $('[data-k="e"]', el).onchange = e => c.e = e.target.value;
    el.onclick = async ev => {
      const t = ev.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act;
      if (a === 'back') return navBack();
      if (a === 'base') return openBasePicker(v => { c.base = v; });
      if (a === 'nobase') { c.base = null; return refreshTop(); }
      if (a === 'save') {
        if (!c.n.trim()) return toast('Give it a name first');
        c.n = c.n.trim();
        const nid = id || uid('c_');
        db.custom[nid] = c; HAY.delete(nid); save(); cacheImgs([nid]);
        await navBack();
        if (onCreate) onCreate(nid); else { refreshTop(); toast('Saved'); }
      }
      if (a === 'del') {
        const used = Object.values(db.days).some(d => d.items.some(i => i.ex === id)) || db.routines.some(r => r.items.some(i => i.ex === id));
        if (used) return toast('It is used in your log, so it stays');
        if (await confirmSheet('Delete this exercise?', esc(c.n), 'Delete', true)) { delete db.custom[id]; save(); navBack(2); }
      }
    };
  });
}
function openBasePicker(onPick) {
  let q = '';
  pushPage(el => {
    if (el.__built) return; el.__built = true;
    el.innerHTML = pbar('Looks like…') + `<div class="inner"><div class="search"><input class="input" type="search" placeholder="Search exercises" autocomplete="off"></div><div id="blist"></div></div>`;
    const input = $('input', el), list = $('#blist', el);
    const draw = () => { list.innerHTML = search(q).filter(e => !e.custom && e.m).slice(0, 80).map(e => `<div class="pick-row"><button class="main" data-pick="${e.i}">${thumb(e.i)}<span class="grow"><div class="nm">${esc(e.n)}</div><div class="sm">${esc(e.p[0] || '')} · ${esc(e.e)}</div></span></button></div>`).join(''); };
    draw(); input.oninput = () => { q = input.value; draw(); };
    el.onclick = async ev => { const b = ev.target.closest('[data-pick],[data-act]'); if (!b) return; if (b.dataset.act === 'back') return navBack(); onPick(b.dataset.pick); await navBack(); };
  });
}

/* ---------------- duplicate / copy-from ---------------- */
function openDuplicate(src) {
  const picks = new Set();
  let month = (() => { const d = parseKey(src); return new Date(d.getFullYear(), d.getMonth(), 1); })();
  pushPage(el => {
    const sd = getDay(src); if (!sd) return;
    const clash = [...picks].filter(k => getDay(k) && getDay(k).items.length).length;
    el.innerHTML = pbar('Duplicate training') + `<div class="inner">
      <div class="card"><h2>${esc(sd.title || 'Training')}</h2><div class="sub">${esc(longDate(src))} · ${sd.items.length} exercises</div></div>
      <p class="sub" style="margin:0 4px 12px">Tap every day you want to copy it to. Weights, sets and reps come along unchanged.</p>
      <div class="card" id="dcal">
        <div class="cal-head"><h2>${MONTH[month.getMonth()]} <span style="color:var(--muted);font-weight:600">${month.getFullYear()}</span></h2>
        <button class="iconbtn" data-act="prev" aria-label="Previous month">${I.back}</button><button class="iconbtn" data-act="next" aria-label="Next month">${I.next}</button></div>
        ${calGrid(month, k => (picks.has(k) ? 'pick' : '') + (k === src ? ' src' : ''))}
      </div>
      ${clash ? `<p class="sub" style="margin:0 4px 12px">⚠ ${clash} of the chosen days already ${clash > 1 ? 'have trainings' : 'has a training'}: ${clash > 1 ? 'they' : 'it'} will be replaced.</p>` : ''}
      <button class="btn pri block" data-act="go" ${picks.size ? '' : 'disabled style="opacity:.45"'}>${picks.size ? `Copy to ${picks.size} day${picks.size > 1 ? 's' : ''}` : 'Choose days'}</button>
    </div>`;
    swipeMonths($('#dcal', el), dir => { month = new Date(month.getFullYear(), month.getMonth() + dir, 1); el.__render(); });
    el.onclick = async ev => {
      const b = ev.target.closest('[data-day],[data-act]'); if (!b) return;
      if (b.dataset.day) { const k = b.dataset.day; if (k === src) return; picks.has(k) ? picks.delete(k) : picks.add(k); return el.__render(); }
      const a = b.dataset.act;
      if (a === 'back') return navBack();
      if (a === 'prev' || a === 'next') { month = new Date(month.getFullYear(), month.getMonth() + (a === 'next' ? 1 : -1), 1); return el.__render(); }
      if (a === 'go' && picks.size) {
        for (const k of picks) db.days[k] = { title: sd.title, items: clone(sd.items).map(i => ({ ...i, note: '', done: false })) };
        save(); const n = picks.size; await navBack(); toast(`Copied to ${n} day${n > 1 ? 's' : ''}`);
      }
    };
  });
  const p = stack[stack.length - 1]; p.el.__render = () => p.render(p.el);
}
function openCopyFrom(target) {
  let month = (() => { const all = doneKeys(), k = all[all.length - 1] || target, d = parseKey(k); return new Date(d.getFullYear(), d.getMonth(), 1); })();
  let pick = null;
  pushPage(el => {
    const pd = pick && getDay(pick);
    el.innerHTML = pbar('Copy a training') + `<div class="inner">
      <p class="sub" style="margin:4px 4px 12px">Pick the day to copy into <b>${esc(relDate(target))}</b>. Days with a dot have a training.</p>
      <div class="card" id="fcal"><div class="cal-head"><h2>${MONTH[month.getMonth()]} <span style="color:var(--muted);font-weight:600">${month.getFullYear()}</span></h2>
        <button class="iconbtn" data-act="prev" aria-label="Previous month">${I.back}</button><button class="iconbtn" data-act="next" aria-label="Next month">${I.next}</button></div>
        ${calGrid(month, k => k === pick ? 'pick' : '')}</div>
      ${pd ? `<div class="card"><h2>${esc(pd.title || 'Training')}</h2><div class="sub">${esc(longDate(pick))}</div>${itemList(pd.items)}<button class="btn pri block" data-act="go">${I.copy}Copy this training</button></div>` : ''}
    </div>`;
    swipeMonths($('#fcal', el), dir => { month = new Date(month.getFullYear(), month.getMonth() + dir, 1); p.render(el); });
    el.onclick = async ev => {
      const b = ev.target.closest('[data-day],[data-act]'); if (!b) return;
      if (b.dataset.day) { const d = getDay(b.dataset.day); pick = d && d.items.length && b.dataset.day !== target ? b.dataset.day : null; return p.render(el); }
      const a = b.dataset.act;
      if (a === 'back') return navBack();
      if (a === 'prev' || a === 'next') { month = new Date(month.getFullYear(), month.getMonth() + (a === 'next' ? 1 : -1), 1); return p.render(el); }
      if (a === 'go') { const s = getDay(pick); db.days[target] = { title: s.title, items: clone(s.items).map(i => ({ ...i, note: '', done: false })) }; save(); await navBack(); toast('Training copied'); }
    };
  });
  const p = stack[stack.length - 1];
}

/* ---------------- routines tab ---------------- */

/* ---------------- starter routines (offered to anyone; added as normal, editable routines) ---------------- */
const STARTERS = [
  { id: 'starter_full', name: 'Full body machines', about: 'One session for everything, all on machines and cables. Good 2–3 times a week.',
    ex: ['Leg_Press', 'Machine_Bench_Press', 'Seated_Cable_Rows', 'Leg_Extensions', 'Lying_Leg_Curls', 'Wide-Grip_Lat_Pulldown', 'Machine_Shoulder_Military_Press', 'Triceps_Pushdown', 'Standing_Biceps_Cable_Curl', 'Hyperextensions_Back_Extensions', 'Ab_Crunch_Machine'] },
  { id: 'starter_upper', name: 'Upper body', about: 'Chest, back, shoulders and arms with dumbbells and cables. Pair it with Lower body.',
    ex: ['Dumbbell_Bench_Press', 'Wide-Grip_Lat_Pulldown', 'Incline_Dumbbell_Press', 'Seated_Cable_Rows', 'Dumbbell_Shoulder_Press', 'Side_Lateral_Raise', 'Face_Pull', 'Triceps_Pushdown_-_Rope_Attachment', 'Hammer_Curls'] },
  { id: 'starter_lower', name: 'Lower body + core', about: 'Legs, glutes, calves and core. Pair it with Upper body.',
    ex: ['Leg_Press', 'Goblet_Squat', 'Romanian_Deadlift', 'Leg_Extensions', 'Seated_Leg_Curl', 'Thigh_Abductor', 'Thigh_Adductor', 'Standing_Calf_Raises', 'Hyperextensions_Back_Extensions', 'Cable_Crunch'] },
];
function addStarter(sid) {
  const st = STARTERS.find(x => x.id === sid); if (!st) return null;
  let r = db.routines.find(x => x.id === sid);
  if (!r) { r = { id: st.id, name: st.name, items: st.ex.map(ex => ({ ex, sets: [1, 2, 3].map(() => ({ r: 12, kg: 0 })) })) }; db.routines.push(r); save(); cacheImgs(st.ex); }
  return r;
}
function renderRoutines() {
  const el = $('#tab-routines');
  el.innerHTML = `<header class="top"><h1>Routines</h1></header>
    ${db.routines.map(r => `<button class="card" data-r="${r.id}" style="display:block;width:100%;text-align:left">
      <div class="row"><div class="grow"><h2>${esc(r.name)}</h2><div class="sub">${r.items.length} exercise${r.items.length !== 1 ? 's' : ''}</div></div><span class="chev" style="width:20px;color:var(--faint)">${I.next}</span></div>
      <div class="row" style="margin-top:10px;gap:6px;overflow:hidden">${r.items.slice(0, 6).map(it => thumb(it.ex)).join('')}</div></button>`).join('')}
    ${!db.routines.length ? '<p class="empty">No routines yet.</p>' : ''}
    <button class="btn pri block" data-act="new">${I.plus}New routine</button>`;
  el.onclick = async e => {
    const b = e.target.closest('[data-r],[data-act]'); if (!b) return;
    if (b.dataset.r) return openRoutine(b.dataset.r);
    const name = await promptSheet('New routine', '', 'e.g. Saturday activities');
    if (name) { const r = { id: uid('r_'), name, items: [] }; db.routines.push(r); save(); renderRoutines(); openRoutine(r.id); }
  };
}
function openRoutine(id) {
  pushPage(el => {
    const r = db.routines.find(r => r.id === id);
    if (!r) { el.innerHTML = pbar(''); el.onclick = () => navBack(); return; }
    el.innerHTML = pbar(r.name, `<button class="iconbtn" data-act="menu" aria-label="Routine options">${I.more}</button>`) + `<div class="inner">
      <p class="sub" style="margin:4px 4px 0">These are the starting sets. When you log the routine, each exercise takes the weights from your most recent training instead, if there is one.</p>
      ${r.items.length ? `<div class="card" style="margin-top:14px">${itemList(r.items)}</div>` : '<p class="empty">No exercises yet.</p>'}
      <div class="actions"><button class="btn pri" data-act="add">${I.plus}Add exercise</button><button class="btn" data-act="log">${I.cal}Log on a day</button></div></div>`;
    el.onclick = async ev => {
      const b = ev.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, ctx = { kind: 'routine', id };
      if (a === 'back') return navBack();
      if (a === 'edit') return openEditor(ctx, +b.dataset.i);
      if (a === 'add') return openPicker(ctx);
      if (a === 'log') {
        const k = await choose('Log “' + r.name + '” on…', '', [{ v: todayKey(), label: 'Today', icon: I.cal }, { v: (() => { const d = new Date(); d.setDate(d.getDate() - 1); return keyOf(d); })(), label: 'Yesterday', icon: I.cal }, { v: 'pick', label: 'Another day (calendar)', icon: I.cal }]);
        if (!k) return;
        if (k === 'pick') { await navBack(); go('cal'); toast('Tap a day, then the routine'); return; }
        selDay = k; const d = parseKey(k); calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
        if (getDay(k) && getDay(k).items.length) { const v = await choose(relDate(k) + ' already has a training', '', [{ v: 'replace', label: 'Replace it', icon: I.swap }, { v: 'add', label: 'Add to it', icon: I.plus }]); if (!v) return; applyRoutine(r, k, v); }
        else applyRoutine(r, k);
        await navBack(); go('day');
      }
      if (a === 'menu') {
        const v = await choose(r.name, '', [{ v: 'rename', label: 'Rename', icon: I.edit }, { v: 'copy', label: 'Duplicate routine', icon: I.copy }, { v: 'del', label: 'Delete routine', icon: I.trash, danger: true }]);
        if (v === 'rename') { const t = await promptSheet('Rename routine', r.name); if (t) { r.name = t; save(); refreshTop(); } }
        if (v === 'copy') { db.routines.push({ id: uid('r_'), name: r.name + ' (copy)', items: clone(r.items) }); save(); toast('Routine duplicated'); renderTab(); }
        if (v === 'del' && await confirmSheet('Delete routine?', 'Your logged trainings stay as they are.', 'Delete', true)) { db.routines = db.routines.filter(x => x.id !== id); save(); navBack(); }
      }
    };
  });
}

/* ---------------- charts ---------------- */
function niceScale(lo, hi, n = 4) {
  if (!(hi > lo)) { const c = hi || 10; lo = Math.max(0, c - Math.max(5, c * .2)); hi = c + Math.max(5, c * .2); }
  const raw = (hi - lo) / n, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
  const a = Math.max(0, Math.floor(lo / step) * step), b = Math.ceil(hi / step) * step, ticks = [];
  for (let v = a; v <= b + step * 1e-6; v += step) ticks.push(+v.toFixed(6));
  return { a, b, ticks };
}
function timeTicks(x0, x1, W) {
  const out = [], days = (x1 - x0) / 864e5, d0 = new Date(x0), d1 = new Date(x1);
  if (days > 540) { for (let y = d0.getFullYear() + (d0.getMonth() || d0.getDate() > 1 ? 1 : 0); y <= d1.getFullYear(); y++) out.push({ t: +new Date(y, 0, 1), l: String(y) }); }
  else {
    const months = []; for (let d = new Date(d0.getFullYear(), d0.getMonth() + 1, 1); d <= d1; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) months.push(d);
    const every = Math.max(1, Math.ceil(months.length / Math.max(2, Math.floor(W / 70))));
    months.forEach((d, i) => { if (i % every === 0) out.push({ t: +d, l: MON[d.getMonth()] + (d.getMonth() === 0 || i === 0 ? ' ’' + String(d.getFullYear()).slice(2) : '') }); });
  }
  return out;
}
function bindTip(el, svg, hits, show) {
  const tip = $('.tip', el), cross = $('.cross', svg);
  const move = e => {
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * (svg.viewBox.baseVal.width / r.width);
    let best = null, bd = 1e9; hits.forEach(h => { const d = Math.abs(h.x - x); if (d < bd) { bd = d; best = h; } });
    if (!best) return;
    tip.innerHTML = show(best); tip.classList.add('on');
    const sc = r.width / svg.viewBox.baseVal.width; let left = best.x * sc; const w = tip.offsetWidth;
    left = Math.min(Math.max(left, w / 2 + 2), r.width - w / 2 - 2);
    tip.style.left = left + 'px'; tip.style.top = best.y * sc + 'px';
    if (cross) { cross.style.display = ''; $('line', cross).setAttribute('x1', best.x); $('line', cross).setAttribute('x2', best.x); const c = $('circle', cross); if (c) { c.setAttribute('cx', best.x); c.setAttribute('cy', best.y); } }
  };
  const hide = () => { tip.classList.remove('on'); if (cross) cross.style.display = 'none'; };
  svg.addEventListener('pointermove', move); svg.addEventListener('pointerdown', move);
  svg.addEventListener('pointerleave', hide);
  return hide;
}
function lineChart(el, pts, { h = 190, unit = 'kg', fmt = v => fmtN(v) + ' ' + unit } = {}) {
  if (!el || !pts.length) return;
  const W = Math.max(260, Math.round(el.clientWidth || 320)), P = { l: 34, r: 10, t: 12, b: 24 };
  let x0 = Math.min(...pts.map(p => p.t)), x1 = Math.max(...pts.map(p => p.t));
  if (x0 === x1) { x0 -= 864e5 * 20; x1 += 864e5 * 20; }
  const { a, b, ticks } = niceScale(Math.min(...pts.map(p => p.y)), Math.max(...pts.map(p => p.y)));
  const X = t => P.l + (t - x0) / (x1 - x0) * (W - P.l - P.r), Y = v => P.t + (1 - (v - a) / ((b - a) || 1)) * (h - P.t - P.b);
  const grid = ticks.map(v => `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${P.l - 6}" y="${Y(v) + 4}" text-anchor="end">${fmtN(v)}</text>`).join('');
  const xt = timeTicks(x0, x1, W).map(t => `<line x1="${X(t.t)}" x2="${X(t.t)}" y1="${P.t}" y2="${h - P.b}" style="stroke:var(--line);stroke-dasharray:2 4"/><text x="${X(t.t)}" y="${h - 6}" text-anchor="middle">${t.l}</text>`).join('');
  const hits = pts.map(p => ({ x: X(p.t), y: Y(p.y), p }));
  const d = hits.map((q, i) => (i ? 'L' : 'M') + q.x.toFixed(1) + ' ' + q.y.toFixed(1)).join('');
  const dots = pts.length <= 24 ? hits.map(q => `<circle cx="${q.x}" cy="${q.y}" r="4" style="fill:var(--acc);stroke:var(--panel);stroke-width:2"/>`).join('') : '';
  const L = hits[hits.length - 1];
  el.innerHTML = `<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="Line chart, ${pts.length} sessions">
    ${grid}${xt}<path d="${d}" style="fill:none;stroke:var(--acc);stroke-width:2;stroke-linejoin:round;stroke-linecap:round"/>${dots}
    <circle cx="${L.x}" cy="${L.y}" r="5" style="fill:var(--acc);stroke:var(--panel);stroke-width:2"/>
    <g class="cross" style="display:none"><line y1="${P.t}" y2="${h - P.b}" style="stroke:var(--muted);stroke-width:1"/><circle r="5" style="fill:var(--acc);stroke:var(--text);stroke-width:2"/></g>
    <rect x="0" y="0" width="${W}" height="${h}" fill="transparent"/></svg><div class="tip"></div>`;
  bindTip(el, $('svg', el), hits, q => `<b>${fmt(q.p.y)}</b> · ${esc(shortDate(q.p.d))}${q.p.sub ? `<br><span style="opacity:.75">${esc(q.p.sub)}</span>` : ''}`);
}
function barChart(el, bars, { h = 170 } = {}) {
  if (!el || !bars.length) return;
  const W = Math.max(260, Math.round(el.clientWidth || 320)), P = { l: 34, r: 6, t: 10, b: 22 };
  const { b, ticks } = niceScale(0, Math.max(...bars.map(x => x.v), 1));
  const n = bars.length, slot = (W - P.l - P.r) / n, bw = Math.max(1.5, slot - 2);
  const Y = v => P.t + (1 - v / b) * (h - P.t - P.b);
  const grid = ticks.map(v => `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${P.l - 6}" y="${Y(v) + 4}" text-anchor="end">${v >= 1000 ? fmtN(v / 1000) + 't' : fmtN(v)}</text>`).join('');
  const hits = [];
  const rects = bars.map((x, i) => {
    const bx = P.l + i * slot + 1, y = Y(x.v), hh = h - P.b - y; hits.push({ x: bx + bw / 2, y: Math.min(y, h - P.b - 4), p: x });
    if (x.v <= 0) return '';
    const r = Math.min(4, bw / 2, hh);
    return `<path d="M${bx} ${h - P.b}V${y + r}Q${bx} ${y} ${bx + r} ${y}H${bx + bw - r}Q${bx + bw} ${y} ${bx + bw} ${y + r}V${h - P.b}Z" style="fill:var(--acc)"/>`;
  }).join('');
  const labels = bars.map((x, i) => x.tick ? `<text x="${P.l + i * slot + slot / 2}" y="${h - 6}" text-anchor="middle">${x.tick}</text>` : '').join('');
  el.innerHTML = `<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="Bar chart">${grid}${rects}${labels}
    <g class="cross" style="display:none"><line y1="${P.t}" y2="${h - P.b}" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:2 3"/></g>
    <rect x="0" y="0" width="${W}" height="${h}" fill="transparent"/></svg><div class="tip"></div>`;
  bindTip(el, $('svg', el), hits, q => `<b>${esc(fmtTonnes(q.p.v))}</b> · ${esc(q.p.label)}${q.p.sub ? `<br><span style="opacity:.75">${esc(q.p.sub)}</span>` : ''}`);
}

/* ---------------- progress tab ---------------- */
let progYear = null, progEx = null, progMode = 'max', showAllGains = false, recap = null;
function gainsData() {
  const by = {};
  for (const k of doneKeys()) for (const it of db.days[k].items) { if (!it.sets.length) continue; (by[it.ex] ||= []).push({ d: k, max: maxKg(it.sets) }); }
  return Object.entries(by).map(([id, s]) => ({ id, n: ex(id).n, count: s.length, first: s[0], last: s[s.length - 1], best: s.reduce((a, x) => x.max > a.max ? x : a, s[0]) }))
    .filter(g => g.count >= 2 && g.first.max > 0).sort((a, b) => b.count - a.count);
}
function renderProgress() {
  const el = $('#tab-progress');
  const keys = doneKeys();
  if (!keys.length) {
    el.innerHTML = `<header class="top"><h1>Progress</h1><button class="btn small" data-act="shareapp">${I.share}Share</button></header><div class="card"><p class="empty">Log a few trainings (or import your old ones under <b>Me → Your data</b>) and your charts show up here: training days per year, how each weight went up, and your total lifting volume.</p></div>`;
    el.onclick = e => e.target.closest('[data-act]') && shareApp();
    return;
  }
  const years = [...new Set(keys.map(k => +k.slice(0, 4)))];
  if (!progYear || !years.includes(progYear)) progYear = years[years.length - 1];
  const thisYear = String(new Date().getFullYear());
  const gains = gainsData();
  const exIds = [...new Set(keys.flatMap(k => db.days[k].items.filter(i => i.sets.length).map(i => i.ex)))];
  const counts = {}; keys.forEach(k => db.days[k].items.forEach(i => counts[i.ex] = (counts[i.ex] || 0) + 1));
  exIds.sort((a, b) => counts[b] - counts[a]);
  if (!progEx || !exIds.includes(progEx)) progEx = exIds[0];
  const hist = sessionsOf(progEx), f = hist[0], l = hist[hist.length - 1], best = hist.reduce((a, s) => s.max > a.max ? s : a, hist[0]);
  const pct = f && f.max ? Math.round((l.max - f.max) / f.max * 100) : null;
  const yearKeys = keys.filter(k => k.startsWith(progYear));
  const gmax = Math.max(1, ...gains.map(g => Math.max(g.first.max, g.last.max, g.best.max)));
  const G = showAllGains ? gains : gains.slice(0, 8);
  el.innerHTML = `
    <header class="top"><h1>Progress</h1><button class="btn small" data-act="share">${I.share}Share</button></header>
    <div class="card">
      <h2>Training days</h2>
      <div class="chips" style="margin:10px 0 4px">${years.map(y => `<button class="chip" data-year="${y}" aria-pressed="${y === progYear}">${y}</button>`).join('')}</div>
      <p class="sub"><b style="color:var(--text)">${yearKeys.length}</b> trainings in ${progYear}${yearKeys.length ? ` · ${fmtTonnes(yearKeys.reduce((a, k) => a + dayVol(db.days[k]), 0))} lifted` : ''}</p>
      <div class="chart" id="heat"></div>
      <div class="legend heat-legend">Less <span><i style="background:var(--heat0)"></i><i style="background:var(--heat1)"></i><i style="background:var(--heat2)"></i><i style="background:var(--heat3)"></i><i style="background:var(--heat4)"></i></span> More volume · tap a day to open it</div>
    </div>

    <div class="card">
      <h2>Volume per month</h2><p class="sub">Everything you lifted: sets × reps × kg.</p>
      <div class="chart" id="vchart"></div>
    </div>

    <div class="stats">
      <div class="stat"><b>${keys.length}</b><span>trainings</span></div>
      <div class="stat"><b>${keys.filter(k => k.startsWith(thisYear)).length}</b><span>in ${thisYear}</span></div>
      <div class="stat"><b style="font-size:19px;line-height:29px">${MON[parseKey(keys[0]).getMonth()]} ’${keys[0].slice(2, 4)}</b><span>first logged</span></div>
    </div>

    <div class="card">
      <h2>How your weights went up</h2>
      <div class="row" style="margin:10px 0;gap:6px">
        <button class="iconbtn" data-act="exprev" aria-label="Previous exercise" style="border:1px solid var(--line);background:var(--panel2)">${I.back}</button>
        <select class="input grow" id="pex">${exIds.map(id => `<option value="${esc(id)}" ${id === progEx ? 'selected' : ''}>${esc(ex(id).n)} (${counts[id]})</option>`).join('')}</select>
        <button class="iconbtn" data-act="exnext" aria-label="Next exercise" style="border:1px solid var(--line);background:var(--panel2)">${I.next}</button>
      </div>
      <div class="seg" style="margin-bottom:6px"><button data-mode="max" aria-pressed="${progMode === 'max'}">Heaviest set</button><button data-mode="vol" aria-pressed="${progMode === 'vol'}">Volume (reps × kg)</button></div>
      <div class="chart" id="pchart"></div>
      <p class="sub num" style="margin-top:10px">${hist.length > 1 ? `${esc(shortDate(f.d))}: <b style="color:var(--text)">${fmtN(f.max)} kg</b> → now <b style="color:var(--text)">${fmtN(l.max)} kg</b>${pct !== null ? ` (${pct >= 0 ? '+' : ''}${pct}%)` : ''}${best.max > l.max ? ` · best ${fmtN(best.max)} kg on ${esc(shortDate(best.d))}` : ''}` : 'Only one session so far.'}</p>
    </div>

    ${gains.length ? `<div class="card">
      <h2>Then and now</h2><p class="sub">Heaviest set in your first session vs your latest, on one kg scale.</p>
      <div class="legend"><span><i style="border:2px solid var(--muted);background:var(--panel)"></i>first session</span><span><i style="background:var(--acc)"></i>latest session</span></div>
      <div style="margin-top:8px">${G.map(g => { const a = g.first.max / gmax * 100, b = g.last.max / gmax * 100, p = Math.round((g.last.max - g.first.max) / g.first.max * 100); return `
        <button class="gain" data-ex="${esc(g.id)}"><div class="top"><span class="nm">${esc(g.n)}</span><span class="v">${fmtN(g.first.max)} → <b>${fmtN(g.last.max)} kg</b> · ${p >= 0 ? '+' : ''}${p}%</span></div>
        <div class="track"><div class="base"></div><div class="span" style="left:${Math.min(a, b)}%;width:${Math.abs(b - a)}%"></div><div class="a" style="left:${a}%"></div><div class="b" style="left:${b}%"></div></div></button>`; }).join('')}</div>
      ${gains.length > 8 ? `<button class="btn small ghost block" data-act="allgains" style="margin-top:6px">${showAllGains ? 'Show fewer' : `Show all ${gains.length}`}</button>` : ''}
    </div>` : ''}`;

  const pts = hist.map(s => ({ t: +parseKey(s.d), y: progMode === 'max' ? s.max : s.vol, d: s.d, sub: summary(s.sets) }));
  lineChart($('#pchart', el), pts, progMode === 'max' ? {} : { fmt: v => fmtThousands(v) + ' kg' });
  heatmap($('#heat', el), progYear);
  // monthly volume, every month from the first training to now
  const mv = {}; keys.forEach(k => { const m = k.slice(0, 7); mv[m] = (mv[m] || 0) + dayVol(db.days[k]); });
  const bars = []; const s0 = parseKey(keys[0]), now = new Date();
  for (let d = new Date(s0.getFullYear(), s0.getMonth(), 1); d <= now; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
    const m = keyOf(d).slice(0, 7), many = (now.getFullYear() - s0.getFullYear()) * 12 + now.getMonth() - s0.getMonth() > 14;
    bars.push({ v: mv[m] || 0, label: MONTH[d.getMonth()] + ' ' + d.getFullYear(), sub: keys.filter(k => k.startsWith(m)).length + ' trainings', tick: many ? (d.getMonth() === 0 ? String(d.getFullYear()) : '') : MON[d.getMonth()].slice(0, 1) });
  }
  barChart($('#vchart', el), bars);
  recap = buildRecap(keys, gains);

  $('#pex', el).onchange = e => { progEx = e.target.value; renderProgress(); };
  el.onclick = e => {
    const b = e.target.closest('[data-mode],[data-year],[data-act],[data-ex],[data-hday]'); if (!b) return;
    if (b.dataset.mode) { progMode = b.dataset.mode; renderProgress(); }
    else if (b.dataset.year) { progYear = +b.dataset.year; renderProgress(); }
    else if (b.dataset.ex) { progEx = b.dataset.ex; renderProgress(); const c = $('#pex'); if (c) $('#tabs').scrollTo({ top: c.closest('.card').offsetTop - 12, behavior: 'smooth' }); }
    else if (b.dataset.hday) { selDay = b.dataset.hday; const d = parseKey(selDay); calMonth = new Date(d.getFullYear(), d.getMonth(), 1); go('day'); }
    else if (b.dataset.act === 'allgains') { showAllGains = !showAllGains; renderProgress(); }
    else if (b.dataset.act === 'exprev' || b.dataset.act === 'exnext') {
      const i = exIds.indexOf(progEx), n = exIds.length;
      progEx = exIds[(i + (b.dataset.act === 'exnext' ? 1 : -1) + n) % n]; renderProgress();
    }
    else if (b.dataset.act === 'share') shareRecap();
  };
}
function heatmap(el, year) {
  const W = Math.max(260, Math.round(el.clientWidth || 320));
  const vols = doneKeys().map(k => dayVol(db.days[k])).filter(v => v > 0).sort((a, b) => a - b);
  const q = p => vols.length ? vols[Math.min(vols.length - 1, Math.floor(p * vols.length))] : 0;
  const t1 = q(.25), t2 = q(.5), t3 = q(.75);
  const lvl = v => t3 <= t1 ? 3 : v <= t1 ? 1 : v <= t2 ? 2 : v <= t3 ? 3 : 4; // all equal: one solid colour
  const cols = W >= 520 ? 6 : 4, gx = 12, mw = (W - gx * (cols - 1)) / cols, cs = Math.floor((mw - 6) / 7), step = cs + 1;
  const mh = 16 + step * 6 + 10, rows = Math.ceil(12 / cols), H = rows * mh;
  let s = '', hits = [];
  const t = todayKey();
  for (let m = 0; m < 12; m++) {
    const ox = (m % cols) * (mw + gx), oy = Math.floor(m / cols) * mh;
    s += `<text x="${ox}" y="${oy + 11}" style="font-weight:600">${MON[m]}</text>`;
    const first = new Date(year, m, 1), off = (first.getDay() + 6) % 7, n = new Date(year, m + 1, 0).getDate();
    for (let d = 1; d <= n; d++) {
      const i = off + d - 1, x = ox + (i % 7) * step, y = oy + 16 + Math.floor(i / 7) * step, k = `${year}-${pad(m + 1)}-${pad(d)}`;
      const day = db.days[k], has = day && day.items.length && k <= t, v = has ? dayVol(day) : 0;
      s += `<rect ${has ? `data-hday="${k}"` : ''} x="${x}" y="${y}" width="${cs}" height="${cs}" rx="${Math.min(2, cs / 4)}" style="fill:var(--heat${has ? lvl(v) : 0})"/>`;
      if (has) hits.push({ x: x + cs / 2, y, k, day, v });
    }
  }
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Training days in ${year}">${s}</svg><div class="tip"></div>`;
  const svg = $('svg', el), tip = $('.tip', el);
  svg.addEventListener('pointermove', e => {
    const r = e.target.closest('rect[data-hday]'); if (!r) return tip.classList.remove('on');
    const h = hits.find(h => h.k === r.dataset.hday), sc = svg.getBoundingClientRect().width / W;
    tip.innerHTML = `<b>${esc(shortDate(h.k))}</b><br>${esc(h.day.title || 'Training')} · ${h.day.items.length} ex · ${esc(fmtTonnes(h.v))}`;
    tip.classList.add('on'); tip.style.left = Math.min(Math.max(h.x * sc, tip.offsetWidth / 2), svg.clientWidth - tip.offsetWidth / 2) + 'px'; tip.style.top = h.y * sc + 'px';
  });
  svg.addEventListener('pointerleave', () => tip.classList.remove('on'));
}

/* ---------------- sharing ---------------- */
function toBlob(c) { return new Promise(r => c.toBlob(r, 'image/png')); }
function buildRecap(keys, gains) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const x = c.getContext('2d'), F = (w, s) => `${w} ${s}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  x.fillStyle = '#121419'; x.fillRect(0, 0, 1080, 1350);
  const g = x.createRadialGradient(900, 120, 10, 900, 120, 700); g.addColorStop(0, 'rgba(255,165,58,.22)'); g.addColorStop(1, 'rgba(255,165,58,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = '#ffa53a'; x.font = F(800, 34); x.fillText('IRON LOG', 80, 120);
  const name = (db.profile.name || '').trim().split(' ')[0];
  x.fillStyle = '#f1f0ec'; x.font = F(800, 78); x.fillText(name ? `${name}'s gym progress` : 'My gym progress', 80, 215, 920);
  const s0 = parseKey(keys[0]);
  x.fillStyle = '#9aa1ad'; x.font = F(500, 38);
  x.fillText(`${keys.length} trainings since ${MONTH[s0.getMonth()]} ${s0.getFullYear()} · ${fmtTonnes(keys.reduce((a, k) => a + dayVol(db.days[k]), 0))} lifted`, 80, 280, 920);
  const top = gains.slice(0, 6), gm = Math.max(1, ...top.map(t => Math.max(t.first.max, t.last.max)));
  let y = 390;
  if (!top.length) { x.fillStyle = '#f1f0ec'; x.font = F(600, 44); x.fillText('Just getting started 💪', 80, y + 60); }
  top.forEach(t => {
    const p = Math.round((t.last.max - t.first.max) / t.first.max * 100);
    x.fillStyle = '#f1f0ec'; x.font = F(650, 40); let n = t.n; while (x.measureText(n).width > 470 && n.length > 4) n = n.slice(0, -2); if (n !== t.n) n += '…'; x.fillText(n, 80, y);
    x.textAlign = 'right'; x.fillStyle = '#ffa53a'; x.font = F(800, 40); x.fillText(`${p >= 0 ? '+' : ''}${p}%`, 1000, y);
    x.fillStyle = '#9aa1ad'; x.font = F(500, 32); x.fillText(`${fmtN(t.first.max)} → ${fmtN(t.last.max)} kg`, 840, y); x.textAlign = 'left';
    const L = 80, R = 1000, ya = y + 36, a = L + (R - L) * t.first.max / gm, b = L + (R - L) * t.last.max / gm;
    x.fillStyle = '#2e333e'; x.fillRect(L, ya - 2, R - L, 4);
    x.fillStyle = 'rgba(255,165,58,.55)'; x.fillRect(Math.min(a, b), ya - 4, Math.abs(b - a), 8);
    x.beginPath(); x.arc(a, ya, 11, 0, 7); x.fillStyle = '#1b1e25'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#9aa1ad'; x.stroke();
    x.beginPath(); x.arc(b, ya, 13, 0, 7); x.fillStyle = '#ffa53a'; x.fill();
    y += 128;
  });
  x.font = F(500, 30); x.fillStyle = '#9aa1ad';
  x.beginPath(); x.arc(92, 1190, 10, 0, 7); x.lineWidth = 4; x.strokeStyle = '#9aa1ad'; x.stroke(); x.fillText('first session', 114, 1200);
  x.beginPath(); x.arc(332, 1190, 12, 0, 7); x.fillStyle = '#ffa53a'; x.fill(); x.fillStyle = '#9aa1ad'; x.fillText('latest session · heaviest set', 356, 1200);
  x.fillStyle = '#9aa1ad'; x.font = F(600, 32); x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 80, 1280, 920);
  return toBlob(c);
}
// msg never contains the link: it is added once, in the way each share target handles best
async function shareFiles(blob, fname, msg, title) {
  const file = blob && new File([blob], fname, { type: blob.type || 'image/png' });
  try {
    // with a picture, the link goes inside the text (WhatsApp and others drop the url field next to files)
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) return await navigator.share({ files: [file], text: `${msg}\n${GAME_URL}` });
    if (navigator.share) return await navigator.share({ title, text: msg, url: GAME_URL });
  } catch (e) { if (e && e.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; a.click(); }
  try { await navigator.clipboard.writeText(`${msg} ${GAME_URL}`); toast('Link copied'); } catch { toast(GAME_URL); }
}
async function shareRecap() {
  const blob = recap ? await recap : null;
  shareFiles(blob, 'iron-log-progress.png', `💪 ${doneKeys().length} trainings logged in Iron Log. Track yours:`, 'Iron Log');
}
// colourful promo card for "Share app", drawn ahead of time so the share sheet opens instantly
let promo = null;
function buildPromo() {
  return new Promise(res => {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const x = c.getContext('2d'), F = (w, z) => `${w} ${z}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
    const draw = icon => {
      // sunset sky
      const g = x.createLinearGradient(0, 0, 0, 1350);
      g.addColorStop(0, '#2b0b4a'); g.addColorStop(.42, '#ff3d8b'); g.addColorStop(.7, '#ff8f3d'); g.addColorStop(1, '#ffc66b');
      x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
      // big sun with retro stripes
      x.save(); x.beginPath(); x.arc(540, 430, 330, 0, 7); x.clip();
      const sg = x.createLinearGradient(0, 100, 0, 760); sg.addColorStop(0, '#ffe08a'); sg.addColorStop(1, '#ff5f8f');
      x.fillStyle = sg; x.fillRect(200, 90, 680, 680);
      x.fillStyle = 'rgba(255,61,139,.55)'; for (let i = 0; i < 7; i++) x.fillRect(200, 520 + i * 36, 680, 6 + i * 3);
      x.restore();
      // icon
      if (icon) { x.save(); x.shadowColor = 'rgba(40,0,60,.45)'; x.shadowBlur = 40; x.shadowOffsetY = 16;
        const s = 260, ix = 540 - s / 2, iy = 300 - s / 2, r = 60;
        x.beginPath(); x.moveTo(ix + r, iy); x.arcTo(ix + s, iy, ix + s, iy + s, r); x.arcTo(ix + s, iy + s, ix, iy + s, r); x.arcTo(ix, iy + s, ix, iy, r); x.arcTo(ix, iy, ix + s, iy, r); x.closePath();
        x.clip(); x.drawImage(icon, ix, iy, s, s); x.restore(); }
      x.textAlign = 'center';
      x.fillStyle = '#ffffff'; x.font = F(900, 150); x.shadowColor = 'rgba(60,0,60,.35)'; x.shadowBlur = 24; x.fillText('IRON LOG', 540, 600); x.shadowBlur = 0;
      x.font = F(700, 50); x.fillText('The gym log that gets out of your way', 540, 675, 980);
      // feature card
      const cx = 90, cy = 740, cw = 900, ch = 400;
      x.fillStyle = 'rgba(30,6,48,.62)'; x.beginPath(); x.roundRect ? x.roundRect(cx, cy, cw, ch, 44) : x.rect(cx, cy, cw, ch); x.fill();
      x.textAlign = 'left'; x.font = F(700, 46); x.fillStyle = '#fff2f8';
      [['📅', 'One tap logs your usual training'], ['📈', 'Watch every weight go up'], ['🏋️', '870+ exercises with photos'], ['📴', 'Free · offline · no account']]
        .forEach(([e, t], i) => { const y = cy + 92 + i * 88; x.font = F(400, 54); x.fillText(e, cx + 50, y); x.font = F(700, 46); x.fillText(t, cx + 140, y, cw - 180); });
      // call to action
      x.textAlign = 'center'; x.fillStyle = '#2b0b4a'; x.font = F(800, 44); x.fillText('Try it free ↓', 540, 1215);
      x.font = F(700, 38); x.fillText(GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), 540, 1275, 980);
      c.toBlob(res, 'image/png');
    };
    const img = new Image(); img.onload = () => draw(img); img.onerror = () => draw(null); img.src = 'icon-512.png';
  });
}
/* ---------- share a finished training as a picture ---------- */
function dayPic(k) {
  const day = getDay(k); if (!day) return null;
  const sig = JSON.stringify([day, db.profile.name]), c = dayPics.get(k);
  if (c && c.sig === sig) return c.p;
  const p = buildDayPic(k); dayPics.set(k, { sig, p }); return p;
}
function loadImg(src) {
  return new Promise(r => { if (!src) return r(null); const i = new Image(); const t = setTimeout(() => r(null), 2500);
    i.onload = () => { clearTimeout(t); r(i); }; i.onerror = () => { clearTimeout(t); r(null); }; i.src = src; });
}
async function buildDayPic(k) {
  const day = getDay(k), all = day.items.filter(it => it.sets.length);
  const items = all.some(it => it.done) ? all.filter(it => it.done) : all;
  const shown = items.slice(0, 8), more = items.length - shown.length;
  const imgs = await Promise.all(shown.map(it => loadImg(imgUrl(it.ex, 0))));
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const x = c.getContext('2d'), F = (w, z) => `${w} ${z}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  const rr = (X, Y, W, H, R) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, W, H, R) : x.rect(X, Y, W, H); };
  // background
  const g = x.createLinearGradient(0, 0, 1080, 1350);
  g.addColorStop(0, '#2b0b4a'); g.addColorStop(.45, '#c2257a'); g.addColorStop(.8, '#ff6a3d'); g.addColorStop(1, '#ffb15c');
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  const glow = x.createRadialGradient(880, 150, 10, 880, 150, 520); glow.addColorStop(0, 'rgba(255,224,138,.55)'); glow.addColorStop(1, 'rgba(255,224,138,0)');
  x.fillStyle = glow; x.fillRect(0, 0, 1080, 1350);
  // heading
  const name = (db.profile.name || '').trim().split(' ')[0], isToday = k === todayKey();
  x.fillStyle = '#ffe08a'; x.font = F(900, 34); x.fillText('IRON LOG', 70, 100);
  x.fillStyle = '#fff'; x.font = F(900, 92); x.shadowColor = 'rgba(40,0,60,.4)'; x.shadowBlur = 20;
  x.fillText(isToday ? 'Training done! 💪' : 'Training done 💪', 70, 205, 940); x.shadowBlur = 0;
  x.fillStyle = '#ffe3f0'; x.font = F(600, 38);
  x.fillText([name, day.title && day.title !== 'Training' ? day.title : '', longDate(k) + (parseKey(k).getFullYear() === new Date().getFullYear() ? ' ' + parseKey(k).getFullYear() : '')].filter(Boolean).join(' · '), 70, 262, 940);
  // stat tiles
  const sets = items.reduce((a, it) => a + it.sets.length, 0), reps = items.reduce((a, it) => a + it.sets.reduce((b, s) => b + num(s.r), 0), 0);
  const vol = items.reduce((a, it) => a + setVol(it.sets), 0);
  const stats = [[items.length, 'exercises'], [sets, 'sets'], [fmtThousands(reps), 'reps'], [vol ? fmtTonnes(vol) : '—', 'lifted']];
  stats.forEach(([v, l], i) => { const X = 70 + i * 240, Y = 300;
    x.fillStyle = 'rgba(255,255,255,.16)'; rr(X, Y, 220, 140, 30); x.fill();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = F(900, 54); x.fillText(String(v), X + 110, Y + 72, 196);
    x.fillStyle = '#ffe3f0'; x.font = F(600, 28); x.fillText(l, X + 110, Y + 114); x.textAlign = 'left'; });
  // exercise list
  const top = 475, bottom = 1165, rows = shown.length + (more ? 1 : 0), rowH = Math.min(100, (bottom - top - 30) / Math.max(1, rows));
  x.fillStyle = 'rgba(30,6,48,.6)'; rr(50, top, 980, bottom - top, 40); x.fill();
  let ups = 0;
  shown.forEach((it, i) => {
    const Y = top + 15 + i * rowH, ts = rowH - 16, mid = Y + rowH / 2;
    x.save(); rr(80, Y + 8, ts, ts, 16); x.clip(); x.fillStyle = '#fff'; x.fillRect(80, Y + 8, ts, ts);
    if (imgs[i]) { const im = imgs[i], sc = Math.max(ts / im.width, ts / im.height); x.drawImage(im, 80 + (ts - im.width * sc) / 2, Y + 8 + (ts - im.height * sc) / 2, im.width * sc, im.height * sc); }
    else { x.fillStyle = '#ff8f3d'; x.font = F(400, ts * .55); x.textAlign = 'center'; x.fillText('🏋️', 80 + ts / 2, Y + 8 + ts * .72); x.textAlign = 'left'; }
    x.restore();
    const prev = lastSets(it.ex, k), up = prev ? maxKg(it.sets) - maxKg(prev.sets) : 0;
    const tx = 80 + ts + 26, badgeW = up > 0 ? 170 : 0;
    x.fillStyle = '#fff'; x.font = F(700, Math.min(38, rowH * .38)); x.fillText(ex(it.ex).n, tx, mid - rowH * .06, 1000 - tx - badgeW - 30);
    x.fillStyle = '#ffc9e2'; x.font = F(500, Math.min(30, rowH * .3)); x.fillText(summary(it.sets).replace(' · ', '  ·  '), tx, mid + rowH * .3, 1000 - tx - badgeW - 30);
    if (up > 0) { ups++;
      x.fillStyle = '#2ee6c0'; rr(1000 - badgeW, mid - 26, badgeW, 52, 26); x.fill();
      x.fillStyle = '#10302a'; x.font = F(800, 30); x.textAlign = 'center'; x.fillText(`▲ +${fmtN(up)} kg`, 1000 - badgeW / 2, mid + 11, badgeW - 16); x.textAlign = 'left'; }
  });
  if (more) { x.fillStyle = '#ffc9e2'; x.font = F(600, 32); x.fillText(`+ ${more} more exercise${more > 1 ? 's' : ''}`, 80, top + 15 + shown.length * rowH + rowH * .6); }
  // footer
  const keys = doneKeys(), n = keys.filter(d => d <= k).length, mon = k.slice(0, 7), inMonth = keys.filter(d => d.slice(0, 7) === mon && d <= k).length;
  x.textAlign = 'center'; x.fillStyle = '#2b0b4a'; x.font = F(800, 40);
  x.fillText(`Training #${n}${inMonth > 1 ? ` · ${inMonth} this month` : ''}${ups ? ` · ${ups} weight${ups > 1 ? 's' : ''} up 🔥` : ''}`, 540, 1232, 980);
  x.font = F(700, 32); x.fillText(GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), 540, 1290, 980);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function shareDay(k) {
  const day = getDay(k); if (!day) return;
  const blob = await dayPic(k), items = day.items.filter(it => it.done).length || day.items.length;
  shareFiles(blob, `iron-log-${k}.png`, `💪 ${k === todayKey() ? 'Training done today' : 'Training done on ' + longDate(k)}: ${items} exercise${items > 1 ? 's' : ''}${dayVol(day) ? ', ' + fmtTonnes(dayVol(day)) + ' lifted' : ''}. Logged with Iron Log:`, 'Iron Log');
}
const shareApp = async () => { const blob = await (promo ||= buildPromo()); shareFiles(blob, 'iron-log.png', '💪 I log my gym sessions with Iron Log: one tap per training, charts of every weight going up, 870+ exercises with photos. Free and works offline. Try it:', 'Iron Log'); };

/* ---------------- me tab ---------------- */
function bmiInfo() {
  const h = num(db.profile.height) / 100, w = num(db.profile.weight);
  if (!(h > 1 && w > 20)) return null;
  const b = w / (h * h);
  const cat = b < 18.5 ? 'Underweight' : b < 25 ? 'Normal weight' : b < 30 ? 'Overweight' : 'Obesity';
  return { b, cat, lo: 18.5 * h * h, hi: 24.9 * h * h };
}
function renderMe() {
  promo ||= buildPromo();
  const el = $('#tab-me'), p = db.profile, bmi = bmiInfo(), photo = store.get('photo', '');
  const pos = bmi ? Math.min(100, Math.max(0, (bmi.b - 15) / 25 * 100)) : 0;
  const bw = [...db.bw].sort((a, b) => a.d < b.d ? -1 : 1);
  el.innerHTML = `<header class="top"><h1>Me</h1><button class="btn small" data-act="shareapp">${I.share}Share app</button><button class="iconbtn" data-act="settings" aria-label="Settings">${I.gear}</button></header>
    <div class="me-top">
      <button data-act="photo" aria-label="Change profile photo"><span class="avatar" ${photo ? `style="background-image:url('${photo}')"` : ''}>${photo ? '' : I.user}</span></button>
      <input class="input" data-p="name" value="${esc(p.name)}" placeholder="Your name" style="text-align:center;max-width:260px;font-size:20px;font-weight:700;background:transparent;border-color:transparent">
    </div>
    <div class="card">
      <div class="two">
        <label class="field"><span>Height (cm)</span><input class="input num" data-p="height" inputmode="decimal" value="${esc(p.height)}" placeholder="180"></label>
        <label class="field"><span>Weight (kg)</span><input class="input num" data-p="weight" inputmode="decimal" value="${esc(p.weight)}" placeholder="80"></label>
      </div>
      <div id="bmi">${bmiBlock(bmi, pos)}</div>
    </div>
    ${bw.length > 1 ? `<div class="card"><h2>Body weight</h2><p class="sub">Each time you change your weight above, today's value is saved here.</p><div class="chart" id="bwchart"></div></div>` : ''}

    <div class="label">Your data</div>
    <div class="card" style="padding:4px 16px">
      <button class="list-btn" data-act="gh">${I.cloud}<span>Sync with GitHub<small id="ghmsg"${gh && gh.err ? ' style="color:var(--danger)"' : ''}>${esc(ghStatusText())}</small></span></button>
      <button class="list-btn" data-act="export">${I.down}<span>Export backup<small>Everything, as one file you can import again</small></span></button>
      <button class="list-btn" data-act="csv">${I.table}<span>Export as spreadsheet (CSV)<small>One row per set: date, exercise, reps, kg</small></span></button>
      <button class="list-btn" data-act="import">${I.up}<span>Import backup or spreadsheet<small>Iron Log backup, a CSV, or an export from Strong, Hevy, FitNotes or Fitbod</small></span></button>
      <button class="list-btn" data-act="howto">${I.info}<span>Coming from another app?<small>How to export your history from it</small></span></button>
      <button class="list-btn" data-act="template">${I.table}<span>Get an empty CSV template<small>One row per gym visit: the date, then the kg for each exercise (3 × 12 unless you write e.g. 4x10@40)</small></span></button>
      <button class="list-btn" data-act="offline">${I.cloud}<span>Save all exercise pictures offline<small id="offmsg">${store.get('allimgs', false) ? 'Done: all pictures are on this phone' : 'About 16 MB. Pictures you use are saved automatically'}</small><div class="bar-wrap" id="offbar" hidden><div></div></div></span></button>
      <div class="list-btn" style="cursor:default">${I.info}<span>Storage on this phone<small id="storemsg">Checking…</small></span></div>
      <button class="list-btn" data-act="snap">${I.swap}<span>Restore the automatic copy<small id="snapmsg">Iron Log keeps a copy of your log on this phone</small></span></button>
      <button class="list-btn" data-act="wipe" style="color:var(--danger)">${I.trash}<span>Delete all data</span></button>
    </div>
    <p class="sub" style="margin:18px 4px 0;font-size:13px">Your log stays on this phone only. Export a backup now and then. Exercise pictures and instructions: <a href="https://github.com/yuhonas/free-exercise-db" style="color:var(--acc)">free-exercise-db</a> (public domain).</p>`;
  storageStatus().then(t => { const m = $('#storemsg', el); if (m) m.textContent = t; });
  snapGet().then(sn => { const m = $('#snapmsg', el); if (m && sn) { const d = new Date(sn.at); m.textContent = `${sn.n} trainings · saved ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`; } });
  if (bw.length > 1) lineChart($('#bwchart', el), bw.map(x => ({ t: +parseKey(x.d), y: x.kg, d: x.d })), { h: 150 });
  $$('input[data-p]', el).forEach(i => {
    i.oninput = () => {
      p[i.dataset.p] = i.value.trim(); save();
      const b = bmiInfo(); $('#bmi', el).innerHTML = bmiBlock(b, b ? Math.min(100, Math.max(0, (b.b - 15) / 25 * 100)) : 0);
    };
    if (i.dataset.p === 'weight') i.onchange = () => { const w = num(i.value); if (w > 20) { const t = todayKey(); db.bw = db.bw.filter(x => x.d !== t).concat({ d: t, kg: w }); save(); renderMe(); } };
  });
  el.onclick = async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'photo') return changePhoto();
    if (a === 'shareapp') return shareApp();
    if (a === 'settings') return openSettings();
    if (a === 'export') return exportBackup();
    if (a === 'gh') return openGitHub();
    if (a === 'snap') { const snap = await snapGet(); if (!snap) return toast('No automatic copy yet');
      const d = new Date(snap.at);
      if (await confirmSheet('Restore the automatic copy?', `${snap.n} trainings, saved on ${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}. It replaces what is on this phone now.`, 'Restore', true)) restoreSnap(snap); return; }
    if (a === 'csv') return exportCsv();
    if (a === 'template') return saveFile('iron-log-template.csv', '\ufeffdate;workout;Leg press (Leg_Press);Chest press (Machine_Bench_Press);Seated row (Seated_Cable_Rows);Lat pulldown (Wide-Grip_Lat_Pulldown);Leg extension (Leg_Extensions);Leg curl (Lying_Leg_Curls);note\r\nEXAMPLE row, ignored: 14.03.2023;Saturday;80;4x10@40;50/55/60;x;;;kg only = 3 x 12\r\n;;;;;;;;\r\n', 'text/csv');
    if (a === 'import') return importFile();
    if (a === 'howto') return exportHelp();
    if (a === 'offline') return saveAllPictures();
    if (a === 'wipe') {
      if (await confirmSheet('Delete everything?', 'All trainings, routines, your profile and photo. Export a backup first if you might want them back.', 'Delete all data', true)) { db = blank(); snapDel(); ghForce = true; store.del('photo'); store.del('starters'); STARTERS.forEach(st => addStarter(st.id)); store.set('starters', true); save(true); toast('All data deleted'); renderTab(); }
    }
  };
}
function openSettings() {
  pushPage(el => {
    const cur = store.get('skin', 'system');
    el.innerHTML = pbar('Settings') + `<div class="inner">
      <div class="label">Skin</div>
      <div class="card" style="padding:4px 16px">${SKINS.map(sk => `<button class="skin-opt" data-skin="${sk.id}" aria-pressed="${sk.id === cur}">
        <span class="sw">${sk.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>
        <span><b>${esc(sk.name)}</b><br><small class="sub">${esc(sk.sub)}</small></span>${sk.id === cur ? '<span class="ck">✓</span>' : ''}</button>`).join('')}</div>
      <p class="sub" style="margin:16px 4px 0;font-size:13px">Iron Log · exercise pictures and instructions from free-exercise-db (public domain).</p></div>`;
    el.onclick = e => {
      const b = e.target.closest('[data-skin],[data-act]'); if (!b) return;
      if (b.dataset.act === 'back') return navBack();
      store.set('skin', b.dataset.skin); applySkin(); refreshTop();
    };
  });
}
function bmiBlock(bmi, pos) {
  if (!bmi) return '<p class="sub">Enter your height and weight to see your BMI.</p>';
  const segs = [[15, 18.5, '#5b8def'], [18.5, 25, '#4cc38a'], [25, 30, '#f2b84b'], [30, 40, '#ef6b5b']];
  return `<div class="label" style="margin-top:6px">Body mass index</div>
    <div class="bmi"><b>${bmi.b.toFixed(1)}</b><span style="font-weight:650">${bmi.cat}</span></div>
    <div class="bmi-scale">${segs.map(([a, b, c]) => `<div style="flex:${b - a};background:${c}"></div>`).join('')}</div>
    <div class="bmi-marker"><i style="left:${pos}%"></i></div>
    <div class="bmi-labels">${segs.map(([a, b], i) => `<span style="flex:${b - a}">${['Under', 'Normal', 'Over', 'Obese'][i]}</span>`).join('')}</div>
    <p class="sub" style="margin-top:12px;font-size:13px">Healthy range for your height: ${bmi.lo.toFixed(0)}–${bmi.hi.toFixed(0)} kg. BMI can't tell muscle from fat, so it reads high for people who lift.</p>`;
}
function pickFile(accept) {
  return new Promise(res => { const f = $('#file'); f.value = ''; f.accept = accept; f.onchange = () => res(f.files[0] || null); f.click(); });
}
async function changePhoto() {
  const has = store.get('photo', '');
  let v = 'pick';
  if (has) v = await choose('Profile photo', '', [{ v: 'pick', label: 'Choose a new photo', icon: I.image }, { v: 'del', label: 'Remove photo', icon: I.trash, danger: true }]);
  if (v === 'del') { store.del('photo'); save(true); return renderTab(); }
  if (v !== 'pick') return;
  const file = await pickFile('image/*'); if (!file) return;
  try {
    const img = await createImageBitmap(file);
    const s = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 320;
    c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 320, 320);
    if (store.set('photo', c.toDataURL('image/jpeg', .85))) save(true); else toast('Could not save the photo');   // save: also syncs the photo
    renderTab();
  } catch { toast('That picture could not be read'); }
}

/* export / import */
async function saveFile(name, text, type) {
  const blob = new Blob([text], { type });
  const file = new File([blob], name, { type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    const v = await choose('Export', name, [{ v: 'dl', label: 'Save to this phone', icon: I.down }, { v: 'share', label: 'Send to… (Drive, email, WhatsApp)', icon: I.share }]);
    if (!v) return;
    if (v === 'share') { try { await navigator.share({ files: [file], title: name }); } catch {} return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Saved ' + name);
}
const stamp = () => todayKey();
function exportBackup() {
  saveFile(`iron-log-backup-${stamp()}.json`, JSON.stringify({ app: 'iron-log', version: 1, exported: new Date().toISOString(), db, photo: store.get('photo', '') }), 'application/json');
}
const csvCell = v => { const s = String(v ?? ''); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
function exportCsv() {
  const rows = [['date', 'workout', 'exercise', 'exercise_id', 'set', 'reps', 'kg', 'note']];
  for (const k of Object.keys(db.days).sort()) { const d = db.days[k]; d.items.forEach(it => it.sets.forEach((s, i) => rows.push([k, d.title, ex(it.ex).n, it.ex.startsWith('c_') ? '' : it.ex, i + 1, s.r, s.kg, i === 0 ? it.note || '' : '']))); }
  saveFile(`iron-log-${stamp()}.csv`, rows.map(r => r.map(csvCell).join(',')).join('\n') + '\n', 'text/csv');
}
function parseCsv(text) {
  text = text.replace(/^﻿/, '');
  const firstLine = text.split(/\r?\n/)[0], sep = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ';' : (firstLine.includes('\t') ? '\t' : ',');
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim()));
}
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
  gen: 1, mag: 5, giu: 6, lug: 7, ago: 8, set: 9, ott: 10, dic: 12, mai: 5, okt: 10, dez: 12, mär: 3, mae: 3, ene: 1, abr: 4 };
function toKey(s) {
  s = String(s || '').trim().replace(/^[A-Za-zäéû]{2,}\.?,?\s+(?=\d{1,2}\.?\s+[A-Za-zäé]|[A-Za-zäé]{3,}\.?\s+\d)/, ''); let m;
  const ok = (y, mo, d) => (y = +y, mo = +mo, d = +d, mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && y > 1990 && y < 2100) ? `${y}-${pad(mo)}-${pad(d)}` : null;
  if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) return ok(m[1], m[2], m[3]);
  if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})\b/))) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return ok(y, m[2], m[1]) || ok(y, m[1], m[2]); } // day first; US order if that is the only valid reading
  if ((m = s.match(/^(\d{1,2})\.?\s+([A-Za-zäé]{3,})\.?,?\s+(\d{4})/))) { const mo = MONTHS[m[2].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[1]) : null; }
  if ((m = s.match(/^([A-Za-zäé]{3,})\.?\s+(\d{1,2}),?\s+(\d{4})/))) { const mo = MONTHS[m[1].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[2]) : null; }
  return null;
}
function exportHelp() {
  const apps = [
    ['Strong', 'Profile → ⚙ Settings → Export Workouts → CSV. Set Strong to English first.'],
    ['Hevy', 'Profile → Settings → Export & Import Data → Export Data → Export Workouts.'],
    ['FitNotes', 'Use its CSV export (Settings / backup section), then share the file to your phone.'],
    ['Fitbod', 'Settings → export your workout history (WorkoutExport.csv).'],
    ['No export? (e.g. Virtuagym)', 'Get the empty CSV template below the import button, fill in one row per gym visit on a computer, then import it.'],
  ];
  openSheet(`<h3>Coming from another app?</h3><p>Export your history there, save the file to this phone, then tap <b>Import backup or spreadsheet</b>. Iron Log recognises the file by its columns. Warm-up sets are left out, pounds become kg, and exercise names you don't have yet are added with a matching picture.</p>
    <div class="opts">${apps.map(([n, t]) => `<div style="padding:8px 2px;border-top:1px solid var(--line)"><b>${esc(n)}</b><div class="sub" style="margin-top:2px">${esc(t)}</div></div>`).join('')}</div>
    <button class="btn pri block" data-x style="margin-top:14px">Got it</button>`, (el, done) => { $('[data-x]', el).onclick = () => done(); });
}
async function importFile() {
  const file = await pickFile(''); if (!file) return; // no filter: some Android pickers grey out .json files
  const text = await file.text();
  if (/^\s*\{/.test(text)) return importBackup(text);
  importCsv(text);
}
async function importBackup(text) {
  let data; try { data = JSON.parse(text); } catch { return toast('That file is not a valid backup'); }
  const d = data && data.app === 'iron-log' && data.db;
  if (!d || typeof d.days !== 'object') return toast('That is not an Iron Log backup');
  const n = Object.keys(d.days).length;
  const v = await choose('Import backup', `${n} trainings, ${(d.routines || []).length} routines, from ${esc(String(data.exported || '').slice(0, 10))}.`, [
    { v: 'merge', label: 'Merge with what is here', sub: 'Same-day trainings are taken from the backup', icon: I.copy },
    { v: 'replace', label: 'Replace everything', sub: 'This phone ends up exactly like the backup', icon: I.swap, danger: true },
  ]);
  if (!v) return;
  if (v === 'replace') { db = Object.assign(blank(), d); if (data.photo) store.set('photo', data.photo); }
  else {
    Object.assign(db.days, d.days); Object.assign(db.custom, d.custom || {});
    const ids = new Set(db.routines.map(r => r.id)); (d.routines || []).forEach(r => !ids.has(r.id) && db.routines.push(r));
    if (d.profile) for (const [k, v] of Object.entries(d.profile)) if (v && !db.profile[k]) db.profile[k] = v;
    const bwd = new Set(db.bw.map(x => x.d)); (d.bw || []).forEach(x => !bwd.has(x.d) && db.bw.push(x));
  }
  save(true); renderTab(); toast(`Imported ${n} trainings`); cacheImgs(usedIds());
}
/* Spreadsheet import. Recognises exports from other gym apps by their header row:
   Strong, Hevy, FitNotes, Fitbod, Iron Log's own CSV, or any CSV with date / exercise / reps / weight columns. */
const LB = 0.45359237;
function csvProfile(head) {
  const has = n => head.includes(n), at = (...ns) => { for (const n of ns) { const i = head.indexOf(n); if (i >= 0) return i; } return -1; };
  const pre = (...ns) => head.findIndex(h => ns.some(n => h.startsWith(n)));
  if (has('exercise title') && (has('start time') || has('title')))
    return { app: 'Hevy', date: at('start time'), title: at('title'), ex: at('exercise title'), set: at('set index'), type: at('set type'), reps: at('reps'),
      kg: at('weight kg', 'weight lbs', 'weight'), lb: has('weight lbs'), note: at('exercise notes') };
  if (has('exercise name') && has('set order'))
    return { app: 'Strong', date: at('date'), title: at('workout name'), ex: at('exercise name'), set: at('set order'), reps: at('reps'),
      kg: at('weight', 'weight kg', 'weight lbs'), unitCol: at('weight unit'), lb: has('weight lbs') ? true : has('weight kg') ? false : null, note: at('notes') };
  if (has('iswarmup') || (has('exercise') && has('multiplier')))
    return { app: 'Fitbod', date: at('date'), ex: at('exercise'), reps: at('reps'), kg: pre('weight'), lb: head.some(h => h.startsWith('weight') && h.includes('lb')), warm: at('iswarmup'), note: at('note') };
  if (has('exercise') && has('category') && head.some(h => h.startsWith('weight')))
    return { app: 'FitNotes', date: at('date'), ex: at('exercise'), reps: at('reps'), kg: pre('weight'), lb: head.some(h => h.startsWith('weight') && h.includes('lb')), note: at('comment') };
  const col = (...names) => head.findIndex(h => names.some(n => h === n || h.startsWith(n)));
  const kg = col('kg', 'weight', 'peso', 'gewicht', 'load');
  return { app: has('exercise id') && has('kg') ? 'Iron Log' : '', date: col('date', 'day', 'datum', 'data', 'start time'), title: col('workout', 'training', 'title'),
    ex: col('exercise', 'esercizio', 'ubung', 'movement'), id: col('exercise id'), set: col('set', 'serie'), reps: col('rep', 'ripetizion', 'wdh'),
    kg, lb: kg >= 0 && /\blb/.test(head[kg]), note: col('note', 'comment') };
}
async function importCsv(text) {
  const rows = parseCsv(text); if (rows.length < 2) return toast('The spreadsheet looks empty');
  const head = rows[0].map(h => norm(h));
  const P = csvProfile(head);
  if (!P.app && P.date >= 0 && P.ex < 0 && P.id < 0) return importWide(rows, P.date, P.title, P.note);
  if (P.date < 0 || (P.ex < 0 && !(P.id >= 0))) return toast('Needs at least a date and an exercise column');
  // Strong's newer export has no unit column: ask once
  let lb = P.lb;
  if (lb == null && !(P.unitCol >= 0)) {
    const u = await choose(`${P.app} export: which unit?`, 'The file does not say whether the weights are in kilograms or pounds. Pick the unit the app was set to.', [
      { v: 'kg', label: 'Kilograms (kg)', icon: I.next }, { v: 'lb', label: 'Pounds (lb)', sub: 'Converted to kg on import', icon: I.next }]);
    if (!u) return; lb = u === 'lb';
  }
  const nameMap = exNameMap(), days = {}, newCustom = {};
  let bad = 0, warm = 0, cardio = 0, converted = false;
  const last = {}; // per day: previous exercise and set number
  for (const r of rows.slice(1)) {
    if (!r.some(c => c.trim())) continue;
    const k = toKey(r[P.date] || ''); if (!k) { bad++; continue; }
    // warm-up sets and non-set rows (Strong "Rest Timer"/"Note" rows) are left out
    const setRaw = P.set >= 0 ? String(r[P.set] || '').trim() : '';
    if (P.type >= 0 && /warm/i.test(r[P.type] || '')) { warm++; continue; }
    if (P.warm >= 0 && /^(true|1|yes)$/i.test(String(r[P.warm] || '').trim())) { warm++; continue; }
    if (P.app === 'Strong' && setRaw && !/^\d+$/.test(setRaw)) {
      if (/^w/i.test(setRaw)) { warm++; continue; }   // warm-up
      if (!/^[dfx]/i.test(setRaw)) continue;          // rest-timer / note rows; drop (D) and failure (F) sets are kept
    }
    const reps = P.reps >= 0 ? num(r[P.reps]) : 0;
    let kg = P.kg >= 0 ? num(r[P.kg]) : 0;
    const rowLb = P.unitCol >= 0 ? /lb/i.test(r[P.unitCol] || '') : lb;
    if (rowLb && kg) { kg = Math.round(kg * LB * 10) / 10; converted = true; }
    if (!reps && !kg) { cardio++; continue; }
    let id = P.id >= 0 && (r[P.id] || '').trim();
    if (!id || !(EX[id] || db.custom[id])) {
      const nm = (P.ex >= 0 ? r[P.ex] || '' : '').trim(); if (!nm) { bad++; continue; }
      id = nameMap[norm(nm)];
      if (!id) { id = uid('c_'); nameMap[norm(nm)] = id; newCustom[id] = { n: nm, base: guessBase(nm), p: [], e: '' }; }
    }
    const day = days[k] ||= { title: '', items: [] };
    const title = P.title >= 0 ? (r[P.title] || '').trim() : '';
    if (title && !day.title.split(' + ').includes(title)) day.title = day.title ? day.title + ' + ' + title : title;
    const setNo = /^\d+$/.test(setRaw) ? +setRaw : NaN, prev = last[k];
    let it = day.items[day.items.length - 1];
    if (!it || it.ex !== id || (prev && isFinite(setNo) && isFinite(prev.set) && setNo <= prev.set)) { it = { ex: id, sets: [], note: '', done: true }; day.items.push(it); }
    last[k] = { set: setNo };
    it.sets.push({ r: reps, kg });
    const note = P.note >= 0 ? (r[P.note] || '').trim() : '';
    if (note && !it.note.includes(note)) it.note = (it.note ? it.note + ' ' : '') + note;
  }
  const extra = [P.app ? `Read as a ${P.app} export.` : '', converted ? 'Weights converted from pounds to kg.' : '',
    warm ? `${warm} warm-up set${warm > 1 ? 's' : ''} left out.` : '', cardio ? `${cardio} cardio or timed set${cardio > 1 ? 's' : ''} without weight or reps left out.` : ''].filter(Boolean).join(' ');
  finishImport(days, newCustom, bad, 'row', null, extra);
}
const exNameMap = () => { const m = Object.create(null); Object.entries(db.alias).forEach(([id, n]) => m[norm(n)] = id); Object.entries(db.custom).forEach(([id, c]) => m[norm(c.n)] = id); EXLIST.forEach(e => { m[norm(e.n)] ??= e.i; }); return m; };
// one cell of the "one row per training" layout: 80 -> 3 x 12 at 80 kg; 4x10@80; 80/85/90 (one set each); x -> done, no weight
function parseCell(v) {
  v = String(v || '').trim().toLowerCase().replace(/\s*kg\b/g, '').trim();
  if (!v) return null;
  if (/^(x|ok|v|done|yes|si|ja|\u2713|\u2714)$/.test(v)) return [12, 12, 12].map(r => ({ r, kg: 0 }));
  let m = v.match(/^(\d+)\s*[x\u00d7*]\s*(\d+)\s*(?:[@x\u00d7*]\s*(\d+(?:[.,]\d+)?))?$/);
  if (m && +m[1] > 0 && +m[1] <= 20) return Array.from({ length: +m[1] }, () => ({ r: +m[2], kg: m[3] ? num(m[3]) : 0 }));
  if (/^\d+(?:[.,]\d+)?(?:\s*\/\s*\d+(?:[.,]\d+)?)+$/.test(v)) return v.split('/').map(k => ({ r: 12, kg: num(k) }));
  if (/^\d+(?:[.,]\d+)?$/.test(v)) return [1, 2, 3].map(() => ({ r: 12, kg: num(v) }));
  return undefined;
}
async function importWide(rows, cD, cW, cN) {
  const nameMap = exNameMap(), newCustom = {}, cols = [];
  rows[0].forEach((h, i) => {
    if (i === cD || i === cW || i === cN || !h.trim()) return;
    const m = h.trim().match(/^(.*?)\s*[([]\s*([A-Za-z0-9_-]+)\s*[)\]]\s*$/);
    const name = (m && EX[m[2]] ? m[1] : h).trim(), base = m && EX[m[2]] ? m[2] : null;
    let id = nameMap[norm(name)];
    if (!id && base && norm(name) === norm(EX[base].n)) id = base;
    if (!id) { id = uid('c_'); nameMap[norm(name)] = id; newCustom[id] = { n: name, base: base || guessBase(name), p: [], e: '' }; }
    cols.push({ i, id });
  });
  if (!cols.length) return toast('No exercise columns found');
  const days = {}; let bad = 0;
  for (const r of rows.slice(1)) {
    const k = toKey(r[cD] || ''); if (!k) { if (r.some(c => c.trim()) && !/^\s*(example|e\.g)/i.test(r[cD] || '')) bad++; continue; }
    const items = [];
    for (const c of cols) { const sets = parseCell(r[c.i]); if (sets === undefined) bad++; else if (sets) items.push({ ex: c.id, sets, note: '', done: true }); }
    if (!items.length) continue;
    days[k] = { title: cW >= 0 ? (r[cW] || '').trim() : '', items };
    if (cN >= 0 && (r[cN] || '').trim()) items[0].note = r[cN].trim();
  }
  finishImport(days, newCustom, bad, 'cell', cols.map(c => c.id));
}
async function finishImport(days, newCustom, bad, unit, routineIds, extra = '') {
  const ks = Object.keys(days).sort(); if (!ks.length) return toast('No trainings with a date and a weight found');
  const clash = ks.filter(k => db.days[k]).length, created = Object.keys(newCustom).length;
  const text = `${extra ? esc(extra) + ' ' : ''}${esc(shortDate(ks[0]))} → ${esc(shortDate(ks[ks.length - 1]))}.${created ? ` ${created} new exercise${created > 1 ? 's' : ''} added with your names${Object.values(newCustom).some(c => c.base) ? ', with pictures from the closest match (change them any time)' : ''}.` : ''}${clash ? ` ${clash} day${clash > 1 ? 's' : ''} already logged here will be replaced.` : ''}${bad ? ` ${bad} ${unit}${bad > 1 ? 's' : ''} could not be read and ${bad > 1 ? 'were' : 'was'} skipped.` : ''}`;
  const hasRoutine = routineIds && db.routines.some(r => r.items.length === routineIds.length && r.items.every((it, i) => it.ex === routineIds[i]));
  const v = await choose(`Import ${ks.length} training${ks.length > 1 ? 's' : ''}?`, text, [
    { v: 'go', label: 'Import', icon: I.up },
    ...(routineIds && !hasRoutine ? [{ v: 'routine', label: 'Import and save the columns as a routine', sub: 'Then log your usual training with one tap', icon: I.save }] : []),
    { v: false, label: 'Cancel', icon: I.x },
  ]);
  if (!v) return;
  Object.assign(db.custom, newCustom); HAY.clear(); Object.assign(db.days, days);
  if (v === 'routine') {
    const titles = {}; ks.forEach(k => { const t = days[k].title; if (t) titles[t] = (titles[t] || 0) + 1; });
    const name = Object.keys(titles).sort((a, b) => titles[b] - titles[a])[0] || 'My routine';
    db.routines.push({ id: uid('r_'), name, items: routineIds.map(id => { const l = lastSets(id, '9999-12-31'); return { ex: id, sets: clone(l ? l.sets : [{ r: 12, kg: 0 }, { r: 12, kg: 0 }, { r: 12, kg: 0 }]) }; }) });
  }
  save(true); renderTab();
  toast(`Imported ${ks.length} trainings${v === 'routine' ? ' + routine' : ''}`); cacheImgs(usedIds());
}
let savingAll = false;
async function saveAllPictures() {
  if (savingAll || !('caches' in window)) return;
  savingAll = true;
  const bar = $('#offbar'), msg = $('#offmsg'); if (bar) bar.hidden = false;
  const urls = EXLIST.flatMap(e => Array.from({ length: e.m }, (_, f) => `ex/${e.i}_${f}.webp`));
  let done = 0, failed = 0;
  try {
    const c = await caches.open(IMG_CACHE);
    const have = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/').pop()));
    const todo = urls.filter(u => !have.has(u.split('/').pop())); done = urls.length - todo.length;
    const upd = () => { const b = $('#offbar div'), m = $('#offmsg'); if (b) b.style.width = (done / urls.length * 100) + '%'; if (m) m.textContent = `Saving… ${done} of ${urls.length}`; };
    upd();
    let i = 0;
    await Promise.all(Array.from({ length: 6 }, async () => { while (i < todo.length) { const u = todo[i++]; try { await c.add(u); } catch { failed++; } done++; if (done % 10 === 0) upd(); } }));
    upd();
    if (!failed) store.set('allimgs', true);
    const m = $('#offmsg'); if (m) m.textContent = failed ? `${failed} pictures failed: try again on Wi-Fi` : 'Done: all pictures are on this phone';
    toast(failed ? 'Some pictures failed' : 'All pictures saved offline');
  } catch { toast('Could not save pictures'); }
  savingAll = false;
}

/* ---------------- start ---------------- */
$('nav.bar').onclick = e => { const b = e.target.closest('[data-go]'); if (!b) return; if (b.dataset.go === 'day') selDay = todayKey(); if (stack.length || sheet) { history.go(-(stack.length + (sheet ? 1 : 0))); setTimeout(() => go(b.dataset.go), 60); } else go(b.dataset.go); };

(async () => {
  try {
    const r = await fetch('exercises.json');
    EXLIST = await r.json();
    EXLIST.forEach(e => EX[e.i] = e);
  } catch { toast('Exercise list could not load'); }
  if (!store.get('starters', false)) { STARTERS.forEach(st => addStarter(st.id)); store.set('starters', true); save(true); }
  $('#boot').remove();
  go('day');
  try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) navigator.storage.persist(); } catch {}
  if (!Object.keys(db.days).length) {
    const snap = await snapGet();
    if (snap && snap.n && !Object.keys(db.days).length) {
      const d = new Date(snap.at);
      if (await confirmSheet('Restore your trainings?', `Iron Log found an automatic copy with ${snap.n} trainings, saved on ${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}.`, 'Restore')) restoreSnap(snap);
    }
  } else snapshotSoon();
  ghSync({ pull: true });
  setTimeout(() => cacheImgs(usedIds()), 1500);
})();
