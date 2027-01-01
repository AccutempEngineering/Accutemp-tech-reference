/* Tests for the Fault Codes lookup. Run: node faultcodes/test.js */
var path = require("path"), fs = require("fs");
["yaskawa-z1000", "abb-ach580", "danfoss-fc102", "honeywell-s8610u", "honeywell-s8600", "honeywell-sv9510", "honeywell-s9200u", "mitsubishi-citymulti-y", "mitsubishi-citymulti-r2", "mitsubishi-pumy", "mitsubishi-pqhy-pqry", "mitsubishi-puhy-hp", "mitsubishi-pury-hp", "carrier-systemvu-lc", "lennox-prodigy-m3", "captiveaire-hmi", "captiveaire-mua-direct-fired", "carrier-comfortlink-hc", "trane-reliatel-rtrm", "trane-symbio-700-precedent", "daikin-rebel-microtech", "aaon-vccx2", "rheem-r962v", "mitsubishi-pka-puy-ak36nl", "daikin-rebel-applied", "trane-symbio-800-intellipak", "captiveaire-paragon", "modine-dfp", "icp-rgv072", "mitsubishi-tpefy-ma144a", "cleaver-brooks-cb-le", "honeywell-7800", "yaskawa-hv600-bypass", "trane-cgam"].forEach(function (f) { require("./data/" + f + ".js"); });
var L = require("./lookup.js");
var fails = 0;
function check(cond, msg) { console.log((cond ? "PASS  " : "FAIL  ") + msg); if (!cond) fails++; }
var NL = "Not in the library yet. Check the unit's wiring diagram or label, or call the office.";

function one(fam, q) { var r = L.lookup(fam, q); return r.ok ? r.entries : null; }
function has(fam, q, code, kind, name, page) {
  var es = one(fam, q);
  var hit = es && es.filter(function (e) { return e.code === code && (!kind || e.kind === kind); })[0];
  check(!!hit && hit.name.indexOf(name) !== -1 && hit.page === page, fam + " '" + q + "' -> " + code + " " + (kind || "") + " '" + name + "' p" + page + (hit ? "" : " (got " + (es ? es.map(function (e) { return e.code + "/" + e.kind; }).join(",") : "not loaded") + ")"));
  return hit;
}

