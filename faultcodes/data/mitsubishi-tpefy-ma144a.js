/* Mitsubishi TPEFYP-MA144A City Multi ceiling-concealed indoor unit troubleshooting. Transcribed from the manuals named in source. */
(function (root) {
  var fam = {
    "id": "mitsubishi-tpefy-ma144a",
    "brand": "Mitsubishi Electric",
    "family": "City Multi ceiling-concealed medium static ducted indoor unit (TPEFYP-MA144A, PEFY-P-NMAU)",
    "label": "Mitsubishi TPEFYP-MA144A / PEFY-P48 Indoor",
    "modelPrefixes": [
      "TPEFYP",
      "PEFYP48NMAU"
    ],
    "modelNote": "Model TPEFYP048MA144A on the nameplate. The Mitsubishi brand equivalent is PEFY-P48NMAU-E, per the Mitsubishi Electric product page. This list is written from the TPEFYP-MA144A service manual HWE2016A, which covers TPEFYP006 to TPEFYP054MA144A and TPEFYP018/030MA145A. The T-model indoor service manual has no full code table, so the error codes and their definitions and checks come from the City Multi system service handbook (Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D). The component checks come from the TPEFYP-MA144A service manual. Type the 4-digit code, like 2502, or the part, like Drain pump.",
    "source": {
      "name": "Service Manual, Ceiling Concealed, TPEFYP-MA144A, HWE2016A, with indoor error codes from the CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D",
      "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10006%5CT_TPEFYP-MA144A_SERVICE_.pdf",
      "note": "Mitsubishi Electric MyLinkDrive, the official document library. Page numbers are the printed manual pages."
    },
    "sources": [
      {
        "name": "Installation Manual, TPEFYP-MA144A, KJ79M727H02",
        "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10006%5CT_TPEFYP_MA144A_INSTALL_KJ79M727H02_07-21.pdf",
        "note": "Cited only on the drain discharge confirmation entry, printed page 12."
      },
      {
        "name": "Operation Manual, TPEFYP-MA144A, KJ79M728H01",
        "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10006%5CKJ79M728H01_w.pdf",
        "note": "Cited only on the operation manual troubleshooting entries, printed page 8."
      },
      {
        "name": "Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D",
        "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10006%5CM_PUHY-P_PUHY-EP_SERVICE_.pdf",
        "note": "City Multi system handbook, chapter 7 error codes. Page numbers on those entries are PDF pages; the printed page is shown as chapter 7 - N."
      }
    ],
    "refrigerant": true,
    "codeNote": "These error codes come from the City Multi system service handbook (Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D), because the T-model indoor manual has no full code table. When an error occurs, the error code, error unit, refrigerant address, unit model name, and serial number appear on the remote controller and the operation LED blinks (Operation Manual, page 8). An error code on the main display means an error is occurring but the indoor unit can keep its operation. Note the error code.",
    "entries": [
      {
        "code": "Drain pump control (Cool, Drying)",
        "codes": [
          "Drain pump",
          "Condensate pump"
        ],
        "kind": "Control description",
        "name": "Drain pump control, Cool and Drying operation",
        "meaning": "Drain pump control and float switch control.",
        "causes": [],
        "checks": [
          "(1) Drain pump control: Always drain pump ON during the Cool and Drying mode operation. (Regardless of the thermo ON/OFF)",
          "When the operation mode has changed from the Cool or Drying to the others (including Stop), OFF the control after the drain pump ON for 3 minutes.",
          "(2) Float switch control: Float switch control judges whether the sensor is in the air or in the water by turning the float switch ON/OFF.",
          "In the water: Detected that the float switch is ON for 15 seconds.",
          "In the air: Detected that the float switch is OFF for 15 seconds."
        ],
        "page": 15,
        "pageLabel": "15",
        "section": "[VII Microprocessor Control] 3. Drain pump"
      },
      {
        "code": "Drain pump control (Fan)",
        "codes": [
          "Drain pump",
          "Condensate pump"
        ],
        "kind": "Control description",
        "name": "Drain pump control, Fan operation",
        "meaning": "Drain pump control and float switch control.",
        "causes": [],
        "checks": [
          "(1) Drain pump control: The drain pump turns ON for the specified amount of time when any of the following conditions is met:",
          "1) ON for 3 minutes after the operation mode is switched from Cool or Drying to another operation mode (Fan).",
          "2) ON for 6 minutes after the float switch is submerged in the water when the float switch control judges the sensor is in the water.",
          "(2) Float switch control: Float switch control judges whether the sensor is in the air or in the water by turning the float switch ON/OFF.",
          "In the water: Detected that the float switch is ON for 15 seconds.",
          "In the air: Detected that the float switch is OFF for 15 seconds."
        ],
        "page": 17,
        "pageLabel": "17",
        "section": "[VII Microprocessor Control] 3. Fan operation, 2. Drain pump"
      },
      {
        "code": "0404",
        "codes": [
          "0404"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Indoor unit control-related errors",
        "meaning": "Indoor controller board Abnormal if data cannot be read normally from the nonvolatile memory of the indoor controller board.",
        "causes": [],
        "checks": [
          "Replace indoor controller board."
        ],
        "page": 183,
        "pageLabel": "chapter 7 - 8",
        "section": "7-2-2",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 8."
      },
      {
        "code": "2500",
        "codes": [
          "2500"
        ],
        "kind": "Error code, City Multi handbook, Models with a float switch",
        "name": "Drain sensor submergence",
        "meaning": "1) If an immersion of the float switch in the water is detected while the unit is in any mode other than the Cool/Dry mode and when the drain pump goes from OFF to ON, this condition is considered preliminary water leakage. While this error is being detected, humidifier output cannot be turned on. 2) If the drain pump turns on within one hour after preliminary water leakage is detected and the above-mentioned condition is detected two consecutive times, water leakage error water leakage is detected, and \"2500\" appears on the monitor. 3) Detection of water leakage is also performed while the unit is stopped. 4) Preliminary water leakage is cancelled when the following conditions are met: One hour after the preliminary water leakage was detected, it is not detected that the drain pump goes from OFF to ON; The operation mode is changed to Cool/Dry; The liquid pipe temperature minus the inlet temperature is - 10°C [-18°F] or less.",
        "causes": [
          "(1) Drain water drainage problem: Clogged drain pump; Clogged drain piping; Backflow of drain water from other units",
          "(2) Stuck float switch",
          "(3) Float switch failure"
        ],
        "checks": [
          "(1) Check for proper drainage.",
          "(2) Check for normal operation of the float switch. Check for slime in the moving parts of the float switch.",
          "(3) Check the resistance with the float switch turned on and turned off."
        ],
        "page": 189,
        "pageLabel": "chapter 7 - 14",
        "section": "7-4-2",
        "note": "Models with a float switch. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 14."
      },
      {
        "code": "2502",
        "codes": [
          "2502",
          "Drain pump",
          "Condensate pump"
        ],
        "kind": "Check code",
        "name": "Drain pump",
        "meaning": "(4) Drain pump. Check code 2502.",
        "causes": [
          "From the City Multi handbook, 7-4-4 Error Code [2502] (Models with a float switch):",
          "(1) Drain pump failure",
          "(2) Drain water drainage problem: Clogged drain pump; Clogged drain piping",
          "(3) Stuck float switch",
          "(4) Float switch failure",
          "(5) Indoor unit control board failure: Drain pump drive circuit failure; Float switch input circuit failure",
          "(6) Wrong dipswitch setting on the indoor unit controller board: Dipswitch for the new indoor unit controller board was wrongly set to \"unit model without drain pump\" instead of \"unit model with drain pump\" when the board was replaced."
        ],
        "checks": [
          "1. Check if the drain float switch works properly.",
          "2. Check if the drain pump works and drains water properly in cooling operation.",
          "3. If no water drains, confirm that the check code 2502 will not be displayed 10 minutes after the operation starts.",
          "Note: The drain pump for this model is driven by the internal DC motor of controller board, so it is not possible to measure the resistance between the terminals.",
          "Normal: Red-Black: Input 13V DC. The fan starts to rotate.",
          "Purple-Black: Abnormal (check code 2502) if it outputs 0-13 V square wave (5 pulses/rotation), and the number of rotaion is not normal.",
          "City Multi handbook checks, 7-4-4 Error Code [2502] (Models with a float switch):",
          "(1) Check for proper functioning of the drain pump mechanism",
          "(2) Check for proper drainage.",
          "(3) Check for normal operation of the float switch. Check for slime in the moving parts of the float switch.",
          "(4) Check the resistance with the float switch turned on and turned off.",
          "(5) Replace indoor unit control board.",
          "(6) Check for proper dipswitch model setting on the indoor unit controller board."
        ],
        "page": 29,
        "pageLabel": "29",
        "section": "[VIII Troubleshooting] [1] Troubleshooting 1. (4) Drain pump",
        "note": "Causes and the second set of checks: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 16."
      },
      {
        "code": "Drain float switch (CN4F)",
        "codes": [
          "Float switch",
          "CN4F",
          "Drain float switch",
          "2502"
        ],
        "kind": "Check method",
        "name": "Drain float switch (CN4F)",
        "meaning": "(5) Drain float switch (CN4F).",
        "causes": [],
        "checks": [
          "Disconnect the connector, and measure the resistance between terminals with a tester.",
          "Position of the moving part Up: Normal Short. Abnormal: (any position but short).",
          "Position of the moving part Down: Normal Open. Abnormal: (any position but open)."
        ],
        "page": 29,
        "pageLabel": "29",
        "section": "[VIII Troubleshooting] [1] Troubleshooting 1. (5) Drain float switch (CN4F)"
      },
      {
        "code": "Confirming drain discharge",
        "codes": [
          "Drain",
          "Drain discharge",
          "Drain pump",
          "SWE"
        ],
        "kind": "Check method",
        "name": "Confirming drain discharge",
        "meaning": "7.3. Confirming drain discharge. From the Installation Manual KJ79M727H02, page 12.",
        "causes": [],
        "checks": [
          "Make sure that the drain-up mechanism operates normally for discharge and that there is no water leakage from the connections.",
          "Be sure to confirm the above in a period of heating operation.",
          "1. Remove the water supply port cover on the same side as the indoor unit piping.",
          "2. Fill water into the feed water pump using a feed water tank. In filling, be sure to put the end of the pump or tank in a drain pan. (If the insertion is incomplete, water may flow over the machine.)",
          "3. Perform the test run in cooling mode, or connect the connector to the ON side of SWE on the Indoor controller board. (The drain pump and the fan are forced to operate without any remote controller operation.) Make sure using a transparent hose that drain is discharged.",
          "4. After confirmation, cancel the test run mode, and turn off the main power. If the connector is connected to the ON side of SWE, disconnect it and connect it to the OFF side, and attach the water supply port cover into its original position."
        ],
        "page": 12,
        "pageLabel": "12",
        "section": "Installation Manual 7.3. Confirming drain discharge",
        "note": "Installation Manual KJ79M727H02, printed page 12."
      },
      {
        "code": "2503",
        "codes": [
          "2503"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Drain sensor (Thd) fault",
        "meaning": "If the open or short circuit of the thermistor has been detected for 30 seconds, this condition is considered to be a preliminary error, and the unit goes into the 3-minute restart delay mode.; If another episode of the above condition is detected during the preliminary error, this is considered a drain sensor error.(If the short or open circuit of the thermistor is no longer detected, normal operation will be restored in 3 minutes.); This error is detected when one of the following conditions are met. ∗During Cool/Dry operation ∗Liquid pipe temperature minus inlet temperature is equal to or smaller than -10°C [-18°F] (except during the defrost cycle) ∗When the liquid temperature thermistor or suction temperature thermistor or short or open circuited. ∗Drain pump is in operation. ∗One hour has elapsed since the drain sensor went off.",
        "causes": [
          "(1) Faulty connector (CN31) insertion.",
          "(2) Broken or semi-broken thermistor wire",
          "(3) Thermistor failure",
          "(4) Indoor unit control board (error detection circuit) failure"
        ],
        "checks": [
          "(1) 1) Check for connector connection failure. Reinsert the connector, restart the operation, and check for proper operation.",
          "(2) 2) Check for a broken thermistor wire.",
          "(3) 3) Check the resistance of the thermistor. 0°C [32°F]: 6.0 kΩ; 10°C [50°F]: 3.9 kΩ; 20°C [68°F]: 2.6 kΩ; 30°C [86°F]: 1.8 kΩ; 40°C [104°F]: 1.3 kΩ.",
          "(4) 4) Replace the indoor unit control board if the problem recurs when the unit is operated with the No.-1 and No.-2 pins on the drain sensor connector (CN31) being short-circuited. If the above item checks out OK, there are no problems with the drain sensor. Turn off the power and turn it back on."
        ],
        "page": 192,
        "pageLabel": "chapter 7 - 17",
        "section": "7-4-5",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 17."
      },
      {
        "code": "4109",
        "codes": [
          "4109"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Indoor unit fan operation error",
        "meaning": "1) Connector CN28 has remained open-circuited for 100 consecutive seconds during operation.",
        "causes": [
          "(1) Auxiliary relay fault",
          "(2) Connector (CN28) is disconnected.",
          "(3) Blown fuse",
          "(4) Motor error (thermistor error inside the motor)"
        ],
        "checks": [
          "The coil or the wiring of the auxiliary relay connected to CN28 is faulty.",
          "Check the connector for proper connection.",
          "Check the fuse on the control circuit board.",
          "Check the unit fan for proper operation in the test run mode.",
          "If no problems are found with items 1 through 3 above and the fan does not operate, replace the motor."
        ],
        "page": 198,
        "pageLabel": "chapter 7 - 23",
        "section": "7-6-3",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 23. The TPEFYP-MA144A service manual HWE2016A names this code on printed page 20. See also the DC fan motor check, service manual printed page 30."
      },
      {
        "code": "4114",
        "codes": [
          "4114"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Indoor unit fan motor error",
        "meaning": "When the fan motor output from the indoor unit circuit board is ON and when the rotation speed input from the fan motor cannot be detected for 30 seconds or more",
        "causes": [
          "(1) Fan motor connector contact failure",
          "(2) Contact failure of the relay connector for the fan motor",
          "(3) Indoor unit circuit board failure",
          "(4) Fan motor fault"
        ],
        "checks": [
          "Check the fan motor connector CNMF for proper connection.",
          "Check the relay connector for the fan motor for proper connection.",
          "Remove the fan motor connector CNMF and check the voltage at the indoor unit circuit board.",
          "Testing point 1. 280 VDC (Between CNMF1 (+) and CNMF4 (-)) 2. 15 VDC (Between CNMF5 (+) and CNMF4 (-)) Replace the indoor unit circuit board if the voltage is abnormal.",
          "If the 4114 error persists after the indoor unit circuit board is replaced, replace the fan motor as well.",
          "Replace the fan motor if the voltage is normal in step (3) above.",
          "If the 4114 error persists after the fan motor is replaced, replace the indoor unit circuit board as well."
        ],
        "page": 199,
        "pageLabel": "chapter 7 - 24",
        "section": "7-6-4",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 24. The TPEFYP-MA144A service manual HWE2016A names this code on printed page 20. See also the DC fan motor check, service manual printed page 30."
      },
      {
        "code": "DC fan motor (CNMF)",
        "codes": [
          "Fan",
          "Fan motor",
          "CNMF",
          "4109",
          "4114"
        ],
        "kind": "Check method",
        "name": "DC fan motor (fan motor/indoor control board)",
        "meaning": "2. DC fan motor (fan motor/indoor control board). Symptom: Indoor unit fan does not run.",
        "causes": [],
        "checks": [
          "CAUTION: A high voltage is applied to the connector for connection to the fan motor (CNMF). Do not unplug the connector CNMF with the unit energized to avoid damage to the indoor control board and fan motor.",
          "Follow the flowchart on page 30."
        ],
        "page": 30,
        "pageLabel": "30",
        "section": "[VIII Troubleshooting] [1] Troubleshooting 2. DC fan motor (fan motor/indoor control board)"
      },
      {
        "code": "4116",
        "codes": [
          "4116"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "RPM error/Motor error",
        "meaning": "Indoor unit: If detected less than 180rpm or more than 2000rpm, the indoor unit will restart and keep running for 3 minutes. If detected again, the display will appear.",
        "causes": [
          "(1) Board failure",
          "(2) Motor malfunction",
          "(3) Solenoid switch malfunction"
        ],
        "checks": [
          "Replace the board.",
          "Check for the motor and the solenoid switch."
        ],
        "page": 199,
        "pageLabel": "chapter 7 - 24",
        "section": "7-6-5",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 24."
      },
      {
        "code": "Thermistor (TH21, TH22, TH23)",
        "codes": [
          "Thermistor",
          "TH21",
          "TH22",
          "TH23",
          "5101"
        ],
        "kind": "Check method",
        "name": "Thermistor",
        "meaning": "1. Component and check points, (1) Thermistor: Room temperature thermistor (TH21), Liquid pipe thermistor (TH22), Gas pipe thermistor (TH23).",
        "causes": [],
        "checks": [
          "Disconnect the connector and measure the resistance between terminals with a tester. (Ambient temperature 10°C - 30°C [50°F-86°F])",
          "Normal: 4.3k - 9.6k. Abnormal: Open or short. (Refer to the thermistor characteristic graph below.)",
          "1) Thermistor characteristic graph, low-temperature thermistor: Room temperature thermistor (TH21), Liquid pipe thermistor (TH22), Gas pipe thermistor (TH23), Drain sensor (DS).",
          "0°C 32°F 15k; 10°C 50°F 9.6k; 20°C 68°F 6.3k; 25°C 77°F 5.2k; 30°C 86°F 4.3k; 40°C 104°F 3.0k."
        ],
        "page": 26,
        "pageLabel": "26",
        "section": "[VIII Troubleshooting] [1] Troubleshooting 1. Check methods, 1. (1) Thermistor"
      },
      {
        "code": "5101",
        "codes": [
          "5101"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Return air temperature sensor (TH21) fault (Indoor unit)",
        "meaning": "7-7-1 Error Code [5101, 5102, 5103, 5104]. If a short or an open is detected during thermostat ON, the outdoor unit turns to anti-restart mode for 3 minutes. When the error is not restored after 3 minutes (if restored, the outdoor unit runs normally), the outdoor unit makes an error stop. Short: detectable at 90°C [194°F] or higher. Open: detectable at -40°C [-40°F] or lower. Sensor error at gas-side cannot be detected under the following conditions: During heating operation; During cooling operation for 3 minutes after the compressor turns on.",
        "causes": [
          "(1) Thermistor failure",
          "(2) Connector contact failure",
          "(3) Disconnected wire or partial disconnected thermistor wire",
          "(4) Unattached thermistor or contact failure",
          "(5) Indoor board (detection circuit) failure"
        ],
        "checks": [
          "Check the thermistor resistor. 0°C [32°F]: 15 kΩ; 10°C [50°F]: 9.7 kΩ; 20°C [68°F]: 6.4 kΩ; 30°C [86°F]: 4.3 kΩ; 40°C [104°F]: 3.1 kΩ.",
          "Check the connector contact. When no fault is found, the indoor board is a failure."
        ],
        "page": 215,
        "pageLabel": "chapter 7 - 40",
        "section": "7-7-1",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 40. The TPEFYP-MA144A service manual HWE2016A names this code on printed page 20. See also the thermistor check, TPEFYP-MA144A service manual printed page 26."
      },
      {
        "code": "5102",
        "codes": [
          "5102"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Pipe temperature sensor (TH22) fault (Indoor unit)",
        "meaning": "7-7-1 Error Code [5101, 5102, 5103, 5104]. If a short or an open is detected during thermostat ON, the outdoor unit turns to anti-restart mode for 3 minutes. When the error is not restored after 3 minutes (if restored, the outdoor unit runs normally), the outdoor unit makes an error stop. Short: detectable at 90°C [194°F] or higher. Open: detectable at -40°C [-40°F] or lower. Sensor error at gas-side cannot be detected under the following conditions: During heating operation; During cooling operation for 3 minutes after the compressor turns on.",
        "causes": [
          "(1) Thermistor failure",
          "(2) Connector contact failure",
          "(3) Disconnected wire or partial disconnected thermistor wire",
          "(4) Unattached thermistor or contact failure",
          "(5) Indoor board (detection circuit) failure"
        ],
        "checks": [
          "Check the thermistor resistor. 0°C [32°F]: 15 kΩ; 10°C [50°F]: 9.7 kΩ; 20°C [68°F]: 6.4 kΩ; 30°C [86°F]: 4.3 kΩ; 40°C [104°F]: 3.1 kΩ.",
          "Check the connector contact. When no fault is found, the indoor board is a failure."
        ],
        "page": 215,
        "pageLabel": "chapter 7 - 40",
        "section": "7-7-1",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 40. See also the thermistor check, TPEFYP-MA144A service manual printed page 26."
      },
      {
        "code": "5103",
        "codes": [
          "5103"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Gas-side pipe temperature sensor (TH23) fault (Indoor unit)",
        "meaning": "7-7-1 Error Code [5101, 5102, 5103, 5104]. If a short or an open is detected during thermostat ON, the outdoor unit turns to anti-restart mode for 3 minutes. When the error is not restored after 3 minutes (if restored, the outdoor unit runs normally), the outdoor unit makes an error stop. Short: detectable at 90°C [194°F] or higher. Open: detectable at -40°C [-40°F] or lower. Sensor error at gas-side cannot be detected under the following conditions: During heating operation; During cooling operation for 3 minutes after the compressor turns on.",
        "causes": [
          "(1) Thermistor failure",
          "(2) Connector contact failure",
          "(3) Disconnected wire or partial disconnected thermistor wire",
          "(4) Unattached thermistor or contact failure",
          "(5) Indoor board (detection circuit) failure"
        ],
        "checks": [
          "Check the thermistor resistor. 0°C [32°F]: 15 kΩ; 10°C [50°F]: 9.7 kΩ; 20°C [68°F]: 6.4 kΩ; 30°C [86°F]: 4.3 kΩ; 40°C [104°F]: 3.1 kΩ.",
          "Check the connector contact. When no fault is found, the indoor board is a failure."
        ],
        "page": 215,
        "pageLabel": "chapter 7 - 40",
        "section": "7-7-1",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 40. See also the thermistor check, TPEFYP-MA144A service manual printed page 26."
      },
      {
        "code": "5701",
        "codes": [
          "5701"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Loose float switch connector",
        "meaning": "Detection of the disconnected float switch (open-phase condition) during operation",
        "causes": [],
        "checks": [
          "(1) CN4F disconnection or contact failure: Check for disconnection of the connector (CN4F) on the indoor unit control board."
        ],
        "page": 222,
        "pageLabel": "chapter 7 - 47",
        "section": "7-7-14",
        "note": "Float switch, condensate. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 47."
      },
      {
        "code": "6***, 7***",
        "codes": [
          "6",
          "7",
          "Transmission error"
        ],
        "kind": "Error code",
        "name": "Transmission error",
        "meaning": "Named in the service manual as Error code: 6***, 7***. Heater On signal can not be output in the following cases for safety reasons: Transmission error (Error code: 6***, 7***).",
        "causes": [],
        "checks": [
          "The City Multi handbook defines the indoor unit transmission error codes in the 6000 and 7000 ranges. See the entries for 6600, 6602, 6603, 6606, 6607, 6608, 6831, 6832, 6833, 6834, 6840, 6841, 6842, 6843, 6846, 7101 and 7111 in this list."
        ],
        "page": 20,
        "pageLabel": "20",
        "section": "[VII Microprocessor Control] 7. Heater control",
        "note": "The service manual names this code group but gives no separate definition or check for it."
      },
      {
        "code": "6600",
        "codes": [
          "6600"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Address overlap",
        "meaning": "An error in which signals from more than one indoor units with the same address are received Detail code 001: Detection of overlapped address in centralized control system Detail code 002: Detection of overlapped address in indoor unit system The address and attribute that appear on the remote controller indicate the controller that detected the error.",
        "causes": [
          "Two or more of the following have the same address: Outdoor units, indoor units, LOSSNAY units, controllers such as ME remote controllers. <Example> 6600 \"01\" appears on the remote controller Unit #01 detected the error. Two or more units in the system have 01 as their address.",
          "Signals are distorted by the noise on the transmission line."
        ],
        "checks": [
          "Find the unit that has the same address as that of the error source.Once the unit is found, correct the address.",
          "Then, turn off the outdoor units, indoor units, and LOSSNAY units, keep them all turned off for at least five minutes, and turn them back on.; When air conditioning units are operating normally despite the address overlap error Check the transmission wave shape and noise on the transmission line.",
          "Refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]"
        ],
        "page": 224,
        "pageLabel": "chapter 7 - 49",
        "section": "7-8-3",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 49."
      },
      {
        "code": "6602",
        "codes": [
          "6602"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Transmission processor hardware error",
        "meaning": "Although \"0\" was surely transmitted by the transmission processor, \"1\" is displayed on the transmission line. Detail code 001: Transmission processor hardware error in centralized control system Detail code 002: Transmission processor hardware error in indoor unit system The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
        "causes": [
          "1) When the wiring work of or the polarity of either the indoor or outdoor transmission line is performed or is changed while the power is on, the transmitted data will collide, the wave shape will be changed, and an error will be detected.",
          "2) Grounding fault of the transmission line",
          "3) When grouping the indoor units that are connected to different outdoor units, the male power supply connectors on the multiple outdoor units are connected to the female power supply switch connector (CN40).",
          "4) When the power supply unit for transmission lines is used in the system connected with MELANS, the male power supply connector is connected to the female power supply switch connector (CN40) on the outdoor unit.",
          "5) Controller failure of the source of the error",
          "6) When the transmission data is changed due to the noise on the transmission line",
          "7) Voltage is not applied on the transmission line for centralized control (in case of grouped indoor units connected to different outdoor units or in case of the system connected with MELANS)"
        ],
        "checks": [],
        "page": 225,
        "pageLabel": "chapter 7 - 50",
        "section": "7-8-5",
        "note": "Follow the flowchart on page 225 (printed chapter 7 - 50). Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 50."
      },
      {
        "code": "6603",
        "codes": [
          "6603"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Transmission line bus busy error",
        "meaning": "Generated error when the command cannot be transmitted for 4-10 minutes in a row due to bus-busy; Generated error when the command cannot be transmitted to the transmission line for 4-10 minutes in a row due to noise Detail code 001: Transmission Bus-Busy error in centralized control system Detail code 002: Transmission Bus-Busy error in indoor unit system The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
        "causes": [
          "(1) The transmission processor cannot be transmitted as the short-wavelength voltage like noise exists consecutively on the transmission line.",
          "(2) Error source controller failure"
        ],
        "checks": [
          "(1) Check the transmission wave shape and noise on the transmission line. Refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
          "No noise indicates that the error source controller is a failure.",
          "If noise exists, investigate the noise."
        ],
        "page": 226,
        "pageLabel": "chapter 7 - 51",
        "section": "7-8-6",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 51."
      },
      {
        "code": "6606",
        "codes": [
          "6606"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Communication error between device processor and transmission processor or M-NET processor",
        "meaning": "Communication error between device processor on circuit board and transmission processor or M-NET processor Detail code 003: Communication error between device processor on circuit board and M-NET processor The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
        "causes": [
          "Data is not properly transmitted due to accidental erroneous operation of the controller of the error source.",
          "Error source controller failure"
        ],
        "checks": [
          "Turn off the power source of the outdoor and the indoor units.(When the power source is turned off separately, the microcomputer will not be reset, and the error will not be corrected.) → If the same error occurs, the error source controller is a failure."
        ],
        "page": 226,
        "pageLabel": "chapter 7 - 51",
        "section": "7-8-7",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 51."
      },
      {
        "code": "6607",
        "codes": [
          "6607"
        ],
        "kind": "Error code, City Multi handbook, Source: Indoor Unit (IC)",
        "name": "No ACK error",
        "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
        "causes": [
          "Which table to use, ME remote controller (RC), MA remote controller (MA): Single refrigerant system: Troubleshooting problems for indoor units (A). Grouped operation of multiple refrigerant systems: Troubleshooting problems for indoor units (A) and Troubleshooting problems for all units (A).",
          "Which table to use, System controller (SC): Part of the indoor units (IC) are experiencing problems: Troubleshooting problems for indoor units (A). All indoor units (IC) in the same system are experiencing problems: Troubleshooting problems for all units (B). All indoor units (IC) are experiencing problems: Troubleshooting problems for indoor units (B) and Troubleshooting problems for all units (B).",
          "(1) Troubleshooting problems for indoor units (A): (1) Incidental cause",
          "(1) Troubleshooting problems for indoor units (A): (2) When IC unit address is changed or modified during operation.",
          "(1) Troubleshooting problems for indoor units (A): (3) Faulty or disconnected IC transmission wiring",
          "(1) Troubleshooting problems for indoor units (A): (4) Disconnected IC connector (CN2M)",
          "(1) Troubleshooting problems for indoor units (A): (5) Indoor unit controller failure",
          "(1) Troubleshooting problems for indoor units (A): (6) ME remote controller failure",
          "(2) Troubleshooting problems for indoor units (B): (1) When the power supply unit for transmission lines is used and the male power supply connector is connected to the female power supply switch connector (CN40) for the transmission line for centralized control",
          "(2) Troubleshooting problems for indoor units (B): (2) Disconnection or shutdown of the power source of the power supply unit for transmission line",
          "(2) Troubleshooting problems for indoor units (B): (3) System controller (MELANS) malfunction"
        ],
        "checks": [
          "(1) Troubleshooting problems for indoor units (A): 1) Turn off the outdoor/indoor units for 5 or more minutes, and turn them on again.",
          "(1) Troubleshooting problems for indoor units (A): 2) If the error is accidental, it will run normally. If not, check the causes (2) - (6).",
          "(2) Troubleshooting problems for indoor units (B): 1) Check voltage of the transmission line for centralized control.",
          "(2) Troubleshooting problems for indoor units (B): 20 V or more: Check (1) on the left.",
          "(2) Troubleshooting problems for indoor units (B): Less than 20 V: Check (2) on the left.",
          "(2) Troubleshooting problems for indoor units (B): 2) Check the causes of the error indicated by the error codes listed in items (1) through (3) in the \"Cause\" column."
        ],
        "page": 228,
        "pageLabel": "chapter 7 - 53",
        "section": "7-8-9",
        "note": "Error Source Address = Indoor Unit (IC). Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 53. Troubleshooting problems for indoor units (B) continues on printed page chapter 7 - 54."
      },
      {
        "code": "6608",
        "codes": [
          "6608"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "No response error",
        "meaning": "When no response command is returned although acknowledgement (ACK) is received after transmission, an error is detected.; When the data is transmitted 10 times in a row with 3 seconds interval, an error is detected on the transmission side. The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
        "causes": [
          "1) The transmission line work is performed while the power is on, the transmitted data will collide, and the wave shape will be changed.",
          "2) The transmission is sent and received repeatedly due to noise.",
          "3) Decrease of transmission line voltage/signal by exceeding acceptable range of transmission wiring. Farthest: 200m [656ft] or less. Remote controller wiring: 12m [39ft] or less.",
          "4) The transmission line voltage/signal is decreased due to erroneous sizing of transmission line. Wire diameter: 1.25mm2[AWG16] or more."
        ],
        "checks": [
          "1) When an error occurs during commissioning, turn off the power sources for the outdoor unit, indoor unit, and LOSSNAY for 5 or more minutes, and then turn them on again.; When they return to normal operation, the cause of the error is the transmission line work performed with the power on.; If an error occurs again, check the cause 2).",
          "2) Check 3) and 4) above.; If the cause is found, correct it.; If no cause is found, check 3).",
          "3) Check the transmission waveform, and check the transmission line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
          "Noise is the most possible cause of the error \"6608\"."
        ],
        "page": 235,
        "pageLabel": "chapter 7 - 60",
        "section": "7-8-15",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 60."
      },
      {
        "code": "6831",
        "codes": [
          "6831"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "MA remote controller signal reception error (No signal reception)",
        "meaning": "Communication between the MA remote controller and the indoor unit is not done properly.; No proper data has been received for 3 minutes.",
        "causes": [
          "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit.",
          "2) All the remote controllers are set to SUB.",
          "3) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units.",
          "4) The remote controller is removed after the installation without turning the power source off.",
          "5) Noise interference on the remote controller transmission lines.",
          "6) Faulty circuit that is on the indoor board and performs transmission/ reception of the signal from the remote controller.",
          "7) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller."
        ],
        "checks": [
          "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
          "2) Confirm that the power is supplied to the main power source and the remote controller line.",
          "3) Confirm that MA remote controller's capacity limit is not exceeded.",
          "4) Check the sub/main setting of the MA remote controllers. One of them must be set to MAIN.",
          "5) Diagnose the remote controller (described in the remote controller installation manual). [OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller. [6832, 6833, ERC]: Due to noise interference <Go to 6)>",
          "6) Check the transmission waveform, and check the MA remote controller line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
          "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
          "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
        ],
        "page": 236,
        "pageLabel": "chapter 7 - 61",
        "section": "7-8-16",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 61."
      },
      {
        "code": "6832",
        "codes": [
          "6832"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "MA remote controller signal transmission error (Synchronization error)",
        "meaning": "MA remote controller and the indoor unit is not done properly.; Failure to detect opening in the transmission path and unable to send signals ∗Indoor unit: 3 minutes ∗Remote controller: 6 seconds",
        "causes": [
          "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit",
          "2) 2 or more remote controllers are set to MAIN",
          "3) Overlapped indoor unit address",
          "4) Noise interference on the remote controller lines",
          "5) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units.",
          "6) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller"
        ],
        "checks": [
          "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
          "2) Confirm that the power is supplied to the main power source and the remote controller line.",
          "3) Confirm that MA remote controller's capacity limit is not exceeded.",
          "4) Check the sub/main setting of the MA remote controllers.One of them must be set to MAIN.",
          "5) Diagnose the remote controller (described in the remote controller installation manual).",
          "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
          "[6832, 6833, ERC]: Due to noise interference <Go to 6)>",
          "6) Check the transmission waveform, and check the MA remote controller line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
          "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
          "The following status can be confirmed on LED1 and 2 on the indoor unit board.; If LED1 is lit, the main power source of the indoor unit is turned on.; If LED2 is lit, the MA remote controller line is being powered."
        ],
        "page": 237,
        "pageLabel": "chapter 7 - 62",
        "section": "7-8-17",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 62."
      },
      {
        "code": "6833",
        "codes": [
          "6833"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "MA remote controller signal transmission error (Hardware error)",
        "meaning": "Communication between the MA remote controller and the indoor unit is not done properly.; An error occurs when the transmitted data and the received data differ for 30 times in a row.",
        "causes": [
          "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit",
          "2) 2 or more remote controllers are set to MAIN",
          "3) Overlapped indoor unit address",
          "4) Noise interference on the remote controller lines",
          "5) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units.",
          "6) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller"
        ],
        "checks": [
          "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
          "2) Confirm that the power is supplied to the main power source and the remote controller line.",
          "3) Confirm that MA remote controller's capacity limit is not exceeded.",
          "4) Check the sub/main setting of the MA remote controllers. One of them must be set to MAIN.",
          "5) Diagnose the remote controller (described in the remote controller installation manual). [OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller. [6832, 6833, ERC]: Due to noise interference <Go to 6)>",
          "6) Check the transmission waveform, and check the MA remote controller line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
          "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
          "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
        ],
        "page": 238,
        "pageLabel": "chapter 7 - 63",
        "section": "7-8-18",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 63."
      },
      {
        "code": "6834",
        "codes": [
          "6834"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "MA remote controller signal reception error (Start bit detection error)",
        "meaning": "Communication between the MA remote controller and the indoor unit is not done properly.; No proper data has been received for 2 minutes.",
        "causes": [
          "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit.",
          "2) All the remote controllers are set to SUB.",
          "3) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units.",
          "4) The remote controller is removed after the installation without turning the power source off.",
          "5) Noise interference on the remote controller transmission lines.",
          "6) Faulty circuit that is on the indoor board and performs transmission/ reception of the signal from the remote controller.",
          "7) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller."
        ],
        "checks": [
          "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
          "2) Confirm that the power is supplied to the main power source and the remote controller line.",
          "3) Confirm that MA remote controller's capacity limit is not exceeded.",
          "4) Check the sub/main setting of the MA remote controllers.One of them must be set to MAIN.",
          "5) Diagnose the remote controller (described in the remote controller installation manual).",
          "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
          "[6832, 6833, ERC]: Due to noise interference <Go to 6)>",
          "6) Check the transmission waveform, and check the MA remote controller line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
          "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
          "The following status can be confirmed on LED1 and 2 on the indoor unit board.; If LED1 is lit, the main power source of the indoor unit is turned on; If LED2 is lit, the MA remote controller line is being powered."
        ],
        "page": 239,
        "pageLabel": "chapter 7 - 64",
        "section": "7-8-19",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 64."
      },
      {
        "code": "6840",
        "codes": [
          "6840"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Indoor-outdoor communication: Reception error",
        "meaning": "Abnormal if indoor controller board could not receive any signal normally for 6 minutes after turning the power on; Abnormal if indoor controller board could not receive any signal normally for 3 minutes.; Consider the unit as abnormal under the following condition. When 2 or more indoor units are connected to an outdoor unit, indoor controller board could not receive a signal for 3 minutes from outdoor controller circuit board, a signal which allows outdoor controller circuit board to transmit signals.",
        "causes": [
          "(1) Contact failure, short circuit or miswiring (converse wiring) of indoor/outdoor unit connecting wire.",
          "(2) Defective transmitting receiving circuit of outdoor controller circuit board.",
          "(3) Defective transmitting receiving circuit of indoor controller board.",
          "(4) Noise has entered into indoor/outdoor unit connecting wire.",
          "(5) Defective fan motor",
          "(6) Defective rush current resistor of outdoor power circuit board"
        ],
        "checks": [
          "(1) Check disconnecting or looseness of indoor/outdoor unit connecting wire of indoor unit or outdoor unit. Check all the units in case of twin/triple/quadruple indoor unit system.",
          "(2) (3) Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board or outdoor controller circuit board.",
          "(5) Turn the power off, and detach fan motor from connector (CNF1, 2). Then turn the power on again. If abnormality is not displayed, replace fan motor. If abnormality is displayed, replace outdoor controller circuit board.",
          "(6) Check the rush current resistor on outdoor power circuit board with tester. If open is detected, replace the power circuit board.",
          "Note: Refer also to the Service Handbook for the indoor units."
        ],
        "page": 240,
        "pageLabel": "chapter 7 - 65",
        "section": "7-8-20",
        "note": "A control indoor/outdoor communication. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 65."
      },
      {
        "code": "6841",
        "codes": [
          "6841"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "A control communication synchronism not recover",
        "meaning": "Indoor/outdoor unit communication error (Outdoor unit); Abnormal if \"0\" receiving is detected 30 times continuously though outdoor controller circuit board has transmitted \"1\".; Abnormal if outdoor controller circuit board could not find blank of transmission path for 3 minutes.",
        "causes": [
          "(1) Indoor/outdoor unit connecting wire has contact failure.",
          "(2) Defective communication circuit of outdoor controller circuit board.",
          "(3) Noise has entered power supply.",
          "(4) Noise has entered indoor/outdoor unit connecting wire."
        ],
        "checks": [
          "(1) Check disconnection or looseness of indoor/outdoor unit connecting wire.",
          "(2) Turn the power off, and on again to check. Replace outdoor controller circuit board if abnormality is displayed again.",
          "Note: Refer also to the Service Handbook for the indoor units."
        ],
        "page": 240,
        "pageLabel": "chapter 7 - 65",
        "section": "7-8-21",
        "note": "A control indoor/outdoor communication. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 65."
      },
      {
        "code": "6842",
        "codes": [
          "6842"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Indoor-outdoor communication: Transmission error",
        "meaning": "Indoor/outdoor unit communication error (Transmitting error) Abnormal if \"1\" receiving is detected 30 times continuously though indoor controller board has transmitted \"0\".",
        "causes": [
          "(1) Defective transmitting receiving circuit of indoor controller board",
          "(2) Noise has entered into power supply.",
          "(3) Noise has entered into outdoor control wire."
        ],
        "checks": [
          "(1) Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board.",
          "Note: Refer also to the Service Handbook for the indoor units."
        ],
        "page": 241,
        "pageLabel": "chapter 7 - 66",
        "section": "7-8-22",
        "note": "A control indoor/outdoor communication. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 66."
      },
      {
        "code": "6843",
        "codes": [
          "6843"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "A control communication start bit detection error",
        "meaning": "Indoor/outdoor unit communication error; Abnormal if indoor controller board could not receive any signal normally for 6 minutes after turning the power on.; Abnormal if indoor controller board could not receive any signal normally for 3 minutes.; Consider the unit as abnormal under the following condition. When 2 or more indoor units are connected to an outdoor unit, indoor controller board could not receive a signal for 3 minutes from outdoor controller circuit board, a signal which allows outdoor controller circuit board to transmit signals.",
        "causes": [
          "Indoor/outdoor unit communication error: (1) Contact failure, short circuit or miswiring (converse wiring) of indoor/outdoor unit connecting wire",
          "(2) Defective transmitting receiving circuit of outdoor controller circuit board.",
          "(3) Defective transmitting receiving circuit of indoor controller board.",
          "(4) Noise has entered into indoor/outdoor unit connecting wire.",
          "(5) Defective fan motor",
          "(6) Defective rush current resistor of outdoor power circuit board",
          "Indoor/outdoor unit communication error (Outdoor unit): (1) Contact failure of indoor/outdoor unit connecting wire",
          "(2) Defective communication circuit of outdoor controller circuit board",
          "(3) Defective communication circuit of indoor controller board",
          "(4) Noise has entered into indoor/outdoor unit connecting wire."
        ],
        "checks": [
          "Indoor unit side (1) Check disconnecting or looseness of indoor/outdoor unit connecting wire of all indoor units or outdoor units.",
          "Indoor unit side (2) (3) Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board or outdoor controller circuit board. Note: other indoor controller board may have defect.",
          "Indoor unit side (5) Turn the power off, and detach fan motor from connector (CNF1, 2). Then turn the power on again. If abnormality is not displayed, replace fan motor. If abnormality is displayed, replace outdoor controller circuit board.",
          "Indoor unit side (6) Check the rush current resistor on outdoor power circuit board with tester. If open is detected, replace the power circuit board.",
          "Outdoor unit side (1) Check disconnection or looseness of indoor/outdoor unit connecting wire of indoor or outdoor units.",
          "Outdoor unit side (2) (3) Turn the power off, and on again to check. Replace indoor controller board or outdoor controller circuit board if abnormality is displayed again.",
          "Note: Refer also to the Service Handbook for the indoor units."
        ],
        "page": 242,
        "pageLabel": "chapter 7 - 67",
        "section": "7-8-23",
        "note": "A control indoor/outdoor communication. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 67."
      },
      {
        "code": "6846",
        "codes": [
          "6846"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Start-up time over",
        "meaning": "Start-up time over The unit cannot finish start-up process within 4 minutes after power on.",
        "causes": [
          "(1) Contact failure of indoor/outdoor unit connecting wire",
          "(2) Diameter or length of indoor/outdoor unit connecting wire is out of specified capacity.",
          "(3) 2 or more outdoor units have refrigerant address \"0\". (In case of group control)",
          "(4) Noise has entered into power supply or indoor/outdoor unit connecting wire."
        ],
        "checks": [
          "(1) Check disconnection or looseness or polarity of indoor/outdoor unit connecting wire of indoor and outdoor units.",
          "(2) Check the following: Diameter of the cables used for indoor-outdoor lines; maximum line distance between indoor and outdoor units (max. 50 m); maximum line distance between indoor units (daisy-changed cables) (max. 30 m); and if flat cables such as VVF is used, make sure they are connected in the order of S1, S2, and S3.",
          "(3) When units are controlled as groups, check the refrigerant address (SW1 (3-6) on the outdoor unit control board settings) for duplicates.",
          "(4) Check the transmission lines for problems.",
          "Note: Refer also to the Service Handbook for the indoor units."
        ],
        "page": 243,
        "pageLabel": "chapter 7 - 68",
        "section": "7-8-24",
        "note": "A control indoor/outdoor communication. Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 68."
      },
      {
        "code": "7101",
        "codes": [
          "7101"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Capacity code setting error",
        "meaning": "Connection of incompatible (wrong capacity code) indoor unit or outdoor unit",
        "causes": [
          "Outdoor unit, Indoor unit: (1) The model name (capacity code) set by the switch (SW2) is wrong. *The capacity of the indoor unit can be confirmed by the self-diagnosis function (SW1 operation) of the outdoor unit.",
          "Outdoor unit: (2) The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly.",
          "Model SW5 3-4-5-6-7:",
          "72 model: OFF ON OFF OFF ON",
          "96 model: ON ON OFF OFF ON",
          "120 model: OFF OFF ON OFF ON",
          "144 model: ON ON ON OFF ON",
          "168 model: OFF OFF OFF ON ON",
          "192 model: ON OFF OFF ON ON",
          "216 model: OFF ON OFF ON ON",
          "240 model: ON ON OFF ON ON",
          "*1 ON: EP model; OFF: P model"
        ],
        "checks": [
          "(1) 1) Check the model name (capacity code) of the indoor unit which has the error source address set by the switch (SW2 on indoor unit board).",
          "When the model name set by the switch is different from that of the unit connected, turn off the power source of the outdoor and the indoor units, and change the setting of the capacity code.",
          "(2) Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
          "After troubleshooting the error using the check methods and remedies shown below, turn the power back on."
        ],
        "page": 245,
        "pageLabel": "chapter 7 - 70",
        "section": "7-9-2",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 70."
      },
      {
        "code": "7111",
        "codes": [
          "7111"
        ],
        "kind": "Error code, City Multi handbook",
        "name": "Remote controller sensor fault",
        "meaning": "This error occurs when the temperature data is not sent although the remote controller sensor is specified.",
        "causes": [
          "Indoor unit, OA processing unit: The remote controller without the temperature sensor (the wireless remote controller or the ME compact remote controller (mounted type)) is used and the remote controller sensor for the indoor unit is specified. (SW1-1 is ON.)"
        ],
        "checks": [
          "Replace the remote controller with the one with built-in temperature sensor."
        ],
        "page": 248,
        "pageLabel": "chapter 7 - 73",
        "section": "7-9-7",
        "note": "Source: Mitsubishi Electric CITY MULTI PUHY-P / PUHY-EP T(S)NU-A / Y(S)NU-A Service Handbook, HWE1823D, printed page chapter 7 - 73."
      },
      {
        "code": "Linear expansion valve (LEV)",
        "codes": [
          "LEV",
          "Linear expansion valve"
        ],
        "kind": "Check method",
        "name": "Linear expansion valve",
        "meaning": "1. Component and check points, (3) Linear expansion valve.",
        "causes": [
          "Circuit failure on the microcomputer: Disconnect the connectors on the control board, and connect LEDs to test the circuit as shown below. Pulse signals are output for 10 seconds when the main power is turned on. If there are LEDs that do not light up at all or remain lit after the pulses are turned off, there is a problem with the driving circuit. Remedy: Replace the indoor control board if driving circuit failure is detected.",
          "Locked LEV: The motor will idle and make small clicking noise if it is run while the LEV is locked. If this clicking noise is heard both when the valve is fully closed and while it is being opened, it indicates a problem. Remedy: Replace the LEV.",
          "Disconnected or shorted LEV motor coils: Measure the resistance between the coils with a tester (red-white, red-orange, Red-yellow, Red-blue). The normal range of resistance is 150Ω±10%. Remedy: Replace the LEV.",
          "Valve closure failure (leaky valve): To check the LEV on the indoor unit, check the indoor unit liquid pipe temperature that appears on the operation monitor on the outdoor unit's multi control board while operating the indoor unit in question in the FAN mode and the other indoor units in the cooling mode. Remedy: Replace the LEV if the amount of leakage is great.",
          "Misconnections of connectors or contact failure: Perform a visual check for disconnected connectors. Perform a visual check of lead wire color. Remedy: Disconnect the connectors on the control board and perform a continuity test."
        ],
        "checks": [
          "Disconnect the connector, and measure the resistance between terminals with a tester. Refer to the next page for details of the linear expansion valve.",
          "CN60: 1-6 White-Red, 2-6 Yellow-Red, 3-6 Orange-Red, 4-6 Blue-Red. Normal: (150Ω) ±10%. Abnormal: Open or short.",
          "Normally, the LEV is fully closed while the unit is in the FAN mode. If the valve is leaky, liquid pipe thermistor reading will be lower than normal. If it is significantly lower than the inlet temperature on the remote controller, valve closure failure is suspected. If the amount of leakage is insignificant, replacement of LEV is unnecessary unless it is causing a problem."
        ],
        "page": 26,
        "pageLabel": "26",
        "section": "[VIII Troubleshooting] [1] Troubleshooting 1. (3) Linear expansion valve; 3) Troubleshooting on pages 28-29"
      },
      {
        "code": "CHECK flashes, unit stops",
        "codes": [
          "CHECK",
          "Check code"
        ],
        "kind": "Operation manual troubleshooting",
        "name": "It runs briefly, but soon stops",
        "meaning": "The \"CHECK\" and check code flash on the liquid crystal display.",
        "causes": [
          "There are some obstacles at the air inlet and outlet of the indoor and outdoor units. Rerun after removal.",
          "The filter is filled with dust and dirt. Rerun after cleaning the filter. (Refer to section 5 \"Caring for the machine\".)"
        ],
        "checks": [],
        "page": 8,
        "pageLabel": "8",
        "section": "Operation Manual 6. Troubleshooting"
      },
      {
        "code": "Drain sound after stop",
        "codes": [
          "Drain",
          "Drain pump",
          "Noise after stop"
        ],
        "kind": "Operation manual troubleshooting",
        "name": "The sound of the exhaust and rotation of the motor can still be heard after stop of running",
        "meaning": "All lights are out except the ruled line and clock.",
        "causes": [
          "When other indoor units are engaged in cooling operation, the machine stops after running a drain-up mechanism for 3 minutes when air-cooling operation is stopped. Wait for 3 minutes."
        ],
        "checks": [],
        "page": 8,
        "pageLabel": "8",
        "section": "Operation Manual 6. Troubleshooting"
      },
      {
        "code": "Intermittent drain sound after stop",
        "codes": [
          "Drain",
          "Drain pump",
          "Noise after stop"
        ],
        "kind": "Operation manual troubleshooting",
        "name": "The sound of the exhaust and the rotation of the motor can be heard intermittently after stop of running",
        "meaning": "All lights are out except the ruled line and clock.",
        "causes": [
          "When other indoor units are engaged in cooling operation, drained water is brought in. If the drain water is collected, the drain-up mechanism initiates a draining operation. It soon stops. (If the noise occurs more than 2-3 times in an hour, ask for repair service.)"
        ],
        "checks": [],
        "page": 8,
        "pageLabel": "8",
        "section": "Operation Manual 6. Troubleshooting"
      }
    ]
  };
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push(fam);
})(typeof window !== "undefined" ? window : globalThis);
