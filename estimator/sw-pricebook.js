/* Accutemp Pricebook offline copy. Scoped to /estimator/ only.
   Cache first: a saved copy opens right away, with or without signal.
   A background fetch then saves the newest copy for the next open.
   The field reference (sw-ref.js) and the supply finder (supplyfinder/sw.js)
   are separate and are left alone.
   Bump VERSION when this file's caching rules change. */
var VERSION = "accutemp-pricebook-v4";
var CORE = ["./", "index.html", "app.js", "settings.js", "styles.css", "../toollinks.css", "../toollinks.js", "jspdf.umd.min.js",
  "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      return fetch(u, { cache: "no-cache" }).then(function (r) { if (r.ok) return c.put(u, r); });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("accutemp-pricebook-") === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var scope = new URL(self.registration.scope);
  if (url.origin !== location.origin || url.pathname.indexOf(scope.pathname) !== 0) return;
  var isNav = req.mode === "navigate";
  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (!hit && isNav) return c.match("index.html").then(function (x) { return x || fetchAndStore(c, req); });
      var update = fetchAndStore(c, req);
      if (hit) { e.waitUntil(update.catch(function () {})); return hit; }
      return update;
    });
  }).catch(function () {
    return new Response("Offline and the Pricebook was not saved yet. Open it once with signal.", { status: 503, headers: { "Content-Type": "text/plain" } });
  }));
});

function fetchAndStore(c, req) {
  return fetch(req).then(function (res) {
    if (res && res.ok && res.type !== "opaque") c.put(req.mode === "navigate" ? "index.html" : req, res.clone());
    return res;
  });
}
