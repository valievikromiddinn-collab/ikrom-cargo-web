importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyBmcRiYFl2G3P3rsqfvmXx4BqsjZivjqRk",authDomain:"ikrom-cargo.firebaseapp.com",projectId:"ikrom-cargo",storageBucket:"ikrom-cargo.firebasestorage.app",messagingSenderId:"815115653950",appId:"1:815115653950:web:047242457410a1488e126f"});
const messaging=firebase.messaging();
const PAGE="panel-6f7757b731.html";
messaging.onBackgroundMessage(p=>{
  try{if(self.navigator&&navigator.setAppBadge)navigator.setAppBadge(1)}catch(e){}
  if(p.notification)return; /* FCM худаш нишон медиҳад */
  const d=p.data||{};
  return self.registration.showNotification(d.title||"IKROM CARGO",{body:d.body||"",icon:"icon-192.png",data:{page:d.page||""}});
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{
    for(const c of l){if(c.url.indexOf(PAGE)>-1&&"focus" in c)return c.focus()}
    return clients.openWindow("./"+PAGE);
  }));
});
