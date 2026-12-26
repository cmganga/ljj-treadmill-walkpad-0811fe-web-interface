// ALFA SPORTS offline shell. Increment VERSION for every release.
const VERSION = '2026-12-26-v18';
const ROOT = self.registration.scope;
const PREFIX = 'alfa-ftms:' + ROOT + ':';
const CACHE = PREFIX + VERSION;
const HOME = new URL('index.html', ROOT).href;
const ASSETS = ['index.html','manifest.json','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install', event => {
 event.waitUntil((async()=>{
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
  const shell=await cache.match(HOME);
  if(!shell||!(await shell.text()).includes('name="alfa-pwa-version" content="'+VERSION+'"')){
   await caches.delete(CACHE);throw Error('HTML version does not match the PWA release');
  }
  await self.skipWaiting();
 })());
});
self.addEventListener('activate', event => {
 event.waitUntil((async()=>{
  for(const key of await caches.keys()) {
   if(key.startsWith(PREFIX) && key!==CACHE) {await caches.delete(key);continue;}
   if(key===CACHE) continue;
   // Remove stale app entries only; never delete other projects' caches.
   const old=await caches.open(key);
   for(const request of await old.keys()) {
    if(request.url.startsWith(ROOT)) await old.delete(request);
   }
  }
  await self.clients.claim();
 })());
});
self.addEventListener('fetch', event=>{
 const req=event.request; const url=new URL(req.url);
 if(req.method!=='GET'||!url.href.startsWith(ROOT)) return;
 const rootPath=new URL(ROOT).pathname;
 if(req.mode==='navigate' && (url.pathname===rootPath || url.pathname===new URL(HOME).pathname)) {
  // Versioned shell keeps HTML and offline assets consistent.
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   return (await cache.match(HOME)) || fetch(req);
  })());
 } else if(ASSETS.includes(url.href)) {
  event.respondWith((async()=> (await (await caches.open(CACHE)).match(req)) || fetch(req))());
 }
});
