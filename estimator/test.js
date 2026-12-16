/* Checks for the Bow Quote Estimator. Not linked from the page.
   Run: node estimator/test.js
   Optional: node estimator/test.js path/to/bow-pricebook.csv
   The CSV check confirms each row's markup percent matches the unit-cost tier.
*/
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var dir = __dirname;
var fails = [];

function check(cond, msg) {
  if (cond) {
    console.log("PASS  " + msg);
  } else {
    fails.push(msg);
    console.log("FAIL  " + msg);
  }
}

var sandbox = {};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(dir, "settings.js"), "utf8"), sandbox, { filename: "settings.js" });
vm.runInContext(fs.readFileSync(path.join(dir, "app.js"), "utf8"), sandbox, { filename: "app.js" });
var E = sandbox.BowEstimator;
check(!!E, "pricing code loads");
if (!E) {
  console.log(fails.length + " failed");
  process.exit(1);
}

function money(cost, book, qty) {
  return E.formatMoney(E.pricePart(book || "bow", cost, qty || "1").sellCents);
}

check(money("495.16") === "$1,237.90", "Bow $495.16 -> $1,237.90");
check(money("1.63") === "$5.09", "Bow $1.63 -> $5.09");
check(money("162.45") === "$460.06", "Bow $162.45 -> $460.06");
check(money("216.49") === "$575.86", "Bow $216.49 -> $575.86");
check(money("951.92") === "$2,141.82", "Bow $951.92 -> $2,141.82");
check(money("216.49", "state") === "$238.14", "State $216.49 -> $238.14");
check(E.pricePart("state", "951.92", "1").markupPercent === 10, "State ignores tiers on a high cost");
check(E.pricePart("contract", "495.16", "1").sellCents === E.pricePart("bow", "495.16", "1").sellCents, "Contract Commercial uses Bow tiers");

function tier(cost) {
  return E.tierMarkupPercent(E.parseMoneyToCents(cost));
}
check(tier("99.98") === 212.5 && tier("0") === 212.5, "under $99.99 is 212.5%");
check(tier("99.99") === 183.2 && tier("169.98") === 183.2, "$99.99 to $169.98 is 183.2%");
check(tier("169.99") === 166 && tier("239.98") === 166, "$169.99 to $239.98 is 166%");
check(tier("239.99") === 150 && tier("749.98") === 150, "$239.99 to $749.98 is 150%");
check(tier("749.99") === 125 && tier("100000") === 125, "$749.99 and up is 125%");

var multi = E.pricePart("bow", "50", "3");
check(multi.markupPercent === 212.5 && multi.sellCents === 46875, "qty does not change the tier ($50 x 3 stays 212.5%)");

check(E.formatMoney(E.applyMarkupCents(E.parseMoneyToCents("3200"), 35)) === "$4,320.00", "$3,200 equipment at 35% line markup -> $4,320");
check(E.formatMoney(E.suggestedPriceCents(E.parseMoneyToCents("3200"), 35)) === "$4,923.08", "$3,200 cost at a 35% margin -> $4,923.08");
check(E.settings.laborBufferPercent === 0, "quoted labor buffer is off");
check(E.billHours(16, 25) === 20, "billHours still applies 25% when asked (old buffer math)");
check(E.billHours(16, 0) === 16, "0% buffer leaves entered hours unchanged");

function line(quote, groupLabel, lineLabel) {
  var g = null;
  var i;
  for (i = 0; i < quote.groups.length; i++) {
    if (quote.groups[i].label === groupLabel) g = quote.groups[i];
  }
  if (!g) return null;
  if (!lineLabel) return g;
  for (i = 0; i < g.lines.length; i++) {
    if (g.lines[i].label === lineLabel) return g.lines[i];
  }
  return null;
}

var repair = E.blankState();
repair.mode = "repair";
repair.priceBookId = "bow";
repair.jobName = "Salem RTU";
repair.techName = "Field tech";
repair.repair.hours = "16";
repair.repair.parts = [{ description: "Gasket", qty: "1", unitCost: "495.16" }];
var rq = E.quoteFromState(repair);
check(line(rq, "Labor", "Hours").sellCents === 232000, "16 hrs Bow -> $2,320");
check(line(rq, "Parts", "Gasket").sellCents === 123790, "repair part uses the tier");
check(line(rq, "Truck", "Truck charge").sellCents === 10000, "Bow T&M truck is $100 when on");
check(E.formatMoney(rq.sellCents) === "$3,657.90", "repair customer total");
check(E.formatMoney(rq.costCents) === "$1,855.16", "repair internal cost");
check(rq.marginText === "49.28%", "repair margin");
check(rq.flag === "green" && rq.suggestedCents == null, "49.28% is at or above the 40% T&M floor");
check(rq.floorMarginPercent === 40, "Repair / T&M floor is 40%");
check(E.canExport(repair) === true, "repair export is available without a site walk");

