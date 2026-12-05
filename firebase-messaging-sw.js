/* IKROM CARGO — Web Push service worker (Firebase Cloud Messaging) */
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBmcRiYFl2G3P3rsqfvmXx4BqsjZivjqRk",
  authDomain: "ikrom-cargo.firebaseapp.com",
  projectId: "ikrom-cargo",
  storageBucket: "ikrom-cargo.firebasestorage.app",
  messagingSenderId: "815115653950",
  appId: "1:815115653950:web:047242457410a1488e126f"
});

const messaging = firebase.messaging();

// Хабарҳои "data-only": худамон нишон медиҳем. Хабарҳои "notification"-ро Firebase худаш нишон медиҳад.
/* ===== Нишони сурх (badge) дар болои нишони барнома ===== */
async function bumpBadge() {
  try {
    const c = await caches.open("ikrom-badge");
    const r = await c.match("count");
    const n = (r ? parseInt(await r.text(), 10) || 0 : 0) + 1;
    await c.put("count", new Response(String(n)));
    if (self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
  } catch (e) {}
}
self.addEventListener("push", (event) => { event.waitUntil(bumpBadge()); });

messaging.onBackgroundMessage((payload) => {
  if (payload.notification) return;
  const d = payload.data || {};
  return self.registration.showNotification(d.title || "IKROM CARGO", {
    body: d.body || "",
    icon: "icon-192.png",
    data: d
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.indexOf(self.registration.scope) === 0 && "focus" in c) return c.focus();
      }
      return self.clients.openWindow(self.registration.scope);
    })
  );
});
