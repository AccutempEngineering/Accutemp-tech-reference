/* Bow Quote Estimator. Numbers live in settings.js. This file is the math and the page. */
(function (root) {
  "use strict";

  if (typeof ESTIMATOR_SETTINGS === "undefined") {
    if (typeof document !== "undefined") {
      var boot = document.getElementById("boot-error");
      if (boot) boot.hidden = false;
    }
    return;
  }

  var SETTINGS = ESTIMATOR_SETTINGS;
  var STORAGE_KEY = "accutemp-bow-quote-v1";
  var seq = 1;
  var state = null;

  function finite(n) {
    return typeof n === "number" && isFinite(n);
  }

  /* Customer total and the suggested price round UP to the next whole
     dollar so the price charged is never below the line total. Exact
     dollars stay put. Line items keep cents. Margin still uses the
     line total before this roundup. */
  function ceilToDollarCents(cents) {
    var n = Math.round(Number(cents));
    if (!finite(n) || n <= 0) return n < 0 ? 0 : (finite(n) ? n : 0);
    var rem = n % 100;
    if (rem === 0) return n;
    return n + (100 - rem);
  }

  function formatDollars(cents) {
    var n = Math.round(Number(cents));
    if (!finite(n)) n = 0;
    var neg = n < 0;
    var dollars = Math.floor(Math.abs(n) / 100);
    var s = String(dollars);
    var out = "";
    while (s.length > 3) {
      out = "," + s.slice(-3) + out;
      s = s.slice(0, -3);
    }
    return (neg ? "-$" : "$") + s + out;
  }

  function formatMoney(cents) {
    var n = Math.round(Number(cents));
    if (!finite(n)) n = 0;
    var neg = n < 0;
    var abs = Math.abs(n);
    var dollars = Math.floor(abs / 100);
    var c = abs % 100;
    var s = String(dollars);
    var out = "";
    while (s.length > 3) {
      out = "," + s.slice(-3) + out;
      s = s.slice(0, -3);
    }
    out = s + out;
    return (neg ? "-$" : "$") + out + "." + (c < 10 ? "0" : "") + c;
  }

  function formatPercent(p) {
    var n = Number(p);
    if (!finite(n)) return "";
    var tenths = Math.round(n * 10);
    if (tenths % 10 === 0) return String(tenths / 10) + "%";
    return (tenths / 10).toFixed(1) + "%";
  }

  function hoursToHundredths(h) {
    return Math.round(Number(h) * 100);
  }

  function formatHours(h) {
    var hundredths = hoursToHundredths(h);
    var neg = hundredths < 0;
    var abs = Math.abs(hundredths);
    var whole = Math.floor(abs / 100);
    var frac = abs % 100;
    return (neg ? "-" : "") + whole + "." + (frac < 10 ? "0" : "") + frac;
  }

  function formatQty(q) {
    var thousandths = Math.round(Number(q) * 1000);
    var neg = thousandths < 0;
    var abs = Math.abs(thousandths);
    var whole = Math.floor(abs / 1000);
    var frac = abs % 1000;
    if (!frac) return (neg ? "-" : "") + whole;
    var s = String(frac);
    while (s.length < 3) s = "0" + s;
    while (s.charAt(s.length - 1) === "0") s = s.slice(0, -1);
    return (neg ? "-" : "") + whole + "." + s;
  }

  function dollarsToCents(n) {
    return Math.round(Number(n) * 100);
  }

  function parseMoneyToCents(raw) {
    var s = String(raw == null ? "" : raw).trim().replace(/[$\s]/g, "").replace(/,/g, "");
    if (!s) return 0;
    var neg = false;
    if (s.charAt(0) === "-") {
      neg = true;
      s = s.slice(1);
    }
    if (!/^\d+(\.\d+)?$/.test(s) && !/^\.\d+$/.test(s)) return 0;
    var dot = s.indexOf(".");
    var whole = dot === -1 ? s : s.slice(0, dot);
    var frac = dot === -1 ? "" : s.slice(dot + 1);
    if (!whole) whole = "0";
    var cents = parseInt(whole, 10) * 100;
    if (frac.length === 1) cents += parseInt(frac, 10) * 10;
    else if (frac.length === 2) cents += parseInt(frac, 10);
    else if (frac.length > 2) {
      cents += parseInt(frac.slice(0, 2), 10);
      if (frac.charAt(2) >= "5") cents += 1;
    }
    if (!finite(cents)) return 0;
    return neg ? -cents : cents;
  }

  function parseCostCents(raw) {
    var c = parseMoneyToCents(raw);
    return c < 0 ? 0 : c;
  }

  function parseQty(raw, blankValue) {
    var s = String(raw == null ? "" : raw).trim().replace(/[$,\s]/g, "");
    if (!s) return blankValue;
    var n = Number(s);
    if (!finite(n) || n < 0) return 0;
    return Math.round(n * 1000) / 1000;
  }

  function parseHours(raw) {
    var s = String(raw == null ? "" : raw).trim().replace(/[$,\s]/g, "");
    if (!s) return 0;
    var n = Number(s);
    if (!finite(n) || n < 0) return 0;
    return hoursToHundredths(n) / 100;
  }

  function applyMarkupCents(costCents, markupPercent) {
    var tenths = Math.round(Number(markupPercent) * 10);
    var num = costCents * (1000 + tenths);
    var neg = num < 0 ? -1 : 1;
    return neg * Math.round(Math.abs(num) / 1000);
  }

  function extendCents(unitCents, qty) {
    var thousandths = Math.round(Number(qty) * 1000);
    if (!thousandths || !unitCents) return 0;
    var neg = (unitCents < 0) !== (thousandths < 0) ? -1 : 1;
    return neg * Math.round(Math.abs(unitCents) * Math.abs(thousandths) / 1000);
  }

  function suggestedPriceCents(costCents, targetPercent) {
    var tenths = Math.round(Number(targetPercent) * 10);
    var denom = 1000 - tenths;
    if (denom <= 0) return costCents;
    var neg = costCents < 0 ? -1 : 1;
    return neg * Math.round(Math.abs(costCents) * 1000 / denom);
  }

  function marginHundredths(sellCents, costCents) {
    if (!sellCents) return null;
    var ratio = (sellCents - costCents) / sellCents;
    var sign = ratio < 0 ? -1 : 1;
    return sign * Math.round(Math.abs(ratio) * 10000);
  }

  function formatMarginFromHundredths(h) {
    if (h == null) return "n/a";
    var neg = h < 0;
    var abs = Math.abs(h);
    var whole = Math.floor(abs / 100);
    var frac = abs % 100;
    return (neg ? "-" : "") + whole + "." + (frac < 10 ? "0" : "") + frac + "%";
  }

  function warnOn() {
    var w = SETTINGS.warnMarginPercent;
    var floor = Number(SETTINGS.targetMarginPercent);
    return w != null && isFinite(Number(w)) && Number(w) > floor;
  }

  /* red: under the floor. yellow: only when warnMarginPercent is a
     number above the floor. green: at or above the floor (or the warn
     margin, when that band is on). none: no price and no cost. */
  function marginStatus(sellCents, costCents) {
    var h = marginHundredths(sellCents, costCents);
    var floor = Math.round(Number(SETTINGS.targetMarginPercent) * 100);
    var warnPct = SETTINGS.warnMarginPercent;
    var warn = warnPct == null ? null : Math.round(Number(warnPct) * 100);
    if (h == null) {
      if (costCents > 0) {
        return {
          level: "red",
          marginText: "n/a",
          suggestedCents: suggestedPriceCents(costCents, SETTINGS.targetMarginPercent)
        };
      }
      return { level: "none", marginText: "n/a", suggestedCents: null };
    }
    var text = formatMarginFromHundredths(h);
    if (h < floor) {
      return {
        level: "red",
        marginText: text,
        suggestedCents: suggestedPriceCents(costCents, SETTINGS.targetMarginPercent)
      };
    }
    if (warnOn() && h < warn) {
      return {
        level: "yellow",
        marginText: text,
        suggestedCents: suggestedPriceCents(costCents, warnPct)
      };
    }
    return { level: "green", marginText: text, suggestedCents: null };
  }

  function bookById(id) {
    var books = SETTINGS.priceBooks;
    var i;
    var fallback = books[0];
    for (i = 0; i < books.length; i++) {
      if (books[i].id === "bow") fallback = books[i];
    }
    for (i = 0; i < books.length; i++) {
      if (books[i].id === id) return books[i];
    }
    return fallback || books[0];
  }

  function hasOvertime(book) {
    return !!book && typeof book.overtimeRate === "number" && isFinite(book.overtimeRate);
  }

  function tierMarkupPercent(unitCostCents) {
    var tiers = SETTINGS.partsMarkupTiers;
    var i, cap;
    for (i = 0; i < tiers.length; i++) {
      if (tiers[i].upTo == null) return tiers[i].markupPercent;
      cap = Math.round(Number(tiers[i].upTo) * 100);
      if (unitCostCents <= cap) return tiers[i].markupPercent;
    }
    return tiers[tiers.length - 1].markupPercent;
  }

  function partsMarkup(book, unitCostCents) {
    if (book.partsMarkup === "flat") return book.flatPartsMarkupPercent;
    return tierMarkupPercent(unitCostCents);
  }

  function partsRuleText(book) {
    if (book.partsMarkup === "flat") {
      return "Flat " + formatPercent(book.flatPartsMarkupPercent) + " markup on every part, any unit cost.";
    }
    var tiers = SETTINGS.partsMarkupTiers;
    var bits = [];
    var prev = null;
    var i, t, startCents;
    for (i = 0; i < tiers.length; i++) {
      t = tiers[i];
      if (i === 0) {
        bits.push("under " + formatMoney(dollarsToCents(t.upTo) + 1) + " at " + formatPercent(t.markupPercent));
      } else if (t.upTo == null) {
        startCents = dollarsToCents(prev) + 1;
        bits.push(formatMoney(startCents) + " and up at " + formatPercent(t.markupPercent));
      } else {
        startCents = dollarsToCents(prev) + 1;
        bits.push(formatMoney(startCents) + " to " + formatMoney(dollarsToCents(t.upTo)) + " at " + formatPercent(t.markupPercent));
      }
      prev = t.upTo;
    }
    return "Markup by unit cost: " + bits.join("; ") + ".";
  }

  function pricePart(bookId, costRaw, qtyRaw) {
    var book = bookById(bookId);
    var unit = parseCostCents(costRaw);
    var qty = parseQty(qtyRaw, 1);
    var pct = partsMarkup(book, unit);
    var unitSell = applyMarkupCents(unit, pct);
    return {
      markupPercent: pct,
      unitCostCents: unit,
      unitSellCents: unitSell,
      costCents: extendCents(unit, qty),
      sellCents: extendCents(unitSell, qty)
    };
  }

  function billHours(hours, bufferPercent) {
    var hundredths = hoursToHundredths(hours);
    var tenths = Math.round(Number(bufferPercent) * 10);
    var billHundredths = Math.round(hundredths * (1000 + tenths) / 1000);
    return billHundredths / 100;
  }

  function hoursCostCents(hours, rateDollars) {
    var hundredths = hoursToHundredths(hours);
    var rateCents = dollarsToCents(rateDollars);
    return Math.round(hundredths * rateCents / 100);
  }

  function computeLabor(book, straightRaw, otRaw, useBuffer) {
    var estS = parseHours(straightRaw);
    var estO = parseHours(otRaw);
    var buffer = useBuffer ? Number(SETTINGS.laborBufferPercent) || 0 : 0;
    var billS = useBuffer ? billHours(estS, buffer) : estS;
    var otOn = hasOvertime(book);
    var billO = otOn ? (useBuffer ? billHours(estO, buffer) : estO) : 0;
    var straightSell = hoursCostCents(billS, book.laborRate);
    var otSell = otOn ? hoursCostCents(billO, book.overtimeRate) : 0;
    var costHours = (hoursToHundredths(billS) + hoursToHundredths(billO)) / 100;
    return {
      estimatedStraight: estS,
      estimatedOt: estO,
      billStraight: billS,
      billOt: billO,
      costHours: costHours,
      buffer: useBuffer ? buffer : 0,
      otOn: otOn,
      straightSell: straightSell,
      otSell: otSell,
      sellCents: straightSell + otSell,
      costCents: hoursCostCents(costHours, SETTINGS.internalLaborCostPerHour)
    };
  }

  function laborDetailText(labor, book) {
    var rows = [];
    var rate = formatMoney(dollarsToCents(book.laborRate));
    rows.push("Price book: " + book.label);
    if (labor.buffer) {
      rows.push("Estimated " + formatHours(labor.estimatedStraight) + " hrs + " + formatPercent(labor.buffer) + " buffer = " + formatHours(labor.billStraight) + " billable hrs");
    }
    rows.push(formatHours(labor.billStraight) + " hrs \u00d7 " + rate + " = " + formatMoney(labor.straightSell));
    if (labor.otOn) {
      var otRate = formatMoney(dollarsToCents(book.overtimeRate));
      if (labor.buffer) {
        rows.push("OT estimated " + formatHours(labor.estimatedOt) + " hrs + " + formatPercent(labor.buffer) + " buffer = " + formatHours(labor.billOt) + " billable OT hrs");
      }
      rows.push("Overtime: " + formatHours(labor.billOt) + " hrs \u00d7 " + otRate + " = " + formatMoney(labor.otSell));
    }
    return rows.join("\n");
  }

  function lumpDetail(costCents, sellCents, pct) {
    return "Cost " + formatMoney(costCents) + " \u00b7 Markup " + formatPercent(pct) + " \u00b7 Sell " + formatMoney(sellCents);
  }

  function lumpEmailLines(costCents, sellCents, pct, flat) {
    var head = (flat ? "Flat " : "Cost ") + formatMoney(costCents);
    return [head + " | markup " + formatPercent(pct) + " | sell " + formatMoney(sellCents)];
  }

  function partDetail(p, row) {
    var qty = parseQty(row.qty, 1);
    if (qty === 1) {
      return "Cost " + formatMoney(p.unitCostCents) + " \u00b7 Markup " + formatPercent(p.markupPercent) + " \u00b7 Sell " + formatMoney(p.sellCents);
    }
    return formatQty(qty) + " \u00d7 " + formatMoney(p.unitCostCents) + " \u00b7 Markup " + formatPercent(p.markupPercent) + " \u00b7 Unit " + formatMoney(p.unitSellCents) + " \u00b7 Cost " + formatMoney(p.costCents) + " \u00b7 Sell " + formatMoney(p.sellCents);
  }

  function partEmailLines(p, row) {
    var qty = parseQty(row.qty, 1);
    if (qty === 1) {
      return ["Qty 1 x " + formatMoney(p.unitCostCents) + " cost | markup " + formatPercent(p.markupPercent) + " | sell " + formatMoney(p.sellCents)];
    }
    return ["Qty " + formatQty(qty) + " x " + formatMoney(p.unitCostCents) + " cost | markup " + formatPercent(p.markupPercent) + " | unit " + formatMoney(p.unitSellCents) + " | sell " + formatMoney(p.sellCents)];
  }

  function markedUpLump(raw, pct) {
    var cost = parseCostCents(raw);
    return { costCents: cost, sellCents: applyMarkupCents(cost, pct), markupPercent: pct };
  }

  function newGroup(label) {
    return { label: label, lines: [], sellCents: 0, costCents: 0 };
  }

  function pushLine(group, line) {
    group.lines.push(line);
    group.sellCents += line.sellCents;
    group.costCents += line.costCents;
  }

  function rowBlank(row, costField) {
    return !String(row.description || "").trim() && !String(row[costField] || "").trim();
  }

  function addLump(group, label, raw, pct, flat) {
    if (!String(raw == null ? "" : raw).trim()) return;
    var lump = markedUpLump(raw, pct);
    if (lump.costCents <= 0 && lump.sellCents <= 0) return;
    pushLine(group, {
      label: label,
      costCents: lump.costCents,
      sellCents: lump.sellCents,
      markupPercent: pct,
      detail: lumpDetail(lump.costCents, lump.sellCents, pct),
      emailLines: lumpEmailLines(lump.costCents, lump.sellCents, pct, flat)
    });
  }

  function pushPart(group, book, row) {
    if (rowBlank(row, "unitCost")) return;
    var p = pricePart(book.id, row.unitCost, row.qty);
    pushLine(group, {
      label: String(row.description || "").trim() || "(no description)",
      costCents: p.costCents,
      sellCents: p.sellCents,
      markupPercent: p.markupPercent,
      detail: partDetail(p, row),
      emailLines: partEmailLines(p, row)
    });
  }

  function addRefrigerant(group, repl) {
    var qty = parseQty(repl.refrigerantQty, 0);
    if (qty <= 0) return;
    var pct = SETTINGS.replacementLineMarkups.refrigerantPercent;
    var unit = parseCostCents(repl.refrigerantUnitCost);
    var unitSell = applyMarkupCents(unit, pct);
    var cost = extendCents(unit, qty);
    var sell = extendCents(unitSell, qty);
    pushLine(group, {
      label: "R410A refrigerant",
      costCents: cost,
      sellCents: sell,
      markupPercent: pct,
      detail: formatQty(qty) + " lb \u00d7 " + formatMoney(unit) + " \u00b7 Markup " + formatPercent(pct) + " \u00b7 Cost " + formatMoney(cost) + " \u00b7 Sell " + formatMoney(sell),
      emailLines: ["Qty " + formatQty(qty) + " lb x " + formatMoney(unit) + " cost | markup " + formatPercent(pct) + " | sell " + formatMoney(sell)]
    });
  }

  function finishQuote(mode, book, groups, labor) {
    var sell = 0;
    var cost = 0;
    var i;
    for (i = 0; i < groups.length; i++) {
      sell += groups[i].sellCents;
      cost += groups[i].costCents;
    }
    var replacement = mode === "replacement";
    var status = marginStatus(sell, cost);
    var suggested = status.suggestedCents == null ? null : ceilToDollarCents(status.suggestedCents);
    return {
      mode: mode,
      modeLabel: replacement ? "Replacement / Install" : "Repair / T&M",
      bookId: book.id,
      bookLabel: book.label,
      laborRateCents: dollarsToCents(book.laborRate),
      overtimeRateCents: hasOvertime(book) ? dollarsToCents(book.overtimeRate) : null,
      groups: groups,
      sellCents: sell,
      customerTotalCents: ceilToDollarCents(sell),
      costCents: cost,
      marginText: status.marginText,
      flag: status.level,
      suggestedCents: suggested,
      labor: labor
    };
  }

  function computeRepair(stateObj) {
    var book = bookById(stateObj.priceBookId);
    var P = stateObj.repair || { hours: "", otHours: "", parts: [] };
    var labor = computeLabor(book, P.hours, P.otHours, false);
    var laborGroup = newGroup("Labor");
    pushLine(laborGroup, {
      label: "Hours",
      costCents: labor.costCents,
      sellCents: labor.sellCents,
      detail: laborDetailText(labor, book),
      emailLines: laborDetailText(labor, book).split("\n")
    });
    var parts = newGroup("Parts");
    var rows = P.parts || [];
    var i;
    for (i = 0; i < rows.length; i++) pushPart(parts, book, rows[i]);
    var truck = newGroup("Truck");
    var truckCost = dollarsToCents(SETTINGS.truck.cost);
    var truckSell = dollarsToCents(SETTINGS.truck.repair);
    pushLine(truck, {
      label: "Truck charge",
      costCents: truckCost,
      sellCents: truckSell,
      detail: "Cost " + formatMoney(truckCost) + " \u00b7 Sell " + formatMoney(truckSell),
      emailLines: ["Cost " + formatMoney(truckCost) + " | sell " + formatMoney(truckSell)]
    });
    return finishQuote("repair", book, [laborGroup, parts, truck], labor);
  }

  function computeReplacement(stateObj) {
    var book = bookById(stateObj.priceBookId);
    var R = stateObj.replacement || {};
    var mark = SETTINGS.replacementLineMarkups;
    var equip = newGroup("Equipment");
    var equipment = R.equipment || [];
    var i;
    for (i = 0; i < equipment.length; i++) {
      if (rowBlank(equipment[i], "cost")) continue;
      var lump = markedUpLump(equipment[i].cost, mark.equipmentPercent);
      pushLine(equip, {
        label: String(equipment[i].description || "").trim() || "(no description)",
        costCents: lump.costCents,
        sellCents: lump.sellCents,
        markupPercent: mark.equipmentPercent,
        detail: lumpDetail(lump.costCents, lump.sellCents, mark.equipmentPercent),
        emailLines: lumpEmailLines(lump.costCents, lump.sellCents, mark.equipmentPercent, false)
      });
    }
    var inst = newGroup("Installation");
    var labor = computeLabor(book, R.hours, R.otHours, true);
    pushLine(inst, {
      label: "Labor",
      costCents: labor.costCents,
      sellCents: labor.sellCents,
      detail: laborDetailText(labor, book),
      emailLines: laborDetailText(labor, book).split("\n")
    });
    var materials = R.materials || [];
    for (i = 0; i < materials.length; i++) pushPart(inst, book, materials[i]);
    addLump(inst, "Crane", R.craneCost, mark.cranePercent);
    addLump(inst, "Other subcontractors", R.subCost, mark.subcontractorPercent);
    addLump(inst, "Freight", R.freightCost, SETTINGS.freight.markupPercent, true);
    addRefrigerant(inst, R);
    addLump(inst, "Recovery", R.recoveryCost, mark.recoveryPercent);
    addLump(inst, "Nitrogen", R.nitrogenCost, mark.nitrogenPercent);
    addLump(inst, "Acetylene, brazing, solder", R.brazingCost, mark.brazingPercent);
    addLump(inst, "Refrigerant evacuation", R.evacuationCost, mark.evacuationPercent);
    var elec = newGroup("Electrician");
    addLump(elec, "Electrician", R.electricianCost, mark.subcontractorPercent);
    var truck = newGroup("Truck");
    var truckCost = dollarsToCents(SETTINGS.truck.cost);
    var truckSell = dollarsToCents(SETTINGS.truck.replacement);
    pushLine(truck, {
      label: "Truck charge",
      costCents: truckCost,
      sellCents: truckSell,
      detail: "Cost " + formatMoney(truckCost) + " \u00b7 Sell " + formatMoney(truckSell),
      emailLines: ["Cost " + formatMoney(truckCost) + " | sell " + formatMoney(truckSell)]
    });
    return finishQuote("replacement", book, [equip, inst, elec, truck], labor);
  }

  function quoteFromState(stateObj) {
    if (stateObj && stateObj.mode === "replacement") return computeReplacement(stateObj);
    return computeRepair(stateObj || blankState());
  }

  function oneLine(s) {
    return String(s || "").replace(/\s+/g, " ").trim();
  }

  function ynText(v) {
    if (v === "yes") return "Yes";
    if (v === "no") return "No";
    return "Not answered";
  }

  function bodyText(stateObj, quote) {
    var lines = [];
    function add(s) { lines.push(s); }
    add("Accutemp Bow quote estimate");
    add("");
    add("Job / customer: " + (oneLine(stateObj.jobName) || "(not entered)"));
    add("Tech: " + (oneLine(stateObj.techName) || "(not entered)"));
    add("Price book: " + quote.bookLabel);
    add("Labor rate: " + formatMoney(quote.laborRateCents) + "/hr");
    if (quote.overtimeRateCents != null) {
      add("Overtime rate: " + formatMoney(quote.overtimeRateCents) + "/hr");
    }
    add("Mode: " + quote.modeLabel);
    add("");
    if (quote.mode === "repair") {
      add("Site walk: not used on Repair / T&M");
    } else {
      var R = stateObj.replacement || {};
      if (R.siteWalked !== "yes") add("NOT WALKED. Do not treat this as a finished quote.");
      add("Site walked: " + ynText(R.siteWalked));
      add("Crane needed: " + ynText(R.crane));
      add("Electrical needed: " + ynText(R.electrical));
      add("Access / rigging: " + ynText(R.access));
      add("Curb adapter needed: " + ynText(R.curb));
    }
    add("");
    var n = 1;
    var i, g, li, emailLines, d, itemLines;
    for (i = 0; i < quote.groups.length; i++) {
      g = quote.groups[i];
      add(g.label.toUpperCase());
      add("");
      if (!g.lines.length) {
        add("None entered.");
        add("");
      }
      for (li = 0; li < g.lines.length; li++) {
        add(n + ") " + String(g.lines[li].label || "").toUpperCase());
        itemLines = g.lines[li].emailLines;
        if (!itemLines || !itemLines.length) itemLines = String(g.lines[li].detail || "").split("\n");
        for (d = 0; d < itemLines.length; d++) {
          if (itemLines[d]) add("   " + itemLines[d]);
        }
        add("");
        n += 1;
      }
      add(g.label + " total: " + formatMoney(g.sellCents));
      add("");
    }
    add("Customer total: " + formatDollars(quote.customerTotalCents));
    emailLines = flagEmailLines(quote);
    for (i = 0; i < emailLines.length; i++) add(emailLines[i]);
    add("");
    add("Notes:");
    add(String(stateObj.notes || "").trim() || "(none)");
    return lines.join("\n");
  }

  function flagEmailLines(quote) {
    var floor = formatPercent(SETTINGS.targetMarginPercent);
    var lines = [
      "Margin: " + quote.marginText,
      "Target margin: " + floor
    ];
    if (warnOn()) lines.push("Warn margin: " + formatPercent(SETTINGS.warnMarginPercent));
    if (quote.flag === "red") {
      lines.push("RED FLAG. Under the " + floor + " floor. Suggested customer total for " + floor + ": " + formatDollars(quote.suggestedCents));
    } else if (quote.flag === "yellow" && warnOn()) {
      lines.push("YELLOW FLAG. Above the " + floor + " floor but below " + formatPercent(SETTINGS.warnMarginPercent) + ". Suggested customer total for " + formatPercent(SETTINGS.warnMarginPercent) + ": " + formatDollars(quote.suggestedCents));
    } else if (quote.flag === "green") {
      if (warnOn()) lines.push("At or above the " + formatPercent(SETTINGS.warnMarginPercent) + " warn margin.");
      else lines.push("At or above the " + floor + " target.");
    }
    return lines;
  }

  function subjectLine(stateObj, quote) {
    var name = oneLine(stateObj.jobName) || "Bow estimate";
    return name + " \u2014 " + formatDollars(quote.customerTotalCents);
  }

  function emailFromState(stateObj) {
    var quote = quoteFromState(stateObj);
    var subject = subjectLine(stateObj, quote);
    var body = bodyText(stateObj, quote);
    var to = SETTINGS.exportEmail || "";
    return {
      subject: subject,
      body: body,
      href: "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
    };
  }

  function canExport(stateObj) {
    if (!stateObj) return false;
    if (stateObj.mode === "replacement") {
      return !!(stateObj.replacement && stateObj.replacement.siteWalked === "yes");
    }
    return true;
  }

  function nextUid() {
    seq += 1;
    return "L" + seq;
  }

  function blankPart() {
    return { uid: nextUid(), description: "", qty: "1", unitCost: "" };
  }

  function blankEquip() {
    return { uid: nextUid(), description: "", cost: "" };
  }

  function moneyField(n) {
    var cents = Math.round(Number(n) * 100);
    if (!finite(cents) || cents <= 0) return "";
    if (cents % 100 === 0) return String(cents / 100);
    var abs = Math.abs(cents);
    var d = Math.floor(abs / 100);
    var c = abs % 100;
    return d + "." + (c < 10 ? "0" : "") + c;
  }

  function blankState() {
    var defs = SETTINGS.replacementDefaults || {};
    return {
      v: 1,
      jobName: "",
      techName: "",
      notes: "",
      mode: "repair",
      priceBookId: bookById(SETTINGS.defaultPriceBook).id,
      repair: { hours: "", otHours: "", parts: [blankPart()] },
      replacement: {
        siteWalked: "",
        crane: "",
        electrical: "",
        access: "",
        curb: "",
        hours: "",
        otHours: "",
        equipment: [blankEquip()],
        materials: [blankPart()],
        craneCost: "",
        subCost: "",
        electricianCost: "",
        freightCost: moneyField(SETTINGS.freight.defaultCost),
        refrigerantQty: "",
        refrigerantUnitCost: moneyField(defs.refrigerantUnitCost),
        recoveryCost: moneyField(defs.recoveryCost),
        nitrogenCost: moneyField(defs.nitrogenCost),
        brazingCost: moneyField(defs.brazingCost),
        evacuationCost: moneyField(defs.evacuationCost)
      }
    };
  }

  function str(v) {
    return v == null ? "" : String(v);
  }

  function yn(v) {
    return v === "yes" || v === "no" ? v : "";
  }

  function normRows(rows, kind) {
    if (!Array.isArray(rows)) return [];
    return rows.map(function (r) {
      r = r || {};
      if (kind === "equip") {
        return { uid: r.uid || nextUid(), description: str(r.description), cost: str(r.cost) };
      }
      return {
        uid: r.uid || nextUid(),
        description: str(r.description),
        qty: str(r.qty === undefined || r.qty === null || r.qty === "" ? "1" : r.qty),
        unitCost: str(r.unitCost)
      };
    });
  }

  function bumpSeq(obj) {
    function see(rows) {
      var i, m;
      for (i = 0; i < (rows || []).length; i++) {
        m = /^L(\d+)$/.exec(rows[i].uid || "");
        if (m && +m[1] > seq) seq = +m[1];
      }
    }
    if (!obj) return;
    if (obj.repair) see(obj.repair.parts);
    if (obj.replacement) {
      see(obj.replacement.equipment);
      see(obj.replacement.materials);
    }
  }

  function normalize(saved) {
    var base = blankState();
    base.jobName = str(saved.jobName);
    base.techName = str(saved.techName);
    base.notes = str(saved.notes);
    base.mode = saved.mode === "replacement" ? "replacement" : "repair";
    base.priceBookId = bookById(saved.priceBookId).id;
    var repair = saved.repair || {};
    base.repair.hours = str(repair.hours);
    base.repair.otHours = str(repair.otHours);
    base.repair.parts = normRows(repair.parts, "part");
    var r = saved.replacement || {};
    base.replacement.siteWalked = yn(r.siteWalked);
    base.replacement.crane = yn(r.crane);
    base.replacement.electrical = yn(r.electrical);
    base.replacement.access = yn(r.access);
    base.replacement.curb = yn(r.curb);
    base.replacement.hours = str(r.hours);
    base.replacement.otHours = str(r.otHours);
    base.replacement.equipment = normRows(r.equipment, "equip");
    base.replacement.materials = normRows(r.materials, "part");
    var keys = ["craneCost", "subCost", "electricianCost", "freightCost", "refrigerantQty", "refrigerantUnitCost", "recoveryCost", "nitrogenCost", "brazingCost", "evacuationCost"];
    var i;
    for (i = 0; i < keys.length; i++) {
      if (r[keys[i]] != null) base.replacement[keys[i]] = str(r[keys[i]]);
    }
    return base;
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function fieldInput(field, value, mode, placeholder) {
    var input = document.createElement("input");
    input.type = "text";
    input.setAttribute("data-field", field);
    input.value = value || "";
    input.autocomplete = "off";
    input.spellcheck = false;
    if (mode) input.setAttribute("inputmode", mode);
    if (placeholder) input.placeholder = placeholder;
    return input;
  }

  function labelWrap(text, input) {
    var lab = document.createElement("label");
    lab.className = "lbl";
    lab.appendChild(document.createTextNode(text));
    lab.appendChild(input);
    return lab;
  }

  function lineShell(row) {
    var div = document.createElement("div");
    div.className = "line";
    div.setAttribute("data-uid", row.uid);
    return div;
  }

  function lineFoot() {
    var foot = document.createElement("div");
    foot.className = "line-foot";
    var sell = document.createElement("span");
    sell.className = "line-sell";
    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "textbtn";
    rm.setAttribute("data-remove", "1");
    rm.textContent = "Remove";
    foot.appendChild(sell);
    foot.appendChild(rm);
    return foot;
  }

  function partRow(row) {
    var div = lineShell(row);
    var desc = fieldInput("description", row.description, null, "Part description");
    desc.spellcheck = true;
    desc.setAttribute("autocapitalize", "sentences");
    div.appendChild(labelWrap("Description", desc));
    var split = document.createElement("div");
    split.className = "split";
    split.appendChild(labelWrap("Qty", fieldInput("qty", row.qty || "1", "decimal", "1")));
    split.appendChild(labelWrap("Unit cost", fieldInput("unitCost", row.unitCost, "decimal", "0.00")));
    div.appendChild(split);
    div.appendChild(lineFoot());
    return div;
  }

  function equipRow(row) {
    var div = lineShell(row);
    var desc = fieldInput("description", row.description, null, "Equipment");
    desc.spellcheck = true;
    desc.setAttribute("autocapitalize", "sentences");
    div.appendChild(labelWrap("Description", desc));
    div.appendChild(labelWrap("Cost", fieldInput("cost", row.cost, "decimal", "0.00")));
    div.appendChild(lineFoot());
    return div;
  }

  function renderLines(containerId, rows, kind) {
    var box = byId(containerId);
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    var i;
    for (i = 0; i < rows.length; i++) {
      box.appendChild(kind === "equip" ? equipRow(rows[i]) : partRow(rows[i]));
    }
  }

  function readLines(containerId, fields) {
    var box = byId(containerId);
    if (!box) return [];
    var nodes = box.querySelectorAll(".line");
    var out = [];
    var i, f, item, input;
    for (i = 0; i < nodes.length; i++) {
      item = { uid: nodes[i].getAttribute("data-uid") };
      for (f = 0; f < fields.length; f++) {
        input = nodes[i].querySelector('[data-field="' + fields[f] + '"]');
        item[fields[f]] = input ? input.value : "";
      }
      out.push(item);
    }
    return out;
  }

  function val(id) {
    var el = byId(id);
    return el ? el.value : "";
  }

  function syncFromDom() {
    state.jobName = val("jobName");
    state.techName = val("techName");
    state.notes = val("notes");
    state.priceBookId = val("priceBook") || state.priceBookId;
    state.repair.hours = val("repairHours");
    state.repair.otHours = val("repairOt");
    state.repair.parts = readLines("repairParts", ["description", "qty", "unitCost"]);
    state.replacement.hours = val("replaceHours");
    state.replacement.otHours = val("replaceOt");
    state.replacement.equipment = readLines("equipLines", ["description", "cost"]);
    state.replacement.materials = readLines("materialLines", ["description", "qty", "unitCost"]);
    var keys = ["craneCost", "subCost", "electricianCost", "freightCost", "refrigerantQty", "refrigerantUnitCost", "recoveryCost", "nitrogenCost", "brazingCost", "evacuationCost"];
    var i;
    for (i = 0; i < keys.length; i++) state.replacement[keys[i]] = val(keys[i]);
  }

  function persist() {
    try {
      state.v = 1;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return blankState();
      var saved = JSON.parse(raw);
      if (!saved || saved.v !== 1) return blankState();
      return normalize(saved);
    } catch (e) {
      return blankState();
    }
  }

  function fillInputs() {
    byId("jobName").value = state.jobName;
    byId("techName").value = state.techName;
    byId("notes").value = state.notes;
    byId("priceBook").value = state.priceBookId;
    byId("repairHours").value = state.repair.hours;
    byId("repairOt").value = state.repair.otHours;
    byId("replaceHours").value = state.replacement.hours;
    byId("replaceOt").value = state.replacement.otHours;
    var keys = ["craneCost", "subCost", "electricianCost", "freightCost", "refrigerantQty", "refrigerantUnitCost", "recoveryCost", "nitrogenCost", "brazingCost", "evacuationCost"];
    var i;
    for (i = 0; i < keys.length; i++) byId(keys[i]).value = state.replacement[keys[i]];
    renderLines("repairParts", state.repair.parts, "part");
    renderLines("equipLines", state.replacement.equipment, "equip");
    renderLines("materialLines", state.replacement.materials, "part");
  }

  function groupByLabel(quote, label) {
    var i;
    for (i = 0; i < quote.groups.length; i++) {
      if (quote.groups[i].label === label) return quote.groups[i];
    }
    return { sellCents: 0, costCents: 0, lines: [] };
  }

  function previewPart(book, row) {
    if (!String(row.unitCost || "").trim()) return "";
    var p = pricePart(book.id, row.unitCost, row.qty);
    if (parseQty(row.qty, 1) === 1) return formatPercent(p.markupPercent) + " markup \u2192 " + formatMoney(p.sellCents);
    return formatPercent(p.markupPercent) + " markup \u2192 " + formatMoney(p.unitSellCents) + " ea \u00b7 " + formatMoney(p.sellCents);
  }

  function paintList(containerId, rows, book, kind) {
    var box = byId(containerId);
    if (!box) return;
    var nodes = box.querySelectorAll(".line");
    var i, span, text;
    for (i = 0; i < nodes.length; i++) {
      span = nodes[i].querySelector(".line-sell");
      if (!span || !rows[i]) continue;
      if (kind === "equip") {
        text = "";
        if (String(rows[i].cost || "").trim()) {
          var pct = SETTINGS.replacementLineMarkups.equipmentPercent;
          var lump = markedUpLump(rows[i].cost, pct);
          text = formatPercent(pct) + " markup \u2192 " + formatMoney(lump.sellCents);
        }
      } else {
        text = previewPart(book, rows[i]);
      }
      span.textContent = text;
    }
  }

  function paintLump(id, raw, pct) {
    var el = byId(id);
    if (!el) return;
    if (!String(raw || "").trim()) {
      el.textContent = "";
      return;
    }
    var lump = markedUpLump(raw, pct);
    el.textContent = formatPercent(pct) + " markup \u2192 " + formatMoney(lump.sellCents);
  }

  function paintRefrigerant(repl) {
    var el = byId("refrigerantSell");
    var pct = SETTINGS.replacementLineMarkups.refrigerantPercent;
    var qtyRaw = String(repl.refrigerantQty || "").trim();
    var unitRaw = String(repl.refrigerantUnitCost || "").trim();
    if (!qtyRaw && !unitRaw) {
      el.textContent = "";
      return;
    }
    var unit = parseCostCents(repl.refrigerantUnitCost);
    var unitSell = applyMarkupCents(unit, pct);
    var qty = parseQty(repl.refrigerantQty, 0);
    if (qty === 0) {
      el.textContent = formatPercent(pct) + " markup \u00b7 " + formatMoney(unitSell) + "/lb \u00b7 enter pounds";
      return;
    }
    el.textContent = formatQty(qty) + " lb \u00b7 " + formatPercent(pct) + " markup \u2192 " + formatMoney(extendCents(unitSell, qty));
  }

  function paintYn() {
    var keys = ["siteWalked", "crane", "electrical", "access", "curb"];
    var i, wrap, buttons, b;
    for (i = 0; i < keys.length; i++) {
      wrap = document.querySelector('[data-check="' + keys[i] + '"]');
      if (!wrap) continue;
      buttons = wrap.querySelectorAll("button[data-val]");
      for (b = 0; b < buttons.length; b++) {
        buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-val") === state.replacement[keys[i]] ? "true" : "false");
      }
    }
  }

  function renderGroups(container, groups) {
    while (container.firstChild) container.removeChild(container.firstChild);
    var i, g, card, h, lab, sub, li, row, name, detail, none;
    for (i = 0; i < groups.length; i++) {
      g = groups[i];
      card = document.createElement("section");
      card.className = "card group";
      h = document.createElement("h3");
      h.className = "group-h";
      lab = document.createElement("span");
      lab.textContent = g.label;
      sub = document.createElement("span");
      sub.className = "group-sub";
      sub.textContent = formatMoney(g.sellCents);
      h.appendChild(lab);
      h.appendChild(sub);
      card.appendChild(h);
      if (!g.lines.length) {
        none = document.createElement("p");
        none.className = "hint";
        none.textContent = "None entered.";
        card.appendChild(none);
      }
      for (li = 0; li < g.lines.length; li++) {
        row = document.createElement("div");
        row.className = "grow";
        name = document.createElement("div");
        name.className = "gname";
        name.textContent = g.lines[li].label;
        detail = document.createElement("div");
        detail.className = "gdetail";
        detail.textContent = g.lines[li].detail || "";
        row.appendChild(name);
        row.appendChild(detail);
        card.appendChild(row);
      }
      container.appendChild(card);
    }
  }

  function marginClass(level) {
    if (level === "red") return "bad";
    if (level === "yellow") return "mid";
    if (level === "green") return "good";
    return "";
  }

  function paintFlag(el, quote) {
    while (el.firstChild) el.removeChild(el.firstChild);
    var floor = formatPercent(SETTINGS.targetMarginPercent);
    var warn = warnOn() ? formatPercent(SETTINGS.warnMarginPercent) : "";
    var title, p;
    if (quote.flag === "none") {
      el.hidden = true;
      el.className = "oknote";
      return;
    }
    el.hidden = false;
    if (quote.flag === "red") {
      el.className = "flag";
      title = document.createElement("strong");
      title.textContent = "Under the " + floor + " floor";
      p = document.createElement("p");
      p.textContent = "Margin is " + quote.marginText + ". Suggested customer total for " + floor + ": " + formatDollars(quote.suggestedCents) + ".";
      el.appendChild(title);
      el.appendChild(p);
      return;
    }
    if (quote.flag === "yellow" && warn) {
      el.className = "flag-yellow";
      title = document.createElement("strong");
      title.textContent = "Above the " + floor + " floor, below " + warn;
      p = document.createElement("p");
      p.textContent = "Margin is " + quote.marginText + ". Suggested customer total for " + warn + ": " + formatDollars(quote.suggestedCents) + ".";
      el.appendChild(title);
      el.appendChild(p);
      return;
    }
    el.className = "oknote";
    if (warn) el.textContent = "Margin " + quote.marginText + " is at or above the " + warn + " warn margin.";
    else el.textContent = "Margin " + quote.marginText + " is at or above the " + floor + " target.";
  }

  function paint() {
    var book = bookById(state.priceBookId);
    var repairQuote = computeRepair(state);
    var replaceQuote = computeReplacement(state);
    var active = state.mode === "replacement" ? replaceQuote : repairQuote;
    document.body.setAttribute("data-mode", state.mode);
    var modeButtons = document.querySelectorAll("[data-mode-btn]");
    var i;
    for (i = 0; i < modeButtons.length; i++) {
      modeButtons[i].setAttribute("aria-pressed", modeButtons[i].getAttribute("data-mode-btn") === state.mode ? "true" : "false");
    }
    byId("bookNote").textContent = book.note || "";
    var otRows = document.querySelectorAll(".ot-row");
    for (i = 0; i < otRows.length; i++) otRows[i].hidden = !hasOvertime(book);
    byId("repairPartsHint").textContent = partsRuleText(book);
    byId("materialHint").textContent = partsRuleText(book);
    byId("repairLaborReadout").textContent = laborDetailText(repairQuote.labor, book);
    byId("replaceLaborReadout").textContent = laborDetailText(replaceQuote.labor, book);
    paintList("repairParts", state.repair.parts, book, "part");
    paintList("equipLines", state.replacement.equipment, book, "equip");
    paintList("materialLines", state.replacement.materials, book, "part");
    var mark = SETTINGS.replacementLineMarkups;
    paintLump("craneSell", state.replacement.craneCost, mark.cranePercent);
    paintLump("subSell", state.replacement.subCost, mark.subcontractorPercent);
    paintLump("freightSell", state.replacement.freightCost, SETTINGS.freight.markupPercent);
    paintLump("recoverySell", state.replacement.recoveryCost, mark.recoveryPercent);
    paintLump("nitrogenSell", state.replacement.nitrogenCost, mark.nitrogenPercent);
    paintLump("brazingSell", state.replacement.brazingCost, mark.brazingPercent);
    paintLump("evacuationSell", state.replacement.evacuationCost, mark.evacuationPercent);
    paintLump("electricianSell", state.replacement.electricianCost, mark.subcontractorPercent);
    paintRefrigerant(state.replacement);
    paintYn();
    byId("repairPartsTotal").textContent = formatMoney(groupByLabel(repairQuote, "Parts").sellCents);
    byId("repairLaborTotal").textContent = formatMoney(groupByLabel(repairQuote, "Labor").sellCents);
    byId("repairTruckTotal").textContent = formatMoney(groupByLabel(repairQuote, "Truck").sellCents);
    byId("repairCustomerTotal").textContent = formatDollars(repairQuote.customerTotalCents);
    byId("repairMargin").textContent = repairQuote.marginText;
    byId("repairMargin").className = marginClass(repairQuote.flag);
    paintFlag(byId("repairFlag"), repairQuote);
    var walked = state.replacement.siteWalked === "yes";
    byId("walkBanner").hidden = walked;
    byId("replaceLock").hidden = walked;
    byId("replaceOut").hidden = !walked;
    if (walked) {
      renderGroups(byId("replaceDetail"), replaceQuote.groups);
      byId("replaceCustomerTotal").textContent = formatDollars(replaceQuote.customerTotalCents);
      var marginEl = byId("replaceMargin");
      marginEl.textContent = replaceQuote.marginText;
      marginEl.className = marginClass(replaceQuote.flag);
      paintFlag(byId("replaceFlag"), replaceQuote);
    }
    var ok = canExport(state);
    byId("emailBtn").disabled = !ok;
    byId("pdfBtn").disabled = !ok;
    byId("shareBtn").disabled = !ok;
    byId("printHead").textContent = [
      "Accutemp Bow quote estimate",
      "Job / customer: " + (oneLine(state.jobName) || "(not entered)"),
      "Tech: " + (oneLine(state.techName) || "(not entered)"),
      "Price book: " + active.bookLabel,
      "Mode: " + active.modeLabel
    ].join("\n");
  }

  function focusLast(containerId) {
    var box = byId(containerId);
    var lines = box.querySelectorAll(".line");
    if (!lines.length) return;
    var desc = lines[lines.length - 1].querySelector('[data-field="description"]');
    if (desc) desc.focus();
  }

  function addRow(containerId) {
    syncFromDom();
    if (containerId === "repairParts") state.repair.parts.push(blankPart());
    else if (containerId === "equipLines") state.replacement.equipment.push(blankEquip());
    else state.replacement.materials.push(blankPart());
    persist();
    var rows = containerId === "repairParts" ? state.repair.parts : containerId === "equipLines" ? state.replacement.equipment : state.replacement.materials;
    renderLines(containerId, rows, containerId === "equipLines" ? "equip" : "part");
    paint();
    focusLast(containerId);
  }

  function removeRow(btn) {
    var row = btn;
    while (row && !(row.getAttribute && row.getAttribute("data-uid"))) row = row.parentElement;
    if (!row) return;
    syncFromDom();
    var box = row.parentElement;
    var uid = row.getAttribute("data-uid");
    var id = box.id;
    var branch = id === "repairParts" ? state.repair : state.replacement;
    var key = id === "equipLines" ? "equipment" : id === "repairParts" ? "parts" : "materials";
    branch[key] = branch[key].filter(function (r) { return r.uid !== uid; });
    persist();
    renderLines(id, branch[key], id === "equipLines" ? "equip" : "part");
    paint();
  }

  function setMode(mode) {
    syncFromDom();
    state.mode = mode === "replacement" ? "replacement" : "repair";
    persist();
    paint();
  }

  function setCheck(btn) {
    var wrap = btn;
    while (wrap && !(wrap.getAttribute && wrap.getAttribute("data-check"))) wrap = wrap.parentElement;
    if (!wrap) return;
    state.replacement[wrap.getAttribute("data-check")] = btn.getAttribute("data-val");
    persist();
    paint();
  }

  function pdfSafe(s) {
    return String(s || "")
      .replace(/\u00d7/g, "x")
      .replace(/\u00b7/g, "|")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u2192/g, "->")
      .replace(/[^\n\r\t\u0020-\u00FF]/g, "?");
  }

  function isoDate(d) {
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return y + "-" + pad(m) + "-" + pad(day);
  }

  function pdfFileName(stateObj, date) {
    var job = oneLine(stateObj.jobName) || "Untitled";
    job = job.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim() || "Untitled";
    if (job.length > 60) job = job.slice(0, 60).trim();
    return "Estimate - " + job + " - " + isoDate(date || new Date()) + ".pdf";
  }

  function pdfBlocks(stateObj, quote) {
    var blocks = [];
    function add(kind, text) { blocks.push({ kind: kind, text: pdfSafe(text || "") }); }
    add("title", "Accutemp Bow quote estimate");
    add("meta", "Date: " + isoDate(new Date()));
    add("meta", "Job / customer: " + (oneLine(stateObj.jobName) || "(not entered)"));
    add("meta", "Tech: " + (oneLine(stateObj.techName) || "(not entered)"));
    add("meta", "Price book: " + quote.bookLabel);
    add("meta", "Labor rate: " + formatMoney(quote.laborRateCents) + "/hr");
    if (quote.overtimeRateCents != null) add("meta", "Overtime rate: " + formatMoney(quote.overtimeRateCents) + "/hr");
    add("meta", "Mode: " + quote.modeLabel);
    add("gap");
    add("section", "SITE WALK");
    if (quote.mode === "repair") {
      add("meta", "Site walk: not used on Repair / T&M");
    } else {
      var R = stateObj.replacement || {};
      if (R.siteWalked !== "yes") add("meta", "NOT WALKED. Do not treat this as a finished quote.");
      add("meta", "Site walked: " + ynText(R.siteWalked));
      add("meta", "Crane needed: " + ynText(R.crane));
      add("meta", "Electrical needed: " + ynText(R.electrical));
      add("meta", "Access / rigging: " + ynText(R.access));
      add("meta", "Curb adapter needed: " + ynText(R.curb));
    }
    add("gap");
    var n = 1;
    var i, g, li, itemLines, d;
    for (i = 0; i < quote.groups.length; i++) {
      g = quote.groups[i];
      add("section", g.label.toUpperCase());
      if (!g.lines.length) add("meta", "None entered.");
      for (li = 0; li < g.lines.length; li++) {
        add("item", n + ") " + String(g.lines[li].label || "").toUpperCase());
        itemLines = g.lines[li].emailLines;
        if (!itemLines || !itemLines.length) itemLines = String(g.lines[li].detail || "").split("\n");
        for (d = 0; d < itemLines.length; d++) {
          if (itemLines[d]) add("detail", itemLines[d]);
        }
        add("rule");
        n += 1;
      }
      add("groupTotal", g.label + " total: " + formatMoney(g.sellCents));
      add("gap");
    }
    add("grand", "Customer total: " + formatDollars(quote.customerTotalCents));
    var flags = flagEmailLines(quote);
    for (i = 0; i < flags.length; i++) {
      add(i === flags.length - 1 && quote.flag !== "none" ? "flag" : "meta", flags[i]);
    }
    add("gap");
    add("section", "NOTES");
    add("note", String(stateObj.notes || "").trim() || "(none)");
    return blocks;
  }

  function drawEstimatePdf(doc, blocks, flag) {
    var left = 48;
    var right = 564;
    var width = right - left;
    var y = 54;
    function continued() {
      doc.addPage();
      y = 48;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(80, 80, 80);
      doc.text("Accutemp Bow quote estimate", left, y);
      y += 18;
    }
    function ensure(h) {
      if (y + h > 740) continued();
    }
    var i, b, size, style, color, indent, lines, h, bg;
    for (i = 0; i < blocks.length; i++) {
      b = blocks[i];
      if (b.kind === "gap") { y += 8; continue; }
      if (b.kind === "rule") {
        ensure(12);
        doc.setDrawColor(150);
        doc.setLineWidth(1);
        doc.line(left, y, right, y);
        y += 10;
        continue;
      }
      if (b.kind === "title") { size = 16; style = "bold"; color = [20, 50, 79]; indent = 0; }
      else if (b.kind === "section") { size = 12; style = "bold"; color = [20, 50, 79]; indent = 0; }
      else if (b.kind === "item") { size = 11; style = "bold"; color = [17, 17, 17]; indent = 0; }
      else if (b.kind === "detail") { size = 10; style = "normal"; color = [40, 40, 40]; indent = 18; }
      else if (b.kind === "grand" || b.kind === "groupTotal") { size = b.kind === "grand" ? 13 : 11; style = "bold"; color = [20, 50, 79]; indent = 0; }
      else if (b.kind === "flag") {
        size = 11;
        style = "bold";
        indent = 8;
        if (flag === "red") color = [109, 20, 16];
        else if (flag === "yellow") color = [92, 67, 0];
        else color = [20, 70, 28];
      } else {
        size = 10;
        style = "normal";
        color = [17, 17, 17];
        indent = 0;
      }
      doc.setFont("helvetica", style);
      doc.setFontSize(size);
      lines = doc.splitTextToSize(b.text || "", width - indent - (b.kind === "flag" ? 8 : 0));
      h = lines.length * (size + 3);
      ensure(h + (b.kind === "flag" ? 10 : 4));
      if (b.kind === "flag") {
        if (flag === "red") bg = [253, 236, 234];
        else if (flag === "yellow") bg = [255, 248, 225];
        else bg = [234, 244, 234];
        doc.setFillColor(bg[0], bg[1], bg[2]);
        doc.rect(left, y - 2, width, h + 8, "F");
      }
      doc.setTextColor(color[0], color[1], color[2]);
      doc.text(lines, left + indent, y + size);
      y += h + (b.kind === "title" ? 8 : b.kind === "section" ? 6 : b.kind === "item" ? 2 : b.kind === "flag" ? 12 : 3);
    }
  }

  function buildEstimatePdf(stateObj, quote) {
    var lib = typeof window !== "undefined" ? window.jspdf : null;
    if (!lib || !lib.jsPDF) return null;
    var doc = new lib.jsPDF({ unit: "pt", format: "letter", compress: false });
    drawEstimatePdf(doc, pdfBlocks(stateObj, quote), quote.flag);
    return doc.output("blob");
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function sharePdf() {
    syncFromDom();
    persist();
    if (!canExport(state)) return;
    var quote = quoteFromState(state);
    var blob = buildEstimatePdf(state, quote);
    if (!blob) {
      window.alert("Share PDF could not build the file. Reload and try again.");
      return;
    }
    var name = pdfFileName(state);
    var file;
    try {
      file = new File([blob], name, { type: "application/pdf" });
    } catch (e) {
      downloadBlob(blob, name);
      return;
    }
    var payload = { files: [file], title: name };
    var can = false;
    try {
      can = !!(navigator.canShare && navigator.canShare(payload));
    } catch (err) {
      can = false;
    }
    if (!can) {
      downloadBlob(blob, name);
      return;
    }
    navigator.share(payload).catch(function (err) {
      if (err && err.name === "AbortError") return;
      downloadBlob(blob, name);
    });
  }

  function sendEmail() {
    syncFromDom();
    persist();
    if (!canExport(state)) return;
    var to = SETTINGS.exportEmail;
    if (!to) {
      window.alert("The export mailbox is blank in settings.js.");
      return;
    }
    var mail = emailFromState(state);
    window.location.href = mail.href;
  }

  function savePdf() {
    syncFromDom();
    persist();
    if (!canExport(state)) return;
    window.print();
  }

  function clearAll() {
    if (!window.confirm("Clear this estimate and start a new one?")) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    state = blankState();
    persist();
    fillInputs();
    paint();
    var job = byId("jobName");
    if (job) job.focus();
  }

  function onClick(e) {
    var btn = e.target;
    while (btn && btn.tagName !== "BUTTON") btn = btn.parentElement;
    if (!btn) return;
    if (btn.id === "addPart") { addRow("repairParts"); return; }
    if (btn.id === "addEquip") { addRow("equipLines"); return; }
    if (btn.id === "addMaterial") { addRow("materialLines"); return; }
    if (btn.id === "clearBtn") { clearAll(); return; }
    if (btn.id === "emailBtn") { sendEmail(); return; }
    if (btn.id === "pdfBtn") { savePdf(); return; }
    if (btn.id === "shareBtn") { sharePdf(); return; }
    if (btn.getAttribute("data-remove") != null) { removeRow(btn); return; }
    if (btn.getAttribute("data-mode-btn")) { setMode(btn.getAttribute("data-mode-btn")); return; }
    if (btn.getAttribute("data-val")) { setCheck(btn); return; }
  }

  function fillStaticLabels() {
    var nodes = document.querySelectorAll("[data-markup]");
    var marks = SETTINGS.replacementLineMarkups;
    var i, key, pct;
    for (i = 0; i < nodes.length; i++) {
      key = nodes[i].getAttribute("data-markup");
      pct = key === "freight" ? SETTINGS.freight.markupPercent : marks[key];
      nodes[i].textContent = formatPercent(pct) + " markup";
    }
    byId("bufferPct").textContent = formatPercent(SETTINGS.laborBufferPercent);
    byId("truckRepairAmt").textContent = formatMoney(dollarsToCents(SETTINGS.truck.repair));
    byId("truckReplaceAmt").textContent = formatMoney(dollarsToCents(SETTINGS.truck.replacement));
  }

  function buildBookSelect() {
    var sel = byId("priceBook");
    while (sel.firstChild) sel.removeChild(sel.firstChild);
    var i, opt;
    for (i = 0; i < SETTINGS.priceBooks.length; i++) {
      opt = document.createElement("option");
      opt.value = SETTINGS.priceBooks[i].id;
      opt.textContent = SETTINGS.priceBooks[i].label;
      sel.appendChild(opt);
    }
  }

  function currentEmail() {
    if (typeof document !== "undefined" && byId("estimator")) syncFromDom();
    return emailFromState(state);
  }

  function init() {
    state = loadState();
    bumpSeq(state);
    buildBookSelect();
    fillStaticLabels();
    fillInputs();
    paint();
    var form = byId("estimator");
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    form.addEventListener("input", function () {
      syncFromDom();
      persist();
      paint();
    });
    form.addEventListener("change", function () {
      syncFromDom();
      persist();
      paint();
    });
    document.addEventListener("click", onClick);
  }

  root.BowEstimator = {
    settings: SETTINGS,
    formatMoney: formatMoney,
    formatDollars: formatDollars,
    formatPercent: formatPercent,
    formatHours: formatHours,
    blankState: blankState,
    quoteFromState: quoteFromState,
    emailFromState: emailFromState,
    canExport: canExport,
    tierMarkupPercent: tierMarkupPercent,
    pricePart: pricePart,
    applyMarkupCents: applyMarkupCents,
    suggestedPriceCents: suggestedPriceCents,
    parseMoneyToCents: parseMoneyToCents,
    hasOvertime: hasOvertime,
    billHours: billHours,
    marginStatus: marginStatus,
    pdfBlocks: pdfBlocks,
    pdfFileName: pdfFileName,
    buildEstimatePdf: buildEstimatePdf,
    currentEmail: currentEmail
  };

  if (typeof document !== "undefined" && document.getElementById("estimator")) init();
})(typeof window !== "undefined" ? window : globalThis);