var low = E.blankState();
low.mode = "repair";
low.priceBookId = "state";
low.repair.hours = "16";
low.repair.parts = [];
var lq = E.quoteFromState(low);
check(line(lq, "Labor", "Hours").sellCents === 158400, "16 hrs State -> $1,584");
check(lq.flag === "red" && lq.marginText === "14.14%", "State T&M with no truck is under the 35% floor");
check(E.formatDollars(lq.suggestedCents) === "$2,267", "low repair margin suggests the 40% price rounded up");
check(lq.marginHints.indexOf("Labor hours are pulling the margin down") !== -1, "low T&M margin points at labor hours");

var repl = E.blankState();
repl.mode = "replacement";
repl.priceBookId = "bow";
repl.jobName = "Unit parts replacement";
repl.techName = "Field tech";
repl.notes = "Need fan motor, compressor, filter drier.";
repl.replacement.siteWalked = "yes";
repl.replacement.crane = "no";
repl.replacement.electrical = "yes";
repl.replacement.access = "yes";
repl.replacement.curb = "no";
repl.replacement.hours = "16";
repl.replacement.equipment = [{ description: "Compressor", cost: "3200" }];
repl.replacement.extras = [
  { type: "freight", cost: "50" },
  { type: "refrigerant", gas: "r410a", qty: "1", unitCost: "10" },
  { type: "recovery", cost: "100" },
  { type: "nitrogen", cost: "100" },
  { type: "brazing", cost: "50" },
  { type: "evacuation", cost: "50" }
];
var pq = E.quoteFromState(repl);
check(line(pq, "Equipment", "Compressor").sellCents === 432000, "replacement equipment line is $4,320");
check(line(pq, "Installation", "Labor").sellCents === 232000, "16 quoted hrs stay 16 and bill $2,320 at Bow (was $2,900 with 25% buffer)");
check(line(pq, "Installation", "Labor").costCents === 136000, "16 quoted hrs cost Accutemp $1,360 (was $1,700 with 25% buffer)");
check((line(pq, "Installation", "Labor").detail || "").indexOf("buffer") === -1, "replacement labor detail does not mention a buffer");
check(line(pq, "Installation", "R-410A refrigerant").sellCents === 3125, "R-410A $10/lb under $99.99 defaults to 3.13x");
check(line(pq, "Installation", "R-410A refrigerant").markupPercent === 212.5, "R-410A default markup is the under-$99.99 parts tier");
check((line(pq, "Installation", "R-410A refrigerant").detail || "").indexOf("3.13x") !== -1, "R-410A detail shows 3.13x not a percent");
check(line(pq, "Installation", "Recovery").sellCents === 10000, "recovery at 0% stays $100");
check(line(pq, "Truck", "Truck charge").sellCents === 10000, "Bow replacement truck is $100");
function truckSell(bookId, mode) {
  var s = E.blankState();
  s.mode = mode;
  s.priceBookId = bookId;
  if (mode === "repair") s.repair.parts = [];
  else s.replacement.extras = [];
  var found = line(E.quoteFromState(s), "Truck", "Truck charge");
  return found ? found.sellCents : 0;
}
check(truckSell("contract", "repair") === 10000, "Contract Commercial T&M truck is $100");
check(truckSell("bow", "repair") === 10000, "Bow T&M truck is $100 when on");
check(truckSell("state", "repair") === 0, "State T&M truck charge is $0");
var bowOff = E.blankState();
bowOff.mode = "repair";
bowOff.priceBookId = "bow";
bowOff.truckOn = false;
bowOff.repair.parts = [];
check(line(E.quoteFromState(bowOff), "Truck", "Truck charge") == null, "Bow truck off leaves the truck line out");
var stateTm = E.blankState();
stateTm.mode = "repair";
stateTm.priceBookId = "state";
stateTm.repair.parts = [];
var stateQuote = E.quoteFromState(stateTm);
var stateText = E.emailFromState(stateTm).body + "\n" + E.pdfBlocks(stateTm, stateQuote).map(function (b) { return b.text; }).join("\n");
check(line(stateQuote, "Truck", "Truck charge") == null && stateText.indexOf("TRUCK") === -1 && stateText.indexOf("Truck") === -1, "State T&M shows no truck line in the quote, email, or PDF");
check(truckSell("state", "replacement") === 0, "State quoted work has no truck charge");
check(truckSell("bow", "replacement") === 10000 && truckSell("contract", "replacement") === 10000, "Bow and Contract replacement truck is $100 when on");
check(E.formatMoney(pq.sellCents) === "$7,121.25", "replacement line-markup total with parts-tier refrigerant");
check(E.formatMoney(pq.costCents) === "$4,920.00", "replacement cost to Accutemp without buffer");
check(pq.marginText === "30.91%", "replacement margin with parts-tier refrigerant");
check(pq.flag === "red", "30.91% is under the 35% floor");
check(E.formatDollars(pq.customerTotalCents) === "$7,122", "customer total rounds up to a whole dollar");
check(pq.customerTotalCents === 712200, "pennies round up to the next dollar");
check(E.formatDollars(pq.suggestedCents) === "$7,570", "red flag suggests the 35% price rounded up to the next dollar");
check(E.canExport(repl) === true, "walked replacement can export");

