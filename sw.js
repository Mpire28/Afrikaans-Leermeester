const CACHE='afrikaans-leermeester-v9';
const FILES=['./','./index.html','./styles.css','./app.js','./curriculum.js','./lessons.js','./progressive-reading.js','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('afrikaans-leermeester-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  const isAppFile=url.origin===self.location.origin&&(/\.(html|css|js|webmanifest|svg|json|mp3)$/.test(url.pathname)||event.request.mode==='navigate');
  if(!isAppFile)return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(event.request,{cache:'no-store'});
      if(response&&response.ok){
        const cache=await caches.open(CACHE);
        cache.put(event.request,response.clone());
      }
      return response;
    }catch(error){
      const cached=await caches.match(event.request);
      return cached||caches.match('./index.html');
    }
  })());
});