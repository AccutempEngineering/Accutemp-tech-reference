/* Start-up checklist logic. Data lives in startup/data/<family>.js, one file per handbook family. */
(function (root) {
  var NOT_LOADED = "Not in the library yet. Check the unit's installation or service manual, or call the office.";
  var KEY = "startup-v1";

  function lists() { return root.STARTUP_LISTS || []; }
  function norm(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9+]/g, ""); }

  function matchModel(model) {
    var m = norm(model);
    if (!m) return { status: "empty" };
    var hits = lists().filter(function (f) {
      return (f.modelPrefixes || []).some(function (p) { return m.indexOf(norm(p)) !== -1; });
    });
    // Opt-in fallback for an incomplete model number, such as LGH. Only the typed
    // beginning of a listed model matches; other complete model numbers do not.
    if (!hits.length) {
      var incomplete = lists().filter(function (f) {
        if (!f.allowPartialModel) return false;
        var brandName = norm(f.brand);
        var typed = brandName && m.indexOf(brandName) === 0 ? m.slice(brandName.length) : m;
        if (typed.length < 3) return false;
        return (f.modelPrefixes || []).some(function (p) { return norm(p).indexOf(typed) === 0; });
      });
      hits = incomplete;
    }
    if (hits.length > 1) {
      var best = 0;
      hits.forEach(function (f) { (f.modelPrefixes || []).forEach(function (p) { if (m.indexOf(norm(p)) !== -1) best = Math.max(best, norm(p).length); }); });
      hits = hits.filter(function (f) { return (f.modelPrefixes || []).some(function (p) { return m.indexOf(norm(p)) !== -1 && norm(p).length === best; }); });
    }
    if (hits.length === 1) return { status: "match", list: hits[0] };
    if (hits.length > 1) return { status: "multiple", lists: hits };
    return { status: "none", message: NOT_LOADED };
  }

  function brands() {
    var seen = [], out = [];
    lists().forEach(function (f) { if (seen.indexOf(f.brand) === -1) { seen.push(f.brand); out.push(f.brand); } });
    return out;
  }

  function byId(id) { return lists().filter(function (f) { return f.id === id; })[0]; }

  // Stable id for each checkable step: section index + item index.
  function stepIds(list) {
    var ids = [];
    list.sections.forEach(function (s, si) {
      s.items.forEach(function (it, ii) { if (it.k !== "info") ids.push(si + "-" + ii); });
    });
    return ids;
  }

  function load(storage) {
    try { var v = JSON.parse(storage.getItem(KEY) || "{}"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; }
  }
  function save(storage, state) { try { storage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function checkedFor(state, id) { return (state.checked && state.checked[id]) || {}; }
  function setChecked(storage, id, stepId, on) {
    var state = load(storage);
    state.checked = state.checked || {};
    state.checked[id] = state.checked[id] || {};
    if (on) state.checked[id][stepId] = 1; else delete state.checked[id][stepId];
    state.last = id;
    save(storage, state);
    return state;
  }
  function clearList(storage, id) {
    var state = load(storage);
    if (state.checked) delete state.checked[id];
    save(storage, state);
    return state;
  }
  function progress(list, state) {
    var ids = stepIds(list), c = checkedFor(state, list.id);
    return { done: ids.filter(function (x) { return c[x]; }).length, total: ids.length };
  }

  var api = { NOT_LOADED: NOT_LOADED, KEY: KEY, lists: lists, norm: norm, matchModel: matchModel, brands: brands, byId: byId,
    stepIds: stepIds, load: load, checkedFor: checkedFor, setChecked: setChecked, clearList: clearList, progress: progress };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.StartUp = api;
})(typeof window !== "undefined" ? window : globalThis);
