// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v27';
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
  './dati/indice.6c2eae67.bin',
  './dati/ricche.2e226532.bin',
  './dati/voci-00.77559bf6.bin',
  './dati/voci-01.6e48adad.bin',
  './dati/voci-02.e814af61.bin',
  './dati/voci-03.7fad6ca0.bin',
  './dati/voci-04.cf97b8e8.bin',
  './dati/voci-05.3ce6eb88.bin',
  './dati/voci-06.ab3d1c70.bin',
  './dati/voci-07.a84d5936.bin',
  './dati/voci-08.06a79a36.bin',
  './dati/voci-09.8547cf65.bin',
  './dati/voci-10.bd53f59a.bin',
  './dati/voci-11.40c4cff1.bin',
  './dati/voci-12.02dd83b1.bin',
  './dati/voci-13.8a0067a8.bin',
  './dati/voci-14.a8c698a1.bin',
  './dati/voci-15.cb7bf42d.bin',
  './dati/voci-16.0c4cec27.bin',
  './dati/voci-17.cbece70d.bin',
  './dati/voci-18.329fe759.bin',
  './dati/voci-19.7e98c764.bin',
  './dati/voci-20.87e8e1c7.bin',
  './dati/voci-21.cbee428c.bin',
  './dati/voci-22.fde4ddb2.bin',
  './dati/voci-23.8bf78a6e.bin',
  './dati/voci-24.80dbd99b.bin',
  './dati/voci-25.e81cd878.bin',
  './dati/voci-26.b0257b9b.bin',
  './dati/voci-27.94ff2026.bin',
  './dati/voci-28.a684317b.bin',
  './dati/voci-29.fdec5f20.bin',
  './dati/voci-30.70b383f7.bin',
  './dati/voci-31.93adbd52.bin',
  './dati/voci-32.6126306b.bin',
  './dati/voci-33.83d01a63.bin',
  './dati/voci-34.d9856eae.bin',
  './dati/voci-35.6e6a8788.bin',
  './dati/voci-36.a9c40b54.bin',
  './dati/voci-37.dfc1bf01.bin',
  './dati/voci-38.d2a613e5.bin',
  './dati/voci-39.ae1a68b9.bin',
  './dati/voci-40.78da3255.bin',
  './dati/voci-41.e08e33c8.bin',
  './dati/voci-42.27f75a0b.bin',
  './dati/voci-43.d0c50473.bin',
  './dati/voci-44.9d21ccc8.bin',
  './dati/voci-45.22b8ff86.bin',
  './dati/voci-46.a768db7a.bin',
  './dati/voci-47.72b3a480.bin',
  './dati/voci-48.2c331a8d.bin',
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
