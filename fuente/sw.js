// Abre siempre desde la copia guardada, así funciona sin internet. VERSION cambia sola al construir.
const PRE='micasacredito-',CACHE=PRE+'__VERSION__',ARCH=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCH.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// El dominio puede tener otras apps: solo se borran cachés de esta.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!=CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(r.mode=='navigate'?'./':r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
