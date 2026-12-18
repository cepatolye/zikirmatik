const C='zikirmatik-v1';
const F=['./','index.html','manifest.webmanifest','fonts/fonts.css','icons/icon-192.png','icons/icon-512.png',
'fonts/amiri-arabic-400-normal.woff2','fonts/amiri-arabic-700-normal.woff2','fonts/amiri-latin-400-normal.woff2','fonts/amiri-latin-ext-400-normal.woff2',
'fonts/fraunces-latin-500-normal.woff2','fonts/fraunces-latin-ext-500-normal.woff2','fonts/manrope-latin-400-normal.woff2','fonts/manrope-latin-ext-400-normal.woff2','fonts/manrope-latin-600-normal.woff2','fonts/manrope-latin-ext-600-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match('index.html'))))});
