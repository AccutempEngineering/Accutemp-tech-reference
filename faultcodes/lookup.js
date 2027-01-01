/* Fault code lookup logic. Data lives in faultcodes/data/<family>.js, one file per brand family. */
(function (root) {
  var NOT_LOADED = "Not in the library yet. Check the unit's wiring diagram or label, or call the office.";

  function families() { return root.FAULT_FAMILIES || []; }

  function norm(s) {
    return String(s || "").toUpperCase().replace(/[^A-Z0-9+]/g, "");
  }
  function stripZeros(s) {
    // "0007" -> "7", "F0007" -> "F7"; leaves "A0" alone
    return s.replace(/^0+(?=\d)/, "").replace(/^([A-Z])0+(?=\d)/, "$1");
  }
  function keysFor(entry) {
    var k = {};
    (entry.codes || [entry.code]).forEach(function (c) { k[norm(c)] = 1; });
    k[norm(entry.code)] = 1;
    var out = Object.keys(k);
    out.slice().forEach(function (x) { var z = stripZeros(x); if (z) k[z] = 1; });
    return Object.keys(k);
  }
  function queryKeys(q) {
    var n = norm(q);
    var out = {};
    if (!n) return [];
    out[n] = 1;
    out[stripZeros(n)] = 1;
    // "F7" or "A7" typed for Danfoss alarm/warning 7
    var m = n.match(/^[FA]0*(\d+)$/);
    if (m) out[m[1]] = 1;
    // "ALARM7", "WARNING7", "FAULT2310"
    m = n.match(/^(?:ALARM|WARNING|FAULT|CODE|FLASH|FLASHES)(.+)$/);
    if (m) { out[m[1]] = 1; out[stripZeros(m[1])] = 1; }
    // "6 FLASHES" etc: already stripped non-alphanumerics, so "6FLASHES"
    m = n.match(/^(\d\+?\d?)(?:FLASH|FLASHES)$/);
    if (m) out[m[1]] = 1;
    return Object.keys(out).filter(Boolean);
  }

  function lookup(familyId, query) {
    var fam = families().filter(function (f) { return f.id === familyId; })[0];
    if (!fam) return { ok: false, message: NOT_LOADED };
    var qk = queryKeys(query);
    if (!qk.length) return { ok: false, message: "Type the code shown on the display or count the LED flashes." };
    var hits = fam.entries.filter(function (e) {
      var ek = keysFor(e);
      return qk.some(function (q) { return ek.indexOf(q) !== -1; });
    });
    if (hits.length) return { ok: true, family: fam, entries: hits };
    // No exact match: try a partial match on the code, alternate codes, or name.
    var part = partialHits(fam, query);
    if (part.length) return { ok: true, family: fam, entries: part, partial: true };
    return { ok: false, message: NOT_LOADED, family: fam };
  }

  // Partial matching only runs when nothing matched exactly, so exact lookups behave as before.
  // Needs at least 2 letters or digits. A query made only of digits must have at least 3,
  // so a short code like "35" or "12" never pulls in "135", "120" and other unrelated codes.
  function partialHits(fam, query) {
    var n = norm(query);
    if (n.length < 2) return [];
    if (/^\d+$/.test(n) && n.length < 3) return [];
    var pre = [], mid = [];
    fam.entries.forEach(function (e) {
      var fields = [norm(e.code), norm(e.name)].concat((e.codes || []).map(norm));
      var best = -1;
      fields.forEach(function (h) {
        var at = h.indexOf(n);
        if (at === 0) best = 0;
        else if (at > 0 && best !== 0) best = 1;
      });
      if (best === 0) pre.push(e);
      else if (best === 1) mid.push(e);
    });
    // Entries that start with the typed text come first; each group keeps the manual's order.
    return pre.concat(mid);
  }

  // Match a typed model number to a family, only when the manual's model naming makes it certain.
  function matchModel(model) {
    var m = norm(model);
    if (!m) return { status: "empty" };
    var hits = families().filter(function (f) {
      // modelPatterns: optional regexes on the normalized model, for lists that depend on a digit inside the model (Trane ReliaTel digit 9 = R)
      if (f.modelPatterns && f.modelPatterns.length) return f.modelPatterns.some(function (p) { return new RegExp(p).test(m); });
      return (f.modelPrefixes || []).some(function (p) { return m.indexOf(norm(p)) !== -1; });
    });
    // Opt-in fallback for an incomplete model number, such as LGH. Only the typed
    // beginning of a listed model matches; other complete model numbers do not.
    if (!hits.length) {
      var incomplete = families().filter(function (f) {
        if (!f.allowPartialModel) return false;
        var brandName = norm(f.brand);
        var typed = brandName && m.indexOf(brandName) === 0 ? m.slice(brandName.length) : m;
        if (typed.length < 3) return false;
        return (f.modelPrefixes || []).some(function (p) { return norm(p).indexOf(typed) === 0; });
      });
      hits = incomplete;
    }
    // S8610U also starts with S8610; prefer the longest matching prefix
    if (hits.length > 1) {
      var best = 0;
      function plen(f) { var b = 0; if (f.modelPatterns && f.modelPatterns.length) return 100; (f.modelPrefixes || []).forEach(function (p) { if (m.indexOf(norm(p)) !== -1) b = Math.max(b, norm(p).length); }); return b; }
      hits.forEach(function (f) { best = Math.max(best, plen(f)); });
      hits = hits.filter(function (f) { return plen(f) === best; });
    }
    if (hits.length === 1) return { status: "match", family: hits[0] };
    if (hits.length > 1) return { status: "multiple", families: hits };
    return { status: "none", message: NOT_LOADED };
  }

  function brands() {
    var seen = [], out = [];
    families().forEach(function (f) { if (seen.indexOf(f.brand) === -1) { seen.push(f.brand); out.push(f.brand); } });
    return out;
  }

  var api = { NOT_LOADED: NOT_LOADED, families: families, lookup: lookup, matchModel: matchModel, brands: brands, norm: norm };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.FaultCodes = api;
})(typeof window !== "undefined" ? window : globalThis);
