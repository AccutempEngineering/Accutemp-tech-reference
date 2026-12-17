/* Accutemp serial number age decoder.
   Only serial formats documented by the manufacturer, by the Energy Trust of
   Oregon age guide, or by Accutemp
   field-verified rating plates, are decoded. Where the serial does not show the century, or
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
      label: "Trane",
      format: "2010 and later: 10 characters starting with 4 digits, digits 1-2 are the year, digits 3-4 the week. 2002 to 2009: 9 characters starting with a digit, digit 1 is the last digit of the year, digits 2-3 the week.",
      sources: [
        { name: "Trane Commercial HVAC Help Center, How to read a Light Commercial Unit Serial Number Date Code (updated Mar 23, 2026)", url: "https://support.trane.com/hc/en-us/articles/44514808922893-How-to-read-a-Light-Commercial-Unit-Serial-Number-Date-Code" }
      ],
      notes: [
        "Trane's article lists a one-digit year code for 2002 to 2009 but does not show where it sits. The 9-character layout (digit 1 year, digits 2-3 week) is taken from an Accutemp field-verified American Standard plate: serial starting 6372, plate 9/2006.",
        "Trane used a year letter for 1980 to 2001. Those serials are not decoded here.",
        "Trane's year table prints 2019 as \"10\" and 2025 as \"23\". Those look like typing errors, so a 10-character serial starting 19 is read as 2019 and 25 as 2025.",
        "The month is approximate because the serial gives a week."
      ],
      decode: function (s, now) {
        var m9 = /^(\d)(\d{2})[0-9A-Z]{6}$/.exec(s);
        if (m9) return singleDigitYear(parseInt(m9[1], 10), parseInt(m9[2], 10), now);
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
      id: "americanstandard",
      label: "American Standard",
      format: "Same rules as Trane. 2010 and later: 10 characters, digits 1-2 are the year, digits 3-4 the week. 2002 to 2009: 9 characters starting with a digit, digit 1 is the year, digits 2-3 the week.",
      sources: [
        { name: "Accutemp field-verified rating plates: American Standard 4A7A3060D1000PA serial 182347BT5F, plate MFR DATE 6/2018; air handler TWE040E13FB2 serial starting 6372, plate 9/2006", url: "" },
        { name: "Trane Commercial HVAC Help Center, How to read a Light Commercial Unit Serial Number Date Code (year and week codes; Trane and American Standard are both Trane Technologies)", url: "https://support.trane.com/hc/en-us/articles/44514808922893-How-to-read-a-Light-Commercial-Unit-Serial-Number-Date-Code" }
      ],
      notes: [
        "Many American Standard plates print the manufacture date (MFR DATE). Use that when it is there.",
        "Serials from 2001 and earlier that start with a year letter are not decoded here.",
        "The month is approximate because the serial gives a week."
      ],
      decode: function (s, now) {
        var m9 = /^(\d)(\d{2})[0-9A-Z]{6}$/.exec(s);
        if (m9) return singleDigitYear(parseInt(m9[1], 10), parseInt(m9[2], 10), now);
        var m = /^(\d{2})(\d{2})[0-9A-Z]{6}$/.exec(s);
        if (!m) return null;
        var yy = parseInt(m[1], 10), week = parseInt(m[2], 10);
        if (yy < 10 || 2000 + yy > now.getFullYear()) return { error: "A 10-character serial from 2010 on starts with a year from 10 up to this year." };
        if (week < 1 || week > 53) return { error: "Digits 3-4 should be a week from 01 to 53." };
        return { readings: [{ year: 2000 + yy, month: weekToMonth(2000 + yy, week), week: week }] };
      }
    },
    {
      id: "aaon",
      label: "AAON (including AAON Coil Products)",
      format: "YYYYMM followed by a dash or letters and the sequence: the first 4 digits are the year, digits 5-6 the month.",
      sources: [
        { name: "Accutemp field-verified rating plates: 201811-BWHL0001054 (plate: 5 year warranty from date of manufacture 11/27/18), 202205-ANGJ98497 (RN DOAS), 202005-CJGC00150 (AAON Coil Products H3)", url: "" },
        { name: "Building Intelligence Center, AAON HVAC age (Style 1, example 200108AKG26241: digits 1-4 year, digits 5-6 month)", url: "https://www.building-center.org/aaon-hvac-age/" }
      ],
      notes: [
        "Older AAON serials in other styles (for example starting with a 2-digit year) are not decoded here."
      ],
      decode: function (s, now) {
        var m = /^(\d{4})(\d{2})[0-9A-Z]+$/.exec(s);
        if (!m) return null;
        var year = parseInt(m[1], 10), mo = parseInt(m[2], 10);
        if (mo < 1 || mo > 12) return { error: "Digits 5-6 should be a month from 01 to 12." };
        if (year < 1988 || year > now.getFullYear()) return { error: "The first 4 digits should be a year from 1988 up to this year." };
        return { readings: [{ year: year, month: mo - 1 }] };
      }
    },
    {
      id: "york",
      label: "York / Johnson Controls (production after October 6, 2004)",
      format: "10 characters: plant letter, digit, month letter, digit, 6 digits. Characters 2 and 4 together are the year, character 3 is the month letter: A to H for January to August, K to N for September to December. I and J are not used.",
      sources: [
        { name: "YORK Serial Number Information, production after 10/6/2004, form 10/04 SNI (distributor-hosted copy of the York sheet)", url: "https://us-ac.com/wp-content/uploads/Service-Tips-York-Serial-Numbers.pdf" }
      ],
      notes: [
        "Example on the sheet: N0L4123456 is October 2004. N is the Norman plant.",
        "York serials from 1962 to October 6, 2004 use four letters before the digits, and the year letters repeat, so they are not decoded here.",
        "The sheet lists years through 2024 as 2 and 4. A two-digit year is read as 2000 plus those digits."
      ],
      decode: function (s, now) {
        var m = /^[A-Z](\d)([A-Z])(\d)\d{6}$/.exec(s);
        if (!m) return null;
        var months = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5, G: 6, H: 7, K: 8, L: 9, M: 10, N: 11 };
        if (!(m[2] in months)) return { error: "The 3rd character should be a month letter A to H or K to N." };
        var yy = parseInt(m[1] + m[3], 10);
        var year = 2000 + yy;
        if (year < 2004 || year > now.getFullYear()) return { error: "Characters 2 and 4 should be a year from 2004 up to this year." };
        if (year === 2004 && months[m[2]] < 9) return { error: "This format starts with production after October 6, 2004." };
        return { readings: [{ year: year, month: months[m[2]] }] };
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


  /* 2002-2009 style: one digit for the year, then the week. The digit alone
     cannot tell 2006 from 2016, so both are listed when the later one is not
     in the future. */
  function singleDigitYear(d, week, now) {
    if (week < 1 || week > 53) return { error: "Digits 2-3 should be a week from 01 to 53." };
    var readings = [];
    [2000 + d, 2010 + d, 2020 + d].forEach(function (y) {
      if (y >= 2002 && new Date(y, weekToMonth(y, week), 1) <= now) readings.push({ year: y, month: weekToMonth(y, week), week: week });
    });
    if (!readings.length) return { error: "The year digit does not fit this format." };
    return {
      readings: readings,
      note: readings.length > 1 ? "" : "9-character serial: one digit for the year (2002 to 2009 style).",
      ambiguousText: "9-character serial: one digit for the year, so the decade is not shown. Check the manufacture date on the plate (MFR DATE on many American Standard and Trane plates), the install records or the building history to pick the right one."
    };
  }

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
    return { ok: true, brand: brand, serial: s, readings: readings, ambiguous: readings.length > 1, note: r.note || "", ambiguousText: r.ambiguousText || "" };
  }

  var api = { BRANDS: BRANDS, decode: decode, clean: clean, MONTHS: MONTHS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AccutempSerial = api;
})(typeof window !== "undefined" ? window : this);
