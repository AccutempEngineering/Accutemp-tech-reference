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
  /* Attached vendor-quote files stay in memory for this session only.
     They are not written to localStorage (size), so a reload clears them. */
  var vendorAttachments = [];
  var attachSeq = 1;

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

  /* Cost multiplier shown to techs: 1 + markupPercent/100.
     212.5% → 3.13x, 200% → 3x, 35% → 1.35x, 0% → 1x.
     Stored markup values stay exact; only the display rounds. */
  function formatMultiplier(markupPercent) {
    var n = Number(markupPercent);
    if (!finite(n)) return "";
    var mult = 1 + n / 100;
    var rounded = Math.round(mult * 100) / 100;
    if (Math.abs(rounded - Math.round(rounded)) < 1e-9) return String(Math.round(rounded)) + "x";
    var s = rounded.toFixed(2);
    if (s.charAt(s.length - 1) === "0") s = s.slice(0, -1);
    return s + "x";
  }

  function parseMultiplierToMarkup(raw, blankValue) {
    var s = String(raw == null ? "" : raw).trim().toLowerCase().replace(/x\s*$/, "").replace(/,/g, "");
    if (!s) return blankValue;
    var n = Number(s);
    if (!finite(n) || n < 1) return blankValue;
    return Math.round((n - 1) * 1000) / 10;
  }

  function defaultEquipmentMarkup() {
    var mark = SETTINGS.replacementLineMarkups || {};
    return mark.equipmentPercent != null ? Number(mark.equipmentPercent) : 35;
  }

  /* Refrigerant default markup: State flat 10%, Bow and Contract
     Commercial 212.5% (BuildOps refrigerant markup) at any $/lb. */
  function refrigerantDefaultMarkup(book, unitCostRaw) {
    if (!String(unitCostRaw == null ? "" : unitCostRaw).trim()) return null;
    var b = bookById(book && book.id ? book.id : book);
    if (b.partsMarkup === "flat") return b.flatPartsMarkupPercent;
    return SETTINGS.refrigerantMarkupPercent != null ? Number(SETTINGS.refrigerantMarkupPercent) : 212.5;
  }

  function refrigerantMarkupPercent(item, book) {
    var defPct = refrigerantDefaultMarkup(book, item && item.unitCost);
    if (item && item.markupOverride) {
      if (item.markupPercent != null && item.markupPercent !== "" && isFinite(Number(item.markupPercent))) {
        return Number(item.markupPercent);
      }
    }
    if (defPct != null) return defPct;
    return partsMarkup(bookById(book && book.id ? book.id : book), 0);
  }

  function floorMarginForMode(mode, opts) {
    opts = opts || {};
    if (mode === "repair") {
      if (SETTINGS.repairFloorMarginPercent != null) return Number(SETTINGS.repairFloorMarginPercent);
      return 40;
    }
    if (mode === "quoted") {
      if (opts.floorMarginPercent != null) return Number(opts.floorMarginPercent);
      if (SETTINGS.quotedFloorMarginPercent != null) return Number(SETTINGS.quotedFloorMarginPercent);
      return 40;
    }
    if (opts.floorMarginPercent != null) return Number(opts.floorMarginPercent);
    if (SETTINGS.replacementFloorMarginPercent != null) return Number(SETTINGS.replacementFloorMarginPercent);
    return Number(SETTINGS.targetMarginPercent);
  }

  /* Replacement / Install target margin (truck excluded). */
  function replacementTargetMarginPercent() {
    return Number(SETTINGS.targetMarginPercent);
  }

  function quotedPctText() {
    return formatPercent(quotedTargetMarginPercent());
  }

  function replPctText() {
    return formatPercent(replacementTargetMarginPercent());
  }

  function modeLabelFor(mode) {
    if (mode === "replacement") return "Replacement / Install";
    if (mode === "quoted") return "Quoted repairs";
    return "Repair / T&M";
  }

  function isQuotedWork(mode) {
    return mode === "replacement" || mode === "quoted";
  }

  function quotedTargetMarginPercent() {
    if (SETTINGS.quotedTargetMarginPercent != null) return Number(SETTINGS.quotedTargetMarginPercent);
    return 50;
  }

  function marginToMarkupPercent(marginPercent) {
    var m = Number(marginPercent);
    if (!finite(m) || m <= 0 || m >= 100) return 0;
    return Math.round((1000 * m) / (100 - m)) / 10;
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
     margin, when that band is on). none: no price and no cost.
     opts.floorMarginPercent / opts.targetMarginPercent override the
     settings floor when a vendor-quote tier is in play. */
  function marginStatus(sellCents, costCents, opts) {
    opts = opts || {};
    var floorPct = opts.floorMarginPercent != null ? Number(opts.floorMarginPercent) : Number(SETTINGS.targetMarginPercent);
    var suggestPct = opts.floorMarginPercent != null ? Number(opts.floorMarginPercent) : Number(SETTINGS.targetMarginPercent);
    var h = marginHundredths(sellCents, costCents);
    var floor = Math.round(floorPct * 100);
    var warnPct = SETTINGS.warnMarginPercent;
    var warn = warnPct == null ? null : Math.round(Number(warnPct) * 100);
    if (h == null) {
      if (costCents > 0) {
        return {
          level: "red",
          marginText: "n/a",
          suggestedCents: suggestedPriceCents(costCents, suggestPct)
        };
      }
      return { level: "none", marginText: "n/a", suggestedCents: null };
    }
    var text = formatMarginFromHundredths(h);
    if (h < floor) {
      return {
        level: "red",
        marginText: text,
        suggestedCents: suggestedPriceCents(costCents, suggestPct)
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

  function vendorMarginTiers() {
    var vq = SETTINGS.vendorQuote || {};
    return Array.isArray(vq.marginTiers) ? vq.marginTiers : [];
  }

  /* Job cost is Accutemp dollars. First tier whose maxJobCost is null
     or >= that cost wins. */
  function pickVendorMarginTier(jobCostCents) {
    var tiers = vendorMarginTiers();
    var dollars = jobCostCents / 100;
    var i, tier, max;
    for (i = 0; i < tiers.length; i++) {
      tier = tiers[i];
      max = tier.maxJobCost;
      if (max == null || !isFinite(Number(max)) || dollars <= Number(max)) {
        return {
          targetMarginPercent: Number(tier.targetMarginPercent),
          floorMarginPercent: Number(tier.floorMarginPercent),
          label: String(tier.label || ""),
          maxJobCost: max == null ? null : Number(max)
        };
      }
    }
    if (tiers.length) {
      tier = tiers[tiers.length - 1];
      return {
        targetMarginPercent: Number(tier.targetMarginPercent),
        floorMarginPercent: Number(tier.floorMarginPercent),
        label: String(tier.label || ""),
        maxJobCost: tier.maxJobCost == null ? null : Number(tier.maxJobCost)
      };
    }
    return {
      targetMarginPercent: Number(SETTINGS.targetMarginPercent),
      floorMarginPercent: Number(SETTINGS.targetMarginPercent),
      label: "",
      maxJobCost: null
    };
  }

  function vendorTierTargetText(tier) {
    if (!tier) return "";
    var target = formatPercent(tier.targetMarginPercent);
    var label = String(tier.label || "").trim();
    if (label) return "Target " + target + " (" + label.toLowerCase() + ")";
    return "Target " + target;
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
      return "Flat " + formatMultiplier(book.flatPartsMarkupPercent) + " cost multiplier on every part, any unit cost.";
    }
    var tiers = SETTINGS.partsMarkupTiers;
    var bits = [];
    var prev = null;
    var i, t, startCents;
    for (i = 0; i < tiers.length; i++) {
      t = tiers[i];
      if (i === 0) {
        bits.push("under " + formatMoney(dollarsToCents(t.upTo) + 1) + " at " + formatMultiplier(t.markupPercent));
      } else if (t.upTo == null) {
        startCents = dollarsToCents(prev) + 1;
        bits.push(formatMoney(startCents) + " and up at " + formatMultiplier(t.markupPercent));
      } else {
        startCents = dollarsToCents(prev) + 1;
        bits.push(formatMoney(startCents) + " to " + formatMoney(dollarsToCents(t.upTo)) + " at " + formatMultiplier(t.markupPercent));
      }
      prev = t.upTo;
    }
    return "Cost multiplier by unit cost: " + bits.join("; ") + ".";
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
    return "Cost " + formatMoney(costCents) + " \u00b7 " + formatMultiplier(pct) + " \u00b7 Sell " + formatMoney(sellCents);
  }

  function lumpEmailLines(costCents, sellCents, pct, flat) {
    var head = (flat ? "Flat " : "Cost ") + formatMoney(costCents);
    return [head + " | " + formatMultiplier(pct) + " | sell " + formatMoney(sellCents)];
  }

  function partDetail(p, row) {
    var qty = parseQty(row.qty, 1);
    if (qty === 1) {
      return "Cost " + formatMoney(p.unitCostCents) + " \u00b7 " + formatMultiplier(p.markupPercent) + " \u00b7 Sell " + formatMoney(p.sellCents);
    }
    return formatQty(qty) + " \u00d7 " + formatMoney(p.unitCostCents) + " \u00b7 " + formatMultiplier(p.markupPercent) + " \u00b7 Unit " + formatMoney(p.unitSellCents) + " \u00b7 Cost " + formatMoney(p.costCents) + " \u00b7 Sell " + formatMoney(p.sellCents);
  }

  function partEmailLines(p, row) {
    var qty = parseQty(row.qty, 1);
    if (qty === 1) {
      return ["Qty 1 x " + formatMoney(p.unitCostCents) + " cost | " + formatMultiplier(p.markupPercent) + " | sell " + formatMoney(p.sellCents)];
    }
    return ["Qty " + formatQty(qty) + " x " + formatMoney(p.unitCostCents) + " cost | " + formatMultiplier(p.markupPercent) + " | unit " + formatMoney(p.unitSellCents) + " | sell " + formatMoney(p.sellCents)];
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
      role: "part",
      costCents: p.costCents,
      sellCents: p.sellCents,
      markupPercent: p.markupPercent,
      sellQty: parseQty(row.qty, 1),
      detail: partDetail(p, row),
      emailLines: partEmailLines(p, row)
    });
  }

  function extraTypeById(id) {
    var list = SETTINGS.replacementExtras || [];
    var i;
    for (i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function gasById(id) {
    var list = SETTINGS.refrigerants || [];
    var i;
    for (i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function typeMarkup(type) {
    if (!type) return 0;
    if (type.markupPercent != null && isFinite(Number(type.markupPercent))) return Number(type.markupPercent);
    if (type.id === "freight" && SETTINGS.freight && SETTINGS.freight.markupPercent != null) return Number(SETTINGS.freight.markupPercent);
    return 0;
  }

  function typeDefaultCost(type) {
    if (!type) return null;
    if (type.defaultCost != null && type.defaultCost !== "") return type.defaultCost;
    if (type.id === "freight" && SETTINGS.freight && SETTINGS.freight.defaultCost != null) return SETTINGS.freight.defaultCost;
    return null;
  }

  function gasLabel(item) {
    var gas = gasById(item.gas);
    if (gas && gas.id === "other") {
      var typed = String(item.gasOther || "").trim();
      return typed || "Other";
    }
    return gas ? gas.label : "Refrigerant";
  }

  function hasPricedVendorQuote(extras) {
    var i, type;
    for (i = 0; i < (extras || []).length; i++) {
      type = extraTypeById(extras[i].type);
      if (type && type.kind === "vendor-quote" && parseCostCents(extras[i].cost) > 0) return true;
    }
    return false;
  }

  function vendorQuoteEmailLines(meta, sellCents) {
    var lines = [];
    var vendor = oneLine(meta && meta.vendorName) || "(not entered)";
    var qn = oneLine(meta && meta.quoteNumber);
    lines.push("Vendor: " + vendor);
    if (qn) lines.push("Quote #: " + qn);
    lines.push("Vendor quote total (cost): " + formatMoney(meta && meta.costCents != null ? meta.costCents : 0));
    lines.push("Sell: " + formatMoney(sellCents));
    return lines;
  }

  function refreshGroupTotals(groups) {
    var i, g, li;
    for (i = 0; i < groups.length; i++) {
      g = groups[i];
      g.sellCents = 0;
      g.costCents = 0;
      for (li = 0; li < g.lines.length; li++) {
        g.sellCents += g.lines[li].sellCents;
        g.costCents += g.lines[li].costCents;
      }
    }
  }

  function laborMarginDetail(labor, book, sellCents) {
    var rows = [];
    rows.push("Price book: " + book.label);
    if (labor.buffer) {
      rows.push("Estimated " + formatHours(labor.estimatedStraight) + " hrs + " + formatPercent(labor.buffer) + " buffer = " + formatHours(labor.billStraight) + " billable hrs");
    } else {
      rows.push(formatHours(labor.billStraight) + " hrs");
    }
    if (labor.otOn) {
      if (labor.buffer) {
        rows.push("OT estimated " + formatHours(labor.estimatedOt) + " hrs + " + formatPercent(labor.buffer) + " buffer = " + formatHours(labor.billOt) + " billable OT hrs");
      } else {
        rows.push("Overtime: " + formatHours(labor.billOt) + " hrs");
      }
    }
    rows.push("Sell " + formatMoney(sellCents));
    return rows.join("\n");
  }

  /* Quoted repairs and Replacement / Install pricing.
     Labor keeps its price-book sell (hours x hourly rate, plus OT hours
     x OT rate). It is never spread. Parts, equipment, vendor quotes,
     and the other lines take what is left so labor + those lines hit
     the target margin. The truck is added on top: it is not in the
     cost, the sell, or the target used here.
       target sell (no truck) = cost (no truck) / (1 - target)
       pool for non-labor lines = target sell - labor sell
     The pool is split across non-labor lines by cost. Overridden lines
     keep their own multiplier sell; other lines keep their default
     share (no padding when an override drops the total). If labor
     alone is already above the target sell, the pool is 0 and the job
     lands above target (no special case). */
  function applyJobMarginPricing(groups, labor, book, targetPct) {
    var pct = Number(targetPct);
    var flat = [];
    var truckLines = [];
    var i, g, li, line, totalCost, targetSell, laborSell, pool, withCost, assigned, share, effPct;
    var fixedSell = 0;
    for (i = 0; i < groups.length; i++) {
      for (li = 0; li < groups[i].lines.length; li++) {
        line = groups[i].lines[li];
        if (line.role === "truck") truckLines.push(line);
        else flat.push(line);
      }
    }
    totalCost = 0;
    laborSell = 0;
    for (i = 0; i < flat.length; i++) {
      totalCost += flat[i].costCents;
      if (flat[i].role === "labor") laborSell += flat[i].sellCents;
    }
    targetSell = suggestedPriceCents(totalCost, pct);
    withCost = [];
    for (i = 0; i < flat.length; i++) {
      if (flat[i].role === "labor") continue;
      flat[i]._markupSellCents = flat[i].sellCents;
      if (flat[i].role === "refrigerant") {
        /* Count refrigerant at its own sell (price book, or the tech's
           override), so the other lines still bring labor + everything
           toward the target margin. */
        fixedSell += flat[i].sellCents;
        continue;
      }
      if (flat[i].costCents > 0) withCost.push(flat[i]);
      else if (!flat[i].markupOverride) flat[i].sellCents = 0;
    }
    pool = Math.max(0, targetSell - laborSell - fixedSell);
    var costBase = 0;
    for (i = 0; i < withCost.length; i++) costBase += withCost[i].costCents;
    assigned = 0;
    for (i = 0; i < withCost.length; i++) {
      if (i === withCost.length - 1) withCost[i]._defaultSellCents = pool - assigned;
      else {
        share = costBase ? Math.round(pool * withCost[i].costCents / costBase) : 0;
        withCost[i]._defaultSellCents = share;
        assigned += share;
      }
    }
    for (i = 0; i < flat.length; i++) {
      line = flat[i];
      if (line.role === "labor") {
        line.detail = laborDetailText(labor, book);
        line.emailLines = line.detail.split("\n");
        continue;
      }
      if (line.markupOverride || line.role === "refrigerant") {
        /* Refrigerant keeps its price book sell (cost x 3.125, or State
           x 1.10). It is not repriced with the job margin. */
        line.sellCents = line._markupSellCents;
      } else if (line._defaultSellCents != null) {
        line.sellCents = line._defaultSellCents;
      } else if (line.costCents <= 0) {
        line.sellCents = 0;
      }
      if (line.vendorQuote) {
        line.label = "Materials (per vendor quote)";
        line.detail = "Per vendor quote \u00b7 Sell " + formatMoney(line.sellCents);
        line.emailLines = vendorQuoteEmailLines(line.vendorQuote, line.sellCents);
      } else if (line.costCents > 0) {
        effPct = line.costCents ? Math.round(((line.sellCents / line.costCents) - 1) * 1000) / 10 : 0;
        line.markupPercent = effPct;
        line.detail = "Cost " + formatMoney(line.costCents) + " \u00b7 " + formatMultiplier(effPct) + " \u00b7 Sell " + formatMoney(line.sellCents) +
          (line.markupOverride ? "" : line.role === "refrigerant" ? " \u00b7 price book refrigerant markup" : " \u00b7 priced with the job to " + formatPercent(pct) + " margin");
        line.emailLines = [
          "Cost " + formatMoney(line.costCents) + " | " + formatMultiplier(effPct) + " | sell " + formatMoney(line.sellCents) +
            (line.markupOverride ? "" : line.role === "refrigerant" ? " (price book refrigerant markup)" : " (priced with the job to " + formatPercent(pct) + " margin)")
        ];
      } else {
        line.detail = "Sell " + formatMoney(line.sellCents);
        line.emailLines = ["Sell " + formatMoney(line.sellCents)];
      }
      delete line._markupSellCents;
      delete line._defaultSellCents;
    }
    for (i = 0; i < truckLines.length; i++) {
      line = truckLines[i];
      line.detail = "Sell " + formatMoney(line.sellCents);
      line.emailLines = ["Sell " + formatMoney(line.sellCents)];
    }
    refreshGroupTotals(groups);
    for (i = groups.length - 1; i >= 0; i--) {
      g = groups[i];
      g.lines = g.lines.filter(function (row) {
        return row.sellCents > 0 || row.costCents > 0;
      });
      if (!g.lines.length) groups.splice(i, 1);
      else refreshGroupTotals([g]);
    }
  }

  function applyVendorMarginPricing(groups, labor, book, tier) {
    applyJobMarginPricing(groups, labor, book, tier && tier.targetMarginPercent != null ? tier.targetMarginPercent : SETTINGS.targetMarginPercent);
  }

  function pushExtra(group, item, book) {
    var type = extraTypeById(item.type);
    if (!type) return;
    if (type.kind === "vendor-quote") {
      if (!String(item.cost || "").trim()) return;
      var vCost = parseCostCents(item.cost);
      if (vCost <= 0) return;
      var vMeta = {
        vendorName: String(item.vendorName || "").trim(),
        quoteNumber: String(item.quoteNumber || "").trim(),
        costCents: vCost
      };
      pushLine(group, {
        label: "Materials (per vendor quote)",
        uid: item.uid,
        costCents: vCost,
        sellCents: vCost,
        vendorQuote: vMeta,
        detail: "Per vendor quote",
        emailLines: vendorQuoteEmailLines(vMeta, vCost)
      });
      return;
    }
    if (type.kind === "refrigerant") {
      var qty = parseQty(item.qty, 0);
      if (qty <= 0 || !String(item.unitCost || "").trim()) return;
      var defPct = refrigerantDefaultMarkup(book, item.unitCost);
      var pct = refrigerantMarkupPercent(item, book);
      var unit = parseCostCents(item.unitCost);
      var unitSell = applyMarkupCents(unit, pct);
      var cost = extendCents(unit, qty);
      var sell = extendCents(unitSell, qty);
      var name = gasLabel(item) + " refrigerant";
      pushLine(group, {
        label: name,
        uid: item.uid,
        role: "refrigerant",
        sellQty: qty,
        sellUnit: "lb",
        costCents: cost,
        sellCents: sell,
        markupPercent: pct,
        defaultMarkupPercent: defPct,
        markupOverride: !!item.markupOverride,
        detail: formatQty(qty) + " lb \u00d7 " + formatMoney(unit) + " \u00b7 " + formatMultiplier(pct) + " \u00b7 Cost " + formatMoney(cost) + " \u00b7 Sell " + formatMoney(sell),
        emailLines: ["Qty " + formatQty(qty) + " lb x " + formatMoney(unit) + " cost | " + formatMultiplier(pct) + " | sell " + formatMoney(sell)]
      });
      return;
    }
    if (type.kind === "material") {
      var matBefore = group.lines.length;
      pushPart(group, book, item);
      if (group.lines.length > matBefore) group.lines[group.lines.length - 1].uid = item.uid;
      return;
    }
    var pctL = typeMarkup(type);
    if (!String(item.cost || "").trim()) return;
    var lump = markedUpLump(item.cost, pctL);
    if (lump.costCents <= 0 && lump.sellCents <= 0) return;
    var label = type.kind === "described-lump" ? (String(item.description || "").trim() || type.label) : type.label;
    pushLine(group, {
      label: label,
      costCents: lump.costCents,
      sellCents: lump.sellCents,
      markupPercent: pctL,
      detail: lumpDetail(lump.costCents, lump.sellCents, pctL),
      emailLines: lumpEmailLines(lump.costCents, lump.sellCents, pctL, !!type.flat)
    });
  }

  function marginDragHints(groups, floorPct) {
    var hints = [];
    var floor = Math.round(Number(floorPct) * 100);
    var eqDefault = defaultEquipmentMarkup();
    var seen = {};
    function add(msg) {
      if (!msg || seen[msg]) return;
      seen[msg] = true;
      hints.push(msg);
    }
    var i, g, li, line, h, name, defRef;
    for (i = 0; i < (groups || []).length; i++) {
      g = groups[i];
      for (li = 0; li < g.lines.length; li++) {
        line = g.lines[li];
        if (!line || line.costCents <= 0 || line.sellCents <= 0) continue;
        h = marginHundredths(line.sellCents, line.costCents);
        name = String(line.label || "").trim() || "a line";
        if (line.role === "equipment") {
          if (line.markupOverride && line.markupPercent != null && Number(line.markupPercent) + 1e-9 < eqDefault) {
            add("Equipment multiplier is below the default " + formatMultiplier(eqDefault) + " on " + name);
          } else if (h != null && h < floor) {
            add("Equipment on " + name + " is under the " + formatPercent(floorPct) + " floor");
          }
          continue;
        }
        if (line.role === "refrigerant") {
          defRef = line.defaultMarkupPercent != null ? Number(line.defaultMarkupPercent) : null;
          if (defRef != null && line.markupPercent != null && Number(line.markupPercent) + 1e-9 < defRef) {
            add("Refrigerant multiplier is below the default " + formatMultiplier(defRef) + " on " + name);
          } else if (h != null && h < floor) {
            add("Refrigerant on " + name + " is under the " + formatPercent(floorPct) + " floor");
          }
          continue;
        }
        if (line.role === "labor") {
          if (h != null && h < floor) add("Labor hours are pulling the margin down");
          continue;
        }
        if (line.role === "part" || g.label === "Parts") {
          if (h != null && h < floor) add("Parts on " + name + " are pulling the margin down");
          continue;
        }
        if (h != null && h < floor) add(name + " is pulling the margin down");
      }
    }
    return hints;
  }

  function finishQuote(mode, book, groups, labor, opts) {
    opts = opts || {};
    var sell = 0;
    var cost = 0;
    var i;
    for (i = 0; i < groups.length; i++) {
      sell += groups[i].sellCents;
      cost += groups[i].costCents;
    }
    var floorPct = opts.floorMarginPercent != null ? Number(opts.floorMarginPercent) : floorMarginForMode(mode, opts);
    var floorOpts = {
      floorMarginPercent: floorPct,
      targetMarginPercent: opts.targetMarginPercent,
      vendorTier: opts.vendorTier
    };
    /* Quoted repairs and Replacement / Install: the truck is added on
       top, so the margin, the red flag, and the suggested price use
       sell and cost without the truck. The suggested customer total
       adds the truck back. Repair / T&M is unchanged (truck counted). */
    var truckSell = 0;
    var truckCost = 0;
    var li;
    if (opts.excludeTruck) {
      for (i = 0; i < groups.length; i++) {
        for (li = 0; li < groups[i].lines.length; li++) {
          if (groups[i].lines[li].role === "truck") {
            truckSell += groups[i].lines[li].sellCents;
            truckCost += groups[i].lines[li].costCents;
          }
        }
      }
    }
    var status = marginStatus(sell - truckSell, cost - truckCost, floorOpts);
    var suggested = status.suggestedCents == null ? null : ceilToDollarCents(status.suggestedCents + truckSell);
    return {
      mode: mode,
      modeLabel: modeLabelFor(mode),
      bookId: book.id,
      bookLabel: book.label,
      laborRateCents: dollarsToCents(book.laborRate),
      overtimeRateCents: hasOvertime(book) ? dollarsToCents(book.overtimeRate) : null,
      groups: groups,
      sellCents: sell,
      customerTotalCents: ceilToDollarCents(sell),
      costCents: cost,
      truckSellCents: truckSell,
      marginSellCents: sell - truckSell,
      marginCostCents: cost - truckCost,
      marginText: status.marginText,
      flag: status.level,
      suggestedCents: suggested,
      floorMarginPercent: floorPct,
      labor: labor,
      vendorTier: opts.vendorTier || null,
      vendorTargetText: opts.vendorTier ? vendorTierTargetText(opts.vendorTier) : (opts.targetText || ""),
      marginHints: status.level === "red" ? marginDragHints(groups, floorPct) : []
    };
  }

  function computeRepair(stateObj) {
    var book = bookById(stateObj.priceBookId);
    var P = stateObj.repair || { hours: "", otHours: "", parts: [] };
    var labor = computeLabor(book, P.hours, P.otHours, false);
    var laborGroup = newGroup("Labor");
    pushLine(laborGroup, {
      label: "Hours",
      role: "labor",
      costCents: labor.costCents,
      sellCents: labor.sellCents,
      detail: laborDetailText(labor, book),
      emailLines: laborDetailText(labor, book).split("\n")
    });
    var parts = newGroup("Parts");
    var rows = P.parts || [];
    var i;
    for (i = 0; i < rows.length; i++) pushPart(parts, book, rows[i]);
    var groups = [laborGroup, parts];
    appendTruck(groups, book, "repair", stateObj);
    return finishQuote("repair", book, groups, labor);
  }

  function pushQuotedPart(group, row) {
    if (rowBlank(row, "unitCost")) return;
    var unit = parseCostCents(row.unitCost);
    var qty = parseQty(row.qty, 1);
    var cost = extendCents(unit, qty);
    var overridden = !!row.markupOverride;
    var pct = null;
    var sell = cost;
    if (overridden && row.markupPercent != null && row.markupPercent !== "" && isFinite(Number(row.markupPercent))) {
      pct = Number(row.markupPercent);
      sell = extendCents(applyMarkupCents(unit, pct), qty);
    }
    pushLine(group, {
      label: String(row.description || "").trim() || "(no description)",
      role: "part",
      uid: row.uid,
      costCents: cost,
      sellCents: sell,
      markupPercent: pct,
      markupOverride: overridden,
      sellQty: qty,
      detail: overridden && pct != null
        ? partDetail({ unitCostCents: unit, unitSellCents: applyMarkupCents(unit, pct), costCents: cost, sellCents: sell, markupPercent: pct }, row)
        : "Cost " + formatMoney(cost),
      emailLines: overridden && pct != null
        ? partEmailLines({ unitCostCents: unit, unitSellCents: applyMarkupCents(unit, pct), costCents: cost, sellCents: sell, markupPercent: pct }, row)
        : ["Cost " + formatMoney(cost)]
    });
  }

  function computeQuoted(stateObj) {
    var book = bookById(stateObj.priceBookId);
    var Q = stateObj.quoted || { hours: "", otHours: "", parts: [] };
    var labor = computeLabor(book, Q.hours, Q.otHours, true);
    var laborGroup = newGroup("Labor");
    pushLine(laborGroup, {
      label: "Hours",
      role: "labor",
      costCents: labor.costCents,
      sellCents: labor.sellCents,
      detail: laborDetailText(labor, book),
      emailLines: laborDetailText(labor, book).split("\n")
    });
    var parts = newGroup("Parts");
    var rows = Q.parts || [];
    var i;
    for (i = 0; i < rows.length; i++) pushQuotedPart(parts, rows[i]);
    var groups = [laborGroup, parts];
    appendTruck(groups, book, "quoted", stateObj);
    var targetPct = quotedTargetMarginPercent();
    applyJobMarginPricing(groups, labor, book, targetPct);
    return finishQuote("quoted", book, groups, labor, {
      floorMarginPercent: floorMarginForMode("quoted"),
      targetMarginPercent: targetPct,
      excludeTruck: true,
      targetText: "Target " + formatPercent(targetPct) + " before truck (quoted repairs)"
    });
  }

  function computeReplacement(stateObj) {
    var book = bookById(stateObj.priceBookId);
    var R = stateObj.replacement || {};
    var equip = newGroup("Equipment");
    var equipment = R.equipment || [];
    var i;
    var eqDefault = defaultEquipmentMarkup();
    for (i = 0; i < equipment.length; i++) {
      if (rowBlank(equipment[i], "cost")) continue;
      var eqPct = equipment[i].markupPercent;
      if (eqPct == null || eqPct === "" || !isFinite(Number(eqPct))) eqPct = eqDefault;
      else eqPct = Number(eqPct);
      var lump = markedUpLump(equipment[i].cost, eqPct);
      var eqOverride = !!equipment[i].markupOverride;
      pushLine(equip, {
        label: String(equipment[i].description || "").trim() || "(no description)",
        uid: equipment[i].uid,
        role: "equipment",
        costCents: lump.costCents,
        sellCents: lump.sellCents,
        markupPercent: eqPct,
        markupOverride: eqOverride,
        detail: lumpDetail(lump.costCents, lump.sellCents, eqPct),
        emailLines: lumpEmailLines(lump.costCents, lump.sellCents, eqPct, false)
      });
    }
    var inst = newGroup("Installation");
    var elec = newGroup("Electrician");
    var labor = computeLabor(book, R.hours, R.otHours, true);
    pushLine(inst, {
      label: "Labor",
      role: "labor",
      costCents: labor.costCents,
      sellCents: labor.sellCents,
      detail: laborDetailText(labor, book),
      emailLines: laborDetailText(labor, book).split("\n")
    });
    var extras = R.extras || [];
    for (i = 0; i < extras.length; i++) {
      var type = extraTypeById(extras[i].type);
      var dest = type && type.group === "electrician" ? elec : inst;
      pushExtra(dest, extras[i], book);
    }
    var groups = [];
    if (equip.lines.length) groups.push(equip);
    groups.push(inst);
    if (elec.lines.length) groups.push(elec);
    appendTruck(groups, book, "replacement", stateObj);
    var targetPct = replacementTargetMarginPercent();
    applyJobMarginPricing(groups, labor, book, targetPct);
    return finishQuote("replacement", book, groups, labor, {
      floorMarginPercent: floorMarginForMode("replacement"),
      targetMarginPercent: targetPct,
      excludeTruck: true
    });
  }

  function quoteFromState(stateObj) {
    if (stateObj && stateObj.mode === "replacement") return computeReplacement(stateObj);
    if (stateObj && stateObj.mode === "quoted") return computeQuoted(stateObj);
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


  /* Lines that can leave the device (PDF, share text, print) show sell
     only: no cost, multiplier, markup or margin wording. */
  function sellOnlyLines(line) {
    var out = [];
    var qty = line.sellQty;
    if (qty != null && qty > 0) line = Object.assign({}, line, { unitSellCents: Math.round(line.sellCents / qty) });
    if (line.role === "labor") {
      return String(line.detail || "").split("\n").filter(function (t) { return !/^Price book:/.test(t); });
    }
    if (line.sellQty != null) {
      out.push("Qty " + formatQty(line.sellQty) + (line.sellUnit ? " " + line.sellUnit : "") +
        (line.sellQty !== 1 && line.unitSellCents != null ? " x " + formatMoney(line.unitSellCents) + (line.sellUnit ? "/lb" : " each") : ""));
    }
    if (line.vendorQuote) {
      var vendor = oneLine(line.vendorQuote.vendorName);
      var qn = oneLine(line.vendorQuote.quoteNumber);
      if (vendor) out.push("Vendor: " + vendor);
      if (qn) out.push("Quote #: " + qn);
    }
    out.push("Sell " + formatMoney(line.sellCents));
    return out;
  }

  function bodyText(stateObj, quote) {
    var lines = [];
    function add(s) { lines.push(s); }
    add("Accutemp quote estimate");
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
      var R = quote.mode === "quoted" ? (stateObj.quoted || {}) : (stateObj.replacement || {});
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
        itemLines = sellOnlyLines(g.lines[li]);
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
    add("");
    add("Notes:");
    add(String(stateObj.notes || "").trim() || "(none)");
    return lines.join("\n");
  }

  function flagEmailLines(quote) {
    var floorPct = quote.floorMarginPercent != null ? quote.floorMarginPercent : SETTINGS.targetMarginPercent;
    var floor = formatPercent(floorPct);
    var lines = [];
    var i;
    if (quote.flag === "red") {
      lines.push("Margin: " + quote.marginText);
      lines.push("Floor margin: " + floor);
      if (quote.vendorTargetText) lines.push(quote.vendorTargetText);
      lines.push("RED FLAG. Under the " + floor + " floor. Suggested customer total for " + floor + ": " + formatDollars(quote.suggestedCents));
      for (i = 0; i < (quote.marginHints || []).length; i++) lines.push("- " + quote.marginHints[i]);
      return lines;
    }
    if (quote.vendorTargetText) lines.push(quote.vendorTargetText);
    return lines;
  }

  function subjectLine(stateObj, quote) {
    var name = oneLine(stateObj.jobName) || "Estimate";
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
    if (stateObj.mode === "quoted") {
      return !!(stateObj.quoted && stateObj.quoted.siteWalked === "yes");
    }
    return true;
  }

  function activeWalkBranch(stateObj) {
    stateObj = stateObj || state;
    if (!stateObj) return null;
    if (stateObj.mode === "quoted") return stateObj.quoted;
    return stateObj.replacement;
  }

  function nextUid() {
    seq += 1;
    return "L" + seq;
  }

  function blankPart() {
    return { uid: nextUid(), description: "", qty: "1", unitCost: "" };
  }

  function blankEquip() {
    var pct = defaultEquipmentMarkup();
    return {
      uid: nextUid(),
      description: "",
      cost: "",
      markupPercent: pct,
      multiplier: formatMultiplier(pct).replace(/x$/, ""),
      markupOverride: false
    };
  }

  function blankQuotedPart() {
    return {
      uid: nextUid(),
      description: "",
      qty: "1",
      unitCost: "",
      markupPercent: "",
      multiplier: "",
      markupOverride: false
    };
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

  function blankExtra(typeId) {
    var type = extraTypeById(typeId) || { id: typeId, kind: "lump" };
    var firstGas = (SETTINGS.refrigerants || [])[0];
    var item = {
      uid: nextUid(),
      type: type.id,
      description: "",
      qty: type.kind === "material" ? "1" : "",
      unitCost: "",
      cost: "",
      gas: firstGas ? firstGas.id : "",
      gasOther: "",
      vendorName: "",
      quoteNumber: "",
      markupPercent: "",
      multiplier: "",
      markupOverride: false
    };
    if (type.kind === "refrigerant") {
      if (firstGas && firstGas.defaultUnitCost != null) {
        item.unitCost = moneyField(firstGas.defaultUnitCost);
        var defM = refrigerantDefaultMarkup(bookById(state && state.priceBookId), item.unitCost);
        if (defM != null) {
          item.markupPercent = defM;
          item.multiplier = formatMultiplier(defM).replace(/x$/, "");
        }
      }
    }
    if (type.kind === "lump" || type.kind === "described-lump") {
      var preset = typeDefaultCost(type);
      if (preset != null) item.cost = moneyField(preset);
    }
    return item;
  }

  function blankWalkFields() {
    return {
      siteWalked: "",
      crane: "",
      electrical: "",
      access: "",
      curb: ""
    };
  }

  function blankState() {
    var walk = blankWalkFields();
    return {
      v: 2,
      jobName: "",
      techName: "",
      notes: "",
      mode: "repair",
      truckBySection: truckDefaults(),
      priceBookId: bookById(SETTINGS.defaultPriceBook).id,
      repair: { hours: "", otHours: "", parts: [blankPart()] },
      quoted: {
        siteWalked: walk.siteWalked,
        crane: walk.crane,
        electrical: walk.electrical,
        access: walk.access,
        curb: walk.curb,
        hours: "",
        otHours: "",
        parts: [blankQuotedPart()]
      },
      replacement: {
        siteWalked: "",
        crane: "",
        electrical: "",
        access: "",
        curb: "",
        hours: "",
        otHours: "",
        equipment: [blankEquip()],
        extras: []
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
        var eqOverride = !!r.markupOverride;
        var eqPct = r.markupPercent;
        if (!eqOverride || eqPct == null || eqPct === "" || !isFinite(Number(eqPct))) eqPct = defaultEquipmentMarkup();
        else eqPct = Number(eqPct);
        return {
          uid: r.uid || nextUid(),
          description: str(r.description),
          cost: str(r.cost),
          markupPercent: eqPct,
          multiplier: str(r.multiplier) || formatMultiplier(eqPct).replace(/x$/, ""),
          markupOverride: eqOverride
        };
      }
      if (kind === "quoted-part") {
        var qPct = r.markupPercent;
        if (qPct === "" || qPct == null || !isFinite(Number(qPct))) qPct = "";
        else qPct = Number(qPct);
        return {
          uid: r.uid || nextUid(),
          description: str(r.description),
          qty: str(r.qty === undefined || r.qty === null || r.qty === "" ? "1" : r.qty),
          unitCost: str(r.unitCost),
          markupPercent: qPct,
          multiplier: str(r.multiplier),
          markupOverride: !!r.markupOverride
        };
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
    if (obj.quoted) see(obj.quoted.parts);
    if (obj.replacement) {
      see(obj.replacement.equipment);
      see(obj.replacement.extras);
    }
  }

  /* Each section keeps its own truck Yes/No. Drafts saved before this
     have one truckOn value: Repair / T&M takes its default (No), and
     quoted repairs / replacement keep the saved truckOn (Yes when it
     was never set). Nothing else in the draft changes. */
  function normTruckBySection(saved) {
    var defs = truckDefaults();
    var by = saved && saved.truckBySection;
    var out = {};
    var modes = ["repair", "quoted", "replacement"];
    var i, m;
    for (i = 0; i < modes.length; i++) {
      m = modes[i];
      if (by && typeof by[m] === "boolean") out[m] = by[m];
      else if (m !== "repair" && saved && typeof saved.truckOn === "boolean") out[m] = saved.truckOn;
      else out[m] = defs[m];
    }
    return out;
  }

  function normalize(saved) {
    var base = blankState();
    base.jobName = str(saved.jobName);
    base.techName = str(saved.techName);
    base.notes = str(saved.notes);
    if (saved.mode === "replacement") base.mode = "replacement";
    else if (saved.mode === "quoted") base.mode = "quoted";
    else base.mode = "repair";
    base.truckBySection = normTruckBySection(saved);
    base.priceBookId = bookById(saved.priceBookId).id;
    var repair = saved.repair || {};
    base.repair.hours = str(repair.hours);
    base.repair.otHours = str(repair.otHours);
    base.repair.parts = normRows(repair.parts, "part");
    var q = saved.quoted || {};
    base.quoted.siteWalked = yn(q.siteWalked);
    base.quoted.crane = yn(q.crane);
    base.quoted.electrical = yn(q.electrical);
    base.quoted.access = yn(q.access);
    base.quoted.curb = yn(q.curb);
    base.quoted.hours = str(q.hours);
    base.quoted.otHours = str(q.otHours);
    base.quoted.parts = normRows(q.parts, "quoted-part");
    if (!base.quoted.parts.length) base.quoted.parts = [blankQuotedPart()];
    var r = saved.replacement || {};
    base.replacement.siteWalked = yn(r.siteWalked);
    base.replacement.crane = yn(r.crane);
    base.replacement.electrical = yn(r.electrical);
    base.replacement.access = yn(r.access);
    base.replacement.curb = yn(r.curb);
    base.replacement.hours = str(r.hours);
    base.replacement.otHours = str(r.otHours);
    base.replacement.equipment = normRows(r.equipment, "equip");
    base.replacement.extras = normExtras(r.extras);
    return base;
  }

  function normExtras(rows) {
    if (!Array.isArray(rows)) return [];
    var out = [];
    var i, src, type;
    for (i = 0; i < rows.length; i++) {
      src = rows[i] || {};
      type = extraTypeById(src.type);
      if (!type) continue;
      out.push({
        uid: src.uid || nextUid(),
        type: type.id,
        description: str(src.description),
        qty: str(src.qty),
        unitCost: str(src.unitCost),
        cost: str(src.cost),
        gas: str(src.gas) || ((SETTINGS.refrigerants || [])[0] ? SETTINGS.refrigerants[0].id : ""),
        gasOther: str(src.gasOther),
        vendorName: str(src.vendorName),
        quoteNumber: str(src.quoteNumber),
        markupPercent: src.markupPercent === "" || src.markupPercent == null ? "" : Number(src.markupPercent),
        multiplier: str(src.multiplier),
        markupOverride: !!src.markupOverride
      });
    }
    return out;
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

  function partRow(row, opts) {
    opts = opts || {};
    var div = lineShell(row);
    if (opts.withMultiplier && row.markupOverride) div.setAttribute("data-markup-override", "1");
    var desc = fieldInput("description", row.description, null, opts.placeholder || "Part description");
    desc.spellcheck = true;
    desc.setAttribute("autocapitalize", "sentences");
    div.appendChild(labelWrap("Description", desc));
    var split = document.createElement("div");
    split.className = "split";
    split.appendChild(labelWrap("Qty", fieldInput("qty", row.qty || "1", "decimal", "1")));
    split.appendChild(labelWrap("Unit cost", fieldInput("unitCost", row.unitCost, "decimal", "0.00")));
    div.appendChild(split);
    if (opts.withMultiplier) {
      var qMult = "";
      if (row.markupOverride && String(row.multiplier || "").trim()) {
        qMult = String(row.multiplier).replace(/x$/i, "");
      } else if (row.markupOverride && row.markupPercent != null && row.markupPercent !== "" && isFinite(Number(row.markupPercent))) {
        qMult = formatMultiplier(Number(row.markupPercent)).replace(/x$/, "");
      } else {
        /* Not overridden: paintList fills in the multiplier actually used. */
        qMult = "";
      }
      div.appendChild(labelWrap("Cost multiplier", fieldInput("multiplier", qMult, "decimal", "1.72")));
    }
    div.appendChild(lineFoot());
    return div;
  }

  function equipRow(row) {
    var div = lineShell(row);
    if (row.markupOverride) div.setAttribute("data-markup-override", "1");
    var desc = fieldInput("description", row.description, null, "Equipment");
    desc.spellcheck = true;
    desc.setAttribute("autocapitalize", "sentences");
    div.appendChild(labelWrap("Description", desc));
    var split = document.createElement("div");
    split.className = "split";
    split.appendChild(labelWrap("Cost", fieldInput("cost", row.cost, "decimal", "0.00")));
    /* Overridden: what the tech entered. Otherwise paintList fills in
       the multiplier actually used on the priced line. */
    var multVal = row.markupOverride ? row.multiplier : "";
    if (row.markupOverride && !multVal) {
      var pct0 = row.markupPercent != null && row.markupPercent !== "" ? Number(row.markupPercent) : defaultEquipmentMarkup();
      multVal = formatMultiplier(pct0).replace(/x$/, "");
    }
    split.appendChild(labelWrap("Cost multiplier", fieldInput("multiplier", multVal, "decimal", "1.54")));
    div.appendChild(split);
    div.appendChild(lineFoot());
    return div;
  }

  function renderLines(containerId, rows, kind) {
    var box = byId(containerId);
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    var i;
    for (i = 0; i < rows.length; i++) {
      if (kind === "equip") box.appendChild(equipRow(rows[i]));
      else if (kind === "quoted-part") box.appendChild(partRow(rows[i], { withMultiplier: true, placeholder: "Part or material" }));
      else box.appendChild(partRow(rows[i]));
    }
  }

  function readLines(containerId, fields, opts) {
    opts = opts || {};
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
      if (opts.withOverride) {
        item.markupOverride = nodes[i].getAttribute("data-markup-override") === "1";
        if (item.markupOverride) {
          item.markupPercent = parseMultiplierToMarkup(item.multiplier, opts.defaultMarkup != null ? opts.defaultMarkup : 0);
        } else {
          item.markupPercent = opts.defaultMarkup != null ? opts.defaultMarkup : "";
          if (opts.defaultMarkup != null) {
            item.multiplier = formatMultiplier(opts.defaultMarkup).replace(/x$/, "");
          }
        }
      }
      out.push(item);
    }
    return out;
  }

  function val(id) {
    var el = byId(id);
    return el ? el.value : "";
  }

  function fieldOf(card, name) {
    var input = card.querySelector('[data-field="' + name + '"]');
    return input ? input.value : "";
  }

  function readExtras() {
    var box = byId("extraLines");
    if (!box) return state && state.replacement ? state.replacement.extras || [] : [];
    var cards = box.querySelectorAll(".extra");
    var out = [];
    var i, card, type;
    for (i = 0; i < cards.length; i++) {
      card = cards[i];
      type = extraTypeById(card.getAttribute("data-type"));
      if (!type) continue;
      var extra = {
        uid: card.getAttribute("data-uid"),
        type: type.id,
        description: fieldOf(card, "description"),
        qty: fieldOf(card, "qty"),
        unitCost: fieldOf(card, "unitCost"),
        cost: fieldOf(card, "cost"),
        gas: fieldOf(card, "gas"),
        gasOther: fieldOf(card, "gasOther"),
        vendorName: fieldOf(card, "vendorName"),
        quoteNumber: fieldOf(card, "quoteNumber"),
        multiplier: fieldOf(card, "multiplier"),
        markupOverride: false
      };
      if (type.kind === "refrigerant") {
        var jobPct = marginToMarkupPercent(SETTINGS.targetMarginPercent);
        extra.markupOverride = card.getAttribute("data-markup-override") === "1";
        if (extra.markupOverride) {
          extra.markupPercent = parseMultiplierToMarkup(extra.multiplier, jobPct);
        } else {
          extra.markupPercent = jobPct;
          extra.multiplier = formatMultiplier(jobPct).replace(/x$/, "");
        }
      } else {
        extra.markupPercent = "";
      }
      out.push(extra);
    }
    return out;
  }

  function extraPreview(item, book, priced) {
    var type = extraTypeById(item.type);
    if (!type) return "";
    if (type.kind === "vendor-quote") {
      if (!String(item.cost || "").trim()) return "Enter the vendor total cost";
      return jobPricedText(parseCostCents(item.cost), priced, replPctText()).replace(/^Cost /, "Vendor total ");
    }
    if (type.kind === "refrigerant") {
      if (!String(item.unitCost || "").trim()) return "Enter $/lb";
      var unit = parseCostCents(item.unitCost);
      var qty = parseQty(item.qty, 0);
      var cost = extendCents(unit, qty > 0 ? qty : 1);
      if (item.markupOverride) {
        var pct = refrigerantMarkupPercent(item, book);
        var unitSell = applyMarkupCents(unit, pct);
        if (qty === 0) return formatMultiplier(pct) + " \u00b7 " + formatMoney(unitSell) + "/lb \u00b7 enter pounds";
        return formatQty(qty) + " lb \u00b7 " + formatMultiplier(pct) + " \u2192 " + formatMoney(extendCents(unitSell, qty));
      }
      var bookPct = refrigerantDefaultMarkup(book, item.unitCost);
      var bookSell = applyMarkupCents(unit, bookPct);
      if (qty === 0) return "Cost " + formatMoney(unit) + "/lb \u00b7 " + formatMultiplier(bookPct) + " \u00b7 " + formatMoney(bookSell) + "/lb \u00b7 enter pounds";
      return formatQty(qty) + " lb \u00b7 cost " + formatMoney(cost) + " \u00b7 " + formatMultiplier(bookPct) + " \u2192 " + formatMoney(priced && priced.sellCents > 0 ? priced.sellCents : extendCents(bookSell, qty)) + " \u00b7 price book refrigerant markup";
    }
    if (type.kind === "material") {
      if (!String(item.unitCost || "").trim()) return "";
      return jobPricedText(extendCents(parseCostCents(item.unitCost), parseQty(item.qty, 1)), priced, replPctText());
    }
    var pctL = typeMarkup(type);
    if (!String(item.cost || "").trim()) return "Priced with job to " + replPctText() + " margin";
    var lump = markedUpLump(item.cost, 0);
    return "Cost " + formatMoney(lump.costCents) + " \u00b7 priced with job to " + replPctText() + " margin";
  }

  function makeSelect(field, value) {
    var sel = document.createElement("select");
    sel.className = "book-select";
    sel.setAttribute("data-field", field);
    sel.value = value || "";
    return sel;
  }

  function renderExtra(item) {
    var type = extraTypeById(item.type);
    if (!type) return document.createElement("div");
    var card = document.createElement("section");
    card.className = "card extra";
    card.setAttribute("data-uid", item.uid);
    card.setAttribute("data-type", type.id);
    if (type.kind === "refrigerant" && item.markupOverride) card.setAttribute("data-markup-override", "1");
    var head = document.createElement("div");
    head.className = "extra-head";
    var title = document.createElement("h2");
    title.textContent = type.label;
    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "iconx";
    rm.setAttribute("data-remove-extra", "1");
    rm.setAttribute("aria-label", "Remove");
    rm.textContent = "\u00d7";
    head.appendChild(title);
    head.appendChild(rm);
    card.appendChild(head);
    if (type.kind === "vendor-quote") {
      var vendor = fieldInput("vendorName", item.vendorName, null, "FW Webb");
      vendor.spellcheck = true;
      vendor.setAttribute("autocapitalize", "words");
      card.appendChild(labelWrap("Vendor name", vendor));
      card.appendChild(labelWrap("Quote number (optional)", fieldInput("quoteNumber", item.quoteNumber, null, "Optional")));
      card.appendChild(labelWrap("Total cost", fieldInput("cost", item.cost, "decimal", "0.00")));
    } else if (type.kind === "refrigerant") {
      var gasLab = document.createElement("label");
      gasLab.className = "lbl";
      gasLab.appendChild(document.createTextNode("Gas"));
      var gasSel = makeSelect("gas", item.gas);
      var gases = SETTINGS.refrigerants || [];
      var g, opt;
      for (g = 0; g < gases.length; g++) {
        opt = document.createElement("option");
        opt.value = gases[g].id;
        opt.textContent = gases[g].label;
        gasSel.appendChild(opt);
      }
      gasSel.value = item.gas || (gases[0] ? gases[0].id : "");
      gasLab.appendChild(gasSel);
      card.appendChild(gasLab);
      var otherLab = document.createElement("label");
      otherLab.className = "lbl other-gas";
      otherLab.appendChild(document.createTextNode("Gas name"));
      var other = fieldInput("gasOther", item.gasOther, null, "Type the gas");
      otherLab.appendChild(other);
      if (gasSel.value !== "other") otherLab.hidden = true;
      card.appendChild(otherLab);
      var split = document.createElement("div");
      split.className = "split";
      split.appendChild(labelWrap("Pounds", fieldInput("qty", item.qty, "decimal", "0")));
      split.appendChild(labelWrap("Cost $/lb", fieldInput("unitCost", item.unitCost, "decimal", "0.00")));
      card.appendChild(split);
      /* Overridden: what the tech entered. Otherwise paintExtraPreviews
         fills in the multiplier actually used on the priced line. */
      var multRef = "";
      if (item.markupOverride) {
        multRef = String(item.multiplier || "").trim()
          ? String(item.multiplier).replace(/x$/i, "")
          : (item.markupPercent != null && item.markupPercent !== "" && isFinite(Number(item.markupPercent)) ? formatMultiplier(Number(item.markupPercent)).replace(/x$/, "") : "");
      }
      card.appendChild(labelWrap("Cost multiplier", fieldInput("multiplier", multRef, "decimal", "1.54")));
    } else if (type.kind === "material") {
      var desc = fieldInput("description", item.description, null, "Material");
      desc.spellcheck = true;
      card.appendChild(labelWrap("Description", desc));
      var splitM = document.createElement("div");
      splitM.className = "split";
      splitM.appendChild(labelWrap("Qty", fieldInput("qty", item.qty || "1", "decimal", "1")));
      splitM.appendChild(labelWrap("Unit cost", fieldInput("unitCost", item.unitCost, "decimal", "0.00")));
      card.appendChild(splitM);
    } else if (type.kind === "described-lump") {
      var name = fieldInput("description", item.description, null, "Electrician, roofer, ...");
      name.spellcheck = true;
      card.appendChild(labelWrap("Name", name));
      card.appendChild(labelWrap("Cost", fieldInput("cost", item.cost, "decimal", "0.00")));
    } else {
      card.appendChild(labelWrap("Cost", fieldInput("cost", item.cost, "decimal", "0.00")));
    }
    var hint = document.createElement("p");
    hint.className = "hint";
    if (type.kind === "vendor-quote") {
      hint.textContent = "No per-part markup. The whole job is priced to the replacement " + replPctText() + " margin.";
    } else if (type.kind === "refrigerant") {
      hint.textContent = "The box shows the multiplier this line is priced at. Change it for this line.";
    } else if (type.kind === "material") {
      hint.textContent = "Priced with the job to the " + replPctText() + " margin unless you override a line elsewhere.";
    } else {
      hint.textContent = "Priced with the job to the " + replPctText() + " margin.";
    }
    card.appendChild(hint);
    var preview = document.createElement("p");
    preview.className = "preview";
    card.appendChild(preview);
    return card;
  }

  function renderExtras() {
    var box = byId("extraLines");
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    var rows = state.replacement.extras || [];
    var i;
    for (i = 0; i < rows.length; i++) box.appendChild(renderExtra(rows[i]));
  }

  function paintExtraPreviews(book, extraPriced) {
    extraPriced = extraPriced || {};
    var box = byId("extraLines");
    if (!box) return;
    var cards = box.querySelectorAll(".extra");
    var rows = state.replacement.extras || [];
    var i, preview, other, type, multInput, hint, defPct, multStr;
    for (i = 0; i < cards.length && i < rows.length; i++) {
      type = extraTypeById(rows[i].type);
      if (type && type.kind === "refrigerant") {
        cards[i].setAttribute("data-markup-override", rows[i].markupOverride ? "1" : "0");
        if (!rows[i].markupOverride) {
          multInput = cards[i].querySelector('[data-field="multiplier"]');
          multStr = pricedMultiplierBox(extraPriced[rows[i].uid]);
          if (multInput) multInput.value = multStr;
        }
        hint = cards[i].querySelector(".hint");
        if (hint) {
          hint.textContent = "The box shows the multiplier this line is priced at. Change it for this line.";
        }
      }
      preview = cards[i].querySelector(".preview");
      if (preview) preview.textContent = extraPreview(rows[i], book, extraPriced[rows[i].uid]);
      other = cards[i].querySelector(".other-gas");
      if (other) other.hidden = rows[i].gas !== "other";
    }
  }

  /* Gas changed on a refrigerant line: put that gas's price book $/lb in
     the cost box. "Other" or a gas with no price clears a cost that came
     from another gas's default; a cost the tech typed stays. */
  function fillGasDefaultCost(target) {
    if (!target || target.getAttribute("data-field") !== "gas") return;
    var card = target.closest ? target.closest(".extra") : null;
    if (!card) return;
    var costInput = card.querySelector('[data-field="unitCost"]');
    if (!costInput) return;
    var gas = gasById(target.value);
    var cur = String(costInput.value || "").trim();
    var curCents = cur ? parseCostCents(cur) : null;
    var fromDefault = (SETTINGS.refrigerants || []).some(function (g) {
      return g.defaultUnitCost != null && Math.round(g.defaultUnitCost * 100) === curCents;
    });
    if (gas && gas.defaultUnitCost != null) {
      if (!cur || fromDefault) costInput.value = moneyField(gas.defaultUnitCost);
    } else if (fromDefault) {
      costInput.value = "";
    }
  }

  function markMultiplierOverride(target) {
    if (!target || target.getAttribute("data-field") !== "multiplier") return;
    var card = target.closest ? target.closest(".extra") : null;
    if (card) {
      var type = extraTypeById(card.getAttribute("data-type"));
      if (type && type.kind === "refrigerant") card.setAttribute("data-markup-override", "1");
      return;
    }
    var line = target.closest ? target.closest(".line") : null;
    if (line) line.setAttribute("data-markup-override", "1");
  }

  function buildExtraMenu() {
    var menu = byId("extraMenu");
    if (!menu) return;
    while (menu.firstChild) menu.removeChild(menu.firstChild);
    var list = SETTINGS.replacementExtras || [];
    var i, btn;
    for (i = 0; i < list.length; i++) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-add-extra", list[i].id);
      btn.textContent = list[i].label;
      menu.appendChild(btn);
    }
  }

  function syncFromDom() {
    state.jobName = val("jobName");
    state.techName = val("techName");
    state.notes = val("notes");
    state.priceBookId = val("priceBook") || state.priceBookId;
    state.repair.hours = val("repairHours");
    state.repair.otHours = val("repairOt");
    state.repair.parts = readLines("repairParts", ["description", "qty", "unitCost"]);
    state.quoted.hours = val("quotedHours");
    state.quoted.otHours = val("quotedOt");
    state.quoted.parts = readLines("quotedParts", ["description", "qty", "unitCost", "multiplier"], {
      withOverride: true,
      defaultMarkup: marginToMarkupPercent(quotedTargetMarginPercent())
    });
    state.replacement.hours = val("replaceHours");
    state.replacement.otHours = val("replaceOt");
    state.replacement.equipment = readLines("equipLines", ["description", "cost", "multiplier"], {
      withOverride: true,
      defaultMarkup: defaultEquipmentMarkup()
    });
    state.replacement.extras = readExtras();
  }

  function persist() {
    try {
      state.v = 2;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return blankState();
      var saved = JSON.parse(raw);
      if (!saved || (saved.v !== 1 && saved.v !== 2)) return blankState();
      var next = normalize(saved);
      if (saved.v !== 2) next.replacement.extras = [];
      next.v = 2;
      return next;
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
    byId("quotedHours").value = state.quoted.hours;
    byId("quotedOt").value = state.quoted.otHours;
    byId("replaceHours").value = state.replacement.hours;
    byId("replaceOt").value = state.replacement.otHours;
    renderLines("repairParts", state.repair.parts, "part");
    renderLines("quotedParts", state.quoted.parts, "quoted-part");
    renderLines("equipLines", state.replacement.equipment, "equip");
    renderExtras();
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
    if (parseQty(row.qty, 1) === 1) return formatMultiplier(p.markupPercent) + " \u2192 " + formatMoney(p.sellCents);
    return formatMultiplier(p.markupPercent) + " \u2192 " + formatMoney(p.unitSellCents) + " ea \u00b7 " + formatMoney(p.sellCents);
  }

  function linesByUid(quote) {
    var out = {};
    var i, li, line;
    for (i = 0; i < quote.groups.length; i++) {
      for (li = 0; li < quote.groups[i].lines.length; li++) {
        line = quote.groups[i].lines[li];
        if (line.uid) out[line.uid] = line;
      }
    }
    return out;
  }

  function lineMarkupPercent(line) {
    if (!line || !(line.costCents > 0)) return null;
    if (line.markupPercent != null && line.markupPercent !== "" && isFinite(Number(line.markupPercent))) return Number(line.markupPercent);
    return Math.round(((line.sellCents / line.costCents) - 1) * 1000) / 10;
  }

  function jobPricedText(costCents, priced, pctText) {
    if (priced && priced.costCents > 0 && !priced.markupOverride) {
      return "Cost " + formatMoney(costCents) + " \u00b7 " + formatMultiplier(lineMarkupPercent(priced)) + " \u2192 " + formatMoney(priced.sellCents) + " \u00b7 priced with job to " + pctText + " margin";
    }
    return "Cost " + formatMoney(costCents) + " \u00b7 priced with job to " + pctText + " margin";
  }

  function paintList(containerId, rows, book, kind, priced) {
    priced = priced || {};
    var box = byId(containerId);
    if (!box) return;
    var nodes = box.querySelectorAll(".line");
    var i, span, text, pct, lump, cost;
    for (i = 0; i < nodes.length; i++) {
      span = nodes[i].querySelector(".line-sell");
      if (!span || !rows[i]) continue;
      if (kind === "equip") {
        text = "";
        if (String(rows[i].cost || "").trim()) {
          if (rows[i].markupOverride) {
            pct = rows[i].markupPercent;
            if (pct == null || pct === "" || !isFinite(Number(pct))) {
              pct = parseMultiplierToMarkup(rows[i].multiplier, defaultEquipmentMarkup());
            } else pct = Number(pct);
            lump = markedUpLump(rows[i].cost, pct);
            text = formatMultiplier(pct) + " \u2192 " + formatMoney(lump.sellCents);
          } else {
            cost = parseCostCents(rows[i].cost);
            text = jobPricedText(cost, priced[rows[i].uid], replPctText());
          }
        }
      } else if (kind === "quoted-part") {
        text = "";
        if (String(rows[i].unitCost || "").trim()) {
          if (rows[i].markupOverride) {
            pct = Number(rows[i].markupPercent);
            if (!isFinite(pct)) pct = parseMultiplierToMarkup(rows[i].multiplier, marginToMarkupPercent(quotedTargetMarginPercent()));
            lump = {
              unitCostCents: parseCostCents(rows[i].unitCost),
              markupPercent: pct
            };
            lump.unitSellCents = applyMarkupCents(lump.unitCostCents, pct);
            lump.costCents = extendCents(lump.unitCostCents, parseQty(rows[i].qty, 1));
            lump.sellCents = extendCents(lump.unitSellCents, parseQty(rows[i].qty, 1));
            text = formatMultiplier(pct) + " \u2192 " + formatMoney(lump.sellCents);
          } else {
            cost = extendCents(parseCostCents(rows[i].unitCost), parseQty(rows[i].qty, 1));
            text = jobPricedText(cost, priced[rows[i].uid], quotedPctText());
          }
        }
      } else {
        text = previewPart(book, rows[i]);
      }
      span.textContent = text;
      if ((kind === "equip" || kind === "quoted-part") && !rows[i].markupOverride) {
        var multBox = nodes[i].querySelector('[data-field="multiplier"]');
        if (multBox) multBox.value = pricedMultiplierBox(priced[rows[i].uid]);
      }
    }
  }

  /* Multiplier actually used on a priced line, as the line shows it
     (2.25x -> "2.25"). Blank when the line is not priced yet. */
  function pricedMultiplierBox(line) {
    var pct = lineMarkupPercent(line);
    if (pct == null) return "";
    return formatMultiplier(pct).replace(/x$/, "");
  }

  function paintLump(id, raw, pct) {
    var el = byId(id);
    if (!el) return;
    if (!String(raw || "").trim()) {
      el.textContent = "";
      return;
    }
    var lump = markedUpLump(raw, pct);
    el.textContent = formatMultiplier(pct) + " \u2192 " + formatMoney(lump.sellCents);
  }

  function paintYn() {
    var branch = activeWalkBranch(state) || {};
    var keys = ["siteWalked", "crane", "electrical", "access", "curb"];
    var i, wrap, buttons, b;
    for (i = 0; i < keys.length; i++) {
      wrap = document.querySelector('[data-check="' + keys[i] + '"]');
      if (!wrap) continue;
      buttons = wrap.querySelectorAll("button[data-val]");
      for (b = 0; b < buttons.length; b++) {
        buttons[b].setAttribute("aria-pressed", buttons[b].getAttribute("data-val") === branch[keys[i]] ? "true" : "false");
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
    var floorPct = quote.floorMarginPercent != null ? quote.floorMarginPercent : SETTINGS.targetMarginPercent;
    var floor = formatPercent(floorPct);
    var title, p, ul, li, i, hints;
    if (quote.flag !== "red") {
      el.hidden = true;
      el.className = "oknote";
      return;
    }
    el.hidden = false;
    el.className = "flag";
    title = document.createElement("strong");
    title.textContent = "Under the " + floor + " floor";
    p = document.createElement("p");
    p.textContent = "Margin is " + quote.marginText + ". Suggested customer total for " + floor + ": " + formatDollars(quote.suggestedCents) + ".";
    el.appendChild(title);
    el.appendChild(p);
    hints = quote.marginHints || [];
    if (hints.length) {
      ul = document.createElement("ul");
      ul.className = "flag-list";
      for (i = 0; i < hints.length; i++) {
        li = document.createElement("li");
        li.textContent = hints[i];
        ul.appendChild(li);
      }
      el.appendChild(ul);
    }
    if (quote.vendorTargetText) {
      p = document.createElement("p");
      p.textContent = quote.vendorTargetText + ".";
      el.appendChild(p);
    }
  }

  function paintQuotedTotals(quote) {
    var walked = state.quoted.siteWalked === "yes";
    var lock = byId("quotedLock");
    var out = byId("quotedOut");
    if (lock) lock.hidden = walked;
    if (out) out.hidden = !walked;
    if (!walked) return;
    renderGroups(byId("quotedDetail"), quote.groups);
    byId("quotedCustomerTotal").textContent = formatDollars(quote.customerTotalCents);
    var showMargin = quote.flag === "red";
    byId("quotedMarginRow").hidden = !showMargin;
    byId("quotedMargin").textContent = showMargin ? quote.marginText : "";
    byId("quotedMargin").className = marginClass(quote.flag);
    var explain = byId("quotedMarginExplain");
    if (explain) explain.hidden = !showMargin;
    paintFlag(byId("quotedFlag"), quote);
  }

  function paintReplaceTotals(quote) {
    var walked = state.replacement.siteWalked === "yes";
    byId("replaceLock").hidden = walked;
    byId("replaceOut").hidden = !walked;
    if (!walked) return;
    renderGroups(byId("replaceDetail"), quote.groups);
    byId("replaceCustomerTotal").textContent = formatDollars(quote.customerTotalCents);
    var replaceShowMargin = quote.flag === "red";
    byId("replaceMarginRow").hidden = !replaceShowMargin;
    var marginEl = byId("replaceMargin");
    marginEl.textContent = replaceShowMargin ? quote.marginText : "";
    marginEl.className = marginClass(quote.flag);
    var explain = byId("marginExplain");
    if (explain) explain.hidden = !replaceShowMargin;
    var tierEl = byId("vendorTierNote");
    if (tierEl) {
      if (quote.vendorTargetText) {
        tierEl.hidden = false;
        tierEl.textContent = quote.vendorTargetText + ".";
      } else {
        tierEl.hidden = true;
        tierEl.textContent = "";
      }
    }
    paintFlag(byId("replaceFlag"), quote);
  }


  /* Bottom of the estimate, screen only: total sell, total cost and the
     job margin (truck not counted), using the priced lines, so
     refrigerant counts at its price book sell. Not added to the PDF or
     the share text. */
  function paintJobMargin(quote) {
    var card = byId("jobMarginCard");
    if (!card) return;
    var locked = isQuotedWork(state.mode) && (activeWalkBranch(state) || {}).siteWalked !== "yes";
    byId("jobMarginLocked").hidden = !locked;
    byId("jobMarginBody").hidden = locked;
    if (locked) return;
    var sell = quote.marginSellCents, cost = quote.marginCostCents;
    byId("jobMarginSell").textContent = formatMoney(sell);
    byId("jobMarginCost").textContent = formatMoney(cost);
    byId("jobMarginPct").textContent = quote.marginText;
    byId("jobMarginPct").className = marginClass(quote.flag);
    var truck = quote.truckSellCents || 0;
    byId("jobMarginTruck").textContent = "Margin = (sell - cost) / sell." +
      (truck > 0 ? " Truck charge " + formatMoney(truck) + " is not counted." : "") +
      " Customer total " + formatDollars(quote.customerTotalCents) + (truck > 0 ? " includes the truck." : ".");
  }

  function paint() {
    var book = bookById(state.priceBookId);
    var repairQuote = computeRepair(state);
    var quotedQuote = computeQuoted(state);
    var replaceQuote = computeReplacement(state);
    var active = state.mode === "replacement" ? replaceQuote : state.mode === "quoted" ? quotedQuote : repairQuote;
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
    byId("repairLaborReadout").textContent = laborDetailText(repairQuote.labor, book);
    byId("quotedLaborReadout").textContent = laborDetailText(quotedQuote.labor, book);
    byId("replaceLaborReadout").textContent = laborDetailText(replaceQuote.labor, book);
    paintList("repairParts", state.repair.parts, book, "part");
    paintList("quotedParts", state.quoted.parts, book, "quoted-part", linesByUid(quotedQuote));
    paintList("equipLines", state.replacement.equipment, book, "equip", linesByUid(replaceQuote));
    paintExtraPreviews(book, linesByUid(replaceQuote));
    paintYn();
    paintTruckControls(book);
    var repairTruck = dollarsToCents(truckSellDollars(book, "repair", state));
    var quotedTruck = dollarsToCents(truckSellDollars(book, "quoted", state));
    var replaceTruck = dollarsToCents(truckSellDollars(book, "replacement", state));
    byId("truckRepairHint").hidden = repairTruck <= 0;
    byId("repairTruckRow").hidden = repairTruck <= 0;
    byId("truckRepairAmt").textContent = repairTruck > 0 ? formatMoney(repairTruck) : "";
    byId("repairTruckTotal").textContent = repairTruck > 0 ? formatMoney(repairTruck) : "";
    var replaceHintAmt = byId("truckReplaceAmt");
    var replaceHint = byId("truckReplaceHint");
    var quotedHintAmt = byId("truckQuotedAmt");
    var quotedHint = byId("truckQuotedHint");
    if (replaceHintAmt) replaceHintAmt.textContent = replaceTruck > 0 ? formatMoney(replaceTruck) : "";
    if (replaceHint) replaceHint.hidden = replaceTruck <= 0;
    if (quotedHintAmt) quotedHintAmt.textContent = quotedTruck > 0 ? formatMoney(quotedTruck) : "";
    if (quotedHint) quotedHint.hidden = quotedTruck <= 0;
    byId("repairPartsTotal").textContent = formatMoney(groupByLabel(repairQuote, "Parts").sellCents);
    byId("repairLaborTotal").textContent = formatMoney(groupByLabel(repairQuote, "Labor").sellCents);
    byId("repairCustomerTotal").textContent = formatDollars(repairQuote.customerTotalCents);
    var repairShowMargin = repairQuote.flag === "red";
    byId("repairMarginRow").hidden = !repairShowMargin;
    byId("repairMargin").textContent = repairShowMargin ? repairQuote.marginText : "";
    byId("repairMargin").className = marginClass(repairQuote.flag);
    paintFlag(byId("repairFlag"), repairQuote);
    var walkBranch = activeWalkBranch(state) || {};
    var walked = walkBranch.siteWalked === "yes";
    byId("walkBanner").hidden = !isQuotedWork(state.mode) || walked;
    paintQuotedTotals(quotedQuote);
    paintReplaceTotals(replaceQuote);
    paintJobMargin(active);
    var printQuote = byId("printQuote");
    if (printQuote) printQuote.textContent = canExport(state) ? bodyText(state, active) : "";
    var ok = canExport(state);
    byId("pdfBtn").disabled = !ok;
    byId("shareBtn").disabled = !ok;
    byId("printHead").textContent = [
      "Accutemp quote estimate",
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
    var kind = "part";
    var rows;
    if (containerId === "repairParts") {
      state.repair.parts.push(blankPart());
      rows = state.repair.parts;
      kind = "part";
    } else if (containerId === "quotedParts") {
      state.quoted.parts.push(blankQuotedPart());
      rows = state.quoted.parts;
      kind = "quoted-part";
    } else if (containerId === "equipLines") {
      state.replacement.equipment.push(blankEquip());
      rows = state.replacement.equipment;
      kind = "equip";
    } else {
      return;
    }
    persist();
    renderLines(containerId, rows, kind);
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
    var branch;
    var key;
    var kind;
    if (id === "repairParts") {
      branch = state.repair;
      key = "parts";
      kind = "part";
    } else if (id === "quotedParts") {
      branch = state.quoted;
      key = "parts";
      kind = "quoted-part";
    } else if (id === "equipLines") {
      branch = state.replacement;
      key = "equipment";
      kind = "equip";
    } else {
      return;
    }
    branch[key] = branch[key].filter(function (r) { return r.uid !== uid; });
    persist();
    renderLines(id, branch[key], kind);
    paint();
  }

  function setMode(mode) {
    syncFromDom();
    if (mode === "replacement") state.mode = "replacement";
    else if (mode === "quoted") state.mode = "quoted";
    else state.mode = "repair";
    persist();
    paint();
  }

  function setCheck(btn) {
    var wrap = btn;
    while (wrap && !(wrap.getAttribute && wrap.getAttribute("data-check"))) wrap = wrap.parentElement;
    if (!wrap) return;
    var branch = activeWalkBranch(state);
    if (!branch) return;
    branch[wrap.getAttribute("data-check")] = btn.getAttribute("data-val");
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
    add("title", "Accutemp quote estimate");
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
      var R = quote.mode === "quoted" ? (stateObj.quoted || {}) : (stateObj.replacement || {});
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
        itemLines = sellOnlyLines(g.lines[li]);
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
      doc.text("Accutemp quote estimate", left, y);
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

  function downloadFiles(files) {
    var i;
    for (i = 0; i < files.length; i++) downloadBlob(files[i], files[i].name);
  }

  function estimateShareTitle(stateObj) {
    var job = oneLine(stateObj.jobName) || "Untitled";
    return "Estimate - " + job;
  }

  function canShareFiles(files) {
    if (!navigator.canShare || !files || !files.length) return false;
    try {
      return !!navigator.canShare({ files: files });
    } catch (err) {
      return false;
    }
  }

  function buildShareFiles(stateObj, quote) {
    var blob = buildEstimatePdf(stateObj, quote);
    if (!blob) return null;
    var name = pdfFileName(stateObj);
    var files = [];
    var estimateFile;
    try {
      estimateFile = new File([blob], name, { type: "application/pdf" });
      files.push(estimateFile);
    } catch (e) {
      return { blob: blob, name: name, files: null };
    }
    var i;
    for (i = 0; i < vendorAttachments.length; i++) files.push(vendorAttachments[i].file);
    return { blob: blob, name: name, files: files };
  }

  var toastTimer = null;
  function showToast(message) {
    var el = byId("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
      el.textContent = "";
      toastTimer = null;
    }, 4500);
  }

  function sharePdf() {
    syncFromDom();
    persist();
    if (!canExport(state)) return;
    var quote = quoteFromState(state);
    var mail = emailFromState(state);
    var pack = buildShareFiles(state, quote);
    if (!pack) {
      window.alert("Share PDF could not build the file. Reload and try again.");
      return;
    }
    if (!pack.files) {
      downloadBlob(pack.blob, pack.name);
      downloadFiles(vendorAttachments.map(function (a) { return a.file; }));
      return;
    }
    var payload = {
      files: pack.files,
      title: estimateShareTitle(state),
      text: mail.body
    };
    if (!canShareFiles(pack.files)) {
      downloadFiles(pack.files);
      return;
    }
    navigator.share(payload).catch(function (err) {
      if (err && err.name === "AbortError") return;
      downloadFiles(pack.files);
    });
  }

  function paintAttachList() {
    var box = byId("vendorAttachList");
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    var i, row, name, rm;
    for (i = 0; i < vendorAttachments.length; i++) {
      row = document.createElement("div");
      row.className = "attach-row";
      row.setAttribute("data-attach-id", vendorAttachments[i].id);
      name = document.createElement("span");
      name.className = "attach-name";
      name.textContent = vendorAttachments[i].name;
      rm = document.createElement("button");
      rm.type = "button";
      rm.className = "textbtn";
      rm.setAttribute("data-remove-attach", vendorAttachments[i].id);
      rm.textContent = "Remove";
      row.appendChild(name);
      row.appendChild(rm);
      box.appendChild(row);
    }
  }

  function addVendorAttachments(fileList) {
    var i, file, id;
    for (i = 0; i < fileList.length; i++) {
      file = fileList[i];
      if (!file) continue;
      attachSeq += 1;
      id = "A" + attachSeq;
      vendorAttachments.push({ id: id, name: file.name || ("attachment-" + id), file: file });
    }
    paintAttachList();
  }

  function removeVendorAttachment(id) {
    vendorAttachments = vendorAttachments.filter(function (a) { return a.id !== id; });
    paintAttachList();
  }

  function clearVendorAttachments() {
    vendorAttachments = [];
    paintAttachList();
    var input = byId("vendorAttachInput");
    if (input) input.value = "";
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
    clearVendorAttachments();
    persist();
    fillInputs();
    paint();
    var job = byId("jobName");
    if (job) job.focus();
  }

  function toggleExtraMenu() {
    var menu = byId("extraMenu");
    var opener = byId("extraMenuBtn");
    if (!menu || !opener) return;
    var open = menu.hidden;
    menu.hidden = !open;
    opener.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function addExtra(typeId) {
    if (!extraTypeById(typeId)) return;
    syncFromDom();
    state.replacement.extras.push(blankExtra(typeId));
    persist();
    renderExtras();
    paint();
    var menu = byId("extraMenu");
    if (menu) menu.hidden = true;
    var opener = byId("extraMenuBtn");
    if (opener) opener.setAttribute("aria-expanded", "false");
    var cards = byId("extraLines").querySelectorAll(".extra");
    var last = cards[cards.length - 1];
    var focus = last && last.querySelector("select, input");
    if (focus) focus.focus();
  }

  function removeExtra(btn) {
    var card = btn;
    while (card && card !== document.body) {
      if (card.getAttribute && card.getAttribute("data-uid") && card.getAttribute("data-type")) break;
      card = card.parentElement;
    }
    if (!card || card === document.body) return;
    syncFromDom();
    var uid = card.getAttribute("data-uid");
    state.replacement.extras = (state.replacement.extras || []).filter(function (r) { return r.uid !== uid; });
    persist();
    renderExtras();
    paint();
  }

  function onClick(e) {
    var btn = e.target;
    while (btn && btn.tagName !== "BUTTON") btn = btn.parentElement;
    if (!btn) return;
    if (btn.id === "addPart") { addRow("repairParts"); return; }
    if (btn.id === "addQuotedPart") { addRow("quotedParts"); return; }
    if (btn.id === "addEquip") { addRow("equipLines"); return; }
    if (btn.id === "extraMenuBtn") { toggleExtraMenu(); return; }
    if (btn.getAttribute("data-add-extra")) { addExtra(btn.getAttribute("data-add-extra")); return; }
    if (btn.getAttribute("data-remove-extra") != null) { removeExtra(btn); return; }
    if (btn.id === "vendorAttachBtn") {
      var input = byId("vendorAttachInput");
      if (input) input.click();
      return;
    }
    if (btn.getAttribute("data-remove-attach")) {
      removeVendorAttachment(btn.getAttribute("data-remove-attach"));
      return;
    }
    if (btn.id === "clearBtn") { clearAll(); return; }
    if (btn.id === "pdfBtn") { savePdf(); return; }
    if (btn.id === "shareBtn") { sharePdf(); return; }
    if (btn.getAttribute("data-truck")) {
      if (!state.truckBySection) state.truckBySection = truckDefaults();
      state.truckBySection[state.mode] = btn.getAttribute("data-truck") === "yes";
      persist();
      paint();
      return;
    }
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
      if (key === "freight") pct = SETTINGS.freight.markupPercent;
      else if (key === "equipmentPercent") pct = marginToMarkupPercent(SETTINGS.targetMarginPercent);
      else pct = marks[key];
      nodes[i].textContent = formatMultiplier(pct);
    }
    var pctNodes = document.querySelectorAll("[data-pct]");
    for (i = 0; i < pctNodes.length; i++) {
      key = pctNodes[i].getAttribute("data-pct");
      if (key === "quotedTarget") pct = quotedTargetMarginPercent();
      else if (key === "quotedFloor") pct = floorMarginForMode("quoted");
      else if (key === "replaceTarget") pct = replacementTargetMarginPercent();
      else if (key === "replaceFloor") pct = floorMarginForMode("replacement");
      else continue;
      pctNodes[i].textContent = formatPercent(pct);
    }
    var bufferPct = byId("bufferPct");
    if (bufferPct) bufferPct.textContent = formatPercent(SETTINGS.laborBufferPercent);
  }

  function truckRow(book) {
    var table = SETTINGS.truckCharge || {};
    return table[book && book.id] || table.bow || { tm: 100, quoted: 100, optional: true };
  }

  function truckIsOptional(book) {
    var row = truckRow(book);
    return !!(row && row.optional);
  }

  function truckAmountDollars(book, mode) {
    var row = truckRow(book);
    return isQuotedWork(mode) ? Number(row.quoted) || 0 : Number(row.tm) || 0;
  }

  function truckDefaults() {
    var d = SETTINGS.truckDefaults || {};
    return {
      repair: d.repair === true,
      quoted: d.quoted !== false,
      replacement: d.replacement !== false
    };
  }

  function sectionKey(mode) {
    if (mode === "replacement" || mode === "quoted") return mode;
    return "repair";
  }

  /* Truck Yes/No for one section. A state object without
     truckBySection (built by hand) gets the section default. */
  function truckOnFor(stateObj, mode) {
    var key = sectionKey(mode);
    var by = stateObj && stateObj.truckBySection;
    if (by && typeof by[key] === "boolean") return by[key];
    return truckDefaults()[key];
  }

  function truckSellDollars(book, mode, stateObj) {
    var amount = truckAmountDollars(book, mode);
    if (amount <= 0) return 0;
    if (truckIsOptional(book)) {
      if (!truckOnFor(stateObj, mode)) return 0;
    }
    return amount;
  }

  function paintTruckControls(book) {
    var card = byId("truckToggleCard");
    var optional = truckIsOptional(book);
    var amount = truckAmountDollars(book, state.mode);
    if (card) card.hidden = !optional || amount <= 0;
    var amt = byId("truckToggleAmt");
    if (amt) amt.textContent = formatMoney(dollarsToCents(amount));
    var on = truckOnFor(state, state.mode);
    var buttons = document.querySelectorAll("#truckToggle button[data-truck]");
    var i;
    for (i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", (buttons[i].getAttribute("data-truck") === "yes") === on ? "true" : "false");
    }
  }

  function appendTruck(groups, book, mode, stateObj) {
    var truckSell = dollarsToCents(truckSellDollars(book, mode, stateObj));
    if (truckSell <= 0) return;
    var truck = newGroup("Truck");
    var truckCost = dollarsToCents(truckCostDollars());
    pushLine(truck, {
      label: "Truck charge",
      role: "truck",
      costCents: truckCost,
      sellCents: truckSell,
      detail: "Sell " + formatMoney(truckSell),
      emailLines: ["Sell " + formatMoney(truckSell)]
    });
    groups.push(truck);
  }

  function truckCostDollars() {
    return SETTINGS.truckCost != null ? SETTINGS.truckCost : 0;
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
    buildExtraMenu();
    fillStaticLabels();
    fillInputs();
    paintAttachList();
    paint();
    var form = byId("estimator");
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    form.addEventListener("input", function (e) {
      markMultiplierOverride(e && e.target);
      syncFromDom();
      persist();
      paint();
    });
    form.addEventListener("change", function (e) {
      markMultiplierOverride(e && e.target);
      fillGasDefaultCost(e && e.target);
      syncFromDom();
      persist();
      paint();
    });
    var attachInput = byId("vendorAttachInput");
    if (attachInput) {
      attachInput.addEventListener("change", function () {
        if (attachInput.files && attachInput.files.length) {
          addVendorAttachments(attachInput.files);
          attachInput.value = "";
        }
      });
    }
    document.addEventListener("click", onClick);
  }

  root.BowEstimator = {
    settings: SETTINGS,
    formatMoney: formatMoney,
    formatDollars: formatDollars,
    formatPercent: formatPercent,
    formatMultiplier: formatMultiplier,
    parseMultiplierToMarkup: parseMultiplierToMarkup,
    formatHours: formatHours,
    refrigerantDefaultMarkup: refrigerantDefaultMarkup,
    blankState: blankState,
    normalizeState: normalize,
    truckOnFor: truckOnFor,
    truckDefaults: truckDefaults,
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
    pickVendorMarginTier: pickVendorMarginTier,
    estimateShareTitle: estimateShareTitle,
    pdfBlocks: pdfBlocks,
    pdfFileName: pdfFileName,
    buildEstimatePdf: buildEstimatePdf,
    currentEmail: currentEmail
  };

  if (typeof document !== "undefined" && document.getElementById("estimator")) init();
})(typeof window !== "undefined" ? window : globalThis);
