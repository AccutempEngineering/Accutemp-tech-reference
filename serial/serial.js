/* Accutemp serial number age decoder.
   Only serial formats documented by the manufacturer, or by the Energy Trust of
   Oregon age guide, are decoded. Where the serial does not show the century, or
   the format could fit more than one era, every possible reading is listed and
   the tech is told to confirm it. Nothing is guessed. */
(function (root) {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  function clean(s) {
    return String(s == null ? "" : s).toUpperCase().replace(/[\s\-\.]/g, "");
  }

  /* Two-digit year -> possible full years, not in the future, not before minYear. */
  function yearChoices(yy, nowYear, minYear) {
    var out = [];
    [2000 + yy, 1900 + yy].forEach(function (y) {
      if (y <= nowYear && y >= minYear) out.push(y);
    });
    return out;
  }

  /* Approximate month for a week number (week 1 starts about Jan 1). */
  function weekToMonth(year, week) {
    var d = new Date(Date.UTC(year, 0, 1 + (week - 1) * 7));
    if (d.getUTCFullYear() !== year) d = new Date(Date.UTC(year, 11, 31));
    return d.getUTCMonth();
  }

  function ageText(year, month, now) {
    var months = (now.getFullYear() - year) * 12 + (now.getMonth() - month);
    if (months < 0) return "";
    var y = Math.floor(months / 12), m = months % 12;
    return (y ? y + (y === 1 ? " year" : " years") : "") + (y && m ? ", " : "") +
      (m || !y ? m + (m === 1 ? " month" : " months") : "");
  }

  var LENNOX_MONTH = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5, G: 6, H: 7, J: 8, K: 9, L: 10, M: 11 };

  var BRANDS = [
    {
      id: "carrier",
      label: "Carrier / Bryant",
      format: "10 characters: 4 digits, a plant letter, 5 digits. Digits 1-2 are the week, digits 3-4 the year.",
      sources: [
        { name: "Carrier 48TC service manual, Appendix I Serial Number Format (positions 1-2 week of manufacture, 3-4 year of manufacture)", url: "https://www.manualsdir.com/manuals/59708/carrier-48tcd08.html?page=87" },
        { name: "Energy Trust of Oregon, Age Information: Air Conditioners (Bryant after 1979 and recent Carrier: digits 1-2 week, 3-4 year; examples 3188 and 3298)", url: "https://insider.energytrust.org/wp-content/uploads/CPF_Age_Information.pdf" }
      ],
      notes: [
        "Older Carrier units used other codes that changed by plant (for example a month letter and a one-digit year in the 1970s), and Bryant used a week plus a year letter from 1964 to 1979. Those are not decoded here.",
        "The week is on the manufacturer's fiscal calendar, so the month is approximate."
      ],
      decode: function (s, now) {
        var m = /^(\d{2})(\d{2})[A-Z]\d{5}$/.exec(s);
        if (!m) return null;
        return weekYear(parseInt(m[1], 10), parseInt(m[2], 10), now, 1960);
      }
    },
    {
      id: "icp",
      label: "ICP (Heil, Tempstar, Comfortmaker, Keeprite, Day & Night, Arcoaire)",
      format: "Letter, then 4 digits, then 5 digits. The 2 digits after the letter are the year, the next 2 are the week.",
      sources: [
        { name: "ICP, Tempstar and Heil Parts (Technical Hot and Cold) Serial Number Nomenclature, with dated photo examples of ICP and Comfortmaker units", url: "https://icptempstarparts.com/serial-number-nomenclature/" }
      ],
      notes: [
        "This format comes from an ICP parts supplier page, not an ICP document.",
        "The month is approximate because the serial gives a week."
      ],
      decode: function (s, now) {
        var m = /^[A-Z](\d{2})(\d{2})\d{5}$/.exec(s);
        if (!m) return null;
        return weekYear(parseInt(m[2], 10), parseInt(m[1], 10), now, 1960);
      }
    },
    {
      id: "trane",
      label: "Trane (light commercial)",
      format: "10 characters starting with 4 digits: digits 1-2 are the year, digits 3-4 the week. Used 2010 and later.",
      sources: [
        { name: "Trane Commercial HVAC Help Center, How to read a Light Commercial Unit Serial Number Date Code (updated Mar 23, 2026)", url: "https://support.trane.com/hc/en-us/articles/44514808922893-How-to-read-a-Light-Commercial-Unit-Serial-Number-Date-Code" }
      ],
      notes: [
        "Trane lists year codes for older units: a one-digit year for 2002 to 2009 and a year letter for 1980 to 2001. The article does not say where those sit in the older serials, so only the 10-character format is decoded here.",
        "Trane's year table prints 2019 as \"10\" and 2025 as \"23\". Those look like typing errors, so a 10-character serial starting 19 is read as 2019 and 25 as 2025.",
        "American Standard is not decoded: Trane's article is for Trane light commercial products and does not mention American Standard.",
        "The month is approximate because the serial gives a week."
      ],
      decode: function (s, now) {
        var m = /^(\d{2})(\d{2})[0-9A-Z]{5}[A-Z]$/.exec(s) || /^(\d{2})(\d{2})[0-9A-Z]{6}$/.exec(s);
        if (!m) return null;
        var yy = parseInt(m[1], 10), week = parseInt(m[2], 10);
        if (yy < 10 || 2000 + yy > now.getFullYear()) {
          return { error: "A 10-character Trane serial from 2010 on starts with a year from 10 up to this year. Older Trane serials use other year codes that are not decoded here." };
        }
        if (week < 1 || week > 53) return { error: "Digits 3-4 should be a week from 01 to 53." };
        return { readings: [{ year: 2000 + yy, month: weekToMonth(2000 + yy, week), week: week }] };
      }
    },
    {
      id: "lennox",
      label: "Lennox",
      format: "2-digit plant code, 2-digit year, month letter, then 5 or 6 digits (an extra letter after the month letter is ignored). Month letters: A-H January to August, J-M September to December (no I).",
      sources: [
        { name: "Energy Trust of Oregon, Age Information: Air Conditioners (Lennox from 1974: digits 3-4 year, then a month letter, I not used)", url: "https://insider.energytrust.org/wp-content/uploads/CPF_Age_Information.pdf" }
      ],
      notes: [
        "Before 1974, Lennox used digits 1-2 for the year and digit 3 for the month. That format is not decoded here."
      ],
      decode: function (s, now) {
        var m = /^\d{2}(\d{2})([A-Z])[A-Z]?\d{5,6}$/.exec(s);
        if (!m) return null;
        var yy = parseInt(m[1], 10);
        if (!(m[2] in LENNOX_MONTH)) return { error: "The 5th character should be a month letter A-H or J-M." };
        var years = yearChoices(yy, now.getFullYear(), 1974);
        if (!years.length) return { error: "The year digits do not fit a Lennox serial from 1974 on." };
        return { readings: years.map(function (y) { return { year: y, month: LENNOX_MONTH[m[2]] }; }) };
      }
    },
    {
      id: "rheem",
      label: "Rheem / Ruud (commercial package units)",
      format: "After November 2013: plant letter, 2-digit week, 2-digit year, production number. Before November 2013: a longer serial whose last part is plant letter (F = Fort Smith, AR), 2-digit week, 2-digit year, 4-digit production number.",
      sources: [
        { name: "Rheem RKNL-B parts list 92-42800-RKNL-B (serial number explanation, units produced before and after Nov. 2013), example F 08 13 9999", url: "https://www.partstown.com/modelManual/RHM-RKNL-B_pm.pdf?v=1660859819825" }
      ],
      notes: [
        "The parts list is for RKNL commercial package units. Check the date against the rating plate on other Rheem or Ruud products.",
        "The month is approximate because the serial gives a week."
      ],
      decode: function (s, now) {
        var m = /^[A-Z](\d{2})(\d{2})\d{4}$/.exec(s);
        var era = "after";
        if (!m && s.length > 9) {
          var t = /^[A-Z](\d{2})(\d{2})\d{4}$/.exec(s.slice(-9));
          m = t;
          era = "before";
        }
        if (!m) return null;
        var r = weekYear(parseInt(m[1], 10), parseInt(m[2], 10), now, 1960);
        if (r && r.readings) {
          r.note = era === "before"
            ? "Read as the older layout (before November 2013): the last 9 characters are plant, week, year and production number."
            : "Read as the layout used after November 2013.";
        }
        return r;
      }
    },
    {
      id: "goodman",
      label: "Goodman / Daikin / Amana (US built)",
      format: "First 4 digits: 2-digit year, then 2-digit month.",
      sources: [
        { name: "Amana (Daikin) limited warranty: \"The first four digits of the serial number (YYMM) on the unit indicate the manufacture date. For example, a serial number beginning with 2511 indicates the unit was manufactured in November 2025.\"", url: "https://media.distributordatasolutions.com/964/xlsx_goodman/37446835409c2df636dc56160e5c4a2a427df137.pdf" }
      ],
      notes: [
        "The warranty is for Amana models; Goodman and Daikin US-built units are commonly read the same way, but confirm on the rating plate."
      ],
      decode: function (s, now) {
        var m = /^(\d{2})(\d{2})\d{6,}$/.exec(s);
        if (!m) return null;
        var yy = parseInt(m[1], 10), mo = parseInt(m[2], 10);
        if (mo < 1 || mo > 12) return { error: "Digits 3-4 should be a month from 01 to 12." };
        var years = yearChoices(yy, now.getFullYear(), 1960);
        if (!years.length) return { error: "The year digits are later than this year." };
        return { readings: years.map(function (y) { return { year: y, month: mo - 1 }; }) };
      }
    }
  ];

  function weekYear(week, yy, now, minYear) {
    if (week < 1 || week > 53) return { error: "The week digits should be from 01 to 53." };
    var years = yearChoices(yy, now.getFullYear(), minYear);
    if (!years.length) return { error: "The year digits are later than this year." };
    return { readings: years.map(function (y) { return { year: y, month: weekToMonth(y, week), week: week }; }) };
  }

  function decode(brandId, serial, now) {
    now = now || new Date();
    var brand = null;
    BRANDS.forEach(function (b) { if (b.id === brandId) brand = b; });
    if (!brand) return { ok: false, message: "Pick a brand." };
    var s = clean(serial);
    if (!s) return { ok: false, message: "Type the serial number from the rating plate." };
    var r = brand.decode(s, now);
    if (!r) return { ok: false, message: "This serial does not match the format listed for " + brand.label + ". Check the brand and every character, or look for a manufacture date printed on the plate.", brand: brand };
    if (r.error) return { ok: false, message: r.error, brand: brand };
    var readings = r.readings.map(function (x) {
      return {
        year: x.year, month: x.month, week: x.week,
        text: MONTHS[x.month] + " " + x.year + (x.week ? " (week " + x.week + ")" : ""),
        age: ageText(x.year, x.month, now)
      };
    });
    return { ok: true, brand: brand, serial: s, readings: readings, ambiguous: readings.length > 1, note: r.note || "" };
  }

  var api = { BRANDS: BRANDS, decode: decode, clean: clean, MONTHS: MONTHS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AccutempSerial = api;
})(typeof window !== "undefined" ? window : this);
