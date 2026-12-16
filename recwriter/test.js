/* Tests for the Rec Writer. Run: node recwriter/test.js */
var R = require("./recwriter.js");
var S = require("../serial/serial.js");
var fs = require("fs"), path = require("path");
var fails = 0;
function check(cond, msg) { console.log((cond ? "PASS  " : "FAIL  ") + msg); if (!cond) fails++; }
var now = new Date(2026, 11, 16);
var root = path.join(__dirname, "..");
function rd(f) { return fs.readFileSync(path.join(root, f), "utf8"); }

// The example from the brief
var ex = R.build({ tag: "RTU-3", brand: "Carrier", model: "48TC", builtYear: 2009, builtMonth: 1, refrigerant: "R-410A",
  found: "compressor 1 is grounded and the unit is running on its second compressor only", action: "replace-unit",
  rec: "replacing the unit rather than the compressor, because of the unit's age and repair cost", urgency: "urgent", now: now });
check(ex === "RTU-3 (Carrier 48TC, built 2009, about 17 years old, R-410A). Compressor 1 is grounded and the unit is running on its second compressor only. Recommend replacing the unit rather than the compressor, because of the unit's age and repair cost. Urgent.", "example output matches the brief");

check(R.build({ tag: "AHU-1", brand: "Trane", model: "YSC120", found: "belt worn.", action: "replace-part", urgency: "next-pm", now: now }) ===
  "AHU-1 (Trane YSC120). Belt worn. Recommend replacing the failed part. Next PM.", "quick option used when no recommendation text");
check(R.build({ found: "belt worn", rec: "new blower belt", now: now }) === "Belt worn. Recommend new blower belt.", "free text recommendation gets Recommend");
check(R.build({ found: "belt worn", rec: "Recommend a new blower belt.", now: now }) === "Belt worn. Recommend a new blower belt.", "existing Recommend kept");
check(R.build({ tag: "RTU-2", brand: "Lennox", urgency: "monitor", now: now }) === "RTU-2 (Lennox). Monitor.", "no found or rec: nothing invented");
check(R.build({ now: now }) === "", "empty form gives empty output");
check(R.build({ brand: "Carrier", model: "48TC", builtYear: 2026, builtMonth: 5, now: now }) === "Carrier 48TC, built 2026, less than 1 year old.", "no tag, unit built this year");
check(R.build({ tag: "RTU-4", refrigerant: "Other", found: "ok", now: now }) === "RTU-4. Ok.", "Other refrigerant is left out");

// Age
check(R.ageYears(2009, 1, now) === 17, "Feb 2009 is 17 years old in Dec 2026");
check(R.ageYears(2009, null, now) === 17, "year only age");
check(R.ageYears(2030, null, now) === null, "future year gives no age");

// Brand mapping to the shared serial decoder
[["Carrier", "carrier"], ["Bryant", "carrier"], ["Tempstar", "icp"], ["Trane", "trane"], ["Lennox", "lennox"],
 ["Ruud", "rheem"], ["Daikin", "goodman"], ["York", null], ["AAON", "aaon"], ["American Standard", "americanstandard"], ["", null]].forEach(function (p) {
  check(R.decoderBrand(p[0], S) === p[1], "brand '" + p[0] + "' maps to " + p[1]);
});
var d = S.decode(R.decoderBrand("Carrier", S), "0909G12345", now);
check(d.ok && d.readings[0].year === 2009, "Carrier 0909G12345 decodes to 2009 through the shared module");

var da = S.decode(R.decoderBrand("AAON", S), "201811-BWHL0001054", now);
check(da.ok && da.readings[0].year === 2018 && da.readings[0].month === 10, "AAON 201811-BWHL0001054 decodes to November 2018 through the shared module");
var dm = S.decode(R.decoderBrand("American Standard", S), "182347BT5F", now);
check(dm.ok && dm.readings[0].year === 2018 && dm.readings[0].month === 5, "American Standard 182347BT5F decodes to June 2018 through the shared module");
var dw = S.decode(R.decoderBrand("American Standard", S), "63720ABCD", now);
check(dw.ok && dw.ambiguous && dw.readings.some(function (x) { return x.year === 2006; }), "American Standard 9-character serial starting 6372 lists 2006 among the readings");

// Page wiring
var page = rd("recwriter/index.html");
check(page.indexOf('src="../serial/serial.js"') !== -1, "page loads the shared serial decoder module");
check(page.indexOf("accutemp-recwriter-v1") !== -1 && page.indexOf("accutemp-bow-quote-v1") === -1, "uses its own storage key, not the Pricebook key");
check(page.indexOf('register("../sw-ref.js"') !== -1, "page registers the reference service worker");
["../\"", "../supplyfinder/", "../estimator/", "../serial/"].forEach(function (h) { check(page.indexOf('href="' + h) !== -1, "recwriter links back to " + h); });

// Pills
check(/href="recwriter\/"[^>]*>Rec Writer<\/a>/.test(rd("index.html")), "reference has the Rec Writer pill");
["supplyfinder/index.html", "estimator/index.html", "serial/index.html"].forEach(function (f) {
  check(/href="\.\.\/recwriter\/"[^>]*>Rec Writer<\/a>/.test(rd(f)), f + " has the Rec Writer pill");
});
[["index.html", /Supply Finder[\s\S]*Pricebook[\s\S]*Serial Decoder[\s\S]*Rec Writer/],
 ["supplyfinder/index.html", /Tech Reference[\s\S]*Pricebook[\s\S]*Serial Decoder[\s\S]*Rec Writer/],
 ["estimator/index.html", /Tech Reference[\s\S]*Supply Finder[\s\S]*Serial Decoder[\s\S]*Rec Writer/],
 ["serial/index.html", /Tech Reference[\s\S]*Supply Finder[\s\S]*Pricebook[\s\S]*Rec Writer/]].forEach(function (p) {
  check(p[1].test(rd(p[0])), p[0] + " pill order");
});

// Service worker saves the tool pages
var sw = rd("sw-ref.js");
check(sw.indexOf('"recwriter/"') !== -1 && sw.indexOf('"serial/"') !== -1, "service worker precaches recwriter and serial");

// Text rules
var all = page + rd("recwriter/recwriter.js");
check(all.indexOf("\u2014") === -1, "no em dashes");
check(!/justin|@|chase|danny|jacob|kyle|allenbaugh|laurent/i.test(all.replace(/aria-[a-z]+/g, "")), "no names or emails");
check(!/\$\d/.test(R.build({ tag: "x", found: "y", now: now })), "no prices");

console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
