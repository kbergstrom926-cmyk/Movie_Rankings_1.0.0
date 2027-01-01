// Offline support. Bump VERSION whenever you upload a new index.html.
const VERSION = "mr-4.4.1", LIBS = "mr-libs";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png", "/apple-touch-icon-precomposed.png", "/privacy.html"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== LIBS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const saved = req => caches.match(req).then(r => r || caches.match("/index.html"));

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/")) {
    // these files never change for a given version, so keep them on the phone
    e.respondWith(caches.open(LIBS).then(c => c.match(req.url).then(hit => hit || fetch(req).then(r => { if (r.ok && r.type === "cors") c.put(req.url, r.clone()); return r; }))));
    return;
  }
  if (url.pathname === "/reminders.txt") return; // always read fresh
  if (url.origin !== location.origin) return; // film info and your account always go to the network
  if (req.mode === "navigate") {
    // pages: newest version first, but on a weak signal use the saved copy instead of a blank screen
    const net = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(Promise.race([net.catch(() => null), new Promise(r => setTimeout(r, 3000, null))]).then(r => r || saved(req)).then(r => r || net));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});

// reminders: show the message, and open the right page when it's tapped
self.addEventListener("push", e => {
  let m = {}; try { m = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(m.title || "My Movie Rankings", { body: m.body || "", icon: "/icon-192.png", tag: m.tag || "note", data: { go: m.go || "" } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close(); const go = (e.notification.data || {}).go || "";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(a => { if (!a.length) return self.clients.openWindow("/?go=" + go); a[0].postMessage({ go }); return a[0].focus(); }));
});
