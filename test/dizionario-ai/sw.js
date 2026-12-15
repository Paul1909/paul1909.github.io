// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v1';
const DATI_CACHE = APP + '-dati';   // file di dati: hanno un codice nel nome, si scaricano una volta sola (app.js)
const FILES = [
  './',
  './index.html',
  './stile.css',
  './app.js',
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
  './dati/forme.dbeae5ec.bin',
  './dati/indice.8b16c721.bin',
  './dati/ricche.632d7e0a.bin',
  './dati/voci-00.cb1bd377.bin',
  './dati/voci-01.52324122.bin',
  './dati/voci-02.eec21905.bin',
  './dati/voci-03.0949ec3b.bin',
  './dati/voci-04.e8497779.bin',
  './dati/voci-05.d7f23741.bin',
  './dati/voci-06.6f23f6d2.bin',
  './dati/voci-07.0f9057dd.bin',
  './dati/voci-08.48ccbbc0.bin',
  './dati/voci-09.ca78db73.bin',
  './dati/voci-10.f005b6ff.bin',
  './dati/voci-11.f815f453.bin',
  './dati/voci-12.6b03bb82.bin',
  './dati/voci-13.c2153ce7.bin',
  './dati/voci-14.4869814b.bin',
  './dati/voci-15.1306c972.bin',
  './dati/voci-16.2b8a2913.bin',
  './dati/voci-17.3fcf5885.bin',
  './dati/voci-18.abadc452.bin',
  './dati/voci-19.caff15f6.bin',
  './dati/voci-20.f854d5b9.bin',
  './dati/voci-21.09fd2543.bin',
  './dati/voci-22.942593cb.bin',
  './dati/voci-23.caa77fce.bin',
  './dati/voci-24.a3d77728.bin',
  './dati/voci-25.ffdc3832.bin',
  './dati/voci-26.1b252f9a.bin',
  './dati/voci-27.c308a408.bin',
  './dati/voci-28.b23159cb.bin',
  './dati/voci-29.44175d4f.bin',
  './dati/voci-30.8a425ace.bin',
  './dati/voci-31.a2e38392.bin',
  './dati/voci-32.d055181d.bin',
  './dati/voci-33.2d339b31.bin',
  './dati/voci-34.a69702df.bin',
  './dati/voci-35.50090277.bin',
  './dati/voci-36.7be450a8.bin',
  './dati/voci-37.61b85098.bin',
  './dati/voci-38.26637117.bin',
  './dati/voci-39.e11ab757.bin',
  './dati/voci-40.7b28a087.bin',
  './dati/voci-41.1323ccc1.bin',
  './dati/voci-42.fa6af936.bin',
  './dati/voci-43.78780fb0.bin',
  './dati/voci-44.a8c8480f.bin',
  './dati/voci-45.fecc6fbf.bin',
  './dati/voci-46.65f32d5a.bin',
  './dati/voci-47.2742eb6d.bin',
  './dati/voci-48.e058aa4a.bin',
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
