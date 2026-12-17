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
check(line(rq, "Truck", "Truck charge") == null, "Bow T&M truck defaults to No"); repair.truckBySection.repair = true; rq = E.quoteFromState(repair); check(line(rq, "Truck", "Truck charge").sellCents === 10000, "Bow T&M truck is $100 when on");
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
check(line(pq, "Equipment", "Compressor").sellCents === 503367, "replacement equipment line takes the 38% job margin after labor");
check(line(pq, "Installation", "Labor").sellCents === 232000, "16 replacement hrs bill at 16 x $145 = $2,320 (labor is not spread)");
check((line(pq, "Installation", "Labor").detail || "").indexOf("16.00 hrs \u00d7 $145.00 = $2,320.00") !== -1, "replacement labor readout matches hours x rate");
check(line(pq, "Installation", "Labor").costCents === 136000, "16 quoted hrs cost Accutemp $1,360 (was $1,700 with 25% buffer)");
check((line(pq, "Installation", "Labor").detail || "").indexOf("buffer") === -1, "replacement labor detail does not mention a buffer");
check(line(pq, "Installation", "R-410A refrigerant").sellCents === 3125, "R-410A $10/lb sells at the price book 3.125x = $31.25");
check((line(pq, "Installation", "R-410A refrigerant").detail || "").indexOf("3.13x") !== -1, "R-410A detail shows the 3.13x price book multiplier");
check((line(pq, "Installation", "R-410A refrigerant").detail || "").indexOf("price book refrigerant markup") !== -1, "R-410A detail notes the price book refrigerant markup");
check(line(pq, "Installation", "Recovery").sellCents === 15730, "recovery is priced with the 38% job margin");
check(line(pq, "Truck", "Truck charge").sellCents === 10000, "Bow replacement truck is $100");
function truckSell(bookId, mode) {
  var s = E.blankState();
  s.mode = mode;
  s.priceBookId = bookId;
  s.truckBySection = { repair: true, quoted: true, replacement: true };
  if (mode === "repair") s.repair.parts = [];
  else if (mode === "quoted") {
    s.quoted.parts = [];
    s.quoted.siteWalked = "yes";
  } else {
    s.replacement.extras = [];
    s.replacement.equipment = [];
  }
  var found = line(E.quoteFromState(s), "Truck", "Truck charge");
  return found ? found.sellCents : 0;
}
check(truckSell("contract", "repair") === 10000, "Contract Commercial T&M truck is $100");
check(truckSell("bow", "repair") === 10000, "Bow T&M truck is $100 when on");
check(truckSell("state", "repair") === 0, "State T&M truck charge is $0");
var bowOff = E.blankState();
bowOff.mode = "repair";
bowOff.priceBookId = "bow";
bowOff.truckBySection.repair = false;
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
check(E.formatMoney(pq.sellCents) === "$8,035.48", "replacement total = 38% margin sell without truck + $100 truck");
check(pq.marginSellCents === 793548 && pq.truckSellCents === 10000, "replacement margin uses sell without the truck");
check(E.formatMoney(pq.costCents) === "$4,920.00", "replacement cost to Accutemp without buffer");
check(pq.marginText === "38.00%", "replacement still lands at 38% (truck excluded): refrigerant keeps its price book markup and the other lines make up the difference");
check(pq.flag === "green" && pq.floorMarginPercent === 30, "default replacement at 38% is green; floor is 30%");
check(E.formatDollars(pq.customerTotalCents) === "$8,036", "customer total rounds up to a whole dollar");
check(pq.customerTotalCents === 803600, "pennies round up to the next dollar");
check(pq.suggestedCents == null, "green replacement has no suggested price");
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
check(line(sq, "Equipment", "Compressor").sellCents === 516129, "State replacement equipment is priced to the 38% job margin");
stateEquip.replacement.extras = [{ type: "material", description: "Valve", qty: "1", unitCost: "216.49" }];
sq = E.quoteFromState(stateEquip);
check(line(sq, "Installation", "Valve").sellCents === 34918, "replacement material is priced with the 38% job margin, not State 10%");

var fresh = E.quoteFromState((function () {
  var s = E.blankState();
  s.mode = "replacement";
  return s;
})());
check(E.formatMoney(fresh.sellCents) === "$100.00", "a new replacement is truck only until extras are added");
check(fresh.flag !== "red", "truck alone is not red (truck is not in the margin)");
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
check(E.formatMoney(yq.sellCents) === "$4,793.55", "green example is priced to the 38% job margin plus truck");
check(E.formatMoney(yq.costCents) === "$2,910.00", "green example cost is still computed");
check(yq.marginText === "38.00%" && yq.flag === "green" && yq.suggestedCents == null, "38.00% is green with no suggested price");
check(E.formatDollars(yq.customerTotalCents) === "$4,794", "green quote total rounds up to a whole dollar");

