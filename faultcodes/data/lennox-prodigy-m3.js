/* Lennox Prodigy 2.0 (M3) alarm and event codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "lennox-prodigy-m3",
 "startupList": "lennox-prodigy-m3",
 "brand": "Lennox",
 "family": "Prodigy 2.0 (M3 unit controller) rooftop",
 "label": "Lennox Prodigy 2.0 (M3)",
 "modelPrefixes": [
  "LGH242H",
  "LCH242H",
  "LGH300H",
  "LCH300H",
  "LGH360H",
  "LCH360H"
 ],
 "allowPartialModel": true,
 "modelNote": "Prodigy 2.0 M3 unit controller on Lennox commercial rooftops. Model number lookup covers only Lennox Energence LGH/LCH242H, LGH/LCH300H and LGH/LCH360H, per Installation Instructions 506765-05. For other units with this controller, pick it from the list.",
 "source": {
  "name": "Lennox Prodigy 2.0 (M3 Unit Controller) Setup Guide, 507241-07",
  "url": "https://www.lennox.com/dA/2b19b90e67/507241-07b.pdf",
  "note": "Official Lennox PDF. Page numbers are PDF pages."
 },
 "refrigerant": true,
 "codeNote": "The M3 display shows the alarm code number and message. Type the number, like 12 or 140.",
 "entries": [
  {
   "code": "1",
   "codes": [
    "1"
   ],
   "kind": "Alarm",
   "name": "LOSS OF POWER DETECTION (SINGLE PHASE UNITS)",
   "meaning": "Check power connections. The M3 unit controller will set an alarm “Erratic Power” whenever service is turned off due to detection of power loss. User will be able to clear “Erratic Power” alarm via user interface. The M3 unit controller will clear “Power Erratic” after the Compressor Min OFF Delay has expired. If compressor demand is still present the M3 unit controller will restart compressor(s) after the Compressor Min OFF Delay has expired.",
   "checks": [
    "Check power connections.",
    "User will be able to clear “Erratic Power” alarm via user interface."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "4",
   "codes": [
    "4"
   ],
   "kind": "Alarm",
   "name": "SMOKE DETECTOR INPUT (A173)",
   "meaning": "A173 input is sensed as closed. Will automatically clears once input is detected open. For smoke mode, check for source of smoke. While Smoke Alarm is active, the M3 unit controller will not service any cooling, heating or ventilation demands.",
   "checks": [
    "For smoke mode, check for source of smoke."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "5",
   "codes": [
    "5"
   ],
   "kind": "Alarm",
   "name": "BLOWER S52",
   "meaning": "Unit off. Air flow switch is normally closed. Monitoring starts 16 seconds after blower is started. if air flow switch is detected open after 16 second delay period, all compressors are de-energized, gas valves closed, electric heat turned off, economizer damper closed, and blower is stopped. Alarm will automatically clear once the error timed off delay has expired and system will resume. Check blower operation.",
   "checks": [
    "Check blower operation."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "6",
   "codes": [
    "6"
   ],
   "kind": "Alarm",
   "name": "DIRTY FILTER SWITCH S27",
   "meaning": "Dirty filter switch is detected as closed and will automatically clear once switch is detected open. Replace filter or check filter switch S27.",
   "checks": [
    "Replace filter or check filter switch S27."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "8",
   "codes": [
    "8"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON BLOWER S52",
   "meaning": "Lockout is active with multiple alarm code 5 detected. Alarm can be manually cleared through the user interface. Check blower operation. Once problem is corrected, lockout alarm can be cleared by resetting the M3 unit controller.",
   "checks": [
    "Check blower operation."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "12",
   "codes": [
    "12"
   ],
   "kind": "Alarm",
   "name": "COMP 1 HIGH PRESS S4 OR HI TEMP S5",
   "meaning": "Compressor is off. Check charge, fans and coil. NOTE: On Energence Ultra-High Efficiency units - if only alarm 12 is present then issue could be high temperature S5 switch. If alarm 12 is accompanied with alarm 14 then most likely it is the high pressure S4 switch. The unit controller will clear high pressure switch alarm when corresponding high pressure switch is detected as closed. Compressor will not restart until corresponding high pressure switch is closed and Minimum Off Delay (cooling or heating) has expired.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "13",
   "codes": [
    "13"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 1 HIGH PRESS S4 OR HI TEMP S5",
   "meaning": "• Compressor is lockout. Check charge, fans and coil. Use service menu to clear lockouts. • User will be able to clear high pressure switch compressor lockout and alarm via user interface. High pressure switch compressor lockout and alarm will be cleared after the M3 unit controller reset. • High pressure switch compressor lockout and alarm will be cleared on termination of cooling demand. • Default is 3 occurrences and can be set between 1 and 7 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts.",
    "User will be able to clear high pressure switch compressor lockout and alarm via user interface."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1). Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "14",
   "codes": [
    "14"
   ],
   "kind": "Alarm",
   "name": "COMP 2 HIGH PRESS S7",
   "meaning": "Compress is off. Check charge, fans and coil. NOTE: On Energence Ultra-High efficiency units tandem alarms (14) compressor 2 high temperature S8 switch. If accompanied with alarm 15 then most likely the S4 high pressure switch is the issue. The M3 unit controller will clear high pressure switch alarm when corresponding high pressure switch is detected as closed. Compressor will not be restarted until corresponding high pressure switch is closed and Minimum Off Delay (cooling or heating) has expired.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 38,
   "pageLabel": "page 38",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "15",
   "codes": [
    "15"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 2 HIGH PRESS S5 OR S7",
   "meaning": "• Compressor lockout. Check charge, fans and coil. Use service menu to clear lockouts. • User will be able to clear high pressure switch compressor lockout and alarm via user interface. High pressure switch compressor lockout and alarm will be cleared after the M3 unit controller reset. • High pressure switch compressor lockout and alarm will be cleared on removal of cooling demand. • Default is 3 occurrences and can be set between 1 and 7 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts.",
    "User will be able to clear high pressure switch compressor lockout and alarm via user interface."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1). Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "16",
   "codes": [
    "16"
   ],
   "kind": "Alarm",
   "name": "COMP 3 HIGH PRESS S28",
   "meaning": "• Compressor is off. Check charge, fans and coil. • The M3 unit controller will clear high pressure switch alarm when corresponding high pressure switch is detected as closed. Compressor will not be restarted until corresponding high pressure switch is closed and Minimum Off Delay (cooling or heating) has expired.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "17",
   "codes": [
    "17"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 3 HIGH PRESS S28",
   "meaning": "• Compressor lockout. Check charge, fans and coil. Use service menu to clear lockouts. • User will be able to clear high pressure switch compressor lockout and alarm through the user interface. High pressure switch compressor lockout and alarm will be cleared after the M3 unit controller reset. • High pressure switch compressor lockout and alarm is cleared on removal of cooling demand. Default is 3 occurrences and can be set between 1 and 7 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts.",
    "User will be able to clear high pressure switch compressor lockout and alarm through the user interface."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1). Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "18",
   "codes": [
    "18"
   ],
   "kind": "Alarm",
   "name": "COMP 4 HIGH PRESS S96",
   "meaning": "• Compressor lockout. Check charge, fans and coil. • The M3 unit controller will clear high pressure switch alarm when corresponding high pressure switch is detected as closed. Compressor will not be restarted until corresponding high pressure switch is closed and Minimum Off Delay (cooling or heating) has expired.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "19",
   "codes": [
    "19"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 4 HIGH PRESS S96",
   "meaning": "• Compressor lockout. Check charge, fans and coil. Use service menu to clear lockouts. • User will be able to clear high pressure switch compressor lockout and alarm via user interface. High pressure switch compressor lockout and alarm will be cleared after the M3 unit controller reset. • High pressure switch compressor lockout and alarm is cleared on removal of cooling demand. Default is 3 occurrences and can be set between 1 and 7 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts.",
    "User will be able to clear high pressure switch compressor lockout and alarm via user interface."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1). Manual note: NOTE: EVENTS 12 19 COULD ALSO BE CAUSED BY A HIGH TEMPERATURE CONDITION ON SOME COMPRESSORS EQUIPPED WITH A HIGH TEMPERATURE SHUTDOWN."
  },
  {
   "code": "20",
   "codes": [
    "20"
   ],
   "kind": "Alarm",
   "name": "UNIT SHUTDOWN A42",
   "meaning": "Phase monitor.",
   "checks": [],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "22",
   "codes": [
    "22"
   ],
   "kind": "Alarm",
   "name": "COMP 1 LOW PRESS S87",
   "meaning": "Compressor is off. Check charge, fans and coil. Use service menu to clear lockouts.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "23",
   "codes": [
    "23"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 1 S87",
   "meaning": "• Compressor is off. Check charge, fans and coil. Use service menu to clear lockouts. • Number of occurrences is set using Parameter 99 (max lo occurrences). Default is 3 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "24",
   "codes": [
    "24"
   ],
   "kind": "Alarm",
   "name": "COMP 2 LOW PRESS S88",
   "meaning": "Compressor is off. Check charge, fans and coil.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "25",
   "codes": [
    "25"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 2 S88",
   "meaning": "• Compressor is off. Check charge, fans and coil. Use service menu to clear lockouts. • Number of occurrences is set using Parameter 99 (max lo occurrences). Default is 3 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "26",
   "codes": [
    "26"
   ],
   "kind": "Alarm",
   "name": "COMP 3 LOW PRESS S98",
   "meaning": "Compressor if off. Check charge, fans and coil.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "27",
   "codes": [
    "27"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 3 S98",
   "meaning": "• Compressor is off. Check charge, fans and coil. Use service menu to clear lockouts. • Number of occurrences is set using Parameter 99 (max lo occurrences). Default is 3 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "28",
   "codes": [
    "28"
   ],
   "kind": "Alarm",
   "name": "COMP 4 LOW PRESS S97",
   "meaning": "Compressor if off. Check charge, fans and coil.",
   "checks": [
    "Check charge, fans and coil."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "29",
   "codes": [
    "29"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 ON COMP 4 S97",
   "meaning": "• Compressor is off. Check charge, fans and coil. Use service menu to clear lockouts. • Number of occurrences is set using Parameter 99 (max lo occurrences). Default is 3 occurrences.",
   "checks": [
    "Check charge, fans and coil.",
    "Use service menu to clear lockouts."
   ],
   "page": 39,
   "pageLabel": "page 39",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "30",
   "codes": [
    "30"
   ],
   "kind": "Alarm",
   "name": "DRAIN PLAN OVERLFOW SHUTDOWN (S149)",
   "meaning": "• Check for block drain, condensate lines and drain pan overflow switch. • Alarm set if overflow switch is detected opened and compressor will be locked out. System will automatically clear alarm once switch is detected closed. System will resume operation (compressor lockout), after the Error Timed OFF Delay has expired following the Overflow switch alarm clear.",
   "checks": [
    "Check for block drain, condensate lines and drain pan overflow switch."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "31",
   "codes": [
    "31"
   ],
   "kind": "Alarm",
   "name": "RESERVED",
   "meaning": "",
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "32",
   "codes": [
    "32"
   ],
   "kind": "Alarm",
   "name": "COMP 1 FRZSTAT OPEN S49",
   "meaning": "Compressor is off. Check freezestat, air flow, charge, coil, air filter and outside air temperature.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "33",
   "codes": [
    "33"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 COMP 1 FRZSTAT OPEN S49",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature. • Number of occurrences is set using Parameter 81 (max freeze sat occ). Default is 3 occurrences.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "34",
   "codes": [
    "34"
   ],
   "kind": "Alarm",
   "name": "COMP 2 FRZSTAT OPEN S50",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "35",
   "codes": [
    "35"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 COMP 2 FRZSTAT OPEN S50",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature. • Number of occurrences is set using Parameter 81 (max freeze sat occ). Default is 3 occurrences.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "36",
   "codes": [
    "36"
   ],
   "kind": "Alarm",
   "name": "COMP 3 FRZSTAT OPEN S53",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "37",
   "codes": [
    "37"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 COMP 3 FRZSTAT OPEN S53",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature. • Number of occurrences is set using Parameter 81 (max freeze sat occ). Default is 3 occurrences.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "38",
   "codes": [
    "38"
   ],
   "kind": "Alarm",
   "name": "COMP 4 FRZSTAT OPEN S95",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "39",
   "codes": [
    "39"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 COMP 4 FRZSTAT OPEN S95",
   "meaning": "• Compressor is locked out. Check freezestat, air flow, charge, coil, air filter and outside air temperature. • Number of occurrences is set using Parameter 81 (max freeze sat occ). Default is 3 occurrences.",
   "checks": [
    "Check freezestat, air flow, charge, coil, air filter and outside air temperature."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "40",
   "codes": [
    "40"
   ],
   "kind": "Alarm",
   "name": "RETURN AIR OVER HEAT LIMIT RT16",
   "meaning": "Heat is above set point. Check space conditions and sensors.",
   "checks": [
    "Check space conditions and sensors."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "41",
   "codes": [
    "41"
   ],
   "kind": "Alarm",
   "name": "RETURN AIR UNDER COOL LIMIT RT16",
   "meaning": "Cool is below set point. Check space conditions and sensors.",
   "checks": [
    "Check space conditions and sensors."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "42",
   "codes": [
    "42"
   ],
   "kind": "Alarm",
   "name": "BLOWER MOTOR OVERLOAD (S42 OR S135) SHUTDOWN",
   "meaning": "• System will set an alarm if S42 witch is detected as open. System will automatically clear alarm once S42 switch is detected closed. System will resume operation (servicing the demands), after the Error Timed OFF Delay has expired following S42 or S135 clear. • Check external motor overloads.",
   "checks": [
    "Check external motor overloads."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "44",
   "codes": [
    "44"
   ],
   "kind": "Alarm",
   "name": "GAS VALVE ON NO DEMAND GV1",
   "meaning": "Unit is off. Gas valve 1 has power, but no demand. Check gas valve and wiring.",
   "checks": [
    "Check gas valve and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "45",
   "codes": [
    "45"
   ],
   "kind": "Alarm",
   "name": "GAS VALVE ON NO DEMAND GV2",
   "meaning": "Unit is off. Gas valve 2 has power, but no demand. Check gas valve and wiring.",
   "checks": [
    "Check gas valve and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "49",
   "codes": [
    "49"
   ],
   "kind": "Alarm",
   "name": "No 24VAC ON A178 (C3) CONTROL",
   "meaning": "Third and fourth compressors are off. Alarm automatically clears once 24VAC is present. The M3 unit controller will resume operation once the ERROR TIME OFF DELAY is completed. Parameter 110 is used to set the reference delay. Factory delay default is 300 seconds.",
   "checks": [],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "50",
   "codes": [
    "50"
   ],
   "kind": "Alarm",
   "name": "PRIMARY HEAT 1 LIMIT OPEN S10",
   "meaning": "Heat section 1 primary gas heat limit switch is open. Check air flow, air filter, limit switch and wiring.",
   "checks": [
    "Check air flow, air filter, limit switch and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "51",
   "codes": [
    "51"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 PRIMARY HEAT 1 LIMIT OPEN S10",
   "meaning": "Heat section 1 primary gas heat limit switch is open. Check air flow, air filter, limit switch and wiring. Number of occurrences is reached.",
   "checks": [
    "Check air flow, air filter, limit switch and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "52",
   "codes": [
    "52"
   ],
   "kind": "Alarm",
   "name": "SECONDARY HEAT 1 LIMIT OPEN S21",
   "meaning": "Heat section 1 secondary gas heat limit switch is open. Check air flow, air filter, limit switch and wiring.",
   "checks": [
    "Check air flow, air filter, limit switch and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "53",
   "codes": [
    "53"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 SECONDARY HEAT 1 LIMIT OPEN S21",
   "meaning": "Heat section 1 secondary gas heat limit switch is open. Check air flow, air filter, limit switch and wiring. Number of occurrences is reached.",
   "checks": [
    "Check air flow, air filter, limit switch and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "54",
   "codes": [
    "54"
   ],
   "kind": "Alarm",
   "name": "HEAT 1 S15 LIMIT OPEN",
   "meaning": "Heat section 1 primary electric heat limit switch is open. Check air flow, air filter, limit switch and wiring.",
   "checks": [
    "Check air flow, air filter, limit switch and wiring."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "55",
   "codes": [
    "55"
   ],
   "kind": "Alarm",
   "name": "ROLL OUT OPEN",
   "meaning": "Heat section 1 flame roll out burner 1 switch is open. Check gas roll out switch S47.",
   "checks": [
    "Check gas roll out switch S47."
   ],
   "page": 40,
   "pageLabel": "page 40",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "56",
   "codes": [
    "56"
   ],
   "kind": "Alarm",
   "name": "HEAT 1 CAI SWITCH S18",
   "meaning": "Check heat section 1 combustion air motor and proof switch.",
   "checks": [
    "Check heat section 1 combustion air motor and proof switch."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "57",
   "codes": [
    "57"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 HEAT 1 CAI SWITCH S18",
   "meaning": "Check heat section 1 combustion air motor and proof switch. Number of occurrences is reached.",
   "checks": [
    "Check heat section 1 combustion air motor and proof switch."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "58",
   "codes": [
    "58"
   ],
   "kind": "Alarm",
   "name": "HEAT 1 NO PROOF GAS VALVE GV1",
   "meaning": "Check heat section 1 ignition control, flame proof, gas valve 1 and gas supply.",
   "checks": [
    "Check heat section 1 ignition control, flame proof, gas valve 1 and gas supply."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "59",
   "codes": [
    "59"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 NO PROOF GAS VALVE GV1",
   "meaning": "Check heat section 1 ignition control, flame proof, gas valve 1 and gas supply. Number of occurrences is reached.",
   "checks": [
    "Check heat section 1 ignition control, flame proof, gas valve 1 and gas supply."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "60",
   "codes": [
    "60"
   ],
   "kind": "Alarm",
   "name": "PRIMARY HEAT 2 LIMIT OPEN S99",
   "meaning": "Check heat section 2 primary burner limit switch to see if it is open. Check air flow, limit switch and wiring.",
   "checks": [
    "Check heat section 2 primary burner limit switch to see if it is open.",
    "Check air flow, limit switch and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "61",
   "codes": [
    "61"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 PRIMARY HEAT 2 LIMIT OPEN S99",
   "meaning": "Check heat section 2 primary burner limit switch to see if it is open. Check air flow, limit switch and wiring. Number of occurrences is reached.",
   "checks": [
    "Check heat section 2 primary burner limit switch to see if it is open.",
    "Check air flow, limit switch and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "62",
   "codes": [
    "62"
   ],
   "kind": "Alarm",
   "name": "HEAT 2 LIMIT OPEN S100",
   "meaning": "Heat section 2 secondary heat limit switch is open. Check air flow, limit switch and wiring.",
   "checks": [
    "Check air flow, limit switch and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "63",
   "codes": [
    "63"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 HEAT 2 LIMIT OPEN S100",
   "meaning": "Heat section 2 secondary heat limit switch is open. Check air flow, limit switch and wiring. Number of occurrences is reached.",
   "checks": [
    "Check air flow, limit switch and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "65",
   "codes": [
    "65"
   ],
   "kind": "Alarm",
   "name": "HEAT 2 ROLLOUT OPEN S69",
   "meaning": "Check roll out sensor and gas supply.",
   "checks": [
    "Check roll out sensor and gas supply."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "66",
   "codes": [
    "66"
   ],
   "kind": "Alarm",
   "name": "HEAT 2 CAI SWITCH S45",
   "meaning": "Check heat section 2 combustion air motor and proof switch.",
   "checks": [
    "Check heat section 2 combustion air motor and proof switch."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "67",
   "codes": [
    "67"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 HEAT 2 CAI SWITCH S45",
   "meaning": "Check heat section 2 combustion air motor and proof switch. Number of occurrences is reached.",
   "checks": [
    "Check heat section 2 combustion air motor and proof switch."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "68",
   "codes": [
    "68"
   ],
   "kind": "Alarm",
   "name": "HEAT 2 NO PROOF GAS VALVE GV2",
   "meaning": "Check heat section 2 ignition control, flame roof, gas valve 2 and gas supply.",
   "checks": [
    "Check heat section 2 ignition control, flame roof, gas valve 2 and gas supply."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "69",
   "codes": [
    "69"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 NO PROOF GAS VALVE GV2",
   "meaning": "Check heat section 2 ignition control, flame roof, gas valve 2 and gas supply. Number of occurrences is reached.",
   "checks": [
    "Check heat section 2 ignition control, flame roof, gas valve 2 and gas supply."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "73",
   "codes": [
    "73"
   ],
   "kind": "Alarm",
   "name": "NETWORK SENSOR ERROR",
   "meaning": "Check with integrator for refresh rate, network status lights and wiring.",
   "checks": [
    "Check with integrator for refresh rate, network status lights and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "74",
   "codes": [
    "74"
   ],
   "kind": "Alarm",
   "name": "ZONE (ROOM) SENSOR A2",
   "meaning": "• If measurement is out of specified range (including open/short detection) the system will ignore the Zone Temperature Sensor readings and set the alarm. • If measurement of Zone Temperature Sensor is out of specified range (including open/short detection) the system will change operating mode to the specified Backup mode (None, Local Thermistor or Return Air temp). • The system will clear the alarm, if zone temperature sensor measurement is detected in specified operating range and return the system to monitoring the A2 sensor as the primary sensor input. Check zone (room) sensor and wiring",
   "checks": [
    "Check zone (room) sensor and wiring"
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "75",
   "codes": [
    "75"
   ],
   "kind": "Alarm",
   "name": "OUTDOOR TEMPERATURE SENSOR (RT17)",
   "meaning": "• If measurement of the outdoor temperature sensor is out of specified range (including open / short detection, the alarm will be activated. Alarm will automatically clear once in range condition is detected. • Check sensor and wiring.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "76",
   "codes": [
    "76"
   ],
   "kind": "Alarm",
   "name": "HUMIDITY SENSOR A91",
   "meaning": "• If measurement is below specified range ( <5 % RH) the system will ignore the Relative Humidity readings. If measurement is above the specified range( >100% RH) the system will limit the value to 100%. • If measurement of Relative Humidity Sensor is below specified range while the dehumidification mode using RH sensor is enabled, the system will set an alarm. The system will clear the alarm if Relative Humidity sensor measurement is detected in specified operating range OR dehumidification mode using RH sensor is disabled. • Check sensor and wiring.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "77",
   "codes": [
    "77"
   ],
   "kind": "Alarm",
   "name": "DISCHARGE AIR TEMP SENSOR RT6",
   "meaning": "• If measurement of the discharge air temperature sensor is out of specified range (including open / short detection, the alarm will be activated. Alarm will automatically clear once in range condition is detected. • Check sensor and wiring.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 41,
   "pageLabel": "page 41",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "78",
   "codes": [
    "78"
   ],
   "kind": "Alarm",
   "name": "RETURN AIR TEMP SENSOR (RT16)",
   "meaning": "• If measurement of the return air temperature sensor is out of specified range (including open / short detection, the alarm will be activated. Alarm will automatically clear once in range condition is detected. • Check sensor and wiring.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "79",
   "codes": [
    "79"
   ],
   "kind": "Alarm",
   "name": "ADD ON BOARD PROBLEM",
   "meaning": "Add-on board problem, reset M3 unit controller to clear. When the communication alarm 80 persists for more than 30 seconds even after several retries for establishing the communication this Alarm is logged. Alarm can only be cleared by M3 Unit controller reset.",
   "checks": [],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "80",
   "codes": [
    "80"
   ],
   "kind": "Alarm",
   "name": "ADD ON BOARD COMMUNICATION PROBLEM",
   "meaning": "When the M3 unit controller is not able to communicate with any attached add-on boards (C3 and GP3) this alarm code is logged. The M3 unit controller will retry to establish the communication once every 5 second. Alarm is automatically cleared once communication is restored.",
   "checks": [],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "81",
   "codes": [
    "81"
   ],
   "kind": "Alarm",
   "name": "REHEAT SETUP ERROR",
   "meaning": "Check reheat settings. Alarm 81 is raised under these two conditions: 1. If the user sets up the unit to use supermarket reheat on a non- gas unit. 2. If the user sets up the unit to use Humiditrol reheat but the heater type is heat pump",
   "checks": [
    "Check reheat settings."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "82",
   "codes": [
    "82"
   ],
   "kind": "Alarm",
   "name": "CONTROLLER RESET",
   "meaning": "If set when M3 unit controller powers up. Will Indicated reason for reset if known.",
   "checks": [],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "83",
   "codes": [
    "83"
   ],
   "kind": "Alarm",
   "name": "INCORRECT SETTINGS",
   "meaning": "• Check system configuration (model number, Configuration ID 1 and ID 2. If a model number is used that requires a daughter card, the M3 unit controller will attempt to detect the presences of the add-on board if not detected, this alarm will be set. • This hardware configuration alarm can be only cleared by resetting or power cycling the M3 unit controller.",
   "checks": [
    "Check system configuration (model number, Configuration ID 1 and ID 2."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "85",
   "codes": [
    "85"
   ],
   "kind": "Alarm",
   "name": "INCORRECT HUMIDITROL SETTINGS",
   "meaning": "Check Humiditrol settings. Check Configuration ID 1, position 1 and verify that the position is not set to U. Should be set to either N (not installed) or H (Humiditrol). Alarm will automatically clear once correct option is set.",
   "checks": [
    "Check Humiditrol settings.",
    "Check Configuration ID 1, position 1 and verify that the position is not set to U."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "86",
   "codes": [
    "86"
   ],
   "kind": "Alarm",
   "name": "CONFLICTING THERMOSTAT INPUT",
   "meaning": "Check thermostat inputs for simultaneous heat and cooling wiring. Once condition is corrected, unit controller will resume operation after error time off day has expired.",
   "checks": [
    "Check thermostat inputs for simultaneous heat and cooling wiring."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "91",
   "codes": [
    "91"
   ],
   "kind": "Alarm",
   "name": "OUTDOOR ENTH SENSOR A7",
   "meaning": "• If Enthalpy Sensor failure is detected, the system will disable ‘Free Cooling’ operation. NOTE: Valid Outdoor Enthalpy Sensor reading is required for both ‘ODE’ (Outdoor Enthalpy) and ‘ODE differential’ (Outdoor differential). Valid Indoor Enthalpy Sensor reading is required for ‘ODE differential’ (Outdoor differential). • Check economizer Parameters 160 and 161. Also check enthalpy Parameters 162 and 163. • Check sensor and wiring.",
   "checks": [
    "Check economizer Parameters 160 and 161.",
    "Check sensor and wiring."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "92",
   "codes": [
    "92"
   ],
   "kind": "Alarm",
   "name": "INDOOR ENTH SENSOR A62",
   "meaning": "If Enthalpy Sensor failure is detected, the system will disable ‘Free Cooling’ operation. NOTE: Valid Outdoor Enthalpy Sensor reading is required for both ‘ODE’ (Outdoor Enthalpy) and ‘ODE differential’ (Outdoor differential). Valid Indoor Enthalpy Sensor reading is required for ‘ODE differential’ (Outdoor differential). Check wiring and test A62 sensor using specified method in M3 application guide, section titled economizer checkout.",
   "checks": [
    "Check wiring and test A62 sensor using specified method in M3 application guide, section titled economizer checkout."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "93",
   "codes": [
    "93"
   ],
   "kind": "Alarm",
   "name": "BACKUP MODE",
   "meaning": "• Check communication loss with network sensor or if M3 unit controller If NETWORK INTEGRATION is set to RTU STANDALONE MODE and backup sensor is set to RETURN AIR BACKUP. • While running in backup mode the unit controller will set this alarm. The unit controller will return from Backup mode to Primary (Main) mode on a reset or after the Primary mode (room Sensor is not in error or OR network communication is re-established and available for 300 seconds. • Backup mode alarm will be cleared on the reset OR after the unit controller has returned to primary (main) system mode.",
   "checks": [
    "Check communication loss with network sensor or if M3 unit controller If NETWORK INTEGRATION is set to RTU STANDALONE MODE and backup sensor is set to RETURN AIR BACKUP."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "94",
   "codes": [
    "94"
   ],
   "kind": "Alarm",
   "name": "BAD ZONE SENSOR SET POINT",
   "meaning": "Ensure that the heating and cooling set points honor the auto-changeover deadband.",
   "checks": [
    "Ensure that the heating and cooling set points honor the auto-changeover deadband."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "99",
   "codes": [
    "99"
   ],
   "kind": "Alarm",
   "name": "OUTDOOR ECON SENSOR A24",
   "meaning": "Check sensor and wiring. This alarm activates when the A24 sensor input signal is continuously above 25% of sensor measuring range for more than five minutes with blower stopped. The M3 unit controller will disable the Outdoor Air CFM control. The alarm automatically clears when the sensor reading is below 10% sensor measuring range for one minute.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 42,
   "pageLabel": "page 42",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "100",
   "codes": [
    "100"
   ],
   "kind": "Alarm",
   "name": "AIR VOL CONTROL SETUP ERROR",
   "meaning": "Check for proper installation of GP board and settings.",
   "checks": [
    "Check for proper installation of GP board and settings."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "101",
   "codes": [
    "101"
   ],
   "kind": "Alarm",
   "name": "MGV CONTROL SETUP ERROR",
   "meaning": "Check for proper installation of GP board and settings.",
   "checks": [
    "Check for proper installation of GP board and settings."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "102",
   "codes": [
    "102"
   ],
   "kind": "Alarm",
   "name": "GP CONTROL SETUP ERROR",
   "meaning": "Check for proper installation of GP board and settings.",
   "checks": [
    "Check for proper installation of GP board and settings."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "103",
   "codes": [
    "103"
   ],
   "kind": "Alarm",
   "name": "ADVANCED CONTROL SETUP ERROR",
   "meaning": "Check M3 unit controller Configuration ID 1 settings.",
   "checks": [
    "Check M3 unit controller Configuration ID 1 settings."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "106",
   "codes": [
    "106"
   ],
   "kind": "Alarm",
   "name": "BUILDING PRESS SENSOR A34",
   "meaning": "Check sensor and wiring.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "107",
   "codes": [
    "107"
   ],
   "kind": "Alarm",
   "name": "DUCT SUPPLY PRESS SENSOR A30",
   "meaning": "Check sensor and wiring. The unit controller will set Supply Air Static Pressure Sensor (A30) error status if: • Input signal is above 4.9” wc for more than 30 seconds. OR • Input signal is below 0.1”wc 20 seconds after the blower has started with setting at or above Blower Output Static Duct Alarm Check. The M3 unit controller will clear the Supply Air Static Pressure Sensor (A30) error status and alarm after the expiration of Error Time OFF delay.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "108",
   "codes": [
    "108"
   ],
   "kind": "Alarm",
   "name": "DUCT SUPPLY HIGH PRESS SENSOR A30",
   "meaning": "• Check sensor and wiring. • The M3 unit controller will shutdown operation for Error Off time (Parameter 110) if supply air static pressure exceeds supply static shutdown setpoint for 20 seconds (default) Parameter 42. • The M3 unit controller will clear High Supply Static (Duct) Pressure after Error Off Time has expired and static duct pressure is below Supply Static Set Point Shutdown.",
   "checks": [
    "Check sensor and wiring."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "109",
   "codes": [
    "109"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 DUCT SUPPLY PRESS SENSOR A30",
   "meaning": "• Check sensor and wiring. • Prodigy controller shall “lock out” a unit operation after the Max Static Duct Pressure Occurrences have occurred of Supply Static Pressure Sensor Error (alarm 107) and/or High Supply Static (Duct) Pressure (alarm 108). • User shall be able to clear supply static pressure lockout and alarm via User Interface. Supply Static Pressure lockout and alarm shall be cleared after the Prodigy controller reset. • The number of strikes is three by default. this can be changed using Parameter 43. Optional occurrence setting is 1 to 7.",
   "checks": [
    "Check sensor and wiring.",
    "User shall be able to clear supply static pressure lockout and alarm via User Interface."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "110",
   "codes": [
    "110"
   ],
   "kind": "Alarm",
   "name": "WAITING ON NETWORK DATA",
   "meaning": "Check network or comfort sensor and wiring.",
   "checks": [
    "Check network or comfort sensor and wiring."
   ],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "111",
   "codes": [
    "111"
   ],
   "kind": "Alarm",
   "name": "PROFILE ERROR",
   "meaning": "Configuration profile unrecoverable. Settings may have changed.",
   "checks": [],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "121",
   "codes": [
    "121"
   ],
   "kind": "Alarm",
   "name": "LINE FREQ DOES NOT MATCH UNIT CONFIG",
   "meaning": "Power source line frequency is determined by the entered model number. This alarm is enabled by the Phase Voltage Detection feature. The M3 unit controller does not have an automatic clearing method, unit power cycle or reset will be required to re-evaluate the phase sequence again.",
   "checks": [],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "122",
   "codes": [
    "122"
   ],
   "kind": "Alarm",
   "name": "24VAC PRIMARY VOLTAGE LOW",
   "meaning": "• Low output voltage on T1 transformer. alarm set when 24VAC voltage low if calculated RMS voltage is below low voltage alarm threshold for more than two seconds. System will stop unit operations (cooling, heating and ventilation). Low voltage threshold is 18VAC. • The M3 unit controller will clear alarm 24VAC Voltage Low if calculated RMS voltage is above Low Voltage Alarm Threshold + 1 VAC for more than two seconds. After the low 24VAC alarm has been cleared, the M3 unit controller will ignore all service demands until the Error Time Off Delay has expired.",
   "checks": [],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "123",
   "codes": [
    "123"
   ],
   "kind": "Alarm",
   "name": "24VAC PRIMARY VOLTAGE HIGH",
   "meaning": "• High output voltage on T1 transformer. alarm set when 24VAC voltage high if calculated RMS voltage is below low voltage alarm threshold for more than two seconds. System will stop unit operations (cooling, heating and ventilation). Low voltage threshold is 30VAC. • The M3 unit controller will clear alarm 24VAC Voltage high if calculated RMS voltage is above High Voltage Alarm Threshold + 1 VAC for more than two seconds. After the HIGH 24VAC alarm has been cleared, the M3 unit controller will ignore all service demands until the Error Time Off Delay has expired.",
   "checks": [],
   "page": 43,
   "pageLabel": "page 43",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "124",
   "codes": [
    "124"
   ],
   "kind": "Alarm",
   "name": "24VAC SECONDARY VOLTAGE LOW",
   "meaning": "• Low output voltage on T1 transformer. alarm set when 24VAC voltage low if calculated RMS voltage is below low voltage alarm threshold for more than two seconds. System will stop unit operations (cooling, heating and ventilation). Low voltage threshold is 18VAC. • The M3 unit controller will clear alarm 24VAC Voltage Low if calculated RMS voltage is above Low Voltage Alarm Threshold + 1 VAC for more than two seconds. After the low 24VAC alarm has been cleared, the M3 unit controller will ignore all service demands until the Error Time Off Delay has expired.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "125",
   "codes": [
    "125"
   ],
   "kind": "Alarm",
   "name": "24VAC SECONDARY VOLTAGE HIGH",
   "meaning": "• High output voltage on T1 transformer. alarm set when 24VAC voltage high if calculated RMS voltage is below low voltage alarm threshold for more than two seconds. System will stop unit operations (cooling, heating and ventilation). Low voltage threshold is 30VAC. • The M3 unit controller will clear alarm 24VAC Voltage HIGH if calculated RMS voltage is above high voltage alarm Threshold + 1 VAC for more than two seconds. After the high 24VAC alarm has been cleared the M3 unit controller will ignore all service demands until the Error Time Off Delay has expired.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "126",
   "codes": [
    "126"
   ],
   "kind": "Alarm",
   "name": "LINE PHASING DOES NOT MATCH UNIT CONFIG",
   "meaning": "During power up or reset of unit, Mismatch on single or 3 phase power, or reverse rotation on 3 phase detected. This alarm is enabled by the Phase Voltage Detection feature.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "129",
   "codes": [
    "129"
   ],
   "kind": "Alarm",
   "name": "VFD SHUTDOWN",
   "meaning": "VFD fault detected. Check belt and for blower overload. Fix source of fault and reset M3 unit controller.",
   "checks": [
    "Check belt and for blower overload."
   ],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "130",
   "codes": [
    "130"
   ],
   "kind": "Alarm",
   "name": "VFD BYPASS ENGAGED",
   "meaning": "VFD bypass mode. Mode is engaged. Blower may or may not be disengage.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "132",
   "codes": [
    "132"
   ],
   "kind": "Alarm",
   "name": "VFD BYPASS NOT CONFIGURED",
   "meaning": "VFD bypass mode has not been selected. Unit operates as if bypass is not installed.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "134",
   "codes": [
    "134"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW LOW SUPPLY CFM",
   "meaning": "Advanced Airflow enabled RTU indicates airflow target cannot be achieved. Check cause of airflow reduction such as dirty filter, changes in duct work, etc",
   "checks": [
    "Check cause of airflow reduction such as dirty filter, changes in duct work, etc"
   ],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "135",
   "codes": [
    "135"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW NO AIRFLOW",
   "meaning": "Blower RPM is too low as indicates by blower status. This means that the blower is not working. Repair blower and reset M3 unit controller.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "136",
   "codes": [
    "136"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW OUTSIDE AIR DAMPER/ECON MECHANICAL FAULT",
   "meaning": "Outdoor air damper stuck or actuator problem.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "137",
   "codes": [
    "137"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW LOW OUTDOOR AIRFLOW",
   "meaning": "Outdoor airflow is too low so the building is not getting the designed outdoor airflow based on IAQ.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "139",
   "codes": [
    "139"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW OUTDOOR AIRFLOW TOO HIGH",
   "meaning": "Ventilation CFM is too high so the RTU is wasting energy.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "140",
   "codes": [
    "140"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW CFM UNATTAINABLE TARGET TOO LOW",
   "meaning": "Verify the MSAV blower settings and set the CM targets below set CFM. The alarm value will be displayed on the M3 unit controller screen.",
   "checks": [
    "Verify the MSAV blower settings and set the CM targets below set CFM."
   ],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "141",
   "codes": [
    "141"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW CFM UNATTAINABLE TARGET TOO HIGH",
   "meaning": "",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "143",
   "codes": [
    "143"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW DAMPER PRESSURE ERROR.",
   "meaning": "Outdoor air differential pressure sensor value not in valid range. Might be tubing problem or high return duct resistance.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "146",
   "codes": [
    "146"
   ],
   "kind": "Alarm",
   "name": "SERVICE LOGGED",
   "meaning": "Service event logged.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "147",
   "codes": [
    "147"
   ],
   "kind": "Alarm",
   "name": "OA DAMPER ERROR",
   "meaning": "During free cooling damper is not modulating.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "148",
   "codes": [
    "148"
   ],
   "kind": "Alarm",
   "name": "ADVANCED AIRFLOW CONFIG ERROR",
   "meaning": "Economizer should be installed and blower should be ECM type.",
   "checks": [],
   "page": 44,
   "pageLabel": "page 44",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "149",
   "codes": [
    "149"
   ],
   "kind": "Alarm",
   "name": "OUTDOOR AIR DIFF PRESSURE SENSOR ERROR",
   "meaning": "Check outdoor air damper differential pressure sensor and wiring.",
   "checks": [
    "Check outdoor air damper differential pressure sensor and wiring."
   ],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "150",
   "codes": [
    "150"
   ],
   "kind": "Alarm",
   "name": "NOT ECONOMIZING WHEN OUTDOOR AIR IS SUITABLE",
   "meaning": "May be due to the damper motor being unplugged or disconnected.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "151",
   "codes": [
    "151"
   ],
   "kind": "Alarm",
   "name": "ECONOMIZING WHEN OUTDOOR AIR IS NOT SUITABLE",
   "meaning": "This may be due to damper motor being blocked or stuck open and therefore not closing.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "165",
   "codes": [
    "165"
   ],
   "kind": "Alarm",
   "name": "ECONOMIZER NOT CONFIGURED",
   "meaning": "Configuration ID 1, position 2 is set to U. Select applicable option using setup/install wizard.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "166",
   "codes": [
    "166"
   ],
   "kind": "Alarm",
   "name": "CAI PRESSURE SWITCH STUCK CLOSED GV1",
   "meaning": "This alarm will occur when the combustion air pressure switch (S18) is detected as closed immediately after the furnace demand relay is energized and before the combustion air blower is energized. Gas valve 1.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "167",
   "codes": [
    "167"
   ],
   "kind": "Alarm",
   "name": "CAI PRESSURE SWITCH STUCK CLOSED GV2",
   "meaning": "This alarm will occur when the combustion air pressure switch (S45) is detected as closed immediately after the furnace demand relay is energized and before the combustion air blower is energized. Gas valve 2.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "168",
   "codes": [
    "168"
   ],
   "kind": "Alarm",
   "name": "COMBUSTION AIR SW NOT OPEN LOCKOUT GV1",
   "meaning": "System locked out due to S45 switch closed and a specific number occurrences detected based on Parameter 72 (max cai no prf occ) setting during a single cycle.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "169",
   "codes": [
    "169"
   ],
   "kind": "Alarm",
   "name": "COMBUSTION AIR SW NOT OPEN LOCKOUT GV2",
   "meaning": "",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "170",
   "codes": [
    "170"
   ],
   "kind": "Alarm",
   "name": "POWER EXHAUST NOT CONFIGURED",
   "meaning": "Configuration ID 1, position 3 is set as U (unconfigured).",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "171",
   "codes": [
    "171"
   ],
   "kind": "Alarm",
   "name": "POWER EXHAUST CONFIGURATION ERROR",
   "meaning": "Configuration ID 1, position 4 is set correctly. if position 3 is configured then position 4 must be also.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "173",
   "codes": [
    "173"
   ],
   "kind": "Alarm",
   "name": "AIR FLOW SWITCH CONFIG ERROR",
   "meaning": "Verify that Configuration ID 2, position 1 is set correctly.",
   "checks": [
    "Verify that Configuration ID 2, position 1 is set correctly."
   ],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "174",
   "codes": [
    "174"
   ],
   "kind": "Alarm",
   "name": "ZONE (ROOM) BYPASS DAMPER CONFIGURATION ERROR",
   "meaning": "Room bypass damper operation is only compatible with cab blowers. Prodigy will only allow zone bypass unit operation if configuration ID1 is set to installed for units with B or T type blowers. Alarm will automatically clear when configuration conflict is corrected.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "175",
   "codes": [
    "175"
   ],
   "kind": "Alarm",
   "name": "INVALID LOAD SHEDDING INPUT CONFIGURATION",
   "meaning": "Alarm will occur if load shedding input is shared with other optional devices or inputs, for example - global, blower overload, drain pan overflow, etc.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "176",
   "codes": [
    "176"
   ],
   "kind": "Alarm",
   "name": "SBUS RECEIVED AN OBSOLETE M3 COMMAND",
   "meaning": "This alarm occurs when a SBUS main device sends a M2 style command to the M3 unit controller. The alarm is immediately cleared and a history of the event is stored.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "177",
   "codes": [
    "177"
   ],
   "kind": "Alarm",
   "name": "MODEL NUMBER NOT DEFINED",
   "meaning": "Missing model configuration data. Run setup > install and complete model number information.",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "182",
   "codes": [
    "182"
   ],
   "kind": "Alarm",
   "name": "ULTRA: SUCTION PRESSURE SENSOR ERROR",
   "meaning": "• Prodigy provides 0-5VDC analog input for the suction pressure sensor. Sensor output is connected to P333, pin 1. Valid suction pressure range is 0 to 300 psig. • If Suction Pressure Sensor is detected on Energence Ultra-high efficiency unit falls below the 30 psig then Prodigy will assume that the Pressure Sensor sensor is faulty and ignore Pressure Sensor readings. Alarm will automatically clear once input is within normal operating range. • The alarming value indicates which suction pressure sensor failed. 0 - Tandem 1 Suction Pressure Sensor Failure 1 - Tandem 2 Suction Pressure Sensor Failure",
   "checks": [],
   "page": 45,
   "pageLabel": "page 45",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "183",
   "codes": [
    "183"
   ],
   "kind": "Alarm",
   "name": "ULTRA: COMPRESSOR 1 SUMP TEMPERATURE SENSOR ERROR",
   "meaning": "• Alarm will occur when an open or short condition is detected. Alarm will also occur when unit controller via the temperature sensor detects an out of range. Valid range is 30°F to 150°F. Possible causes are faulty temperature sensor / circuit or improper installation. • The alarming value indicates which Compressor Sump Temp sensor failed. 0 - Tandem 1 Compressor 2 Sump Temp Sensor Failure 1 - Tandem 2 Compressor 2 Sump Temp Sensor Failure",
   "checks": [],
   "page": 46,
   "pageLabel": "page 46",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "184",
   "codes": [
    "184"
   ],
   "kind": "Alarm",
   "name": "ULTRA: COMPRESSOR 2 SUMP TEMPERATURE SENSOR ERROR",
   "meaning": "",
   "checks": [],
   "page": 46,
   "pageLabel": "page 46",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "186",
   "codes": [
    "186"
   ],
   "kind": "Alarm",
   "name": "BLOWER MOTOR FAULT",
   "meaning": "In systems with EBM blower, prodigy shall start monitoring the motor alarm output (normally closed relay contact) ten seconds after blower command is sent. The M3 unit controller will stop unit operation if fault conditions (relay contact open logic input high) are detected. NOTE: Motor alarm is wired to P259 7; shared with VFD alarm and ECM blower rpm inputs. Alarm will clear when in range temperature is detected.",
   "checks": [],
   "page": 46,
   "pageLabel": "page 46",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes",
   "note": "Marked * in the manual: this alarm closes the service relay contacts (DO1)."
  },
  {
   "code": "187",
   "codes": [
    "187"
   ],
   "kind": "Alarm",
   "name": "INVERTER LOW LEVEL ALARM NOTE: The inverter will automatically slow the compressor speed due to any of the above conditions and the condition drops below the time-based dependence of the system’s output on present and past inputs.",
   "meaning": "• Alarming Value = Inverter error code • Possible alarming values for Prodigy Alarm 187 are: > 12 - High Comp Current > 13 - High Heat sink temperature > 14 - High PFC input current • If the alarm continues after outdoor conditions have moderated, check the fan, charge and coil. Alarm 187 will automatically clear when minimum off time expires. • Refer to trouble shooting guide in service manual for more information. ",
   "checks": [
    "Refer to trouble shooting guide in service manual for more information."
   ],
   "page": 46,
   "pageLabel": "page 46",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "188",
   "codes": [
    "188"
   ],
   "kind": "Alarm",
   "name": "INVERTER HIGH LEVEL ALARM",
   "meaning": "• Alarming Value = Inverter error code • Possible alarming values for Prodigy Alarm 188 are: > 21 - Peak DC current > 22 - Maximum current reached lockout > 23 - DC Link low voltage > 26 - Locked Rotor > 28 - DC Link high voltage > 29 - Compressor over current > 61 - Low outdoor ambient inverter lockout > 62 - High Heat Sink Temperature lockout > 75 - Low Input Voltage • No action required. Compressor stops for the duration of the minimum run time. Unit shuts down after ten occurrences in one hour and Alarm 189 is initiated. Alarm 188 will automatically clear when inverter error clears. • Refer to trouble shooting guide in service manual for more information.",
   "checks": [
    "Refer to trouble shooting guide in service manual for more information."
   ],
   "page": 46,
   "pageLabel": "page 46",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "189",
   "codes": [
    "189"
   ],
   "kind": "Alarm",
   "name": "INVERTER FATAL ALARM",
   "meaning": "• Alarming Value = Inverter error code • Possible alarming values for Prodigy Alarm 189 are 21, 22, 23, 26, 28, 29, 61, 62 and 75. • Alarm 189 will clear upon manual reset. • Refer to trouble shooting guide in service manual for more information.",
   "checks": [
    "Refer to trouble shooting guide in service manual for more information."
   ],
   "page": 46,
   "pageLabel": "page 46",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "190",
   "codes": [
    "190"
   ],
   "kind": "Alarm",
   "name": "INVERTER COMMUNICATION ERROR",
   "meaning": "Unable to communicate with inverter. Prodigy will disable compressor operation. Replace communication cable between inverter and M3 unit controller. If alarm continues, replace M3 unit controller or inverter.",
   "checks": [
    "Replace communication cable between inverter and M3 unit controller."
   ],
   "page": 47,
   "pageLabel": "page 47",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "191",
   "codes": [
    "191"
   ],
   "kind": "Alarm",
   "name": "INVERTER VOLTAGE MISMATCH",
   "meaning": "Prodigy will disable compressor operation. Replace with correct inverter part.",
   "checks": [
    "Replace with correct inverter part."
   ],
   "page": 47,
   "pageLabel": "page 47",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "192",
   "codes": [
    "192"
   ],
   "kind": "Alarm",
   "name": "TEMP SWITCH TRIP",
   "meaning": "Check temperature trip switch. Compressor is off. Also check charge, fans and coil. The unit controller will clear the temperature trip alarm when corresponding compressor top cap temperature trip switch is detected as closed. Compressor will not restart until the corresponding temperature trip switch is closed and the minimum off delay has expired.",
   "checks": [
    "Check temperature trip switch."
   ],
   "page": 47,
   "pageLabel": "page 47",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  },
  {
   "code": "193",
   "codes": [
    "193"
   ],
   "kind": "Alarm",
   "name": "STRIKE 3 TEMP TRIP",
   "meaning": "Prodigy will disable compressor operation (lockout). Check switch, charge, fans and coil. Default is three occurrences. Alarm will be automatically cleared after removal of cooling demand.",
   "checks": [
    "Check switch, charge, fans and coil."
   ],
   "page": 47,
   "pageLabel": "page 47",
   "section": "Table 15, Prodigy 2.0 Alarm and Event Codes"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