// Families loaded
var ids = L.families().map(function (f) { return f.id; });
check(ids.length === 34, "34 families loaded (" + ids.join(", ") + ")");
L.families().forEach(function (f) {
  check(/^https:\/\//.test(f.source.url) && f.source.name.length > 10, f.id + " names its source document and link");
  check(f.entries.every(function (e) { return typeof e.page === "number" && e.page > 0 && e.name; }), f.id + " every entry has a name and page");
  var dup = {};
  f.entries.forEach(function (e) { var k = e.code + "|" + e.kind; dup[k] = (dup[k] || 0) + 1; });
  check(Object.keys(dup).every(function (k) { return dup[k] === 1; }), f.id + " no duplicate code within the same type");
});

// Spot checks against the manuals (document, page)
// Yaskawa Z1000 User Manual TOEP C710616 45B
var e = has("yaskawa-z1000", "ov", "ov", "Fault", "Overvoltage", 206);
check(e && e.checks[0] === "Increase the deceleration time (C1-02 and C1-04).", "Yaskawa ov fault first check matches p206");
check(one("yaskawa-z1000", "oV").length === 2, "Yaskawa ov returns the fault and the minor fault/alarm");
e = has("yaskawa-z1000", "GF", "GF", "Fault", "Ground Fault", 201);
check(e && e.checks[0] === "Check the insulation resistance of the motor.", "Yaskawa GF first check matches p201");
e = has("yaskawa-z1000", "oc", "oC", "Fault", "Overcurrent", 202);
check(e && e.checks[0] === "Check the insulation resistance.", "Yaskawa oC first check matches p202");
has("yaskawa-z1000", "PF", "PF", "Fault", "Input Phase Loss", 206);
has("yaskawa-z1000", "oL1", "oL1", "Fault", "Motor Overload", 204);
has("yaskawa-z1000", "UL6", "UL6", "Fault", "Motor Underload", 207);
has("yaskawa-z1000", "bb", "bb", "Minor fault / alarm", "Baseblock", 209);
has("yaskawa-z1000", "CPF02", "CPF02", "Fault", "A/D Conversion Error", 198);
has("yaskawa-z1000", "cpf00", "CPF00 / CPF01", "Fault", "Control Circuit Error", 198);
has("yaskawa-z1000", "EF3", "EF3", "Fault", "External Fault (input terminal S3)", 199);
has("yaskawa-z1000", "oFA33", "oFA33", "Fault", "Communication Option Card Connection Error (CN5)", 203);
has("yaskawa-z1000", "ope02", "oPE02", "Operator programming error", "Parameter Range Setting Error", 216);
e = has("yaskawa-z1000", "End4", "End4", "Auto-tuning error", "Adjusted Slip Calculation Error", 220);
check(e && e.checks[0] === "Make sure the data entered for Auto-Tuning is correct.", "Yaskawa End4 check matches p220");
e = has("yaskawa-z1000", "Er-03", "Er-03", "Auto-tuning error", "OFF Button Input", 221);
check(e && e.checks[0] === "Auto-Tuning did not complete properly. Restart Auto-Tuning.", "Yaskawa Er-03 check matches p221");
has("yaskawa-z1000", "Uv1", "Uv1", "Fault", "DC Bus Undervoltage", 208);

// ABB ACH580 firmware manual 3AXD50000027537
e = has("abb-ach580", "2310", "2310", "Fault", "Overcurrent", 319);
check(e && e.checks[0] === "Check motor load.", "ABB 2310 first check matches p319");
has("abb-ach580", "a2b1", "A2B1", "Warning", "Overcurrent", 312);
has("abb-ach580", "2330", "2330", "Fault", "Earth leakage", 319);
has("abb-ach580", "3130", "3130", "Fault", "Input phase loss", 320);
has("abb-ach580", "3210", "3210", "Fault", "DC link overvoltage", 320);
has("abb-ach580", "A3A2", "A3A2", "Warning", "DC link undervoltage", 313);
e = has("abb-ach580", "A3A1", "A3A1", "Warning", "DC link overvoltage", 313);
check(e && /brake chopper or resistor\.$/.test(e.checks[0]), "ABB A3A1 check keeps its wrapped ending");
has("abb-ach580", "FA81", "FA81", "Fault", "Safe torque off 1", 326);
e = has("abb-ach580", "FA82", "FA82", "Fault", "Safe torque off 2", 326);
check(e && e.checks[0] === "Check the value of parameter 95.04 Control board supply.", "ABB FA82 checks start with the manual's own check");
has("abb-ach580", "7121", "7121", "Fault", "Motor stall", 323);
has("abb-ach580", "64FF", "64FF", "Warning", "Fault reset", 312);

// Danfoss VLT HVAC Drive FC 102 Programming Guide MG11CE02
e = has("danfoss-fc102", "7", "7", "Warning/Alarm", "DC overvoltage", 216);
check(e && e.checks[0] === "Connect a brake resistor.", "Danfoss 7 first check matches p216");
has("danfoss-fc102", "F0007", "7", "Warning/Alarm", "DC overvoltage", 216);
has("danfoss-fc102", "0007", "7", null, "DC overvoltage", 216);
has("danfoss-fc102", "14", "14", "Alarm", "Earth (ground) fault", 217);
has("danfoss-fc102", "16", "16", "Alarm", "Short circuit", 217);
has("danfoss-fc102", "13", "13", "Warning/Alarm", "Over current", 217);
has("danfoss-fc102", "29", "29", "Alarm", "Heat Sink temp", 218);
has("danfoss-fc102", "68", "68", "Alarm", "Safe Stop activated", 221);
e = has("danfoss-fc102", "38", "38", "Alarm", "Internal fault", 219);
check(e && e.checks.length === 3 && e.checks[2].indexOf("Serial port") === -1, "Danfoss 38 keeps its 3 checks without the internal fault code table");
has("danfoss-fc102", "42", "42", null, "Overload of digital output on X30/6 or overload of digital output on X30/7", 220);
has("danfoss-fc102", "alarm 4", "4", null, "Mains phase loss", 216);
check(!L.lookup("danfoss-fc102", "35").ok, "Danfoss 35 (summary table only, no description) is not loaded");
check(!L.lookup("danfoss-fc102", "3").ok, "Danfoss 3 (summary table only) is not loaded");

// Honeywell
e = has("honeywell-s8610u", "7", "7", "Flash code", "Flame rod shorted to ground", 21);
check(e && e.checks[0] === "Check flame sense lead wire for damage or shorting.", "S8610U 7 first check matches p21");
has("honeywell-s8610u", "2", "2", null, "5 minute Retry Delay", 21);
has("honeywell-s8610u", "5", "5", null, "Damper Error", 21);
check(!L.lookup("honeywell-s8600", "5").ok, "S8600 continuous retry table has no code 5, so 5 is not loaded there");
has("honeywell-s8600", "6", "6", null, "Control Internal Error", 12);
e = has("honeywell-sv9510", "3", "3 Flashes", null, "Airflow proving switch remains open", 14);
check(e && e.checks.length === 3, "SV9510 3 flashes lists 3 checks");
has("honeywell-sv9510", "6+1", "6+1 Flashes", "Soft lockout", "Maximum retry count exceeded", 14);
has("honeywell-sv9510", "61", "6+1 Flashes", "Soft lockout", "Maximum retry count exceeded", 14);
has("honeywell-sv9510", "6+7", "6+7 Flashes", null, "Valve drive hardware", 15);
has("honeywell-sv9510", "10", "10", null, "polarity reversed", 15);
has("honeywell-s9200u", "2+1", "2+1 (red)", null, "maximum number of retries", 21);
has("honeywell-s9200u", "4+1", "4+1 (red)", null, "Rollout circuit open", 22);
has("honeywell-s9200u", "5", "5 (red)", null, "Limit switch open", 21);
check(one("honeywell-s9200u", "heartbeat").length === 2, "S9200U heartbeat shows both the red and amber LED meanings");

// Mitsubishi City Multi, phase 2 (Dec 16, 2026). Sources: MyLinkDrive (USA) service handbooks. Pages are PDF pages.
// R2: PURY-(E)P T(S)NU-A / Y(S)NU-A Service Handbook HWE1821E
e = has("mitsubishi-citymulti-r2", "1102", "1102", "Error", "Discharge temperature fault", 227);
check(e && e.checks[0] === "(1) Refer to the following page(s). [6-3 Evaluating and Adjusting Refrigerant Charge]" && e.causes[0] === "(1) Gas leak, gas shortage" && e.pageLabel === "chapter 7 - 10", "R2 1102 first cause and check match chapter 7 - 10");
e = has("mitsubishi-citymulti-r2", "0404", "0404", "Error", "Indoor unit control-related errors", 226);
check(e && e.checks[0] === "Replace indoor controller board.", "R2 0404 check matches p226");
has("mitsubishi-citymulti-r2", "404", "0404", "Error", "Indoor unit control-related errors", 226);
has("mitsubishi-citymulti-r2", "4220-108", "4220 detail 108", "Error, YNU models", "Abnormal bus voltage drop", 244);
has("mitsubishi-citymulti-r2", "4226 108", "4220 detail 108", "Error, TNU models", "Abnormal bus voltage drop", 245);
has("mitsubishi-citymulti-r2", "1301", "1301", "Error", "Low pressure fault", 228);
check(one("mitsubishi-citymulti-r2", "6607").length === 8, "R2 6607 shows all 8 error source sections");
// Y: PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook HWE1823D
e = has("mitsubishi-citymulti-y", "1102", "1102", "Error", "Discharge temperature fault", 184);
check(e && e.checks[0] === "(1) Refer to the following page(s). [6-3 Evaluating and Adjusting Refrigerant Charge]", "Y 1102 first check matches p184");
has("mitsubishi-citymulti-y", "0404", "0404", "Error", "Indoor unit control-related errors", 183);
has("mitsubishi-citymulti-y", "4220-108", "4220 detail 108", "Error, YNU models", "Abnormal bus voltage drop", 201);
has("mitsubishi-citymulti-y", "4220-108", "4220 detail 108", "Error, TNU models", "Abnormal bus voltage drop", 202);
check(one("mitsubishi-citymulti-y", "6607").length === 7, "Y 6607 shows all 7 error source sections");
["mitsubishi-citymulti-y", "mitsubishi-citymulti-r2"].forEach(function (id) {
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(f.entries.every(function (x) { return /^chapter 7 - \d+$/.test(x.pageLabel) && /^7-\d+-\d+$/.test(x.section); }), id + " every entry cites the printed page and section");
  check(f.entries.every(function (x) { return (x.checks.length || x.note); }), id + " every entry has checks or a note to open the page");
  check(f.refrigerant === true && /^https:\/\/www\.mylinkdrive\.com\/viewPdf\?srcUrl=/.test(f.source.url) && /HWE18/.test(f.source.name), id + " has the refrigerant safety line and the official source link");
  var r = L.lookup(id, "9999"); check(!r.ok && r.message === NL, id + " '9999' says not in the library");
});
[["PUHY-P72TNU-A", "mitsubishi-citymulti-y"], ["PURY-P144YSNU-A", "mitsubishi-citymulti-r2"]].forEach(function (t) {
  var r = L.matchModel(t[0]); check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " matches " + t[1]);
});
// More Mitsubishi lists (Dec 16, 2026): PUMY OCH733, water-source PQHY/PQRY HWE1414C, PUHY-HP HWE1824B
e = has("mitsubishi-pumy", "0403", "0403", null, "Serial communication error", 50);
check(e && e.pageLabel === "50", "PUMY 0403 printed page is 50");
has("mitsubishi-pumy", "U2", "1102", null, "Compressor temperature trouble", 51);
check(L.families().filter(function (x) { return x.id === "mitsubishi-pumy"; })[0].entries.length === 43, "PUMY has 43 entries");
e = has("mitsubishi-pqhy-pqry", "2000", "2000", "Error", "Pump interlock error", 287);
has("mitsubishi-pqhy-pqry", "4220-108", "4220 detail 108", "Error, TLMU-A1/-A2 models", "Abnormal bus voltage drop", 303);
check(one("mitsubishi-pqhy-pqry", "6607").length === 14, "PQ 6607 shows all 14 error source sections");
check(L.families().filter(function (x) { return x.id === "mitsubishi-pqhy-pqry"; })[0].entries.length === 108, "PQHY/PQRY has 108 entries");
has("mitsubishi-puhy-hp", "4109", "4109", "Error", "Indoor unit fan operation error", 147);
check(one("mitsubishi-puhy-hp", "5120") === null, "PUHY-HP has no 5120, as in HWE1824B");
check(L.families().filter(function (x) { return x.id === "mitsubishi-puhy-hp"; })[0].entries.length === 91, "PUHY-HP has 91 entries");
["mitsubishi-pumy", "mitsubishi-pqhy-pqry", "mitsubishi-puhy-hp"].forEach(function (id) {
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(f.entries.every(function (x) { return x.pageLabel && String(x.pageLabel).length > 0; }), id + " every entry cites the printed page");
  check(f.entries.every(function (x) { return (x.checks.length || x.causes.length || x.note); }), id + " every entry has causes, checks or a note");
  check(f.refrigerant === true && /^https:\/\/www\.mylinkdrive\.com\/viewPdf\?srcUrl=/.test(f.source.url), id + " has the refrigerant safety line and the MyLinkDrive source link");
  check(!/trane/i.test(JSON.stringify(f)), id + " does not cite a Trane document");
});
[["PUMY-P48NKMU3", "mitsubishi-pumy"], ["PUMY-HP48NKMU1", "mitsubishi-pumy"], ["PQHY-P96TLMU-A2", "mitsubishi-pqhy-pqry"], ["PQRY-P144YLMU-A1", "mitsubishi-pqhy-pqry"],
 ["PUHY-HP96TNU-A", "mitsubishi-puhy-hp"], ["PUHY-HP144TSNU-A", "mitsubishi-puhy-hp"], ["PUHY-P72TNU-A", "mitsubishi-citymulti-y"], ["PUHY-EP96YNU-A", "mitsubishi-citymulti-y"],
 ["PURY-P144YSNU-A", "mitsubishi-citymulti-r2"], ["PURY-EP96TNU-A", "mitsubishi-citymulti-r2"]].forEach(function (t) {
  var r = L.matchModel(t[0]); check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " matches " + t[1]);
});
// Mitsubishi PURY-HP R2 Hyper-Heat: HWE1822C
has("mitsubishi-pury-hp", "5103", "5103", "Error", "Heat exchanger outlet temperature sensor (TH3) fault", 206);
has("mitsubishi-pury-hp", "5115", "5103", "Error", "Compressor shell bottom temperature sensor (TH15) fault", 206);
check(one("mitsubishi-pury-hp", "5120") === null, "PURY-HP has no 5120, as in HWE1822C");
check(one("mitsubishi-pury-hp", "4230-126") === null, "PURY-HP has no 4230 detail 126, as in HWE1822C");
check(L.families().filter(function (x) { return x.id === "mitsubishi-pury-hp"; })[0].entries.length === 95, "PURY-HP has 95 entries");
["mitsubishi-pury-hp"].forEach(function (id) {
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(f.entries.every(function (x) { return x.pageLabel && String(x.pageLabel).length > 0; }), id + " every entry cites the printed page");
  check(f.entries.every(function (x) { return (x.checks.length || x.causes.length || x.note); }), id + " every entry has causes, checks or a note");
  check(f.refrigerant === true && /^https:\/\/www\.mylinkdrive\.com\/viewPdf\?srcUrl=/.test(f.source.url), id + " has the refrigerant safety line and the MyLinkDrive source link");
  check(!/trane/i.test(JSON.stringify(f)), id + " does not cite a Trane document");
});
[["PURY-HP96TNU-A", "mitsubishi-pury-hp"], ["PURY-HP192YSNU-A", "mitsubishi-pury-hp"], ["PURY-HP240TSNU-A", "mitsubishi-pury-hp"],
 ["PURY-P144YSNU-A", "mitsubishi-citymulti-r2"], ["PURY-EP96TNU-A", "mitsubishi-citymulti-r2"]].forEach(function (t) {
  var r = L.matchModel(t[0]); check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " matches " + t[1]);
});
check(L.brands().indexOf("Mitsubishi Electric") !== -1, "Mitsubishi Electric is a brand choice");

