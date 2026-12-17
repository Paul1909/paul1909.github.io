import * as THREE from 'three';   // names from the import map; drop if unused

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage (about 5 MB in total), so every key gets this app's prefix.
const APP = '{{APP_SLUG}}';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

// Connection banner: the app needs the internet, so say so plainly instead of failing silently.
const netBar = document.getElementById('net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();

// Fetch JSON with a timeout; keep the last good answer so the app can still show something without signal.
// Pass keep: false for big answers (localStorage is small and shared with every other app).
async function getJSON(url, { ttl = 10 * 60e3, timeout = 10e3, keep = true } = {}) {
  const key = 'cache:' + url, hit = store.get(key);
  if (hit && Date.now() - hit.t < ttl) return hit.d;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeout) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const d = await res.json();
    if (keep) store.set(key, { t: Date.now(), d });
    return d;
  } catch (e) {
    if (hit) return hit.d;
    throw e;
  }
}

window.appStarted = true;   // tells the boot watchdog in index.html that the code loaded
