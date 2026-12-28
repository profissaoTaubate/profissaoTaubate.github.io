var CACHE='lenito-web-v3';
var ARQUIVOS=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARQUIVOS);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return k!==CACHE?caches.delete(k):null;}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return; /* nuvem sempre rede */
  e.respondWith(fetch(e.request).then(function(r){
    var copia=r.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copia);});
    return r;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