// Carrier SystemVu 48/50LC: S-VU-LC-4-26-06T, Table 19 (PDF pages 39-41)
e = has("carrier-systemvu-lc", "F311", "F311", "Fault", "CIR.A LOW CHARGE", 40);
check(e && e.causes[0] === "Low refrigerant or faulty pressure transducer." && /Reset: Manual\./.test(e.meaning), "SystemVu F311 cause and manual reset match Table 19");
e = has("carrier-systemvu-lc", "a316", "A316", "Alert", "CIR.A LOW SUCTION", 40);
e = has("carrier-systemvu-lc", "F010", "F010", "Fault", "MBB LOW VOLTAGE", 39);
check(e && /falls below 17 volts AC/.test(e.meaning), "SystemVu F010 description matches the manual");
e = has("carrier-systemvu-lc", "A190", "A190", "Alert", "TSTAT HEAT/COOL CALL", 40);
check(e && e.checks[0] === "Verify thermostat and thermostat wiring.", "SystemVu A190 check matches the manual");
e = has("carrier-systemvu-lc", "F612", "F612", "Fault", "IDF VFD CTL WORD LOSS", 41);
check(e && e.checks[0] === "See fault F601." && e.checks.length > 1, "SystemVu F612 points to F601 and carries its checks");
has("carrier-systemvu-lc", "F602", "F602", "Fault", "IDF VFD LOCKOUT", 41);
has("carrier-systemvu-lc", "A603", "A603", "Alert", "IDF VFD IN HAND", 41);
check(L.families().filter(function (x) { return x.id === "carrier-systemvu-lc"; })[0].entries.length === 107, "SystemVu has all 107 Table 19 codes");
var r9 = L.lookup("carrier-systemvu-lc", "F999"); check(!r9.ok && r9.message === NL, "SystemVu 'F999' says not in the library");
[["48LC*06A2A5", "carrier-systemvu-lc"], ["50LCQM07", "carrier-systemvu-lc"]].forEach(function (t) {
  var r = L.matchModel(t[0]); check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " matches " + t[1]);
});

// Lennox Prodigy 2.0 (M3): Setup Guide 507241-07, Table 15 (PDF pages 38-47)
e = has("lennox-prodigy-m3", "5", "5", "Alarm", "BLOWER S52", 38);
check(e && e.checks.indexOf("Check blower operation.") !== -1 && /service relay/.test(e.note), "Prodigy 5 check and service relay mark match p38");
e = has("lennox-prodigy-m3", "12", "12", "Alarm", "COMP 1 HIGH PRESS S4 OR HI TEMP S5", 38);
check(e && e.checks[0] === "Check charge, fans and coil.", "Prodigy 12 first check matches p38");
has("lennox-prodigy-m3", "140", "140", "Alarm", "ADVANCED AIRFLOW CFM UNATTAINABLE TARGET TOO LOW", 44);
has("lennox-prodigy-m3", "80", "80", "Alarm", "ADD ON BOARD COMMUNICATION PROBLEM", 42);
check(L.families().filter(function (x) { return x.id === "lennox-prodigy-m3"; })[0].entries.length === 131, "Prodigy has all 131 Table 15 codes");
var r10 = L.lookup("lennox-prodigy-m3", "2"); check(!r10.ok && r10.message === NL, "Prodigy reserved code 2 says not in the library");


["LGH242H", "LCH242H", "LGH300H", "LCH300H", "LGH360H", "LCH360H", "LCH360H4", "LGH242H4ES1Y", "lgh-242h", "Lennox LGH300H", "LGH", "LCH", "lgh", "LGH24", "LCH300", "Lennox LGH"].forEach(function (mm) {
  var r = L.matchModel(mm); check(r.status === "match" && r.family.id === "lennox-prodigy-m3", "model " + mm + " matches Lennox Prodigy M3 (" + r.status + ")");
});
["LGH300U", "LCH300U", "LGM300U", "LGH150H", "LGH060H4EH1Y", "LGH600H", "LCH420H", "LGH242K", "Landmark", "LG"].forEach(function (mm) {
  var r = L.matchModel(mm); check(r.status === "none", "model " + mm + " does not match Lennox Prodigy M3 (" + r.status + ")");
});

// Trane ReliaTel (RTRM) LED diagnostics, RT-SVX21AD-EN
var rel = L.families().filter(function (x) { return x.id === "trane-reliatel-rtrm"; })[0];
check(rel && rel.entries.length === 43, "ReliaTel has 43 LED and failure entries");
has("trane-reliatel-rtrm", "heat led flashing", "Heat LED Flashing", "Zone sensor LED 2 (Heat)", "Flashing", 70);
has("trane-reliatel-rtrm", "IGN 3", "IGN 3 Flashes", "Ignition module (IGN) LED", "Pressure Switch Fail", 71);
has("trane-reliatel-rtrm", "ECA 11", "ECA 11 Flashes", "Economizer actuator (ECA) LED", "EEPROM Fault", 74);
has("trane-reliatel-rtrm", "simultaneous heat and cool", "Simultaneous Heat and Cool Failure", "Failure indication", "Simultaneous Heat and Cool Failure", 71);

// Trane Symbio 700 Precedent YZJ gas heat diagnostics, RT-SVX077B-EN
var sym = L.families().filter(function (x) { return x.id === "trane-symbio-700-precedent"; })[0];
check(sym && sym.entries.length === 39, "Symbio 700 YZJ has 39 gas heat diagnostic entries");
has("trane-symbio-700-precedent", "IGN 9", "IGN 9 Flashes", "Ignition module LED (two-stage gas)", "Hardware Mismatch", 38);
has("trane-symbio-700-precedent", "E01", "E01", "Modulating gas display, 1hr L/O", "Failed Ignition", 40);
has("trane-symbio-700-precedent", "A03", "A03", "Modulating gas display, Alert", "Insufficient Combustion Air", 40);
has("trane-symbio-700-precedent", "I6n", "I6n", "Modulating gas display, Status", "Ignition", 39);
check(sym && sym.startupList === "trane-symbio-700-precedent", "Symbio 700 fault list links to its start-up list");
[["trane-reliatel-rtrm", "RT-SVX21AD-EN"], ["trane-symbio-700-precedent", "RT-SVX077B-EN"]].forEach(function (t) {
  var f = L.families().filter(function (x) { return x.id === t[0]; })[0];
  check(f && f.source.url.indexOf("https://elibrary.tranetechnologies.com/") === 0 && f.source.name.indexOf(t[1]) !== -1, t[0] + " cites " + t[1] + " on the Trane eLibrary");
});

