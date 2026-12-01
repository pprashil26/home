const CACHE='life-home-v1.0.2-startup-recovery';
const ASSETS=['./','./index.html','./styles-v101.css','./app-v101.js','./life-home-db-v101.js','./life-home-default-tasks-v1.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))) });
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('life-home-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.mode==='navigate'){event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));return response}).catch(()=>caches.match('./index.html')));return;}
  event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{if(response.ok&&request.method==='GET'){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}return response;}).catch(()=>caches.match(request)));
});
self.addEventListener('message',event=>{if(event.data==='VERSION')event.source?.postMessage({type:'VERSION',version:CACHE})});
