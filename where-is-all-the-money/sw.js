// App shell cached for fast opens and offline use. Live prices (gold, crypto, exchange rates) always go to the network.
// Change VERSION whenever any file changes, so installed copies update.
const APP = 'where-is-all-the-money';
const VERSION = APP + '-v5';
const FILES = [
  './',
  './index.html',
  './app.js',
  './money.js',
  './countries.js',
  './world.js',
  './you-data.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './flags/us.svg',
  './flags/es.png',
  './flags/mx.png',
  './flags/fr.svg',
  './flags/ca.svg',
  './flags/in.svg',
  './flags/it.svg',
  './flags/cn.svg',
  './flags/jp.svg',
];
// Hosts that serve files which never change at a given URL (fonts).
const STATIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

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
    // Fonts: cache first, since that URL's content never changes.
    e.respondWith(
      caches.match(req, { cacheName: VERSION }).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }))
    );
  }
  // Everything else (gold price, CoinGecko, Frankfurter, GoatCounter) is not intercepted.
});
