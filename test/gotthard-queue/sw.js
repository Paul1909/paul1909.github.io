// App shell and pinned libraries cached. Live queue data and map tiles always go to the network.
// Change VERSION whenever any file changes, so installed copies update.
const APP = 'gotthard-queue';
const VERSION = APP + '-v7';
const FILES = ['./', './index.html', './style.css', './app.js', './data.js', './model.js', './calendar.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
const STATIC_HOSTS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + '-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  const keep = res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; };
  if (url.origin === self.location.origin) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(keep).catch(() => caches.match(req, { ignoreSearch: true, cacheName: VERSION })
      .then(hit => hit || caches.match('./index.html', { cacheName: VERSION }))));
  } else if (STATIC_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.match(req, { cacheName: VERSION }).then(hit => hit || fetch(req).then(keep)));
  }
});
