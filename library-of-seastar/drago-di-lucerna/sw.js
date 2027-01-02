const key='seastar-lucerna-v1';
const files=['./','./index.html', ...[1,2,3,4].map(n=>'pagina-'+n+'.webp')];
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
  const url=new URL(e.request.url);
  url.search='';
  if(files.some(f=>new URL(f,self.location).href===url.href))
    e.respondWith(fetch(e.request).catch(()=>caches.match(url.href,{cacheName:key})));
};
