const V='offtube-v1',ARQ=['./','index.html','jogos.js','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/receber')){
    e.respondWith((async()=>{
      const d=await e.request.formData(),cx=await caches.open('recebidos'),id=Date.now();
      const arqs=d.getAll('videos');
      for(let i=0;i<arqs.length;i++)await cx.put('video-'+id+'-'+i,new Response(arqs[i],{headers:{'x-nome':encodeURIComponent(arqs[i].name)}}));
      const t=[d.get('url'),d.get('text')].filter(Boolean).join(' ');
      if(t)await cx.put('link-'+id,new Response(t));
      return Response.redirect('./',303);
    })());
  }else if(e.request.method==='GET'){
    e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})));
  }
});
