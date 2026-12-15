// Caches the app itself, so it opens fast and can say "you're offline". The speed test is never touched:
// its traffic runs over WebSockets and an uncached request to M-Lab, which this file doesn't intercept.
// Change VERSION whenever any file changes, so installed copies update.
const APP = 'full-steam';
const VERSION = APP + '-v2';
const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './gauges.js',
  './speed.js',
  './ndt7-download-worker.js',
  './ndt7-upload-worker.js',
  './fonts/barlow-condensed-600.woff2',
  './fonts/barlow-semi-condensed-600.woff2',
  './fonts/courier-prime-400.woff2',
  './fonts/courier-prime-700.woff2',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Delete only this app's old caches; the other apps on this origin keep theirs.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + '-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  if (new URL(req.url).origin !== self.location.origin) return;
  // Own files: network first (updates arrive), cache as fallback (opens without signal).
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true, cacheName: VERSION })
        .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html', { cacheName: VERSION }) : Response.error())))
  );
});
