const CACHE_NAME='studysphere-offline-v4';
const APP_SHELL=['/','/index.html','/manifest.webmanifest','/offline.html','/studysphere-icon.svg','/studysphere-mascot.svg'];
const EXTERNAL_ASSETS=new Set(['images.unsplash.com','fonts.googleapis.com','fonts.gstatic.com']);

self.addEventListener('install',event=>{
 event.waitUntil(
  caches.open(CACHE_NAME)
   .then(cache=>cache.addAll(APP_SHELL))
   .then(()=>self.skipWaiting())
 );
});

self.addEventListener('activate',event=>{
 event.waitUntil(
  caches.keys()
   .then(keys=>Promise.all(keys.filter(key=>key.startsWith('studysphere-offline-')&&key!==CACHE_NAME).map(key=>caches.delete(key))))
   .then(()=>self.clients.claim())
 );
});

self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const sameOrigin=url.origin===self.location.origin;
 if(!sameOrigin&&!EXTERNAL_ASSETS.has(url.hostname))return;

 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request);
    if(response.ok){
     const cache=await caches.open(CACHE_NAME);
     await cache.put('/index.html',response.clone());
    }
    return response;
   }catch{
    return await caches.match('/index.html')||await caches.match('/offline.html');
   }
  })());
  return;
 }

 const cachePromise=caches.open(CACHE_NAME);
 const refreshPromise=cachePromise.then(cache=>fetch(request).then(async response=>{
  if(response.ok||response.type==='opaque')await cache.put(request,response.clone());
  return response;
 }));
 event.waitUntil(refreshPromise.then(()=>undefined).catch(()=>undefined));
 event.respondWith(cachePromise.then(cache=>cache.match(request)).then(cached=>cached||refreshPromise));
});

self.addEventListener('message',event=>{
 if(event.data==='SKIP_WAITING')self.skipWaiting();
});
