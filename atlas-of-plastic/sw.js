// App shell + fonts cached for fast opens. Commons photos and data always go to the network.
// Change VERSION whenever any file changes, so installed copies update.
const APP = 'atlas-of-plastic';
const VERSION = APP + '-v13';
// Photos live in their own cache, kept across app updates (Commons thumbnail URLs never change for a file).
const PHOTOS = APP + '-photos';
const MAX_PHOTOS = 160;
const FILES = [
  './',
  './index.html',
  './app.js',
  './data.js',
  './quiz.js',
  './illus.js',
  './img/abs-sq.jpg',
  './img/abs.jpg',
  './img/alkyd-sq.jpg',
  './img/alkyd.jpg',
  './img/aramid-sq.jpg',
  './img/aramid.jpg',
  './img/ca-sq.jpg',
  './img/ca.jpg',
  './img/cab-sq.jpg',
  './img/cab.jpg',
  './img/cellophane-sq.jpg',
  './img/cellophane.jpg',
  './img/cn-sq.jpg',
  './img/cn.jpg',
  './img/cp-sq.jpg',
  './img/cp.jpg',
  './img/cr-sq.jpg',
  './img/cr.jpg',
  './img/cs-sq.jpg',
  './img/cs.jpg',
  './img/ep-sq.jpg',
  './img/ep.jpg',
  './img/eps-sq.jpg',
  './img/eps.jpg',
  './img/etfe-sq.jpg',
  './img/etfe.jpg',
  './img/fep-sq.jpg',
  './img/fep.jpg',
  './img/hips-sq.jpg',
  './img/hips.jpg',
  './img/mf-sq.jpg',
  './img/mf.jpg',
  './img/nr-sq.jpg',
  './img/nr.jpg',
  './img/pa6-sq.jpg',
  './img/pa6.jpg',
  './img/pa66-sq.jpg',
  './img/pa66.jpg',
  './img/par-sq.jpg',
  './img/par.jpg',
  './img/pbt-sq.jpg',
  './img/pbt.jpg',
  './img/pc-sq.jpg',
  './img/pc.jpg',
  './img/pctfe-sq.jpg',
  './img/pctfe.jpg',
  './img/pdap-sq.jpg',
  './img/pdap.jpg',
  './img/pe-hd-sq.jpg',
  './img/pe-hd.jpg',
  './img/pe-ld-sq.jpg',
  './img/pe-ld.jpg',
  './img/pe-x-sq.jpg',
  './img/pe-x.jpg',
  './img/peek-sq.jpg',
  './img/peek.jpg',
  './img/pei-sq.jpg',
  './img/pei.jpg',
  './img/pet-sq.jpg',
  './img/pet.jpg',
  './img/pf-sq.jpg',
  './img/pf.jpg',
  './img/pi-sq.jpg',
  './img/pi.jpg',
  './img/pla-sq.jpg',
  './img/pla.jpg',
  './img/pmma-sq.jpg',
  './img/pmma.jpg',
  './img/pom-sq.jpg',
  './img/pom.jpg',
  './img/pp-sq.jpg',
  './img/pp.jpg',
  './img/ppe-sq.jpg',
  './img/ppe.jpg',
  './img/ps-sq.jpg',
  './img/ps.jpg',
  './img/psu-sq.jpg',
  './img/psu.jpg',
  './img/ptfe-sq.jpg',
  './img/ptfe.jpg',
  './img/pur-sq.jpg',
  './img/pur.jpg',
  './img/pvac-sq.jpg',
  './img/pvac.jpg',
  './img/pvc-sq.jpg',
  './img/pvc.jpg',
  './img/san-sq.jpg',
  './img/san.jpg',
  './img/sbr-sq.jpg',
  './img/sbr.jpg',
  './img/si-sq.jpg',
  './img/si.jpg',
  './img/tpe-sq.jpg',
  './img/tpe.jpg',
  './img/tpu-sq.jpg',
  './img/tpu.jpg',
  './img/uf-sq.jpg',
  './img/uf.jpg',
  './img/up-sq.jpg',
  './img/up.jpg',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];
// Hosts that serve files which never change at a given URL (fonts).
const STATIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Delete only this app's old caches; the other games on this origin keep theirs.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(APP + '-') && k !== VERSION && k !== PHOTOS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // Audio/video seeking and anything non-GET go straight through, untouched.
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    // Own files: network first (updates arrive), cache as fallback (opens without signal).
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true, cacheName: VERSION })
          .then(hit => hit || caches.match('./index.html', { cacheName: VERSION })))
    );
  } else if (STATIC_HOSTS.includes(url.hostname)) {
    // Fonts: cache first, the stylesheet for a given URL is stable.
    e.respondWith(
      caches.match(req, { cacheName: VERSION }).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }))
    );
  } else if (url.hostname === 'upload.wikimedia.org') {
    // Photos: cache first, so seen photos open instantly and work offline. Fetched in CORS mode so the
    // cached copy is a normal response (opaque ones would eat phone storage quota).
    e.respondWith(
      caches.open(PHOTOS).then(c => c.match(req.url).then(hit => hit || fetch(req.url, { mode: 'cors', credentials: 'omit' })
        .then(res => {
          if (res.ok) { c.put(req.url, res.clone()).then(() => trimPhotos(c)); }
          return res;
        })
        .catch(() => fetch(req))))
    );
  }
  // Everything else (Wikimedia API, GoatCounter) is not intercepted at all.
});

// Keep the photo cache bounded: drop the oldest entries beyond MAX_PHOTOS.
let trimming = false;
function trimPhotos(c) {
  if (trimming) return; trimming = true;
  c.keys().then(keys => Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_PHOTOS)).map(k => c.delete(k)))).finally(() => { trimming = false; });
}
