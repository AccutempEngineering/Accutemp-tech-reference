/* Carrier ComfortLink 48/50HC alarm and alert codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "carrier-comfortlink-hc",
 "brand": "Carrier",
 "family": "ComfortLink controls, 48/50HC 04-28 rooftop, alarm and alert codes",
 "label": "Carrier ComfortLink (48/50HC)",
 "modelPrefixes": [
  "48HC",
  "50HC"
 ],
 "modelNote": "ComfortLink controls on 48/50HC 04-28 rooftop units (version 3.X). SystemVu and RTU Open units use different alarm lists. ComfortLink shows alarms (A) and alerts (T) on the scrolling marquee under Alarms, Currently Active Alarms. Type the code like T051 or A404. Gas heat IGC board LED flash codes are listed as IGC 2 Flashes and so on.",
 "source": {
  "name": "Carrier 48/50HC 04-28 Single Package Rooftop Units with ComfortLink Controls Version 3.X and Puron (R-410A) Refrigerant, Controls, Start-Up, Operation and Troubleshooting, 48/50HC-06T, 11-2020",
  "url": "https://www.shareddocs.com/hvac/docs/1005/Public/08/48-50HC-06T.pdf",
  "note": "Official Carrier literature PDF (shareddocs.com). Page numbers are PDF pages; the printed page number is the same."
 },
 "startupList": "carrier-comfortlink-hc",
 "refrigerant": true,
 "codeNote": "Be sure to expand description for each code, because in some cases there are different possible descriptions and causes for the same code number. Longer descriptions for many codes are in Diagnostic Alarm Codes and Possible Causes, pages 42 to 46.",
 "entries": [
  {
   "code": "T051",
   "codes": [
    "T051",
    "051"
   ],
   "kind": "Alert",
   "name": "Compressor A1 Safety Trip / Compressor A1 Detected After Turnoff",
   "meaning": "Compressor A1 Safety Trip (Service Test: Compressor A1 Safety Trip). Action taken by control: Add Strike for Circuit A. Reset: Automatic. Probable cause: High-pressure switch open. Compressor internal protection open. Wiring error. Compressor A1 Detected After Turnoff (Service Test: Compressor A1 Detected After Turnoff). Action taken by control: Turn off all compressors. Reset: Automatic. Probable cause: Welded contactor.",
   "causes": [
    "High-pressure switch open. Compressor internal protection open. Wiring error",
    "Welded contactor"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T055",
   "codes": [
    "T055",
    "055"
   ],
   "kind": "Alert",
   "name": "Compressor B1 Safety Trip / Compressor B1 Detect After Turnoff",
   "meaning": "Compressor B1 Safety Trip (Service Test: Compressor B1 Safety Trip). Action taken by control: Add Strike for Circuit B. Reset: Automatic. Probable cause: High-pressure switch open. Compressor internal protection open. Wiring error. Compressor B1 Detect After Turnoff (Service Test: Compressor B1 Detected After Turnoff). Action taken by control: Turn off all compressors. Reset: Automatic. Probable cause: Welded contactor.",
   "causes": [
    "High-pressure switch open. Compressor internal protection open. Wiring error",
    "Welded contactor"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T064",
   "codes": [
    "T064",
    "064"
   ],
   "kind": "Alert",
   "name": "Circuit A Saturated Condensing Temp Thermistor Failure",
   "meaning": "Action taken by control: Limited Diagnostic. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T065",
   "codes": [
    "T065",
    "065"
   ],
   "kind": "Alert",
   "name": "Circuit B Saturated Condensing Temp Thermistor Failure",
   "meaning": "Action taken by control: Limited Diagnostic. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T066",
   "codes": [
    "T066",
    "066"
   ],
   "kind": "Alert",
   "name": "Circuit A Saturated Suction Temperature Thermistor Failure",
   "meaning": "Action taken by control: No Circuit A Cooling. Reset: Automatic.",
   "causes": [
    "Circuit A Suction transducer internally forced inactive"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T067",
   "codes": [
    "T067",
    "067"
   ],
   "kind": "Alert",
   "name": "Circuit B Saturated Suction Temperature Thermistor Failure",
   "meaning": "Action taken by control: No Circuit B Cooling. Reset: Automatic.",
   "causes": [
    "Circuit B Suction transducer internally forced inactive"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T073",
   "codes": [
    "T073",
    "073"
   ],
   "kind": "Alert",
   "name": "Outdoor Air Temperature Thermistor Failure",
   "meaning": "Action taken by control: No cooling with economizer. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T074",
   "codes": [
    "T074",
    "074"
   ],
   "kind": "Alert",
   "name": "Space Temperature Thermistor Failure",
   "meaning": "Action taken by control: If U.CTL = 3, then no heating or cooling. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T075",
   "codes": [
    "T075",
    "075"
   ],
   "kind": "Alert",
   "name": "Supply Air Temperature Thermistor Failure",
   "meaning": "Action taken by control: No cooling with economizer and No adaptive compressor staging. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T076",
   "codes": [
    "T076",
    "076"
   ],
   "kind": "Alert",
   "name": "Return Air Thermistor Failure",
   "meaning": "Action taken by control: If RAT.S = Yes, then no differential Dry Bulb control. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open thermistor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T077",
   "codes": [
    "T077",
    "077"
   ],
   "kind": "Alert",
   "name": "Space Relative Humidity Sensor Failure",
   "meaning": "Action taken by control: If RH.S = Yes, then no indoor humidity control. Reset: Automatic.",
   "causes": [
    "Faulty, shorted, or open sensor caused by wiring error or loose connection."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T092",
   "codes": [
    "T092",
    "092"
   ],
   "kind": "Alert",
   "name": "Circuit A Suction Pressure Transducer Failure",
   "meaning": "Action taken by control: Lockout Circuit A. Reset: Manual.",
   "causes": [
    "Faulty transducer, faulty 5-V power supply, or loose connection"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T093",
   "codes": [
    "T093",
    "093"
   ],
   "kind": "Alert",
   "name": "Circuit B Suction Pressure Transducer Failure",
   "meaning": "Action taken by control: Lockout Circuit B. Reset: Manual.",
   "causes": [
    "Faulty transducer, faulty 5-V power supply, or loose connection"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T102",
   "codes": [
    "T102",
    "102"
   ],
   "kind": "Alert",
   "name": "Compressor A1 Current Sensor Failure",
   "meaning": "Action taken by control: If CS.A1 = Enable, then no T051 current alarm. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-V power supply, or loose connection"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T103",
   "codes": [
    "T103",
    "103"
   ],
   "kind": "Alert",
   "name": "Compressor B1 Current Sensor Failure",
   "meaning": "Action taken by control: If CS.B1 = Enable, then no T055 current alarm. Reset: Automatic.",
   "causes": [
    "Faulty transducer, faulty 5-V power supply, or loose connection"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T110",
   "codes": [
    "T110",
    "110"
   ],
   "kind": "Alert",
   "name": "Circuit A Loss of Charge",
   "meaning": "Also shown as Service Test: Circuit A Loss of Charge. Action taken by control: Lockout Circuit A. Reset: Manual.",
   "causes": [
    "Low refrigerant or faulty suction pressure transducer"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T111",
   "codes": [
    "T111",
    "111"
   ],
   "kind": "Alert",
   "name": "Circuit B Loss of Charge",
   "meaning": "Also shown as Service Test: Circuit B Loss of Charge. Action taken by control: Lockout Circuit B. Reset: Manual.",
   "causes": [
    "Low refrigerant or faulty suction pressure transducer"
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T126",
   "codes": [
    "T126",
    "126"
   ],
   "kind": "Alert",
   "name": "Circuit A High Discharge Pressure",
   "meaning": "Also shown as Service Test: Circuit A High Discharge Pressure. Action taken by control: Shutdown Circuit A. Reset: Automatic.",
   "causes": [
    "An overcharged system, high outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or a faulty high-pressure switch."
   ],
   "checks": [],
   "page": 46,
   "pageLabel": "46",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T127",
   "codes": [
    "T127",
    "127"
   ],
   "kind": "Alert",
   "name": "Circuit B High Discharge Pressure",
   "meaning": "Also shown as Service Test: Circuit B High Discharge Pressure. Action taken by control: Shutdown Circuit B. Reset: Automatic.",
   "causes": [
    "An overcharged system, high outdoor ambient temperature coupled with dirty outdoor coil, plugged filter drier, or a faulty high-pressure switch."
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T133",
   "codes": [
    "T133",
    "133"
   ],
   "kind": "Alert",
   "name": "Circuit A Low Refrigerant Pressure",
   "meaning": "Also shown as Service Test: Circuit A Low Refrigerant Pressure. Action taken by control: Add Strike for Circuit A. Reset: Automatic.",
   "causes": [
    "Low refrigerant charge, dirty filters, evaporator fan turning backwards, loose or broken fan belt, plugged filter drier, faulty transducer, excessively cold return air, or stuck open economizer when the ambient temperature is low."
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T134",
   "codes": [
    "T134",
    "134"
   ],
   "kind": "Alert",
   "name": "Circuit B Low Refrigerant Pressure",
   "meaning": "Also shown as Service Test: Circuit B Low Refrigerant Pressure. Action taken by control: Add Strike for Circuit B. Reset: Automatic.",
   "causes": [
    "Low refrigerant charge, dirty filters, evaporator fan turning backwards, loose or broken fan belt, plugged filter drier, faulty transducer, excessively cold return air, or stuck open economizer when the ambient temperature is low."
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T143",
   "codes": [
    "T143",
    "143"
   ],
   "kind": "Alert",
   "name": "Circuit A Failure To Pressurize",
   "meaning": "Also shown as Service Test: Circuit A Failure to Pressurize. Action taken by control: Add Strike for Circuit A. Reset: Automatic.",
   "causes": [
    "Wiring causing reverse rotation or faulty compressor"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T144",
   "codes": [
    "T144",
    "144"
   ],
   "kind": "Alert",
   "name": "Circuit B Failure To Pressurize",
   "meaning": "Also shown as Service Test: Circuit B Failure to Pressurize. Action taken by control: Add Strike for Circuit B. Reset: Automatic.",
   "causes": [
    "Wiring causing reverse rotation or faulty compressor"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T153",
   "codes": [
    "T153",
    "153"
   ],
   "kind": "Alert",
   "name": "Real Timeclock Hardware Failure",
   "meaning": "Action taken by control: No time and date schedule operation. Reset: Automatic.",
   "causes": [
    "No time/date configured, software failure, or MBB failure"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A154",
   "codes": [
    "A154",
    "154"
   ],
   "kind": "Alarm",
   "name": "Serial EEPROM Hardware Failure",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Software failure or MBB failure"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T155",
   "codes": [
    "T155",
    "155"
   ],
   "kind": "Alert",
   "name": "Serial EEPROM Storage Failure Error",
   "meaning": "Action taken by control: Unit operation errors. Reset: Automatic.",
   "causes": [
    "Software failure or MBB failure"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A156",
   "codes": [
    "A156",
    "156"
   ],
   "kind": "Alarm",
   "name": "Critical Serial EEPROM Storage Fail Error",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Software failure or MBB failure"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A157",
   "codes": [
    "A157",
    "157"
   ],
   "kind": "Alarm",
   "name": "A/D Hardware Failure",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Software failure or MBB failure"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A163",
   "codes": [
    "A163",
    "163"
   ],
   "kind": "Alarm",
   "name": "Circuit A Down Due to Failure",
   "meaning": "Also shown as Service Test: Circuit A Down Due to Failure. Action taken by control: Lockout Circuit A. Reset: Manual.",
   "causes": [
    "Circuit has 3 strikes or has been locked out by another alarm"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A164",
   "codes": [
    "A164",
    "164"
   ],
   "kind": "Alarm",
   "name": "Circuit B Down Due to Failure",
   "meaning": "Also shown as Service Test: Circuit B Down Due to Failure. Action taken by control: Lockout Circuit B. Reset: Manual.",
   "causes": [
    "Circuit has 3 strikes or has been locked out by another alarm"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T173",
   "codes": [
    "T173",
    "173"
   ],
   "kind": "Alert",
   "name": "Loss of communication with the Energy Management Module",
   "meaning": "Action taken by control: No action. Reset: Automatic.",
   "causes": [
    "MBB Software failure, reload software or replace board"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T175",
   "codes": [
    "T175",
    "175"
   ],
   "kind": "Alert",
   "name": "Loss of communication with VFD",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Communication connection bad or miswired, misconfigured VFD."
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T179",
   "codes": [
    "T179",
    "179"
   ],
   "kind": "Alert",
   "name": "Loss of communication with the Economizer Control Board",
   "meaning": "Action taken by control: No economizer operation. Reset: Automatic.",
   "causes": [
    "Communication wiring problem with ECB or faulty MBB or ECB"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T180",
   "codes": [
    "T180",
    "180"
   ],
   "kind": "Alert",
   "name": "Loss of communication with the Economizer Actuator",
   "meaning": "Action taken by control: No economizer operation. Reset: Automatic.",
   "causes": [
    "Communication wiring problem with actuator."
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T181",
   "codes": [
    "T181",
    "181"
   ],
   "kind": "Alert",
   "name": "Loss of communication with Outside Air Unit",
   "meaning": "Action taken by control: Reset OAU data. Reset: Automatic.",
   "causes": [
    "Wiring Problem or OAU communication failure"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A200",
   "codes": [
    "A200",
    "200"
   ],
   "kind": "Alarm",
   "name": "Linkage Timeout Error - Comm Failure",
   "meaning": "Action taken by control: No Linkage Operation fall back to local SPT. Reset: Automatic.",
   "causes": [
    "Received a table write from Linkage before, now not receiving any linkage commands"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A404",
   "codes": [
    "A404",
    "404"
   ],
   "kind": "Alarm",
   "name": "Fire Shutdown",
   "meaning": "Action taken by control: Unit Shutdown. Reset: Automatic.",
   "causes": [
    "Smoke detected by smoke detector"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T408",
   "codes": [
    "T408",
    "408"
   ],
   "kind": "Alert",
   "name": "Dirty Air Filter",
   "meaning": "Action taken by control: Alert Generated. Reset: Automatic.",
   "causes": [
    "Dirty Filter"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T409",
   "codes": [
    "T409",
    "409"
   ],
   "kind": "Alert",
   "name": "Fan Status Switch ON, fan commanded off / Fan Status Switch OFF, fan commanded on",
   "meaning": "Fan Status Switch ON, fan commanded off. Action taken by control: If IDF.F = Yes, then Unit Shutdown. Reset: If IDF.F = YES, then Manual, otherwise automatic. Probable cause: Bad Fan Status Switch. Configuration incorrect. Fan Status Switch OFF, fan commanded on. Action taken by control: If IDF.F = Yes, then Unit Shutdown. Reset: If IDF.F = YES, then Manual, otherwise automatic. Probable cause: Tripped Circuit Breaker. Broken belt. Bad indoor fan motor. Configuration incorrect. Bad fan status switch.",
   "causes": [
    "Bad Fan Status Switch. Configuration incorrect.",
    "Tripped Circuit Breaker. Broken belt. Bad indoor fan motor. Configuration incorrect. Bad fan status switch."
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T410",
   "codes": [
    "T410",
    "410"
   ],
   "kind": "Alert",
   "name": "R-W1 Jumper Not Installed in Space Temp Mode / R-W1 Jumper Must Be Installed to Run Heat In Service Test",
   "meaning": "R-W1 Jumper Not Installed in Space Temp Mode. Action taken by control: Unable to run heat. Reset: Automatic. R-W1 Jumper Must Be Installed to Run Heat In Service Test. Action taken by control: Unable to Test Heat Outputs. Reset: Automatic.",
   "causes": [
    "Missing jumper wire"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T411",
   "codes": [
    "T411",
    "411"
   ],
   "kind": "Alert",
   "name": "Thermostat Y2 Input Activated without Y1 Activated",
   "meaning": "Action taken by control: Run unit as if Y2 and Y1 are On. Reset: Automatic.",
   "causes": [
    "Bad Thermostat or Thermostat Wiring"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T412",
   "codes": [
    "T412",
    "412"
   ],
   "kind": "Alert",
   "name": "Thermostat W2 Input Activated without W1 Activated",
   "meaning": "Action taken by control: Run unit as if W2 and W1 are On. Reset: Automatic.",
   "causes": [
    "Bad Thermostat or Thermostat Wiring"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T413",
   "codes": [
    "T413",
    "413"
   ],
   "kind": "Alert",
   "name": "Thermostat Y and W Inputs Activated Simultaneously",
   "meaning": "Action taken by control: Run unit in mode activated first. Reset: Automatic.",
   "causes": [
    "Bad Thermostat or Thermostat Wiring"
   ],
   "checks": [],
   "page": 47,
   "pageLabel": "47",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T414",
   "codes": [
    "T414",
    "414"
   ],
   "kind": "Alert",
   "name": "Economizer Damper Actuator faults",
   "meaning": "Economizer Damper Actuator Out of Calibration. Alert Generated. Automatic. Probable cause: Calibrate economizer (E.CAL). If problem still exist then determine what is limiting economizer rotation. Economizer Damper Actuator Torque Above Load Limit. Alert Generated. Automatic. Probable cause: Actuator load too high. Check damper load. Economizer Damper Actuator Hunting Excessively. Alert Generated. Automatic. Probable cause: Damper position changing too quickly. Economizer Damper Stuck or Jammed. Alert Generated. Automatic. Probable cause: No economizer motion. Check damper blades, gears, and actuator. Economizer Damper Actuator Mechanical Failure. Alert Generated. Automatic. Probable cause: Check actuator and replace if necessary. Economizer Damper Actuator Direction Switch Wrong. Alert Generated. Automatic. Probable cause: Actuator direction control switch (CCW, CW) wrong. Excess Outdoor Air. Alert Generated. Automatic. Economizer Economizing When It Should Not. Alert Generated. Automatic. Economizer not Economizing When it Should. Alert Generated. Automatic. Damper Not Modulating. Alert Generated. Automatic.",
   "causes": [],
   "checks": [],
   "page": 48,
   "pageLabel": "48",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T415",
   "codes": [
    "T415",
    "415"
   ],
   "kind": "Alert",
   "name": "IAQ Input Out of Range",
   "meaning": "Action taken by control: No IAQ Operations. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or sensor configured incorrectly."
   ],
   "checks": [],
   "page": 48,
   "pageLabel": "48",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T416",
   "codes": [
    "T416",
    "416"
   ],
   "kind": "Alert",
   "name": "OAQ Input Out of Range",
   "meaning": "Action taken by control: No OAQ Operations. Reset: Automatic.",
   "causes": [
    "Bad sensor, bad wiring, or sensor configured incorrectly."
   ],
   "checks": [],
   "page": 48,
   "pageLabel": "48",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "T418",
   "codes": [
    "T418",
    "418"
   ],
   "kind": "Alert",
   "name": "OAU Motor Failure / OAU Dirty Filter / OAU Low CFM / OAU General Alarm",
   "meaning": "OAU Motor Failure. Alert generated. Automatic. Probable cause: Check OAU motors for failure. OAU Dirty Filter. Alert generated. Automatic. Probable cause: Check/change OAU filters. OAU Low CFM. Alert generated. Automatic. Probable cause: Check OAU air flow. OAU General Alarm. Alert generated. Automatic. Probable cause: Check OAU.",
   "causes": [],
   "checks": [],
   "page": 48,
   "pageLabel": "48",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "A420",
   "codes": [
    "A420",
    "420"
   ],
   "kind": "Alarm",
   "name": "Supply VFD Fault",
   "meaning": "Action taken by control: Unit shutdown. Reset: Automatic.",
   "causes": [
    "VFD fault occurred, review VFD faults."
   ],
   "checks": [],
   "page": 48,
   "pageLabel": "48",
   "section": "Table 14, ComfortLink Alarm Codes (Alarm or Alert Number, Description, Action Taken by Control, Reset Method, Probable Cause)"
  },
  {
   "code": "IGC On",
   "codes": [
    "IGC On",
    "IGC LED On"
   ],
   "kind": "IGC LED flash code",
   "name": "Normal Operation",
   "meaning": "Action taken by control: - Reset method: -.",
   "causes": [],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC On. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC Off",
   "codes": [
    "IGC Off",
    "IGC LED Off"
   ],
   "kind": "IGC LED flash code",
   "name": "Hardware Failure",
   "meaning": "Action taken by control: No gas heating. Reset method: -.",
   "causes": [
    "Loss of power to the IGC. Check 5 amp fuse on IGC, power to unit, 24V circuit breaker, transformer, and wiring to the IGC."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC Off. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 1 Flash",
   "codes": [
    "IGC 1 Flash",
    "IGC LED 1 Flash",
    "IGC 1",
    "IGC 1 Flash",
    "IGC 1 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Indoor Fan On/Off Delay Modified",
   "meaning": "Action taken by control: 5 seconds subtracted from On delay. 5 seconds added to Off delay (3 min max). Reset method: Power reset..",
   "causes": [
    "High temperature limit switch opens during heat exchanger warm-up period before fan-on delay expires. High temperature limit switch opens within 10 minutes of heat call (W) Off. See Limit Switch Fault."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 1 Flash. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 2 Flashes",
   "codes": [
    "IGC 2 Flashes",
    "IGC LED 2 Flashes",
    "IGC 2",
    "IGC 2 Flash",
    "IGC 2 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Limit Switch Fault",
   "meaning": "Action taken by control: Gas valve and igniter Off. Indoor fan and inducer On. Reset method: Limit switch closed, or heat call (W) Off..",
   "causes": [
    "High temperature limit switch is open. Check the operation of the indoor (evaporator) fan motor. Ensure that the supply-air temperature rise is within the range on the unit nameplate. Check wiring and limit switch operation."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 2 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 3 Flashes",
   "codes": [
    "IGC 3 Flashes",
    "IGC LED 3 Flashes",
    "IGC 3",
    "IGC 3 Flash",
    "IGC 3 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Flame Sense Fault",
   "meaning": "Action taken by control: Indoor fan and inducer On. Reset method: Flame sense normal. Power reset for LED reset..",
   "causes": [
    "The IGC sensed a flame when the gas valve should be closed. Check wiring, flame sensor, and gas valve operation."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 3 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 4 Flashes",
   "codes": [
    "IGC 4 Flashes",
    "IGC LED 4 Flashes",
    "IGC 4",
    "IGC 4 Flash",
    "IGC 4 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Four Consecutive Limit Switch Fault",
   "meaning": "Action taken by control: No gas heating. Reset method: Heat call (W) Off. Power reset for LED reset..",
   "causes": [
    "4 consecutive limit switch faults within a single call for heat. See Limit Switch Fault."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 4 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 5 Flashes",
   "codes": [
    "IGC 5 Flashes",
    "IGC LED 5 Flashes",
    "IGC 5",
    "IGC 5 Flash",
    "IGC 5 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Ignition Fault",
   "meaning": "Action taken by control: No gas heating. Reset method: Heat call (W) Off. Power reset for LED reset..",
   "causes": [
    "Unit unsuccessfully attempted ignition for 15 minutes. Check igniter and flame sensor electrode spacing, gaps, etc. Check flame sense and igniter wiring. Check gas valve operation and gas supply."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 5 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 6 Flashes",
   "codes": [
    "IGC 6 Flashes",
    "IGC LED 6 Flashes",
    "IGC 6",
    "IGC 6 Flash",
    "IGC 6 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Induced Draft Motor Fault",
   "meaning": "Action taken by control: If heat off: no gas heating. If heat on: gas valve Off and inducer On. Reset method: Inducer sense normal, or heat call (W) Off..",
   "causes": [
    "Inducer sense On when heat call Off, or inducer sense Off when heat call On. Check wiring, voltage, and operation of IGC motor. Check speed sensor wiring to IGC."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 6 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 7 Flashes",
   "codes": [
    "IGC 7 Flashes",
    "IGC LED 7 Flashes",
    "IGC 7",
    "IGC 7 Flash",
    "IGC 7 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Rollout Switch Lockout",
   "meaning": "Action taken by control: Gas valve and igniter Off. Indoor fan and inducer On. Reset method: Power reset..",
   "causes": [
    "Rollout switch has opened. Check gas valve operation. Check induced-draft blower wheel is properly secured to motor shaft."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 7 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 8 Flashes",
   "codes": [
    "IGC 8 Flashes",
    "IGC LED 8 Flashes",
    "IGC 8",
    "IGC 8 Flash",
    "IGC 8 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Internal Control Lockout",
   "meaning": "Action taken by control: No gas heating. Reset method: Power reset..",
   "causes": [
    "IGC has sensed internal hardware or software error. If fault is not cleared by resetting 24 v power, replace the IGC."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 8 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  },
  {
   "code": "IGC 9 Flashes",
   "codes": [
    "IGC 9 Flashes",
    "IGC LED 9 Flashes",
    "IGC 9",
    "IGC 9 Flash",
    "IGC 9 Flashes"
   ],
   "kind": "IGC LED flash code",
   "name": "Temporary Software Lockout",
   "meaning": "Action taken by control: No gas heating. Reset method: 1 hour auto reset, or power reset..",
   "causes": [
    "Electrical interference is disrupting the IGC software."
   ],
   "checks": [],
   "page": 56,
   "pageLabel": "56",
   "section": "Table 20, IGC Board LED Alarm Codes (LED Flash Code, Description, Action Taken by Control, Reset Method, Probable Cause)",
   "note": "Gas heat IGC board LED. Type it as IGC 9 Flashes. Alarm codes on the IGC will be lost if power to the unit is interrupted."
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
