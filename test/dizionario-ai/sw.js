// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v2';
const DATI_CACHE = APP + '-dati';   // file di dati: hanno un codice nel nome, si scaricano una volta sola (app.js)
const FILES = [
  './',
  './index.html',
  './stile.css',
  './app.js',
  './carica.js',
  './worker.js',
  './dati.js',
  './sigle.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './font/bodoni-600.woff2',
  './font/titillium-400.woff2',
  './font/titillium-600.woff2',
  './font/gentium-normal.woff2',
  './font/gentium-italic.woff2',
  './font/gentium-ext.woff2',
  './font/gentium-greco.woff2',
  './font/gentium-greco-ext.woff2',
  './font/OFL.txt',
];
// Elenco generato da pack.py (dizionario vero e proprio)
const DATI = [/*DATI*/
  './dati/forme.dbeae5ec.bin',
  './dati/indice.70c192da.bin',
  './dati/ricche.b7200179.bin',
  './dati/voci-00.aa96d747.bin',
  './dati/voci-01.655f68fc.bin',
  './dati/voci-02.715b1c92.bin',
  './dati/voci-03.0f1b6e25.bin',
  './dati/voci-04.1dd3ce19.bin',
  './dati/voci-05.39bbf365.bin',
  './dati/voci-06.4ef7b99c.bin',
  './dati/voci-07.6ab18003.bin',
  './dati/voci-08.19d59398.bin',
  './dati/voci-09.01634bc5.bin',
  './dati/voci-10.2d13f291.bin',
  './dati/voci-11.e7a3ce51.bin',
  './dati/voci-12.e2e94662.bin',
  './dati/voci-13.24233599.bin',
  './dati/voci-14.39bca014.bin',
  './dati/voci-15.21cb18ae.bin',
  './dati/voci-16.34b3d32e.bin',
  './dati/voci-17.cb107169.bin',
  './dati/voci-18.412fc654.bin',
  './dati/voci-19.f7b49f67.bin',
  './dati/voci-20.f1304b00.bin',
  './dati/voci-21.dfe05723.bin',
  './dati/voci-22.85cf5724.bin',
  './dati/voci-23.20b9c11b.bin',
  './dati/voci-24.55e4e4df.bin',
  './dati/voci-25.ad102670.bin',
  './dati/voci-26.d9289bff.bin',
  './dati/voci-27.ad598bba.bin',
  './dati/voci-28.c66eee2b.bin',
  './dati/voci-29.1e7c8651.bin',
  './dati/voci-30.a2d5e733.bin',
  './dati/voci-31.9b3fdeb6.bin',
  './dati/voci-32.44bd286d.bin',
  './dati/voci-33.4810abfe.bin',
  './dati/voci-34.570086f4.bin',
  './dati/voci-35.a168b3d2.bin',
  './dati/voci-36.9d7ff7ed.bin',
  './dati/voci-37.7475c276.bin',
  './dati/voci-38.559962ee.bin',
  './dati/voci-39.a2da61fb.bin',
  './dati/voci-40.b679800b.bin',
  './dati/voci-41.99fe4fcc.bin',
  './dati/voci-42.94d74395.bin',
  './dati/voci-43.abefa9b5.bin',
  './dati/voci-44.8ef37018.bin',
  './dati/voci-45.702400a4.bin',
  './dati/voci-46.0619df6d.bin',
  './dati/voci-47.a2b2f025.bin',
  './dati/voci-48.53c853c8.bin',
/*FINE*/];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Elimina solo le vecchie copie di questa app; le altre app dell'arcade tengono le loro.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + '-') && k !== VERSION && k !== DATI_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (DATI.some(d => url.pathname.endsWith(d.slice(1)))) {
    e.respondWith(caches.match(req, { cacheName: DATI_CACHE }).then(hit => hit || fetch(req)));
    return;
  }
  // Prima la rete, così arrivano gli aggiornamenti; poi la copia salvata.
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