// Trane model matching stays specific and never crosses into Mitsubishi lists
[["YZJ150A3RBA", "trane-symbio-700-precedent"], ["YZJ300", "trane-symbio-700-precedent"],
 ["YSC036E3RB", "trane-reliatel-rtrm"], ["TSC120H4R", "trane-reliatel-rtrm"], ["WSC060H3R", "trane-reliatel-rtrm"], ["DHC048H4RA", "trane-reliatel-rtrm"]].forEach(function (t) {
  var r = L.matchModel(t[0]);
  check(t[1] === "none" ? r.status === "none" : (r.status === "match" && r.family.id === t[1]), "model " + t[0] + " matches " + t[1]);
});
["YSC036E3EB", "TSC060G3E", "TZJ180"].forEach(function (m) {
  var r = L.matchModel(m);
  check(r.status === "none", "model " + m + " (not ReliaTel digit 9 R, not YZJ) is not matched");
});
["PUHY-P96TNU-A", "PURY-P120TNU-A", "PUMY-P36NKMU", "PQHY-P72TLMU"].forEach(function (m) {
  var r = L.matchModel(m);
  check(r.status === "match" && r.family.brand.indexOf("Mitsubishi") === 0, "Mitsubishi model " + m + " still matches a Mitsubishi list");
});

// Start-up and fault code pairs link both ways
(function () {
  var vm = require("vm");
  var ctx = { STARTUP_LISTS: [] }; ctx.window = ctx; vm.createContext(ctx);
  fs.readdirSync(path.join(__dirname, "..", "startup", "data")).filter(function (f) { return /\.js$/.test(f); }).forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "startup", "data", f), "utf8"), ctx); });
  var su = ctx.STARTUP_LISTS;
  var pairs = 0;
  L.families().forEach(function (f) {
    if (!f.startupList) return;
    var s = su.filter(function (x) { return x.id === f.startupList; })[0];
    check(!!s && s.faultList === f.id, f.id + " links to start-up list " + f.startupList + " and back");
    pairs++;
  });
  su.forEach(function (s) {
    if (!s.faultList) return;
    var f = L.families().filter(function (x) { return x.id === s.faultList; })[0];
    check(!!f && f.startupList === s.id, "start-up list " + s.id + " links to fault list " + s.faultList + " and back");
  });
check(pairs === 22, "22 fault lists link to a start-up list (" + pairs + ")");
  var fp = fs.readFileSync(path.join(__dirname, "index.html"), "utf8"), sp = fs.readFileSync(path.join(__dirname, "..", "startup", "index.html"), "utf8");
  check(fp.indexOf('../startup/?list=') !== -1 && fp.indexOf("[?&]list=") !== -1, "fault codes page links to start-up lists and opens a linked list");
  check(sp.indexOf('../faultcodes/?list=') !== -1 && sp.indexOf("[?&]list=") !== -1, "start-up page links to fault lists and opens a linked list");
})();


// CaptiveAire HMI Electrical Controls, A0023032
var cah = L.families().filter(function (x) { return x.id === "captiveaire-hmi"; })[0];
check(cah && cah.entries.length === 18, "CaptiveAire HMI has 14 fault messages and 4 troubleshooting chart problems");
has("captiveaire-hmi", "proving fault", "Proving Fault", "HMI fault message", "Proving Fault", 26);
has("captiveaire-hmi", "fuse f1 blown", "Fuse F1 Blown", "HMI fault message", "Fuse F1 Blown", 26);
has("captiveaire-hmi", "fans spin wrong direction", "Fans Spin Wrong Direction", "Troubleshooting chart problem", "Fans Spin Wrong Direction", 25);

// CaptiveAire direct fired MUA, A0033037
var cad = L.families().filter(function (x) { return x.id === "captiveaire-mua-direct-fired"; })[0];
check(cad && cad.entries.length === 59, "CaptiveAire DF MUA has 35 HMI faults and 24 VFD fault rows");
has("captiveaire-mua-direct-fired", "flame lockout", "Flame Lockout", "HMI fault", "Flame Lockout", 73);
has("captiveaire-mua-direct-fired", "freezestat", "Freezestat", "HMI fault", "Freezestat", 73);
has("captiveaire-mua-direct-fired", "co2 override", "CO2 Override", "HMI fault", "CO2 Override", 75);
has("captiveaire-mua-direct-fired", "vfd 6", "VFD 6", "VFD fault", "High DC BUS", 76);
has("captiveaire-mua-direct-fired", "vfd 20", "VFD 18 - 27", "VFD fault", "Internal Fault", 76);

// Carrier ComfortLink 48/50HC, 48/50HC-06T
var cl = L.families().filter(function (x) { return x.id === "carrier-comfortlink-hc"; })[0];
check(cl && cl.entries.length === 59, "ComfortLink has 48 Table 14 codes and 11 IGC LED codes");
has("carrier-comfortlink-hc", "T051", "T051", "Alert", "Compressor A1 Safety Trip", 46);
has("carrier-comfortlink-hc", "A404", "A404", "Alarm", "Fire Shutdown", 47);
has("carrier-comfortlink-hc", "t414", "T414", "Alert", "Economizer Damper Actuator", 48);
has("carrier-comfortlink-hc", "IGC 5", "IGC 5 Flashes", "IGC LED flash code", "Ignition Fault", 56);
[["captiveaire-hmi", "captiveaire.com", "A0023032"], ["captiveaire-mua-direct-fired", "captiveaire.com", "A0033037"], ["carrier-comfortlink-hc", "shareddocs.com", "48/50HC-06T"]].forEach(function (t) {
  var f = L.families().filter(function (x) { return x.id === t[0]; })[0];
  check(f && f.source.url.indexOf(t[1]) !== -1 && f.source.name.indexOf(t[2]) !== -1, t[0] + " cites " + t[2] + " from " + t[1]);
});
[["48HC-D08A2A5A0A0A0", "carrier-comfortlink-hc"], ["50HC-A06", "carrier-comfortlink-hc"], ["48LC", "carrier-systemvu-lc"]].forEach(function (t) {
  var r = L.matchModel(t[0]);
  check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " matches " + t[1]);
});

// Not loaded: never guess
[["yaskawa-z1000", "xyz"], ["yaskawa-z1000", "oPE04"], ["abb-ach580", "9999"], ["danfoss-fc102", "999"], ["honeywell-s8610u", "9"], ["honeywell-sv9510", "7"]].forEach(function (t) {
  var r = L.lookup(t[0], t[1]);
  check(!r.ok && r.message === NL, t[0] + " '" + t[1] + "' says not in the library");
});
check(!L.lookup("no-such-family", "7").ok, "unknown family says not in the library");
check(L.NOT_LOADED === NL, "not loaded message is the required wording");

// Model matching
[["CIMR-ZU4A0011", "yaskawa-z1000"], ["Z1000", "yaskawa-z1000"], ["ACH580-01-12A7-4", "abb-ach580"], ["FC-102P11KT4", "danfoss-fc102"],
 ["S8610U3009", "honeywell-s8610u"], ["S8610M3009", "honeywell-s8600"], ["SV9510M2528", "honeywell-sv9510"], ["S9200U1000", "honeywell-s9200u"]].forEach(function (t) {
  var r = L.matchModel(t[0]);
  check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " matches " + t[1]);
});
["GA800", "ACH550", "SV9501", "Carrier 48TC", "48TC", ""].forEach(function (m) {
  var r = L.matchModel(m);
  check(m === "" ? r.status === "empty" : r.status === "none" && r.message === NL, "model '" + m + "' is not matched to a loaded product");
});

