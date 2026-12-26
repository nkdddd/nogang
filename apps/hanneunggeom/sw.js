// 오프라인에서도 열리게: 먼저 인터넷에서 받고, 안 되면 저장해 둔 것을 씀
const C = "hk-sim-v13";
const FILES = ["./", "index.html", "app.js", "data.js", "extra.js", "firebase.js", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.includes("/apps/hanneunggeom/")) return;
  e.respondWith(fetch(new Request(u.href, { cache: "no-cache" })).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
