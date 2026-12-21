// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v38';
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
  './dati/indice.3ecc2777.bin',
  './dati/ricche.69682cc8.bin',
  './dati/voci-00.5ae48a61.bin',
  './dati/voci-01.2b976894.bin',
  './dati/voci-02.4189b925.bin',
  './dati/voci-03.54cdf555.bin',
  './dati/voci-04.5fc4f7e9.bin',
  './dati/voci-05.13d6e1f2.bin',
  './dati/voci-06.ee5329a3.bin',
  './dati/voci-07.b3334583.bin',
  './dati/voci-08.703eb1dd.bin',
  './dati/voci-09.05e3b95a.bin',
  './dati/voci-10.d408f42b.bin',
  './dati/voci-11.ce3b2299.bin',
  './dati/voci-12.1dfb026f.bin',
  './dati/voci-13.94c1adaf.bin',
  './dati/voci-14.9d17f911.bin',
  './dati/voci-15.8189fc17.bin',
  './dati/voci-16.22e1d002.bin',
  './dati/voci-17.04d9ae69.bin',
  './dati/voci-18.8a552932.bin',
  './dati/voci-19.16c30571.bin',
  './dati/voci-20.83f29eab.bin',
  './dati/voci-21.3a41cb30.bin',
  './dati/voci-22.3bd1639f.bin',
  './dati/voci-23.9d64d66f.bin',
  './dati/voci-24.d80bc72e.bin',
  './dati/voci-25.e4e08c10.bin',
  './dati/voci-26.730d2837.bin',
  './dati/voci-27.ec1d89bc.bin',
  './dati/voci-28.7e82eac6.bin',
  './dati/voci-29.0bb91558.bin',
  './dati/voci-30.fa0d1568.bin',
  './dati/voci-31.1f42e34e.bin',
  './dati/voci-32.e71b0120.bin',
  './dati/voci-33.43fbca10.bin',
  './dati/voci-34.1b64eacd.bin',
  './dati/voci-35.4ac7901b.bin',
  './dati/voci-36.7ca79e4d.bin',
  './dati/voci-37.3a17c84e.bin',
  './dati/voci-38.df7c57cc.bin',
  './dati/voci-39.8ed899b7.bin',
  './dati/voci-40.c081278d.bin',
  './dati/voci-41.bfed7975.bin',
  './dati/voci-42.07ddd840.bin',
  './dati/voci-43.8c52fa22.bin',
  './dati/voci-44.1eefd63e.bin',
  './dati/voci-45.29b52d52.bin',
  './dati/voci-46.5f72f1db.bin',
  './dati/voci-47.013cd9f8.bin',
  './dati/voci-48.70d85e80.bin',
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
