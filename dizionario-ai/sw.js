// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v20';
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
  './dati/forme.6e9d5ad7.bin',
  './dati/indice.71cd1db7.bin',
  './dati/ricche.67fbe5e1.bin',
  './dati/voci-00.f01e4e57.bin',
  './dati/voci-01.6e48adad.bin',
  './dati/voci-02.e814af61.bin',
  './dati/voci-03.e5ed6857.bin',
  './dati/voci-04.0dc8dc1f.bin',
  './dati/voci-05.23c61bd9.bin',
  './dati/voci-06.94fdd834.bin',
  './dati/voci-07.646365f1.bin',
  './dati/voci-08.9478b9bb.bin',
  './dati/voci-09.b38132f8.bin',
  './dati/voci-10.7340f18b.bin',
  './dati/voci-11.d5647f02.bin',
  './dati/voci-12.976c3c84.bin',
  './dati/voci-13.647fda5f.bin',
  './dati/voci-14.ad48f0f2.bin',
  './dati/voci-15.80302156.bin',
  './dati/voci-16.3de5999c.bin',
  './dati/voci-17.3f2886d3.bin',
  './dati/voci-18.66c0ae68.bin',
  './dati/voci-19.20b8d3d8.bin',
  './dati/voci-20.97ff2a4e.bin',
  './dati/voci-21.d968997b.bin',
  './dati/voci-22.ea0ae949.bin',
  './dati/voci-23.387b29a4.bin',
  './dati/voci-24.37009bc6.bin',
  './dati/voci-25.c2de5893.bin',
  './dati/voci-26.12be9249.bin',
  './dati/voci-27.f62b09bf.bin',
  './dati/voci-28.2a18a4b8.bin',
  './dati/voci-29.a8b8f1eb.bin',
  './dati/voci-30.5576a32a.bin',
  './dati/voci-31.2a6a6d58.bin',
  './dati/voci-32.1dd8701c.bin',
  './dati/voci-33.781dbd96.bin',
  './dati/voci-34.bfe3a5cc.bin',
  './dati/voci-35.3135b55d.bin',
  './dati/voci-36.889e962f.bin',
  './dati/voci-37.5899ab10.bin',
  './dati/voci-38.0c5ea785.bin',
  './dati/voci-39.4cb087ce.bin',
  './dati/voci-40.cf208a8c.bin',
  './dati/voci-41.a6c0150e.bin',
  './dati/voci-42.0d2d5f63.bin',
  './dati/voci-43.5f9d76d4.bin',
  './dati/voci-44.b7bc085a.bin',
  './dati/voci-45.0f1b199a.bin',
  './dati/voci-46.636f6c17.bin',
  './dati/voci-47.3d11159c.bin',
  './dati/voci-48.18db97be.bin',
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