var atFloor = E.marginStatus(457143, 320000, { floorMarginPercent: 30 });
check(atFloor.level === "green" && atFloor.marginText === "30.00%", "exactly 30% on replacement is green, not red");
check(E.marginStatus(457000, 320000, { floorMarginPercent: 30 }).level === "red", "just under 30% on replacement is red");
check(E.settings.targetMarginPercent === 38 && E.settings.replacementFloorMarginPercent === 30 && E.settings.warnMarginPercent == null, "replacement target 38%, floor 30%, warn margin off");
E.settings.warnMarginPercent = 45;
var turnedOn = E.marginStatus(516129, 320000);
check(turnedOn.level === "yellow", "setting warnMarginPercent above the floor turns the yellow band back on");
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
check(line(otq, "Installation", "Labor").costCents === 34000, "overtime hours still cost Accutemp at the internal rate");
check(line(otq, "Installation", "Labor").sellCents === 80000, "overtime labor sell is OT hours x OT rate (4 x $200)");
check((line(otq, "Installation", "Labor").detail || "").indexOf("Overtime: 4.00 hrs \u00d7 $200.00 = $800.00") !== -1, "overtime readout matches OT hours x OT rate");
bow.overtimeRate = null;

var mail = E.emailFromState(repl);
var dash = ": ";
check(mail.subject === "Unit parts replacement" + dash + "$8,036", "email subject is job name + whole-dollar total");
var body = mail.body;
check(body.indexOf("Accutemp quote estimate") !== -1 && body.indexOf("Accutemp Bow quote estimate") === -1, "email title is Accutemp quote estimate");
check(body.indexOf("Price book: Bow") !== -1, "email has the price book");
check(body.indexOf("Mode: Replacement / Install") !== -1, "email has the mode");
check(body.indexOf("Site walked: Yes") !== -1, "email has the site walk");
check(body.indexOf("Crane needed: No") !== -1, "email has crane");
check(body.indexOf("Electrical needed: Yes") !== -1, "email has electrical");
check(body.indexOf("Access / rigging: Yes") !== -1, "email has access / rigging");
check(body.indexOf("Curb adapter needed: No") !== -1, "email has curb adapter");
check(body.indexOf("1) COMPRESSOR") !== -1 && body.indexOf("Sell $5,033.67") !== -1 && body.indexOf("$3,200.00") === -1, "email has equipment sell and no equipment cost");
check(body.indexOf("16.00 hrs") !== -1 && body.indexOf("20.00 billable hrs") === -1 && body.indexOf("buffer") === -1, "email bills entered hours with no buffer line");
check(body.indexOf("Price book: Bow") !== -1 && body.indexOf("16.00 hrs \u00d7 $145.00 = $2,320.00") !== -1, "email labor shows hours x the price book rate");
check(body.indexOf("$85") === -1 && body.indexOf("$1,360.00") === -1, "email does not show the labor cost rate or labor cost dollars");
check(body.indexOf("TRUCK CHARGE") !== -1 && body.indexOf("$100.00") !== -1, "email has the truck");
check(body.indexOf("Customer total: $8,036") !== -1 && body.indexOf("Customer total: $8,036.00") === -1, "email total is whole dollars");
check(body.indexOf("Cost to Accutemp") === -1 && body.indexOf("Internal cost") === -1, "email hides the cost total");
check(body.indexOf("Margin:") === -1 && body.indexOf("RED FLAG") === -1, "green replacement email hides the margin");
check(body.indexOf("Warn margin") === -1 && body.indexOf("YELLOW") === -1, "email does not mention the disabled warn margin");
check(body.indexOf("1) COMPRESSOR\n   Sell $5,033.67\n") !== -1, "email numbers the equipment line with its sell only");
check(body.indexOf("3) FREIGHT\n   Sell $78.65\n\n4) R-410A REFRIGERANT\n   Qty 1 lb\n   Sell $31.25\n") !== -1, "freight and R-410A show sell only in the email");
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
check(pdfText.indexOf("RED FLAG") === -1 && pdfText.indexOf("Customer total: $8,036") !== -1, "PDF total is whole dollars and has no red flag on a green quote");
check(pdfText.indexOf("Cost to Accutemp") === -1, "PDF hides cost");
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
check(r410 && r410.markupPercent == null && r410.defaultUnitCost === 12.20, "R-410A prefills the BuildOps $/lb cost 12.20");
check(gases.length >= 9, "refrigerant list includes the named gases");
check(E.refrigerantDefaultMarkup("bow", "10") === 212.5, "Bow refrigerant $/lb under $99.99 defaults to 212.5% (3.13x)");
check(E.refrigerantDefaultMarkup("bow", "162.45") === 212.5, "Bow refrigerant keeps 212.5% (3.13x) at a higher $/lb");
check(E.refrigerantDefaultMarkup("contract", "10") === 212.5, "Contract Commercial uses the same refrigerant parts tiers");
check(E.refrigerantDefaultMarkup("state", "10") === 10, "State refrigerant stays flat 10% (1.10x) at any cost");
check(E.refrigerantDefaultMarkup("state", "500") === 10, "State refrigerant stays 1.10x on a high $/lb");
check(E.formatMultiplier(E.refrigerantDefaultMarkup("bow", "10")) === "3.13x", "low $/lb displays as 3.13x");
check(E.formatMultiplier(E.refrigerantDefaultMarkup("bow", "162.45")) === "3.13x", "higher $/lb still displays as 3.13x");
check(E.formatMultiplier(E.refrigerantDefaultMarkup("state", "10")) === "1.1x", "State refrigerant displays as 1.1x");
var r454 = E.blankState();
r454.mode = "replacement";
r454.replacement.extras = [{ type: "refrigerant", gas: "r454b", qty: "2", unitCost: "12" }];
var gq = E.quoteFromState(r454);
check(line(gq, "Installation", "R-454B refrigerant").costCents === 2400, "R-454B $12/lb x 2 keeps a $24 cost");
check((line(gq, "Installation", "R-454B refrigerant").detail || "").indexOf("price book refrigerant markup") !== -1, "R-454B without override uses the price book refrigerant markup");
var rHigh = E.blankState();
rHigh.mode = "replacement";
rHigh.priceBookId = "bow";
rHigh.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "162.45" }];
var hq = E.quoteFromState(rHigh);
check(line(hq, "Installation", "R-410A refrigerant").costCents === 16245, "higher $/lb keeps its Accutemp cost");
check((line(hq, "Installation", "R-410A refrigerant").detail || "").indexOf("price book refrigerant markup") !== -1, "higher $/lb without override still uses the price book refrigerant markup");
var rState = E.blankState();
rState.mode = "replacement";
rState.priceBookId = "state";
rState.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "10" }];
var stq = E.quoteFromState(rState);
check(line(stq, "Installation", "R-410A refrigerant").costCents === 1000, "State refrigerant keeps $/lb cost");
check((line(stq, "Installation", "R-410A refrigerant").detail || "").indexOf("price book refrigerant markup") !== -1, "State refrigerant without override uses its own flat markup");
var rBookChange = E.blankState();
rBookChange.mode = "replacement";
rBookChange.priceBookId = "bow";
rBookChange.replacement.extras = [{ type: "refrigerant", gas: "r410a", qty: "1", unitCost: "10" }];
check(line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").costCents === 1000, "draft without override keeps refrigerant cost");
check((line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").detail || "").indexOf("price book refrigerant markup") !== -1, "draft without override stays on the price book refrigerant markup");
rBookChange.priceBookId = "state";
check((line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").detail || "").indexOf("price book refrigerant markup") !== -1, "saved draft without override follows the price book refrigerant markup when the price book changes");
rBookChange.replacement.extras[0].unitCost = "162.45";
rBookChange.priceBookId = "bow";
check(line(E.quoteFromState(rBookChange), "Installation", "R-410A refrigerant").costCents === 16245, "saved draft without override updates cost when $/lb changes");
var laborShown = line(pq, "Installation", "Labor").detail || line(pq, "Installation", "Labor").emailLines.join("\n");
check(laborShown.indexOf("$85") === -1 && laborShown.indexOf("1,360") === -1 && laborShown.indexOf("buffer") === -1, "on-screen labor detail hides labor cost and buffer");
check(repairMail.body.indexOf("Margin:") === -1 && repairMail.body.indexOf("RED FLAG") === -1, "green repair email hides the margin");
check(repairMail.body.indexOf("1) HOURS\n") !== -1, "repair email numbers the labor line");
check(E.quoteFromState(low).flag === "red" && E.emailFromState(low).body.indexOf("RED FLAG") === -1 && E.emailFromState(low).body.indexOf("$2,267") === -1, "a low repair margin is a red flag at the 40% floor on screen, and the email leaves out the red flag and suggested total");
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
check(vo.floorMarginPercent === 30, "vendor-only replacement uses the 30% floor");
check(E.formatDollars(vo.customerTotalCents) === "$7,340", "vendor-only $4,488.49 at 38% + $100 truck ceils to $7,340");
check(line(vo, "Installation", "Materials (per vendor quote)") != null, "vendor quote shows as Materials (per vendor quote)");
check(line(vo, "Truck", "Truck charge") != null && line(vo, "Truck", "Truck charge").sellCents === 10000, "vendor replacement keeps the $100 truck when on");
check(vo.flag === "green", "vendor-only priced to 38% is green");
var voMail = E.emailFromState(vendorOnly).body;
check(voMail.indexOf("Vendor: FW Webb") !== -1 && voMail.indexOf("Quote #: Q-1001") !== -1, "email lists the vendor name and quote number");
check(voMail.indexOf("Vendor quote total (cost)") === -1 && voMail.indexOf("$4,488.49") === -1, "email leaves out the vendor quote cost");
check((line(vo, "Installation", "Materials (per vendor quote)").detail || "").indexOf("cost") === -1, "on-screen vendor materials detail hides cost");
check(voMail.indexOf("42%") === -1 && voMail.indexOf("35%") === -1, "vendor replacement email does not use the old 35%/42% numbers");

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
check(vb.floorMarginPercent === 30, "combined vendor job uses the 30% replacement floor");
check(E.formatDollars(vb.customerTotalCents) === "$9,534", "combined vendor job at 38% + truck ceils to $9,534");
check(line(vb, "Installation", "Labor") != null && line(vb, "Installation", "Materials (per vendor quote)") != null, "combined vendor job keeps labor and materials lines");
check(vb.flag === "green", "combined vendor job priced to 38% is green");

var boundarySmall = E.pickVendorMarginTier(500000);
var boundaryLarge = E.pickVendorMarginTier(500001);
check(boundarySmall.targetMarginPercent === 38 && boundarySmall.label === "Vendor quote job", "vendor helper tiers use 38% for small jobs");
check(boundaryLarge.targetMarginPercent === 38 && boundaryLarge.label === "Vendor quote job", "vendor helper tiers use 38% for large jobs");

var settingsSrc = fs.readFileSync(path.join(dir, "settings.js"), "utf8");
check(settingsSrc.indexOf("$4,320") !== -1 && settingsSrc.indexOf("$4,923.08") !== -1, "settings.js documents line markup vs margin price");
check(settingsSrc.indexOf("not a 35% margin") !== -1, "settings.js says a 35% line markup is not a 35% margin");
check(settingsSrc.indexOf("TODO") !== -1, "overtime placeholders are marked TODO");
check(settingsSrc.indexOf("marginTiers") !== -1 && settingsSrc.indexOf("quotedTargetMarginPercent") !== -1, "settings.js has vendor helper tiers and quoted-repair margin settings");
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
check(page.indexOf("Labor is billed at hours \u00d7 the hourly rate.") !== -1 && page.indexOf("25%") === -1, "labor hints say hours x rate and have no 25% buffer");
check(page.indexOf("<title>Pricebook</title>") !== -1 && page.indexOf("Bow Quote Estimator") === -1 && page.indexOf("Quote Estimator") === -1, "page title is Pricebook");
check(page.indexOf("<h1>Pricebook</h1>") !== -1, "page h1 is Pricebook");
check(page.indexOf("Internal use only. Do not send to customers.") !== -1 && page.indexOf("Field estimate for the branch") === -1, "subtitle says internal use only, do not send to customers");
check(page.indexOf("Accutemp · Commercial Service") !== -1, "eyebrow stays Accutemp · Commercial Service");
check(page.indexOf("Email Estimate") === -1 && page.indexOf("emailBtn") === -1, "Email Estimate button is removed");
check(page.indexOf(">Save PDF<") !== -1, "button text is Save PDF");
check(page.indexOf(">Share PDF<") !== -1, "button text is Share PDF");
check(page.indexOf(">Attach vendor quote<") !== -1, "button text is Attach vendor quote");
check(page.indexOf("book-select") !== -1, "price book select has a visible dropdown class");
check(page.indexOf('data-mode-btn="repair"') !== -1 && page.indexOf('data-mode-btn="quoted"') !== -1 && page.indexOf('data-mode-btn="replacement"') !== -1, "page has three quote category buttons");
check(page.indexOf("Quoted repairs") !== -1 && page.indexOf("Replace / Install") !== -1, "category button labels are clear");
check(page.indexOf("jspdf.umd.min.js") !== -1, "jsPDF is loaded from the estimator folder");
var cssSrc = fs.readFileSync(path.join(dir, "styles.css"), "utf8");
check(cssSrc.indexOf(".lbl select.book-select") !== -1, "dropdown styles beat .lbl select specificity");
check(cssSrc.indexOf("background-image:") !== -1 && cssSrc.indexOf("background-size: 18px 18px") !== -1, "dropdown arrow is large enough for a phone");
check(page.indexOf(">Clear/New<") !== -1, "button text is Clear/New");
check(page.indexOf("test.html") === -1, "test page is not linked");
var pageLinks = (page.match(/<a\s[^>]*href="([^"]*)"/gi) || []).map(function (a) { return a.match(/href="([^"]*)"/i)[1]; });
check(pageLinks.length === 5 && pageLinks.indexOf("../") !== -1 && pageLinks.indexOf("../supplyfinder/") !== -1 && pageLinks.indexOf("../serial/") !== -1 && pageLinks.indexOf("../recwriter/") !== -1 && pageLinks.indexOf("../startup/") !== -1, "estimator page links only to the tech reference, the supply finder, the serial decoder, the Rec Writer and Start-up");
check(page.indexOf("settings.js") !== -1 && page.indexOf("app.js") !== -1, "page loads settings then the app");
var attachInputMatch = page.match(/<input[^>]*id="vendorAttachInput"[^>]*>/);
check(!!attachInputMatch, "vendor quote file input is on the page");
(function () {
  var cardAt = page.indexOf('id="vendorAttachCard"');
  var replStart = page.indexOf('<div class="only-replacement">');
  var notesAt = page.indexOf('id="notes"');
  var before = page.slice(0, cardAt);
  var opens = (before.match(/<div\b/g) || []).length;
  var closes = (before.match(/<\/div>/g) || []).length;
  check(cardAt !== -1 && notesAt !== -1 && cardAt < notesAt, "attach vendor quote card sits just before Notes");
  check(page.split('id="vendorAttachCard"').length === 2, "attach vendor quote card appears once");
  var replEnd = page.indexOf('id="vendorAttachCard"') > replStart ? null : null;
  var depthOutside = true;
  var stack = [];
  var re = /<div\b([^>]*)>|<\/div>/g, m;
  while ((m = re.exec(page)) && m.index < cardAt) {
    if (m[0] === "</div>") stack.pop();
    else stack.push(m[1] || "");
  }
  depthOutside = !stack.some(function (attrs) { return /only-(repair|quoted|replacement|quoted-work)/.test(attrs); });
  check(depthOutside, "attach vendor quote card is outside the section-only blocks, so all three sections show it");
})();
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
eqAdj.replacement.equipment = [{ description: "Compressor", cost: "3200", markupPercent: 20, multiplier: "1.2", markupOverride: true }];
eqAdj.replacement.extras = [];
var eqq = E.quoteFromState(eqAdj);
check(line(eqq, "Equipment", "Compressor").sellCents === 384000, "equipment cost multiplier is adjustable per line");
check(eqq.flag === "red" && eqq.marginText === "16.67%", "lowering an equipment multiplier under the 30% floor turns the quote red (truck excluded)");
check(E.formatDollars(eqq.suggestedCents) === "$4,672", "red replacement suggests the 30% price plus the truck, rounded up");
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

var quotedJob = E.blankState();
quotedJob.mode = "quoted";
quotedJob.priceBookId = "bow";
quotedJob.quoted.siteWalked = "yes";
quotedJob.quoted.hours = "4";
quotedJob.quoted.parts = [{ description: "Actuator", qty: "1", unitCost: "200" }];
var qq = E.quoteFromState(quotedJob);
check(qq.modeLabel === "Quoted repairs", "quoted repairs mode label");
check(qq.floorMarginPercent === 40, "quoted repairs floor is 40%");
check(qq.marginText === "50.00%" && qq.flag === "green", "default quoted repair lands at 50% (truck excluded) and is not red");
check(line(qq, "Labor", "Hours").sellCents === 58000, "quoted labor is 4 x $145 = $580");
check(line(qq, "Parts", "Actuator").sellCents === 50000, "quoted part takes the rest of the 50% sell ($1,080 - $580)");
check(E.formatDollars(qq.customerTotalCents) === "$1,180", "quoted repair total = $1,080 + $100 truck");

/* Justin's check: 2 Bow hours + $200 part + truck on. */
var qj = E.blankState();
qj.mode = "quoted";
qj.priceBookId = "bow";
qj.quoted.siteWalked = "yes";
qj.quoted.hours = "2";
qj.quoted.parts = [{ description: "Part", qty: "1", unitCost: "200" }];
var qjq = E.quoteFromState(qj);
check(line(qjq, "Labor", "Hours").sellCents === 29000, "quoted labor sell = 2 x $145 = $290");
check((line(qjq, "Labor", "Hours").detail || "").indexOf("2.00 hrs \u00d7 $145.00 = $290.00") !== -1, "quoted labor detail matches hours x rate");
check(qjq.marginCostCents === 37000 && qjq.marginSellCents === 74000, "cost without truck $370, 50% sell without truck $740");
check(line(qjq, "Parts", "Part").sellCents === 45000, "quoted part sell = $450");
check(line(qjq, "Truck", "Truck charge").sellCents === 10000, "quoted truck defaults on at $100");
check(qjq.customerTotalCents === 84000 && qjq.flag === "green", "customer total $840 and not red");
check(E.emailFromState(qj).body.indexOf("2.00 hrs \u00d7 $145.00 = $290.00") !== -1, "quoted email labor matches hours x rate");
qj.quoted.parts[0].markupOverride = true;
qj.quoted.parts[0].markupPercent = 0;
qj.quoted.parts[0].multiplier = "1";
var qjLow = E.quoteFromState(qj);
check(qjLow.flag === "red" && qjLow.marginText === "24.49%", "quoted part at 1x: margin without truck 24.49% is red");
check(E.formatDollars(qjLow.suggestedCents) === "$717", "red quoted repair suggests the 40% price plus truck ($616.67 + $100, rounded up)");
qj.truckBySection.quoted = false;
check(E.quoteFromState(qj).marginText === "24.49%", "truck on/off does not change the quoted margin");
var laborOnly = E.blankState();
laborOnly.mode = "quoted";
laborOnly.quoted.siteWalked = "yes";
laborOnly.quoted.hours = "2";
laborOnly.quoted.parts = [];
var lo = E.quoteFromState(laborOnly);
check(line(lo, "Labor", "Hours").sellCents === 29000 && lo.marginText === "41.38%" && lo.flag === "green", "labor-only quoted repair stays at hours x rate (41.38%), no special case");
check(E.canExport(quotedJob) === true, "walked quoted repair can export");
var quotedBlocked = E.blankState();
quotedBlocked.mode = "quoted";
quotedBlocked.quoted.siteWalked = "";
check(E.canExport(quotedBlocked) === false, "quoted repairs require a site walk before export");
quotedJob.quoted.parts[0].markupOverride = true;
quotedJob.quoted.parts[0].markupPercent = 10;
quotedJob.quoted.parts[0].multiplier = "1.1";
var qqLow = E.quoteFromState(quotedJob);
check(qqLow.flag === "red" && Number(String(qqLow.marginText).replace("%", "")) < 40, "quoted repair goes red when an override pulls margin under 40%");
check(line(qqLow, "Parts", "Actuator").sellCents === 22000, "quoted repair override uses the line multiplier, not the T&M parts sheet");

var oldRepair = E.blankState();
oldRepair.mode = "repair";
check(E.quoteFromState(oldRepair).modeLabel === "Repair / T&M", "old repair mode stays Repair / T&M");
var oldRepl = E.blankState();
oldRepl.mode = "replacement";
check(E.quoteFromState(oldRepl).modeLabel === "Replacement / Install", "old replacement mode stays Replacement / Install");
check(E.settings.quotedTargetMarginPercent === 50 && E.settings.laborBufferPercent === 0, "quoted target is 50% and labor buffer stays 0");

/* Truck defaults per section, and old drafts. */
var tb = E.blankState();
check(tb.truckBySection.repair === false && tb.truckBySection.quoted === true && tb.truckBySection.replacement === true, "new estimate truck defaults: T&M No, quoted Yes, replacement Yes");
check(E.truckOnFor({}, "repair") === false && E.truckOnFor({}, "quoted") === true && E.truckOnFor({}, "replacement") === true, "a state without per-section truck uses the section defaults");
var tmNew = E.blankState();
tmNew.repair.hours = "1";
tmNew.repair.parts = [];
check(line(E.quoteFromState(tmNew), "Truck", "Truck charge") == null, "new T&M estimate has no truck until turned on");
var oldOn = E.normalizeState({ v: 2, mode: "quoted", truckOn: true, quoted: { hours: "3" } });
check(oldOn.truckBySection.repair === false && oldOn.truckBySection.quoted === true && oldOn.truckBySection.replacement === true && oldOn.quoted.hours === "3", "old draft truckOn true: T&M No, quoted and replacement Yes, fields kept");
var oldOff = E.normalizeState({ v: 2, mode: "replacement", truckOn: false });
check(oldOff.truckBySection.repair === false && oldOff.truckBySection.quoted === false && oldOff.truckBySection.replacement === false, "old draft truckOn false: quoted and replacement stay off");
var oldNone = E.normalizeState({ v: 1, mode: "repair" });
check(oldNone.truckBySection.repair === false && oldNone.truckBySection.quoted === true && oldNone.truckBySection.replacement === true, "old draft without truckOn gets the section defaults");
var newSaved = E.normalizeState({ v: 2, truckBySection: { repair: true, quoted: false, replacement: true }, truckOn: false });
check(newSaved.truckBySection.repair === true && newSaved.truckBySection.quoted === false && newSaved.truckBySection.replacement === true, "per-section truck choices load back as saved");
var stSec = E.blankState();
stSec.priceBookId = "state";
stSec.mode = "quoted";
stSec.quoted.siteWalked = "yes";
stSec.quoted.parts = [];
stSec.truckBySection.quoted = true;
check(line(E.quoteFromState(stSec), "Truck", "Truck charge") == null, "State still has no truck charge even when the section is Yes");
check(appSrc.indexOf('"accutemp-bow-quote-v1"') !== -1, "storage key stays accutemp-bow-quote-v1");

/* Multiplier boxes show the multiplier actually used on the priced line. */
var mb = E.blankState();
mb.mode = "quoted";
mb.priceBookId = "bow";
mb.quoted.siteWalked = "yes";
mb.quoted.hours = "2";
mb.quoted.parts = [{ uid: "L901", description: "Part", qty: "1", unitCost: "200" }];
var mbq = E.quoteFromState(mb);
check(E.formatMultiplier(line(mbq, "Parts", "Part").markupPercent) === "2.25x" && mbq.customerTotalCents === 84000, "quoted 2 hrs + $200 part is priced at 2.25x, total $840 (box shows 2.25)");
var mb2 = E.blankState();
mb2.mode = "replacement";
mb2.priceBookId = "bow";
mb2.replacement.siteWalked = "yes";
mb2.replacement.hours = "8";
mb2.replacement.equipment = [{ uid: "L902", description: "RTU", cost: "3200" }];
mb2.replacement.extras = [{ uid: "L903", type: "refrigerant", gas: "r410a", qty: "2", unitCost: "10" }];
var mb2q = E.quoteFromState(mb2);
check(E.formatMultiplier(line(mb2q, "Equipment", "RTU").markupPercent) === "1.58x", "replacement $3,200 equipment + 8 hrs with 2 lb refrigerant is priced at 1.58x (box shows 1.58)");
check(line(mb2q, "Installation", "R-410A refrigerant").uid === "L903", "refrigerant line keeps its row id so its box can match it");
check(E.formatMultiplier(line(mb2q, "Installation", "R-410A refrigerant").markupPercent) === "3.13x", "refrigerant keeps 3.13x instead of the equipment job multiplier");

// Refrigerant keeps its price book sell on every price book, including vendor-quote jobs.
["bow", "contract", "state"].forEach(function (bk) {
  var vq = E.blankState();
  vq.mode = "replacement";
  vq.priceBookId = bk;
  vq.replacement.siteWalked = "yes";
  vq.replacement.hours = "8";
  vq.replacement.equipment = [{ description: "RTU", cost: "3200" }];
  vq.replacement.extras = [
    { type: "vendorQuote", vendorName: "Supply house", cost: "1000" },
    { type: "refrigerant", gas: "r454b", qty: "2", unitCost: "40.97" }
  ];
  var vqq = E.quoteFromState(vq);
  var rl = null;
  vqq.groups.forEach(function (g) { g.lines.forEach(function (l) { if (l.role === "refrigerant") rl = l; }); });
  var want = bk === "state" ? 9014 : Math.round(8194 * 3.125);
  check(!!rl && rl.sellCents === want, bk + " vendor-quote replacement: R-454B 2 lb keeps price book sell $" + (want / 100).toFixed(2));
  var pdf = E.pdfBlocks(vq, vqq).map(function (b) { return b.text; }).join("\n");
  var mail2 = E.emailFromState(vq).body;
  check(pdf.indexOf("Job margin") === -1 && mail2.indexOf("Job margin") === -1, bk + " PDF and share text do not carry the internal job margin box");
});
check(fs.readFileSync(path.join(dir, "index.html"), "utf8").indexOf('id="jobMarginCard"') !== -1 && fs.readFileSync(path.join(dir, "index.html"), "utf8").indexOf('class="card no-print jobmargin"') !== -1, "job margin box is at the bottom of the estimate and marked no-print");
check(fs.readFileSync(path.join(dir, "index.html"), "utf8").indexOf('id="jobMarginCard"') > fs.readFileSync(path.join(dir, "index.html"), "utf8").indexOf('id="notes"'), "job margin box comes after the notes, at the bottom");
var jm = E.quoteFromState(repl);
check(jm.marginSellCents === 793548 && jm.marginCostCents === 492000 && jm.marginText === "38.00%", "job margin totals count R-410A at its price book sell (sell $7,935.48, cost $4,920.00, 38.00%)");

var htmlSrc = fs.readFileSync(path.join(dir, "index.html"), "utf8");
check(appSrc.indexOf('"Default " + formatMultiplier') === -1 && htmlSrc.indexOf("before labor is counted") === -1, "hints no longer claim a fixed default multiplier");
check(truckSell("bow", "quoted") === 10000 && truckSell("state", "quoted") === 0, "quoted repairs use the quoted truck rules");

["index.html", "app.js", "styles.css", "cards.js", "README.md", "supplyfinder/index.html"].forEach(function (name) {
  var src = fs.readFileSync(path.join(dir, "..", name), "utf8");
  if (name === "index.html" || name === "supplyfinder/index.html") {
    // Justin approved a navigation link to the estimator on these two pages. Their code must still stay separate.
    var rest = src.replace(/<a href="(\.\.\/)?estimator\/"[^>]*>Pricebook<\/a>/g, "");
    check(rest.toLowerCase().indexOf("estimator") === -1, "existing " + name + " mentions the estimator only in its navigation link");
    check(/estimator\/(app|settings|styles)\./.test(src) === false && src.indexOf("estimator/jspdf") === -1, "existing " + name + " does not load estimator files");
    return;
  }
  check(src.toLowerCase().indexOf("estimator") === -1, "existing " + name + " does not mention the estimator");
});
var estManifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.webmanifest"), "utf8"));
check(estManifest.start_url === "./" && estManifest.scope === "./" && estManifest.short_name === "Pricebook" && estManifest.name === "Accutemp Pricebook", "estimator manifest starts at the estimator with its own name");
check(page.indexOf('rel="manifest" href="manifest.webmanifest"') !== -1 && page.indexOf('rel="apple-touch-icon" href="icon-180.png"') !== -1, "estimator page links its manifest and apple touch icon");
["icon-180.png", "icon-192.png", "icon-512.png"].forEach(function (n) {
  check(fs.existsSync(path.join(dir, n)), "estimator home screen icon " + n + " exists");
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


/* BuildOps refrigerant price book: $/lb cost, 212.5% markup, sell = cost x 3.125 */
var bookCosts = {
  r454b: [40.97, 12803], r502: [18.30, 5719], r507: [10.00, 3125], r448a: [12.00, 3750],
  r500: [20.58, 6431], r513a: [20.00, 6250], r449a: [13.35, 4172], r414b: [9.80, 3063],
  r416a: [10.24, 3200], r438a: [29.52, 9225], r417c: [20.00, 6250], r417a: [22.76, 7113],
  r410a: [12.20, 3813], r407c: [20.00, 6250], mo99: [21.58, 6744], r134a: [14.66, 4581],
  r404a: [19.00, 5938], r22: [39.00, 12188]
};
var gasIds = E.settings.refrigerants.map(function (g) { return g.id; });
Object.keys(bookCosts).forEach(function (id) {
  var g = E.settings.refrigerants.filter(function (x) { return x.id === id; })[0];
  check(!!g && g.defaultUnitCost === bookCosts[id][0], id + " is in the gas list with BuildOps cost " + bookCosts[id][0]);
  ["bow", "contract"].forEach(function (bk) {
    ["replacement"].forEach(function (mode) {
      var st = E.blankState();
      st.mode = mode;
      st.priceBookId = bk;
      st.replacement.siteWalked = "yes";
      st.replacement.hours = "4";
      st.replacement.equipment = [{ description: "RTU", cost: "3200" }];
      st.quoted.parts = [{ description: "Part", qty: "1", unitCost: "50" }];
      st.replacement.extras = [{ type: "refrigerant", gas: id, qty: "1", unitCost: String(bookCosts[id][0]) }];
      var q = E.quoteFromState(st);
      var ln = null;
      q.groups.forEach(function (gr) { gr.lines.forEach(function (l) { if (l.role === "refrigerant") ln = l; }); });
      check(ln && ln.sellCents === bookCosts[id][1], bk + " " + mode + " " + id + " 1 lb sells at $" + (bookCosts[id][1] / 100).toFixed(2));
    });
  });
  var ss = E.blankState();
  ss.mode = "replacement";
  ss.priceBookId = "state";
  ss.replacement.extras = [{ type: "refrigerant", gas: id, qty: "1", unitCost: String(bookCosts[id][0]) }];
  var sq = E.quoteFromState(ss);
  var sl = null;
  sq.groups.forEach(function (gr) { gr.lines.forEach(function (l) { if (l.role === "refrigerant") sl = l; }); });
  check(sl && sl.sellCents === Math.round(bookCosts[id][0] * 100 * 1.10), "state replacement " + id + " keeps flat 10% markup");
});
check(gasIds.indexOf("r32") !== -1 && gasIds.indexOf("other") !== -1, "R-32 and Other stay in the gas list");
check(gasIds.length === 20, "gas list has the 18 price book gases plus R-32 and Other (" + gasIds.length + ")");
check(!E.settings.refrigerants.some(function (g) { return /drop-in|25/i.test(g.label); }), "Refrigerant Drop-In and R507 Refrigerant 25 are not added");
check(E.settings.refrigerants.filter(function (g) { return g.id === "r32" || g.id === "other"; }).every(function (g) { return g.defaultUnitCost == null; }), "R-32 and Other have no price book cost");

// Nothing that leaves the device may reveal cost, markup, multiplier, margin or floor.
(function () {
  var bad = [
    [/cost/i, "cost"], [/\b\d+(\.\d+)?x\b/, "multiplier"], [/markup/i, "markup"], [/margin/i, "margin"],
    [/floor/i, "floor"], [/red flag/i, "red flag"], [/suggested/i, "suggested total"], [/target/i, "target margin"],
    [/\$85\.00/, "internal labor cost"], [/priced with/i, "internal pricing note"], [/price book refrigerant/i, "internal pricing note"]
  ];
  var redSeen = 0;
  function leaks(text) {
    return bad.filter(function (b) { return b[0].test(text); }).map(function (b) { return b[1]; });
  }
  function pdfTextOf(st) { return E.pdfBlocks(st, E.quoteFromState(st)).map(function (b) { return b.text; }).join("\n"); }
  ["bow", "contract", "state"].forEach(function (bk) {
    ["repair", "quoted", "replacement"].forEach(function (mode) {
      [false, true].forEach(function (red) {
        var st = E.blankState();
        st.mode = mode;
        st.priceBookId = bk;
        st.jobName = "Leak check";
        st.notes = "Replace compressor.";
        if (mode === "repair") {
          st.repair.hours = red ? "16" : "4";
          st.repair.parts = [{ description: "Contactor", qty: "2", unitCost: "45" }, { description: "Capacitor", qty: "1", unitCost: "18" }];
        } else if (mode === "quoted") {
          st.quoted.siteWalked = "yes";
          st.quoted.hours = "6";
          st.quoted.parts = red
            ? [{ description: "Fan motor", qty: "1", unitCost: "310", markupOverride: true, markupPercent: 0, multiplier: "1" }]
            : [{ description: "Fan motor", qty: "1", unitCost: "310" }, { description: "Belt", qty: "3", unitCost: "22" }];
        } else {
          st.replacement.siteWalked = "yes";
          st.replacement.hours = "16";
          st.replacement.equipment = [red
            ? { description: "RTU", cost: "6200", markupOverride: true, markupPercent: 0 }
            : { description: "RTU", cost: "6200" }];
          st.replacement.extras = [
            { type: "refrigerant", gas: "r454b", qty: "4", unitCost: "40.97" },
            { type: "refrigerant", gas: "r22", qty: "2.5", unitCost: "39" },
            { type: "recovery", cost: "100" },
            { type: "freight", cost: "50" },
            { type: "vendorQuote", vendorName: "Supply house", quoteNumber: "Q-12", cost: "800" }
          ];
        }
        var q = E.quoteFromState(st);
        var mail = E.emailFromState(st);
        var pdf = pdfTextOf(st);
        var share = mail.subject + "\n" + mail.body;
        var tag = bk + " " + mode + (red ? " red flag" : "");
        // Bow and Contract Repair / T&M cannot drop under the floor: parts markup is at least 125% and labor sells above cost.
        if (red && !(mode === "repair" && bk !== "state")) {
          check(q.flag === "red", tag + ": job is a red flag on screen");
          redSeen++;
        }
        check(leaks(pdf).length === 0, tag + ": PDF text has no cost, markup, multiplier, margin, floor or red flag (" + leaks(pdf).join(", ") + ")");
        check(leaks(share).length === 0, tag + ": share text has no cost, markup, multiplier, margin, floor or red flag (" + leaks(share).join(", ") + ")");
        check(pdf.indexOf("Customer total: " + E.formatDollars(q.customerTotalCents)) !== -1 && share.indexOf("Customer total: " + E.formatDollars(q.customerTotalCents)) !== -1, tag + ": PDF and share text keep the customer total");
      });
    });
  });
  check(redSeen === 7, "red flag jobs covered: State repair, and quoted and replacement on all three books (" + redSeen + ")");
  var pageHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  var css = fs.readFileSync(path.join(dir, "styles.css"), "utf8");
  check(pageHtml.indexOf('id="printQuote"') !== -1, "page has a print-only sell estimate");
  check(/@media print \{\s*main, \.print-only#printHead \{ display: none !important; \}/.test(css), "printing hides the form (costs, markups, margin) and shows only the sell estimate");
  check(appSrc.indexOf('printQuote.textContent = canExport(state) ? bodyText(state, active) : "";') !== -1, "print estimate is filled from the sell-only share text");
})();

console.log(fails.length ? fails.length + " FAILED" : "ALL PASSED");
process.exit(fails.length ? 1 : 0);

