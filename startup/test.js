/* Tests for the Start-up checklists. Run: node startup/test.js */
var path = require("path"), fs = require("fs");
var dir = __dirname, root = path.join(dir, "..");
["mitsubishi-citymulti", "carrier-systemvu-lc", "captiveaire-hmi", "trane-symbio-700", "captiveaire-mua-df", "trane-reliatel-precedent", "carrier-comfortlink-hc", "daikin-rebel-dps", "aaon-rn-series", "rheem-r962v", "mitsubishi-pka-puy-ak36nl", "york-nc180", "daikin-rebel-applied", "trane-symbio-800-intellipak", "captiveaire-paragon", "modine-dfp", "icp-rgv072", "lennox-prodigy-m3"].forEach(function (f) { require("./data/" + f + ".js"); });
var S = require("./startup.js");
var fails = 0;
function check(cond, msg) { console.log((cond ? "PASS  " : "FAIL  ") + msg); if (!cond) fails++; }
function rd(f) { return fs.readFileSync(path.join(root, f), "utf8"); }

var ids = S.lists().map(function (f) { return f.id; });
check(ids.length === 23, "23 checklists loaded (" + ids.join(", ") + ")");

// Model matching, same rules as Fault Codes
function m(model, id) {
  var r = S.matchModel(model);
  check(r.status === "match" && r.list.id === id, "model '" + model + "' -> " + id + (r.status === "match" ? (r.list.id === id ? "" : " (got " + r.list.id + ")") : " (got " + r.status + ")"));
}
m("PUHY-P120TNU-A", "mitsubishi-citymulti-y");
m("PUHY-EP96YNU-A", "mitsubishi-citymulti-y");
m("PUHY-HP144TNU-A", "mitsubishi-puhy-hp");
m("PURY-P144TSNU-A", "mitsubishi-citymulti-r2");
m("PURY-EP192YSNU-A", "mitsubishi-citymulti-r2");
m("PURY-HP192TNU-A", "mitsubishi-pury-hp");
m("PUMY-P48NKMU3", "mitsubishi-pumy");
m("PUMY-HP36NKMU1", "mitsubishi-pumy");
m("PQHY-P96TLMU-A2", "mitsubishi-pqhy-pqry");
m("PQRY-P144YLMU-A1", "mitsubishi-pqhy-pqry");
m("48LC", "carrier-systemvu-lc");
m("50LC", "carrier-systemvu-lc");
m("YZJ150A", "trane-symbio-700-precedent");
m("YSC060G", "trane-reliatel-precedent");
m("YHC120F", "trane-reliatel-precedent");
m("48HCED06", "carrier-comfortlink-hc");
m("50HC-A08", "carrier-comfortlink-hc");
m("48LC", "carrier-systemvu-lc");
m("DPS010", "daikin-rebel-dps");
m("RN-025", "aaon-rn-series");
m("RHER962V1155A24M4SCAP", "rheem-r962v");
check(S.matchModel("").status === "empty", "empty model -> empty");
check(S.matchModel("XYZ-123").status === "none", "unknown model -> not loaded");
check(S.matchModel("PURY").status === "none", "plain PURY without P/EP/HP -> not loaded (same as Fault Codes)");

