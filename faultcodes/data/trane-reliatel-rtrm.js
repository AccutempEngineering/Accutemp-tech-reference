/* Trane ReliaTel (RTRM) LED diagnostics. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "trane-reliatel-rtrm",
 "startupList": "trane-reliatel-precedent",
 "brand": "Trane",
 "family": "ReliaTel controls (RTRM), Precedent rooftop, zone sensor and ignition module LEDs",
 "label": "Trane ReliaTel (RTRM)",
 "modelPrefixes": [],
 "modelPatterns": [
  "^[TYWD][SH]C\\d{3}[A-Z]\\d[A-Z]?R"
 ],
 "modelNote": "ReliaTel microprocessor controls on Precedent 3 to 10 ton rooftops. Matched when digit 9 of the model number is R (ReliaTel), for models starting YSC, YHC, TSC, THC, WSC, WHC or DHC, for example YSC036E3RB. Digit 9 E is electromechanical control and is not matched. Voyager ReliaTel units and other ReliaTel model lines are not matched by model number; pick this list from the Product menu if the unit has a ReliaTel (RTRM) board. ReliaTel has no numbered fault codes: it reports through the zone sensor LEDs, the ignition module LED and the economizer actuator LED. Type the LED and what it is doing, like Heat LED Flashing, IGN 3 Flashes or ECA 2 Flashes.",
 "source": {
  "name": "Trane Packaged Rooftop Air Conditioner Precedent Gas/Electric 3 to 10 Tons, Installation, Operation, and Maintenance, RT-SVX21AD-EN, June 2022, Troubleshooting (ReliaTel Control)",
  "url": "https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Installation%20Operation%20and%20Maintenance/RT-SVX21AD-EN_06172022.pdf",
  "note": "Official Trane eLibrary PDF. Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "codeNote": "All diagnostics and system status information stored in the RTRM will be lost when the main power is turned Off. Check the LEDs before turning the main power disconnect switch Off.",
 "entries": [
  {
   "code": "System LED On",
   "codes": [
    "System LED On",
    "LED 1 On",
    "System On"
   ],
   "kind": "Zone sensor LED 1 (System)",
   "name": "On",
   "meaning": "\"On\" during normal operation.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "System LED Off",
   "codes": [
    "System LED Off",
    "LED 1 Off",
    "System Off"
   ],
   "kind": "Zone sensor LED 1 (System)",
   "name": "Off",
   "meaning": "\"Off\" if a system failure occurs or the LED fails.",
   "causes": [],
   "checks": [
    "System failure: check the voltage between terminals 6 and 9 on J6, it should read approximately 32 Vdc. If no voltage is present, a system failure has occurred. Refer to Step 4 in the previous section for the recommended troubleshooting procedure."
   ],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "System LED Flashing",
   "codes": [
    "System LED Flashing",
    "LED 1 Flashing",
    "System Flashing"
   ],
   "kind": "Zone sensor LED 1 (System)",
   "name": "Flashing",
   "meaning": "\"Flashing\" indicates test mode.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Heat LED On",
   "codes": [
    "Heat LED On",
    "LED 2 On",
    "Heat On"
   ],
   "kind": "Zone sensor LED 2 (Heat)",
   "name": "On",
   "meaning": "\"On\" when the heat cycle is operating.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Heat LED Off",
   "codes": [
    "Heat LED Off",
    "LED 2 Off",
    "Heat Off"
   ],
   "kind": "Zone sensor LED 2 (Heat)",
   "name": "Off",
   "meaning": "\"Off\" when the heat cycle terminates or the LED fails.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Heat LED Flashing",
   "codes": [
    "Heat LED Flashing",
    "LED 2 Flashing",
    "Heat Flashing",
    "Heating Failure"
   ],
   "kind": "Zone sensor LED 2 (Heat)",
   "name": "Flashing",
   "meaning": "\"Flashing\" indicates a heating failure.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Cool LED On",
   "codes": [
    "Cool LED On",
    "LED 3 On",
    "Cool On"
   ],
   "kind": "Zone sensor LED 3 (Cool)",
   "name": "On",
   "meaning": "\"On\" when the cooling cycle is operating.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Cool LED Off",
   "codes": [
    "Cool LED Off",
    "LED 3 Off",
    "Cool Off"
   ],
   "kind": "Zone sensor LED 3 (Cool)",
   "name": "Off",
   "meaning": "\"Off\" when the cooling cycle terminates or the LED fails.",
   "causes": [],
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Cool LED Flashing",
   "codes": [
    "Cool LED Flashing",
    "LED 3 Flashing",
    "Cool Flashing",
    "Cooling Failure"
   ],
   "kind": "Zone sensor LED 3 (Cool)",
   "name": "Flashing",
   "meaning": "\"Flashing\" indicates a cooling failure.",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Service LED On",
   "codes": [
    "Service LED On",
    "LED 4 On",
    "Service On"
   ],
   "kind": "Zone sensor LED 4 (Service)",
   "name": "On",
   "meaning": "\"On\" indicates a clogged filter.",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Service LED Off",
   "codes": [
    "Service LED Off",
    "LED 4 Off",
    "Service Off"
   ],
   "kind": "Zone sensor LED 4 (Service)",
   "name": "Off",
   "meaning": "\"Off\" during normal operation.",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Service LED Flashing",
   "codes": [
    "Service LED Flashing",
    "LED 4 Flashing",
    "Service Flashing",
    "Service Failure"
   ],
   "kind": "Zone sensor LED 4 (Service)",
   "name": "Flashing",
   "meaning": "\"Flashing\" indicates an evaporator fan or condensate overflow switch failure.",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "System Status Checkout Procedure, Method 1, zone sensor LEDs"
  },
  {
   "code": "Heating Failure",
   "codes": [
    "Heating Failure",
    "Heat Failure"
   ],
   "kind": "Failure indication",
   "name": "Heating Failure",
   "meaning": "Verify Heat Failure by Ignition Module (IGN) LED indicator. The IGN LED states are listed as the Ignition module LED entries.",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Failure indication causes"
  },
  {
   "code": "IGN LED Off",
   "codes": [
    "IGN LED Off",
    "IGN Off",
    "Ignition LED Off"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "OFF: No Power or Failure",
   "meaning": "OFF: No Power or Failure",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN LED On",
   "codes": [
    "IGN LED On",
    "IGN On",
    "Ignition LED On"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "ON: Normal",
   "meaning": "ON: Normal",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN LED Slow Flash",
   "codes": [
    "IGN LED Slow Flash",
    "IGN Slow Flash",
    "Ignition LED Slow Flash"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "Slow Flash: Normal, Heat Call",
   "meaning": "Slow Flash: Normal, Heat Call",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN 1 Flash",
   "codes": [
    "IGN 1 Flash",
    "IGN 1",
    "Ignition 1 Flash"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "1 Flash: Communication Failure",
   "meaning": "Fast Flash: Error Code: 1 Flash: Communication Failure",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN 2 Flashes",
   "codes": [
    "IGN 2 Flashes",
    "IGN 2",
    "Ignition 2 Flashes"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "2 Flashes: System Lockout",
   "meaning": "Fast Flash: Error Code: 2 Flashes: System Lockout",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN 3 Flashes",
   "codes": [
    "IGN 3 Flashes",
    "IGN 3",
    "Ignition 3 Flashes"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "3 Flashes: Pressure Switch Fail",
   "meaning": "Fast Flash: Error Code: 3 Flashes: Pressure Switch Fail",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN 4 Flashes",
   "codes": [
    "IGN 4 Flashes",
    "IGN 4",
    "Ignition 4 Flashes"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "4 Flashes: TC01 or TC02 Open",
   "meaning": "Fast Flash: Error Code: 4 Flashes: TC01 or TC02 Open",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN 5 Flashes",
   "codes": [
    "IGN 5 Flashes",
    "IGN 5",
    "Ignition 5 Flashes"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "5 Flashes: Flame w/o Gas Valve",
   "meaning": "Fast Flash: Error Code: 5 Flashes: Flame w/o Gas Valve",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "IGN 6 Flashes",
   "codes": [
    "IGN 6 Flashes",
    "IGN 6",
    "Ignition 6 Flashes"
   ],
   "kind": "Ignition module (IGN) LED",
   "name": "6 Flashes: Flame Rollout Open",
   "meaning": "Fast Flash: Error Code: 6 Flashes: Flame Rollout Open",
   "causes": [],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Heating Failure, Ignition Module (IGN) LED indicator"
  },
  {
   "code": "Cooling Failure",
   "codes": [
    "Cooling Failure",
    "Cool Failure"
   ],
   "kind": "Failure indication",
   "name": "Cooling Failure",
   "meaning": "Cooling Failure. Possible causes listed by the manual:",
   "causes": [
    "Cooling and heating set point (slide pot) on the zone sensor has failed. Refer to the \"Zone Sensor Test Procedure\" section.",
    "Zone temperature thermistor ZTEMP on ZTS failed. Refer to the \"Zone Sensor Test Procedure\" section.",
    "CC1 or CC2 24 Vac control circuit has opened, check CC1 and CC2 coils, and any of the controls below that apply to the unit (HPC1, HPC2).",
    "LPC1 has opened during the 3 minute minimum \"on time\" during 4 consecutive compressor starts, check LPC1 or LPC2 by testing voltage between the J1-1 and J3-2 terminals on the RTRM and ground. If 24 Vac is present, the LPC's has not tripped. If no voltage is present, LPC's has tripped."
   ],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Failure indication causes"
  },
  {
   "code": "Service Failure",
   "codes": [
    "Service Failure"
   ],
   "kind": "Failure indication",
   "name": "Service Failure",
   "meaning": "Service Failure. Possible causes listed by the manual:",
   "causes": [
    "If the supply fan proving switch has closed, the unit will not operate (when connected to RTOM), check the fan motor, belts, and proving switch.",
    "Clogged filter switch has closed, check the filters.",
    "If the condensate overflow switch is closed, the unit will not operate. Make sure the float switch is not in a tripped condition, and check for an \"open\" between wires connecting to RTOM J6-1, J6-2 (ReliaTel controls)."
   ],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Failure indication causes"
  },
  {
   "code": "Simultaneous Heat and Cool Failure",
   "codes": [
    "Simultaneous Heat and Cool Failure",
    "Simultaneous Heat and Cool"
   ],
   "kind": "Failure indication",
   "name": "Simultaneous Heat and Cool Failure",
   "meaning": "Simultaneous Heat and Cool Failure: Emergency Stop is activated.",
   "causes": [
    "Emergency Stop is activated."
   ],
   "checks": [],
   "page": 71,
   "pageLabel": "71",
   "section": "Failure indication causes"
  },
  {
   "code": "Clogged Filter Switch",
   "codes": [
    "Clogged Filter Switch",
    "Clogged Filter"
   ],
   "kind": "Service indicator",
   "name": "Clogged Filter Switch",
   "meaning": "This LED will remain lit the entire time that the Normally Open switch is closed. The LED will be turned off immediately after resetting the switch (to the Normally Open position), or any time that the IDM is turned \"Off\". If the switch remains closed, and the IDM is turned \"On\", the SERVICE LED will be turned \"On\" again after the 2 (±1) minute ignore delay. This LED being turned \"On\", will have no other affect on unit operation. It is an indicator only.",
   "causes": [],
   "checks": [],
   "page": 72,
   "pageLabel": "72",
   "section": "Zone Temperature Sensor (ZTS) Service Indicator"
  },
  {
   "code": "Fan Failure Switch",
   "codes": [
    "Fan Failure Switch",
    "Fan Failure"
   ],
   "kind": "Service indicator",
   "name": "Fan Failure Switch",
   "meaning": "When the \"Fan Failure\" switch is wired to the RTOM, the LED will remain flashing the entire time the fan proving switch is closed, indicating a fan failure, and it will shut the unit operations down.",
   "causes": [],
   "checks": [],
   "page": 72,
   "pageLabel": "72",
   "section": "Zone Temperature Sensor (ZTS) Service Indicator"
  },
  {
   "code": "Condensate Overflow Switch",
   "codes": [
    "Condensate Overflow Switch",
    "Condensate Overflow"
   ],
   "kind": "Service indicator",
   "name": "Condensate Overflow Switch",
   "meaning": "When the \"Condensate Overflow Switch\" is closed, a drain pan overflow condition is indicated and it will shut unit operations down.",
   "causes": [],
   "checks": [],
   "page": 72,
   "pageLabel": "72",
   "section": "Zone Temperature Sensor (ZTS) Service Indicator"
  },
  {
   "code": "ECA LED Off",
   "codes": [
    "ECA LED Off",
    "ECA Off",
    "Economizer LED Off"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "OFF: No power or failure",
   "meaning": "OFF: No power or failure",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA LED On",
   "codes": [
    "ECA LED On",
    "ECA On",
    "Economizer LED On"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "ON: Normal, OK to economize",
   "meaning": "ON: Normal, OK to economize",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA LED Slow Flash",
   "codes": [
    "ECA LED Slow Flash",
    "ECA Slow Flash",
    "Economizer LED Slow Flash"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "Slow Flash: Normal, not OK to economize",
   "meaning": "Slow Flash: Normal, not OK to economize",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA LED Fast Flash",
   "codes": [
    "ECA LED Fast Flash",
    "ECA Fast Flash",
    "Economizer LED Fast Flash",
    "ECA Communications failure"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "Fast Flash: Error Code: Communications failure",
   "meaning": "Fast Flash - 1/2 second on / 2 seconds off: Error Code: Communications failure",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 1 Flash",
   "codes": [
    "ECA 1 Flash",
    "ECA 1",
    "Economizer 1 Flash"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "1 Flash: Actuator Fault",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 1 Flash: Actuator Fault",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 2 Flashes",
   "codes": [
    "ECA 2 Flashes",
    "ECA 2",
    "Economizer 2 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "2 Flashes: CO2 Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 2 Flashes: CO2 Sensor",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 3 Flashes",
   "codes": [
    "ECA 3 Flashes",
    "ECA 3",
    "Economizer 3 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "3 Flashes: RA Humidity Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 3 Flashes: RA Humidity Sensor",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 4 Flashes",
   "codes": [
    "ECA 4 Flashes",
    "ECA 4",
    "Economizer 4 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "4 Flashes: RA Temp Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 4 Flashes: RA Temp Sensor",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 5 Flashes",
   "codes": [
    "ECA 5 Flashes",
    "ECA 5",
    "Economizer 5 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "5 Flashes: OA Quality Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 5 Flashes: OA Quality Sensor",
   "causes": [],
   "checks": [],
   "page": 73,
   "pageLabel": "73",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 6 Flashes",
   "codes": [
    "ECA 6 Flashes",
    "ECA 6",
    "Economizer 6 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "6 Flashes: OA Humidity Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 6 Flashes: OA Humidity Sensor",
   "causes": [],
   "checks": [],
   "page": 74,
   "pageLabel": "74",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 7 Flashes",
   "codes": [
    "ECA 7 Flashes",
    "ECA 7",
    "Economizer 7 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "7 Flashes: OA Temp Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 7 Flashes: OA Temp Sensor",
   "causes": [],
   "checks": [],
   "page": 74,
   "pageLabel": "74",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 8 Flashes",
   "codes": [
    "ECA 8 Flashes",
    "ECA 8",
    "Economizer 8 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "8 Flashes: MA Temp Sensor",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 8 Flashes: MA Temp Sensor",
   "causes": [],
   "checks": [],
   "page": 74,
   "pageLabel": "74",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 9 Flashes",
   "codes": [
    "ECA 9 Flashes",
    "ECA 9",
    "Economizer 9 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "9 Flashes: RAM Fault",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 9 Flashes: RAM Fault",
   "causes": [],
   "checks": [],
   "page": 74,
   "pageLabel": "74",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 10 Flashes",
   "codes": [
    "ECA 10 Flashes",
    "ECA 10",
    "Economizer 10 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "10 Flashes: ROM Fault",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 10 Flashes: ROM Fault",
   "causes": [],
   "checks": [],
   "page": 74,
   "pageLabel": "74",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  },
  {
   "code": "ECA 11 Flashes",
   "codes": [
    "ECA 11 Flashes",
    "ECA 11",
    "Economizer 11 Flashes"
   ],
   "kind": "Economizer actuator (ECA) LED",
   "name": "11 Flashes: EEPROM Fault",
   "meaning": "Pulse Flash: 2 seconds on / 1/2 second off: Error Code: 11 Flashes: EEPROM Fault",
   "causes": [],
   "checks": [],
   "page": 74,
   "pageLabel": "74",
   "section": "Unit Economizer Control (ECA) Troubleshooting, ReliaTel Control, Economizer Actuator (ECA) LED indicator"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
