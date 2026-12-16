// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v24';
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
  './dati/forme.599da264.bin',
  './dati/indice.7f4e8e9f.bin',
  './dati/ricche.f0b27b6e.bin',
  './dati/voci-00.5719c26d.bin',
  './dati/voci-01.6e48adad.bin',
  './dati/voci-02.e814af61.bin',
  './dati/voci-03.b1391287.bin',
  './dati/voci-04.184aa45b.bin',
  './dati/voci-05.81cd2fec.bin',
  './dati/voci-06.ab3d1c70.bin',
  './dati/voci-07.1d8134b7.bin',
  './dati/voci-08.2da83c08.bin',
  './dati/voci-09.1bb47458.bin',
  './dati/voci-10.c9fddf09.bin',
  './dati/voci-11.40c4cff1.bin',
  './dati/voci-12.976c3c84.bin',
  './dati/voci-13.e7cd27fb.bin',
  './dati/voci-14.f4d60b5f.bin',
  './dati/voci-15.116a9d9c.bin',
  './dati/voci-16.0c4cec27.bin',
  './dati/voci-17.4039b077.bin',
  './dati/voci-18.c1a0b08c.bin',
  './dati/voci-19.20b8d3d8.bin',
  './dati/voci-20.ec7eefbb.bin',
  './dati/voci-21.e06794a3.bin',
  './dati/voci-22.982c706d.bin',
  './dati/voci-23.48f32078.bin',
  './dati/voci-24.553e3ddd.bin',
  './dati/voci-25.98fa8902.bin',
  './dati/voci-26.9da226d2.bin',
  './dati/voci-27.690dcfc5.bin',
  './dati/voci-28.f1807081.bin',
  './dati/voci-29.c62dfa28.bin',
  './dati/voci-30.e3e07bf4.bin',
  './dati/voci-31.f1a9fc06.bin',
  './dati/voci-32.5c862988.bin',
  './dati/voci-33.186147ed.bin',
  './dati/voci-34.7fd676d5.bin',
  './dati/voci-35.7c3441b0.bin',
  './dati/voci-36.9371e602.bin',
  './dati/voci-37.20479621.bin',
  './dati/voci-38.6c1c1bce.bin',
  './dati/voci-39.5b559e64.bin',
  './dati/voci-40.91fd5c71.bin',
  './dati/voci-41.351ba8e5.bin',
  './dati/voci-42.8189e211.bin',
  './dati/voci-43.d0c50473.bin',
  './dati/voci-44.79221402.bin',
  './dati/voci-45.574e5206.bin',
  './dati/voci-46.29724504.bin',
  './dati/voci-47.bd2fb1b3.bin',
  './dati/voci-48.90daa25d.bin',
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
