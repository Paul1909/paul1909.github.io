// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v37';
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
  './dati/indice.866be062.bin',
  './dati/ricche.3e80de6c.bin',
  './dati/voci-00.d9b2ad81.bin',
  './dati/voci-01.0b16d300.bin',
  './dati/voci-02.3df0b8c9.bin',
  './dati/voci-03.d17dda6e.bin',
  './dati/voci-04.89905f8e.bin',
  './dati/voci-05.124b7e8b.bin',
  './dati/voci-06.c50926c8.bin',
  './dati/voci-07.10e598f6.bin',
  './dati/voci-08.f80ff4d6.bin',
  './dati/voci-09.819a64cc.bin',
  './dati/voci-10.cf11b72e.bin',
  './dati/voci-11.a4583063.bin',
  './dati/voci-12.169e2218.bin',
  './dati/voci-13.064a86a7.bin',
  './dati/voci-14.e0a73dd4.bin',
  './dati/voci-15.4717e937.bin',
  './dati/voci-16.dc1a47a6.bin',
  './dati/voci-17.04f56f5d.bin',
  './dati/voci-18.336a542c.bin',
  './dati/voci-19.5fdb2b57.bin',
  './dati/voci-20.b0a77276.bin',
  './dati/voci-21.af7da7d8.bin',
  './dati/voci-22.f086d841.bin',
  './dati/voci-23.ba53d1d2.bin',
  './dati/voci-24.a016377f.bin',
  './dati/voci-25.b2531ddd.bin',
  './dati/voci-26.3790e3d3.bin',
  './dati/voci-27.3bf61c08.bin',
  './dati/voci-28.dfb82ea7.bin',
  './dati/voci-29.027f8135.bin',
  './dati/voci-30.05957d7d.bin',
  './dati/voci-31.d5cb2d44.bin',
  './dati/voci-32.b1c87a70.bin',
  './dati/voci-33.26e1a121.bin',
  './dati/voci-34.1ad7b999.bin',
  './dati/voci-35.9427ce8d.bin',
  './dati/voci-36.39f069a5.bin',
  './dati/voci-37.fd9c4e16.bin',
  './dati/voci-38.99d333b7.bin',
  './dati/voci-39.9cbde864.bin',
  './dati/voci-40.63679584.bin',
  './dati/voci-41.a709aa15.bin',
  './dati/voci-42.937000b8.bin',
  './dati/voci-43.bd65f8fa.bin',
  './dati/voci-44.5d3df51f.bin',
  './dati/voci-45.c0e2ded4.bin',
  './dati/voci-46.b29a7643.bin',
  './dati/voci-47.e338baa9.bin',
  './dati/voci-48.b59633be.bin',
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
