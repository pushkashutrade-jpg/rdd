const prefix='rd-shell:'+self.registration.scope+':';
const version=prefix+'2.1.0-r11';
const files=['Archivo.ttf','index.html','app.js','dashboard.js','money.js','dark.js','training.js','start.js','style.css','motion.css','motion.js','storage.js','manifest.webmanifest','rd-silver.jpg','apple-touch-icon-202.png','rd-silver-192.png','rd-silver-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()){
    if((key.startsWith(prefix)&&key!==version)||key==='rd-2-shell-2:'+self.registration.scope)await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
  const path=request.url.slice(self.registration.scope.length).split('?')[0]||'index.html';
  if(!files.includes(path))return;
  event.respondWith(caches.open(version).then(async cache=>(await cache.match(path))||fetch(request)));
});
