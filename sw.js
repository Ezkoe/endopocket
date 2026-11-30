/* Cambiare VERSION a ogni modifica dei file precached. Cache isolata per repository. */
'use strict';
const VERSION = '1.0.0-20261130-r1';
const SCOPE = self.registration.scope;
const PREFIX = 'endopocket:' + new URL(SCOPE).pathname + ':';
const CACHE = PREFIX + VERSION;
const ASSETS = ['./','./index.html','./styles.css','./app.js','./core.js','./drug-data.js','./manifest.webmanifest','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  try {
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
  } catch(error) {
    await caches.delete(CACHE);
    throw error;
  }
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(request.mode==='navigate')return await cache.match(new URL('./index.html',SCOPE).href)||fetch(request);
    return await cache.match(request,{ignoreSearch:true})||fetch(request);
  })());
});
self.addEventListener('message',event=>{
  if(event.data?.type==='SKIP_WAITING'){self.skipWaiting();return;}
  if(event.data?.type==='CACHE_STATUS')event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const results=await Promise.all(ASSETS.map(url=>cache.match(url)));
    event.ports[0]?.postMessage({type:'CACHE_STATUS',ready:results.every(Boolean),version:VERSION});
  })());
});
