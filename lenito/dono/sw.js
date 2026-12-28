var CACHE='lenito-web-v4';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(
  caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));})
  .then(function(){return self.clients.claim();})
  .then(function(){return self.clients.matchAll({type:'window'});})
  .then(function(cs){cs.forEach(function(c){try{c.navigate(c.url);}catch(err){}});})
);});
self.addEventListener('fetch',function(e){
  var url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
