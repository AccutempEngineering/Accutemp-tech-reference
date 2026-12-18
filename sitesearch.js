/* Cross-section search for the Accutemp field tools.
   One search box searches Tech Reference cards, Fault Codes lists, Start-up checklists,
   Serial Decoder formats and Supply Finder locations, so a tech on any tab can find info
   that lives on another tab.
   Usage:
     Tech Reference (index.html): the existing #q box keeps its card results; matches from the
       other sections are added underneath, grouped by section.
     Fault Codes, Start-up, Serial Decoder, Supply Finder: a "Search all sections" box is added
       under the Tools row. Add ?all=<words> to any of these pages to open it with a search.
   Each result links straight to that entry: index.html#<card id>, faultcodes/?list=<id>[&code=<code>],
   startup/?list=<id>, serial/?brand=<id>, supplyfinder/?q=<name>.
   The Pricebook is internal only and is never loaded or searched here.
   Data files are read from the pages that already list them, so new lists are picked up automatically. */
(function (root) {
  "use strict";

  var SECTIONS = [
    { id: "ref", label: "Tech Reference" },
    { id: "fault", label: "Fault Codes" },
    { id: "startup", label: "Start-up" },
    { id: "serial", label: "Serial Decoder" },
    { id: "supply", label: "Supply Finder" }
  ];
  var SHOW = 6; // results shown per section before "Show more"

  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function stripTags(h) {
    return String(h == null ? "" : h).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#\d+;|&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function countOcc(hay, needle) { var c = 0, i = 0; while ((i = hay.indexOf(needle, i)) !== -1) { c++; i += needle.length; if (c > 20) break; } return c; }

  function prep(item) {
    item.nTitle = norm(item.title); item.cTitle = item.nTitle.replace(/ /g, "");
    item.nMeta = norm(item.meta); item.cMeta = item.nMeta.replace(/ /g, "");
    item.body = String(item.body || "").replace(/\s+/g, " ");
    item.nBody = norm(item.body); item.cBody = item.nBody.replace(/ /g, "");
    return item;
  }

  // Same scoring as the Tech Reference search: every word must match; title hits rank highest.
  function score(item, toks) {
    var total = 0;
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], s = 0;
      var joined = t.length >= 5 || /\d/.test(t);
      if (item.nTitle.indexOf(t) !== -1 || (joined && item.cTitle.indexOf(t) !== -1)) {
        s += (" " + item.nTitle).indexOf(" " + t) !== -1 ? 100 : 70;
      }
      if (item.nMeta.indexOf(t) !== -1 || (joined && item.cMeta.indexOf(t) !== -1)) s += 15;
      var occ = countOcc(item.nBody, t);
      if (occ) s += 10 + Math.min(occ, 10);
      else if (joined && item.cBody.indexOf(t) !== -1) s += 8;
      if (!s) return 0;
      total += s;
    }
    return toks.length ? total : 0;
  }

  // ---------- building the index from each section's data ----------
  function cardBody(card, htmlText) {
    var out = [];
    (card.content || []).forEach(function (n) { if (!n.id && n.html != null) out.push(htmlText(n.html)); });
    if (card.intro) out.push(htmlText(card.intro));
    (card.rows || []).forEach(function (r) { out.push(htmlText(r[0]) + " " + htmlText(r[1])); });
    if (card.tip) out.push(htmlText(card.tip));
    (card.quickCheck || []).forEach(function (q) { out.push(typeof q === "string" ? htmlText(q) : htmlText(q.label || "") + " " + htmlText(q.text || "")); });
    return out.join(" ");
  }
  function refItems(data, base, htmlText) {
    htmlText = htmlText || stripTags;
    var out = [];
    if (!data || !data.tabs) return out;
    var chips = {};
    (data.chips || []).forEach(function (c) { chips[c.tag] = c.label; });
    function walk(nodes, tab, parents) {
      (nodes || []).forEach(function (n) {
        if (!n.id) return;
        var crumb = [tab.label].concat(parents.map(function (p) { return htmlText(p.title); }));
        out.push(prep({
          section: "ref", title: htmlText(n.title), crumb: crumb.join(" > "),
          meta: crumb.join(" ") + " " + (n.tags || []).map(function (t) { return t + " " + (chips[t] || ""); }).join(" ") +
            " " + (n.sources || []).map(function (s) { return htmlText(s.name || ""); }).join(" "),
          body: cardBody(n, htmlText), href: base + "#" + encodeURIComponent(n.id), key: n.id
        }));
        walk(n.content, tab, parents.concat([n]));
      });
    }
    data.tabs.forEach(function (t) { if (!t.hidden) walk(t.content, t, []); });
    return out;
  }
  function faultItems(fams, base) {
    var out = [];
    (fams || []).forEach(function (f) {
      var codes = f.entries || [];
      out.push(prep({
        section: "fault", title: (f.label || f.brand + " " + f.family) + " fault codes", crumb: "Fault Codes > " + (f.brand || ""),
        meta: [f.brand, f.family, (f.modelPrefixes || []).join(" "), f.modelNote, f.source && f.source.name].join(" "),
        body: codes.length + " codes loaded. " + (f.codeNote || ""),
        href: base + "faultcodes/?list=" + encodeURIComponent(f.id), key: f.id
      }));
      codes.forEach(function (e) {
        out.push(prep({
          section: "fault", title: (f.label || f.brand) + ": " + e.code + " " + (e.name || ""), crumb: "Fault Codes > " + (f.label || f.brand),
          meta: [f.brand, f.family, f.label, e.kind, (e.codes || []).join(" ")].join(" "),
          own: prep({ title: e.code + " " + (e.name || ""), meta: [e.kind, (e.codes || []).join(" ")].join(" "), body: [e.meaning, (e.causes || []).join(" "), (e.checks || []).join(" "), e.note].join(" ") }),
          body: [e.meaning, (e.causes || []).join(" "), (e.checks || []).join(" "), e.note].join(" "),
          fam: f.id, nCode: norm(e.code + " " + (e.name || "")),
          href: base + "faultcodes/?list=" + encodeURIComponent(f.id) + "&code=" + encodeURIComponent(e.code) + (e.kind ? "&kind=" + encodeURIComponent(e.kind) : ""),
          key: f.id + "|" + e.code + "|" + (e.kind || ""), code: true
        }));
      });
    });
    return out;
  }
  function startupItems(lists, base) {
    var out = [];
    (lists || []).forEach(function (f) {
      var steps = [];
      (f.sections || []).forEach(function (s) {
        steps.push(s.title || "");
        (s.items || []).forEach(function (it) { steps.push(it.t || ""); (it.list || []).forEach(function (x) { steps.push(x); }); (it.notes || []).forEach(function (x) { steps.push(x); }); });
      });
      out.push(prep({
        section: "startup", title: (f.label || f.brand + " " + f.family) + " start-up checklist", crumb: "Start-up > " + (f.brand || ""),
        meta: [f.brand, f.family, (f.modelPrefixes || []).join(" "), f.modelNote, f.source && f.source.name].join(" "),
        body: steps.join(" "), href: base + "startup/?list=" + encodeURIComponent(f.id), key: f.id
      }));
    });
    return out;
  }
  function serialItems(brands, base) {
    return (brands || []).map(function (b) {
      return prep({
        section: "serial", title: b.label + " serial number format", crumb: "Serial Decoder",
        meta: "serial number build date manufacture date " + b.label, body: [b.format, (b.notes || []).join(" ")].join(" "),
        href: base + "serial/?brand=" + encodeURIComponent(b.id), key: b.id
      });
    });
  }
  // Supply Finder cards from its saved HTML.
  function supplyItems(html, base) {
    var out = [], re = /<article class="card ([^"]*)"[^>]*data-t="([^"]*)"[^>]*>([\s\S]*?)<\/article>/g, m;
    while ((m = re.exec(String(html || "")))) {
      var cls = m[1], inner = m[3];
      var name = (/<div class="name">([\s\S]*?)<\/div>/.exec(inner) || [])[1] || "";
      var spec = (/<div class="spec">([\s\S]*?)<\/div>/.exec(inner) || [])[1] || "";
      var addr = (/<div class="addr">([\s\S]*?)<\/div>/.exec(inner) || [])[1] || "";
      var state = /\br-ma-/.test(cls) ? "MA" : "NH";
      name = stripTags(name);
      out.push(prep({
        section: "supply", title: name, crumb: "Supply Finder > " + stripTags(addr),
        meta: stripTags(spec) + " " + state, body: stripTags(m[2]),
        href: base + "supplyfinder/?q=" + encodeURIComponent(name), key: cls
      }));
    }
    return out;
  }

  // Returns [{ section, label, hits: [{ item, score }] }], current section first is handled by the caller.
  function searchAll(items, q) {
    var toks = norm(q).split(" ").filter(Boolean);
    var groups = {};
    SECTIONS.forEach(function (s) { groups[s.id] = []; });
    if (!toks.length) return { toks: toks, groups: [] };
    items.forEach(function (it, i) {
      var s = score(it, toks);
      if (s) groups[it.section].push({ item: it, score: s, order: i });
    });
    var out = [], g2;
    SECTIONS.forEach(function (s) {
      var hits = groups[s.id];
      if (!hits.length) return;
      hits.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
      // A product list ranks above its individual codes when both match.
      if (s.id === "fault") {
        // A brand or product search shows the product's code list, not every code in it.
        // Individual codes show when the words match the code, its name or its text.
        var famHit = {};
        hits.forEach(function (x) { if (!x.item.code) famHit[x.item.key] = 1; });
        hits = hits.filter(function (x) {
          if (!x.item.code) return true;
          if (!toks.some(function (t) { return score(x.item.own, [t]) > 0; })) return false;
          // When the product's list already matched, only show its codes that match by code or name.
          if (famHit[x.item.fam]) return toks.some(function (t) { return x.item.nCode.indexOf(t) !== -1; });
          return true;
        });
        if (!hits.length) return;
        g2 = hits; groups[s.id] = hits;
      }
      if (s.id === "fault") hits.sort(function (a, b) { return (a.item.code ? 1 : 0) - (b.item.code ? 1 : 0) || b.score - a.score || a.order - b.order; });
      out.push({ section: s.id, label: s.label, hits: hits });
    });
    return { toks: toks, groups: out };
  }

  function snippet(item, toks) {
    var body = item.body || "";
    var low = norm(body) === "" ? "" : body.toLowerCase(), at = -1;
    for (var i = 0; i < toks.length && at < 0; i++) at = low.indexOf(toks[i]);
    if (at < 0) return "";
    var st = Math.max(0, at - 40), en = Math.min(body.length, at + 90);
    return (st ? "..." : "") + body.slice(st, en) + (en < body.length ? "..." : "");
  }

  function resultsHtml(res, opts) {
    opts = opts || {};
    var groups = res.groups.filter(function (g) { return g.section !== opts.skip; });
    var total = groups.reduce(function (n, g) { return n + g.hits.length; }, 0);
    var h = '<div class="xs-results" data-xs="1">';
    if (opts.heading !== false) {
      h += '<div class="xs-head">' + total + " match" + (total === 1 ? "" : "es") + " in other sections for &quot;" + esc(opts.q) + "&quot;</div>";
    }
    if (!total) h += '<div class="xs-empty">Nothing matched in the other sections.</div>';
    groups.forEach(function (g) {
      h += '<div class="xs-group" data-section="' + g.section + '"><div class="xs-glabel">' + esc(g.label) + " (" + g.hits.length + ")</div>";
      g.hits.forEach(function (x, i) {
        var it = x.item, snip = snippet(it, res.toks);
        h += '<a class="xs-hit"' + (i >= SHOW ? " hidden data-more=\"1\"" : "") + ' href="' + esc(it.href) + '">' +
          '<span class="xs-badge xs-' + g.section + '">' + esc(g.label) + "</span>" +
          '<span class="xs-title">' + esc(it.title) + "</span>" +
          (it.crumb ? '<span class="xs-crumb">' + esc(it.crumb) + "</span>" : "") +
          (snip ? '<span class="xs-snip">' + esc(snip) + "</span>" : "") + "</a>";
      });
      if (g.hits.length > SHOW) h += '<button type="button" class="xs-more">Show ' + (g.hits.length - SHOW) + " more in " + esc(g.label) + "</button>";
      h += "</div>";
    });
    return h + "</div>";
  }

  var api = { SECTIONS: SECTIONS, norm: norm, stripTags: stripTags, refItems: refItems, faultItems: faultItems, startupItems: startupItems,
    serialItems: serialItems, supplyItems: supplyItems, searchAll: searchAll, resultsHtml: resultsHtml };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.SiteSearch = api;

  if (typeof document === "undefined" || typeof window === "undefined") return;

  // ---------- browser ----------
  var script = document.currentScript;
  if (!script || !script.src) return;
  var ROOT = new URL("./", script.src).href;
  var rel = location.pathname.indexOf(new URL(ROOT).pathname) === 0 ? location.pathname.slice(new URL(ROOT).pathname.length) : "";
  var page = rel.split("/")[0].replace(/index\.html$/, "");
  if (page === "estimator") return; // Pricebook is internal only
  var here = { "": "ref", faultcodes: "fault", startup: "startup", serial: "serial", supplyfinder: "supply" }[page];
  if (!here) return;

  var CSS = ".xs-box{max-width:760px;margin:10px auto 0;padding:0 14px;box-sizing:border-box}" +
    ".xs-box label{display:block;font-weight:600;font-size:14px;margin:0 0 4px;color:#14324f}" +
    ".xs-box input{width:100%;font:inherit;font-size:16px;padding:10px 12px;border:1px solid #9aa7b3;border-radius:10px;background:#fff;box-sizing:border-box;min-height:44px}" +
    ".xs-results{margin:12px 0}" +
    ".xs-head{font-size:14px;font-weight:700;color:#14324f;margin:6px 0 8px}" +
    ".xs-empty{font-size:14px;color:#444;margin:4px 0 8px}" +
    ".xs-group{margin:0 0 12px}" +
    ".xs-glabel{font-size:13px;font-weight:700;color:#333;margin:8px 0 4px;text-transform:uppercase;letter-spacing:.03em}" +
    ".xs-hit{display:block;background:#fff;border:1px solid #c8c8c8;border-left:5px solid #14324f;border-radius:10px;padding:9px 12px;margin:6px 0;text-decoration:none;color:#111;min-height:44px;box-sizing:border-box}" +
    ".xs-hit[hidden]{display:none}" +
    ".xs-badge{display:inline-block;font-size:12px;font-weight:700;border-radius:10px;padding:2px 8px;margin:0 0 4px;background:#eef4fa;color:#14324f}" +
    ".xs-fault{background:#fdecea;color:#8a1c13}.xs-startup{background:#e7f5ec;color:#1d6b3c}.xs-serial{background:#fff3d6;color:#7a5300}.xs-supply{background:#efe8fb;color:#4b2a8a}" +
    ".xs-title{display:block;font-size:16px;font-weight:600;color:#14324f}" +
    ".xs-crumb{display:block;font-size:12px;color:#555;margin-top:1px}" +
    ".xs-snip{display:block;font-size:13px;color:#444;margin-top:3px}" +
    ".xs-more{font:inherit;font-size:14px;font-weight:600;padding:8px 12px;border:1px solid #14324f;border-radius:8px;background:#fff;color:#14324f;min-height:44px;margin:4px 0}" +
    ".xs-status{font-size:13px;color:#555;margin:6px 0}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  function htmlText(h) { var t = document.createElement("template"); t.innerHTML = h; return (t.content.textContent || "").replace(/\s+/g, " ").trim(); }

  function getText(url) {
    return fetch(url, { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw new Error(url); return r.text(); });
  }
  function loadScript(url) {
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = url; s.async = false;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }
  // Load the data files a tool page lists, skipping any already on this page.
  function loadListed(pagePath, dir, already) {
    if (already) return Promise.resolve();
    return getText(ROOT + pagePath).then(function (html) {
      var srcs = [], re = /<script[^>]+src="([^"]+)"/g, m;
      while ((m = re.exec(html))) if (m[1].indexOf("data/") === 0) srcs.push(ROOT + dir + m[1]);
      return srcs.reduce(function (p, u) { return p.then(function () { return loadScript(u); }); }, Promise.resolve());
    }).catch(function () {});
  }

  var loading = null, items = null, failed = [];
  function loadAll() {
    if (loading) return loading;
    var jobs = [];
    jobs.push(window.ACCUTEMP_DATA ? Promise.resolve() : loadScript(ROOT + "cards.js"));
    jobs.push(loadListed("faultcodes/", "faultcodes/", !!(window.FAULT_FAMILIES && window.FAULT_FAMILIES.length)));
    jobs.push(loadListed("startup/", "startup/", !!(window.STARTUP_LISTS && window.STARTUP_LISTS.length)));
    jobs.push(window.AccutempSerial ? Promise.resolve() : loadScript(ROOT + "serial/serial.js"));
    var supplyHtml = null;
    jobs.push(getText(ROOT + "supplyfinder/").then(function (t) { supplyHtml = t; }).catch(function () { failed.push("supply"); }));
    loading = Promise.all(jobs).then(function () {
      items = [].concat(
        refItems(window.ACCUTEMP_DATA, ROOT, htmlText),
        faultItems(window.FAULT_FAMILIES, ROOT),
        startupItems(window.STARTUP_LISTS, ROOT),
        serialItems(window.AccutempSerial && window.AccutempSerial.BRANDS, ROOT),
        supplyItems(supplyHtml, ROOT));
      return items;
    });
    return loading;
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest(".xs-more");
    if (!b) return;
    var g = b.parentNode;
    [].forEach.call(g.querySelectorAll("[data-more]"), function (a) { a.hidden = false; });
    b.parentNode.removeChild(b);
  });

  if (here === "ref") {
    // Tech Reference: keep the card results, add other sections underneath.
    var main = document.getElementById("main"), q = document.getElementById("q");
    if (!main || !q) return;
    var busy = false;
    function current() { return q.value.trim(); }
    function place(html) {
      var old = main.querySelector(":scope > .xs-results, :scope > .xs-status");
      if (old) old.parentNode.removeChild(old);
      if (!html) return;
      var d = document.createElement("div"); d.innerHTML = html;
      while (d.firstChild) main.appendChild(d.firstChild);
    }
    var token = 0, obs = null;
    function placeWatched(html) {
      // Our own changes to #main must not re-trigger the observer.
      if (obs) obs.disconnect();
      place(html);
      if (obs) obs.observe(main, { childList: true });
    }
    function update() {
      if (busy) return;
      var text = current();
      if (!text || !main.querySelector(".reshead")) { if (main.querySelector(":scope > .xs-results, :scope > .xs-status")) placeWatched(""); return; }
      var have = main.querySelector(":scope > .xs-results");
      if (have && have.getAttribute("data-q") === text) return;
      var my = ++token;
      if (!items) placeWatched('<div class="xs-status">Searching other sections...</div>');
      loadAll().then(function () {
        if (my !== token || current() !== text) return;
        var res = searchAll(items, text);
        var html = resultsHtml(res, { skip: "ref", q: text });
        placeWatched(html);
        var el = main.querySelector(":scope > .xs-results");
        if (el) el.setAttribute("data-q", text);
      });
    }
    obs = new MutationObserver(function () { update(); });
    obs.observe(main, { childList: true });
    q.addEventListener("input", function () { setTimeout(update, 200); });
    update();
  } else {
    // Supply Finder: its own search box also searches the other sections; matches from the
    // other sections are listed under its location list.
    if (here === "supply") {
      var sq = document.getElementById("q"), smain = document.getElementById("main");
      if (!sq || !smain) return;
      var sout = document.createElement("div"); sout.id = "xs-out"; sout.setAttribute("aria-live", "polite");
      smain.parentNode.insertBefore(sout, smain.nextSibling);
      var stimer = null, stok = 0;
      function srun() {
        var text = sq.value.trim(), my = ++stok;
        if (!text) { sout.innerHTML = ""; return; }
        loadAll().then(function () {
          if (my !== stok) return;
          sout.innerHTML = resultsHtml(searchAll(items, text), { skip: "supply", q: text });
        });
      }
      sq.addEventListener("input", function () { clearTimeout(stimer); stimer = setTimeout(srun, 200); });
      var reset = document.getElementById("reset");
      if (reset) reset.addEventListener("click", function () { setTimeout(srun, 0); });
      srun();
      return;
    }
    // Fault Codes, Start-up, Serial Decoder: add a "Search all sections" box under the Tools row.
    var nav = document.querySelector("nav.toollinks");
    var box = document.createElement("div");
    box.className = "xs-box";
    box.innerHTML = '<label for="xs-q">Search all sections</label>' +
      '<input id="xs-q" type="search" placeholder="Tech Reference, Fault Codes, Start-up and more" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
      '<div id="xs-out" aria-live="polite"></div>';
    if (nav && nav.parentNode) nav.parentNode.insertBefore(box, nav.nextSibling); else document.body.insertBefore(box, document.body.firstChild);
    var inp = box.querySelector("#xs-q"), out = box.querySelector("#xs-out"), timer = null, tok = 0;
    function run() {
      var text = inp.value.trim(), my = ++tok;
      if (!text) { out.innerHTML = ""; return; }
      if (!items) out.innerHTML = '<div class="xs-status">Searching all sections...</div>';
      loadAll().then(function () {
        if (my !== tok) return;
        var res = searchAll(items, text);
        var total = res.groups.reduce(function (n, g) { return n + g.hits.length; }, 0);
        out.innerHTML = '<div class="xs-head">' + total + " result" + (total === 1 ? "" : "s") + " across all sections for &quot;" + esc(text) + "&quot;</div>" +
          resultsHtml(res, { heading: false, q: text });
        if (!total) out.innerHTML = '<div class="xs-results"><div class="xs-empty">Nothing matched &quot;" + esc(text) + "&quot;. Try fewer or shorter words.</div></div>';
      });
    }
    inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 150); });
    inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") inp.blur(); });
    var want = (location.search.match(/[?&]all=([^&]*)/) || [])[1];
    if (want) { inp.value = decodeURIComponent(want.replace(/\+/g, " ")); run(); }
  }
})(typeof window !== "undefined" ? window : globalThis);
