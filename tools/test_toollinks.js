/* Tests for the shared Tools row. Run: node tools/test_toollinks.js */
var fs = require("fs"), path = require("path");
var root = path.join(__dirname, "..");
function rd(f) { return fs.readFileSync(path.join(root, f), "utf8"); }
var fails = 0;
function check(cond, msg) { console.log((cond ? "PASS  " : "FAIL  ") + msg); if (!cond) fails++; }

var LABELS = ["Tech Reference", "Supply Finder", "Pricebook", "Serial Decoder", "Fault Codes", "Start-up"];
var IDS = ["home", "supplyfinder", "estimator", "serial", "faultcodes", "startup"];
var PAGES = [
  ["index.html", "home"],
  ["supplyfinder/index.html", "supplyfinder"],
  ["estimator/index.html", "estimator"],
  ["serial/index.html", "serial"],
  ["faultcodes/index.html", "faultcodes"],
  ["startup/index.html", "startup"]
];

function navOf(s) { return (s.match(/<nav class="toollinks[^"]*"[\s\S]*?<\/nav>/) || [""])[0]; }
function pillsOf(nav) {
  var out = [], re = /<a\s([^>]*)>([^<]*)<\/a>/g, m;
  while ((m = re.exec(nav))) {
    var href = (m[1].match(/href="([^"]*)"/) || [])[1] || "";
    out.push({ label: m[2].trim(), href: href, active: /aria-current="page"/.test(m[1]) });
  }
  return out;
}
// Turn a pill href into a tool id, relative to the page folder.
function idOf(href, page) {
  var h = href.replace(/^\.\//, "");
  if (page !== "index.html") h = h.replace(/^\.\.\//, "");
  h = h.replace(/\/$/, "");
  return h === "" ? "home" : h;
}

var sets = [];
PAGES.forEach(function (p) {
  var f = p[0], cur = p[1];
  var s = rd(f);
  var pills = pillsOf(navOf(s));
  check(pills.length === 6, f + " has 6 pills (" + pills.length + ")");
  check(pills.map(function (x) { return x.label; }).join("|") === LABELS.join("|"), f + " pill labels and order: " + pills.map(function (x) { return x.label; }).join(", "));
  check(pills.map(function (x) { return idOf(x.href, f); }).join("|") === IDS.join("|"), f + " pill links point to the six tools in order");
  var active = pills.filter(function (x) { return x.active; });
  check(active.length === 1, f + " has exactly one active pill (" + active.length + ")");
  check(active.length === 1 && idOf(active[0].href, f) === cur, f + " marks its own pill active");
  var js = f === "index.html" ? '<script src="toollinks.js"></script>' : '<script src="../toollinks.js"></script>';
  check(s.indexOf(js) !== -1, f + " loads the shared Tools row script");
  sets.push(pills.map(function (x) { return x.label; }).join("|"));
});
check(sets.every(function (x) { return x === sets[0]; }) && sets.length === 6, "every page has the identical six-pill set");

// Shared script holds the same list
var js = rd("toollinks.js");
var jsLabels = (js.match(/label: "([^"]+)"/g) || []).map(function (x) { return x.slice(8, -1); });
check(jsLabels.join("|") === LABELS.join("|"), "toollinks.js lists the same six pills in the same order");
check(js.indexOf('aria-current="page"') !== -1, "toollinks.js marks the current page with aria-current");

// Offline copies
var sw = rd("sw-ref.js");
check(/accutemp-ref-v23/.test(sw), "reference service worker is v23");
check(sw.indexOf('"toollinks.js"') !== -1, "reference service worker saves toollinks.js");
var sf = rd("supplyfinder/sw.js");
check(sf.indexOf('"../toollinks.js"') !== -1, "supply finder service worker saves toollinks.js");
var pb = rd("estimator/sw-pricebook.js");
check(pb.indexOf('"../toollinks.js"') !== -1, "Pricebook service worker saves toollinks.js");

// Style for the active pill
check(/nav\.toollinks > a\[aria-current="page"\]/.test(rd("toollinks.css")), "toollinks.css styles the active pill");

console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
