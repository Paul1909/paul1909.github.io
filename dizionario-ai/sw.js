// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v15';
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
  './dati/indice.2df8e165.bin',
  './dati/ricche.67fbe5e1.bin',
  './dati/voci-00.86a5ca8c.bin',
  './dati/voci-01.167a32cf.bin',
  './dati/voci-02.0e6a1623.bin',
  './dati/voci-03.7c89b4da.bin',
  './dati/voci-04.d777908f.bin',
  './dati/voci-05.0660595d.bin',
  './dati/voci-06.654da19c.bin',
  './dati/voci-07.39e5df6e.bin',
  './dati/voci-08.15be5126.bin',
  './dati/voci-09.ea6366e8.bin',
  './dati/voci-10.2abfe898.bin',
  './dati/voci-11.f3b65bae.bin',
  './dati/voci-12.00f194c5.bin',
  './dati/voci-13.2b83d2a1.bin',
  './dati/voci-14.d08b33ff.bin',
  './dati/voci-15.76ba071e.bin',
  './dati/voci-16.a2d162fd.bin',
  './dati/voci-17.2c66e5c4.bin',
  './dati/voci-18.ba6ed137.bin',
  './dati/voci-19.311b6338.bin',
  './dati/voci-20.9e3e41af.bin',
  './dati/voci-21.f9f3849c.bin',
  './dati/voci-22.bdf2ea67.bin',
  './dati/voci-23.87c7ea41.bin',
  './dati/voci-24.a96a2040.bin',
  './dati/voci-25.43d68192.bin',
  './dati/voci-26.fb30ac03.bin',
  './dati/voci-27.14ca4ffd.bin',
  './dati/voci-28.24a36115.bin',
  './dati/voci-29.59e1c31d.bin',
  './dati/voci-30.316ae0e0.bin',
  './dati/voci-31.9e89a3ea.bin',
  './dati/voci-32.59822973.bin',
  './dati/voci-33.70a0f7c6.bin',
  './dati/voci-34.1e35ed16.bin',
  './dati/voci-35.74bcd849.bin',
  './dati/voci-36.1a048d2f.bin',
  './dati/voci-37.578e7642.bin',
  './dati/voci-38.2e5741fc.bin',
  './dati/voci-39.b9ace8f1.bin',
  './dati/voci-40.2aef778b.bin',
  './dati/voci-41.e280e3ab.bin',
  './dati/voci-42.f65b6884.bin',
  './dati/voci-43.5cc5ae47.bin',
  './dati/voci-44.ffdff135.bin',
  './dati/voci-45.e8bb8929.bin',
  './dati/voci-46.ac5de442.bin',
  './dati/voci-47.80126a8a.bin',
  './dati/voci-48.dca75cb9.bin',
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