// Text rules
var dir = __dirname;
var files = fs.readdirSync(dir).filter(function (f) { return /\.(html|js)$/.test(f) && f !== "test.js"; }).map(function (f) { return path.join(dir, f); })
  .concat(fs.readdirSync(path.join(dir, "data")).map(function (f) { return path.join(dir, "data", f); }));
var all = files.map(function (f) { return fs.readFileSync(f, "utf8"); }).join("\n");
check(all.indexOf("\u2014") === -1, "no em dashes in faultcodes text");
check(!/\bjustin\b|@accutemp/i.test(all), "no names or emails in faultcodes");

var root = path.join(dir, "..");
function rd(f) { return fs.readFileSync(path.join(root, f), "utf8"); }
// Pills: every page shows the same six Tools row pills (Justin, Dec 16). Full check in tools/test_toollinks.js
check(/href="faultcodes\/"[^>]*>Fault Codes<\/a>/.test(rd("index.html")), "reference has the Fault Codes pill");
["supplyfinder/index.html", "estimator/index.html", "serial/index.html"].forEach(function (f) {
  check(/href="\.\.\/faultcodes\/"[^>]*>Fault Codes<\/a>/.test(rd(f)), f + " has the Fault Codes pill");
});
var fp = rd("faultcodes/index.html");
check(['href="../"', 'href="../supplyfinder/"', 'href="../estimator/"', 'href="../serial/"'].every(function (h) { return fp.indexOf(h) !== -1; }), "fault codes page links back to the reference, supply finder, Pricebook and serial decoder");
check(fp.indexOf('href="../startup/"') !== -1, "fault codes page links to Start-up");
// Pill order on the reference: Tech Reference, Supply Finder, Pricebook, Serial Decoder, Fault Codes, Start-up
var order = ["href=\"./\"", "supplyfinder/", "estimator/", "serial/", "faultcodes/", "startup/"].map(function (h) { return rd("index.html").indexOf(h.indexOf("href=") === 0 ? h : "href=\"" + h); });
check(order.every(function (v, i) { return v > 0 && (i === 0 || v > order[i - 1]); }), "reference pill order is Tech Reference, Supply Finder, Pricebook, Serial Decoder, Fault Codes, Start-up");

var sw = rd("sw-ref.js");
check(/"faultcodes"/.test(sw) && sw.indexOf('"faultcodes/lookup.js"') !== -1, "service worker saves the fault codes page");
fs.readdirSync(path.join(dir, "data")).forEach(function (f) { check(sw.indexOf('"faultcodes/data/' + f + '"') !== -1, "service worker saves faultcodes/data/" + f); });
check(fp.indexOf('register("../sw-ref.js"') !== -1, "fault codes page registers the reference service worker");

// Data files are registered for the browser
check(rd("faultcodes/index.html").indexOf("lookup.js") !== -1, "page loads lookup.js");
fs.readdirSync(path.join(dir, "data")).forEach(function (f) { check(fp.indexOf('<script src="data/' + f + '"></script>') !== -1, "page loads data/" + f); });

// Daikin Rebel DPS MicroTech, OM 1382-2
has("daikin-rebel-microtech", "208", "208", "Fault", "Airflow: Fault", 125);
has("daikin-rebel-microtech", "Airflow Fault", "208", "Fault", "Airflow: Fault", 125);
has("daikin-rebel-microtech", "24", "24", "Warning", "Main Filter: Warning", 120);
has("daikin-rebel-microtech", "62", "62", "Problem", "Condensate Overflow Problem", 122);
has("daikin-rebel-microtech", "L1", "L1", "Inverter compressor fault code", "Current Sensor Alm", 126);
check(one("daikin-rebel-microtech", "L1").length === 2, "Daikin L1 returns compressor and outdoor fan entries");
has("daikin-rebel-microtech", "E7", "E7", "Outdoor fan fault code", "IPM Prot Active", 126);
(function () { var r = L.matchModel("DPS010"); check(r.status === "match" && r.family.id === "daikin-rebel-microtech", "model DPS010 matches Daikin Rebel (" + r.status + ")"); })();
// AAON VCCX2, ASM01698 Rev. AA
has("aaon-vccx2", "FAN POF FAILURE", "FAN POF FAILURE", "LCD alarm screen", "Proof of flow interlock alarm", 70);
has("aaon-vccx2", "REFRIG 3 MISSING", "REFRIG # MISSING", "LCD alarm screen", "refrigeration module is missing", 70);
has("aaon-vccx2", "MODULE 2 ALARM", "MODULE # ALARM", "LCD alarm screen", "Refrigerant Module", 70);
has("aaon-vccx2", "UNKNOWN ALARM", "UNKNOWN ALARM", "LCD alarm screen", "never display", 70);
["daikin-rebel-microtech", "aaon-vccx2"].forEach(function (id) {
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  var t = JSON.stringify(f);
  check(t.indexOf("\u2014") === -1, id + " has no em dashes");
});

// Modine DFP duct furnace troubleshooting
(function () {
  var f = L.families().filter(function (x) { return x.id === "modine-dfp"; })[0];
  check(!!f && f.entries.length === 11, "Modine DFP has 10 troubleshooting problems and the high limit note (" + (f ? f.entries.length : 0) + ")");
  check(!!f && /modine\.worksmartsuite\.com/.test(f.source.url) && f.refrigerant === false && f.startupList === "modine-dfp", "Modine DFP fault list cites the official Modine manual, has no refrigerant line, and links to its start-up list");
  var r = L.lookup("modine-dfp", "Not Enough Heat");
  check(r.ok && r.entries.length === 1 && r.entries[0].causes.length === 6, "Modine 'Not Enough Heat' returns its 6 causes");
  var m = L.matchModel("DFP200AFRNN14A1");
  check(m.status === "match" && m.family.id === "modine-dfp", "model DFP200AFRNN14A1 matches Modine DFP (" + m.status + ")");
})();
// ICP RGV072 rooftop unit
(function () {
  var f = L.families().filter(function (x) { return x.id === "icp-rgv072"; })[0];
  check(!!f && f.entries.length === 30, "ICP RGV072 has 11 IGC LED codes, 6 fan motor faults and 13 troubleshooting problems (" + (f ? f.entries.length : 0) + ")");
  check(!!f && /shareddocs\.com/.test(f.source.url) && f.refrigerant === true && f.startupList === "icp-rgv072", "ICP RGV072 fault list cites the official Carrier literature, has the refrigerant line, and links to its start-up list");
  var r = L.lookup("icp-rgv072", "5");
  check(r.ok && r.entries.length === 1 && r.entries[0].name === "Ignition Lockout Fault", "ICP RGV072 IGC 5 flashes is Ignition Lockout Fault");
  var m = L.matchModel("RGV072HFFA0AAAA");
  check(m.status === "match" && m.family.id === "icp-rgv072", "model RGV072HFFA0AAAA matches ICP RGV072 (" + m.status + ")");
})();

