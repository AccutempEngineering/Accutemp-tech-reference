/* Accutemp Rec Writer: builds a plain-language recommendation from what the tech enters.
   Deterministic templates only. Nothing is added that the tech did not enter:
   no prices, no life expectancy, no guesses about the unit. */
(function (root) {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  /* Which serial decoder format to use for a typed brand name. */
  var BRAND_MAP = [
    { id: "carrier", re: /\b(carrier|bryant)\b/i },
    { id: "icp", re: /\b(icp|heil|tempstar|comfortmaker|keeprite|day\s*&?\s*night|arcoaire)\b/i },
    { id: "trane", re: /\btrane\b/i },
    { id: "lennox", re: /\blennox\b/i },
    { id: "rheem", re: /\b(rheem|ruud)\b/i },
    { id: "goodman", re: /\b(goodman|daikin|amana)\b/i },
    { id: "americanstandard", re: /\b(american\s+standard|ameristar)\b/i },
    { id: "aaon", re: /\baaon\b/i }
  ];

  var ACTIONS = {
    repair: "Recommend repairing the unit.",
    "replace-part": "Recommend replacing the failed part.",
    "replace-unit": "Recommend replacing the unit.",
    monitor: "Recommend monitoring the unit."
  };

  var URGENCY = { urgent: "Urgent", soon: "Soon", "next-pm": "Next PM", monitor: "Monitor" };

  function trim(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }

  function decoderBrand(brand, serialApi) {
    var b = trim(brand), id = null;
    if (!b) return null;
    BRAND_MAP.forEach(function (m) { if (!id && m.re.test(b)) id = m.id; });
    if (!id || !serialApi) return null;
    var known = serialApi.BRANDS.some(function (x) { return x.id === id; });
    return known ? id : null;
  }

  /* Whole years old, from build year and month (month may be null). */
  function ageYears(year, month, now) {
    now = now || new Date();
    if (!year) return null;
    var y = now.getFullYear() - year;
    if (month != null && now.getMonth() < month) y -= 1;
    return y < 0 ? null : y;
  }

  /* Light cleanup only: capitalize the first letter, end with a period. */
  function sentence(s) {
    s = trim(s);
    if (!s) return "";
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (!/[.!?:]$/.test(s)) s += ".";
    return s;
  }

  function agePhrase(years) {
    if (years == null) return "";
    if (years === 0) return "less than 1 year old";
    return "about " + years + (years === 1 ? " year" : " years") + " old";
  }

  /* input: tag, brand, model, refrigerant, builtYear, builtMonth (0-11 or null),
     found, action (repair | replace-part | replace-unit | monitor | ""), rec, urgency, now */
  function build(input) {
    input = input || {};
    var now = input.now || new Date();
    var tag = trim(input.tag), brand = trim(input.brand), model = trim(input.model);
    var ref = trim(input.refrigerant);
    var year = input.builtYear ? parseInt(input.builtYear, 10) : null;
    var month = (input.builtMonth === 0 || input.builtMonth) ? parseInt(input.builtMonth, 10) : null;
    if (month != null && (isNaN(month) || month < 0 || month > 11)) month = null;

    var head = [tag, [brand, model].filter(Boolean).join(" ")].filter(Boolean).join(" ");
    var paren = [];
    if (tag) {
      if (brand || model) paren.push([brand, model].filter(Boolean).join(" "));
    }
    if (year) {
      paren.push("built " + year);
      var age = agePhrase(ageYears(year, month, now));
      if (age) paren.push(age);
    }
    if (ref && ref.toLowerCase() !== "other") paren.push(ref);

    var first = "";
    if (tag) first = tag + (paren.length ? " (" + paren.join(", ") + ")" : "");
    else if (head || paren.length) {
      var bits = [];
      if (brand || model) bits.push([brand, model].filter(Boolean).join(" "));
      paren.forEach(function (p) { if (bits.indexOf(p) === -1) bits.push(p); });
      first = bits.join(", ");
      first = first.charAt(0).toUpperCase() + first.slice(1);
    }
    if (first) first += ".";

    var parts = [];
    if (first) parts.push(first);
    var found = sentence(input.found);
    if (found) parts.push(found);

    var rec = sentence(input.rec);
    var action = ACTIONS[input.action] || "";
    var lead = { repair: "Recommend repairing", "replace-part": "Recommend replacing", "replace-unit": "Recommend replacing", monitor: "Recommend monitoring" }[input.action] || "Recommend";
    if (rec) {
      if (!/^recommend/i.test(rec)) {
        var rest = rec.charAt(0).toLowerCase() + rec.slice(1);
        // "Recommend replacing" + "replacing the unit..." would repeat the verb, so drop the lead verb then.
        var verb = lead.split(" ")[1];
        if (verb && rest.toLowerCase().indexOf(verb + " ") === 0) rec = "Recommend " + rest;
        else rec = lead + " " + rest;
      }
      parts.push(rec);
    } else if (action) {
      parts.push(action);
    }

    var urg = URGENCY[input.urgency];
    if (urg) parts.push(urg + ".");

    return parts.join(" ");
  }

  var api = { build: build, decoderBrand: decoderBrand, ageYears: ageYears, sentence: sentence, MONTHS: MONTHS, ACTIONS: ACTIONS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AccutempRecWriter = api;
})(typeof window !== "undefined" ? window : this);
