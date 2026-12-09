// App shell cached for fast opens and offline use. Speech uses the phone's own voices and never goes through here.
// Change VERSION whenever any file changes, so installed copies update.
const APP = 'polyglot-dictionary';
const VERSION = APP + '-v9';
const FILES = [
  './',
  './index.html',
  './app.js',
  './words.js',
  './conj.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];
// Hosts that serve files which never change at a given URL (version-pinned libraries, fonts). None used yet.
const STATIC_HOSTS = [];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Delete only this app's old caches; the other games on this origin keep theirs.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + '-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    // Own files: network first (updates arrive), cache as fallback (opens without signal).
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true, cacheName: VERSION })
          .then(hit => hit || caches.match('./index.html', { cacheName: VERSION })))
    );
  } else if (STATIC_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(req, { cacheName: VERSION }).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }))
    );
  }
  // Everything else (the visitor counter) is not intercepted at all.
});
