const CACHE_NAME='studysphere-offline-v3';
const APP_SHELL=['/','/index.html','/manifest.webmanifest','/offline.html','/studysphere-icon.svg'];
const EXTERNAL_ASSETS=['images.unsplash.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('studysphere-offline-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin&&!EXTERNAL_ASSETS.includes(url.hostname))return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put('/index.html',copy))}return response}).catch(async()=>await caches.match('/index.html')||await caches.match('/offline.html')));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>{
  const network=fetch(request).then(response=>{if(response.ok||response.type==='opaque'){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy))}return response});
  return cached||network;
 }));
});
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting()});