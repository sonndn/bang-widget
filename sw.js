// Service worker tối giản: lưu sẵn khung trang để mở được khi mạng chập chờn; số liệu luôn lấy mới.
const KHO = "bang-widget-v1";
self.addEventListener("install", (e) => e.waitUntil(caches.open(KHO).then((c) => c.addAll(["./", "index.html", "manifest.webmanifest", "icon-192.png"])).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(KHO).then((k) => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
