if(self.location.origin!=="https://life.robertasrudys.com"||self.registration.scope!=="https://life.robertasrudys.com/")throw Error("Invalid origin")
// No fetch handler or offline cache. The calendar remains behind its usual lock.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
  let value
  try{value=event.data?.json()}catch{}
  const base=self.registration.scope
  event.waitUntil(self.registration.showNotification(value?.title||'Life Calendar',{
    body:value?.body||'',tag:value?.tag||'life-week',icon:new URL('./icon-192.png',base).href,
    badge:new URL('./icon-192.png',base).href,renotify:false
  }))
})
self.addEventListener('notificationclick',event=>{
  event.notification.close()
  event.waitUntil((async()=>{
    const base=self.registration.scope
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
    const target=windows.find(w=>w.url.startsWith(base))
    if(target){await target.focus();target.postMessage({type:'calendar-now'});return}
    await self.clients.openWindow(base)
  })())
})
