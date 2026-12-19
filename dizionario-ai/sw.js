// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v35';
const DATI_CACHE = APP + '-dati';   // file di dati: hanno un codice nel nome, si scaricano una volta sola (app.js)
const FILES = [
  './',
  './index.html',
  './stile.css',
  './tema.js',
  './app.js',
  './libro.js',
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
  './font/lora-400.woff2',
  './font/lora-600.woff2',
  './font/lora-italic.woff2',
  './font/atkinson-400.woff2',
  './font/atkinson-700.woff2',
  './font/atkinson-italic.woff2',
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
  './dati/forme.aa45a1cf.bin',
  './dati/indice.010f1630.bin',
  './dati/ricche.c06fbeb1.bin',
  './dati/voci-00.593fce5a.bin',
  './dati/voci-01.6f4f311b.bin',
  './dati/voci-02.9644ae0b.bin',
  './dati/voci-03.19c3995c.bin',
  './dati/voci-04.78461295.bin',
  './dati/voci-05.50380f38.bin',
  './dati/voci-06.957f8abc.bin',
  './dati/voci-07.a3613183.bin',
  './dati/voci-08.e67f9613.bin',
  './dati/voci-09.1a753c4f.bin',
  './dati/voci-10.fd68b26c.bin',
  './dati/voci-11.e1767ff0.bin',
  './dati/voci-12.4714b9e8.bin',
  './dati/voci-13.7fff5119.bin',
  './dati/voci-14.842a3de6.bin',
  './dati/voci-15.5a191346.bin',
  './dati/voci-16.b3f08b8c.bin',
  './dati/voci-17.542d0ed5.bin',
  './dati/voci-18.be734a39.bin',
  './dati/voci-19.e5ddd2a4.bin',
  './dati/voci-20.e7604b29.bin',
  './dati/voci-21.078e029a.bin',
  './dati/voci-22.0f2deb24.bin',
  './dati/voci-23.bdbbc7b1.bin',
  './dati/voci-24.2535c859.bin',
  './dati/voci-25.e874b00d.bin',
  './dati/voci-26.76df1f3e.bin',
  './dati/voci-27.04df3da3.bin',
  './dati/voci-28.f7fcaa45.bin',
  './dati/voci-29.7ceb68e1.bin',
  './dati/voci-30.88ae691b.bin',
  './dati/voci-31.c44bb95e.bin',
  './dati/voci-32.9452c9b5.bin',
  './dati/voci-33.4b3824b0.bin',
  './dati/voci-34.acf2fd74.bin',
  './dati/voci-35.f10f02ff.bin',
  './dati/voci-36.2a4252c4.bin',
  './dati/voci-37.798dc00e.bin',
  './dati/voci-38.33179d94.bin',
  './dati/voci-39.a9869299.bin',
  './dati/voci-40.2c067f88.bin',
  './dati/voci-41.95e39e07.bin',
  './dati/voci-42.9db2a042.bin',
  './dati/voci-43.344b1d80.bin',
  './dati/voci-44.ec8bfd98.bin',
  './dati/voci-45.af03624a.bin',
  './dati/voci-46.4db77803.bin',
  './dati/voci-47.c5c9a396.bin',
  './dati/voci-48.a871e56d.bin',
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
