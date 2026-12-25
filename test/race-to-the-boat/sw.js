// Offline cache. Change VERSION whenever any file changes, so installed copies update.
const APP = 'race-to-the-boat';
const VERSION = APP + '-v1';
const FILES = [
  './',
  './amsterdam.js',
  './app.js',
  './apple-touch-icon.png',
  './assets/css/theme.css',
  './assets/fonts/OFL-baloo-2.txt',
  './assets/fonts/OFL-nunito.txt',
  './assets/fonts/baloo-2-latin-800-normal.woff2',
  './assets/fonts/baloo-2-latin-ext-800-normal.woff2',
  './assets/fonts/nunito-latin-400-normal.woff2',
  './assets/fonts/nunito-latin-700-normal.woff2',
  './assets/fonts/nunito-latin-800-normal.woff2',
  './assets/fonts/nunito-latin-ext-400-normal.woff2',
  './assets/fonts/nunito-latin-ext-700-normal.woff2',
  './assets/fonts/nunito-latin-ext-800-normal.woff2',
  './assets/img/hedgehog/0-face.webp',
  './assets/img/hedgehog/0-happy.webp',
  './assets/img/hedgehog/0-sad.webp',
  './assets/img/hedgehog/0-stand.webp',
  './assets/img/hedgehog/1-face.webp',
  './assets/img/hedgehog/1-happy.webp',
  './assets/img/hedgehog/1-sad.webp',
  './assets/img/hedgehog/1-stand.webp',
  './assets/js/account.js',
  './assets/js/gfx.js',
  './assets/js/hedgehog.js',
  './assets/js/hedgehog3d.js',
  './assets/js/i18n.js',
  './assets/js/jam.js',
  './assets/models/hedgehog-0.bin',
  './assets/models/hedgehog-1.bin',
  './assets/models/props.bin',
  './assets/vendor/three.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './icon.svg',
  './index.html',
  './manifest.webmanifest',
  './race.css',
  './race.js',
];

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

// Network first, so updates arrive when online; cache as fallback, so it works offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok && !new URL(req.url).search) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true, cacheName: VERSION })
        .then(hit => hit || caches.match('./index.html', { cacheName: VERSION })))
  );
});
