/* Mitsubishi TPEFYP-MA144A City Multi ceiling-concealed indoor unit troubleshooting. Transcribed from the manuals named in source. */
(function (root) {
  function e(code, codes, kind, name, meaning, causes, checks, page, section, extra) {
    var o = { code: code, codes: codes, kind: kind, name: name, meaning: meaning, causes: causes, checks: checks, page: page, pageLabel: String(page), section: section };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var MP = "[VII Microprocessor Control]";
  var TS = "[VIII Troubleshooting] [1] Troubleshooting";
  var fam = {
    id: "mitsubishi-tpefy-ma144a",
    brand: "Mitsubishi Electric",
    family: "City Multi ceiling-concealed medium static ducted indoor unit (TPEFYP-MA144A, PEFY-P-NMAU)",
    label: "Mitsubishi TPEFYP-MA144A / PEFY-P48 Indoor",
    modelPrefixes: ["TPEFYP", "PEFYP48NMAU"],
    modelNote: "Model TPEFYP048MA144A on the nameplate. The Mitsubishi brand equivalent is PEFY-P48NMAU-E, per the Mitsubishi Electric product page. This list is written from the TPEFYP-MA144A service manual HWE2016A, which covers TPEFYP006 to TPEFYP054MA144A and TPEFYP018/030MA145A. The service manual has no error code table. The error codes below are the ones the service manual names, and the check entries are the component checks in its Troubleshooting section. Type the 4-digit code, like 2502, or the part, like Drain pump.",
    source: {
      name: "Service Manual, Ceiling Concealed, TPEFYP-MA144A, HWE2016A",
      url: "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10006%5CT_TPEFYP-MA144A_SERVICE_.pdf",
      note: "Mitsubishi Electric MyLinkDrive, the official document library. Page numbers are the printed manual pages."
    },
    sources: [
      { name: "Installation Manual, TPEFYP-MA144A, KJ79M727H02", url: "https://www.mylinkdrive.com/", note: "Cited only on the drain discharge confirmation entry, printed page 12." },
      { name: "Operation Manual, TPEFYP-MA144A, KJ79M728H01", url: "https://www.mylinkdrive.com/", note: "Cited only on the operation manual troubleshooting entries, printed page 8." }
    ],
    refrigerant: true,
    codeNote: "When an error occurs, the error code, error unit, refrigerant address, unit model name, and serial number appear on the remote controller and the operation LED blinks (Operation Manual, page 8). An error code on the main display means an error is occurring but the indoor unit can keep its operation. Note the error code.",
    entries: [
      e("Drain pump control (Cool, Drying)", ["Drain pump", "Condensate pump"], "Control description", "Drain pump control, Cool and Drying operation", "Drain pump control and float switch control.", [], [
        "(1) Drain pump control: Always drain pump ON during the Cool and Drying mode operation. (Regardless of the thermo ON/OFF)",
        "When the operation mode has changed from the Cool or Drying to the others (including Stop), OFF the control after the drain pump ON for 3 minutes.",
        "(2) Float switch control: Float switch control judges whether the sensor is in the air or in the water by turning the float switch ON/OFF.",
        "In the water: Detected that the float switch is ON for 15 seconds.",
        "In the air: Detected that the float switch is OFF for 15 seconds."
      ], 15, MP + " 3. Drain pump"),
      e("Drain pump control (Fan)", ["Drain pump", "Condensate pump"], "Control description", "Drain pump control, Fan operation", "Drain pump control and float switch control.", [], [
        "(1) Drain pump control: The drain pump turns ON for the specified amount of time when any of the following conditions is met:",
        "1) ON for 3 minutes after the operation mode is switched from Cool or Drying to another operation mode (Fan).",
        "2) ON for 6 minutes after the float switch is submerged in the water when the float switch control judges the sensor is in the water.",
        "(2) Float switch control: Float switch control judges whether the sensor is in the air or in the water by turning the float switch ON/OFF.",
        "In the water: Detected that the float switch is ON for 15 seconds.",
        "In the air: Detected that the float switch is OFF for 15 seconds."
      ], 17, MP + " 3. Fan operation, 2. Drain pump"),
      e("5101", ["5101"], "Error code", "Return air temperature sensor fault", "Named in the service manual as Error code: 5101. Heater On signal can not be output in the following cases for safety reasons: Return air temperature sensor fault (Error code: 5101).", [], [
        "Check the thermistor. See the Thermistor (TH21) check entry, page 26."
      ], 20, MP + " 7. Heater control", { note: "The service manual names this code but gives no separate definition or check for it. The thermistor check on page 26 is the manual's check for the thermistors." }),
      e("4109", ["4109"], "Error code", "Indoor unit fan operation error", "Named in the service manual as Error code: 4109. Heater On signal can not be output in the following cases for safety reasons: Indoor unit fan operation error (Error code: 4109).", [], [
        "See the DC fan motor check entry, page 30."
      ], 20, MP + " 7. Heater control", { note: "The service manual names this code but gives no separate definition or check for it." }),
      e("4114", ["4114"], "Error code", "Indoor unit fan motor error", "Named in the service manual as Error code: 4114. Heater On signal can not be output in the following cases for safety reasons: Indoor unit fan motor error (Error code: 4114).", [], [
        "See the DC fan motor check entry, page 30."
      ], 20, MP + " 7. Heater control", { note: "The service manual names this code but gives no separate definition or check for it." }),
      e("6***, 7***", ["6", "7", "Transmission error"], "Error code", "Transmission error", "Named in the service manual as Error code: 6***, 7***. Heater On signal can not be output in the following cases for safety reasons: Transmission error (Error code: 6***, 7***).", [], [], 20, MP + " 7. Heater control", { note: "The service manual names this code group but gives no separate definition or check for it." }),

      e("Thermistor (TH21, TH22, TH23)", ["Thermistor", "TH21", "TH22", "TH23", "5101"], "Check method", "Thermistor", "1. Component and check points, (1) Thermistor: Room temperature thermistor (TH21), Liquid pipe thermistor (TH22), Gas pipe thermistor (TH23).", [], [
        "Disconnect the connector and measure the resistance between terminals with a tester. (Ambient temperature 10\u00b0C - 30\u00b0C [50\u00b0F-86\u00b0F])",
        "Normal: 4.3k - 9.6k. Abnormal: Open or short. (Refer to the thermistor characteristic graph below.)",
        "1) Thermistor characteristic graph, low-temperature thermistor: Room temperature thermistor (TH21), Liquid pipe thermistor (TH22), Gas pipe thermistor (TH23), Drain sensor (DS).",
        "0\u00b0C 32\u00b0F 15k; 10\u00b0C 50\u00b0F 9.6k; 20\u00b0C 68\u00b0F 6.3k; 25\u00b0C 77\u00b0F 5.2k; 30\u00b0C 86\u00b0F 4.3k; 40\u00b0C 104\u00b0F 3.0k."
      ], 26, TS + " 1. Check methods, 1. (1) Thermistor"),
      e("Linear expansion valve (LEV)", ["LEV", "Linear expansion valve"], "Check method", "Linear expansion valve", "1. Component and check points, (3) Linear expansion valve.", [
        "Circuit failure on the microcomputer: Disconnect the connectors on the control board, and connect LEDs to test the circuit as shown below. Pulse signals are output for 10 seconds when the main power is turned on. If there are LEDs that do not light up at all or remain lit after the pulses are turned off, there is a problem with the driving circuit. Remedy: Replace the indoor control board if driving circuit failure is detected.",
        "Locked LEV: The motor will idle and make small clicking noise if it is run while the LEV is locked. If this clicking noise is heard both when the valve is fully closed and while it is being opened, it indicates a problem. Remedy: Replace the LEV.",
        "Disconnected or shorted LEV motor coils: Measure the resistance between the coils with a tester (red-white, red-orange, Red-yellow, Red-blue). The normal range of resistance is 150\u03a9\u00b110%. Remedy: Replace the LEV.",
        "Valve closure failure (leaky valve): To check the LEV on the indoor unit, check the indoor unit liquid pipe temperature that appears on the operation monitor on the outdoor unit's multi control board while operating the indoor unit in question in the FAN mode and the other indoor units in the cooling mode. Remedy: Replace the LEV if the amount of leakage is great.",
        "Misconnections of connectors or contact failure: Perform a visual check for disconnected connectors. Perform a visual check of lead wire color. Remedy: Disconnect the connectors on the control board and perform a continuity test."
      ], [
        "Disconnect the connector, and measure the resistance between terminals with a tester. Refer to the next page for details of the linear expansion valve.",
        "CN60: 1-6 White-Red, 2-6 Yellow-Red, 3-6 Orange-Red, 4-6 Blue-Red. Normal: (150\u03a9) \u00b110%. Abnormal: Open or short.",
        "Normally, the LEV is fully closed while the unit is in the FAN mode. If the valve is leaky, liquid pipe thermistor reading will be lower than normal. If it is significantly lower than the inlet temperature on the remote controller, valve closure failure is suspected. If the amount of leakage is insignificant, replacement of LEV is unnecessary unless it is causing a problem."
      ], 26, TS + " 1. (3) Linear expansion valve; 3) Troubleshooting on pages 28-29"),

      e("2502", ["2502", "Drain pump", "Condensate pump"], "Check code", "Drain pump", "(4) Drain pump. Check code 2502.", [], [
        "1. Check if the drain float switch works properly.",
        "2. Check if the drain pump works and drains water properly in cooling operation.",
        "3. If no water drains, confirm that the check code 2502 will not be displayed 10 minutes after the operation starts.",
        "Note: The drain pump for this model is driven by the internal DC motor of controller board, so it is not possible to measure the resistance between the terminals.",
        "Normal: Red-Black: Input 13V DC. The fan starts to rotate.",
        "Purple-Black: Abnormal (check code 2502) if it outputs 0-13 V square wave (5 pulses/rotation), and the number of rotaion is not normal."
      ], 29, TS + " 1. (4) Drain pump"),
      e("Drain float switch (CN4F)", ["Float switch", "CN4F", "Drain float switch", "2502"], "Check method", "Drain float switch (CN4F)", "(5) Drain float switch (CN4F).", [], [
        "Disconnect the connector, and measure the resistance between terminals with a tester.",
        "Position of the moving part Up: Normal Short. Abnormal: (any position but short).",
        "Position of the moving part Down: Normal Open. Abnormal: (any position but open)."
      ], 29, TS + " 1. (5) Drain float switch (CN4F)"),
      e("Confirming drain discharge", ["Drain", "Drain discharge", "Drain pump", "SWE"], "Check method", "Confirming drain discharge", "7.3. Confirming drain discharge. From the Installation Manual KJ79M727H02, page 12.", [], [
        "Make sure that the drain-up mechanism operates normally for discharge and that there is no water leakage from the connections.",
        "Be sure to confirm the above in a period of heating operation.",
        "1. Remove the water supply port cover on the same side as the indoor unit piping.",
        "2. Fill water into the feed water pump using a feed water tank. In filling, be sure to put the end of the pump or tank in a drain pan. (If the insertion is incomplete, water may flow over the machine.)",
        "3. Perform the test run in cooling mode, or connect the connector to the ON side of SWE on the Indoor controller board. (The drain pump and the fan are forced to operate without any remote controller operation.) Make sure using a transparent hose that drain is discharged.",
        "4. After confirmation, cancel the test run mode, and turn off the main power. If the connector is connected to the ON side of SWE, disconnect it and connect it to the OFF side, and attach the water supply port cover into its original position."
      ], 12, "Installation Manual 7.3. Confirming drain discharge", { note: "Installation Manual KJ79M727H02, printed page 12." }),

      e("DC fan motor (CNMF)", ["Fan", "Fan motor", "CNMF", "4109", "4114"], "Check method", "DC fan motor (fan motor/indoor control board)", "2. DC fan motor (fan motor/indoor control board). Symptom: Indoor unit fan does not run.", [], [
        "CAUTION: A high voltage is applied to the connector for connection to the fan motor (CNMF). Do not unplug the connector CNMF with the unit energized to avoid damage to the indoor control board and fan motor.",
        "Follow the flowchart on page 30."
      ], 30, TS + " 2. DC fan motor (fan motor/indoor control board)"),

      e("CHECK flashes, unit stops", ["CHECK", "Check code"], "Operation manual troubleshooting", "It runs briefly, but soon stops", "The \"CHECK\" and check code flash on the liquid crystal display.", [
        "There are some obstacles at the air inlet and outlet of the indoor and outdoor units. Rerun after removal.",
        "The filter is filled with dust and dirt. Rerun after cleaning the filter. (Refer to section 5 \"Caring for the machine\".)"
      ], [], 8, "Operation Manual 6. Troubleshooting"),
      e("Drain sound after stop", ["Drain", "Drain pump", "Noise after stop"], "Operation manual troubleshooting", "The sound of the exhaust and rotation of the motor can still be heard after stop of running", "All lights are out except the ruled line and clock.", [
        "When other indoor units are engaged in cooling operation, the machine stops after running a drain-up mechanism for 3 minutes when air-cooling operation is stopped. Wait for 3 minutes."
      ], [], 8, "Operation Manual 6. Troubleshooting"),
      e("Intermittent drain sound after stop", ["Drain", "Drain pump", "Noise after stop"], "Operation manual troubleshooting", "The sound of the exhaust and the rotation of the motor can be heard intermittently after stop of running", "All lights are out except the ruled line and clock.", [
        "When other indoor units are engaged in cooling operation, drained water is brought in. If the drain water is collected, the drain-up mechanism initiates a draining operation. It soon stops. (If the noise occurs more than 2-3 times in an hour, ask for repair service.)"
      ], [], 8, "Operation Manual 6. Troubleshooting")
    ]
  };
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push(fam);
})(typeof window !== "undefined" ? window : globalThis);
