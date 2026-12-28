// Offline cache for the jukebox page itself. Change VERSION whenever a file here changes.
// Each game in a subfolder (queen/, backstreet-boys/, ...) has its own service worker,
// so this one leaves their requests alone.
const APP = 'jukebox';
const VERSION = APP + '-hub-v3';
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
  './queen/icon-192.png',
  './backstreet-boys/icon-192.png',
  './aerosmith/icon-192.png',
  './genesis/icon-192.png',
  './lucio-battisti/icon-192.png',
];
const BASE = new URL('./', self.location).pathname;   // "/jukebox/"
const OWN = new Set(FILES.map(f => new URL(f, self.location).pathname));

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Delete only this page's old caches ("jukebox-hub-…"); the games keep theirs ("jukebox-queen-…").
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + '-hub-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first, so updates arrive when online; cache as fallback, so the page opens offline.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // Only this page's own files; game pages and their files go to the network / their own worker.
  if (!OWN.has(url.pathname) && url.pathname.slice(BASE.length).includes('/')) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true, cacheName: VERSION })
        .then(hit => hit || caches.match('./index.html', { cacheName: VERSION })))
  );
});
