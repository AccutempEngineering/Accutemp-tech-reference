/* Tests for the serial number age decoder. Run: node serial/test.js
   Example serials come from the sources listed on serial/index.html. */
var S = require("./serial.js");
var fails = 0;
function check(cond, msg) { console.log((cond ? "PASS  " : "FAIL  ") + msg); if (!cond) fails++; }
function texts(brand, serial, now) {
  var r = S.decode(brand, serial, now || new Date(2026, 11, 16));
  return r.ok ? r.readings.map(function (x) { return S.MONTHS[x.month] + " " + x.year; }) : ["ERROR: " + r.message];
}
function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

// Carrier: 48TC service manual appendix, example 4808G12345 = week 48 of 2008
check(eq(texts("carrier", "4808G12345"), ["November 2008"]), "Carrier 4808G12345 is November 2008 (48TC manual example)");
// Carrier product data example 3112U12345 = week 31 of 2012
check(eq(texts("carrier", "3112U12345"), ["July 2012"]), "Carrier 3112U12345 is July 2012 (week 31)");
// Energy Trust: Carrier 3298 = week 32 of 1998; Bryant 3188 = week 31 of 1988
check(eq(texts("carrier", "3298E12345"), ["August 1998"]), "Carrier 3298 is August 1998 (Energy Trust)");
check(eq(texts("carrier", "3188A12345"), ["July 1988"]), "Bryant 3188 is July 1988 (Energy Trust)");
check(texts("carrier", "A1981234")[0].indexOf("ERROR") === 0, "older Carrier letter-first serial is not decoded");
check(texts("carrier", "5412U12345")[0].indexOf("week") !== -1, "week above 53 is rejected");

// ICP parts supplier example E072514528 = 25th week of 2007
check(eq(texts("icp", "E072514528"), ["June 2007"]), "ICP E072514528 is June 2007");

// Trane light commercial: 150500273D = week 5 of 2015
check(eq(texts("trane", "150500273D"), ["January 2015"]), "Trane 150500273D is January 2015");
check(eq(texts("trane", "193400273D"), ["August 2019"]), "Trane 10-character serial starting 19 is read as 2019");
check(texts("trane", "M124X04CF")[0].indexOf("ERROR") === 0, "older Trane letter-year serial is not decoded");

// Lennox: 5178M 99989 = December 1978; 5921CO05716 = March 2021; 5898G07568 = July 1998
check(eq(texts("lennox", "5178M 99989"), ["December 1978"]), "Lennox 5178M 99989 is December 1978");
check(eq(texts("lennox", "5921CO05716"), ["March 2021"]), "Lennox 5921CO05716 is March 2021");
check(eq(texts("lennox", "5898G07568"), ["July 1998"]), "Lennox 5898G07568 is July 1998");
check(texts("lennox", "5160M99989")[0].indexOf("ERROR") === 0, "Lennox year before 1974 is not decoded");

// Rheem RKNL-B parts list: F 08 13 9999 = week 8 of 2013; older example ends F 05 09 0001 = week 5 of 2009
check(eq(texts("rheem", "F08139999"), ["February 2013"]), "Rheem F08139999 is February 2013");
var old = "2MA1234ADAFA05090001";
check(eq(texts("rheem", old), ["January 2009"]), "Rheem older serial ending F05090001 is January 2009");
check(S.decode("rheem", old, new Date(2026, 11, 16)).note.indexOf("before November 2013") !== -1, "Rheem older serial says it used the pre-2013 layout");

// Amana/Daikin warranty: serial beginning 2511 = November 2025
check(eq(texts("goodman", "2511000000"), ["November 2025"]), "Goodman/Daikin/Amana 2511... is November 2025");
check(texts("goodman", "2513000000")[0].indexOf("month") !== -1, "month 13 is rejected");

// Century: two-digit years 00 to 26 cannot be told from the prior century only if both are possible.
// With the formats here, 19xx readings below 1960 are ruled out, so 2012 is the only reading.
var r = S.decode("carrier", "3112U12345", new Date(2026, 11, 16));
check(r.ok && !r.ambiguous, "Carrier 2012 has one reading");

// Brands left out are not offered
var ids = S.BRANDS.map(function (b) { return b.id; });
check(ids.indexOf("york") === -1 && ids.indexOf("aaon") === -1, "York and AAON are not offered");
S.BRANDS.forEach(function (b) { check(b.sources.length > 0 && b.sources.every(function (s) { return /^https:\/\//.test(s.url); }), b.label + " lists its source"); });
check(JSON.stringify(S.BRANDS).indexOf("\u2014") === -1, "no em dashes in decoder text");


// Easy to find: pills on all pages, chip and card on the reference.
var fs = require("fs"), path = require("path");
var root = path.join(__dirname, "..");
function rd(f) { return fs.readFileSync(path.join(root, f), "utf8"); }
check(/href="serial\/"[^>]*>Serial Decoder<\/a>/.test(rd("index.html")), "reference has the Serial Decoder pill");
check(/href="\.\.\/serial\/"[^>]*>Serial Decoder<\/a>/.test(rd("supplyfinder/index.html")), "supply finder has the Serial Decoder pill");
check(/href="\.\.\/serial\/"[^>]*>Serial Decoder<\/a>/.test(rd("estimator/index.html")), "Pricebook has the Serial Decoder pill");
var sp = rd("serial/index.html");
check(sp.indexOf('href="../"') !== -1 && sp.indexOf('href="../supplyfinder/"') !== -1 && sp.indexOf('href="../estimator/"') !== -1, "decoder page links back to the reference, supply finder and Pricebook");
var cards = rd("cards.js");
check(cards.indexOf('"tag": "serial-decoder"') !== -1 && cards.indexOf('"label": "Serial Decoder"') !== -1, "reference has the Serial Decoder chip");
check(cards.indexOf('"id": "ref-182"') !== -1 && cards.indexOf('href=\\\"serial/\\\"') !== -1, "reference card ref-182 links to the decoder");

console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
