// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v31';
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
  './dati/indice.e26660d8.bin',
  './dati/ricche.c1e28785.bin',
  './dati/voci-00.74c848a3.bin',
  './dati/voci-01.b24da2a8.bin',
  './dati/voci-02.7c7ca016.bin',
  './dati/voci-03.d8dbb59b.bin',
  './dati/voci-04.45d45c72.bin',
  './dati/voci-05.153c0e32.bin',
  './dati/voci-06.9f1a1758.bin',
  './dati/voci-07.2e27c69f.bin',
  './dati/voci-08.b84bd0d7.bin',
  './dati/voci-09.86e95720.bin',
  './dati/voci-10.e830bd36.bin',
  './dati/voci-11.e1767ff0.bin',
  './dati/voci-12.5581c061.bin',
  './dati/voci-13.fc168883.bin',
  './dati/voci-14.e3d6473b.bin',
  './dati/voci-15.bf458f31.bin',
  './dati/voci-16.b3f08b8c.bin',
  './dati/voci-17.11985534.bin',
  './dati/voci-18.f877e97b.bin',
  './dati/voci-19.8eda7139.bin',
  './dati/voci-20.fc39b6ed.bin',
  './dati/voci-21.c6ea0b89.bin',
  './dati/voci-22.88753b97.bin',
  './dati/voci-23.da53511c.bin',
  './dati/voci-24.2535c859.bin',
  './dati/voci-25.4f7a0449.bin',
  './dati/voci-26.8a8fcb6f.bin',
  './dati/voci-27.61b13c01.bin',
  './dati/voci-28.706fe539.bin',
  './dati/voci-29.7ceb68e1.bin',
  './dati/voci-30.79ad43ab.bin',
  './dati/voci-31.c44bb95e.bin',
  './dati/voci-32.9f6dd2df.bin',
  './dati/voci-33.f40a6136.bin',
  './dati/voci-34.aea6b988.bin',
  './dati/voci-35.f10f02ff.bin',
  './dati/voci-36.3186300c.bin',
  './dati/voci-37.82dfc82a.bin',
  './dati/voci-38.d1dc78e1.bin',
  './dati/voci-39.aea2d7e9.bin',
  './dati/voci-40.64eb810d.bin',
  './dati/voci-41.50ad9157.bin',
  './dati/voci-42.9e010b17.bin',
  './dati/voci-43.8cf599b7.bin',
  './dati/voci-44.56110afb.bin',
  './dati/voci-45.af03624a.bin',
  './dati/voci-46.3f716c1c.bin',
  './dati/voci-47.9526af0b.bin',
  './dati/voci-48.2e127cf8.bin',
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