var blocked = E.blankState();
blocked.mode = "replacement";
blocked.replacement.siteWalked = "no";
check(E.canExport(blocked) === false, "site walked No blocks export");
blocked.replacement.siteWalked = "";
check(E.canExport(blocked) === false, "unanswered site walk blocks export");

var stateEquip = E.blankState();
stateEquip.mode = "replacement";
stateEquip.priceBookId = "state";
stateEquip.replacement.equipment = [{ description: "Compressor", cost: "3200" }];
stateEquip.replacement.extras = [];
var sq = E.quoteFromState(stateEquip);
check(line(sq, "Equipment", "Compressor").sellCents === 432000, "equipment stays 35% on the State price book");
stateEquip.replacement.extras = [{ type: "material", description: "Valve", qty: "1", unitCost: "216.49" }];
sq = E.quoteFromState(stateEquip);
check(line(sq, "Installation", "Valve").sellCents === 23814, "replacement material uses State 10%");

var fresh = E.quoteFromState((function () {
  var s = E.blankState();
  s.mode = "replacement";
  return s;
})());
check(E.formatMoney(fresh.sellCents) === "$100.00", "a new replacement is truck only until extras are added");
check(fresh.flag === "green", "truck alone is above the 35% floor");
var bare = E.blankState();
bare.mode = "replacement";
check(E.emailFromState(bare).body.indexOf("FREIGHT") === -1 && E.emailFromState(bare).body.indexOf("REFRIGERANT") === -1, "a new replacement email has no extras");

var yellow = E.blankState();
yellow.mode = "replacement";
yellow.priceBookId = "bow";
yellow.replacement.siteWalked = "yes";
yellow.replacement.hours = "16";
yellow.replacement.equipment = [{ description: "Fan motor", cost: "1500" }];
yellow.replacement.extras = [{ type: "freight", cost: "50" }];
var yq = E.quoteFromState(yellow);
check(E.formatMoney(yq.sellCents) === "$4,495.00", "green example line total without buffer");
check(E.formatMoney(yq.costCents) === "$2,910.00", "green example cost is still computed");
check(yq.marginText === "35.26%" && yq.flag === "green" && yq.suggestedCents == null, "35.26% is green with no suggested price");
check(E.formatDollars(yq.customerTotalCents) === "$4,495", "green quote total has no cents");

var atFloor = E.marginStatus(492308, 320000);
check(atFloor.level === "green" && atFloor.marginText === "35.00%", "exactly 35% is green, not red");
check(E.settings.targetMarginPercent === 35 && E.settings.warnMarginPercent == null, "warn margin is off");
E.settings.warnMarginPercent = 40;
var turnedOn = E.marginStatus(492308, 320000);
check(turnedOn.level === "yellow", "setting warnMarginPercent to 40 turns the yellow band back on");
E.settings.warnMarginPercent = null;

var bow = null;
var bi;
for (bi = 0; bi < E.settings.priceBooks.length; bi++) {
  if (E.settings.priceBooks[bi].id === "bow") bow = E.settings.priceBooks[bi];
  check(E.settings.priceBooks[bi].overtimeRate == null, E.settings.priceBooks[bi].id + " overtime is still a placeholder");
  check(E.hasOvertime(E.settings.priceBooks[bi]) === false, E.settings.priceBooks[bi].id + " overtime stays off the page");
}
bow.overtimeRate = 200;
var ot = E.blankState();
ot.mode = "replacement";
ot.priceBookId = "bow";
ot.replacement.hours = "0";
ot.replacement.otHours = "4";
ot.replacement.extras = [];
var otq = E.quoteFromState(ot);
check(line(otq, "Installation", "Labor").sellCents === 80000, "overtime hours bill at the OT rate with no buffer");
bow.overtimeRate = null;

