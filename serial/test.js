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
check(ids.indexOf("york") !== -1, "York is offered");
check(ids.indexOf("aaon") !== -1 && ids.indexOf("americanstandard") !== -1, "AAON and American Standard are offered");
S.BRANDS.forEach(function (b) { check(b.sources.length > 0 && b.sources.every(function (s) { return /^https:\/\//.test(s.url) || s.name.indexOf("Accutemp field-verified rating plates") === 0; }), b.label + " lists its source"); });

// AAON: Accutemp field-verified rating plates, first 4 digits year, digits 5-6 month
check(eq(texts("aaon", "201811-BWHL0001054"), ["November 2018"]), "AAON 201811-BWHL0001054 is November 2018 (plate warranty from 11/27/18)");
check(eq(texts("aaon", "202205-ANGJ98497"), ["May 2022"]), "AAON 202205-ANGJ98497 is May 2022");
check(eq(texts("aaon", "202005-CJGC00150"), ["May 2020"]), "AAON Coil Products 202005-CJGC00150 is May 2020");
check(texts("aaon", "202013-ANGJ98497")[0].indexOf("month") !== -1, "AAON month 13 is rejected");
check(texts("aaon", "97JKGK153")[0].indexOf("ERROR") === 0, "older AAON style is not decoded");

// American Standard: plate MFR DATE 6/2018 on serial 182347BT5F; plate 9/2006 on air handler serial starting 6372
check(eq(texts("americanstandard", "182347BT5F"), ["June 2018"]), "American Standard 182347BT5F is June 2018 (week 23)");
check(eq(texts("americanstandard", "63720ABCD"), ["September 2006", "September 2016", "September 2026"]), "American Standard 9-character serial starting 6372 lists September 2006, 2016 and 2026 (plate is 9/2006)");
check(S.decode("americanstandard", "63720ABCD", new Date(2026, 11, 16)).ambiguousText.indexOf("Check the manufacture date on the plate") !== -1, "single-digit year tells the tech to check the plate");
check(eq(texts("trane", "63720ABCD"), ["September 2006", "September 2016", "September 2026"]), "Trane 9-character 2002-2009 serial uses the same year digit and week");
check(eq(texts("trane", "63720ABCD", new Date(2016, 0, 10)), ["September 2006"]), "future decades are not listed");


// York sheet 10/04 SNI, production after 10/6/2004: example N0L4123456 = October 2004
check(eq(texts("york", "N0L4123456"), ["October 2004"]), "York N0L4123456 is October 2004 (sheet example)");
check(eq(texts("york", "N1C4508055"), ["March 2014"]), "York N1C4508055 is March 2014");
check(eq(texts("york", "W0K5896070"), ["September 2005"]), "York W0K5896070 is September 2005");
check(eq(texts("york", "W2D4123456"), ["April 2024"]), "York W2D4123456 is April 2024");
check(texts("york", "N0A4123456")[0].indexOf("October 6, 2004") !== -1, "York 2004 before October is rejected for this format");
check(texts("york", "N0I4123456")[0].indexOf("month letter") !== -1, "York month letter I is rejected");
check(texts("york", "NABM123456")[0].indexOf("ERROR") === 0, "older York four-letter serial is not decoded");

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
