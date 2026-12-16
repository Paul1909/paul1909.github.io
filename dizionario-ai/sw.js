// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v14';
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
  './dati/forme.239dea1b.bin',
  './dati/indice.6029269e.bin',
  './dati/ricche.54a6971e.bin',
  './dati/voci-00.579a6cdd.bin',
  './dati/voci-01.9de4789e.bin',
  './dati/voci-02.ef5dccea.bin',
  './dati/voci-03.ef7035c6.bin',
  './dati/voci-04.dcc24400.bin',
  './dati/voci-05.c36bd37e.bin',
  './dati/voci-06.8d19c21d.bin',
  './dati/voci-07.1be702c5.bin',
  './dati/voci-08.c76324ae.bin',
  './dati/voci-09.485841b9.bin',
  './dati/voci-10.5ad0431e.bin',
  './dati/voci-11.98f7d91f.bin',
  './dati/voci-12.edd8e113.bin',
  './dati/voci-13.f537edf1.bin',
  './dati/voci-14.4ac3e562.bin',
  './dati/voci-15.ecfdc2fe.bin',
  './dati/voci-16.705d8598.bin',
  './dati/voci-17.0ea62db8.bin',
  './dati/voci-18.f6f4617d.bin',
  './dati/voci-19.1863cb9f.bin',
  './dati/voci-20.e6841eb2.bin',
  './dati/voci-21.3ab4d1d5.bin',
  './dati/voci-22.ab0552b4.bin',
  './dati/voci-23.55a5d544.bin',
  './dati/voci-24.5feebec8.bin',
  './dati/voci-25.2d92ae66.bin',
  './dati/voci-26.0b610320.bin',
  './dati/voci-27.80542d11.bin',
  './dati/voci-28.06a28922.bin',
  './dati/voci-29.5c94725c.bin',
  './dati/voci-30.071e2dbb.bin',
  './dati/voci-31.574d02aa.bin',
  './dati/voci-32.7b76be40.bin',
  './dati/voci-33.8f4cc9aa.bin',
  './dati/voci-34.83eeafec.bin',
  './dati/voci-35.341f1040.bin',
  './dati/voci-36.00163d4e.bin',
  './dati/voci-37.c79efe72.bin',
  './dati/voci-38.addcc00e.bin',
  './dati/voci-39.28b7d124.bin',
  './dati/voci-40.a63d1219.bin',
  './dati/voci-41.01185bad.bin',
  './dati/voci-42.c2fd558d.bin',
  './dati/voci-43.089752fb.bin',
  './dati/voci-44.6a29c629.bin',
  './dati/voci-45.4684fabd.bin',
  './dati/voci-46.e831549e.bin',
  './dati/voci-47.9fcc8cac.bin',
  './dati/voci-48.67ca98bb.bin',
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