var mail = E.emailFromState(repl);
var dash = " \u2014 ";
check(mail.subject === "Unit parts replacement" + dash + "$7,122", "email subject is job name + whole-dollar total");
var body = mail.body;
check(body.indexOf("Accutemp quote estimate") !== -1 && body.indexOf("Accutemp Bow quote estimate") === -1, "email title is Accutemp quote estimate");
check(body.indexOf("Price book: Bow") !== -1, "email has the price book");
check(body.indexOf("Mode: Replacement / Install") !== -1, "email has the mode");
check(body.indexOf("Site walked: Yes") !== -1, "email has the site walk");
check(body.indexOf("Crane needed: No") !== -1, "email has crane");
check(body.indexOf("Electrical needed: Yes") !== -1, "email has electrical");
check(body.indexOf("Access / rigging: Yes") !== -1, "email has access / rigging");
check(body.indexOf("Curb adapter needed: No") !== -1, "email has curb adapter");
check(body.indexOf("1) COMPRESSOR") !== -1 && body.indexOf("$4,320.00") !== -1 && body.indexOf("$3,200.00") !== -1, "email has equipment cost and sell");
check(body.indexOf("16.00 hrs") !== -1 && body.indexOf("20.00 billable hrs") === -1 && body.indexOf("buffer") === -1, "email bills entered hours with no buffer line");
check(body.indexOf("Price book: Bow") !== -1 && body.indexOf("$145.00") !== -1 && body.indexOf("$2,320.00") !== -1, "email labor shows the price book, billable rate, and sell");
check(body.indexOf("$85") === -1 && body.indexOf("$1,360.00") === -1, "email does not show the labor cost rate or labor cost dollars");
check(body.indexOf("TRUCK CHARGE") !== -1 && body.indexOf("$100.00") !== -1, "email has the truck");
check(body.indexOf("Customer total: $7,122") !== -1 && body.indexOf("Customer total: $7,122.00") === -1, "email total is whole dollars");
check(body.indexOf("Cost to Accutemp") === -1 && body.indexOf("Internal cost") === -1, "email hides the cost total");
check(body.indexOf("Margin: 30.91%") !== -1, "email has the margin");
check(body.indexOf("RED FLAG. Under the 35% floor. Suggested customer total for 35%: $7,570") !== -1, "email has the red flag and the whole-dollar 35% price");
check(body.indexOf("40%") === -1 && body.indexOf("Warn margin") === -1 && body.indexOf("YELLOW") === -1, "email does not mention the disabled warn margin");
check(body.indexOf("1) COMPRESSOR\n   Cost $3,200.00 | 1.35x | sell $4,320.00\n") !== -1, "email numbers the equipment line with a cost multiplier");
check(body.indexOf("3) FREIGHT\n   Flat $50.00 | 1x | sell $50.00\n\n4) R-410A REFRIGERANT\n   Qty 1 lb x $10.00 cost | 3.13x | sell $31.25\n") !== -1, "freight and R-410A use cost multipliers");
var yellowMail = E.emailFromState(yellow);
check(yellowMail.body.indexOf("Margin:") === -1 && yellowMail.body.indexOf("RED FLAG") === -1 && yellowMail.body.indexOf("YELLOW") === -1, "a green quote email hides the margin");
check(body.indexOf("Tech: Field tech") !== -1, "email has the tech name");
check(body.indexOf("Need fan motor, compressor, filter drier.") !== -1, "email has the notes");
var addr = E.settings.exportEmail;
check(body.indexOf(addr) === -1 && mail.subject.indexOf(addr) === -1, "email body and subject do not show the mailbox");
check(E.pdfFileName(repl, new Date(2026, 11, 13)) === "Estimate - Unit parts replacement - 2026-12-13.pdf", "PDF file name is Estimate - job - date");
var pdfText = E.pdfBlocks(repl, E.quoteFromState(repl)).map(function (b) { return b.text; }).join("\n");
check(pdfText.indexOf("Accutemp quote estimate") !== -1 && pdfText.indexOf("Accutemp Bow quote estimate") === -1, "PDF title is Accutemp quote estimate");
check(pdfText.indexOf("1) COMPRESSOR") !== -1 && pdfText.indexOf("4) R-410A REFRIGERANT") !== -1, "PDF lists numbered item names");
check(pdfText.indexOf("Site walked: Yes") !== -1 && pdfText.indexOf("Crane needed: No") !== -1 && pdfText.indexOf("Curb adapter needed: No") !== -1, "PDF includes the site-walk checklist");
check(pdfText.indexOf("RED FLAG. Under the 35% floor. Suggested customer total for 35%: $7,570") !== -1, "PDF includes the red flag");
check(pdfText.indexOf("Cost to Accutemp") === -1 && pdfText.indexOf("Customer total: $7,122") !== -1, "PDF total is whole dollars and hides cost");
check(pdfText.indexOf("$85") === -1 && pdfText.indexOf("$1,360.00") === -1 && pdfText.indexOf("$145.00") !== -1, "PDF shows the billable rate and hides labor cost");
check(pdfText.indexOf("buffer") === -1, "PDF does not mention a labor buffer");
check(pdfText.indexOf(addr) === -1 && pdfText.toLowerCase().indexOf(addr.split("@")[0].toLowerCase()) === -1, "PDF text does not contain the mailbox");
var pdfYellow = E.pdfBlocks(yellow, yq).map(function (b) { return b.text; }).join("\n");
check(pdfYellow.indexOf("Margin:") === -1 && pdfYellow.indexOf("RED FLAG") === -1, "PDF hides margin when at or above the floor");
var itemCount = E.pdfBlocks(repl, pq).filter(function (b) { return b.kind === "item"; }).length;
var ruleCount = E.pdfBlocks(repl, pq).filter(function (b) { return b.kind === "rule"; }).length;
check(itemCount >= 8 && ruleCount === itemCount, "each PDF line item is followed by a divider");
check(mail.href.indexOf("mailto:" + addr + "?subject=") === 0, "mailto uses the settings mailbox");

