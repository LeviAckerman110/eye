const CACHE='driver-safety-shell-v3';
const CORE=[
 './','./index.html','./manifest.json',
 './assets/icon.svg','./assets/icon-180.png',
 './assets/icon-192.png','./assets/icon-512.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(CORE);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()){
  if(key!==CACHE) await caches.delete(key);
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cached=await caches.match(req);
  if(cached)return cached;
  try{
   const response=await fetch(req);
   if(response.ok){
    const cache=await caches.open(CACHE);
    await cache.put(req,response.clone());
   }
   return response;
  }catch{return Response.error();}
 })());
});
