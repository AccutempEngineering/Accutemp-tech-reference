/* CaptiveAire Paragon HVAC Series HMI fault codes, VFD fault list and condensing fan blink codes. Transcribed from the manual named in source. */
(function (root) {
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push({
 "id": "captiveaire-paragon",
 "brand": "CaptiveAire",
 "family": "Paragon HVAC series heating, ventilation and cooling unit, MUA Controls, HMI fault codes, VFD fault list and condensing fan blink codes",
 "label": "CaptiveAire Paragon (Indirect Fired)",
 "modelPrefixes": [],
 "modelNote": "CaptiveAire Heating Ventilation and Cooling Unit, Paragon HVAC Series, with MUA Controls. The heating option can be indirect fired gas. Pick this list from the Product menu. Type the fault shown on the HMI, like Flame Lockout or Freezestat. VFD fault numbers are listed as VFD 1, VFD 2 and so on. Condensing fan LED blink codes are listed as Cond Fan 3 x and so on.",
 "source": {
  "name": "CaptiveAire Heating Ventilation and Cooling Unit - Paragon HVAC Series, Installation, Operation, and Maintenance Manual, A0033507, September 2026 Rev 39",
  "url": "https://www.captiveaire.com/Manuals/MakeUpAir/paragon-oim.pdf",
  "note": "Official CaptiveAire manuals page PDF (listed as Paragon - MUA Controls (Current)). Page numbers are PDF pages; the printed page number is the same. HMI Fault Codes pages 136-143, VFD Fault List page 144, Condensing Fan Blink Codes pages 145-147."
 },
 "startupList": "captiveaire-paragon",
 "refrigerant": true,
 "entries": [
  {
   "code": "Fire",
   "codes": [
    "Fire"
   ],
   "kind": "HMI fault",
   "name": "Fire",
   "meaning": "Potential cause: A 120V AC signal was detected on the Fire input (terminal F).",
   "causes": [
    "A 120V AC signal was detected on the Fire input (terminal F)."
   ],
   "checks": [
    "Possible fire present.",
    "Check for voltage on terminal F. There should be no voltage.",
    "Verify connector J9 is secure. Pin 3 and 8 must be fully inserted.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Replace fire detector if not operational."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Fire/Smoke",
   "codes": [
    "Fire/Smoke",
    "Fire/Smoke (optional)"
   ],
   "kind": "HMI fault",
   "name": "Fire/Smoke",
   "meaning": "Potential cause: A signal was detected on the Smoke Detector input.",
   "causes": [
    "A signal was detected on the Smoke Detector input."
   ],
   "checks": [
    "Check for voltage on terminal SD3.",
    "Verify the smoke detector is set up properly. Reset if required.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Replace smoke detector if not operational."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Supply Ovld",
   "codes": [
    "Supply Ovld",
    "Supply Ovld (optional)"
   ],
   "kind": "HMI fault",
   "name": "Supply Ovld",
   "meaning": "Potential cause: The motor overload has tripped.",
   "causes": [
    "The motor overload has tripped."
   ],
   "checks": [
    "Check motor for debris.",
    "Check contactor/motor wiring connections.",
    "Verify motor rotation is correct."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Supply Ovld and Exhaust Ovld share the Potential Cause and the first three corrective actions in the manual."
  },
  {
   "code": "Exhaust Ovld",
   "codes": [
    "Exhaust Ovld",
    "Exhaust Ovld (optional)"
   ],
   "kind": "HMI fault",
   "name": "Exhaust Ovld",
   "meaning": "Potential cause: The motor overload has tripped.",
   "causes": [
    "The motor overload has tripped."
   ],
   "checks": [
    "Check motor for debris.",
    "Check contactor/motor wiring connections.",
    "Verify motor rotation is correct.",
    "Verify P108 is set properly. Check schematics for correct settings."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Supply Ovld and Exhaust Ovld share the Potential Cause and the first three corrective actions in the manual."
  },
  {
   "code": "Master ROM CRC",
   "codes": [
    "Master ROM CRC"
   ],
   "kind": "HMI fault",
   "name": "Master ROM CRC",
   "meaning": "Potential cause: CRC detected corruption of the unit's software.",
   "causes": [
    "CRC detected corruption of the unit's software."
   ],
   "checks": [
    "Contact technical support."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Master ROM CRC and Aux ROM CRC share one Potential Cause and Corrective Action cell in the manual."
  },
  {
   "code": "Aux ROM CRC",
   "codes": [
    "Aux ROM CRC"
   ],
   "kind": "HMI fault",
   "name": "Aux ROM CRC",
   "meaning": "Potential cause: CRC detected corruption of the unit's software.",
   "causes": [
    "CRC detected corruption of the unit's software."
   ],
   "checks": [
    "Contact technical support."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Master ROM CRC and Aux ROM CRC share one Potential Cause and Corrective Action cell in the manual."
  },
  {
   "code": "Flame Lockout",
   "codes": [
    "Flame Lockout"
   ],
   "kind": "HMI fault",
   "name": "Flame Lockout",
   "meaning": "Potential cause: The Flame Safety Control (FSC) verifies that airflow is sensed by the airflow sensor",
   "causes": [
    "The Flame Safety Control (FSC) verifies that airflow is sensed by the airflow sensor"
   ],
   "checks": [
    "Faulty flame rod.",
    "Use the HMI to reset.",
    "Faulty FSC. Verify FSC operation."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Intake Firestat",
   "codes": [
    "Intake Firestat",
    "Intake Firestat (optional)"
   ],
   "kind": "HMI fault",
   "name": "Intake Firestat",
   "meaning": "Potential cause: The intake firestat temperature has exceeded its set point.",
   "causes": [
    "The intake firestat temperature has exceeded its set point."
   ],
   "checks": [
    "Possible fire present.",
    "Check accuracy of sensor readings."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Discharge Firestat",
   "codes": [
    "Discharge Firestat",
    "Discharge Firestat (optional)"
   ],
   "kind": "HMI fault",
   "name": "Discharge Firestat",
   "meaning": "Potential cause: The discharge firestat temperature has exceeded its set point.",
   "causes": [
    "The discharge firestat temperature has exceeded its set point."
   ],
   "checks": [
    "Verify high/low fire setting, refer to page106.",
    "Use the HMI to reset."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Freezestat",
   "codes": [
    "Freezestat",
    "Freezestat (optional)"
   ],
   "kind": "HMI fault",
   "name": "Freezestat",
   "meaning": "Potential cause: The air-side discharge thermistor reported a value below the freezestat setpoint for the duration of the freezestat timer when in fan only or heat state.",
   "causes": [
    "The air-side discharge thermistor reported a value below the freezestat setpoint for the duration of the freezestat timer when in fan only or heat state."
   ],
   "checks": [
    "Check accuracy of intake/discharge temperature sensor readings.",
    "Verify operation of reversing valve and heat pump.",
    "Use the HMI to reset."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Overheat Stat",
   "codes": [
    "Overheat Stat",
    "Overheat Stat (optional)"
   ],
   "kind": "HMI fault",
   "name": "Overheat Stat",
   "meaning": "Potential cause: The air-side discharge thermistor reported a value above the overheat setpoint for the duration of the overheat timer.",
   "causes": [
    "The air-side discharge thermistor reported a value above the overheat setpoint for the duration of the overheat timer."
   ],
   "checks": [
    "Check accuracy of intake/discharge temperature sensor readings.",
    "Verify cooling performance and refrigerant charge.",
    "Use the HMI to reset."
   ],
   "page": 136,
   "pageLabel": "136",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "High Gas PS",
   "codes": [
    "High Gas PS",
    "High Gas PS (optional)"
   ],
   "kind": "HMI fault",
   "name": "High Gas PS",
   "meaning": "Potential cause: The normally closed switch is open. The 24V AC input signal is no longer present at connector J13-pin 11.",
   "causes": [
    "The normally closed switch is open. The 24V AC input signal is no longer present at connector J13-pin 11."
   ],
   "checks": [
    "If option is off, turn on in HMI.",
    "Verify incoming gas pressure.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Verify high/low fire setting, refer to page106.",
    "Refer to “High Gas Pressure Switch (PS-03)” on page159 on High Gas Pressure Switch."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Low Gas PS",
   "codes": [
    "Low Gas PS",
    "Low Gas PS (optional)"
   ],
   "kind": "HMI fault",
   "name": "Low Gas PS",
   "meaning": "Potential cause: The normally closed switch is open. The 24V AC input signal is no longer present at connector J13-pin 10.",
   "causes": [
    "The normally closed switch is open. The 24V AC input signal is no longer present at connector J13-pin 10."
   ],
   "checks": [
    "If option is off, turn on in HMI.",
    "Verify incoming gas pressure.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Verify high/low fire setting, refer to page106.",
    "Refer to “Low Gas Pressure Switch (PS-04)” on page159."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "CO Alarm",
   "codes": [
    "CO Alarm"
   ],
   "kind": "HMI fault",
   "name": "CO Alarm",
   "meaning": "Potential cause: The detected CO level is above the sensor limit.",
   "causes": [
    "The detected CO level is above the sensor limit."
   ],
   "checks": [
    "Check for proper exhaust ventilation.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty CO detector, replace CO detector."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "DX Float",
   "codes": [
    "DX Float"
   ],
   "kind": "HMI fault",
   "name": "DX Float",
   "meaning": "Potential cause: The control board is receiving a signal from the evap drain pan float switch; indicating that the switch tripped because the drain pan filled with water.",
   "causes": [
    "The control board is receiving a signal from the evap drain pan float switch; indicating that the switch tripped because the drain pan filled with water."
   ],
   "checks": [
    "Verify float switch is not stuck in tripped position.",
    "Make sure the pan drain is clear and water is draining.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Replace float switch if not operational."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Furnace Float",
   "codes": [
    "Furnace Float"
   ],
   "kind": "HMI fault",
   "name": "Furnace Float",
   "meaning": "Potential cause: The control board is receiving a signal from the furnace condensation float switch; indicating that the high efficiency furnace was not draining.",
   "causes": [
    "The control board is receiving a signal from the furnace condensation float switch; indicating that the high efficiency furnace was not draining."
   ],
   "checks": [
    "Refer to “Furnace Condensation Drain” on page25 to check the float.",
    "Verify pipe connections are not clogged.",
    "Verify the pipes are draining.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Replace float switch if not operational."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Supply VFD Comm",
   "codes": [
    "Supply VFD Comm"
   ],
   "kind": "HMI fault",
   "name": "Supply VFD Comm",
   "meaning": "Potential cause: A communication error between the blower VFD and MUA board was detected.",
   "causes": [
    "A communication error between the blower VFD and MUA board was detected."
   ],
   "checks": [
    "Verify supply VFD settings; P102 (min freq), P103 (max freq) on supply VFD match min/max blower freq in factory settings.",
    "Verify P410 on supply VFD is set to 21.",
    "Check CAT5 with a tester."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Door Interlock",
   "codes": [
    "Door Interlock"
   ],
   "kind": "HMI fault",
   "name": "Door Interlock",
   "meaning": "Potential cause: No signal to control board from the door switch(es).",
   "causes": [
    "No signal to control board from the door switch(es)."
   ],
   "checks": [
    "Verify door switches are wired properly, if required."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Door Interlock and ERV Door Interlock share one Potential Cause cell in the manual."
  },
  {
   "code": "ERV Door Interlock",
   "codes": [
    "ERV Door Interlock"
   ],
   "kind": "HMI fault",
   "name": "ERV Door Interlock",
   "meaning": "Potential cause: No signal to control board from the door switch(es).",
   "causes": [
    "No signal to control board from the door switch(es)."
   ],
   "checks": [
    "Check door interlock settings in HMI.",
    "Check doors for obstructions/alignment issues.",
    "Check ERV door interlock settings. Go to Factory Settings > ERV Config > Monitoring Sensors > Door Interlock."
   ],
   "page": 137,
   "pageLabel": "137",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Door Interlock and ERV Door Interlock share one Potential Cause cell in the manual."
  },
  {
   "code": "DX VFD Comm",
   "codes": [
    "DX VFD Comm"
   ],
   "kind": "HMI fault",
   "name": "DX VFD Comm",
   "meaning": "Potential cause: A communication error between the compressor VFD and MUA board was detected.",
   "causes": [
    "A communication error between the compressor VFD and MUA board was detected."
   ],
   "checks": [
    "Check twisted shielded pair wiring.",
    "Verify compressor VFD parameters match schematics."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Aux Board MB Comm",
   "codes": [
    "Aux Board MB Comm"
   ],
   "kind": "HMI fault",
   "name": "Aux Board MB Comm",
   "meaning": "Potential cause: A communication error between an auxiliary Modbus device and the MUA board was detected.",
   "causes": [
    "A communication error between an auxiliary Modbus device and the MUA board was detected."
   ],
   "checks": [
    "Check CAT5 wiring between MUA board and auxiliary board.",
    "Verify DIP switches are in the correct position for all control boards."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Supply Air Low",
   "codes": [
    "Supply Air Low"
   ],
   "kind": "HMI fault",
   "name": "Supply Air Low",
   "meaning": "Potential cause: The onboard pressure reading was below the air proving setpoint; indicating low airflow.",
   "causes": [
    "The onboard pressure reading was below the air proving setpoint; indicating low airflow."
   ],
   "checks": [
    "Verify supply fan operation, refer to “Start-Up Procedure” on page104.",
    "Check damper operation.",
    "Check airflow switch and tubing at the MUA board."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Clgd Fltr Mtnce",
   "codes": [
    "Clgd Fltr Mtnce",
    "Clgd Fltr Mtnce (optional)"
   ],
   "kind": "HMI fault",
   "name": "Clgd Fltr Mtnce",
   "meaning": "Potential cause: The clogged filter input is active, indicating the pressure differential across the air filters was above the switch's field-adjustable setpoint.",
   "causes": [
    "The clogged filter input is active, indicating the pressure differential across the air filters was above the switch's field-adjustable setpoint."
   ],
   "checks": [
    "Clean or replace filters.",
    "Refer to “Clogged Filter Switch (PS-10)” on page154."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Intake Stat Missing / Dschrg Stat Missing / Space Stat Missing / OA Stat Missing / Return Stat Missing / Suction Line Missing / Indoor Coil Missing / 2nd Dschrg Stat Missing / DX Dschrg Missing",
   "codes": [
    "Intake Stat Missing / Dschrg Stat Missing / Space Stat Missing / OA Stat Missing / Return Stat Missing / Suction Line Missing / Indoor Coil Missing / 2nd Dschrg Stat Missing / DX Dschrg Missing",
    "Intake Stat Missing",
    "Dschrg Stat Missing",
    "Space Stat Missing",
    "OA Stat Missing",
    "Return Stat Missing",
    "Suction Line Missing",
    "Indoor Coil Missing",
    "2nd Dschrg Stat Missing",
    "DX Dschrg Missing"
   ],
   "kind": "HMI fault",
   "name": "Intake Stat Missing / Dschrg Stat Missing / Space Stat Missing / OA Stat Missing / Return Stat Missing / Suction Line Missing / Indoor Coil Missing / 2nd Dschrg Stat Missing / DX Dschrg Missing",
   "meaning": "Potential cause: The thermistor input is reading an excessively low temperature (high resistance/open circuit).",
   "causes": [
    "The thermistor input is reading an excessively low temperature (high resistance/open circuit)."
   ],
   "checks": [
    "Check for faulty wiring, refer to “Temperature Sensor” on page157.",
    "Install and wire sensor."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Intake Stat Broken / Dschrg Stat Broken / Space Stat Broken / OA Stat Broken / Return Stat Broken / Suction Line Broken / Indoor Coil Broken / 2nd Dschrg Stat Broken / DX Dschrg Broken",
   "codes": [
    "Intake Stat Broken / Dschrg Stat Broken / Space Stat Broken / OA Stat Broken / Return Stat Broken / Suction Line Broken / Indoor Coil Broken / 2nd Dschrg Stat Broken / DX Dschrg Broken",
    "Intake Stat Broken",
    "Dschrg Stat Broken",
    "Space Stat Broken",
    "OA Stat Broken",
    "Return Stat Broken",
    "Suction Line Broken",
    "Indoor Coil Broken",
    "2nd Dschrg Stat Broken",
    "DX Dschrg Broken"
   ],
   "kind": "HMI fault",
   "name": "Intake Stat Broken / Dschrg Stat Broken / Space Stat Broken / OA Stat Broken / Return Stat Broken / Suction Line Broken / Indoor Coil Broken / 2nd Dschrg Stat Broken / DX Dschrg Broken",
   "meaning": "Potential cause: The thermistor input is reading an excessively high temperature (low resistance/short circuit).",
   "causes": [
    "The thermistor input is reading an excessively high temperature (low resistance/short circuit)."
   ],
   "checks": [
    "Check for faulty wiring, refer to “Temperature Sensor” on page157.",
    "Install and wire sensor."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Space HMI Missing",
   "codes": [
    "Space HMI Missing"
   ],
   "kind": "HMI fault",
   "name": "Space HMI Missing",
   "meaning": "Potential cause: One of the HMIs in the system is not connected properly, or one of the settings is not properly set.",
   "causes": [
    "One of the HMIs in the system is not connected properly, or one of the settings is not properly set."
   ],
   "checks": [
    "Verify that the “# of HMIs” is set correctly.",
    "Verify there is no damage to the HMI(s).",
    "Check for loose or damaged wiring to HMI(s).",
    "If space temperature is being utilized, make sure “HMI Averaging” is set to ‘On’ for all space HMIs."
   ],
   "page": 138,
   "pageLabel": "138",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "RTC Temp Invalid",
   "codes": [
    "RTC Temp Invalid"
   ],
   "kind": "HMI fault",
   "name": "RTC Temp Invalid",
   "meaning": "Potential cause: Real-Time Clock (RTC) temperature sensor located on MUA board.",
   "causes": [
    "Real-Time Clock (RTC) temperature sensor located on MUA board."
   ],
   "checks": [
    "Verify there is no damage to the MUA board or the wiring to the MUA board."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "RTC Temp Invalid and Aux RTC Temp Invalid share one Potential Cause cell in the manual."
  },
  {
   "code": "Aux RTC Temp Invalid",
   "codes": [
    "Aux RTC Temp Invalid"
   ],
   "kind": "HMI fault",
   "name": "Aux RTC Temp Invalid",
   "meaning": "Potential cause: Real-Time Clock (RTC) temperature sensor located on MUA board.",
   "causes": [
    "Real-Time Clock (RTC) temperature sensor located on MUA board."
   ],
   "checks": [
    "Contact technical support."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "RTC Temp Invalid and Aux RTC Temp Invalid share one Potential Cause cell in the manual."
  },
  {
   "code": "HMI 1 Temp Invalid / HMI 2 Temp Invalid / HMI 3 Temp Invalid / HMI 4 Temp Invalid / HMI 5 Temp Invalid",
   "codes": [
    "HMI 1 Temp Invalid / HMI 2 Temp Invalid / HMI 3 Temp Invalid / HMI 4 Temp Invalid / HMI 5 Temp Invalid",
    "HMI 1 Temp Invalid",
    "HMI 2 Temp Invalid",
    "HMI 3 Temp Invalid",
    "HMI 4 Temp Invalid",
    "HMI 5 Temp Invalid"
   ],
   "kind": "HMI fault",
   "name": "HMI 1 Temp Invalid / HMI 2 Temp Invalid / HMI 3 Temp Invalid / HMI 4 Temp Invalid / HMI 5 Temp Invalid",
   "meaning": "Potential cause: The unit HMI is unable to read temperature.",
   "causes": [
    "The unit HMI is unable to read temperature."
   ],
   "checks": [
    "Verify control board dip switches match schematics.",
    "Verify HMI CAT5 cable.",
    "Verify the amount of HMIs is properly set. Go to Factory Settings >Unit Options > Board Config > HMI Config > Number",
    "Verify Modbus Address for the HMI. Refer to page70."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Stat Pressure Low",
   "codes": [
    "Stat Pressure Low"
   ],
   "kind": "HMI fault",
   "name": "Stat Pressure Low",
   "meaning": "Potential cause: The space or duct pressure is below the limit configured in User Settings, which disables the unit.",
   "causes": [
    "The space or duct pressure is below the limit configured in User Settings, which disables the unit."
   ],
   "checks": [
    "Verify the space or duct pressure transducer wiring",
    "Verify the space or duct pressure reading to a manometer",
    "Verify the low pressure limit in User Settings."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Stat Pressure High",
   "codes": [
    "Stat Pressure High"
   ],
   "kind": "HMI fault",
   "name": "Stat Pressure High",
   "meaning": "Potential cause: The space or duct pressure is above the limit configured in User Settings, which disables the unit.",
   "causes": [
    "The space or duct pressure is above the limit configured in User Settings, which disables the unit."
   ],
   "checks": [
    "Verify the space or duct pressure transducer wiring",
    "Verify the space or duct pressure reading to a manometer",
    "Verify the low pressure limit in User Settings."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "FSC1 High Temp / FSC2 High Temp",
   "codes": [
    "FSC1 High Temp / FSC2 High Temp",
    "FSC1 High Temp",
    "FSC2 High Temp"
   ],
   "kind": "HMI fault",
   "name": "FSC1 High Temp / FSC2 High Temp",
   "meaning": "Potential cause: The high limit switch is tripped (open circuit).",
   "causes": [
    "The high limit switch is tripped (open circuit)."
   ],
   "checks": [
    "Verify max discharge set point.",
    "Verify airflow.",
    "Verify accuracy of discharge temperature senor.",
    "Verify furnace modulation. Refer to high/low fire settings, refer to page106."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "FSC1 Rollout / FSC2 Rollout",
   "codes": [
    "FSC1 Rollout / FSC2 Rollout",
    "FSC1 Rollout",
    "FSC2 Rollout"
   ],
   "kind": "HMI fault",
   "name": "FSC1 Rollout / FSC2 Rollout",
   "meaning": "Potential cause: One or more flame rollout switch is tripped (open circuit). Rollout switches require manual reset.",
   "causes": [
    "One or more flame rollout switch is tripped (open circuit). Rollout switches require manual reset."
   ],
   "checks": [
    "Check wiring to the switches.",
    "Verify furnace modulation. Refer to high/low fire settings, refer to page106.",
    "Check for a blocked tube, low airflow, or low gas pressure.",
    "Manually reset by pressing the small button on top of the switch."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "FSC1 Vent Proving / FSC2 Vent Proving",
   "codes": [
    "FSC1 Vent Proving / FSC2 Vent Proving",
    "FSC1 Vent Proving",
    "FSC2 Vent Proving"
   ],
   "kind": "HMI fault",
   "name": "FSC1 Vent Proving / FSC2 Vent Proving",
   "meaning": "Potential cause: The vent proving switch is not proving airflow (open circuit).",
   "causes": [
    "The vent proving switch is not proving airflow (open circuit)."
   ],
   "checks": [
    "Inspect vent tubing. Check for damage or obstructions.",
    "Check bleed hole in proving switch.",
    "Check inducer motor wiring.",
    "Verify the inducer starts. Go to Service > Test Menu > Test Heating.",
    "Verify there is at least 0.35\" of pressure measured from the tube to atmosphere when the inducer is running",
    "Refer to “Vent Proving Switch (PS-01)” on page160."
   ],
   "page": 139,
   "pageLabel": "139",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Low Refridge PS (Circuit 1/2/3)",
   "codes": [
    "Low Refridge PS (Circuit 1/2/3)",
    "Low Refridge PS",
    "Low Refridge PS (Circuit 1)",
    "Low Refridge PS (Circuit 2)",
    "Low Refridge PS (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "Low Refridge PS (Circuit 1/2/3)",
   "meaning": "Potential cause: The low pressure (suction pressure) switch tripped. Suction pressure dropped below 25psi. The switch auto resets when pressure rises above 39psi. Fault must be reset using reset lockouts after the switch is reset.",
   "causes": [
    "The low pressure (suction pressure) switch tripped. Suction pressure dropped below 25psi. The switch auto resets when pressure rises above 39psi. Fault must be reset using reset lockouts after the switch is reset."
   ],
   "checks": [
    "Check low pressure switch wiring.",
    "Verify coils are not restricting airflow.",
    "Verify air filters are not restricting airflow.",
    "Verify supply airflow.",
    "Review cooling and dehumidification setpoints. Verify they are not causing the coil to freeze.",
    "Perform cooling test and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 140,
   "pageLabel": "140",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "High Refridge PS (Circuit 1/2/3)",
   "codes": [
    "High Refridge PS (Circuit 1/2/3)",
    "High Refridge PS",
    "High Refridge PS (Circuit 1)",
    "High Refridge PS (Circuit 2)",
    "High Refridge PS (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "High Refridge PS (Circuit 1/2/3)",
   "meaning": "Potential cause: The high pressure (discharge pressure) switch tripped, above 610psi. The switch requires manual reset when pressure drops below 480 PSI. Fault must be reset using reset lockouts after switch resets.",
   "causes": [
    "The high pressure (discharge pressure) switch tripped, above 610psi. The switch requires manual reset when pressure drops below 480 PSI. Fault must be reset using reset lockouts after switch resets."
   ],
   "checks": [
    "Check high pressure switch wiring.",
    "Verify coils are not restricting airflow.",
    "Perform condenser fan test to make sure all fans are operational and modulate.",
    "Perform cooling test and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 140,
   "pageLabel": "140",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Refrdg Dschrg Temp (Circuit 1/2/3) - Heat Pump Only",
   "codes": [
    "Refrdg Dschrg Temp (Circuit 1/2/3) - Heat Pump Only",
    "Refrdg Dschrg Temp - Heat Pump Only",
    "Refrdg Dschrg Temp (Circuit 1) - Heat Pump Only",
    "Refrdg Dschrg Temp (Circuit 2) - Heat Pump Only",
    "Refrdg Dschrg Temp (Circuit 3) - Heat Pump Only"
   ],
   "kind": "HMI fault",
   "name": "Refrdg Dschrg Temp (Circuit 1/2/3) - Heat Pump Only",
   "meaning": "Potential cause: The refrigerant discharge line temperature switch has detected high temperature (heat pump sensor only).",
   "causes": [
    "The refrigerant discharge line temperature switch has detected high temperature (heat pump sensor only)."
   ],
   "checks": [
    "Verify refrigerant high pressure switch operation. Reset if the switch is tripped.",
    "Verify coils are not restricting airflow.",
    "Verify air filters are not restricting airflow.",
    "Perform condenser fan test to make sure all fans are operational and modulate.",
    "Perform cooling test and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 140,
   "pageLabel": "140",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Oil Low (Circuit 1/2/3)",
   "codes": [
    "Oil Low (Circuit 1/2/3)",
    "Oil Low",
    "Oil Low (Circuit 1)",
    "Oil Low (Circuit 2)",
    "Oil Low (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "Oil Low (Circuit 1/2/3)",
   "meaning": "Potential cause: The Oil Level Sensor (OLS) reported no oil. For information on oil management, refer to “Compressor Information” on page131.",
   "causes": [
    "The Oil Level Sensor (OLS) reported no oil. For information on oil management, refer to “Compressor Information” on page131."
   ],
   "checks": [
    "Check OLS installation/wiring.",
    "Check OLS operation, refer to “Oil Level Sensor (Sen-x)” on page160.",
    "Perform cooling test and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126.",
    "For units equipped with an oil solenoid, check installation/wiring.",
    "Verify oil level at sight glass after compressor has run for 5 min and also after comp has been off for 5 min.",
    "Monitor OLS reading for extended period while comp is at max speed to confirm oil level.",
    "Use the HMI to reset."
   ],
   "page": 140,
   "pageLabel": "140",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Env Cond Temp High (Circuit 1/2/3) / Env Cond Temp Low (Circuit 1/2/3) / Env Evap Temp High (Circuit 1/2/3) / Env Evap Temp Low (Circuit 1/2/3)",
   "codes": [
    "Env Cond Temp High (Circuit 1/2/3) / Env Cond Temp Low (Circuit 1/2/3) / Env Evap Temp High (Circuit 1/2/3) / Env Evap Temp Low (Circuit 1/2/3)",
    "Env Cond Temp High (Circuit 1/2/3)",
    "Env Cond Temp Low (Circuit 1/2/3)",
    "Env Evap Temp High (Circuit 1/2/3)",
    "Env Evap Temp Low (Circuit 1/2/3)",
    "Env Cond Temp High",
    "Env Cond Temp High (Circuit 1)",
    "Env Cond Temp High (Circuit 2)",
    "Env Cond Temp High (Circuit 3)",
    "Env Cond Temp Low",
    "Env Cond Temp Low (Circuit 1)",
    "Env Cond Temp Low (Circuit 2)",
    "Env Cond Temp Low (Circuit 3)",
    "Env Evap Temp High",
    "Env Evap Temp High (Circuit 1)",
    "Env Evap Temp High (Circuit 2)",
    "Env Evap Temp High (Circuit 3)",
    "Env Evap Temp Low",
    "Env Evap Temp Low (Circuit 1)",
    "Env Evap Temp Low (Circuit 2)",
    "Env Evap Temp Low (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "Env Cond Temp High (Circuit 1/2/3) / Env Cond Temp Low (Circuit 1/2/3) / Env Evap Temp High (Circuit 1/2/3) / Env Evap Temp Low (Circuit 1/2/3)",
   "meaning": "Potential cause: The discharge line pressure sensor is reporting higher than expected discharge pressure for current operating conditions. The discharge line pressure sensor is reporting lower than expected discharge pressure for current operating conditions. The suction line pressure sensor is reporting higher than expected suction pressure for current operating conditions. The suction line pressure sensor is reporting lower than expected suction pressure for current operating conditions.",
   "causes": [
    "The discharge line pressure sensor is reporting higher than expected discharge pressure for current operating conditions. The discharge line pressure sensor is reporting lower than expected discharge pressure for current operating conditions. The suction line pressure sensor is reporting higher than expected suction pressure for current operating conditions. The suction line pressure sensor is reporting lower than expected suction pressure for current operating conditions."
   ],
   "checks": [
    "Verify discharge sensor operation.",
    "Verify coils are not restricting airflow.",
    "Verify air filters are not restricting airflow.",
    "Verify supply airflow.",
    "Perform condenser fan test to make sure all fans are operational and modulate.",
    "Perform cooling tests and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 141,
   "pageLabel": "141",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "The four faults share one row. In order: Env Cond Temp High: the discharge line pressure sensor is reporting higher than expected discharge pressure. Env Cond Temp Low: lower than expected discharge pressure. Env Evap Temp High: the suction line pressure sensor is reporting higher than expected suction pressure. Env Evap Temp Low: lower than expected suction pressure."
  },
  {
   "code": "Env Angle",
   "codes": [
    "Env Angle"
   ],
   "kind": "HMI fault",
   "name": "Env Angle",
   "meaning": "Potential cause: The indoor and outdoor coil operating temperatures (suction and discharge saturation temperatures) are out of range.",
   "causes": [
    "The indoor and outdoor coil operating temperatures (suction and discharge saturation temperatures) are out of range."
   ],
   "checks": [
    "Verify suction and discharge pressure transducer readings are accurate.",
    "Verify coils are not restricting airflow.",
    "Verify air filters are not restricting airflow.",
    "Verify supply airflow.",
    "Perform condenser fan test to make sure all fans are operational and modulate.",
    "Perform cooling tests and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 141,
   "pageLabel": "141",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Max Head Pressure (Circuit 1/2/3)",
   "codes": [
    "Max Head Pressure (Circuit 1/2/3)",
    "Max Head Pressure",
    "Max Head Pressure (Circuit 1)",
    "Max Head Pressure (Circuit 2)",
    "Max Head Pressure (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "Max Head Pressure (Circuit 1/2/3)",
   "meaning": "Potential cause: The max head pressure for the compressor is too high.",
   "causes": [
    "The max head pressure for the compressor is too high."
   ],
   "checks": [
    "Verify discharge pressure transducer readings to gauge.",
    "Verify coils are not restricting airflow.",
    "Verify air filters are not restricting airflow.",
    "Verify supply airflow.",
    "Perform condenser fan test to make sure all fans are operational and modulate.",
    "Perform cooling tests and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 141,
   "pageLabel": "141",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "EEV Temp",
   "codes": [
    "EEV Temp"
   ],
   "kind": "HMI fault",
   "name": "EEV Temp",
   "meaning": "Potential cause: The suction line thermistor is reading high temperatures while in a cooling call.",
   "causes": [
    "The suction line thermistor is reading high temperatures while in a cooling call."
   ],
   "checks": [
    "Verify suction line thermistor wiring.",
    "Verify suction line thermistor reading. Refer to “Temperature Sensor” on page157."
   ],
   "page": 141,
   "pageLabel": "141",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Suction PS (Circuit 1/2/3)",
   "codes": [
    "Suction PS (Circuit 1/2/3)",
    "Suction PS",
    "Suction PS (Circuit 1)",
    "Suction PS (Circuit 2)",
    "Suction PS (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "Suction PS (Circuit 1/2/3)",
   "meaning": "Potential cause: The suction transducer is reading low pressure",
   "causes": [
    "The suction transducer is reading low pressure"
   ],
   "checks": [
    "Verify suction and discharge pressure transducer readings are accurate.",
    "Verify coils are not restricting airflow.",
    "Verify air filters are not restricting airflow.",
    "Verify supply airflow.",
    "Perform condenser fan test to make sure all fans are operational and modulate.",
    "Perform cooling tests and verify refrigerant charge. Refer to “Monitoring the A/C System” on page126."
   ],
   "page": 141,
   "pageLabel": "141",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "SLT Diff (Circuit 1/2/3)",
   "codes": [
    "SLT Diff (Circuit 1/2/3)",
    "SLT Diff",
    "SLT Diff (Circuit 1)",
    "SLT Diff (Circuit 2)",
    "SLT Diff (Circuit 3)"
   ],
   "kind": "HMI fault",
   "name": "SLT Diff (Circuit 1/2/3)",
   "meaning": "Potential cause: Second suction line thermistor reading is 15 degrees apart from each other. One or more sensor’s are drifting.",
   "causes": [
    "Second suction line thermistor reading is 15 degrees apart from each other. One or more sensor’s are drifting."
   ],
   "checks": [
    "Verify suction line thermistor wiring.",
    "Check sensor mounting location. Refer to page65."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Electric Heater Fault",
   "codes": [
    "Electric Heater Fault"
   ],
   "kind": "HMI fault",
   "name": "Electric Heater Fault",
   "meaning": "Potential cause: Voltage input is lost while the electric heater is active.",
   "causes": [
    "Voltage input is lost while the electric heater is active."
   ],
   "checks": [
    "Verify electric heat wiring.",
    "Verify 24V AC is present on terminal I.",
    "Check electric heater wiring to board connector J7 pin 10.",
    "Check incoming power at the heater disconnect.",
    "Check that the fuses are not blown and there is voltage to the line and load side of the main transformer in electric heater.",
    "Check the manual and auto reset limit switches to make sure they are not tripped."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Space RH / Intake RH / Discharge RH / Return RH / Exhaust RH / Outside RH",
   "codes": [
    "Space RH / Intake RH / Discharge RH / Return RH / Exhaust RH / Outside RH",
    "Space RH",
    "Intake RH",
    "Discharge RH",
    "Return RH",
    "Exhaust RH",
    "Outside RH"
   ],
   "kind": "HMI fault",
   "name": "Space RH / Intake RH / Discharge RH / Return RH / Exhaust RH / Outside RH",
   "meaning": "Potential cause: The relative humidity sensor(s) is not reading correctly.",
   "causes": [
    "The relative humidity sensor(s) is not reading correctly."
   ],
   "checks": [
    "Verify sensor wiring to the schematic.",
    "For sensors with DIP switches, verify DIP switch settings are correct.",
    "Compare sensor readings to a psychrometer.",
    "Refer to “Humidity/Temperature Sensors” on page156."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Comp VFD Not Auto",
   "codes": [
    "Comp VFD Not Auto"
   ],
   "kind": "HMI fault",
   "name": "Comp VFD Not Auto",
   "meaning": "Potential cause: The compressor VFD is not in Auto mode.",
   "causes": [
    "The compressor VFD is not in Auto mode."
   ],
   "checks": [
    "Place the compressor VFD to Auto mode."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "HMI MB Comm 1 / HMI MB Comm 2 / HMI MB Comm 3 / HMI MB Comm 4 / HMI MB Comm 5",
   "codes": [
    "HMI MB Comm 1 / HMI MB Comm 2 / HMI MB Comm 3 / HMI MB Comm 4 / HMI MB Comm 5",
    "HMI MB Comm 1",
    "HMI MB Comm 2",
    "HMI MB Comm 3",
    "HMI MB Comm 4",
    "HMI MB Comm 5"
   ],
   "kind": "HMI fault",
   "name": "HMI MB Comm 1 / HMI MB Comm 2 / HMI MB Comm 3 / HMI MB Comm 4 / HMI MB Comm 5",
   "meaning": "Potential cause: Modbus Communication Error.",
   "causes": [
    "Modbus Communication Error."
   ],
   "checks": [
    "Verify control board dip switches match schematics.",
    "Verify HMI CAT5 cable.",
    "Verify the amount of HMIs is properly set. Go to Factory Settings > Unit Options > Board Config > HMI Config > Number",
    "Verify Modbus Address for the HMI. Refer to page70."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Power Card Temp / Ctrl Card Temp",
   "codes": [
    "Power Card Temp / Ctrl Card Temp",
    "Power Card Temp",
    "Ctrl Card Temp"
   ],
   "kind": "HMI fault",
   "name": "Power Card Temp / Ctrl Card Temp",
   "meaning": "Potential cause: The VFD power or control card is overheating (above 175F).",
   "causes": [
    "The VFD power or control card is overheating (above 175F)."
   ],
   "checks": [
    "Check compressor twisted shielded pair wiring.",
    "Compare VFD parameters to schematics.",
    "Check line/load wiring.",
    "Factory reset and program the drive. For CDS 803, refer to page133.",
    "Factory reset and program the drive. For CDS 302/303, refer to page134.",
    "Enable Compressor VFD Overheat protection if fault occurs when system is idle."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Earth Fault",
   "codes": [
    "Earth Fault"
   ],
   "kind": "HMI fault",
   "name": "Earth Fault",
   "meaning": "Potential cause: The VFD senses there is current from the output phases to earth.",
   "causes": [
    "The VFD senses there is current from the output phases to earth."
   ],
   "checks": [
    "Check for shorts to ground between compressor and VFD.",
    "Disconnect wiring at compressor and meg compressor leg to ground.",
    "Disconnect wiring at compressor and measure resistance leg to leg.",
    "Reconnect wiring at compressor and disconnect wiring at load of compressor VFD. Meg test compressor through the wiring."
   ],
   "page": 142,
   "pageLabel": "142",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Ctrl Word Timeout",
   "codes": [
    "Ctrl Word Timeout"
   ],
   "kind": "HMI fault",
   "name": "Ctrl Word Timeout",
   "meaning": "Potential cause: There is no communication to the VFD.",
   "causes": [
    "There is no communication to the VFD."
   ],
   "checks": [
    "Check compressor twisted shielded pair wiring.",
    "Compare VFD parameters to schematics."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "CO2 Shutdown / CO2 Override / CO2 Threshold",
   "codes": [
    "CO2 Shutdown / CO2 Override / CO2 Threshold",
    "CO2 Shutdown",
    "CO2 Override",
    "CO2 Threshold"
   ],
   "kind": "HMI fault",
   "name": "CO2 Shutdown / CO2 Override / CO2 Threshold",
   "meaning": "Potential cause: The CO2 PPM is above the limit setpoint.",
   "causes": [
    "The CO2 PPM is above the limit setpoint."
   ],
   "checks": [
    "Verify CO2 sensor wiring.",
    "Verify CO2 sensor PPM reading.",
    "Verify CO2 sensor setpoints."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "ERV Exh Clog Filter / ERV Exh Fltrs Mtnce / ERV Sup Fltrs Mtnce / ERV Fltr Mtnce",
   "codes": [
    "ERV Exh Clog Filter / ERV Exh Fltrs Mtnce / ERV Sup Fltrs Mtnce / ERV Fltr Mtnce",
    "ERV Exh Clog Filter",
    "ERV Exh Fltrs Mtnce",
    "ERV Sup Fltrs Mtnce",
    "ERV Fltr Mtnce"
   ],
   "kind": "HMI fault",
   "name": "ERV Exh Clog Filter / ERV Exh Fltrs Mtnce / ERV Sup Fltrs Mtnce / ERV Fltr Mtnce",
   "meaning": "Potential cause: Dirty or clogged filters/Advanced Cool Board (ACB) tubing.",
   "causes": [
    "Dirty or clogged filters/Advanced Cool Board (ACB) tubing."
   ],
   "checks": [
    "Inspect filters. Clean or replace filters.",
    "Inspect airflow tubing at the ACB. Clean or replace tubing.",
    "Recalibrate filters. Go to Service > Calibrate ERV."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "ERV Deadband Fail",
   "codes": [
    "ERV Deadband Fail"
   ],
   "kind": "HMI fault",
   "name": "ERV Deadband Fail",
   "meaning": "Potential cause: No temperature differential across the wheel.",
   "causes": [
    "No temperature differential across the wheel."
   ],
   "checks": [
    "Inspect ERV motor belt. Replace belt if broken/worn.",
    "Clean ERV wheel if needed.",
    "Make sure wheel turns freely. Correct any obstructions.",
    "Inspect ERV motor for failure."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "ERV Exhaust Air Proving",
   "codes": [
    "ERV Exhaust Air Proving"
   ],
   "kind": "HMI fault",
   "name": "ERV Exhaust Air Proving",
   "meaning": "Potential cause: No pressure differential detected across the exhaust air stream wheel section.",
   "causes": [
    "No pressure differential detected across the exhaust air stream wheel section."
   ],
   "checks": [
    "Inspect airflow tubing at the ACB. Clean or replace tubing.",
    "Verify ERV Wheel Side Panels are in place if applicable (Size 3 & 4 ERV)",
    "Verify the exhaust blower is operating."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "ERV Exhaust RH",
   "codes": [
    "ERV Exhaust RH"
   ],
   "kind": "HMI fault",
   "name": "ERV Exhaust RH",
   "meaning": "Potential cause: Exhaust RH Sensor reading 0% RH",
   "causes": [
    "Exhaust RH Sensor reading 0% RH"
   ],
   "checks": [
    "Verify RH sensor dip switches are correctly set.",
    "Inspect exhaust RH sensor for signs of failure."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "ERV Supply Missing Filter",
   "codes": [
    "ERV Supply Missing Filter"
   ],
   "kind": "HMI fault",
   "name": "ERV Supply Missing Filter",
   "meaning": "Potential cause: Low or zero differential across the supply filter rack.",
   "causes": [
    "Low or zero differential across the supply filter rack."
   ],
   "checks": [
    "Verify filters are installed properly."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "ERV Supply Missing Filter and ERV Exhaust Missing Filter share one Corrective Action cell in the manual."
  },
  {
   "code": "ERV Exhaust Missing Filter",
   "codes": [
    "ERV Exhaust Missing Filter"
   ],
   "kind": "HMI fault",
   "name": "ERV Exhaust Missing Filter",
   "meaning": "Potential cause: Low or zero differential across the exhaust filter rack.",
   "causes": [
    "Low or zero differential across the exhaust filter rack."
   ],
   "checks": [
    "Verify filters are installed properly."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "ERV Supply Missing Filter and ERV Exhaust Missing Filter share one Corrective Action cell in the manual."
  },
  {
   "code": "ACB ERV Comm",
   "codes": [
    "ACB ERV Comm"
   ],
   "kind": "HMI fault",
   "name": "ACB ERV Comm",
   "meaning": "Potential cause: ACB and MUA board miscommunication.",
   "causes": [
    "ACB and MUA board miscommunication."
   ],
   "checks": [
    "Check Cat 5 communication between the ACB and MUA board. Confirm ACB board is powered and MUA board is correctly programmed."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Contactor1 Proving / Contactor2 Proving",
   "codes": [
    "Contactor1 Proving / Contactor2 Proving",
    "Contactor1 Proving",
    "Contactor2 Proving"
   ],
   "kind": "HMI fault",
   "name": "Contactor1 Proving / Contactor2 Proving",
   "meaning": "Potential cause: Exhaust fan proving is enabled and the current transducer dry contact is open for fan #1 or fan #2.",
   "causes": [
    "Exhaust fan proving is enabled and the current transducer dry contact is open for fan #1 or fan #2."
   ],
   "checks": [
    "Verify wiring to current switch.",
    "Check exhaust fan wiring."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Space Temp Disabled",
   "codes": [
    "Space Temp Disabled"
   ],
   "kind": "HMI fault",
   "name": "Space Temp Disabled",
   "meaning": "Potential cause: The disable space temperature feature is active. The unit sensed a space temperature out of range and automatically reverted to discharge temperature control.",
   "causes": [
    "The disable space temperature feature is active. The unit sensed a space temperature out of range and automatically reverted to discharge temperature control."
   ],
   "checks": [
    "Check the space temp disable option in User Settings."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Damper Fault",
   "codes": [
    "Damper Fault"
   ],
   "kind": "HMI fault",
   "name": "Damper Fault",
   "meaning": "Potential cause: Damper not responding.",
   "causes": [
    "Damper not responding."
   ],
   "checks": [
    "Check dampers for proper operation and movement. Check wiring and connections. Check for motor failures. Check HMI settings. Check for damage temperature sensors."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Damper Fault, Damper Closed, Excess OA, No Economizer and Economizer Fault share one Corrective Action cell in the manual."
  },
  {
   "code": "Damper Closed",
   "codes": [
    "Damper Closed"
   ],
   "kind": "HMI fault",
   "name": "Damper Closed",
   "meaning": "Potential cause: Damper stuck closed.",
   "causes": [
    "Damper stuck closed."
   ],
   "checks": [
    "Check dampers for proper operation and movement. Check wiring and connections. Check for motor failures. Check HMI settings. Check for damage temperature sensors."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Damper Fault, Damper Closed, Excess OA, No Economizer and Economizer Fault share one Corrective Action cell in the manual."
  },
  {
   "code": "Excess OA",
   "codes": [
    "Excess OA"
   ],
   "kind": "HMI fault",
   "name": "Excess OA",
   "meaning": "Potential cause: Damper stuck open.",
   "causes": [
    "Damper stuck open."
   ],
   "checks": [
    "Check dampers for proper operation and movement. Check wiring and connections. Check for motor failures. Check HMI settings. Check for damage temperature sensors."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Damper Fault, Damper Closed, Excess OA, No Economizer and Economizer Fault share one Corrective Action cell in the manual."
  },
  {
   "code": "No Economizer",
   "codes": [
    "No Economizer"
   ],
   "kind": "HMI fault",
   "name": "No Economizer",
   "meaning": "Potential cause: The unit is not economizing.",
   "causes": [
    "The unit is not economizing."
   ],
   "checks": [
    "Check dampers for proper operation and movement. Check wiring and connections. Check for motor failures. Check HMI settings. Check for damage temperature sensors."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Damper Fault, Damper Closed, Excess OA, No Economizer and Economizer Fault share one Corrective Action cell in the manual."
  },
  {
   "code": "Economizer Fault",
   "codes": [
    "Economizer Fault"
   ],
   "kind": "HMI fault",
   "name": "Economizer Fault",
   "meaning": "Potential cause: Improper economizing.",
   "causes": [
    "Improper economizing."
   ],
   "checks": [
    "Check dampers for proper operation and movement. Check wiring and connections. Check for motor failures. Check HMI settings. Check for damage temperature sensors."
   ],
   "page": 143,
   "pageLabel": "143",
   "section": "HMI Fault Codes (Problem, Potential Cause, Corrective Action)",
   "note": "Damper Fault, Damper Closed, Excess OA, No Economizer and Economizer Fault share one Corrective Action cell in the manual."
  },
  {
   "code": "VFD 0",
   "codes": [
    "VFD 0",
    "0"
   ],
   "kind": "VFD fault",
   "name": "No Fault",
   "meaning": "VFD fault number 0: No Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 0. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 1",
   "codes": [
    "VFD 1",
    "1"
   ],
   "kind": "VFD fault",
   "name": "IGBT Temperature Fault",
   "meaning": "VFD fault number 1: IGBT Temperature Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 1. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 2",
   "codes": [
    "VFD 2",
    "2"
   ],
   "kind": "VFD fault",
   "name": "Output Fault",
   "meaning": "VFD fault number 2: Output Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 2. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 3",
   "codes": [
    "VFD 3",
    "3"
   ],
   "kind": "VFD fault",
   "name": "Ground Fault",
   "meaning": "VFD fault number 3: Ground Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 3. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 4",
   "codes": [
    "VFD 4",
    "4"
   ],
   "kind": "VFD fault",
   "name": "Temperature Fault",
   "meaning": "VFD fault number 4: Temperature Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 4. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 5",
   "codes": [
    "VFD 5",
    "5"
   ],
   "kind": "VFD fault",
   "name": "Flying Start Fault",
   "meaning": "VFD fault number 5: Flying Start Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 5. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 6",
   "codes": [
    "VFD 6",
    "6"
   ],
   "kind": "VFD fault",
   "name": "High DC BUS",
   "meaning": "VFD fault number 6: High DC BUS.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 6. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 7",
   "codes": [
    "VFD 7",
    "7"
   ],
   "kind": "VFD fault",
   "name": "Low DC BUS",
   "meaning": "VFD fault number 7: Low DC BUS.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 7. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 8",
   "codes": [
    "VFD 8",
    "8"
   ],
   "kind": "VFD fault",
   "name": "Overload Fault",
   "meaning": "VFD fault number 8: Overload Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 8. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 9",
   "codes": [
    "VFD 9",
    "9"
   ],
   "kind": "VFD fault",
   "name": "OEM Fault",
   "meaning": "VFD fault number 9: OEM Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 9. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 10",
   "codes": [
    "VFD 10",
    "10"
   ],
   "kind": "VFD fault",
   "name": "Illegal Setup Fault",
   "meaning": "VFD fault number 10: Illegal Setup Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 10. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 11",
   "codes": [
    "VFD 11",
    "11"
   ],
   "kind": "VFD fault",
   "name": "Dynamic Brake Fault",
   "meaning": "VFD fault number 11: Dynamic Brake Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 11. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 12",
   "codes": [
    "VFD 12",
    "12"
   ],
   "kind": "VFD fault",
   "name": "Phase Lost",
   "meaning": "VFD fault number 12: Phase Lost.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 12. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 13",
   "codes": [
    "VFD 13",
    "13"
   ],
   "kind": "VFD fault",
   "name": "External Fault",
   "meaning": "VFD fault number 13: External Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 13. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 14",
   "codes": [
    "VFD 14",
    "14"
   ],
   "kind": "VFD fault",
   "name": "Control Fault",
   "meaning": "VFD fault number 14: Control Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 14. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 15",
   "codes": [
    "VFD 15",
    "15"
   ],
   "kind": "VFD fault",
   "name": "Start Fault",
   "meaning": "VFD fault number 15: Start Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 15. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 16",
   "codes": [
    "VFD 16",
    "16"
   ],
   "kind": "VFD fault",
   "name": "Incompatible Parameter Set",
   "meaning": "VFD fault number 16: Incompatible Parameter Set.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 16. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 17",
   "codes": [
    "VFD 17",
    "17"
   ],
   "kind": "VFD fault",
   "name": "EPM Hardware Fault",
   "meaning": "VFD fault number 17: EPM Hardware Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 17. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 18 - 27",
   "codes": [
    "VFD 18 - 27",
    "18 - 27",
    "VFD 18",
    "18",
    "VFD 19",
    "19",
    "VFD 20",
    "20",
    "VFD 21",
    "21",
    "VFD 22",
    "22",
    "VFD 23",
    "23",
    "VFD 24",
    "24",
    "VFD 25",
    "25",
    "VFD 26",
    "26",
    "VFD 27",
    "27"
   ],
   "kind": "VFD fault",
   "name": "Internal Fault",
   "meaning": "VFD fault number 18 - 27: Internal Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 18 - 27. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 28",
   "codes": [
    "VFD 28",
    "28"
   ],
   "kind": "VFD fault",
   "name": "Remote Keypad Lost",
   "meaning": "VFD fault number 28: Remote Keypad Lost.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 28. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 29",
   "codes": [
    "VFD 29",
    "29"
   ],
   "kind": "VFD fault",
   "name": "Assertion Level Fault",
   "meaning": "VFD fault number 29: Assertion Level Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 29. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 30 - 33",
   "codes": [
    "VFD 30 - 33",
    "30 - 33",
    "VFD 30",
    "30",
    "VFD 31",
    "31",
    "VFD 32",
    "32",
    "VFD 33",
    "33"
   ],
   "kind": "VFD fault",
   "name": "Internal Fault",
   "meaning": "VFD fault number 30 - 33: Internal Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 30 - 33. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 34",
   "codes": [
    "VFD 34",
    "34"
   ],
   "kind": "VFD fault",
   "name": "Comm. Module Failure",
   "meaning": "VFD fault number 34: Comm. Module Failure.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 34. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "VFD 35 - 44",
   "codes": [
    "VFD 35 - 44",
    "35 - 44",
    "VFD 35",
    "35",
    "VFD 36",
    "36",
    "VFD 37",
    "37",
    "VFD 38",
    "38",
    "VFD 39",
    "39",
    "VFD 40",
    "40",
    "VFD 41",
    "41",
    "VFD 42",
    "42",
    "VFD 43",
    "43",
    "VFD 44",
    "44"
   ],
   "kind": "VFD fault",
   "name": "Network Fault",
   "meaning": "VFD fault number 35 - 44: Network Fault.",
   "causes": [],
   "checks": [],
   "page": 144,
   "pageLabel": "144",
   "section": "VFD Fault List (Fault Number, Description). Refer to SMV VFD manufacturer manual for further details.",
   "note": "Type it as VFD 35 - 44. Refer to SMV VFD manufacturer manual for further details."
  },
  {
   "code": "Cond Fan OFF",
   "codes": [
    "Cond Fan OFF",
    "OFF",
    "LED OFF"
   ],
   "kind": "Condensing fan LED code",
   "name": "No voltage supply",
   "meaning": "Potential cause: No voltage supply",
   "causes": [
    "No voltage supply"
   ],
   "checks": [
    "Unit switches OFF and automatically ON when the voltage has been restored. Check voltage supply."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan ON",
   "codes": [
    "Cond Fan ON",
    "ON",
    "LED ON"
   ],
   "kind": "Condensing fan LED code",
   "name": "Normal operation without fault.",
   "meaning": "Potential cause: Normal operation without fault.",
   "causes": [
    "Normal operation without fault."
   ],
   "checks": [
    "No action required."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 1 x",
   "codes": [
    "Cond Fan 1 x",
    "1 x",
    "1x",
    "1 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "No enable = OFF",
   "meaning": "Potential cause: No enable = OFF Terminals “D1” - “24 V” (Digital In 1) not bridged.",
   "causes": [
    "No enable = OFF Terminals “D1” - “24 V” (Digital In 1) not bridged."
   ],
   "checks": [
    "Switch OFF by external contact (see digital input)."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 2 x",
   "codes": [
    "Cond Fan 2 x",
    "2 x",
    "2x",
    "2 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Temperature management active",
   "meaning": "Potential cause: Temperature management active The device has integrated active temperature management to protect the device from damage caused by excessively high interior temperatures.",
   "causes": [
    "Temperature management active The device has integrated active temperature management to protect the device from damage caused by excessively high interior temperatures."
   ],
   "checks": [
    "In case of a temperature increase above the predetermined limits the modulation is linearly reduced. With a drop in temperature the modulation rises again linear. Check installation of the device and cooling of the motor."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 3 x",
   "codes": [
    "Cond Fan 3 x",
    "3 x",
    "3x",
    "3 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Error rotor position",
   "meaning": "Potential cause: Error rotor position Determination of the rotor position has failed.",
   "causes": [
    "Error rotor position Determination of the rotor position has failed."
   ],
   "checks": [
    "After 8 starting tests, an error message is displayed. Check whether the motor can rotate freely (without line voltage)."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 4 x",
   "codes": [
    "Cond Fan 4 x",
    "4 x",
    "4x",
    "4 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Line failure (only for 3 ~ types)",
   "meaning": "Potential cause: Line failure (only for 3 ~ types) The device is provided with a built-in phase-monitoring function for the mains supply. In the event of a mains interruption (failure of a fuse or mains phase) the unit switches off after a delay (approx. 200 ms). Only functioning with an adequate load for the controller.",
   "causes": [
    "Line failure (only for 3 ~ types) The device is provided with a built-in phase-monitoring function for the mains supply. In the event of a mains interruption (failure of a fuse or mains phase) the unit switches off after a delay (approx. 200 ms). Only functioning with an adequate load for the controller."
   ],
   "checks": [
    "Following a shutoff, a startup attempt is made after approximately 15 seconds, if the voltage supply is high enough. This keeps occurring until all 3 supply phases are available again. Check power supply."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 5 x",
   "codes": [
    "Cond Fan 5 x",
    "5 x",
    "5x",
    "5 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Motor blocked",
   "meaning": "Potential cause: Motor blocked If no speed > 0 is measured for a specific time window with commutation, the error “Motor blocked” is triggered.",
   "causes": [
    "Motor blocked If no speed > 0 is measured for a specific time window with commutation, the error “Motor blocked” is triggered."
   ],
   "checks": [
    "Device switches off, renewed attempt to start after about 2.5 sec. Final shutoff, when fourth starting test fails. It is then necessary to have a reset by disconnecting the line voltage. Check if motor is freely rotatable."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 6 x",
   "codes": [
    "Cond Fan 6 x",
    "6 x",
    "6x",
    "6 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Failure power module",
   "meaning": "Potential cause: Failure power module Short circuit to earth or short circuit of the motor winding.",
   "causes": [
    "Failure power module Short circuit to earth or short circuit of the motor winding."
   ],
   "checks": [
    "EC-Controller switches off, renewed attempt to start after about 70 sec. see code 9. Final shutoff, if - following a second starting test - a second fault detection is detected within a period of 75 seconds. It is then necessary to have a reset by disconnecting the line voltage."
   ],
   "page": 145,
   "pageLabel": "145",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 7 x",
   "codes": [
    "Cond Fan 7 x",
    "7 x",
    "7x",
    "7 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "DC-link undervoltage",
   "meaning": "Potential cause: DC-link undervoltage If the DC-link voltage drops below a specified limit the device will switch off.",
   "causes": [
    "DC-link undervoltage If the DC-link voltage drops below a specified limit the device will switch off."
   ],
   "checks": [
    "If the DC-link voltage rises above the limit within 75 seconds, then the controller will attempt to start. Should the DC-link voltage stay for more than 75 seconds below the limit, the device will switch off with a fault message."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 8 x",
   "codes": [
    "Cond Fan 8 x",
    "8 x",
    "8x",
    "8 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "DC- link overvoltage",
   "meaning": "Potential cause: DC- link overvoltage If the DC-link voltage increases above a specified limit, the motor will switch off. Reason for excessively high input voltage or alternator motor operation.",
   "causes": [
    "DC- link overvoltage If the DC-link voltage increases above a specified limit, the motor will switch off. Reason for excessively high input voltage or alternator motor operation."
   ],
   "checks": [
    "If the DC-link voltage drops below the limit within 75 seconds, then the controller will attempt to start. Should the DC-link voltage stay above the limit for more than 75 seconds, the device will switch off with a fault message."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 9 x",
   "codes": [
    "Cond Fan 9 x",
    "9 x",
    "9x",
    "9 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Cooling down period power module",
   "meaning": "Potential cause: Cooling down period power module Cooling down period power module for approx. 70 sec. Final shutoff after 2 cooling-off intervals see code 6.",
   "causes": [
    "Cooling down period power module Cooling down period power module for approx. 70 sec. Final shutoff after 2 cooling-off intervals see code 6."
   ],
   "checks": [
    "Power module cooling down period for approx. 70 sec. Final shutoff after 2 cooling-off intervals see code 6."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 10 x",
   "codes": [
    "Cond Fan 10 x",
    "10 x",
    "10x",
    "10 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Communication fault",
   "meaning": "Potential cause: Communication fault If the communication watchdog is active, it signals that MODBUS communication is interrupted.",
   "causes": [
    "Communication fault If the communication watchdog is active, it signals that MODBUS communication is interrupted."
   ],
   "checks": [
    "Response dependent on set watchdog mode (see MODBUS communication description). Check MODBUS communication."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 11 x",
   "codes": [
    "Cond Fan 11 x",
    "11 x",
    "11x",
    "11 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Error motor start",
   "meaning": "Potential cause: Error motor start If a starting command is given (enable available and Setpoint > 0) and the motor does not start to turn in the correct direction within 5 minutes, then an error message will appear.",
   "causes": [
    "Error motor start If a starting command is given (enable available and Setpoint > 0) and the motor does not start to turn in the correct direction within 5 minutes, then an error message will appear."
   ],
   "checks": [
    "If it is possible to start the motor in the target direction of rotation after the error message, the error message will disappear. Should a voltage interruption occur in the meantime, the time taken up to the switch off will begin again. Check whether the motor can rotate freely (without line voltage). Check if the fan is driven in reverse direction by an air stream (see behavior in rotation by air current in reverse direction)."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 12 x",
   "codes": [
    "Cond Fan 12 x",
    "12 x",
    "12x",
    "12 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Line voltage too low",
   "meaning": "Potential cause: Line voltage too low If the line voltage drops below a specified limit the device will switch off.",
   "causes": [
    "Line voltage too low If the line voltage drops below a specified limit the device will switch off."
   ],
   "checks": [
    "If the line voltage rises above a specified limit within 75 seconds, then the controller will attempt to start. Should the line voltage stay below the specified limit for more than 75 seconds, the device will switch off with an error message."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 13 x",
   "codes": [
    "Cond Fan 13 x",
    "13 x",
    "13x",
    "13 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Line voltage too high",
   "meaning": "Potential cause: Line voltage too high Cause to high input voltage If the line voltage increases above a specified limit, the motor will switch off.",
   "causes": [
    "Line voltage too high Cause to high input voltage If the line voltage increases above a specified limit, the motor will switch off."
   ],
   "checks": [
    "If the line voltage drops below the specified limit within 75 seconds, then the controller will attempt to start. Should the line voltage stay above the specified limit for more than 75 seconds, the device will switch off with an error message."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 14 x",
   "codes": [
    "Cond Fan 14 x",
    "14 x",
    "14x",
    "14 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Error peak current",
   "meaning": "Potential cause: Error peak current If the motor current increases above the specified limit (even in a short time-frame) the device will switch-off.",
   "causes": [
    "Error peak current If the motor current increases above the specified limit (even in a short time-frame) the device will switch-off."
   ],
   "checks": [
    "After a switch off the controller waits for 5 seconds then the controller attempt a start. Arises within 60 sec. in series 5 further disconnections a final switch off with fault indication follows. Should no further switch off be exceeded in 60 sec. the counter will be reset."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 17 x",
   "codes": [
    "Cond Fan 17 x",
    "17 x",
    "17x",
    "17 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Temperature alarm",
   "meaning": "Potential cause: Temperature alarm Excess of the max. permissible inside temperature.",
   "causes": [
    "Temperature alarm Excess of the max. permissible inside temperature."
   ],
   "checks": [
    "Controller switches off motor. Automatic restarting after cooling down. Check installation of the device and cooling of the controller."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 18 x",
   "codes": [
    "Cond Fan 18 x",
    "18 x",
    "18x",
    "18 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "System error",
   "meaning": "Potential cause: System error Device has detected a system error. Only limited operation, or no operation at all, is possible.",
   "causes": [
    "System error Device has detected a system error. Only limited operation, or no operation at all, is possible."
   ],
   "checks": [
    "The error is displayed immediately. The motor is switched off depending on the system error. Reset by disconnecting the voltage supply. If the error message persists, repair by the manufacturer is necessary."
   ],
   "page": 146,
   "pageLabel": "146",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 20 x (a)",
   "codes": [
    "Cond Fan 20 x (a)",
    "Cond Fan 20 x",
    "20 x",
    "20x",
    "20 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "a) Vibration values",
   "meaning": "Potential cause: a) Vibration values If the vibration velocity rises above the specified limits, an error message is issued.",
   "causes": [
    "a) Vibration values If the vibration velocity rises above the specified limits, an error message is issued."
   ],
   "checks": [
    "The error is displayed after the set time. The device continues to operate unchanged. Check the impeller for damage, contamination, or ice formation."
   ],
   "page": 147,
   "pageLabel": "147",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 20 x (b)",
   "codes": [
    "Cond Fan 20 x (b)",
    "Cond Fan 20 x",
    "20 x",
    "20x",
    "20 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "b) Lifetime",
   "meaning": "Potential cause: b) Lifetime If the remaining service determined life falls below the defined limit, an error message is issued.",
   "causes": [
    "b) Lifetime If the remaining service determined life falls below the defined limit, an error message is issued."
   ],
   "checks": [
    "The error is displayed immediately. The device continues to operate unchanged. After consultation with the manufacturer, perform maintenance."
   ],
   "page": 147,
   "pageLabel": "147",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 21 x",
   "codes": [
    "Cond Fan 21 x",
    "21 x",
    "21x",
    "21 blinks"
   ],
   "kind": "Condensing fan LED code",
   "name": "Error PFC-Control (only for version with",
   "meaning": "Potential cause: Error PFC-Control (only for version with 3 ~ PFC) Fault in PFC unit",
   "causes": [
    "Error PFC-Control (only for version with 3 ~ PFC) Fault in PFC unit"
   ],
   "checks": [
    "With the factory settings, the motor continues to operate unchanged. If a motor shutdown is desired in response to a PFC failure, the parameter settings can be changed."
   ],
   "page": 147,
   "pageLabel": "147",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan continuous",
   "codes": [
    "Cond Fan continuous",
    "continuous",
    "infinity",
    "∞ x"
   ],
   "kind": "Condensing fan LED code",
   "name": "Internal communication error",
   "meaning": "Potential cause: Internal communication error Internal communication failure",
   "causes": [
    "Internal communication error Internal communication failure"
   ],
   "checks": [
    "Fault indication If error message persists, repair by the manufacturer is necessary."
   ],
   "page": 147,
   "pageLabel": "147",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  },
  {
   "code": "Cond Fan 1 x - 2 x",
   "codes": [
    "Cond Fan 1 x - 2 x",
    "1 x - 2 x",
    "1 x to 2 x"
   ],
   "kind": "Condensing fan LED code",
   "name": "MODBUS Recovery function",
   "meaning": "Potential cause: MODBUS Recovery function A failure in the MODBUS communication has been detected, e.g. incorrect communication parameters (baud rate, parity), wiring error.",
   "causes": [
    "MODBUS Recovery function A failure in the MODBUS communication has been detected, e.g. incorrect communication parameters (baud rate, parity), wiring error."
   ],
   "checks": [
    "The motor can be accessed in recovery mode using the following parameters: Address 254, 19200Baud / 8E1 Check the bus wiring and communication parameters."
   ],
   "page": 147,
   "pageLabel": "147",
   "section": "Condensing Fan Blink Codes (LED Code, Potential Cause, Corrective Action)"
  }
 ]
});
})(typeof window !== "undefined" ? window : globalThis);
