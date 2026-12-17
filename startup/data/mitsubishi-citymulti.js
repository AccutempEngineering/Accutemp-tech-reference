/* Start-up checklists. One file per handbook family, pushed onto root.STARTUP_LISTS.
   Step text is the manual's own wording. page = PDF page, pageLabel = printed page.
   Items: { t: text, k: "check" (default) | "info" (reference, no checkbox), page, pageLabel, notes: [], list: [] } */
(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];

// Shared pieces of the City Multi chapter 6 "Test Run" (6-1 to 6-4), worded per handbook.
var CM = {
  note2: [
    "Before inspecting the inside of the control box, turn off the power, leave the unit turned off for at least 10 minutes, and check that the voltage across pins 1 and 5 of connector RYPN has dropped to 20 VDC or less. (It takes approximately 10 minutes to discharge electricity after the power is turned off.)",
    "Control box houses high temperature parts. Be well careful even after turning off the power source.",
    "Disconnect the relay connectors (RYFAN 1 and RYFAN 2) on the outdoor unit fan before performing maintenance work. (Before connecting or disconnecting the connector, check that the outdoor unit fan is stopped and that the voltage across pins 1 and 5 of connector RYPN has dropped to 20 VDC or less. If the outdoor unit fan is turned by strong winds, the main circuit capacitor will be energized and poses an electric shock hazard. Refer to the wiring diagram name plate for details.",
    "To connect wiring to TB7, check that the voltage is 20 VDC or below.",
    "Reconnect the relay connectors (RYFAN 1 and RYFAN 2) on the outdoor unit fan after completion of maintenance work."
  ],
  boosterNotes: [
    "If the outdoor units are turned on first, the connection information for the refrigerant circuit may not be properly recognized.",
    "In case the outdoor units are turned on before the transmission booster is turned on, perform a power reset on the outdoor units after turning on the power booster."
  ],
  central: "When a power supply unit is connected to the transmission line for centralized control(*), perform a test run with the power supply unit being energized. Leave the power jumper connector on CN41 as it is (factory setting).",
  centralNote: "*Includes the cases where power is supplied to the transmission line from a system controller with a power-supply function",
  chars: [
    "1) During cooling operation, the amount of refrigerant in the accumulator is the smallest when all indoor units are in operation.",
    "2) During heating operation, the amount of refrigerant in the accumulator is the largest when all indoor units are in operation.",
    "3) General tendency of discharge temperature: Discharge temperature tends to rise when the system is short on refrigerant. Changing the amount of refrigerant in the system while there is refrigerant in the accumulator has little effect on the discharge temperature. The higher the pressure, the more likely it is for the discharge temperature to rise. The lower the pressure, the more likely it is for the discharge temperature to rise.",
    "4) When the amount of refrigerant in the system is adequate, the compressor shell temperature is 10 to 60°C [18 to 108°F] higher than the low pressure saturation temperature (Te).",
    "If the temperature difference between the compressor shell temperature and low pressure saturation temperature (Te) is smaller than 5°C [9°F], an overcharging of refrigerant is suspected."
  ],
  overUnder: [
    "Overcharged refrigerant: The system comes to an abnormal stop, displaying 1500 (overcharged refrigerant) on the controller.",
    "Insufficient refrigerant amount: The operating frequency does not reach the set frequency, and there is a problem with performance.",
    "Insufficient refrigerant amount: The system comes to an abnormal stop, displaying 1102 (abnormal discharge temperature) on the controller."
  ],
  caution1: "CAUTION: Do not release the extracted refrigerant into the air.",
  caution2: "CAUTION: Charge liquid refrigerant (as opposed to gaseous refrigerant) into the system. If gaseous refrigerant is charged into the system, the composition of the refrigerant in the cylinder will change and may result in performance loss."
};

// 6-4 table, turned into a list. R2 books add the clicking sound row.
function cmNormal(r2) {
  var rows = [
    ["The indoor unit does not start after starting cooling (heating) operation.", "\"Cooling (heating)\" icon blinks on the display.", "The unit cannot perform a heating (cooling) operation when other indoor units on the same refrigerant system, are performing a cooling (heating) operation."],
    ["The auto vane adjusts its position by itself.", "Normal display", "After an hour of cooling operation with the auto vane in the vertical position, the vane may automatically move into the horizontal position. Louver blades will automatically move into the horizontal position while the unit is in the defrost mode, pre-heating stand-by mode, or when the thermostat triggers unit off."],
    ["The fan speed changes during heating.", "Normal display", "Very Low fan speed when \"Thermo-OFF.\" Changes from Very Low to pre-set fan speed when \"Thermo-ON\" depending on pipe temperature."],
    ["The fan stops during heating operation.", "Defrost", "The fan remains stopped during defrost operation."],
    ["The fan keeps running after the unit has stopped.", "Unlit", "When the auxiliary heater is turned on, the fan operates for one minute after stopping to dissipate heat."],
    ["The fan speed does not reach the set speed when operation switch is turned on.", "STAND BY", "The fan operates at extra low speed for 5 minutes after it is turned on or until the pipe temperature reaches 35°C [95°F], then it operates at low speed for 2 minutes, and finally it operates at the set speed. (Pre-heating stand-by)"],
    ["When the main power is turned on, the display shown on the right appears on the indoor unit remote controller for 5 minutes.", "\"HO\" or \"PLEASE WAIT\" icons blink on the display.", "The system is starting up. Wait until the blinking display of \"HO\" or \"PLEASE WAIT\" go off."],
    ["The drain pump keeps running after the unit has stopped.", "Unlit", "The drain pump stays in operation for three minutes after the unit in the cooling mode is stopped."],
    ["The drain pump is running while the unit is stopped.", "Unlit", "When drain water is detected, the drain pump goes into operation even while the unit is stopped."],
    ["Indoor unit makes noise during cooling/heating changeover.", "Normal display", "This noise is made when the refrigerant circuit is reversed and is normal."],
    ["Sound of the refrigerant flow is heard from the indoor unit immediately after starting operation.", "Normal display", "This is caused by the transient instability of the refrigerant flow and is normal."],
    ["Warm air sometimes comes out of the indoor units that are not in the heating mode.", "Normal display", "This is due to the fact that the LEVs on some of the indoor units are kept slightly open to prevent the refrigerant in the indoor units that are not operating in the heating mode from liquefying and accumulating in the compressor. It is part of a normal operation."]
  ];
  if (r2) rows.push(["In a short while after the outdoor unit stops, the unit makes a clicking sound.", "No display", "After the unit stops and before the unit performs pressure equalization, the pressure difference temporarily becomes small and the check valve may vibrate and make a sound. This is temporary and does not imply a problem."]);
  return rows.map(function (r) { return "Symptom: " + r[0] + " Remote controller display: " + r[1] + " Cause: " + r[2]; });
}