// "Show all N codes" list under the Product select
(function () {
  var fp = rd("faultcodes/index.html");
  check(fp.indexOf('<div id="allcodes"></div>') > fp.indexOf('id="pairlink"') && fp.indexOf('<div id="allcodes"></div>') < fp.indexOf('for="code"'), "all-codes list sits under the Product select and start-up link, above the code box");
  check(/function codeListHtml\(f, label\)/.test(fp) && (fp.match(/codeListHtml\(f, /g) || []).length === 3, "top list and product-card List codes use the same renderer");
  check(fp.indexOf('codeListHtml(f, "Show all " + f.entries.length + " codes for this product")') !== -1, "top list label is 'Show all N codes for this product'");
  check(fp.indexOf('codeListHtml(f, "List codes")') !== -1, "product cards keep the List codes dropdown");
  var pair = fp.slice(fp.indexOf("function showPair()"), fp.indexOf("brand.addEventListener"));
  check(pair.indexOf("allcodes.innerHTML = f ?") !== -1 && pair.indexOf(': "";') !== -1, "all-codes list shows only when a product is selected");
  check(!/<details[^>]*open/.test(fp.slice(fp.indexOf("function codeListHtml"), fp.indexOf("var allcodes"))), "all-codes list is collapsed by default");
  check(fp.indexOf('brand.addEventListener("change", function () { fillFamilies(); out.innerHTML = ""; showPair(); });') !== -1 && fp.indexOf('family.addEventListener("change", function () { fillCodes(); out.innerHTML = ""; showPair(); });') !== -1, "changing brand or product refreshes the all-codes list");
  var loto = rd("cards.js");
  check(loto.indexOf("this card is the release checklist, not a replacement for it. Follow lockout/tagout") === -1, "LOTO card intro says the generic safety sentence once");
})();

// Batch 27: Daikin Rebel Applied, Trane Symbio 800 (IntelliPak), CaptiveAire Paragon
(function () {
  function fam(id) { return L.families().filter(function (x) { return x.id === id; })[0]; }
  [["daikin-rebel-applied", 143], ["trane-symbio-800-intellipak", 192], ["captiveaire-paragon", 113]].forEach(function (p) {
    var f = fam(p[0]);
    check(!!f && f.entries.length === p[1], p[0] + " has " + p[1] + " entries (" + (f ? f.entries.length : "missing") + ")");
    check(!!f && !/accutemp/i.test(JSON.stringify(f)) && JSON.stringify(f).indexOf("\u2014") === -1, p[0] + " has no Accutemp mention and no em dashes");
  });
  ["DPSA", "DHSA", "DAHA"].forEach(function (m) { var r = L.matchModel(m + "100"); check(r.status === "match" && r.family.id === "daikin-rebel-applied", "model " + m + " matches Daikin Rebel Applied (" + r.status + (r.family ? ", " + r.family.id : "") + ")"); });
})();

// Mitsubishi TPEFYP-MA144A / PEFY-P48NMAU indoor unit: service manual HWE2016A
(function () {
  var id = "mitsubishi-tpefy-ma144a";
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(!!f && f.entries.length === 39, "TPEFYP-MA144A has 39 entries (" + (f ? f.entries.length : 0) + ")");
  check(!!f && /^https:\/\/www\.mylinkdrive\.com\/viewPdf\?srcUrl=/.test(f.source.url) && /HWE2016A/.test(f.source.name) && f.refrigerant === true && !f.startupList, "TPEFYP-MA144A cites the MyLinkDrive HWE2016A service manual, has the refrigerant line, and has no start-up link");
  check(!!f && !/trane/i.test(JSON.stringify(f)) && f.brand === "Mitsubishi Electric", "TPEFYP-MA144A does not cite a Trane document");
  check(!!f && f.entries.every(function (x) { return x.pageLabel && (x.checks.length || x.causes.length || x.note); }), "TPEFYP-MA144A every entry cites a page and has checks, causes or a note");
  var d = has(id, "2502", "2502", "Check code", "Drain pump", 29);
  check(!!d && d.checks.some(function (c) { return /drain float switch works properly/.test(c); }) && d.checks.some(function (c) { return /Red-Black: Input 13V DC/.test(c); }), "TPEFYP-MA144A 2502 has the page 29 drain pump checks");
  has(id, "float switch", "Drain float switch (CN4F)", "Check method", "Drain float switch (CN4F)", 29);
  has(id, "fan", "DC fan motor (CNMF)", "Check method", "DC fan motor", 30);
  has(id, "thermistor", "Thermistor (TH21, TH22, TH23)", "Check method", "Thermistor", 26);
  ["TPEFYP048MA144A", "TPEFYP048MA144A".toLowerCase(), "PEFY-P48NMAU-E", "PEFY-P48NMAU-E3", "PEFY-P48NMAU"].forEach(function (m) {
    var r = L.matchModel(m); check(r.status === "match" && r.family.id === id, "model " + m + " matches TPEFYP-MA144A (" + r.status + (r.family ? ", " + r.family.id : "") + ")");
  });
  [["PUHY-P72TNU-A", "mitsubishi-citymulti-y"], ["PUMY-P48NKMU3", "mitsubishi-pumy"]].forEach(function (t) {
    var r = L.matchModel(t[0]); check(r.status === "match" && r.family.id === t[1], "model " + t[0] + " still matches " + t[1]);
  });
  [["2503", "Drain sensor (Thd) fault", 192], ["5102", "Pipe temperature sensor (TH22) fault (Indoor unit)", 215], ["5103", "Gas-side pipe temperature sensor (TH23) fault (Indoor unit)", 215],
   ["4116", "RPM error/Motor error", 199], ["5701", "Loose float switch connector", 222], ["5101", "Return air temperature sensor (TH21) fault (Indoor unit)", 215],
   ["4109", "Indoor unit fan operation error", 198], ["4114", "Indoor unit fan motor error", 199], ["2500", "Drain sensor submergence", 189], ["0404", "Indoor unit control-related errors", 183],
   ["6607", "No ACK error", 228], ["6846", "Start-up time over", 243]].forEach(function (t) {
    var es = one(id, t[0]) || [];
    var hit = es.filter(function (x) { return x.code === t[0]; })[0];
    check(!!hit && hit.name === t[1] && hit.page === t[2] && /HWE1823D, printed page chapter 7 - /.test(hit.note || ""), "TPEFYP-MA144A handbook code " + t[0] + " '" + t[1] + "' cites HWE1823D");
  });
  var d2 = (one(id, "2502") || []).filter(function (x) { return x.code === "2502"; })[0];
  check(!!d2 && d2.causes.some(function (c) { return /Stuck float switch/.test(c); }) && /chapter 7 - 16/.test(d2.note || ""), "TPEFYP-MA144A 2502 has the handbook float switch causes, chapter 7 - 16");
  check(!!f && /City Multi system service handbook/.test(f.codeNote) && /no full code table/.test(f.codeNote), "TPEFYP-MA144A list notes the codes come from the City Multi system handbook");
  check(!!f && !f.entries.some(function (x) { return /^(1102|1301|1302|1500|4121|5105|5106|5107|5201)$/.test(x.code); }), "TPEFYP-MA144A has no outdoor-unit-only codes");
})();

// Cleaver-Brooks CB / CB-LE packaged boiler: Startup Manual 750-00454-000, 1/2025
(function () {
  var id = "cleaver-brooks-cb-le";
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(!!f && f.entries.length === 124, "Cleaver-Brooks CB/CB-LE has 124 entries, 13 boiler plus 111 Honeywell (" + (f ? f.entries.length : 0) + ")");
  check(!!f && /cleaverbrooks\.sharepoint\.com/.test(f.source.url) && /750-00454-000/.test(f.source.name) && f.refrigerant === false && !f.startupList, "Cleaver-Brooks list cites the official Cleaver-Brooks manual, has no refrigerant line, and has no start-up link");
  check(!!f && f.brand === "Cleaver-Brooks" && /RM7800L1012/.test(f.modelNote) && /S7800A1001/.test(f.modelNote) && /ST7800A1039/.test(f.modelNote) && !/unknown/i.test(f.codeNote + f.modelNote), "Cleaver-Brooks list names the RM7800L1012, S7800A1001 and ST7800A1039 burner control and does not call it unknown");
  check(!!f && f.relatedList === "honeywell-7800", "Cleaver-Brooks list links to the Honeywell 7800 Series card");
  check(!!f && f.entries.filter(function (x) { return x.source && /65-0090-6/.test(x.source.name); }).length === 111, "Cleaver-Brooks Honeywell entries cite Honeywell 65-0090-6");
  check(!!f && f.entries.every(function (x) { return x.pageLabel && (x.checks.length || x.causes.length || x.note || x.meaning); }), "Cleaver-Brooks every entry cites a page");
  has(id, "28", "Fault 28", "Lockout fault (S7800 KDM)", "Pilot Flame Fail", 18);
  has(id, "Fault 28", "Fault 28", "Lockout fault (S7800 KDM)", "Pilot Flame Fail", 18);
  has(id, "Burner does not start", "Burner does not start", "Troubleshooting chart problem", "Burner does not start", 111);
  has(id, "No ignition", "No ignition", "Troubleshooting chart problem", "No ignition", 111);
  has(id, "Loss of flame", "Loss of flame", "Lockout and shutdown behavior", "Loss of flame", 99);
  ["CB", "CB-LE", "CBLE", "CB-LE-300"].forEach(function (mm) {
    var r = L.matchModel(mm); check(r.status === "match" && r.family.id === id, "model " + mm + " matches Cleaver-Brooks CB/CB-LE (" + r.status + (r.family ? ", " + r.family.id : "") + ")");
  });
})();

// Honeywell 7800 Series burner control diagnostics
(function () {
  var id = "honeywell-7800";
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(!!f && f.entries.length === 127, "Honeywell 7800 has 127 entries (" + (f ? f.entries.length : 0) + ")");
  check(!!f && f.brand === "Honeywell" && /65-0090-6/.test(f.source.name) && f.refrigerant === false && !f.startupList, "Honeywell 7800 cites the S7800A KDM product data and has no refrigerant line");
  check(!!f && f.relatedList === "cleaver-brooks-cb-le", "Honeywell 7800 links to the Cleaver-Brooks CB / CB-LE card");
  check(!!f && f.entries.filter(function (x) { return x.kind === "Relay module model"; }).length === 9, "Honeywell 7800 has 9 relay module model entries");
  check(!!f && f.entries.filter(function (x) { return x.kind === "Lockout fault (S7800 KDM)"; }).length === 89, "Honeywell 7800 has 89 lockout fault entries");
  check(!!f && f.entries.filter(function (x) { return x.kind === "Hold or status message (S7800 KDM)"; }).length === 22, "Honeywell 7800 has 22 hold and status message entries");
  check(!!f && f.entries.every(function (x) { return x.source && /^https:\/\/prod-edam\.honeywell\.com\//.test(x.source.url) && x.page > 0; }), "Honeywell 7800 every entry cites an official Honeywell document and page");
  has(id, "28", "Fault 28", "Lockout fault (S7800 KDM)", "Pilot Flame Fail", 18);
  has(id, "120", "Fault 112-126", "Lockout fault (S7800 KDM)", "Call Service", 24);
  has(id, "RM7800L1012", "RM7800 / RM7840", "Relay module model", "RM7800E,G,L,M; RM7840E,G,L,M relay modules", 1);
  has(id, "ST7800A1039", "ST7800A1039", "Purge card", "ST7800A1039 purge timer, 30 seconds", 2);
  ["RM7800L1012", "S7800A1001", "ST7800A1039", "RM7897A1002", "RM7838B1013", "EC7820A1026", "RM7850A1001"].forEach(function (mm) {
    var r = L.matchModel(mm); check(r.status === "match" && r.family.id === id, "model " + mm + " matches Honeywell 7800 (" + r.status + (r.family ? ", " + r.family.id : "") + ")");
  });
  ["CB", "CB-LE"].forEach(function (mm) {
    var r = L.matchModel(mm); check(r.status === "match" && r.family.id === "cleaver-brooks-cb-le", "model " + mm + " still matches Cleaver-Brooks (" + r.status + (r.family ? ", " + r.family.id : "") + ")");
  });
})();

// Yaskawa HV600 Narrow Bypass TOEPYAIH6B01 and Enclosed Bypass TOEPYAIH6B03
(function () {
  var id = "yaskawa-hv600-bypass";
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(!!f && f.entries.length === 260, "HV600 bypass list has 260 entries (" + (f ? f.entries.length : "missing") + ")");
  var es = one(id, "AL02") || [];
  var a = es[0];
  check(es.length === 1 && a.code === "AL02" && a.kind === "Alarm" && a.name === "Interlock Open" && a.page === 94 &&
    a.causes.length === 1 && a.causes[0] === "The digital input set to interlock is open" &&
    a.checks.length === 1 && a.checks[0] === "Make sure that the damper is functioning correctly. The damper could be opening and the switch could be open.",
    "HV600 bypass AL02 Interlock Open, alarm, page 94, cause and damper check from the manual");
  has(id, "FB02", "FB02", "System Fault", "Wait For Interlock Timeout", 83);
  has(id, "INTLK", "INTLK", "Alarm", "BAS Interlock", 98);
  has(id, "SAFE", "SAFE", "Alarm", "Safety Open", 101);
  check((one(id, "bUS") || []).length === 2, "HV600 bypass bUS returns the drive fault and the alarm");
  check((one(id, "CE") || []).length === 3, "HV600 bypass CE returns the drive fault and both alarms");
  has(id, "PE2", "PE1 / PE2", "Drive Fault", "PLC Faults", 92);
  has(id, "oPE01", "oPE01", "Parameter Setting Error", "Drive Capacity Setting Error", 102);
  has(id, "Er-03", "Er-03", "An Auto-Tuning Error", "OFF Button was Pressed", 105);
  has(id, "CPyE", "CPyE", "Backup Function Runtime Error", "Error Writing Data", 107);
  has(id, "dEv", "dEv", "Drive Fault", "Speed Deviation", 82);
  has(id, "L24v", "L24v", "Minor fault / alarm", "Loss of External Power 24 Supply", 98);
  ["HV600", "H6BP", "H6B1", "H6BPD024", "H6B1A0046"].forEach(function (mm) {
    var r = L.matchModel(mm); check(r.status === "match" && r.family.id === id, "model " + mm + " matches HV600 bypass (" + r.status + (r.family ? ", " + r.family.id : "") + ")");
  });
  var z = L.matchModel("CIMR-ZU4A0011"); check(z.status === "match" && z.family.id === "yaskawa-z1000", "Z1000 model still matches Z1000");
})();

// Trane CGAM air-cooled scroll chiller CG-SVX17F-EN (October 2012), CH530 controls with DynaView
(function () {
  var id = "trane-cgam";
  var f = L.families().filter(function (x) { return x.id === id; })[0];
  check(!!f && f.entries.length === 135, "Trane CGAM list has 135 entries (" + (f ? f.entries.length : "missing") + ")");
  check(!!f && f.label === "Trane CGAM Air-Cooled Scroll Chiller", "Trane CGAM label");
  check(!!f && /CG-SVX17F-EN/.test(f.source.name) && /^https:\/\/www\.trane\.com\//.test(f.source.url), "Trane CGAM source is CG-SVX17F-EN on trane.com");
  has(id, "Emergency Stop", "Emergency Stop", "Immediate, Latch", "Emergency Stop", 140);
  has(id, "Compressor Fault", "Compressor Fault", "Immediate, NonLatch", "Compressor Fault", 140);
  has(id, "Evaporator Water Flow Lost", "Evaporator Water Flow Lost", null, "Evaporator Water Flow Lost", 140);
  has(id, "Evap Water Flow Lost", "Evaporator Water Flow Lost", null, "Evaporator Water Flow Lost", 140);
  has(id, "Phase Protection Fault", "Phase Protection Fault", "Immediate, NonLatch", "Phase Protection Fault", 145);
  has(id, "Low Pressure Cutout", "Low Pressure Cutout", "Immediate, Latch", "Low Pressure Cutout", 144);
  has(id, "High Pressure Cutout", "High Pressure Cutout", "Immediate, Latch", "High Pressure Cutout", 142);
  has(id, "Suction Pressure Xdcr", "Suction Pressure Transducer", null, "Suction Pressure Transducer", 146);
  has(id, "Comm: Evap Water Flow Sw", "Comm Loss: Evaporator Water Flow Switch", null, "Comm Loss: Evaporator Water Flow Switch", 148);
  has(id, "Excessive Loss of Comm", "Excessive Loss of Comm", null, "Excessive Loss of Comm", 149);
  has(id, "Err3: CRC Failure", "App Present. Running Selftest", "Boot message", "Err3: CRC Failure", 150);
  var es = one(id, "Emergency Stop")[0];
  check(es.causes[0] === "Emergency Stop input is open." && /Reset level: Local/.test(es.note), "CGAM Emergency Stop criteria and Local reset from p140");
  ["CGAM", "CGAM130", "CGAM130A2", "cgam 130"].forEach(function (mm) {
    var r = L.matchModel(mm); check(r.status === "match" && r.family.id === id, "model " + mm + " matches Trane CGAM (" + r.status + (r.family ? ", " + r.family.id : "") + ")");
  });
  var y = L.matchModel("YZJ"); check(y.status === "match" && y.family.id === "trane-symbio-700-precedent", "YZJ still matches Symbio 700 Precedent");
})();

// Partial lookup and clickable code lists (Dec 20)
(function () {
  var id = "trane-cgam";
  var want = ["Evaporator Water Flow Lost", "Evaporator Water Flow Lost \u2013 Pump 1", "Evaporator Water Flow Lost \u2013 Pump 2", "Evaporator Water Flow Lost Lockout",
    "Evaporator Water Flow Overdue", "Evaporator Water Flow Overdue \u2013 Pump 1", "Evaporator Water Flow Overdue \u2013 Pump 2", "Evaporator Water Flow Too Low", "Comm Loss: Evaporator Water Flow Switch"];
  ["EVAPORATOR WATER FLOW", "evaporator water flow", "Evap. Water-Flow"].forEach(function (q) {
    var r = L.lookup(id, q);
    var got = r.ok ? r.entries.map(function (e) { return e.code; }) : [];
    check(r.ok && r.partial === true && want.every(function (w) { return got.indexOf(w) !== -1; }) && got.length === want.length,
      "CGAM partial '" + q + "' returns the " + want.length + " Evaporator Water Flow entries (got " + got.length + ": " + got.join(" | ") + ")");
  });
  var ex = L.lookup(id, "Evaporator Water Flow Lost");
  check(ex.ok && !ex.partial && ex.entries.length === 1 && ex.entries[0].code === "Evaporator Water Flow Lost", "CGAM exact 'Evaporator Water Flow Lost' still returns only the exact entry");
  var al = L.lookup(id, "Evap Water Flow Lost");
  check(al.ok && !al.partial && al.entries.every(function (e) { return /^Evaporator Water Flow Lost/.test(e.code); }), "CGAM alias 'Evap Water Flow Lost' still returns its exact entries, not partial ones");
  var em = L.lookup(id, "emergency");
  check(em.ok && em.partial && em.entries.length === 2 && em.entries[0].code === "Emergency Stop", "CGAM partial 'emergency' puts Emergency Stop (starts with it) first");
  var nf = L.lookup(id, "zzzz qqqq");
  check(!nf.ok && nf.message === NL, "CGAM partial with no match keeps the not in the library message");
  var one1 = L.lookup(id, "E");
  check(!one1.ok, "CGAM one-character query does not partial match");

  // Other products
  var m = L.lookup("mitsubishi-citymulti-y", "660");
  check(m.ok && m.partial && m.entries.length > 1 && m.entries.every(function (e) { return String(e.code).indexOf("660") === 0; }), "Mitsubishi Y partial '660' returns the 660x codes");
  var sv = L.lookup("carrier-systemvu-lc", "f01");
  check(sv.ok && sv.partial && sv.entries.length > 1, "SystemVu partial 'f01' returns several F01x codes");
  var yk = L.lookup("yaskawa-z1000", "oV");
  check(yk.ok && !yk.partial && yk.entries.length === 2, "Yaskawa exact 'oV' is unchanged and not treated as partial");
  check(!L.lookup("lennox-prodigy-m3", "2").ok && !L.lookup("danfoss-fc102", "35").ok, "short numeric codes with no exact match are still not in the library");
  var d3 = L.lookup("mitsubishi-pumy", "0403");
  check(d3.ok && !d3.partial, "Mitsubishi exact 0403 is unchanged");

  // Clickable lists
  var fp = rd("faultcodes/index.html");
  var cl = fp.slice(fp.indexOf("function codeListHtml"), fp.indexOf("var allcodes"));
  check(/<button type=.+button.+ class=.+codepick./.test(cl) && /data-index=/.test(cl), "code lists render each fault as a button");
  check(fp.indexOf('document.addEventListener("click"') !== -1 && /function openListed\(btn\)/.test(fp) && fp.indexOf("out.innerHTML = renderEntry(f, e);") !== -1, "tapping a listed fault shows that entry with the normal result rendering");
  check(/\.codelist \.codepick[^{]*\{[^}]*text-decoration: underline/.test(fp), "listed faults look like links");
  check(/res\.scrollIntoView/.test(fp), "opened list entry scrolls into view when off screen");
  check(fp.indexOf('r.partial') !== -1, "partial results show a match note");
})();

// Collapsed "Other manuals" section on the product cards (extra sources saved in the data)
(function () {
  var fp = rd("faultcodes/index.html");
  var withExtras = L.families().filter(function (f) { return Array.isArray(f.sources) && f.sources.length; }).map(function (f) { return f.id; }).sort();
  check(withExtras.join(",") === "mitsubishi-tpefy-ma144a,yaskawa-hv600-bypass", "products with extra sources: " + withExtras.join(", "));
  L.families().forEach(function (f) {
    (f.sources || []).forEach(function (s) { check(/^https:\/\//.test(s.url) && s.name && s.name.length > 5, f.id + " extra source has its own label and https link: " + s.name); });
  });
  var tp = L.families().filter(function (f) { return f.id === "mitsubishi-tpefy-ma144a"; })[0];
  var hv = L.families().filter(function (f) { return f.id === "yaskawa-hv600-bypass"; })[0];
  check(tp.sources.length === 3 && tp.sources.every(function (s) { return s.url !== tp.source.url; }), "TPEFYP-MA144A has 3 extra manuals, none repeating the main link");
  check(hv.sources.length === 1 && hv.sources[0].url !== hv.source.url, "HV600 bypass has 1 extra manual, not repeating the main link");

  var fnStart = fp.indexOf("  function extraSources(f)");
  var fnEnd = fp.indexOf("  document.getElementById(\"families\").innerHTML");
  check(fnStart !== -1 && fnEnd > fnStart, "page defines the Other manuals helpers");
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var html = new Function("esc", fp.slice(fnStart, fnEnd) + "; return otherManualsHtml;")(esc);
  var h = html(tp);
  check(/^<details class="otherm"><summary>Other manuals \(3\)<\/summary>/.test(h), "TPEFYP-MA144A shows Other manuals (3)");
  check(!/<details[^>]*\sopen/.test(h), "Other manuals is closed by default");
  tp.sources.forEach(function (s) { check(h.indexOf('href="' + esc(s.url) + '"') !== -1 && h.indexOf(">" + esc(s.name) + "</a>") !== -1, "TPEFYP-MA144A lists " + s.name + " with its own link"); });
  var h2 = html(hv);
  check(h2.indexOf("<summary>Other manuals (1)</summary>") !== -1 && h2.indexOf(esc(hv.sources[0].name)) !== -1, "HV600 bypass shows Other manuals (1) with its label");
  L.families().filter(function (f) { return !f.sources || !f.sources.length; }).forEach(function (f) { check(html(f) === "", f.id + " shows no Other manuals section"); });
  var dup = { source: { name: "Main", url: "https://example.com/a.pdf" }, sources: [{ name: "Main again", url: "https://example.com/a.pdf" }, { name: "Extra", url: "https://example.com/b.pdf" }, { name: "Extra copy", url: "https://example.com/b.pdf" }, { name: "No link" }] };
  var hd = html(dup);
  check(hd.indexOf("<summary>Other manuals (1)</summary>") !== -1 && hd.indexOf("a.pdf") === -1 && hd.indexOf("No link") === -1 && hd.indexOf("Extra copy") === -1, "entries repeating the main link, repeats, and entries without a link are left out");
  check(html({ source: { name: "Main", url: "https://example.com/a.pdf" }, sources: [{ name: "Main again", url: "https://example.com/a.pdf" }] }) === "", "a product whose only extra repeats the main link shows nothing");
  var card = fp.slice(fp.indexOf('document.getElementById("families").innerHTML'));
  check(card.indexOf('esc(f.source.name) + "</a></p>" +\n      otherManualsHtml(f) +') !== -1, "Other manuals renders right under the product's main Source link");
  check(/\.brand \.otherm summary \{[^}]*color: #14324f/.test(fp) && /details summary \{ cursor: pointer/.test(fp), "Other manuals uses the page's details and summary style");
  check(rd("sw-ref.js").indexOf('var VERSION = "accutemp-ref-v40";') !== -1, "offline cache version is accutemp-ref-v40");
})();

console.log(fails ? fails + " FAILED" : "ALL PASSED");
process.exit(fails ? 1 : 0);
