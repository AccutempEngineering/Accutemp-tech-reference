/* Topic request box for the Accutemp field tools.
   Adds a compact "Missing something? Request a topic" box at the bottom of each field page.
   When a search (3+ characters) finds nothing in any section, it shows a 1-tap "Request this topic"
   button in the empty results and quietly logs the missed search.
   Requests go to a small Cloudflare Worker. Nothing here is required for the pages to work:
   offline or failed sends never break search, and missed-search logging fails silently.
   The Pricebook (estimator/) is internal only and never loads this file. */
(function () {
  "use strict";
  if (typeof document === "undefined" || typeof window === "undefined") return;

  var ENDPOINT = "https://accutemp-ref-requests.accutemp-ref.workers.dev";
  var MIN = 3, DEBOUNCE_MS = 2000;
  var SENT = "Sent. Thanks, we will look into adding it.";
  var OFFLINE = "You are offline right now. Try again when you have signal.";
  var FAILED = "Could not send right now. Try again in a minute.";
  var SHORT = "Type at least 2 characters.";

  var script = document.currentScript;
  var ROOT = script && script.src ? new URL("./", script.src).href : location.href;
  var rootPath = new URL(ROOT).pathname;
  var rel = location.pathname.indexOf(rootPath) === 0 ? location.pathname.slice(rootPath.length) : "";
  var dir = rel.split("/")[0].replace(/index\.html$/, "");
  var SECTION = { "": "ref", faultcodes: "fault", startup: "startup", serial: "serial", supplyfinder: "supply" }[dir];
  if (!SECTION) return; // unknown page (never the Pricebook)
  var LABEL = { ref: "Tech Reference", fault: "Fault Codes", startup: "Start-up", serial: "Serial Decoder", supply: "Supply Finder" }[SECTION];
  var LOCAL = location.hostname === "localhost" || location.hostname === "127.0.0.1";

  function clean(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function post(path, data) {
    if (navigator.onLine === false) return Promise.reject(new Error("offline"));
    try {
      return fetch(ENDPOINT + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        keepalive: true,
        credentials: "omit",
        cache: "no-store",
        mode: "cors"
      }).then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r; });
    } catch (e) {
      return Promise.reject(e);
    }
  }

  function sendRequest(topic, query) {
    topic = clean(topic).slice(0, 300);
    if (topic.length < 2) return Promise.reject(new Error("short"));
    if (navigator.onLine === false) return Promise.reject(new Error("offline"));
    if (LOCAL) return Promise.resolve(); // local test runs never write to production storage
    return post("/request", { topic: topic, section: LABEL, query: clean(query).slice(0, 300), page: location.pathname });
  }

  // ---------- styles (same on every page) ----------
  var CSS = ".rb-box{max-width:760px;margin:18px auto 24px;padding:0 14px;box-sizing:border-box;font-size:14px}" +
    ".rb-box details{background:#f4f6f8;border:1px solid #c8c8c8;border-radius:10px;padding:0 12px}" +
    ".rb-box summary{cursor:pointer;font-weight:600;color:#14324f;padding:11px 0;min-height:44px;box-sizing:border-box;display:flex;align-items:center}" +
    ".rb-form{display:flex;gap:8px;flex-wrap:wrap;padding:2px 0 10px}" +
    ".rb-form input{flex:1 1 200px;min-width:0;font:inherit;font-size:16px;padding:10px 12px;border:1px solid #9aa7b3;border-radius:8px;background:#fff;box-sizing:border-box;min-height:44px}" +
    ".rb-form button,.rb-send{font:inherit;font-size:15px;font-weight:700;padding:10px 14px;border:0;border-radius:8px;background:#14324f;color:#fff;min-height:44px;cursor:pointer}" +
    ".rb-form button[disabled],.rb-send[disabled]{opacity:.6;cursor:default}" +
    ".rb-status{font-size:14px;margin:0 0 10px;color:#1d6b3c;min-height:0}" +
    ".rb-status:empty{display:none}" +
    ".rb-status.rb-warn{color:#8a1c13}" +
    ".rb-inline{background:#fff8e6;border:1px solid #e2c77a;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:14px;color:#222}" +
    ".rb-inline .rb-msg{display:block;margin:0 0 8px;font-weight:600}" +
    ".rb-inline .rb-status{margin:8px 0 0}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  // ---------- bottom box ----------
  function addBottomBox() {
    if (document.querySelector(".rb-box")) return;
    var box = document.createElement("div");
    box.className = "rb-box";
    box.innerHTML = '<details><summary>Missing something? Request a topic</summary>' +
      '<form class="rb-form"><input type="text" maxlength="300" autocomplete="off" aria-label="Topic to add" placeholder="Unit model, fault code, or topic to add...">' +
      '<button type="submit">Submit</button></form>' +
      '<p class="rb-status" role="status" aria-live="polite"></p></details>';
    document.body.appendChild(box);
    var form = box.querySelector("form"), inp = box.querySelector("input"), btn = box.querySelector("button"), status = box.querySelector(".rb-status");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var topic = clean(inp.value);
      status.className = "rb-status";
      if (topic.length < 2) { status.classList.add("rb-warn"); status.textContent = SHORT; return; }
      btn.disabled = true;
      status.textContent = "Sending...";
      sendRequest(topic, "").then(function () {
        status.textContent = SENT; inp.value = "";
      }).catch(function (e) {
        status.classList.add("rb-warn");
        status.textContent = (navigator.onLine === false || (e && e.message === "offline")) ? OFFLINE : FAILED;
      }).then(function () { btn.disabled = false; });
    });
  }

  // ---------- zero-result detection ----------
  // Returns { q, anchor } when the current search found nothing anywhere, else null.
  function visible(el) { return !!el && !el.classList.contains("hide") && el.offsetParent !== null; }
  function zeroState() {
    var q, xs, anchor;
    if (SECTION === "ref") {
      q = document.getElementById("q");
      var main = document.getElementById("main");
      if (!q || !main) return null;
      var text = clean(q.value);
      if (text.length < MIN) return null;
      var empty = main.querySelector(":scope > .empty");
      if (!empty) return null; // cards matched, or no search results shown
      xs = main.querySelector(":scope > .xs-results");
      if (!xs || xs.getAttribute("data-q") !== q.value.trim()) return null; // other sections still searching
      if (!xs.querySelector(".xs-empty")) return null; // found in another section
      return { q: text, anchor: xs, where: "after" };
    }
    if (SECTION === "supply") {
      q = document.getElementById("q");
      var none = document.getElementById("empty");
      xs = document.getElementById("xs-out");
      if (!q || !none || !xs) return null;
      var s = clean(q.value);
      if (s.length < MIN) return null;
      if (!visible(none)) return null; // a supply house matched
      var res = xs.querySelector(".xs-results");
      if (!res || !res.querySelector(".xs-empty")) return null; // other sections still searching or matched
      return { q: s, anchor: xs, where: "append" };
    }
    // Fault Codes, Start-up, Serial Decoder: the "Search all sections" box
    q = document.getElementById("xs-q");
    xs = document.getElementById("xs-out");
    if (!q || !xs) return null;
    var t = clean(q.value);
    if (t.length < MIN) return null;
    var e = xs.querySelector(".xs-empty");
    if (!e || xs.querySelector(".xs-hit")) return null;
    return { q: t, anchor: xs.querySelector(".xs-results") || xs, where: "append" };
  }

  function inlineFor(anchor) {
    var n = anchor.nextElementSibling;
    if (n && n.classList.contains("rb-inline")) return n;
    var c = anchor.querySelector(":scope > .rb-inline");
    return c || null;
  }

  function showInline(z) {
    var host = z.anchor;
    var existing = inlineFor(host);
    if (existing) {
      if (existing.getAttribute("data-q") === z.q) return;
      existing.parentNode.removeChild(existing);
    }
    var box = document.createElement("div");
    box.className = "rb-inline";
    box.setAttribute("data-q", z.q);
    box.innerHTML = '<span class="rb-msg">Not in the reference yet. Want us to add it?</span>' +
      '<button type="button" class="rb-send">Request this topic</button>' +
      '<p class="rb-status" role="status" aria-live="polite"></p>';
    if (z.where === "after") host.parentNode.insertBefore(box, host.nextSibling); else host.appendChild(box);
    var btn = box.querySelector(".rb-send"), status = box.querySelector(".rb-status");
    btn.addEventListener("click", function () {
      btn.disabled = true;
      status.className = "rb-status";
      status.textContent = "Sending...";
      sendRequest(z.q, z.q).then(function () {
        status.textContent = SENT;
      }).catch(function (e) {
        btn.disabled = false;
        status.classList.add("rb-warn");
        status.textContent = (navigator.onLine === false || (e && e.message === "offline")) ? OFFLINE : FAILED;
      });
    });
  }

  function hideInline() {
    [].forEach.call(document.querySelectorAll(".rb-inline"), function (n) { n.parentNode.removeChild(n); });
  }

  // ---------- missed search logging ----------
  var missTimer = null;
  function logged(key) { try { return sessionStorage.getItem("rb-miss:" + key) === "1"; } catch (e) { return false; } }
  function markLogged(key) { try { sessionStorage.setItem("rb-miss:" + key, "1"); } catch (e) {} }
  function scheduleMiss(q) {
    clearTimeout(missTimer);
    if (LOCAL) return; // never log from local test runs
    missTimer = setTimeout(function () {
      var z = zeroState();
      if (!z || z.q !== q) return;
      var key = q.toLowerCase();
      if (logged(key)) return;
      markLogged(key);
      post("/miss", { query: q.slice(0, 120), section: LABEL, page: location.pathname }).catch(function () {});
    }, DEBOUNCE_MS);
  }

  var lastQ = null;
  function check() {
    var z = zeroState();
    if (!z) { hideInline(); lastQ = null; clearTimeout(missTimer); return; }
    showInline(z);
    if (z.q !== lastQ) { lastQ = z.q; scheduleMiss(z.q); }
  }

  function start() {
    addBottomBox();
    var pending = false;
    function later() {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; try { check(); } catch (e) {} }, 250);
    }
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    document.addEventListener("input", later, true);
    document.addEventListener("change", later, true);
    later();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
