// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v17';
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
  './dati/forme.c100c49c.bin',
  './dati/indice.d37991bd.bin',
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
  './dati/voci-25.37d38e82.bin',
  './dati/voci-26.9842e8dd.bin',
  './dati/voci-27.62bcd9a3.bin',
  './dati/voci-28.a378e0f3.bin',
  './dati/voci-29.f19bbc3e.bin',
  './dati/voci-30.2c2196a2.bin',
  './dati/voci-31.31372262.bin',
  './dati/voci-32.ad63bbf4.bin',
  './dati/voci-33.2ed14812.bin',
  './dati/voci-34.1f102aaf.bin',
  './dati/voci-35.a80daca6.bin',
  './dati/voci-36.200261c1.bin',
  './dati/voci-37.7406d8f9.bin',
  './dati/voci-38.6c1c1bce.bin',
  './dati/voci-39.4ac96796.bin',
  './dati/voci-40.574cf1fd.bin',
  './dati/voci-41.2cea7073.bin',
  './dati/voci-42.8b4da2b8.bin',
  './dati/voci-43.872e0368.bin',
  './dati/voci-44.c9e03a8b.bin',
  './dati/voci-45.20604d55.bin',
  './dati/voci-46.65ac07fe.bin',
  './dati/voci-47.96bbb8fb.bin',
  './dati/voci-48.9880e344.bin',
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
