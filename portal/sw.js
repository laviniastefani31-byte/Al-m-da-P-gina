self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let data={};try{data=event.data?.json()||{}}catch{}
 event.waitUntil(self.registration.showNotification(data.title||'Além da Página 🧡',{body:data.body||'Tem novidade no clube!',icon:'./aura-icon-192.png',badge:'./aura-icon-192.png',tag:typeof data.tag==='string'?data.tag:'alem-da-pagina-motivacao',data:{url:self.registration.scope}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});const existing=list.find(c=>c.url.startsWith(self.registration.scope));if(existing)return existing.focus();return self.clients.openWindow(self.registration.scope)})());
});