/* Carrier SystemVu 48/50LC alarm codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "carrier-systemvu-lc",
 "startupList": "carrier-systemvu-lc",
 "brand": "Carrier",
 "family": "SystemVu controller, 48/50LC 04-26 rooftop",
 "label": "Carrier SystemVu (48/50LC)",
 "modelPrefixes": [
  "48LC",
  "50LC"
 ],
 "modelNote": "SystemVu controls on 48/50LC 04-26 rooftop units (version 7.X). ComfortLink and RTU Open units use different alarm lists and are not loaded.",
 "source": {
  "name": "Carrier 48/50LC 04-26 with SystemVu Controls Version 7.X, Controls, Start-Up, Operation, and Troubleshooting, S-VU-LC-4-26-06T",
  "url": "https://brandportal.carrier.com/asset/4cca75f1-e40c-4439-aaee-26020fcf2db9/S-VU-LC-4-26-06T.pdf",
  "note": "Official Carrier brand portal PDF. Page numbers are PDF pages."
 },
 "refrigerant": true,
 "codeNote": "SystemVu shows faults (F) and alerts (A) on the unit display under ACTIVE FAULTS and ACTIVE ALERTS. Type the code like F311 or A316.",
 "entries": [
  {
   "code": "F010",
   "codes": [
    "F010",
    "010"
   ],
   "kind": "Fault",
   "name": "MBB LOW VOLTAGE",
   "meaning": "This fault occurs when the MBB supply voltages falls below 17 volts AC. When this occurs, the control will shut down the unit. This will automatically clear when the supply voltage rises above 19 volts AC. The cause of this fault is usually a brownout condition, low supply voltage, or supply power missing a phase. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Brownout condition, low supply voltage, supply power missing a phase."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "F011",
   "codes": [
    "F011",
    "011"
   ],
   "kind": "Fault",
   "name": "MBB REFERENCE VOLTAGE",
   "meaning": "This fault occurs when the MBB internal microprocessor’s DC reference voltages is out of range. When this occurs, the control will shut down the unit. This will automatically clear when the DC reference voltage goes back in range. The cause of this fault is usually a MBB failure or supply voltage out of range. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "MBB failure or supply voltage low."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A012",
   "codes": [
    "A012",
    "012"
   ],
   "kind": "Alert",
   "name": "MBB ZERO CROSSING",
   "meaning": "This alert occurs when the MBB supply voltage frequency is out of range. When this occurs, the control will issue an alert. This will automatically clear when the supply voltage goes back in range. The cause of this fault is usually a MBB failure or supply voltage frequency to high or to low. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "MBB failure or supply voltage frequency too high or too low."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "F013",
   "codes": [
    "F013",
    "013"
   ],
   "kind": "Fault",
   "name": "MBB FUSE 2 OPEN",
   "meaning": "This fault occurs when the MBB’s internal fuse number 2 exceeds threshold temperature. When this occurs, the control will shut down the unit. This will automatically clear when the fuse temperature gets back in range. The cause of this fault is usually a switch input has a wiring error (short) or the switch pulled too much current. Discrete input number 2, Fire Shutdown input, and the IGC fan request are connected to fuse 2. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "A switch input has a wiring error or the switch pulled too much current."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "F014",
   "codes": [
    "F014",
    "014"
   ],
   "kind": "Fault",
   "name": "MBB FUSE 3 OPEN",
   "meaning": "This fault occurs when the MBB’s internal fuse number 3 exceeds threshold temperature. When this occurs, the control will shut down the unit. This will automatically clear when the fuse temperature gets back in range. The cause of this fault is usually a switch input has a wiring error (short) or the switch pulled too much current. Configurable discrete input numbers 12, 13, and 14 are connected to fuse 3. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "A switch input has a wiring error or the switch pulled too much current."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A015",
   "codes": [
    "A015",
    "015"
   ],
   "kind": "Alert",
   "name": "MBB RNET VOLTAGE RANGE",
   "meaning": "This alert occurs when the MBB’s Rnet 12 volt output is out of range. When this occurs, the control will issue an alert, and any accessory connected to the Rnet plug may not operate properly. This will automatically clear when the voltage goes back in range. The cause of this fault is usually a MBB failure or supply voltage out of range. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "MBB failure or supply voltage low."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A016",
   "codes": [
    "A016",
    "016"
   ],
   "kind": "Alert",
   "name": "MBB 24VDC RANGE",
   "meaning": "The Alert A016 is an indicator that the MBB’s 24vdc output falls below 17 volts DC. When this occurs, the control will put the Analog Input number’s 06, 07 and 08 into error state. This will automatically clear when the voltage rises above 19 volts DC. The cause of this fault can be a defect on one of the AI06, 07, 08 devices, a low voltage control transformer defect, an issue with the incoming supply voltage being out of range, or a MBB voltage regulator circuit failure. A serious defect on one of the AI06, 07, 08 devices can also trigger any of the following alerts: A160, A161, A162, A163, A168, A169. For troubleshooting purposes, the wires for AI06, 07, 08 terminate on the MBB per Table 9 on page 15. Action taken by control: 4-20mA inputs will be in error. Reset: Automatic.",
   "causes": [
    "MBB failure or supply voltage low."
   ],
   "checks": [
    "Check the above items in order.",
    "If any of these alerts are observed in conjunction with an A016 alert, the affected device should be replaced."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 34."
  },
  {
   "code": "A017",
   "codes": [
    "A017",
    "017"
   ],
   "kind": "Alert",
   "name": "MBB 5VDC RANGE",
   "meaning": "This alert occurs when the MBB’s 5vdc output falls below 4.5 volts DC. When this occurs, the control will put the Transducer inputs into error state. This will automatically clear when the voltage rises above 4.5 volts DC. The cause of this fault is usually a MBB failure or supply voltage out of range. Action taken by control: Transducer inputs will be in error. Reset: Automatic.",
   "causes": [
    "MBB failure or supply voltage low."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "F018",
   "codes": [
    "F018",
    "018"
   ],
   "kind": "Fault",
   "name": "MBB EEPROM FAILURE",
   "meaning": "The unit will completely shut down. The serial EEPROM chip on the MBB which stores the unit’s configuration is not responding. Recovery is automatic but MBB board replacement may be necessary. Cycling the power to the control should be tried before board replacement. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Software failure or MBB failure."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A019",
   "codes": [
    "A019",
    "019"
   ],
   "kind": "Alert",
   "name": "MBB CLOCK FAILURE",
   "meaning": "The alert occurs when the RTC clock chip on the MBB is not responding. Time and date functions, such as local occupancy schedules, will not operate. The unit will default to 24/7 unoccupied mode. Recovery is automatic but MBB board replacement may be necessary. Cycling power to the control and reconfiguring the time and date should be tried before board replacement. Action taken by control: No time, date, and schedule operation. Reset: Automatic.",
   "causes": [
    "Software failure or MBB failure."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "F020",
   "codes": [
    "F020",
    "020"
   ],
   "kind": "Fault",
   "name": "SOFTWARE ERROR",
   "meaning": "The unit will completely shut down. The software on the MBB is not responding. Recovery is automatic if the software is able to reset the board but software change may be necessary. Cycling the power to the control should be tried before board replacement. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Corrupt software or software failure."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A099",
   "codes": [
    "A099",
    "099"
   ],
   "kind": "Alert",
   "name": "COMM LOSS WITH SIOB ON LEN BUS",
   "meaning": "This alert occurs when there has been a loss of communication with the IO Board on the LEN bus. Any sensor inputs from the board will be ignored and outputs will no longer be controlled. Action taken by control: Loss of communication with IO from SIOB board. Reset: Automatic.",
   "causes": [
    "Wiring problem between MBB and SIOB."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A100",
   "codes": [
    "A100",
    "100"
   ],
   "kind": "Alert",
   "name": "SAT SENSOR ERROR",
   "meaning": "This alert occurs when the fan supply temperature sensor is in an error state. Economizer cooling cannot occur while this alert is active. The unit will not be able to honor SAT limits. This alert resets automatically. The cause of the alert is usually a faulty thermistor, a shorted or open thermistor caused by a wiring error, or a loose connection. Action taken by control: No free cooling, and no SAT limit protection. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 34."
  },
  {
   "code": "A101",
   "codes": [
    "A101",
    "101"
   ],
   "kind": "Alert",
   "name": "FST SENSOR RANGE",
   "meaning": "This alert occurs when the fan supply temperature sensor is outside the range -40°F to 245°F (-40°C to 118°C). This alert resets automatically. The cause of the alert is usually a faulty thermistor, a shorted or open thermistor caused by a wiring error, or a loose connection. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "Faulty or incorrect thermistor caused by improper ohm reading."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A102",
   "codes": [
    "A102",
    "102"
   ],
   "kind": "Alert",
   "name": "FST OPEN SENSOR",
   "meaning": "This alert occurs when the fan supply temperature sensor reads as an open circuit. This alert resets automatically. The cause of the alert is usually a faulty thermistor or an open thermistor caused by a wiring error, or a loose connection. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "Missing or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A103",
   "codes": [
    "A103",
    "103"
   ],
   "kind": "Alert",
   "name": "FST SHORTED SENSOR",
   "meaning": "This alert occurs when the fan supply temperature sensor reads as a short circuit. This alert resets automatically. The cause of the alert is usually a faulty thermistor or a shorted thermistor caused by a wiring error, or a loose connection. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "Faulty or shorted thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A104",
   "codes": [
    "A104",
    "104"
   ],
   "kind": "Alert",
   "name": "OAT SENSOR RANGE",
   "meaning": "This alert occurs when the outdoor air temperature is outside the range -40°F to 245°F (-40°C to 118°C). All ambient temperature lockout limits for cooling and heating are ignored. All cooling control logic will assume OAT is high. For economizer equipped units, the economizer will not operate to provide cooling. The economizer will still operate for ventilation. The control will use normal operation for outdoor fan control. For units with CCH crankcase heat relay control, the crankcase heat relay will be turned on if any compressor is off. This alert resets automatically. The cause of the alert is usually a faulty thermistor, a shorted or open thermistor caused by a wiring error, or a loose connection. Action taken by control: No free cooling, no low ambient operation. Reset: Automatic.",
   "causes": [
    "Faulty or incorrect thermistor caused by improper ohm reading."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A105",
   "codes": [
    "A105",
    "105"
   ],
   "kind": "Alert",
   "name": "OAT OPEN SENSOR",
   "meaning": "Action taken by control: No free cooling, no low ambient operation. Reset: Automatic.",
   "causes": [
    "Missing or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [
    "See Alert A104."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A106",
   "codes": [
    "A106",
    "106"
   ],
   "kind": "Alert",
   "name": "OAT SHORTED SENSOR",
   "meaning": "Action taken by control: No free cooling, no low ambient operation. Reset: Automatic.",
   "causes": [
    "Faulty or shorted thermistor caused by wiring error or loose connection."
   ],
   "checks": [
    "See Alert A104."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A107",
   "codes": [
    "A107",
    "107"
   ],
   "kind": "Alert",
   "name": "RAT SENSOR RANGE",
   "meaning": "This alert occurs when the return air temperature is outside the range -40°F to 245°F (-40°C to 116°C). Differential dry bulb crossover control can not occur. Free cooling can only be controlled by the OAT and enthalpy switch. The economizer mechanically disconnected alert will not be diagnosed. This alert resets automatically. The cause of the alert is usually a faulty thermistor, a shorted or open thermistor caused by a wiring error, or a loose connection. Action taken by control: No differential DB crossover. Reset: Automatic.",
   "causes": [
    "Faulty or incorrect thermistor caused by improper ohm reading."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A108",
   "codes": [
    "A108",
    "108"
   ],
   "kind": "Alert",
   "name": "RAT OPEN SENSOR",
   "meaning": "Action taken by control: No differential DB crossover. Reset: Automatic.",
   "causes": [
    "Missing or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [
    "See Alert A107."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A109",
   "codes": [
    "A109",
    "109"
   ],
   "kind": "Alert",
   "name": "RAT SHORTED SENSOR",
   "meaning": "Action taken by control: No differential DB crossover. Reset: Automatic.",
   "causes": [
    "Faulty or shorted thermistor caused by wiring error or loose connection."
   ],
   "checks": [
    "See Alert A107."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A110",
   "codes": [
    "A110",
    "110"
   ],
   "kind": "Alert",
   "name": "SPT SENSOR RANGE",
   "meaning": "This alert occurs when the temperature is outside the range -40°F to 245°F (-40°C to 116°C). Cooling and heating will not operate. For economizer equipped units, the economizer will still operate for ventilation. This alert resets automatically. The cause of the alert is usually a faulty thermistor in the T-55, T-56, or T-58 device, a shorted or open thermistor caused by a wiring error, or a loose connection. Action taken by control: No heating or cooling. Reset: Automatic.",
   "causes": [
    "Faulty or incorrect thermistor caused by improper ohm reading."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A111",
   "codes": [
    "A111",
    "111"
   ],
   "kind": "Alert",
   "name": "SPT OPEN SENSOR",
   "meaning": "Action taken by control: No heating or cooling. Reset: Automatic.",
   "causes": [
    "Missing or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [
    "See Alert A110."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A112",
   "codes": [
    "A112",
    "112"
   ],
   "kind": "Alert",
   "name": "SPT SHORTED SENSOR",
   "meaning": "Action taken by control: No heating or cooling. Reset: Automatic.",
   "causes": [
    "Faulty or shorted thermistor caused by wiring error or loose connection."
   ],
   "checks": [
    "See Alert A110."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A130",
   "codes": [
    "A130",
    "130"
   ],
   "kind": "Alert",
   "name": "CIR.A SSP SENSOR RANGE",
   "meaning": "This alert occurs when the pressure is outside the range -6.7 psig to 420 psig. A circuit cannot run when this alert is active. The cause of the alert is usually a faulty transducer, faulty 5-v power supply, or a loose connection. Use Table 28 on page 52 to determine where the error is introduced. Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-v power supply, or loose connection."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A131",
   "codes": [
    "A131",
    "131"
   ],
   "kind": "Alert",
   "name": "CIR.A SSP OPEN SENSOR",
   "meaning": "Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-v power supply, or loose connection."
   ],
   "checks": [
    "See Alert A130."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A132",
   "codes": [
    "A132",
    "132"
   ],
   "kind": "Alert",
   "name": "CIR.A SSP SHORT SENSOR",
   "meaning": "Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-v power supply, or loose connection."
   ],
   "checks": [
    "See Alert A130."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A133",
   "codes": [
    "A133",
    "133"
   ],
   "kind": "Alert",
   "name": "CIR.A SDP SENSOR RANGE",
   "meaning": "This alert occurs when the pressure is outside the range 14.5 psig to 667 psig. A circuit cannot run when this alert is active. The cause of the alert is usually a faulty transducer, faulty 5-v power supply, or a loose connection. Use Table 28 on page 52 to determine where the error is introduced. Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-v power supply, or loose connection."
   ],
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 35."
  },
  {
   "code": "A134",
   "codes": [
    "A134",
    "134"
   ],
   "kind": "Alert",
   "name": "CIR.A SDP OPEN SENSOR",
   "meaning": "Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-v power supply, or loose connection."
   ],
   "checks": [
    "See Alert A130."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A135",
   "codes": [
    "A135",
    "135"
   ],
   "kind": "Alert",
   "name": "CIR.A SDP SHORT SENSOR",
   "meaning": "Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-v power supply, or loose connection."
   ],
   "checks": [
    "See Alert A130."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A150",
   "codes": [
    "A150",
    "150"
   ],
   "kind": "Alert",
   "name": "OUTDOOR AIRFLOW IN CFM OPEN SENSOR",
   "meaning": "This alert occurs when the Outdoor Air CFM sensor input is 0 mA and the sensor is configured and installed. This alert clears automatically. Action taken by control: No OACFM Operations. Reset: Automatic.",
   "causes": [
    "Wiring problem or configuration error."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A151",
   "codes": [
    "A151",
    "151"
   ],
   "kind": "Alert",
   "name": "OUTDOOR AIRFLOW IN CFM SHORTED SENSOR",
   "meaning": "This alert occurs when the Outdoor Air CFM sensor input shorted and the sensor is configured as installed. This alert clears automatically. Action taken by control: BY CONTROL No OACFM Operations. Reset: Automatic.",
   "causes": [
    "Wiring problem or configuration error."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A160",
   "codes": [
    "A160",
    "160"
   ],
   "kind": "Alert",
   "name": "OARH OPEN SENSOR",
   "meaning": "This alert occurs when the Outdoor Air Relative Humidity sensor input is 0 mA and the sensor is configured as installed. Outside Air Enthalpy cannot be calculated, therefore no enthalpy crossover can be used and only dry bulb will be used in determining free cooling. This alert clears automatically. Action taken by control: No Enthalpy crossover. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A161",
   "codes": [
    "A161",
    "161"
   ],
   "kind": "Alert",
   "name": "OARH SHORTED SENSOR",
   "meaning": "This alert occurs when the Outdoor Air Relative Humidity sensor input shorted and the sensor is configured as installed. Outside Air Enthalpy cannot be calculated; therefore, no enthalpy crossover can be used and only dry bulb will be used in determining free cooling. This alert clears automatically. Action taken by control: No Enthalpy crossover. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A162",
   "codes": [
    "A162",
    "162"
   ],
   "kind": "Alert",
   "name": "RARH OPEN SENSOR",
   "meaning": "This alert occurs when the Return Air Relative Humidity sensor input is 0 mA and the sensor is configured as installed. Return Air Enthalpy cannot be calculated; therefore, no differential enthalpy crossover can be used. Dry bulb and single enthalpy will be used in determining free cooling. This alert clears automatically. Action taken by control: No Differential Enthalpy crossover. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A163",
   "codes": [
    "A163",
    "163"
   ],
   "kind": "Alert",
   "name": "RARH SHORTED SENSOR",
   "meaning": "This alert occurs when the Return Air Relative Humidity sensor input shorted and the sensor is configured as installed. Return Air Enthalpy cannot be calculated; therefore, no differential enthalpy crossover can be used. Dry bulb and single enthalpy will be used in determining free cooling. This alert clears automatically. Action taken by control: No Differential Enthalpy crossover. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A164",
   "codes": [
    "A164",
    "164"
   ],
   "kind": "Alert",
   "name": "IAQ OPEN SENSOR",
   "meaning": "This alert occurs when the IAQ input is 0 mA and the sensor is configured as installed. IAQ operation will be disabled. This alert clears automatically. Action taken by control: No IAQ Operations. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A165",
   "codes": [
    "A165",
    "165"
   ],
   "kind": "Alert",
   "name": "IAQ SHORTED SENSOR",
   "meaning": "This alert occurs when the IAQ input is shorted and the sensor is configured as installed. IAQ operation will be disabled. This alert clears automatically. Action taken by control: No IAQ Operations. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A166",
   "codes": [
    "A166",
    "166"
   ],
   "kind": "Alert",
   "name": "OAQ OPEN SENSOR",
   "meaning": "This alert occurs when the OAQ input is 0 mA and the sensor is configured as installed. OAQ operation will be disabled. This alert clears automatically. Action taken by control: No OAQ Operations. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 35."
  },
  {
   "code": "A167",
   "codes": [
    "A167",
    "167"
   ],
   "kind": "Alert",
   "name": "OAQ SHORTED SENSOR",
   "meaning": "This alert occurs when the OAQ input is shorted and the sensor is configured as installed. OAQ operation will be disabled. This alert clears automatically. Action taken by control: No OAQ Operations. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or incorrectly configured sensor."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A168",
   "codes": [
    "A168",
    "168"
   ],
   "kind": "Alert",
   "name": "SPACE RELATIVE HUMIDITY OPEN SENSOR",
   "meaning": "This alert occurs when the SPRH input is 0 mA and the sensor is configured as installed. This alert clears automatically. Action taken by control: No dehumidifying. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, incorrectly configured sensor, loss of communication to SIOB."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A169",
   "codes": [
    "A169",
    "169"
   ],
   "kind": "Alert",
   "name": "SPACE RELATIVE HUMIDITY SHORTED SENSOR",
   "meaning": "This alert occurs when the SPRH input is shorted and the sensor is configured as installed. This alert clears automatically. Action taken by control: No dehumidifying. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, incorrectly configured sensor, loss of communication to SIOB."
   ],
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A170",
   "codes": [
    "A170",
    "170"
   ],
   "kind": "Alert",
   "name": "ECON FEEDBACK RANGE",
   "meaning": "This alert occurs when the Economizer analog feedback signal is outside the range of 1.3vdc to 10.3vdc and the feedback is configured to use. A short is 10.5vdc and an open circuit is less than 0.1vdc. Economizer diagnostics operation will be disabled. This is usually caused by a wiring problem, actuator failure, or the wrong actuator. Investigate using the Low Voltage schematics in Fig. 23-29; make sure the feedback signal from the actuator is correct. Perform a Damper Calibration if not performed already or redo the calibration. This alert clears automatically. Action taken by control: No economizer diagnostics. Reset: Automatic.",
   "causes": [
    "Wiring problem with actuator or configuration error."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 36."
  },
  {
   "code": "A171",
   "codes": [
    "A171",
    "171"
   ],
   "kind": "Alert",
   "name": "ECON FEEDBACK OPEN",
   "meaning": "Action taken by control: No economizer diagnostics. Reset: Automatic.",
   "causes": [
    "Wiring problem with actuator or configuration error."
   ],
   "checks": [
    "See Alert A170."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A172",
   "codes": [
    "A172",
    "172"
   ],
   "kind": "Alert",
   "name": "ECON FEEDBACK SHORTED",
   "meaning": "Action taken by control: No economizer diagnostics. Reset: Automatic.",
   "causes": [
    "Wiring problem with actuator or configuration error."
   ],
   "checks": [
    "See Alert A170."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A190",
   "codes": [
    "A190",
    "190"
   ],
   "kind": "Alert",
   "name": "TSTAT HEAT/COOL CALLS",
   "meaning": "This alert occurs in Thermostat mode when Y1, Y2, or Y3 is energized simultaneously with W1 or W2. The software will enter either the cooling or heating mode depending upon which input turned on first. This alert resets automatically when Y1, Y2, and Y3 are not on simultaneously with W1 and W2. Action taken by control: Run unit in mode activated first. Reset: Automatic.",
   "causes": [
    "Bad thermostat or thermostat wiring."
   ],
   "checks": [
    "Verify thermostat and thermostat wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A191",
   "codes": [
    "A191",
    "191"
   ],
   "kind": "Alert",
   "name": "TSTAT IMPROPER COOL",
   "meaning": "This alert occurs in Thermostat mode when Y2 or Y3 is energized and Y1 is not. When this occurs, the control will treat the inputs as a number instead of specific input. For example, a Y2 and Y3 would mean 2 cooling inputs so the control would treat that as if Y1 and Y2 were active. This alert resets automatically when Y1 is turned On. Action taken by control: Run cooling per number of active inputs. Reset: Automatic.",
   "causes": [
    "Bad thermostat or thermostat wiring."
   ],
   "checks": [
    "Verify thermostat and thermostat wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A192",
   "codes": [
    "A192",
    "192"
   ],
   "kind": "Alert",
   "name": "TSTAT IMPROPER HEAT",
   "meaning": "This alert occurs in Thermostat mode when W2 is energized and W1 is not. When W2 turns On, the software will behave as if W1 and W2 are both On. When W2 turns Off, the software will behave as if W1 and W2 are both Off. This alert resets automatically when W1 is turned On. Action taken by control: Run  heating per number of active inputs. Reset: Automatic.",
   "causes": [
    "Bad thermostat or thermostat wiring."
   ],
   "checks": [
    "Verify thermostat and thermostat wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "F200",
   "codes": [
    "F200",
    "200"
   ],
   "kind": "Fault",
   "name": "FIRE SHUTDOWN",
   "meaning": "This fault occurs when the fire shutdown input is either open or closed, depending upon its configuration. This fault is usually caused by an auxiliary device that is trying to shut down the unit, e.g., smoke detector. This will cause a unit shutdown condition. This fault resets automatically. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Smoke detected by smoke detector."
   ],
   "checks": [
    "Verify that the configuration is set correctly, verify the wiring and auxiliary device."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "F201",
   "codes": [
    "F201",
    "201"
   ],
   "kind": "Fault",
   "name": "CONDENSATE OVERFLOW",
   "meaning": "This fault occurs when the COFS input is either open or closed depending upon its configuration. This fault is usually caused by water reaching a high level in the drain pan. This will cause a cooling lockout. This fault resets automatically. Action taken by control: Cooling Shutdown. Reset: Automatic.",
   "causes": [
    "Drain pan plugged, sensor error, or configuration error."
   ],
   "checks": [
    "Verify that the configuration is set correctly, verify the wiring and auxiliary device."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "F202",
   "codes": [
    "F202",
    "202"
   ],
   "kind": "Fault",
   "name": "FREEZE PROTECTION",
   "meaning": "This fault occurs when the SAT falls below the minimum SAT setting (UNIT’S MIN SAT) for 30 seconds. The control will enter the safety shutdown condition. This fault will automatically reset if allowed (AUTO SAT FAULTS? = YES) and the SAT rises above the minimum SAT (UNIT’S MIN SAT) 36 Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "SAT is too low, caused by cold outdoor air, low air flow, or stuck on cooling."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 36."
  },
  {
   "code": "A203",
   "codes": [
    "A203",
    "203"
   ],
   "kind": "Alert",
   "name": "DIRTY FILTER",
   "meaning": "This alert occurs when the Filter Status switch senses a plugged filter for 5 continuous seconds after the indoor fan has been running for 10 seconds or if the fan has run for longer than the change filter time. Because the Dirty Air Filter switch can be configured normally opened or closed, the switch might be open or closed. The hose should be connected to the low side of the switch. The alert resets automatically if it was tripped due to the filter switch. Rest the time with the RESET FILTER TIME point located under RUN STATUS  GENERAL or INPUTS  GENERAL INPUTS. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "Dirty filter or expired filter timer."
   ],
   "checks": [
    "Verify that the configurations are set correctly, verify the wiring and filter status switch.",
    "If the alert is tripped because of the timer, it will need to be reset after the filter has been replaced or inspected."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "F204",
   "codes": [
    "F204",
    "204"
   ],
   "kind": "Fault",
   "name": "REMOTE SHUTDOWN",
   "meaning": "This fault occurs when the remote shutdown input is either open or closed, depending upon its configuration and if configured to be set as a fault. This fault is usually caused by an auxiliary emergency device that is trying to shut down the unit. This will cause a unit shutdown condition. This fault resets automatically. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Remote activation of the shutdown switch."
   ],
   "checks": [
    "Verify that the configuration is set correctly, verify the wiring and auxiliary device."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "A210",
   "codes": [
    "A210",
    "210"
   ],
   "kind": "Alert",
   "name": "GENERAL STATUS",
   "meaning": "This alert occurs when the general status input is either open or closed, depending upon its configuration and if configured to set as an alert. This alert is usually caused by an auxiliary switch device that is trying to send a warning about the unit. This alert resets automatically. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "General switch activation or wrong configuration."
   ],
   "checks": [
    "Verify that the configuration is set correctly, verify the wiring and auxiliary device."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "F211",
   "codes": [
    "F211",
    "211"
   ],
   "kind": "Fault",
   "name": "GENERAL STATUS",
   "meaning": "This fault occurs when the general status input is either open or closed, depending upon its configuration and if configured to be set as a fault. This fault is usually caused by an auxiliary switch device that is trying to shut down the unit. This will cause a unit shutdown condition. This fault resets automatically. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "General switch activation or wrong configuration."
   ],
   "checks": [
    "Verify that the configuration is set correctly, verify the wiring and auxiliary device."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 36."
  },
  {
   "code": "F310",
   "codes": [
    "F310",
    "310"
   ],
   "kind": "Fault",
   "name": "CIR.A DOWN DUE TO FAIL",
   "meaning": "This fault occurs when both compressors on circuit A have 3 strikes. Investigate the alerts that caused the strikes to occur, and correct or test as needed. Manual alarm reset or power cycle is required to reset this fault. Action taken by control: Shutdown Circuit A. Reset: Manual.",
   "causes": [
    "Compressors have 3 strikes or has been locked out by another alarm."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 36."
  },
  {
   "code": "F311",
   "codes": [
    "F311",
    "311"
   ],
   "kind": "Fault",
   "name": "CIR.A LOW CHARGE",
   "meaning": "This fault occurs when the compressors are off and both the discharge and suction pressure are less than the low charge level (LOW CHARGE LEVEL) and OAT is greater than the low charge limit (NO LOW CHARGE OAT). The cause of the fault is usually low refrigerant pressure or faulty pressure transducers. This fault only occurs when the compressor is OFF because the low refrigerant pressure alert will handle this situation when the compressor is operating. Manual alarm reset or power cycle is required to reset this fault. Action taken by control: Shutdown Circuit A. Reset: Manual.",
   "causes": [
    "Low refrigerant or faulty pressure transducer."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 36."
  },
  {
   "code": "A312",
   "codes": [
    "A312",
    "312"
   ],
   "kind": "Alert",
   "name": "CIR.A UNEXPECTED OFF",
   "meaning": "These alerts occur when the suction pressure raises the configured amount and the pressure ratio drop the configured amount both in a 10 second window during compressor operation. When this occurs, the control turns off the compressors and logs a strike for the compressor that was on. This alert resets automatically. The possible causes are: high-pressure switch (HPS) open (the HPS is wired in series with compressor relays on the MBB), compressor internal protection is open, or a wiring error (a wiring error might not allow the compressor to start). This alert can be disabled under menu: SETTINGS  UNIT Action taken by control: Strike for active compressors. Reset: Automatic.",
   "causes": [
    "Compressor failure, transducer failure, or nuisance operating conditions."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 36."
  },
  {
   "code": "A313",
   "codes": [
    "A313",
    "313"
   ],
   "kind": "Alert",
   "name": "CIR.A HIGH DISCHARGE",
   "meaning": "This alert occurs when the discharge pressure is greater than the configured CIR.A SDP LIMIT amount. This alert resets automatically when the pressure falls 20 psig below the threshold. When running both compressors, the control will remove A1 and add a strike to it. The control will also set the ODFs to the high cool speed. The cause of the alert is usually an overcharged system, high outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too low. Action taken by control: Unload compression and up ODF to High cool speed. Reset: Automatic.",
   "causes": [
    "An overcharged system, high outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too low."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A314",
   "codes": [
    "A314",
    "314"
   ],
   "kind": "Alert",
   "name": "CIR.A HPS TRIP",
   "meaning": "This alert occurs when the discharge high pressure switch opens. This alert resets automatically when the pressure falls below the switch threshold and the switch closes for 3 minutes. The control will add a strike for whichever compressors were on. The control will also set the ODFs to the high cool speed. The cause of the alert is usually an overcharged system, high outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too low. Action taken by control: Add compressor strikes. Reset: Automatic.",
   "causes": [
    "An overcharged system, high outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too low."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A315",
   "codes": [
    "A315",
    "315"
   ],
   "kind": "Alert",
   "name": "CIR.A LOW DISCHARGE",
   "meaning": "This alert occurs when the discharge pressure is less than the OAT plus the configured LOW DISCHARGE LEV amount for 1 minute. This alert resets automatically. The control will add a strike for whichever compressors were on. The cause of the alert is usually an undercharged system, low outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too high. This alert can be disabled under menu: SETTINGS  UNIT Action taken by control: Add compressor strikes. Reset: Automatic.",
   "causes": [
    "An undercharged system, low outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too high"
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A316",
   "codes": [
    "A316",
    "316"
   ],
   "kind": "Alert",
   "name": "CIR.A LOW SUCTION",
   "meaning": "This alert occurs when the compressor is operating and the evaporating temperature (converted from the suction pressure) is less than configured low suction control levels, LOW SUC LEVEL 1, LOW SUC LEVEL 2, or LOW SUC LEVEL 3. The circuit SST value must be less than LOW SUC LEVEL 1 (for 5 minutes), LOW SUC LEVEL 2 (for 4 minutes), or LOW SUC LEVEL 3 (for 3 minutes when using the economizer and 1.5 minutes when not using the economizer) for the alert to occur. When the outdoor temperature is less than 40°F, the above values are reduced 1°F for every 2°F OAT is below 40°F. All the above timers will reset if the suction temperature rises above LOW SUC OK TEMP for 1 minute. This alert causes a strike for the respective circuit. This alert will activate when the coil becomes frosted. However, during the 15 minute reset period, the coils will thaw and the strike should clear and restart if there is nothing else wrong with the circuit. The alert resets automatically. The cause of the alert is usually low refrigerant charge, dirty filters, evaporator fan operating backwards, loose or broken belt, plugged filter drier, faulty transducer, excessively cold return air, or stuck open economizer when the ambient temperature is low. This alert will trigger a fan override (IDF SPD OVERRIDE) which sets the indoor fan speed to maximum speed. This override will remain active until the HVAC mode is reset. Action taken by control: Add compressor strikes. Reset: Automatic.",
   "causes": [
    "Low refrigerant charge, dirty filters, evaporator fan turning backwards, loose or broken fan belt, plugged filter drier, faulty transducer, excessively cold return air, or stuck open economizer when the ambient temperature is low."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A317",
   "codes": [
    "A317",
    "317"
   ],
   "kind": "Alert",
   "name": "CIR.A PRESSURE RATIO",
   "meaning": "This alert occurs when the Circuit A pressure ratio is less than the configured MIN PRESSURE RATIO amount. This alert resets automatically. The control will add a strike for whichever compressors were on. The cause of the alert is usually an undercharged system, low outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or ODF speeds being set too high. Action taken by control: Add compressor strikes. Reset: Automatic.",
   "causes": [
    "Low refrigerant charge, plugged filter drier, faulty transducer, the ambient temperature is low and the ODFs are running too fast."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "F318",
   "codes": [
    "F318",
    "318"
   ],
   "kind": "Fault",
   "name": "COMPRESSOR STUCK ON",
   "meaning": "This fault occurs when the suction pressure does not raise the minimum suction amount (CIR.A MIN SUC.P) and the ratio did not fall at least the off pressure ratio (OFF P.RATIO). When this occurs, the control turns off all of the compressors, and enters a safety shutdown condition. The possible causes are a welded contactor or frozen compressor relay on MBB. Manual alarm reset or power cycle is required to reset this fault. 37 Action taken by control: Unit in Safety Shutdown. Reset: Manual.",
   "causes": [
    "Welded contactor or frozen compressor relay on MBB."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "F319",
   "codes": [
    "F319",
    "319"
   ],
   "kind": "Fault",
   "name": "C.A1 DOWN DUE TO FAIL",
   "meaning": "This fault occurs when compressor A1 has 3 strikes. Investigate the alerts that caused the strikes to occur, and correct or test as needed. Manual alarm reset or power cycle is required to reset this fault. Action taken by control: Lockout Compressor A1. Reset: Manual.",
   "causes": [
    "Compressor A1 has 3 strikes or has been locked out by another alarm."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A320",
   "codes": [
    "A320",
    "320"
   ],
   "kind": "Alert",
   "name": "C.A1 REVERSE ROTATION",
   "meaning": "This alert occurs when 10 seconds after the compressor turns on, the suction rose and the discharge pressure dropped. This alert causes a strike for the compressor. The alert resets automatically. The cause of the alert is usually compressor wiring causing reverse rotation or a faulty compressor. Action taken by control: Add Strike for compressor A1. Reset: Automatic.",
   "causes": [
    "Wiring causing reverse rotation or faulty compressor."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A321",
   "codes": [
    "A321",
    "321"
   ],
   "kind": "Alert",
   "name": "C.A1 FAIL TO PRESSURE",
   "meaning": "This alert occurs when 10 seconds after the compressor turns on, the suction did not drop more than suction amount (CIR.A MIN SUC.P) and discharge pressure did not rise more than discharge amount (CIR.A MIN DIS.P). This alert causes a strike for the compressor. The alert resets automatically. The cause of the alert is usually compressor wiring causing reverse rotation or a faulty compressor. Action taken by control: Add Strike for compressor A1. Reset: Automatic.",
   "causes": [
    "Wiring causing reverse rotation or faulty compressor."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "F322",
   "codes": [
    "F322",
    "322"
   ],
   "kind": "Fault",
   "name": "C.A2 DOWN DUE TO FAIL",
   "meaning": "This fault occurs when compressor A2 has 3 strikes. Investigate the alerts that caused the strikes to occur, and correct or test as needed. Manual alarm reset or power cycle is required to reset this fault. Action taken by control: Lockout Compressor A2. Reset: Manual.",
   "causes": [
    "Compressor A2 has 3 strikes or has been locked out by another alarm."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A323",
   "codes": [
    "A323",
    "323"
   ],
   "kind": "Alert",
   "name": "C.A2 REVERSE ROTATION",
   "meaning": "This alert occurs when 10 seconds after the compressor turns on, the suction rose and the discharge pressure dropped. This alert causes a strike for the compressor. The alert resets automatically. The cause of the alert is usually compressor wiring causing reverse rotation or a faulty compressor. Action taken by control: Add Strike for compressor A2. Reset: Automatic.",
   "causes": [
    "Wiring causing reverse rotation or faulty compressor."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A324",
   "codes": [
    "A324",
    "324"
   ],
   "kind": "Alert",
   "name": "C.A2 FAIL TO PRESSURE",
   "meaning": "This alert occurs when 10 seconds after the compressor turns on, the suction did not drop more than suction amount (CIR.A MIN SUC.P) and discharge pressure did not rise more than discharge amount (CIR.A MIN DIS.P). This alert causes a strike for the compressor. The alert resets automatically. The cause of the alert is usually compressor wiring causing reverse rotation or a faulty compressor. Action taken by control: Add Strike for compressor A2. Reset: Automatic.",
   "causes": [
    "Wiring causing reverse rotation or faulty compressor."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A410",
   "codes": [
    "A410",
    "410"
   ],
   "kind": "Alert",
   "name": "IGC IGNITION FAILURE",
   "meaning": "This alert occurs when the IGC fan request does not activate 15 minutes after turning heat 1 on when configured for Gas Heat. The control will lockout all the heat stages. This alert will automatically reset after the IGC fan request occurs. The cause of this alert is usually faulty wiring of the IGC, no gas flow, or wrong configuration. Action taken by control: Lockout Heat. Reset: Automatic.",
   "causes": [
    "Faulty wiring of the IGC, failed or stuck pressure switch, no gas flow, or wrong configuration."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "F411",
   "codes": [
    "F411",
    "411"
   ],
   "kind": "Fault",
   "name": "ROLLOUT WITHOUT HEAT",
   "meaning": "This fault occurs when the IGC fan request activates and the heat has been off for at least 3 minutes when configured for Gas Heat. The control will enter the safety shutdown condition. This alert will automatically reset after the IGC fan request turns off for 10 minutes. The cause of this alert is usually faulty wiring of the IGC, or rollout switch trip without a heat call. Action taken by control: Unit in Safety Shutdown. Reset: Automatic.",
   "causes": [
    "Faulty wiring of the IGC, or rollout switch trip without a heat call."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "F412",
   "codes": [
    "F412",
    "412"
   ],
   "kind": "Fault",
   "name": "RUN AWAY HEAT",
   "meaning": "This fault occurs when the SAT rises above the maximum SAT. The control will enter the safety shutdown condition. This alert will automatically reset after if configured to and the SAT falls 50°F below the maximum SAT. The cause of this alert is usually heat stuck on causing high SAT, or low air flow. Action taken by control: Unit in Safety Shutdown. Reset: Automatic.",
   "causes": [
    "Heat stuck on causing high SAT, or low air flow."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "A510",
   "codes": [
    "A510",
    "510"
   ],
   "kind": "Alert",
   "name": "INDOOR FAN STATUS",
   "meaning": "This alert occurs when the unit is configured not to shut down on fan status and either the fan is requested off and the fan speed feedback does not reach zero in the VFD deceleration time or the fan is requested greater than zero and the fan speed feedback does Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "Belt broke, motor failure, or configuration error."
   ],
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 37."
  },
  {
   "code": "F511",
   "codes": [
    "F511",
    "511"
   ],
   "kind": "Fault",
   "name": "IDF OFF WHEN COMMAND ON",
   "meaning": "This fault occurs when the unit is configured to shut down on fan status, the fan is requested greater than zero, and the fan speed feedback does not reach that speed in the VFD acceleration time. The cause of this alert is usually Fan stuck on, or Configuration incorrect. Manual alarm reset or power cycle is required to reset this fault. Action taken by control: BY CONTROL Unit Shutdown. Reset: Manual.",
   "causes": [
    "Fan stuck on or incorrect configuration."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 38."
  },
  {
   "code": "F512",
   "codes": [
    "F512",
    "512"
   ],
   "kind": "Fault",
   "name": "IDF ON WHEN COMMAND OFF",
   "meaning": "This fault occurs when the unit is configured to shut down on fan status, the fan is requested off, and the fan speed feedback does not reach zero in the VFD deceleration time. The cause of this alert is usually tripped circuit breaker, broken belt, bad indoor fan motor, or configuration incorrect. Manual alarm reset or power cycle is required to reset this fault. Action taken by control: Unit Shutdown. Reset: Manual.",
   "causes": [
    "Tripped circuit breaker, broken belt, bad indoor fan motor, or incorrect configuration."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 38."
  },
  {
   "code": "F600",
   "codes": [
    "F600",
    "600"
   ],
   "kind": "Fault",
   "name": "IDF VFD COMMUNICATION",
   "meaning": "This fault occurs when the indoor fan VFD and the SystemVu™ control are not communicating properly. This will cause a unit shutdown, and will automatically reset when communication is properly restored. The cause of this is usually a break in the communication connection, noise on the LEN bus, wiring error, or a configuration error. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Communication failure, noise on the bus, wiring error, or configuration error."
   ],
   "checks": [
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F601",
   "codes": [
    "F601",
    "601"
   ],
   "kind": "Fault",
   "name": "IDF VFD UNEXPECTED",
   "meaning": "This fault occurs when the indoor fan VFD informs the SystemVu control that it has an active fault. This will cause a unit shutdown, and will automatically reset when the VFD fault is cleared but likely will require a manual reset to reset the VFD. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F602",
   "codes": [
    "F602",
    "602"
   ],
   "kind": "Fault",
   "name": "IDF VFD LOCKOUT",
   "meaning": "This fault occurs when the indoor fan VFD informs the SystemVu control that it has an active lockout fault. This will cause a unit shutdown, and requires a power cycle to reset the VFD. Action taken by control: Unit Shutdown. Reset: Power Cycle.",
   "causes": [
    "VFD locked itself out."
   ],
   "checks": [
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A603",
   "codes": [
    "A603",
    "603"
   ],
   "kind": "Alert",
   "name": "IDF VFD IN HAND",
   "meaning": "This alert occurs when the indoor fan VFD informs the SystemVu control that it is no longer in auto control and in either hand or off mode. This can only be done with the accessory VFD keypad. This will automatically reset when the VFD is placed back into auto mode for the VFD keypad. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "VFD keypad used to put the VFD in hand or off mode."
   ],
   "checks": [
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F604",
   "codes": [
    "F604",
    "604"
   ],
   "kind": "Fault",
   "name": "IDF VFD IN HAND",
   "meaning": "This fault occurs when the indoor fan VFD informs the SystemVu control that it is no longer in auto control and in either hand or off mode. This can only be done with the accessory VFD keypad. This will cause a unit shutdown, and will automatically reset when the VFD is placed back into auto mode for the VFD keypad. Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD keypad used to put the VFD in hand or off mode."
   ],
   "checks": [
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A605",
   "codes": [
    "A605",
    "605"
   ],
   "kind": "Alert",
   "name": "IDF VFD THERMAL WARNING",
   "meaning": "This alert occurs when the indoor fan VFD informs the SystemVu control that it has an active warning. This will cause an IDF speed reduction of 10%, and will automatically reset when the VFD alert is cleared. Action taken by control: IDF speed reduced. Reset: Automatic.",
   "causes": [
    "Motor improper size, motor overload, or configuration errors."
   ],
   "checks": [
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A606",
   "codes": [
    "A606",
    "606"
   ],
   "kind": "Alert",
   "name": "IDF VFD VOLTAGE WARNING",
   "meaning": "Action taken by control: IDF speed reduced. Reset: Automatic.",
   "causes": [
    "Motor improper size, motor overload, or configuration errors."
   ],
   "checks": [
    "See alert A605.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A607",
   "codes": [
    "A607",
    "607"
   ],
   "kind": "Alert",
   "name": "IDF VFD CURRENT LIMIT",
   "meaning": "Action taken by control: IDF speed reduced. Reset: Automatic.",
   "causes": [
    "Motor improper size, motor overload, or configuration errors."
   ],
   "checks": [
    "See alert A605.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A608",
   "codes": [
    "A608",
    "608"
   ],
   "kind": "Alert",
   "name": "IDF VFD WARNING",
   "meaning": "Action taken by control: IDF speed reduced. Reset: Automatic.",
   "causes": [
    "Motor improper size, motor overload, or configuration errors."
   ],
   "checks": [
    "See alert A605.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F611",
   "codes": [
    "F611",
    "611"
   ],
   "kind": "Fault",
   "name": "IDF VFD EARTH FAULT",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F612",
   "codes": [
    "F612",
    "612"
   ],
   "kind": "Fault",
   "name": "IDF VFD CTL WORD LOSS",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F613",
   "codes": [
    "F613",
    "613"
   ],
   "kind": "Fault",
   "name": "IDF VFD OVER CURRENT",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F614",
   "codes": [
    "F614",
    "614"
   ],
   "kind": "Fault",
   "name": "IDF VFD MOTOR OVER TEMP",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F615",
   "codes": [
    "F615",
    "615"
   ],
   "kind": "Fault",
   "name": "IDF VFD OVERLOAD",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F616",
   "codes": [
    "F616",
    "616"
   ],
   "kind": "Fault",
   "name": "IDF VFD UNDER VOLTAGE",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F617",
   "codes": [
    "F617",
    "617"
   ],
   "kind": "Fault",
   "name": "IDF VFD OVER VOLTAGE",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F618",
   "codes": [
    "F618",
    "618"
   ],
   "kind": "Fault",
   "name": "IDF VFD SHORT CIRCUIT",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F619",
   "codes": [
    "F619",
    "619"
   ],
   "kind": "Fault",
   "name": "IDF VFD MAIN PHASE LOSS",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F620",
   "codes": [
    "F620",
    "620"
   ],
   "kind": "Fault",
   "name": "IDF VFD PHASE U LOSS",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F621",
   "codes": [
    "F621",
    "621"
   ],
   "kind": "Fault",
   "name": "IDF VFD PHASE V LOSS",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F622",
   "codes": [
    "F622",
    "622"
   ],
   "kind": "Fault",
   "name": "IDF VFD PHASE W LOSS",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F623",
   "codes": [
    "F623",
    "623"
   ],
   "kind": "Fault",
   "name": "IDF VFD CONTROL VOLTAGE",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "F624",
   "codes": [
    "F624",
    "624"
   ],
   "kind": "Fault",
   "name": "IDF VFD SUPPLY VDD",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault, refer to VFD section."
   ],
   "checks": [
    "See fault F601.",
    "Refer to the VFD section or literature for details on the specific VFD fault.",
    "Verify VFD configurations are set per the latest literature."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A700",
   "codes": [
    "A700",
    "700"
   ],
   "kind": "Alert",
   "name": "ECON NOT MODULATING",
   "meaning": "This alert occurs when the economizer feedback is enabled and the actual speed does reach the commanded speed in the economizer travel time configuration value. This alert will automatically reset when the actual position does reach the commanded position. This is usually caused by installation of the wrong actuator, no economizer gear motion, or actuator direction control switch (CCW, CW) wrong. This alert will usually be accompanied by another descriptive informational alert. An Economizer Calibration can be performed in test mode. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong."
   ],
   "checks": [
    "Check damper blades, gears, and actuator.",
    "See Economizer Troubleshooting section for more details."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "Checks are from the Diagnostic Alarm Codes and Possible Causes section, printed page 38."
  },
  {
   "code": "A701",
   "codes": [
    "A701",
    "701"
   ],
   "kind": "Alert",
   "name": "ECON STUCK CLOSED",
   "meaning": "This alert occurs when damper not modulating alert is active and actual damper position is zero. This alert will be reset once the damper not modulating alert becomes inactive. This alert will also be reset upon resetting all current alarm commands. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 38."
  },
  {
   "code": "A702",
   "codes": [
    "A702",
    "702"
   ],
   "kind": "Alert",
   "name": "ECON STUCK OPEN",
   "meaning": "This alert occurs when damper not modulating alert is active, commanded damper position is zero and actual damper position is greater than two. This alert will be reset once the damper not modulating alert becomes inactive. This alert will also be reset upon resetting all current alarm commands. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 38."
  },
  {
   "code": "A703",
   "codes": [
    "A703",
    "703"
   ],
   "kind": "Alert",
   "name": "ECON MECH DISCONNECTED",
   "meaning": "This alert occurs when Alert A700 is not active yet the control determines that the economizer changes are not aligning with the temperature changes. This will require a manual reset to ensure the economizer is inspected. This is usually caused by the actuator not properly secured to the damper shaft. Action taken by control: Alert Generated. Reset: Manual.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 38."
  },
  {
   "code": "A710",
   "codes": [
    "A710",
    "710"
   ],
   "kind": "Alert",
   "name": "ECON NOT COOLING",
   "meaning": "This alert occurs when freecooling is active, damper modulation alert is active and the actual damper position is less than the requested damper position by two. This alert will be reset once the damper not modulating alert becomes inactive and it is also reset when all the current alarm commands are reset. Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 39."
  },
  {
   "code": "A711",
   "codes": [
    "A711",
    "711"
   ],
   "kind": "Alert",
   "name": "ECON IMPROPER COOLING",
   "meaning": "This alert occurs when freecooling is inactive, damper modulation alert is active and the actual damper position is greater Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 39."
  },
  {
   "code": "A712",
   "codes": [
    "A712",
    "712"
   ],
   "kind": "Alert",
   "name": "EXCESSIVE OUTDOOR AIR Control Module Communication RED LED Proper operation of the MBB control checked by looking at the red rectly, the red status LED should 2 seconds. If the red LED is is being supplied. A blinking ond means that software is not that the board is supplied with reload current software. A board should be replaced. GREEN LED The MBB has one green LED. The (LEN) LED should always be blinking If LEN LED is not blinking, check tial communication errors (MBB play J2). Communication between a 3-wire sensor bus. These 3 to module. The MBB J17 and Display",
   "meaning": "This alert occurs when freecooling is inactive, damper modulation alert is active and the actual damper position is greater than minimum position. This alert will be reset once the damper not modulating alert becomes inactive and it is also reset when all the current alarm commands are reset. Action taken by control: Alert Generated board can be visually status LED. When operating cor- blink at a rate of once every not blinking, verify that correct power red LED at the rate of once per sec- loaded on the board. Also, be sure the current software. If necessary, LED that is lit continuously Local Equipment Network whenever power is on. LEN connections for poten- J15, J16, J17, and on the Dis- modules is accomplished by wires run in parallel from module J2 connectors provide. Reset: Automatic.",
   "causes": [
    "No economizer motion. Check damper blades, gears, and actuator. Actuator direction control switch (CCW, CW) wrong. power and communication directly at the connector for ssories like the Navigator™ display. The MBB J15 con- or provides a LEN interface to the indoor fan VFD. OW LED MBB has one yellow LED which is used to indicate Building mated System (BAS) communication activity. The LED will k when the MBB transmits a message on the bus. unication Failures he Indoor Fan VFD or Navigator display Communication ure or the green or yellow LEDs do not flash on the boards, the problem could be the communication chip on one of the rol boards (MBB). Use an ohm meter to measure the resis- e on the communication pins of the boards to determine if board is bad. If the reading is less than half the value indicat- n Table 20, then the board needs to be replaced. ORTANT: The resistive values should be read when board is powered off, the unit is locked out, and board nectors are disconnected."
   ],
   "checks": [],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 19, SystemVu Controller Alarm Codes",
   "note": "The full description is in Diagnostic Alarm Codes and Possible Causes, printed page 39."
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