// Every step has a source page, source link, sections
S.lists().forEach(function (f) {
  check(/^https:\/\//.test(f.source.url) && f.source.name.length > 10, f.id + " names its source document and link");
  check(f.sections.length > 0, f.id + " has sections");
  var bad = [];
  f.sections.forEach(function (s, si) {
    if (!s.title) bad.push("section " + si + " no title");
    s.items.forEach(function (it, ii) {
      if (!(typeof it.page === "number" && it.page > 0)) bad.push(si + "-" + ii + " no page");
      if (!it.pageLabel) bad.push(si + "-" + ii + " no printed page");
      if (!it.t) bad.push(si + "-" + ii + " no text");
    });
  });
  check(bad.length === 0, f.id + " every step has text, PDF page and printed page" + (bad.length ? " (" + bad.join(", ") + ")" : ""));
  check(S.stepIds(f).length > 0, f.id + " has checkable steps (" + S.stepIds(f).length + ")");
});

// Mitsubishi sources are MyLinkDrive only, no Trane
S.lists().filter(function (f) { return f.brand === "Mitsubishi Electric"; }).forEach(function (f) {
  if (f.id === "mitsubishi-pka-puy-ak36nl") { check(f.source.url.indexOf("https://www.mitsubishipro.com/") === 0, f.id + " uses MitsubishiPro, approved for this pair"); return; }
  check(f.source.url.indexOf("https://www.mylinkdrive.com/viewPdf") === 0, f.id + " uses Mitsubishi MyLinkDrive");
});
check(/brandportal\.carrier\.com/.test(S.byId("carrier-systemvu-lc").source.url), "Carrier checklist cites the Carrier brand portal");
check(/shareddocs\.com/.test(S.byId("carrier-comfortlink-hc").source.url), "Carrier ComfortLink checklist cites official Carrier literature");
check(/elibrary\.tranetechnologies\.com/.test(S.byId("trane-reliatel-precedent").source.url), "Trane ReliaTel checklist cites the Trane eLibrary");
check(/captiveaire\.com\/Manuals\/MakeUpAir/.test(S.byId("captiveaire-mua-direct-fired").source.url), "CaptiveAire MUA checklist cites the CaptiveAire manuals page");
check(!/energyx/i.test(JSON.stringify(S.byId("carrier-comfortlink-hc"))) && S.stepIds(S.byId("carrier-comfortlink-hc")).length === 27, "Carrier ComfortLink checklist has no EnergyX section (27 steps)");

// Saved progress uses startup-v1 only and never touches the quote key
var mem = {};
var storage = { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); } };
mem["accutemp-bow-quote-v1"] = "keep";
var y = S.byId("mitsubishi-citymulti-y");
var sid = S.stepIds(y)[0];
S.setChecked(storage, y.id, sid, true);
check(S.progress(y, S.load(storage)).done === 1, "checking a step saves progress");
check(S.load(storage).last === y.id, "last used checklist is remembered");
S.setChecked(storage, y.id, sid, false);
check(S.progress(y, S.load(storage)).done === 0, "unchecking a step clears it");
S.setChecked(storage, y.id, sid, true);
S.clearList(storage, y.id);
check(S.progress(y, S.load(storage)).done === 0, "Clear checklist clears that checklist");
check(Object.keys(mem).every(function (k) { return k === "startup-v1" || k === "accutemp-bow-quote-v1"; }) && mem["accutemp-bow-quote-v1"] === "keep", "only startup-v1 is written; accutemp-bow-quote-v1 untouched");

