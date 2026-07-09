/* Synapse — best-effort offline cache.
   Serves the app offline on a SECOND visit WHEN SERVED OVER http(s). Service workers
   do not run on file://, so double-clicking index.html is unaffected by this file.

   Strategy:
   - Same-origin app files (index.html, course.js, …): NETWORK-FIRST, so you always get
     the latest version online and a cached copy when offline. (Cache-first here would
     pin a stale app until the cache was manually cleared.)
   - Cross-origin CDN assets (fonts, CodeMirror, the Pyodide loader): CACHE-FIRST, since
     they live at versioned/immutable URLs.

   Note: Pyodide's package wheels are fetched inside a Web Worker and may bypass the
   service worker, so full offline Python still requires vendoring Pyodide locally. */
const CACHE = "synapse-runtime-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const sameOrigin = new URL(req.url).origin === self.location.origin;

  if (sameOrigin) {
    // network-first: fresh app when online, cached fallback when offline
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) { const clone = res.clone(); caches.open(CACHE).then((c) => c.put(req, clone)).catch(() => {}); }
        return res;
      }).catch(() => caches.match(req))
    );
  } else {
    // cache-first for immutable CDN assets
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) { const clone = res.clone(); caches.open(CACHE).then((c) => c.put(req, clone)).catch(() => {}); }
        return res;
      }))
    );
  }
});
