// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v11';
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
  './dati/forme.f8dda4cf.bin',
  './dati/indice.2c2cee9a.bin',
  './dati/ricche.8b2a6ab0.bin',
  './dati/voci-00.74d291dd.bin',
  './dati/voci-01.e6fbf736.bin',
  './dati/voci-02.f3c059d8.bin',
  './dati/voci-03.69b85694.bin',
  './dati/voci-04.7420c3c1.bin',
  './dati/voci-05.b470bdbc.bin',
  './dati/voci-06.1f0fefc3.bin',
  './dati/voci-07.dc6d84e8.bin',
  './dati/voci-08.e2a73a5b.bin',
  './dati/voci-09.0529a6ed.bin',
  './dati/voci-10.e1079f9e.bin',
  './dati/voci-11.fedb360c.bin',
  './dati/voci-12.a7a329f4.bin',
  './dati/voci-13.e9d6a8f9.bin',
  './dati/voci-14.fa6e812d.bin',
  './dati/voci-15.81e301c0.bin',
  './dati/voci-16.c58b9341.bin',
  './dati/voci-17.e1d0bf8a.bin',
  './dati/voci-18.a8476063.bin',
  './dati/voci-19.6f730b6e.bin',
  './dati/voci-20.1b867fdd.bin',
  './dati/voci-21.8918204a.bin',
  './dati/voci-22.614390f9.bin',
  './dati/voci-23.49b1741d.bin',
  './dati/voci-24.14e8f4d5.bin',
  './dati/voci-25.575e7481.bin',
  './dati/voci-26.223efd72.bin',
  './dati/voci-27.605a7767.bin',
  './dati/voci-28.a7e51821.bin',
  './dati/voci-29.d094aeaf.bin',
  './dati/voci-30.0c977a94.bin',
  './dati/voci-31.97befcf4.bin',
  './dati/voci-32.80f0207f.bin',
  './dati/voci-33.28ee2845.bin',
  './dati/voci-34.e0ef002d.bin',
  './dati/voci-35.e99dbfb6.bin',
  './dati/voci-36.38abb658.bin',
  './dati/voci-37.40481de7.bin',
  './dati/voci-38.6c59c07e.bin',
  './dati/voci-39.5c26b75d.bin',
  './dati/voci-40.f0c3b090.bin',
  './dati/voci-41.6f19965d.bin',
  './dati/voci-42.b40823e6.bin',
  './dati/voci-43.95cbaf58.bin',
  './dati/voci-44.776223a2.bin',
  './dati/voci-45.2b73e4c7.bin',
  './dati/voci-46.1351fa38.bin',
  './dati/voci-47.d8b5bc0c.bin',
  './dati/voci-48.15fdbe5e.bin',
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