var repairMail = E.emailFromState(repair);
check(repairMail.body.indexOf("Site walk: not used on Repair / T&M") !== -1, "repair email says site walk is not used");
check(repairMail.body.indexOf("$2,320.00") !== -1 && repairMail.body.indexOf("$1,237.90") !== -1, "repair email has labor and part sell");
check(repairMail.body.indexOf("Internal cost") === -1 && repairMail.body.indexOf("Cost to Accutemp") === -1, "repair email hides the cost total");
check(rq.customerTotalCents === 365800 && rq.marginText === "49.28%", "repair total rounds up and the margin percent stays on the line total");
check(repairMail.body.indexOf("$85") === -1 && repairMail.body.indexOf("$1,360.00") === -1, "repair email does not show labor cost");
check(E.settings.internalLaborCostPerHour === 85, "the labor cost rate stays in settings");
var gases = E.settings.refrigerants;
var r410 = null;
var gi;
for (gi = 0; gi < gases.length; gi++) if (gases[gi].id === "r410a") r410 = gases[gi];
check(r410 && r410.markupPercent == null && r410.defaultUnitCost == null, "R-410A has no flat gas markup and no prefilled cost");
check(gases.length >= 9, "refrigerant list includes the named gases");
check(E.refrigerantDefaultMarkup("bow", "10") === 212.5, "Bow refrigerant $/lb under $99.99 defaults to 212.5% (3.13x)");
check(E.refrigerantDefaultMarkup("bow", "162.45") === 183.2, "Bow refrigerant higher $/lb steps down to 183.2% (2.83x)");
check(E.refrigerantDefaultMarkup("contract", "10") === 212.5, "Contract Commercial uses the same refrigerant parts tiers");
check(E.refrigerantDefaultMarkup("state", "10") === 10, "State refrigerant stays flat 10% (1.10x) at any cost");
check(E.refrigerantDefaultMarkup("state", "500") === 10, "State refrigerant stays 1.10x on a high $/lb");
check(E.formatMultiplier(E.refrigerantDefaultMarkup("bow", "10")) === "3.13x", "low $/lb displays as 3.13x");
check(E.formatMultiplier(E.refrigerantDefaultMarkup("bow", "162.45")) === "2.83x", "mid $/lb displays as 2.83x");
check(E.formatMultiplier(E.refrigerantDefaultMarkup("state", "10")) === "1.1x", "State refrigerant displays as 1.1x");
var r454 = E.blankState();
r454.mode = "replacement";
r454.replacement.extras = [{ type: "refrigerant", gas: "r454b", qty: "2", unitCost: "12" }];
var gq = E.quoteFromState(r454);
check(line(gq, "Installation", "R-454B refrigerant").sellCents === 7500, "R-454B $12/lb uses the 3.13x parts-tier default");
var rHigh = E.blankState();
rHigh.mode = "replacement";
rHigh.priceBookId = "bow";
rHigh.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "162.45" }];
var hq = E.quoteFromState(rHigh);
check(line(hq, "Installation", "R-410A refrigerant").sellCents === 46006, "higher $/lb steps down a parts tier");
check((line(hq, "Installation", "R-410A refrigerant").detail || "").indexOf("2.83x") !== -1, "higher $/lb detail shows 2.83x");
var rState = E.blankState();
rState.mode = "replacement";
rState.priceBookId = "state";
rState.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "10" }];
var stq = E.quoteFromState(rState);
check(line(stq, "Installation", "R-410A refrigerant").sellCents === 1100, "State refrigerant $10/lb sells at 1.10x");
check((line(stq, "Installation", "R-410A refrigerant").detail || "").indexOf("1.1x") !== -1, "State refrigerant detail shows 1.1x");
var rBookChange = E.blankState();
rBookChange.mode = "replacement";
rBookChange.priceBookId = "bow";
rBookChange.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "10" }];
check(line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").sellCents === 3125, "draft without override uses Bow 3.13x");
rBookChange.priceBookId = "state";
check(line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").sellCents === 1100, "saved draft without override updates when the price book changes");
rBookChange.replacement.extras[0].unitCost = "162.45";
rBookChange.priceBookId = "bow";
check(line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").sellCents === 46006, "saved draft without override updates when $/lb changes");
var laborShown = line(pq, "Installation", "Labor").detail || line(pq, "Installation", "Labor").emailLines.join("\n");
check(laborShown.indexOf("$85") === -1 && laborShown.indexOf("1,360") === -1 && laborShown.indexOf("buffer") === -1, "on-screen labor detail hides labor cost and buffer");
check(repairMail.body.indexOf("Margin:") === -1 && repairMail.body.indexOf("RED FLAG") === -1, "green repair email hides the margin");
check(repairMail.body.indexOf("1) HOURS\n") !== -1, "repair email numbers the labor line");
check(E.emailFromState(low).body.indexOf("RED FLAG. Under the 40% floor. Suggested customer total for 40%: $2,267") !== -1, "a low repair margin is a red flag at the 40% floor");
check(repairMail.subject === "Salem RTU" + dash + "$3,658", "repair subject uses the rounded-up total");
var blankJob = E.blankState();
blankJob.mode = "repair";
blankJob.jobName = "";
blankJob.repair.parts = [];
check(E.emailFromState(blankJob).subject.indexOf("Estimate" + dash) === 0 && E.emailFromState(blankJob).subject.indexOf("Bow estimate") === -1, "blank job email subject falls back to Estimate");

var vendorOnly = E.blankState();
vendorOnly.mode = "replacement";
vendorOnly.priceBookId = "bow";
vendorOnly.replacement.siteWalked = "yes";
vendorOnly.replacement.equipment = [];
vendorOnly.replacement.extras = [{
  type: "vendorQuote",
  vendorName: "FW Webb",
  quoteNumber: "Q-1001",
  cost: "4488.49"
}];
var vo = E.quoteFromState(vendorOnly);
check(E.formatMoney(vo.costCents) === "$4,488.49", "vendor-only job cost is the vendor total");
check(vo.vendorTier && vo.vendorTier.targetMarginPercent === 42 && vo.vendorTier.floorMarginPercent === 40, "vendor-only under $5,000 uses the small quoted job tier");
check(E.formatDollars(vo.customerTotalCents) === "$7,739", "vendor-only $4,488.49 at 42% ceils to $7,739");
check(line(vo, "Installation", "Materials (per vendor quote)") != null, "vendor quote shows as Materials (per vendor quote)");
check(line(vo, "Truck", "Truck charge") == null, "vendor-priced jobs drop the $0-cost truck line");
check(vo.vendorTargetText === "Target 42% (small quoted job)", "vendor tier label shows the target margin");
check(vo.flag === "green", "vendor-only priced to 42% is above the 40% floor");
var voMail = E.emailFromState(vendorOnly).body;
check(voMail.indexOf("Vendor: FW Webb") !== -1 && voMail.indexOf("Quote #: Q-1001") !== -1, "email lists the vendor name and quote number");
check(voMail.indexOf("Vendor quote total (cost): $4,488.49") !== -1, "email shows Vendor quote total (cost)");
check((line(vo, "Installation", "Materials (per vendor quote)").detail || "").indexOf("cost") === -1, "on-screen vendor materials detail hides cost");
check(voMail.indexOf("Target 42% (small quoted job)") !== -1, "email includes the vendor tier target text");

var vendorBig = E.blankState();
vendorBig.mode = "replacement";
vendorBig.priceBookId = "bow";
vendorBig.replacement.siteWalked = "yes";
vendorBig.replacement.hours = "16";
vendorBig.replacement.equipment = [];
vendorBig.replacement.extras = [{
  type: "vendorQuote",
  vendorName: "FW Webb",
  quoteNumber: "Q-2002",
  cost: "4488.49"
}];
var vb = E.quoteFromState(vendorBig);
check(E.formatMoney(vb.costCents) === "$5,848.49", "combined vendor + unbuffered labor cost is $5,848.49");
check(vb.vendorTier && vb.vendorTier.targetMarginPercent === 38, "combined job over $5,000 uses the 38% install tier");
check(E.formatDollars(vb.customerTotalCents) === "$9,434", "combined vendor job at 38% ceils to $9,434");
check(line(vb, "Installation", "Labor") != null && line(vb, "Installation", "Materials (per vendor quote)") != null, "combined vendor job keeps labor and materials lines");
check(vb.flag === "green", "combined vendor job priced to 38% is above the 35% floor");

var boundarySmall = E.pickVendorMarginTier(500000);
var boundaryLarge = E.pickVendorMarginTier(500001);
check(boundarySmall.targetMarginPercent === 42 && boundarySmall.label === "Small quoted job", "exactly $5,000 job cost stays in the small tier");
check(boundaryLarge.targetMarginPercent === 38 && boundaryLarge.label === "Install / large job", "one cent over $5,000 uses the install / large tier");

var settingsSrc = fs.readFileSync(path.join(dir, "settings.js"), "utf8");
check(settingsSrc.indexOf("$4,320") !== -1 && settingsSrc.indexOf("$4,923.08") !== -1, "settings.js documents line markup vs margin price");
check(settingsSrc.indexOf("not a 35% margin") !== -1, "settings.js says a 35% line markup is not a 35% margin");
check(settingsSrc.indexOf("TODO") !== -1, "overtime placeholders are marked TODO");
check(settingsSrc.indexOf("marginTiers") !== -1 && settingsSrc.indexOf("Small quoted job") !== -1, "settings.js has vendorQuote margin tiers");
var emails = settingsSrc.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/ig) || [];
check(emails.length === 1 && emails[0] === addr, "settings.js has one mailbox");

var localName = addr.split("@")[0].toLowerCase();
["index.html", "app.js", "styles.css", "test.html", "test.js"].forEach(function (name) {
  var file = path.join(dir, name);
  if (!fs.existsSync(file)) {
    if (name === "test.html") return;
    check(false, name + " exists");
    return;
  }
  var src = fs.readFileSync(file, "utf8");
  check(src.indexOf(addr) === -1, name + " does not contain the mailbox");
  check(src.toLowerCase().indexOf(localName) === -1, name + " does not contain the mailbox name");
});

var page = fs.readFileSync(path.join(dir, "index.html"), "utf8");
check(page.indexOf("Accutemp · Commercial Service") !== -1 && page.indexOf("Accutemp Bow · Commercial Service") === -1, "header eyebrow is Accutemp · Commercial Service");
check(page.indexOf("Entered hours are billed as entered.") !== -1 && page.indexOf("25%") === -1, "replacement labor hint has no 25% buffer");
check(page.indexOf("<title>Quote Estimator</title>") !== -1 && page.indexOf("Bow Quote Estimator") === -1, "page title is Quote Estimator");
check(page.indexOf(">Quote Estimator<") !== -1, "page h1 is Quote Estimator");
check(page.indexOf("Email Estimate") === -1 && page.indexOf("emailBtn") === -1, "Email Estimate button is removed");
check(page.indexOf(">Save PDF<") !== -1, "button text is Save PDF");
check(page.indexOf(">Share PDF<") !== -1, "button text is Share PDF");
check(page.indexOf(">Attach vendor quote<") !== -1, "button text is Attach vendor quote");
check(page.indexOf("book-select") !== -1, "price book select has a visible dropdown class");
check(page.indexOf("jspdf.umd.min.js") !== -1, "jsPDF is loaded from the estimator folder");
check(page.indexOf(">Clear/New<") !== -1, "button text is Clear/New");
check(page.indexOf("test.html") === -1, "test page is not linked");
check(!/<a\s/i.test(page), "estimator page has no links out");
check(page.indexOf("settings.js") !== -1 && page.indexOf("app.js") !== -1, "page loads settings then the app");
var attachInputMatch = page.match(/<input[^>]*id="vendorAttachInput"[^>]*>/);
check(!!attachInputMatch, "vendor quote file input is on the page");
if (attachInputMatch) {
  var attachTag = attachInputMatch[0];
  check(attachTag.indexOf("capture") === -1, "vendor quote file input has no capture attribute");
  check(/accept="application\/pdf,image\/\*,\.pdf"/.test(attachTag), "vendor quote file input accepts PDF and images");
  check(/\smultiple\b/.test(attachTag), "vendor quote file input allows multiple files");
}
var appSrc = fs.readFileSync(path.join(dir, "app.js"), "utf8");
check(appSrc.indexOf("navigator.share") !== -1 && appSrc.indexOf("text: mail.body") !== -1, "Share PDF includes estimate text with files");
check(appSrc.indexOf("mailto:") === -1 || appSrc.indexOf("window.location.href = mail.href") === -1, "Share does not open a mailto to the office mailbox");
check(E.formatMultiplier(212.5) === "3.13x" && E.formatMultiplier(200) === "3x" && E.formatMultiplier(35) === "1.35x" && E.formatMultiplier(0) === "1x", "markups display as cost multipliers");
check(E.parseMultiplierToMarkup("1.35", 0) === 35 && E.parseMultiplierToMarkup("3", 0) === 200, "cost multipliers parse back to markup percents");
var titled = E.blankState();
titled.jobName = "Salem RTU";
check(E.estimateShareTitle(titled) === "Estimate - Salem RTU", "share title is Estimate - customer/site");
var eqAdj = E.blankState();
eqAdj.mode = "replacement";
eqAdj.replacement.siteWalked = "yes";
eqAdj.replacement.equipment = [{ description: "Compressor", cost: "3200", markupPercent: 20, multiplier: "1.2" }];
eqAdj.replacement.extras = [];
var eqq = E.quoteFromState(eqAdj);
check(line(eqq, "Equipment", "Compressor").sellCents === 384000, "equipment cost multiplier is adjustable per line");
check(eqq.marginHints.some(function (h) { return h.indexOf("Equipment multiplier is below the default") !== -1; }), "below-floor margin points at a low equipment multiplier");
var refAdj = E.blankState();
refAdj.mode = "replacement";
refAdj.replacement.siteWalked = "yes";
refAdj.replacement.equipment = [];
refAdj.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "10", markupPercent: 50, multiplier: "1.5", markupOverride: true }];
var rqAdj = E.quoteFromState(refAdj);
check(line(rqAdj, "Installation", "R-410A refrigerant").sellCents === 1500, "refrigerant cost multiplier is adjustable per line");
refAdj.priceBookId = "state";
refAdj.replacement.extras[0].unitCost = "162.45";
rqAdj = E.quoteFromState(refAdj);
check(line(rqAdj, "Installation", "R-410A refrigerant").sellCents === 24368, "edited refrigerant multiplier stays put when $/lb and price book change");
check((line(rqAdj, "Installation", "R-410A refrigerant").detail || "").indexOf("1.5x") !== -1, "edited refrigerant line still shows the override multiplier");

