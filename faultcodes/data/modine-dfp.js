/* Modine DFG/DFP duct furnace troubleshooting. Transcribed from the manual named in source. */
(function (root) {
  function e(code, kind, name, meaning, causes, checks, page, section, extra) {
    var o = { code: code, codes: [code], kind: kind, name: name, meaning: meaning, causes: causes, checks: checks, page: page, pageLabel: String(page), section: section };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var T = "Table 20.1 - Troubleshooting";
  var fam = {
    id: "modine-dfp",
    startupList: "modine-dfp",
    brand: "Modine",
    family: "DFP indoor power-vented gas-fired duct furnace, troubleshooting",
    label: "Modine DFP Duct Furnace",
    modelPrefixes: ["DFP"],
    modelNote: "Modine DFP200AFRNN14A1 indoor power-vented duct furnace. This unit has no fault code display. The entries are the Trouble rows from Table 20.1 - Troubleshooting and the Automatic Reset High Limit note in the Modine installation and service manual 5-564.4. Type the problem, like Pilot does not light or Not Enough Heat. The blocked vent safety switch flowchart on page 22 is for gravity-vented DFG units (Model Digit 3=G) only and is not listed.",
    source: {
      name: "Modine Installation and Service Manual, Gas-Fired Indoor Gravity and Power Vented Duct Furnaces, Models DFG and DFP, 5-564.4, May 2021, Service & Troubleshooting",
      url: "https://modine.worksmartsuite.com/PORTAL/io_modules/IOGETIMAGE.php?type=stream&filename=5-564.pdf",
      note: "Official Modine literature link from the Modine DFP product page. Page numbers are the printed manual pages."
    },
    refrigerant: false,
    entries: [
      e("Power Exhauster Motor will not start", "Troubleshooting chart problem", "Power Exhauster Motor will not start (Model Digit 3=P only)", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Power supply is off.",
        "2. No 24V power to thermostat.",
        "3. Thermostat malfunction.",
        "4. Defective power exhauster relay.",
        "5. Defective power exhauster motor."
      ], [
        "1. Turn on main power.",
        "2. Check control transformer.",
        "3. Check/replace thermostat.",
        "4. Replace power exhauster relay.",
        "5. Replace power exhauster motor."
      ], 20, T),
      e("Pilot does not light/stay lit", "Troubleshooting chart problem", "Pilot does not light/stay lit", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Main gas is off.",
        "2. Power supply is off.",
        "3. Air in gas line.",
        "4. Dirt in pilot orifice.",
        "5. Gas pressure out of proper range.",
        "6. Pilot valve does not open. a. Defective ignition controller. b. Defective gas valve.",
        "7. No spark at ignitor. a. Loose wire connections. b. Pilot sensor is grounded. c. Defective ignition controller.",
        "8. Safety device has cut power.",
        "9. Excessive drafts.",
        "10. Pilot orifice fitting leak."
      ], [
        "1. Open manual gas valve.",
        "2. Turn on main power.",
        "3. Purge gas line.",
        "4. Check for plugged pilot orifice and clean with compressed air if necessary.",
        "5. Adjust to a maximum of 14\" W.C. Minimum for Natural Gas - 6\" W.C. Minimum for Propane Gas - 11\" W.C.",
        "6. Check wiring for 24 volts to valve. a. Replace ignition controller. b. Replace gas valve.",
        "7. a. Check all ignition controller wiring. b. Replace sensor if cracked or worn. c. Replace ignition controller.",
        "8. Check all safety devices (High limit, air flow proving switch, differential pressure switch, gas pressure switches, etc.) Determine and correct problem. Reset if necessary.",
        "9. Find source and re-direct airflow away from unit.",
        "10. Tighten pilot orifice. Flame impingment on pilot sensor may cause pilot sensor to become inoperative."
      ], 20, T),
      e("Main burners do not light (Pilot is lit)", "Troubleshooting chart problem", "Main burners do not light (Pilot is lit)", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Defective valve.",
        "2. Loose wiring.",
        "3. Defective pilot sensor.",
        "4. Defective ignition controller.",
        "5. Improper thermostat wiring."
      ], [
        "1. Replace valve.",
        "2. Check wiring to gas valve.",
        "3. Replace pilot sensor.",
        "4. Replace ignition controller.",
        "5. Verify wiring compared to wiring diagram."
      ], 20, T, { note: "Cause 6, Blocked vent safety switch tripped, is for Model Digit 3=G only." }),
      e("Lifting Flames", "Troubleshooting chart problem", "Lifting Flames (See Figure 21.1)", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Too much primary air.",
        "2. Main pressure set too high.",
        "3. Orifice too large."
      ], [
        "1. Reduce primary air.",
        "2. Adjust to a maximum of 14\" W.C.",
        "3. Check orifice size with those listed on the serial plate."
      ], 20, T),
      e("Yellow Tipping", "Troubleshooting chart problem", "Yellow Tipping (With propane gas, some yellow tipping is always present.)", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Insufficient primary air.",
        "2. Dirty orifice.",
        "3. Misaligned orifice."
      ], [
        "1. Increase primary air.",
        "2. Check orifices and clean with compressed air if necessary.",
        "3. Check manifold, replace if necessary."
      ], 20, T),
      e("Flashback", "Troubleshooting chart problem", "Flashback", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Too much primary air.",
        "2. Main pressure set too high.",
        "3. Orifice too large."
      ], [
        "1. Reduce primary air.",
        "2. Adjust to a maximim of 14\" W.C.",
        "3. Check orifice size with those listed on the serial plate."
      ], 20, T),
      e("Floating Flames", "Troubleshooting chart problem", "Floating Flames (See Figure 21.2)", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Insufficient primary air.",
        "2. Main pressure set too high.",
        "3. Orifice too large.",
        "4. Blocked vent."
      ], [
        "1. Increase primary air.",
        "2. Adjust to a maximum of 14\" W.C.",
        "3. Check orifice size with those listed on the serial plate.",
        "4. Clean/correct venting system."
      ], 20, T),
      e("Flame Rollout", "Troubleshooting chart problem", "Flame Rollout (See Figure 21.3)", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Main pressure set too high.",
        "2. Orifice too large.",
        "3. Blocked vent."
      ], [
        "1. Adjust to a maximum of 14\" W.C.",
        "2. Check orifice size with those listed on the serial plate.",
        "3. Clean/correct venting system."
      ], 20, T),
      e("Not Enough Heat", "Troubleshooting chart problem", "Not Enough Heat", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Unit cycling on high limit. a. Obstructions/leaks in duct system. b. Main pressure set too high. c. Blower motor not energized. d. Loose belt e. Blower speed too low. f. Blocked/damaged venting system. g. Air distribution baffle removed (high temperature rise units only). h. Defective high limit switch.",
        "2. Main pressure set too low.",
        "3. Too much outside air.",
        "4. Thermostat malfunction.",
        "5. Gas controls wired incorrectly.",
        "6. Unit undersized."
      ], [
        "1. a. Clean/correct duct system. b. Adjust to a maximum of 14\" W.C. c. Check/correct to insure blower motor operates within 45 seconds of when gas controls are energized. d. Adjust belt tension. e. Check/correct blower drive settings for proper rpm. f. Check/correct venting system. g. Replace air distribution baffle. h. Replace high limit switch.",
        "2. Adjust main gas pressure. Minimum for Natural Gas - 6\" W.C. Minimum for Propane Gas - 11\" W.C.",
        "3. Adjust outside air damper to decrease outside air percentage (if possible).",
        "4. Check/replace thermostat.",
        "5. Check unit wiring against the wiring diagram.",
        "6. Check design conditions. If unit is undersized, an additional unit(s) or other heat source must be added."
      ], 21, T),
      e("Too Much Heat", "Troubleshooting chart problem", "Too Much Heat", "Problem from Table 20.1 - Troubleshooting.", [
        "1. Thermostat malfunction.",
        "2. Gas controls do not shut-off. a. Gas controls wired incorrectly. b. Short circuit.",
        "3. Main gas pressure set too high.",
        "4. Defective gas valve."
      ], [
        "1. Check/replace thermostat.",
        "2. a. Check unit wiring against the wiring diagram. b. Check for loose or worn wires.",
        "3. Adjust to a maximum of 14\" W.C.",
        "4. Replace gas valve."
      ], 21, T),
      e("Automatic Reset High Limit", "Safety limit", "Automatic Reset High Limit", "The duct furnace comes standard with an automatic reset high limit switch that will shut-off the gas should the discharge air temperature become excessive.", [
        "See Figure 14.1, indicator p for the location of either the standard automatic or optional manual reset high limit switch."
      ], [
        "The switch should operate only when something is seriously wrong with the unit operation. Anytime the switch operates, correct the difficulty immediately or serious damage may result.",
        "If the switch cuts off the gas supply during normal operation, refer to the \"Not Enough Heat\" section of Service & Troubleshooting."
      ], 21, "Service & Troubleshooting")
    ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
