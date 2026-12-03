// App shell cached for fast opens and offline use. Live prices (Binance WebSockets and REST) always go to the network.
// Change VERSION whenever any file changes, so installed copies update.
const APP = 'stock-trader-screensaver';
const VERSION = APP + '-v1';
const FILES = [
  './',
  './index.html',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];
// Hosts that serve files which never change at a given URL. This app loads no libraries or fonts.
const STATIC_HOSTS = [];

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
  // Everything else (Binance market data) is not intercepted at all.
});