["index.html", "app.js", "styles.css", "cards.js", "README.md", "supplyfinder/index.html"].forEach(function (name) {
  var src = fs.readFileSync(path.join(dir, "..", name), "utf8");
  check(src.toLowerCase().indexOf("estimator") === -1, "existing " + name + " does not mention the estimator");
});

var sw = fs.readFileSync(path.join(dir, "..", "sw-ref.js"), "utf8");
check(sw.indexOf('scope.pathname + "estimator"') !== -1, "field-reference service worker leaves /estimator/ alone");

function parseCSV(s) {
  var rows = [];
  var row = [];
  var cur = "";
  var q = false;
  var i, c;
  for (i = 0; i < s.length; i++) {
    c = s.charAt(i);
    if (q) {
      if (c === '"') {
        if (s.charAt(i + 1) === '"') { cur += '"'; i++; }
        else q = false;
      } else cur += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
    else if (c !== "\r") cur += c;
  }
  if (cur.length || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

var csvPath = process.argv[2];
if (csvPath) {
  var rows = parseCSV(fs.readFileSync(csvPath, "utf8"));
  var okTier = 0;
  var badTier = 0;
  var priceOff = 0;
  var priced = 0;
  var r, costCents, pct, labelPct, sell, csvPrice;
  for (r = 1; r < rows.length; r++) {
    if (!rows[r][3]) continue;
    costCents = E.parseMoneyToCents(rows[r][3]);
    pct = E.tierMarkupPercent(costCents);
    labelPct = parseFloat(rows[r][4]);
    if (Math.abs(labelPct - pct) > 0.001) badTier++;
    else okTier++;
    sell = E.applyMarkupCents(costCents, pct);
    csvPrice = E.parseMoneyToCents(rows[r][8]);
    priced++;
    if (sell !== csvPrice) priceOff++;
  }
  check(badTier === 0, "CSV tiers: " + okTier + " rows match, " + badTier + " do not");
  console.log("NOTE  CSV unit prices: " + (priced - priceOff) + " match nearest-cent, " + priceOff + " differ (BuildOps pennies)");
}

console.log(fails.length ? fails.length + " FAILED" : "ALL PASSED");
process.exit(fails.length ? 1 : 0);
