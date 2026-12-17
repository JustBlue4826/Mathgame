// Offline support: always try the network first (so updates show up
// right away), and fall back to the last copy we saw when offline.
const CACHE = "mathgame-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
    if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) {
        return;
    }
    e.respondWith(
        fetch(e.request)
            .then((resp) => {
                if (resp.ok) {
                    const copy = resp.clone();
                    caches.open(CACHE).then((c) => c.put(e.request, copy));
                }
                return resp;
            })
            .catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
});
