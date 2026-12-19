// Memoria offline. Cambia VERSION a ogni modifica, così le copie installate si aggiornano.
const APP = 'dizionario-ai';
const VERSION = APP + '-v28';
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
  './dati/indice.1ece377d.bin',
  './dati/ricche.2e226532.bin',
  './dati/voci-00.60c2192c.bin',
  './dati/voci-01.2a7ecc49.bin',
  './dati/voci-02.ca540fdf.bin',
  './dati/voci-03.bbb656b8.bin',
  './dati/voci-04.6d0dd07a.bin',
  './dati/voci-05.60100b19.bin',
  './dati/voci-06.ac41546b.bin',
  './dati/voci-07.b60dd177.bin',
  './dati/voci-08.bb43560f.bin',
  './dati/voci-09.bf2abbb4.bin',
  './dati/voci-10.0ef5f9ca.bin',
  './dati/voci-11.a51ea791.bin',
  './dati/voci-12.7cf23336.bin',
  './dati/voci-13.0f9ffccc.bin',
  './dati/voci-14.4239c714.bin',
  './dati/voci-15.3bc1ad9b.bin',
  './dati/voci-16.eac70ad8.bin',
  './dati/voci-17.c5ee2810.bin',
  './dati/voci-18.8b8d0b17.bin',
  './dati/voci-19.d097ec07.bin',
  './dati/voci-20.b102ebe9.bin',
  './dati/voci-21.d0f6dd2d.bin',
  './dati/voci-22.2913b229.bin',
  './dati/voci-23.3ad15550.bin',
  './dati/voci-24.8bcffd3c.bin',
  './dati/voci-25.1cb90d4f.bin',
  './dati/voci-26.f9dbfed3.bin',
  './dati/voci-27.09cde2e7.bin',
  './dati/voci-28.14585579.bin',
  './dati/voci-29.86ab2450.bin',
  './dati/voci-30.f3afbdec.bin',
  './dati/voci-31.274bf671.bin',
  './dati/voci-32.5f4c2837.bin',
  './dati/voci-33.cadb8656.bin',
  './dati/voci-34.ad3891a8.bin',
  './dati/voci-35.dd2efd29.bin',
  './dati/voci-36.b5c765e6.bin',
  './dati/voci-37.c6e52090.bin',
  './dati/voci-38.a195dc55.bin',
  './dati/voci-39.e5b99b4a.bin',
  './dati/voci-40.12412d79.bin',
  './dati/voci-41.335b49a0.bin',
  './dati/voci-42.66f29174.bin',
  './dati/voci-43.0c204fc3.bin',
  './dati/voci-44.fcfbc74e.bin',
  './dati/voci-45.b03af2be.bin',
  './dati/voci-46.c874a76a.bin',
  './dati/voci-47.5f57275d.bin',
  './dati/voci-48.ca88feb8.bin',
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
