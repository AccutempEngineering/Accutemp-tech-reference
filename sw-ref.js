/* Accutemp Field Reference offline support.
   Network first: when there is signal, techs always get the newest cards.
   No signal: the last copy saved on the phone is used.
   Bump VERSION when this file's caching rules change. The supplyfinder/ page and the estimator/ page are separate and are left alone. */
var VERSION = "accutemp-ref-v39";
var CORE = ["./", "index.html", "app.js", "styles.css", "toollinks.css", "toollinks.js", "reqbox.js", "cards.js", "sitesearch.js", "supplyfinder/", "app.webmanifest",
  "app-icon-180.png", "app-icon-192.png", "app-icon-512.png",
  "refs/capacitor-load-test-guide.jpg", "refs/emerson-compressor-not-running-flowchart.jpg",
  "serial/", "serial/index.html", "serial/serial.js",
  "faultcodes/", "faultcodes/index.html", "faultcodes/lookup.js",
  "faultcodes/data/yaskawa-z1000.js", "faultcodes/data/abb-ach580.js", "faultcodes/data/danfoss-fc102.js",
  "faultcodes/data/honeywell-s8610u.js", "faultcodes/data/honeywell-s8600.js", "faultcodes/data/honeywell-sv9510.js",
  "faultcodes/data/honeywell-s9200u.js",
  "faultcodes/data/mitsubishi-citymulti-y.js", "faultcodes/data/mitsubishi-citymulti-r2.js",
  "faultcodes/data/mitsubishi-pumy.js", "faultcodes/data/mitsubishi-pqhy-pqry.js",
  "faultcodes/data/mitsubishi-puhy-hp.js", "faultcodes/data/mitsubishi-pury-hp.js",
  "faultcodes/data/carrier-systemvu-lc.js", "faultcodes/data/lennox-prodigy-m3.js",
  "faultcodes/data/trane-reliatel-rtrm.js", "faultcodes/data/trane-symbio-700-precedent.js",
  "faultcodes/data/captiveaire-hmi.js", "faultcodes/data/captiveaire-mua-direct-fired.js", "faultcodes/data/carrier-comfortlink-hc.js",
  "faultcodes/data/daikin-rebel-microtech.js", "faultcodes/data/aaon-vccx2.js", "faultcodes/data/rheem-r962v.js", "faultcodes/data/mitsubishi-pka-puy-ak36nl.js", "faultcodes/data/modine-dfp.js", "faultcodes/data/icp-rgv072.js",
  "startup/", "startup/index.html", "startup/startup.js",
  "startup/data/mitsubishi-citymulti.js", "startup/data/carrier-systemvu-lc.js",
  "startup/data/captiveaire-hmi.js", "startup/data/trane-symbio-700.js",
  "startup/data/captiveaire-mua-df.js", "startup/data/trane-reliatel-precedent.js",
  "startup/data/carrier-comfortlink-hc.js",
  "startup/data/daikin-rebel-dps.js", "startup/data/aaon-rn-series.js", "startup/data/rheem-r962v.js", "startup/data/mitsubishi-pka-puy-ak36nl.js", "startup/data/york-nc180.js", "startup/data/daikin-rebel-applied.js", "startup/data/trane-symbio-800-intellipak.js", "startup/data/captiveaire-paragon.js",
  "faultcodes/data/daikin-rebel-applied.js", "faultcodes/data/trane-symbio-800-intellipak.js", "faultcodes/data/captiveaire-paragon.js", "startup/data/modine-dfp.js", "startup/data/icp-rgv072.js", "startup/data/lennox-prodigy-m3.js", "faultcodes/data/mitsubishi-tpefy-ma144a.js", "faultcodes/data/cleaver-brooks-cb-le.js", "faultcodes/data/honeywell-7800.js", "faultcodes/data/yaskawa-hv600-bypass.js", "faultcodes/data/trane-cgam.js"];
/* Tool pages under this scope that are saved by their own address, so they open offline. */
var TOOL_PAGES = ["serial", "faultcodes", "startup"];
var TIMEOUT_MS = 5000;

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      return fetch(u, { cache: "no-cache" }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("accutemp-ref-") === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function validCards(text) {
  try { JSON.parse(text.slice(text.indexOf("=") + 1).trim().replace(/;\s*$/, "")); return true; } catch (e) { return false; }
}

function fromNetwork(req) {
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(new Error("timeout")); }, TIMEOUT_MS);
    fetch(req, { cache: "no-cache" }).then(function (r) { clearTimeout(t); resolve(r); }, function (err) { clearTimeout(t); reject(err); });
  });
}

function toolPage(url, scope) {
  for (var i = 0; i < TOOL_PAGES.length; i++) {
    var p = scope.pathname + TOOL_PAGES[i];
    if (url.pathname === p || url.pathname === p + "/" || url.pathname === p + "/index.html") return TOOL_PAGES[i] + "/";
  }
  return null;
}

function cached(req, isNav, tool) {
  return caches.open(VERSION).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (m) {
      if (m || !isNav) return m;
      if (tool) return c.match(tool).then(function (x) { return x || c.match(tool + "index.html"); });
      return c.match("index.html").then(function (x) { return x || c.match("./"); });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var scope = new URL(self.registration.scope);
  if (url.origin !== location.origin || url.pathname.indexOf(scope.pathname) !== 0) return;
  // The supply finder handles its own pages. Its page HTML is still saved here (not for page loads)
  // so cross-section search can read the supply house list offline.
  var supplyData = url.pathname === scope.pathname + "supplyfinder/" || url.pathname === scope.pathname + "supplyfinder/index.html";
  if (url.pathname.indexOf(scope.pathname + "supplyfinder/") === 0 && !(supplyData && req.mode !== "navigate")) return;
  var estimatorPath = scope.pathname + "estimator";
  if (url.pathname === estimatorPath || url.pathname.indexOf(estimatorPath + "/") === 0) return; // quote estimator is a separate page
  var isNav = req.mode === "navigate";
  var tool = isNav ? toolPage(url, scope) : null;
  var isCards = /\/cards\.js$/.test(url.pathname);
  e.respondWith(fromNetwork(req).then(function (res) {
    if (!res || !res.ok || res.type === "opaque") return res;
    if (isCards) {
      return res.clone().text().then(function (txt) {
        if (!validCards(txt)) {
          // A broken edit was pushed: keep using the last good copy if we have one.
          return cached(req, false).then(function (m) { return m || res; });
        }
        return caches.open(VERSION).then(function (c) { c.put(req, res.clone()); return res; });
      });
    }
    var copy = res.clone();
    caches.open(VERSION).then(function (c) { c.put(tool ? tool : (isNav ? "index.html" : req), copy); });
    return res;
  }).catch(function () {
    return cached(req, isNav, tool).then(function (m) {
      return m || new Response("Offline and this item was not saved yet.", { status: 503, headers: { "Content-Type": "text/plain" } });
    });
  }));
});