// Text rules
var files = ["startup/index.html", "startup/startup.js"].concat(fs.readdirSync(path.join(dir, "data")).map(function (f) { return "startup/data/" + f; }));
var all = files.map(rd).join("\n");
check(all.indexOf("\u2014") === -1, "no em dashes in startup text");
check(!/\bjustin\b|@accutemp|\btech bot\b/i.test(all), "no names, emails or Tech Bot in startup text");
var mitsu = rd("startup/data/mitsubishi-citymulti.js");
check(!/trane/i.test(mitsu), "no Trane references in the Mitsubishi startup data");
S.lists().filter(function (f) { return f.brand === "Mitsubishi Electric"; }).forEach(function (f) {
  check(!/trane/i.test(JSON.stringify(f)), f.id + " has no Trane references");
});
var page = rd("startup/index.html");
check(page.indexOf("f.refrigerant ? ") !== -1 && page.indexOf("Refrigerant checks: follow EPA 608 rules.") !== -1, "page builds one combined safety notice at the top of the checklist");
check((page.match(/class="safety"/g) || []).length === 1, "the safety notice is written once in the page template");
check(S.lists().filter(function (f) { return f.refrigerant === false; }).map(function (f) { return f.id; }).join(",") === "captiveaire-hmi,captiveaire-mua-direct-fired,rheem-r962v,modine-dfp", "only the CaptiveAire HMI, CaptiveAire MUA, Rheem R962V and Modine DFP checklists leave out the refrigerant line");
check(S.lists().filter(function (f) { return f.id !== "captiveaire-hmi" && f.id !== "captiveaire-mua-direct-fired" && f.id !== "rheem-r962v" && f.id !== "modine-dfp"; }).every(function (f) { return f.refrigerant === true; }), "Mitsubishi, Carrier and Trane checklists include the refrigerant line");
check(S.byId("daikin-rebel-dps").faultList === "daikin-rebel-microtech", "Daikin Rebel DPS start-up names its fault code list");
check(S.byId("aaon-rn-series").faultList === "aaon-vccx2", "AAON RN Series start-up names the AAON VCCX2 fault code list");
check(S.byId("rheem-r962v").faultList === "rheem-r962v", "Rheem R962V start-up names its fault code list");
m("NC180C00D6AAA2A", "york-nc180");
(function () {
  var f = S.byId("york-nc180");
  check(!!f && /docs\.johnsoncontrols\.com\/ductedsystems/.test(f.source.url) && /5282466-YIM-D-0620/.test(f.source.name), "York NC180 checklist cites the official JCI manual 5282466-YIM-D-0620");
  check(!!f && f.refrigerant === true, "York NC180 checklist includes the refrigerant line");
  check(!!f && !f.faultList, "York NC180 checklist has no fault list link (manual has no fault codes)");
  check(!!f && S.stepIds(f).length === 46, "York NC180 checklist has 46 steps (" + (f ? S.stepIds(f).length : 0) + ")");
  check(!!f && !/accutemp/i.test(JSON.stringify(f)), "York NC180 checklist does not mention Accutemp");
})();
m("DFP200AFRNN14A1", "modine-dfp");
(function () {
  var f = S.byId("modine-dfp");
  check(!!f && /modine\.worksmartsuite\.com/.test(f.source.url) && /5-564\.4/.test(f.source.name), "Modine DFP checklist cites the official Modine manual 5-564.4");
  check(!!f && f.refrigerant === false, "Modine DFP checklist leaves out the refrigerant line");
  check(!!f && f.faultList === "modine-dfp", "Modine DFP start-up names its fault list");
  check(!!f && S.stepIds(f).length === 33, "Modine DFP checklist has 33 steps (" + (f ? S.stepIds(f).length : 0) + ")");
  check(!!f && !/accutemp/i.test(JSON.stringify(f)), "Modine DFP checklist does not mention Accutemp");
})();
m("RGV072HFFA0AAAA", "icp-rgv072");
(function () {
  var f = S.byId("icp-rgv072");
  check(!!f && /shareddocs\.com/.test(f.source.url) && /RGV-036-072-01SM/.test(f.source.name), "ICP RGV072 checklist cites the official Carrier literature");
  check(!!f && f.refrigerant === true, "ICP RGV072 checklist includes the refrigerant line");
  check(!!f && f.faultList === "icp-rgv072", "ICP RGV072 start-up names its fault list");
  check(!!f && S.stepIds(f).length === 44, "ICP RGV072 checklist has 44 steps (" + (f ? S.stepIds(f).length : 0) + ")");
  check(!!f && !/accutemp/i.test(JSON.stringify(f)), "ICP RGV072 checklist does not mention Accutemp");
})();
["LGH242H4ES1Y", "LCH242H", "LGH300H4", "LCH300H", "LGH360H4", "LCH360H4"].forEach(function (x) { m(x, "lennox-prodigy-m3"); });
["LGH", "LCH", "LGH24", "LCH300", "Lennox LGH"].forEach(function (x) { m(x, "lennox-prodigy-m3"); });
["LGH300U", "LGM300U", "LGH150H"].forEach(function (x) { check(S.matchModel(x).status === "none", "model '" + x + "' is not covered by the Lennox checklist"); });
(function () {
  var f = S.byId("lennox-prodigy-m3");
  check(!!f && /lennox\.com/.test(f.source.url) && /506765-05/.test(f.source.name) && /507241-07/.test(f.source.name), "Lennox start-up checklist cites the Lennox installation instructions and Prodigy 2.0 Setup Guide");
  check(!!f && f.faultList === "lennox-prodigy-m3", "Lennox start-up names its fault list");
  check(!!f && f.refrigerant === true, "Lennox start-up checklist includes the refrigerant line");
  check(!!f && !/accutemp/i.test(JSON.stringify(f)), "Lennox start-up checklist does not mention Accutemp");
  var fc = require("../faultcodes/data/lennox-prodigy-m3.js");
  check(fc.startupList === "lennox-prodigy-m3", "Lennox Prodigy M3 fault list links back to its start-up checklist");
})();
check(page.indexOf('id="clear"') !== -1 && page.indexOf("Clear checklist") !== -1, "page has the Clear checklist button");
check(page.indexOf('register("../sw-ref.js"') !== -1, "page registers the reference service worker");
fs.readdirSync(path.join(dir, "data")).forEach(function (f) { check(page.indexOf('<script src="data/' + f + '"><\/script>') !== -1, "page loads data/" + f); });

// Pills on every page with a Tools row
["index.html", "serial/index.html", "faultcodes/index.html", "supplyfinder/index.html", "estimator/index.html"].forEach(function (f) {
  var s = rd(f);
  var nav = (s.match(/<nav class="toollinks[^"]*"[\s\S]*?<\/nav>/) || [""])[0];
  check(/href="(\.\.\/)?startup\/"[^>]*>Start-up<\/a>/.test(nav), f + " has the Start-up pill");
});

// Service worker
var sw = rd("sw-ref.js");
check(/accutemp-ref-v40/.test(sw), "service worker is v40");
check(/"startup"/.test(sw) && sw.indexOf('"startup/startup.js"') !== -1, "service worker saves the start-up page");
files.filter(function (f) { return f.indexOf("data/") !== -1; }).forEach(function (f) { check(sw.indexOf('"' + f + '"') !== -1, "service worker saves " + f); });

console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
