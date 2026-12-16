// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v13';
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
  './dati/forme.6c0bb0d6.bin',
  './dati/indice.9565cf17.bin',
  './dati/ricche.417078fd.bin',
  './dati/voci-00.43bba8d2.bin',
  './dati/voci-01.615441f2.bin',
  './dati/voci-02.a27819ee.bin',
  './dati/voci-03.c07cdfd7.bin',
  './dati/voci-04.11d913de.bin',
  './dati/voci-05.41676960.bin',
  './dati/voci-06.5cae108b.bin',
  './dati/voci-07.64d3a132.bin',
  './dati/voci-08.658f6985.bin',
  './dati/voci-09.76cfa2c7.bin',
  './dati/voci-10.50882abb.bin',
  './dati/voci-11.02497050.bin',
  './dati/voci-12.60226e49.bin',
  './dati/voci-13.ae544b89.bin',
  './dati/voci-14.6e510166.bin',
  './dati/voci-15.09bf059d.bin',
  './dati/voci-16.52b2ef73.bin',
  './dati/voci-17.e4bad61c.bin',
  './dati/voci-18.cc17ecc4.bin',
  './dati/voci-19.a4b0e02a.bin',
  './dati/voci-20.70cf3a7e.bin',
  './dati/voci-21.d98681ae.bin',
  './dati/voci-22.2e6bc788.bin',
  './dati/voci-23.e7e5fb4e.bin',
  './dati/voci-24.3ece8547.bin',
  './dati/voci-25.0743b04c.bin',
  './dati/voci-26.f881472d.bin',
  './dati/voci-27.77fd7fe7.bin',
  './dati/voci-28.8f857b6e.bin',
  './dati/voci-29.02c49d69.bin',
  './dati/voci-30.2a2578d5.bin',
  './dati/voci-31.493cd030.bin',
  './dati/voci-32.f036f03e.bin',
  './dati/voci-33.51b87a67.bin',
  './dati/voci-34.1e7d5f18.bin',
  './dati/voci-35.6f3dde07.bin',
  './dati/voci-36.d344f271.bin',
  './dati/voci-37.73f56439.bin',
  './dati/voci-38.539dc5a4.bin',
  './dati/voci-39.a998f89e.bin',
  './dati/voci-40.0ad9b662.bin',
  './dati/voci-41.f4423315.bin',
  './dati/voci-42.cfbd8d13.bin',
  './dati/voci-43.4f4286cc.bin',
  './dati/voci-44.3d3340e6.bin',
  './dati/voci-45.a42ca289.bin',
  './dati/voci-46.33dc6744.bin',
  './dati/voci-47.fbdbf9d1.bin',
  './dati/voci-48.1e4fc131.bin',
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
