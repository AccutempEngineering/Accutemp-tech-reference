/* Cleaver-Brooks CB / CB-LE packaged firetube boiler troubleshooting. Transcribed from the manual named in source. */
(function (root) {
  function e(code, kind, name, meaning, causes, checks, page, pageLabel, section, extra) {
    var o = { code: code, codes: [code], kind: kind, name: name, meaning: meaning, causes: causes, checks: checks, page: page, pageLabel: pageLabel, section: section };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var SO = "4.1 Sequence of Operation";
  var FL = "4.2 Flame Loss Sequence";
  var TC = "4.11 Troubleshooting, Troubleshooting Chart";
  var fam = {
    id: "cleaver-brooks-cb-le",
    brand: "Cleaver-Brooks",
    family: "CB / CB-LE packaged firetube boiler, 250-350 hp, troubleshooting",
    label: "Cleaver-Brooks CB / CB-LE Boiler",
    modelPrefixes: ["CB", "CBLE"],
    modelNote: "Cleaver-Brooks Model CB / CB-LE packaged boiler, 250-350 hp. This boiler has no fault code list in its manual. The entries are the lockout and shutdown behavior from 4.1 Sequence of Operation and 4.2 Flame Loss Sequence, the shutdown light behavior from 4.9.1 Operating, and the Troubleshooting Chart in 4.11 Troubleshooting. Type the problem, like Burner does not start or No ignition. Burner control: a Honeywell 7800 Series relay module with the Keyboard Display Module (KDM) on top (SCROLL, MODE and SAVE buttons, POWER, PILOT, FLAME, MAIN and ALARM LEDs, and a RUN/TEST switch). The exact RM model number is not confirmed. The Startup Manual refers to the flame safeguard manual (CB780E or CB120E) for specifics and suggested remedies.",
    source: {
      name: "Cleaver-Brooks Package Firetube Boilers Startup Manual, 750-00454-000, 1/2025",
      url: "https://cleaverbrooks.sharepoint.com/:b:/s/ReferenceCenter/EdTZvfzsbIRLnJF_zJmIxfgB7FR9OyWB8W91eThITLxPUg?e=NFAL3h",
      note: "Official Cleaver-Brooks Reference Center link from the cleaverbrooks.com CB-LE product page (Firetube Startup Manual). Covers CBLE 50-800 horsepower. Page numbers are PDF pages; the printed page is shown after them."
    },
    refrigerant: false,
    codeNote: "Honeywell 7800 Series lockout and hold fault codes are not listed yet. The burner control is a Honeywell 7800 Series relay module with a Keyboard Display Module; the exact RM model is not confirmed. Read the fault on the KDM and refer to the 7800 Series Keyboard Display Module manual or the Cleaver-Brooks CB780E manual (750-234).",
    entries: [
      e("Running interlock safety shutdown", "Lockout and shutdown behavior", "Running interlock circuit not closed", "The controls wired into the Running Interlock circuit must be closed within 10 seconds after the start sequence. In the event any of the controls are not closed at this time, or if they subsequently open, the boiler will go into a safety shutdown.", [
        "Running Interlock Circuit: Blower motor starter interlock (BMSI); Combustion air proving switch (CAPS); Atomizing air proving switch (AAPS) - if provided."
      ], [], 97, "4-3", SO + ", 4.1.1 Pre-Purge Cycle"),
      e("Flame sensed during pre-purge", "Lockout and shutdown behavior", "Flame or flame simulating condition during pre-purge", "NOTE: The ignition trial cannot be started if flame or a flame simulating condition is sensed during the pre-purge period. A safety shutdown will occur if flame is sensed at this time.", [], [], 97, "4-3", SO + ", 4.1.2 Ignition Cycle"),
      e("Safety lockout", "Lockout and shutdown behavior", "Lockout following a safety shutdown", "The program relay will recycle automatically each time the operating control closes, or after a power failure. It will lock out following a safety shutdown caused by failure to ignite the pilot or the main flame, or by loss of flame. Lockout will also occur if flame or flame simulating condition occurs during the pre-purge period.", [], [
        "The lockout switch must be manually reset following a safety shutdown. The cause for loss of flame or any unusual condition should be investigated and corrected before attempting to restart.",
        "The program relay has the capability to self-diagnose and to display a code or message that indicates the failure condition. Refer to the control manual for specifics and suggested remedies.",
        "Caution: Do not attempt to circumvent any of the boiler safety features. Doing so could result in unsafe operating conditions or damage to the equipment."
      ], 98, "4-4", FL, { note: "The lockout reset and self-diagnose text is on printed page 4-5." }),
      e("No pilot flame", "Lockout and shutdown behavior", "No pilot flame", "The pilot flame must be ignited and proven within a 10-second period after the ignition cycle begins. If not proven within this period, the main fuel valve circuit will not be powered and the fuel valve(s) will not be energized. The ignition circuit is immediately de-energized and the pilot valve closes, the reset switch lights and lockout occurs immediately. The blower motor will continue to operate.", [], [
        "The flame failure light and the alarm bell (optional) are energized 10 seconds later.",
        "The blower motor will be de-energized. The lockout switch must be manually reset before operation can be resumed."
      ], 99, "4-5", FL),
      e("Pilot but no main flame", "Lockout and shutdown behavior", "Pilot but no main flame", "When the pilot flame is proven, the main fuel valve circuit is energized. Depending upon the length of the trial-for-ignition period, the pilot flame will be extinguished 10 or 15 seconds later. The flame detecting circuit will respond to de-energize the main fuel valve circuit within 2 to 4 seconds to stop the flow of fuel. The reset switch lights and lockout occurs immediately. The blower motor will continue to operate.", [], [
        "The flame failure light and alarm bell (optional) are energized 10 seconds later.",
        "The blower motor will be de-energized. The lockout switch must be manually reset before operation can be resumed.",
        "NOTE: Depending upon the requirements of the regulatory body, insurer, or fuel being burned, either the 10 or 15 second pilot ignition terminal may be used. Both provide the same function but differ in time interval allowed for proving main flame ignition. Refer to the boiler wiring diagram."
      ], 99, "4-5", FL, { note: "The pilot ignition terminal note is on printed page 4-4." }),
      e("Loss of flame", "Lockout and shutdown behavior", "Loss of flame", "If a flame outage occurs during normal operation and/or the flame is no longer sensed by the detector, the flame relay will trip within 2 to 4 seconds to de-energize the fuel valve circuit and shut off the fuel flow. The reset switch lights and lockout occurs immediately. The blower motor continues operation. The flame failure light and alarm bell (optional) are energized 10 seconds later.", [], [
        "The blower motor will be de-energized. The lockout switch must be manually reset before operation can be resumed."
      ], 99, "4-5", FL),
      e("Normal shutdown", "Lockout and shutdown behavior", "Normal shutdown by operating limit or burner switch", "When the burner is shut down normally, by either the operating limit control or by manually switching the burner off, the load demand light will turn off.", [], [], 107, "4-13", "4.9.1 Operating"),
      e("Shutdown through flame failure", "Lockout and shutdown behavior", "Shutdown through flame failure", "Shutdown through flame failure will actuate the flame failure light (and alarm, if so equipped) and the load demand light will remain lit. The cause of this type of shutdown will have to be located, investigated, and corrected before operation can be resumed.", [], [], 107, "4-13", "4.9.1 Operating"),

      e("Burner does not start", "Troubleshooting chart problem", "Burner does not start", "Problem from the Troubleshooting Chart.", [
        "1. No voltage at program relay power input terminals. A. Main disconnect switch open. B. Blown control circuit fuse. C. Loose or broken electrical connection.",
        "2. Program relay safety switch requires resetting.",
        "3. Limit circuit not completed - no voltage at end of limit circuit program relay terminal. A. Pressure or temperature is above setting of operation control. (Load demand light will not glow.) B. Water below required level. 1) Low-water light (and alarm horn) should indicate this condition. 2) Check manual reset button (if provided) on low-water control. C. Fuel pressure must be within settings of low pressure and high pressure switches. D. Oil fired unit - burner gun must be in full forward position to close oil drawer switch.",
        "4. Fuel valve interlock circuit not completed. A. Fuel valve auxiliary switch not closed. B. Oil firing - FGR linkage proximity switch not met."
      ], [], 111, "4-17", TC),
      e("No ignition", "Troubleshooting chart problem", "No ignition", "Problem from the Troubleshooting Chart.", [
        "1. Lack of spark. A. Electrode grounded or porcelain cracked. B. Improper electrode setting. C. Loose terminal on ignition cable - or cable shorted. D. Inoperative ignition transformer. E. Insufficient or no voltage at pilot ignition circuit terminal.",
        "2. Spark but no flame. A. Lack of fuel - no gas pressure, closed valve, empty tank, broken line, etc. B. Inoperative pilot solenoid. C. Insufficient or no voltage at pilot ignition circuit terminal. D. Too much air.",
        "3. Low-fire switch open in low-fire proving circuit. A. Damper motor not closed, slipped cam, defective switch. B. Damper jammed.",
        "4. Running interlock circuit not completed. A. Combustion or atomizing air proving switches defective or not properly set. B. Motor starter interlock contact not closed.",
        "5. Flame detector defective, sight tube obstructed, or lens dirty."
      ], [], 111, "4-17", TC),
      e("Pilot flame, but no main flame", "Troubleshooting chart problem", "Pilot flame, but no main flame", "Problem from the Troubleshooting Chart.", [
        "1. Insufficient pilot flame.",
        "2. Gas fired unit: A. Manual gas cock closed. B. Main gas valve inoperative. C. Gas pressure regulator inoperative.",
        "3. Oil fired unit: A. Oil supply cut off by obstruction, closed valve, or loss of suction. B. Supply pump inoperative. C. No fuel. D. Main oil valve inoperative. E. Check oil nozzle, gun, and lines.",
        "4. Flame detector defective, sight tube obstructed or lens dirty.",
        "5. Insufficient or no voltage at main fuel valve circuit terminal."
      ], [], 112, "4-18", TC),
      e("Burner stays in low-fire", "Troubleshooting chart problem", "Burner stays in low-fire", "Problem from the Troubleshooting Chart.", [
        "1. Pressure or temperature above modulating control setting.",
        "2. Manual-automatic switch in wrong position.",
        "3. Inoperative modulating motor.",
        "4. Defective modulating control.",
        "5. Binding or loose linkage, cams, setscrews, etc."
      ], [], 112, "4-18", TC),
      e("Shutdown occurs during firing", "Troubleshooting chart problem", "Shutdown occurs during firing", "Problem from the Troubleshooting Chart.", [
        "1. Loss or stoppage of fuel supply.",
        "2. Defective fuel valve, loose electrical connection.",
        "3. Flame detector weak or defective.",
        "4. Lens dirty or sight tube obstructed.",
        "5. If the programmer lockout switch has not tripped, check the limit circuit for an opened safety control.",
        "6. If the programmer lockout switch has tripped: A. Check fuel lines and valves. B. Check flame detector. C. Check for open circuit in running interlock circuit. D. The flame failure light is energized by ignition failure, main flame failure, inadequate flame signal, or open control in the running interlock circuit.",
        "7. Improper air/fuel ratio (lean fire): A. Slipping linkage. B. Damper stuck open. C. Fluctuating fuel supply: 1) Temporary obstruction in fuel line. 2) Temporary drop in gas pressure.",
        "8. Interlock device inoperative or defective."
      ], [], 112, "4-18", TC)
    ]
  };
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push(fam);
})(typeof window !== "undefined" ? window : globalThis);
