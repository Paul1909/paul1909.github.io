// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v29';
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
  './dati/indice.73016ed4.bin',
  './dati/ricche.3d8aa04b.bin',
  './dati/voci-00.ef12f554.bin',
  './dati/voci-01.c9eebd2a.bin',
  './dati/voci-02.31ed540c.bin',
  './dati/voci-03.c5b1ffe7.bin',
  './dati/voci-04.94984010.bin',
  './dati/voci-05.0ea6bafe.bin',
  './dati/voci-06.b9be494d.bin',
  './dati/voci-07.d05dade8.bin',
  './dati/voci-08.a63c1929.bin',
  './dati/voci-09.7910a663.bin',
  './dati/voci-10.88b37dd4.bin',
  './dati/voci-11.683f621b.bin',
  './dati/voci-12.98684729.bin',
  './dati/voci-13.1094a5bf.bin',
  './dati/voci-14.06b8bc57.bin',
  './dati/voci-15.82a78910.bin',
  './dati/voci-16.f8e64d5b.bin',
  './dati/voci-17.6e8db757.bin',
  './dati/voci-18.b7a8eff2.bin',
  './dati/voci-19.8cea2a28.bin',
  './dati/voci-20.1057c1a0.bin',
  './dati/voci-21.c9fb54f3.bin',
  './dati/voci-22.31293c1c.bin',
  './dati/voci-23.4a0c6184.bin',
  './dati/voci-24.a5a1fdca.bin',
  './dati/voci-25.eff2001a.bin',
  './dati/voci-26.b599bc1e.bin',
  './dati/voci-27.4e3ea133.bin',
  './dati/voci-28.43a79c33.bin',
  './dati/voci-29.d1452212.bin',
  './dati/voci-30.62c3f6ab.bin',
  './dati/voci-31.5291fb7b.bin',
  './dati/voci-32.c44a546a.bin',
  './dati/voci-33.778fa6aa.bin',
  './dati/voci-34.27a250aa.bin',
  './dati/voci-35.44df0182.bin',
  './dati/voci-36.f100f65b.bin',
  './dati/voci-37.c423c760.bin',
  './dati/voci-38.98e6bde4.bin',
  './dati/voci-39.559ebed4.bin',
  './dati/voci-40.d75903ec.bin',
  './dati/voci-41.025a32fc.bin',
  './dati/voci-42.ae18d10d.bin',
  './dati/voci-43.f76f2a8b.bin',
  './dati/voci-44.d154834b.bin',
  './dati/voci-45.a2ab87fd.bin',
  './dati/voci-46.eca15cc1.bin',
  './dati/voci-47.fdaf840a.bin',
  './dati/voci-48.9e2621fa.bin',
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
