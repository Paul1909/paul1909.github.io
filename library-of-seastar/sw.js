// Offline cache for the Library page itself. Change VERSION whenever a file here changes.
// Each story in a subfolder has its own service worker,
// so this one leaves their requests alone.
const APP = 'library-of-seastar';
const VERSION = APP + '-hub-v4';
const FILES = [
  './',
  './index.html',
  './app.js',
  './manifest.webmanifest',
  './share.png',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './covers/macchina-della-felicita.webp',
  './covers/pizza-disastro.webp',
  './covers/katy-nel-mondo-del-pericolo.webp',
  './covers/acqua-magica.webp',
  './covers/patricias-tree.webp',
  './covers/sofias-red-dress.webp',
  './covers/drago-di-lucerna.webp',
  './covers/shelf.webp',
  './fonts/patrick-hand-sc.woff2',
  './fonts/OFL-patrick-hand-sc.txt',
];
const BASE = new URL('./', self.location).pathname;   // "/library-of-seastar/"
const OWN = new Set(FILES.map(f => new URL(f, self.location).pathname));

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Delete only this page's old caches ("library-of-seastar-hub-…"); the stories keep theirs.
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
  // Only this page's own files; story pages and their files go to the network / their own worker.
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
