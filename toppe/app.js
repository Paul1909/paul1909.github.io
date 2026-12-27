// The game itself is in index.html. This file only sets up the offline copy.
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
// A page from before v14 (half-updated site) has no game inside: load the current one.
if(!document.querySelector('script:not([src])'))setTimeout(()=>location.reload(),4000);