/* Build a City Multi chapter 6 checklist.
   o: { id, family, label, prefixes, modelNote, source, r2, p: [pdf pages of ch 6-1 .. 6-7],
        insulNote4, step4notes, valves (text of the valve item) , valveNotes, n: item numbers {booster, power, central} } */
function cityMulti(o) {
  var p = o.p;
  function pg(i) { return { page: p[i], pageLabel: "chapter 6 - " + (p[i] - p[0] + 1) }; }
  function it(text, i, extra) { var s = { t: text, page: p[i], pageLabel: "chapter 6 - " + (p[i] - p[0] + 1) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
  var n = o.n;
  var readBefore = [
    it("(1) Check for refrigerant leak and loose cables and connectors.", 0),
    it("(2) When opening or closing the front panel of the control box, do not let it come into contact with any of the internal components.", 0, { notes: CM.note2 }),
    it("(3) Measure the insulation resistance between the power supply terminal block and the ground with a 500V megger and make sure it reads at least 1.0Mohm.", 0, { notes: [
      "Do not operate the unit if the insulation resistance is below 1.0Mohm.",
      "Do not apply megger voltage to the terminal block for transmission line. Doing so will damage the controller board.",
      "The insulation resistance between the power supply terminal block and the ground could go down to close to 1Mohm immediately after installation or when the power is kept off for an extended period of time because of the accumulation of refrigerant in the compressor.",
      o.insulNote4,
      "Do not measure the insulation resistance of the terminal block for transmission line for the unit remote controller."
    ] }),
    it("(4) When the power is turned on, the compressor or heater is energized even while the compressor is not operating.", 0, { k: "info", notes: o.step4notes })
  ];
  if (o.valves) readBefore.push(it(o.valves, 0, { notes: o.valveNotes }));
  readBefore.push(
    it("(" + (o.r2 ? 6 : 5) + ") Check the phase sequence and the voltage of the power supply.", 0, { notes: ["When the voltage is out of the ±10% range, or when the phase voltage difference is more than 2%, please discuss the countermeasure with the customer."] }),
    it("(" + n.booster + ") [When a transmission booster is connected] Turn on the transmission booster before turning on the outdoor units.", 0, { notes: CM.boosterNotes }),
    it("(" + n.power + ") Turn on the main power at least 12 hours before test run.", 0, { notes: ["Insufficient powering time may result in compressor damage."] }),
    it("(" + n.central + ") " + CM.central, 0, { notes: [CM.centralNote] })
  );

  var check632 = it("6-3-2 Checking the Refrigerant Charge during Operation: " + o.check632, 1, { list: [
    "Slightly undercharged refrigerant: Discharge temperature is high. (Normal discharge temperature is below " + o.dischT + ".)" + (o.star ? " *" : ""),
    "Slightly undercharged refrigerant: Low pressure is unusually low.",
    "Slightly undercharged refrigerant: Suction superheat is large. (Normal suction superheat is less than 20°C [36°F].)",
    "Slightly undercharged refrigerant: Compressor shell bottom temperature is high. (The difference between the compressor shell bottom temperature and low pressure saturation temperature (Te) is greater than 60°C [108°F].)",
    "Slightly overcharged refrigerant: Discharge superheat is small. (Normal discharge superheat is greater than 10°C [18°F].)",
    "Slightly overcharged refrigerant: Compressor shell bottom temperature is low. (The difference between the compressor shell bottom temperature and low pressure saturation temperature (Te) is less than 5°C [9°F].)"
  ] });
  if (o.star) check632.notes = ["*Evaluate the refrigerant amount using other criteria during the injection control."];

  var maxPages = o.maxPages; // array of [pdf, printed] covered by the max charge tables
  var maxText = "6-3-3 Maximum refrigerant charge: There is a limit to the amount of refrigerant that can be charged into a unit. Observe the maximum refrigerant charge in the table" + (maxPages.length > 1 ? "s" : "") + " on page " +
    maxPages.map(function (m) { return m[0] + " (printed chapter 6 - " + m[1] + ")"; }).join(" and page ") + ".";

  var adj = o.adjust.map(function (a) { var s = it(a.t, o.adjIdx === undefined ? 4 : o.adjIdx, a.x); if (a.at) { s.page = a.at[0]; s.pageLabel = "chapter 6 - " + a.at[1]; } return s; });

  root.STARTUP_LISTS.push({
    id: o.id,
    faultList: o.faultList,
    brand: "Mitsubishi Electric",
    family: o.family,
    label: o.label,
    modelPrefixes: o.prefixes,
    modelNote: o.modelNote,
    source: o.source,
    refrigerant: true,
    sections: [
      { title: "6-1 Read before Test Run", items: readBefore },
      { title: "6-2 Operation Characteristics and Refrigerant Charge", items: [
        it("6-2 Operation Characteristics and Refrigerant Charge: items of particular importance before attempting to adjust the refrigerant amount in a given system.", 1, { k: "info", list: CM.chars })
      ] },
      { title: "6-3 Evaluating and Adjusting Refrigerant Charge", items: [
        it("6-3-1 Refrigerant Overcharge and undercharge: Before attempting to adjust the amount of refrigerant in the system, thoroughly check the operating conditions of the system. Then, adjust the refrigerant amount by running the unit in the refrigerant amount adjust mode.", 1, { list: CM.overUnder }),
        check632,
        it(maxText, maxPages[0][1] - 1),
      ].concat(adj) },
      { title: "6-4 The Following Symptoms Are Normal", items: [
        it("6-4 The Following Symptoms Are Normal", p.length - 1, { k: "info", list: cmNormal(o.r2) })
      ] }
    ]
  });
}

var MLD = "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/";
function src(name, path) { return { name: name, url: MLD + path, note: "Mitsubishi Electric MyLinkDrive (USA). Page numbers are PDF pages; the printed page is shown as chapter 6 - N." }; }

var Y_STEP4 = [
  "Before turning on the power, disconnect all power supply wires from the compressor terminal block, and measure the insulation resistance of the compressor.",
  "Check the compressor for a ground fault. If the insulation resistance is 1.0 MΩ or below, connect all power supply wires to the compressor and turn on the power to the outdoor unit. (The liquid refrigerant in the compressor will evaporate by energizing the compressor or heater.)",
  "Make sure both the gas and liquid valves are fully opened.",
  "Be sure to tighten the cap."
];
var HP_STEP4 = [
  "Before turning on the power, disconnect all power supply wires from the compressor terminal block, and measure the insulation resistance of the compressor.",
  "Check the compressor for a ground fault. If the insulation resistance is 1.0 MΩ or below, connect all power supply wires to the compressor and turn on the power to the outdoor unit. (The liquid refrigerant in the compressor will evaporate by energizing the compressor or the heater.)",
  "Make sure both the gas and liquid valves are fully opened."
];
var R2_STEP4 = [
  "Before turning on the power, disconnect all power supply wires from the compressor terminal block, and measure the insulation resistance of the compressor.",
  "Check the compressor for a ground fault. If the insulation resistance is 1.0 MΩ or below, connect all power supply wires to the compressor and turn on the power to the outdoor unit. (The liquid refrigerant in the compressor will evaporate by energizing the compressor or the heater.)"
];
var INSUL_BELOW = "If insulation resistance is 1 MΩ or below, by turning on the main power and keeping it on for at least 12 hours, the refrigerant in the compressor will evaporate and the insulation resistance will go up.";
var INSUL_ATLEAST = "If insulation resistance reads at least 1 MΩ, by turning on the main power and keeping it on for at least 12 hours, the refrigerant in the compressor will evaporate and the insulation resistance will go up.";
var C632_ONLY = "Operate all indoor units in either cooling-only or heating-only mode, and check such items as discharge temperature, subcooling, low pressure, suction temperature, and shell bottom temperature to estimate the amount of refrigerant in the system.";
var C632_HP = "Operate all indoor units in either cooling or heating mode, and check such items as discharge temperature, subcooling, low pressure, suction temperature, and shell bottom temperature to estimate the amount of refrigerant in the system.";

// Y series adjust mode (PUHY, PUHY-HP)
function yAdjust(o) {
  return [
    { t: "6-3-4 Refrigerant Charge Adjustment Mode: " + (o.follow ? "Follow the procedures below to add or extract refrigerant as necessary depending on the operation mode. " : "") + "When the function switch (SW4 (922)) on the main board on the outdoor unit (OC only) is turned to ON, the unit goes into the refrigerant amount adjust mode, and " + o.followed + ".",
      x: { notes: ["The unit will not go into the refrigerant amount adjust mode when the switch on the OS is set to ON.", o.opLabel + " When the unit is in the refrigerant amount adjust mode, the LEV on the indoor unit does not open as fully as it normally does during cooling operation to secure subcooling."] } },
    { t: "1) Using the flowchart on the next page, adjust the refrigerant charge. Check the TH4, TH3, TH2, TH6, Te, and Tc values of " + o.units + " by setting the diagnostic switch (SW4 (SW6-10: OFF) first, and use these values to diagnose the refrigerant charge." },
    { t: "2) There may be cases when the refrigerant amount may seem adequate for a short while after starting the unit in the refrigerant amount adjust mode but turn out to be inadequate later on (when the refrigerant system stabilizes).",
      x: { list: [
        "When the amount of refrigerant is truly adequate. TH3-TH6 on the outdoor unit is 5°C " + o.d5 + " or above and SH on the indoor unit is between 5 and 15°C " + o.d515 + ".",
        "The refrigerant amount may seem adequate at the moment, but may turn out to be inadequate later on. TH3-TH6 on the outdoor unit is 5°C " + o.d5 + " or less and SH on the indoor unit is 5°C " + o.d5 + " or less.",
        "Wait until the TH3-TH6 reaches 5°C " + o.d5 + " or above and the SH of the indoor unit is between 5 and 15°C " + o.d515 + " to determine that the refrigerant amount is adequate."
      ] } },
    { t: "3) If the high pressure is not at least 2.0 MPa [290 psi], a correct judgment will not be possible for refrigerant adjustment. Perform the adjustment when the outdoor air temperature is at least 20°C [68°F]." },
    { t: "4) Refrigerant amount adjust mode automatically ends 90 minutes after beginning. When this happens, by turning off the SW4 (922) and turning them back on, the unit will go back into the refrigerant amount adjust mode." },
    { t: "SW4 settings (self-diagnosis switches on TH4, TH3, Te, Tc, TH2 and TH6): see the switch figures on page " + o.p4[0] + " (printed chapter 6 - " + o.p4[1] + "). The figure shows that the switches 1 through 5 are set to ON and 6 through 10 are set to OFF.", x: { k: "info" }, at: o.p4 },
    { t: "Follow the procedure on page " + o.p5[0] + " (printed chapter 6 - " + (o.p5[1]) + "): refrigerant charge adjustment flowchart.", x: { notes: [CM.caution1, CM.caution2] }, at: o.p5 }
  ];
}

// R2 series adjust mode (PURY, PURY-HP)
function r2Adjust(o) {
  return [
    { t: "6-3-4 Refrigerant Charge Adjustment Mode: " + (o.follow ? "Follow the procedures below to add or extract refrigerant as necessary depending on the operation mode. " : "") + "When the function switch (SW4 (922)) on the main board on the outdoor unit (OC only) is turned to ON, the unit goes into the refrigerant amount adjust mode, and operation <A> below is followed.",
      x: { notes: ["The unit will not go into the refrigerant amount adjust mode when the switch on the OS is set to ON.", "Operation <A> When the unit is in the refrigerant amount adjust mode, the LEV on the indoor unit does not open as fully as it normally does during cooling operation to secure subcooling."] } },
    { t: "1) Adjust the refrigerant amount using TH4, TH3, Tc, SC11 (on the BC), and SC16 (on the BC) according to the flowchart on the next page. Check the TH4, TH3, Tc, SC11 (on the BC), and SC16 (on the BC) values according to the flowchart. The TH4, TH3, Tc, SC11 (on the BC), and SC16 (on the BC) values can be displayed by setting the self-diagnosis switch (SW4 (SW6-10): OFF))\" on the control board of the OC or OS." },
    { t: "2) There may be cases when the refrigerant amount may seem adequate for a short while after starting the unit in the refrigerant amount adjust mode but turn out to be inadequate later on (when the refrigerant system stabilizes).",
      x: { list: [
        "When the amount of refrigerant is truly adequate. All the following formulas are true: 3°C [5.4°F] ≤ SC11 (on the BC) on the outdoor unit ≤ 10°C [18°F]; 10°C [18°F] ≤ SC16 (on the BC) on the outdoor unit; 5°C [9°F] ≤ SH on the indoor unit ≤ 15°C [27°F].",
        "The refrigerant amount may seem adequate at the moment, but may turn out to be inadequate later on. Any of the following formulas is true: SC11 (on the BC) on the outdoor unit < 3°C [5.4°F]; SC11 (on the BC) on the outdoor unit > 10°C [18°F]; SC16 (on the BC) on the outdoor unit < 10°C [18°F]; SH on the indoor unit < 5°C [9°F].",
        "In this case, check the refrigerant amount after all the following formulas become true: 3°C [5.4°F] ≤ SC11 (on the BC) on the outdoor unit ≤ 10°C [18°F]; 10°C [18°F] ≤ SC16 (on the BC) on the outdoor unit; 5°C [9°F] ≤ SH on the indoor unit ≤ 15°C [27°F]."
      ] } },
    { t: "3) If the high pressure is not at least 2.0 MPa [290 psi], a correct judgment will not be possible for refrigerant adjustment. Perform the adjustment when the outdoor air temperature is at least 20°C." },
    { t: "4) Refrigerant amount adjust mode automatically ends 90 minutes after beginning. When this happens, by turning off the SW4 (922) and turning them back on, the unit will go back into the refrigerant amount adjust mode." },
    { t: "Self-diagnosis switches on TH4, TH3, Tc, SC11 (on the BC) and SC16 (on the BC): see the switch figures on page " + o.p4[0] + " (printed chapter 6 - " + o.p4[1] + "). The figure shows that the switches 1 through 5 are set to ON and 6 through 10 are set to OFF.", x: { k: "info" }, at: o.p4 },
    { t: "Follow the procedure on page " + o.p5[0] + " (printed chapter 6 - " + (o.p5[1]) + "): refrigerant charge adjustment flowchart.", x: { notes: [CM.caution1, CM.caution2] }, at: o.p5 }
  ];
}

cityMulti({
  id: "mitsubishi-citymulti-y",
  faultList: "mitsubishi-citymulti-y", family: "City Multi Y series heat pump VRF (PUHY outdoor, indoor)", label: "Mitsubishi City Multi Y (PUHY)",
  prefixes: ["PUHY"], modelNote: "Y series outdoor models start with PUHY. Written for PUHY-P and PUHY-EP T(S)NU-A and Y(S)NU-A (US). Other City Multi generations can use different steps; use that model's service handbook on MyLinkDrive or call the office.",
  source: src("Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D (MyLinkDrive)", "10006%5CM_PUHY-P_PUHY-EP_SERVICE_.pdf"),
  r2: false, p: [164, 165, 166, 167, 168, 169, 170],
  insulNote4: INSUL_BELOW, step4notes: Y_STEP4, n: { booster: 6, power: 7, central: 8 },
  check632: C632_ONLY, dischT: "100°C [212°F]", star: true,
  maxPages: [[166, 3], [167, 4]],
  adjust: yAdjust({ follow: true, followed: "the following sequence is followed", opLabel: "Operation", units: "OC, OS1, and OS2", d5: "[9°F]", d515: "[9 and 27°F]", p4: [168, 5], p5: [169, 6] })
});

cityMulti({
  id: "mitsubishi-citymulti-r2",
  faultList: "mitsubishi-citymulti-r2", family: "City Multi R2 heat recovery VRF (PURY outdoor, BC controller, indoor)", label: "Mitsubishi City Multi R2 (PURY)",
  prefixes: ["PURY-P", "PURY-EP"], modelNote: "R2 outdoor models start with PURY-P or PURY-EP. Written for PURY-(E)P T(S)NU-A and Y(S)NU-A (US). Other City Multi generations can use different steps; use that model's service handbook on MyLinkDrive or call the office.",
  source: src("Mitsubishi Electric CITY MULTI PURY-(E)P T(S)NU-A / Y(S)NU-A Service Handbook, HWE1821E (MyLinkDrive)", "10006%5CM_PURY-TNU_TSNU_YNU_YSNU-A_SERVICE_.pdf"),
  r2: true, p: [208, 209, 210, 211, 212, 213], adjIdx: 3,
  insulNote4: INSUL_ATLEAST, step4notes: R2_STEP4,
  valves: "(5) Make sure the valves on both the high-pressure and low-pressure sides are fully open.", valveNotes: ["Securely tighten the cap."],
  n: { booster: 7, power: 8, central: 9 },
  check632: C632_ONLY, dischT: "100°C [212°F]", star: true,
  maxPages: [[210, 3]],
  adjust: r2Adjust({ follow: true, swOn: ")", p4: [211, 4], p5: [212, 5] })
});

cityMulti({
  id: "mitsubishi-puhy-hp",
  faultList: "mitsubishi-puhy-hp", family: "City Multi Y series Hyper-Heat VRF (PUHY-HP outdoor, indoor)", label: "Mitsubishi City Multi Y Hyper-Heat (PUHY-HP)",
  prefixes: ["PUHY-HP"], modelNote: "Hyper-Heat Y series outdoor models start with PUHY-HP, including PUHY-HP T(Y)NU-A. Standard PUHY-P and PUHY-EP models use the City Multi Y checklist. Other Hyper-Heat generations can use different steps; use that model's service handbook on MyLinkDrive or call the office.",
  source: src("Mitsubishi Electric CITY MULTI PUHY-HP Y(T)NU-A Service Handbook, HWE1824B (MyLinkDrive)", "10007%5CM_PUHY-HP(Y)(T)-A1_SERVICE.pdf"),
  r2: false, p: [116, 117, 118, 119, 120, 121], adjIdx: 3,
  insulNote4: INSUL_BELOW, step4notes: HP_STEP4, n: { booster: 6, power: 7, central: 8 },
  check632: C632_HP, dischT: "95°C [203°F]", star: false,
  maxPages: [[118, 3]],
  adjust: yAdjust({ follow: true, followed: "operation <A> below is followed", opLabel: "Operation <A>", units: "OC and OS", d5: "[41°F]", d515: "[41 and 59°F]", p4: [119, 4], p5: [120, 5] })
});

cityMulti({
  id: "mitsubishi-pury-hp",
  faultList: "mitsubishi-pury-hp", family: "City Multi R2 series Hyper-Heat VRF (PURY-HP outdoor, BC controller, indoor)", label: "Mitsubishi City Multi R2 Hyper-Heat (PURY-HP)",
  prefixes: ["PURY-HP"], modelNote: "Hyper-Heat R2 outdoor models start with PURY-HP, including PURY-HP T(S)NU-A and Y(S)NU-A. Standard PURY-P and PURY-EP models use the City Multi R2 checklist. Other Hyper-Heat generations can use different steps; use that model's service handbook on MyLinkDrive or call the office.",
  source: src("Mitsubishi Electric CITY MULTI PURY-HP Y(T)NU-A Service Handbook, HWE1822C (MyLinkDrive)", "10007%5CM_PURY-HP%20A1_SERVICE.pdf"),
  r2: true, p: [158, 159, 160, 161, 162, 163], adjIdx: 3,
  insulNote4: INSUL_ATLEAST, step4notes: R2_STEP4,
  valves: "(5) Make sure the valves on both the high-pressure and low-pressure sides are fully open.", valveNotes: ["Securely tighten the cap."],
  n: { booster: 7, power: 8, central: 9 },
  check632: C632_ONLY, dischT: "95°C [203°F]", star: false,
  maxPages: [[160, 3]],
  adjust: r2Adjust({ follow: false, swOn: ")", p4: [160, 4], p5: [161, 5] })
});

// Mitsubishi PUMY S series, service manual OCH733, section 8-1 Checkpoints for Test Run
root.STARTUP_LISTS.push({
  id: "mitsubishi-pumy",
  faultList: "mitsubishi-pumy",
  brand: "Mitsubishi Electric",
  family: "PUMY S series small VRF (PUMY-P, PUMY-HP outdoor, indoor)",
  label: "Mitsubishi PUMY (S series)",
  modelPrefixes: ["PUMY"],
  modelNote: "PUMY outdoor models start with PUMY, including PUMY-P and PUMY-HP. Written from the PUMY-P-NKMU3 and PUMY-HP-NKMU1 service manual OCH733. Older PUMY generations can use different steps; use that model's service manual on MyLinkDrive or call the office.",
  source: { name: "Mitsubishi Electric PUMY-P-NKMU3 / PUMY-HP-NKMU1 Service Manual, OCH733 (MyLinkDrive)", url: MLD + "10009%5CM_PUMY%20P-NKMU3_PUMY%20HP-NKMU1_SERVICE_OCH733_02-20.pdf", note: "Mitsubishi Electric MyLinkDrive (USA). Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: true,
  sections: [
    { title: "8-1-1 Procedures before test run", items: [
      { t: "(1) Before a test run, make sure that the following work is completed.", page: 47, pageLabel: "47", list: [
        "Installation related: Make sure that the panel of cassette type and electrical wiring are done. Otherwise electrical functions like auto vane will not operate normally.",
        "Piping related: Perform leakage test of refrigerant and drain piping. Make sure that all joints are perfectly insulated. Check stop valves on both liquid and gas side for full open.",
        "Electrical wiring related: Check ground wire, transmission cable, remote controller cable, and power supply cable for secure connection. Make sure that all switch settings of address or adjustments for special specification systems are correctly settled."
      ] },
      { t: "(2) Safety check: With the insulation tester of 500 V, inspect the insulation resistance.", page: 47, pageLabel: "47", notes: [
        "Do not touch the transmission cable and remote controller cable with the tester.",
        "The resistance should be over 1.0 MΩ. Do not proceed inspection if the resistance is less than 1.0 MΩ.",
        "Inspect between the outdoor unit power supply terminal block and ground first, metallic parts like refrigerant pipes or the electrical box next, then inspect all electrical wiring of outdoor unit, indoor unit, and all linked equipment."
      ] },
      { t: "(3) Before operation:", page: 47, pageLabel: "47", list: [
        "a) Turn the power supply switch of the outdoor unit to on for compressor protection. For a test run, wait at least 12 hours from this point.",
        "b) Register control systems into remote controller(s). Never touch the ON/OFF switch of the remote controller(s). Refer to \"7-2. Special Function Operation and Settings for M-NET Remote Controller\" as for settings. In MA remote controller(s), this registration is unnecessary."
      ] },
      { t: "(4) More than 12 hours later from power supply to the outdoor unit, turn all power switch to on for the test run. Perform test run according to the \"Operation procedure\" table of the bottom of this page. While test running, make test run reports.", page: 47, pageLabel: "47", notes: ["The manual points to an \"Operation procedure\" table at the bottom of page 47, but no such table is printed there. The wired remote controller test run procedure is on page 48."] }
    ] },
    { title: "8-1-1-1 Test run for M-NET Remote controller", items: [
      { t: "For the detailed procedure, refer to the remote controller's manuals.", page: 47, pageLabel: "47", k: "info" }
    ] },
    { title: "8-1-1-2 Test run for wired remote controller <PAR-4xMAA (\"x\" represents 0 or later)>", items: [
      { t: "1 Select \"Service\" from the Main menu, and press the [SELECT] button.", page: 48, pageLabel: "48", notes: ["Select \"Test run\" with the F1 or F2 button, and press the [SELECT] button."] },
      { t: "2 Select \"Test run\" with the F1 or F2 button, and press the [SELECT] button.", page: 48, pageLabel: "48" },
      { t: "Test run operation: Press the F1 button to go through the operation modes in the order of \"Cool and Heat\".", page: 48, pageLabel: "48", list: [
        "Cool mode: Check the cold air blows out.",
        "Heat mode: Check the heat blows out.",
        "Check the operation of the outdoor unit's fan."
      ] },
      { t: "Press the [SELECT] button and open the Vane setting screen.", page: 48, pageLabel: "48" },
      { t: "Auto vane check: Check the auto vane with the F1 F2 buttons.", page: 48, pageLabel: "48", notes: ["Press the [RETURN] button to return to \"Test run operation\"."] },
      { t: "Press the [ON/OFF] button.", page: 48, pageLabel: "48", notes: ["When the test run is completed, the \"Test run menu\" screen will appear.", "The test run will automatically stop after 2 hours."] }
    ] },
    { title: "8-1-2 Countermeasures For Error During Test Run", items: [
      { t: "If a problem occurs during test run, a code number will appear on the remote controller (or LED on the outdoor unit), and the air conditioning system will automatically cease operating. Look up the code in Fault Codes, or see the error table on page 49 (printed 49).", page: 49, pageLabel: "49", k: "info" }
    ] }
  ]
});

// Mitsubishi City Multi water-source PQHY/PQRY, service handbook HWE1414C, section VIII Test Run Mode
function pq(t, page, label, extra) { var s = { t: t, page: page, pageLabel: String(label) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "mitsubishi-pqhy-pqry",
  faultList: "mitsubishi-pqhy-pqry",
  brand: "Mitsubishi Electric",
  family: "City Multi water-source VRF (PQHY heat pump, PQRY heat recovery, indoor)",
  label: "Mitsubishi City Multi Water-Source (PQHY/PQRY)",
  modelPrefixes: ["PQHY", "PQRY"],
  modelNote: "Water-source outdoor (heat source) models start with PQHY (heat pump) or PQRY (heat recovery). Written for PQHY-P and PQRY-P TLMU-A1/-A2 and YLMU-A1/-A2. Other water-source generations can use different steps; use that model's service handbook on MyLinkDrive or call the office.",
  source: { name: "Mitsubishi Electric CITY MULTI PQRY / PQHY-P TLMU / YLMU-A2 Service Handbook, HWE1414C (MyLinkDrive)", url: MLD + "10007%5CM_PQRY_PQHY%20A2_SERVICE.pdf", note: "Mitsubishi Electric MyLinkDrive (USA). Page numbers are PDF pages; the printed page number is shown too." },
  refrigerant: true,
  sections: [
    { title: "VIII [1] Items to be checked before a Test Run", items: [
      pq("(1) Check for refrigerant leak and loose cables and connectors.", 206, 197),
      pq("(2) When opening or closing the front panel of the control box, do not let it come into contact with any of the internal components.", 206, 197, { notes: [
        "Before inspecting the inside of the control box, turn off the power, keep the unit off for at least 10 minutes, and confirm that the capacitor voltage (inverter main circuit) has dropped to 20 VDC or less. (It takes about 10 minutes to discharge electricity after the power supply is turned off.)",
        "Control box houses high temperature parts. Be well careful even after turning off the power source."
      ] }),
      pq("(3) Measure the insulation resistance between the power supply terminal block and the ground with a 500V megger and make sure it reads at least 1 MΩ.", 206, 197, { notes: [
        "Do not operate the unit if the insulation resistance is below 1 MΩ.",
        "Do not apply megger voltage to the terminal block for transmission line. Doing so will damage the controller board.",
        "The insulation resistance between the power supply terminal block and the ground could go down to close to 1 MΩ immediately after installation or when the power is kept off for an extended period of time because of the accumulation of refrigerant in the compressor.",
        "If insulation resistance reads below 1 MΩ, by turning on the main power and powering the crankcase heater for at least 12 hours, the refrigerant in the compressor will evaporate and the insulation resistance will go up.",
        "Do not measure the insulation resistance of the terminal block for transmission line for the unit remote controller."
      ] }),
      pq("(4) When the power is turned on, the compressor or heater is energized even while it is not operating.", 206, 197, { k: "info", notes: [
        "Before turning on the power, disconnect all power supply wires from the compressor terminal block, and measure the insulation resistance of the compressor.",
        "Check the compressor for a ground fault. If the insulation resistance is below 1 MΩ, connect all power supply wires to the compressor and turn on the power to the heat source unit. (The liquid refrigerant in the compressor will evaporate by energizing the compressor or heater.)"
      ] }),
      pq("(5) Check that the valve on the gas pipe and liquid pipe are fully open.", 206, 197, { notes: ["Securely tighten the cap."] }),
      pq("(6) Check the phase sequence and the voltage of the power supply.", 206, 197, { notes: ["When the voltage is out of the ±10% range, or when the phase voltage difference is more than 2%, please discuss the countermeasure with the customer."] }),
      pq("(7) [When a transmission booster is connected] Turn on the transmission booster before turning on the heat source units.", 206, 197, { notes: [
        "If the heat source units are turned on first, the connection information for the refrigerant circuit may not be properly recognized.",
        "In case the heat source units are turned on before the transmission booster is turned on, perform a power reset on the heat source units after turning on the power booster."
      ] }),
      pq("(8) Turn on the main power to the unit at least 12 hours before test run to power the crankcase heater.", 206, 197, { notes: ["Insufficient powering time may result in compressor damage."] }),
      pq("(9) When a power supply unit is connected to the transmission line for centralized control, perform a test run with the power supply unit being energized. Leave the power jumper connector on CN41 as it is (factory setting).", 206, 197, { notes: ["*Includes the cases where power is supplied to the transmission line from a system controller with a power-supply function"] })
    ] },
    { title: "VIII [2] Test Run Method: 1. MA Remote Controller (PAR-30MAAU)", items: [
      pq("Step 1: Turn on the main power at least 12 hours before starting operation.", 207, 198, { notes: ["The green power indicator and \"Please Wait\" will blink on the remote controller for up to five minutes. While they are blinking, remote controller will not respond to button pressing. Wait until \"Please Wait\" goes off the screen."] }),
      pq("Step 2: Set the remote controller to the \"Test run\" mode.", 207, 198, { list: [
        "1 On the Service Menu screen, select \"Test run\" and press the button.",
        "2 The test run menu will appear. Select \"Test run\" and press the button. Test run will begin, and the test run screen will appear.",
        "3 It may take up to 15 minutes to detect a system error. (*Keep all the systems simultaneously operating for a minimum of 15 minutes.)"
      ] }),
      pq("Step 3: Check the supply air temperatures and the auto vane functions.", 207, 198, { list: [
        "1 Press the F1 button to change the operation mode. Cooling: Check that the supply air is cold. Heating: Check that the supply air is warm.",
        "2 Press the button to bring up the screen to change the airflow direction, and check the auto vane with the F1 and F2 buttons. Press the button to return to the \"Test run\" screen."
      ] }),
      pq("Step 4: Ending the test run. 1 Press the button to end the test run. (The screen will return to the Test run menu.)", 207, 198),
      pq("(3) Entering the maintenance information: model name, serial number and dealer information from the Maintenance information screen. Follow the procedure on page 208 (printed 199).", 208, 199)
    ] },
    { title: "VIII [2] Test Run Method: 2. MA Remote Controller (PAR-21MAAU)", items: [
      pq("Turn on the main power.", 209, 200, { notes: ["\"PLEASE WAIT\" appears on the LCD for up to five minutes. Leave the power on for 12 hours. (Energize the belt heater.)"] }),
      pq("Press the Test button twice.", 209, 200, { notes: ["Operation mode display \"TEST RUN\" and OPERATION MODE are displayed alternately."] }),
      pq("Press the Operation Mode button.", 209, 200, { notes: ["Make sure that the air is blowing out."] }),
      pq("Switch to cooling (or heating) operation by pressing the Operation Mode button.", 209, 200, { notes: ["Make sure that cold (or warm) air blows out. On the same refrigerant system, make the operation mode the same."] }),
      pq("Press the Fan Speed button.", 209, 200, { notes: ["Make sure that the fan speed changes with each pressing of the button."] }),
      pq("Change the air flow direction by pressing the Vertical Air Direction button or the Louver button.", 209, 200, { notes: ["Make sure that the air flow direction changes with each pressing of the button."] }),
      pq("Confirm the operation of all interlocked equipment, such as ventilation equipment.", 209, 200),
      pq("Cancel the test run by pressing the ON/OFF button. Stop", 209, 200, { notes: [
        "Note 1: Refer to the following pages if an error code appears on the remote controller or when the unit malfunctions.",
        "2: The OFF timer will automatically stop the test run after 2 hours.",
        "3: The remaining time for the test run will be displayed in the time display during test run.",
        "4: The temperature of the liquid pipe on the indoor unit will be displayed in the room temperature display window on the remote controller during test run.",
        "5: On some models, \"NOT AVAILABLE\" may appear on the display when the Vane Control button is pressed. This is normal.",
        "6: If an external input is connected, perform a test run using the external input signal.",
        "7: Test run all systems for at least 15 minutes to detect possible system errors."
      ] })
    ] },
    { title: "VIII [3] Operating Characteristic and Refrigerant Amount / [4] Adjusting the Refrigerant Amount", items: [
      pq("[3] Operating Characteristic and Refrigerant Amount: items of particular importance before attempting to adjust the refrigerant amount in a given system.", 210, 201, { k: "info", list: CM.chars }),
      pq("[4] 1. Symptoms: Before attempting to adjust the amount of refrigerant in the system, thoroughly check the operating conditions of the system. Then, adjust the refrigerant amount by running the unit in the refrigerant amount adjust mode.", 210, 201, { list: CM.overUnder }),
      pq("[4] 2. Amount of refrigerant (1) To be checked during operation: Operate all indoor units in either cooling-only or heating-only mode, and check such items as discharge temperature, subcooling, low pressure, suction temperature, and shell bottom temperature to estimate the amount of refrigerant in the system.", 210, 201, { list: [
        "Slightly undercharged refrigerant: Discharge temperature is high. (Normal discharge temperature is below 95°C [203°F].)",
        "Slightly undercharged refrigerant: Low pressure is unusually low.",
        "Slightly undercharged refrigerant: Suction superheat is large. (Normal suction superheat is less than 20°C [36°F].)",
        "Slightly undercharged refrigerant: Compressor shell bottom temperature is high. (The difference between the compressor shell bottom temperature and low pressure saturation temperature (Te) is greater than 60°C [108°F].)",
        "Slightly overcharged refrigerant: Discharge superheat is small. (Normal discharge superheat is greater than 10°C [18°F].)",
        "Slightly overcharged refrigerant: Compressor shell bottom temperature is low. (The difference between the compressor shell bottom temperature and low pressure saturation temperature (Te) is less than 5°C [9°F].)"
      ] }),
      pq("[4] 3. Additional refrigerant charge <PQHY>: factory charged amount, maximum additional amount and calculation formula. Follow the procedure on page 211 (printed 202) through page 213 (printed 204).", 211, 202),
      pq("[4] 4. Additional refrigerant charge <PQRY>: factory charged amount, maximum additional amount and calculation formula. Follow the procedure on page 214 (printed 205) through page 217 (printed 208).", 214, 205)
    ] },
    { title: "VIII [5] Refrigerant Amount Adjust Mode: 1. Procedures <PQHY>", items: [
      pq("Follow the procedures below to add or extract refrigerant as necessary depending on the operation mode. When the function switch SW4 No.922 (SW6-10: ON) on the main board on the heat source unit (OC only) is turned to ON, the unit goes into the refrigerant amount adjust mode, and the following sequence is followed.", 218, 209, { notes: [
        "1) SW4-3 on the OS is invalid, and the unit will not go into the refrigerant amount adjust mode.",
        "2) Refer to the relevant sections of the manual for how to set SW4 on the control board.(page 162)",
        "Operation: When the unit is in the refrigerant amount adjust mode, the LEV on the indoor unit does not open as fully as it normally does during cooling operation to secure subcooling."
      ] }),
      pq("1) Adjust the refrigerant amount based on the values of TH4, TH3, TH6, and Tc, following the flowchart below. Check the TH4, TH3, TH6, and Tc values on the OC and OS by following the flowchart. The TH4, TH3, TH6, and Tc values can be displayed by setting the self-diagnosis switch SW4 (SW6-10: OFF) on the main board on the OC and OS.", 218, 209),
      pq("2) There may be cases when the refrigerant amount may seem adequate for a short while after starting the unit in the refrigerant amount adjust mode but turn out to be inadequate later on (when the refrigerant system stabilizes).", 218, 209, { list: [
        "When the amount of refrigerant is truly adequate. TH3-TH6 on the heat source unit is 5°C [9°F] or above and SH on the indoor unit is between 5 and 15°C [9 and 27°F].",
        "The refrigerant amount may seem adequate at the moment, but may turn out to be inadequate later on. TH3-TH6 on the heat source unit is 5°C [9°F] or less and SH on the indoor unit is 5°C [9°F] or less.",
        "Wait until the TH3-TH6 reaches 5°C [9°F] or above and the SH of the indoor unit is between 5 and 15°C [9 and 27°F] to determine that the refrigerant amount is adequate."
      ] }),
      pq("3) High pressure must be at least 2.0MPa[290psi] to enable a proper adjustment of refrigerant amount to be made.", 218, 209),
      pq("4) Refrigerant amount adjust mode automatically ends 90 minutes after beginning. When this happens, by turning off the SW4 No.922 (SW6-10: ON) and turning them back on, the unit will go back into the refrigerant amount adjust mode.", 218, 209),
      pq("Follow the procedure on page 219 (printed 210): PQHY refrigerant amount adjustment flowchart.", 219, 210),
      pq("2. Procedures <PQRY>: Follow the procedure on page 220 (printed 211) and the flowchart on page 221 (printed 212).", 220, 211)
    ] },
    { title: "VIII [6] The following symptoms are normal.", items: [
      pq("[6] The following symptoms are normal.", 222, 213, { k: "info", list: [
        "Symptom: The indoor unit does not start after starting cooling (heating) operation. Remote controller display: \"Cooling (heating)\" icon blinks on the display. Cause: The unit cannot perform a heating (cooling) operation when other indoor units are performing a cooling (heating) operation.",
        "Symptom: The auto vane adjusts its position by itself. Remote controller display: Normal display. Cause: After an hour of cooling operation with the auto vane in the vertical position, the vane may automatically move into the horizontal position. Louver blades will automatically move into the horizontal position while the unit is in the defrost mode, pre-heating stand-by mode, or when the thermostat triggers unit off.",
        "Symptom: The fan keeps running after the unit has stopped. Remote controller display: Unlit. Cause: When the auxiliary heater is turned on, the fan operates for one minute after stopping to dissipate heat.",
        "Symptom: The fan speed does not reach the set speed when operation switch is turned on. Remote controller display: STAND BY. Cause: The fan operates at extra low speed for 5 minutes after it is turned on or until the pipe temperature reaches 35°C[95°F], then it operates at low speed for 2 minutes, and finally it operates at the set speed. (Pre-heating stand-by)",
        "Symptom: When the main power is turned on, the display shown on the right appears on the indoor unit remote controller for 5 minutes. Remote controller display: \"HO\" or \"PLEASE WAIT\" icons blink on the display. Cause: The system is starting up. Wait until the blinking display of \"HO\" or \"PLEASE WAIT\" go off.",
        "Symptom: The drain pump keeps running after the unit has stopped. Remote controller display: Unlit. Cause: The drain pump stays in operation for three minutes after the unit in the cooling mode is stopped.",
        "Symptom: The drain pump is running while the unit is stopped. Remote controller display: Unlit. Cause: When drain water is detected, the drain pump goes into operation even while the unit is stopped.",
        "Symptom: Indoor unit and BC controller make noise during cooling/heating changeover. Remote controller display: Normal display. Cause: This noise is made when the refrigerant circuit is reversed and is normal.",
        "Symptom: Sound of the refrigerant flow is heard from the indoor unit immediately after starting operation. Remote controller display: Normal display. Cause: This is caused by the transient instability of the refrigerant flow and is normal.",
        "Symptom: Warm air sometimes comes out of the indoor units that are not in the heating mode. Remote controller display: Normal display. Cause: This is due to the fact that the LEVs on some of the indoor units are kept slightly open to prevent the refrigerant in the indoor units that are not operating in the heating mode from liquefying and accumulating in the compressor. It is part of a normal operation."
      ] })
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
