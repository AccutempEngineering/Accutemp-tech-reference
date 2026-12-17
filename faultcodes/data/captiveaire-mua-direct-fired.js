/* CaptiveAire direct fired MUA HMI fault codes and VFD fault list. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "captiveaire-mua-direct-fired",
 "brand": "CaptiveAire",
 "family": "MUA controls, standard and modular/recirculating direct fired heaters, HMI fault codes and VFD fault list",
 "label": "CaptiveAire MUA (Direct Fired)",
 "modelPrefixes": [],
 "modelNote": "CaptiveAire make-up air units with direct fired heaters and MUA Controls. Pick this list from the Product menu. Type the fault shown on the HMI, like Flame Lockout or Freezestat. VFD fault numbers are listed as VFD 1, VFD 2 and so on.",
 "source": {
  "name": "CaptiveAire MUA Controls, Standard and Modular/Recirculating Direct Fired Heaters, Installation, Operation, and Maintenance Manual, A0033037, August 2026 Rev. 25",
  "url": "https://www.captiveaire.com/Manuals/MakeUpAir/Direct%20Fired%20MUA%20OIM.pdf",
  "note": "Official CaptiveAire manuals page PDF. Page numbers are PDF pages; the printed page number is the same."
 },
 "startupList": "captiveaire-mua-direct-fired",
 "refrigerant": false,
 "codeNote": "Active Faults shows the current faults on the board. Fault History displays time-stamped history of the last 20 faults. If the flame safety control is locked out (alarm light on), reset the unit by: 1. Press the FSC Reset push-button. If pressing the reset fails, continue to step 2. 2. Turn OFF power to the unit. 3. Turn power to the unit back ON.",
 "entries": [
  {
   "code": "Fire Detect",
   "codes": [
    "Fire Detect"
   ],
   "kind": "HMI fault",
   "name": "Fire Detect",
   "meaning": "Potential cause: The board is receiving an input from the fire detector.",
   "causes": [
    "The board is receiving an input from the fire detector."
   ],
   "checks": [
    "Possible fire present.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty fire detector, replace fire detector."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Smoke Detect",
   "codes": [
    "Smoke Detect"
   ],
   "kind": "HMI fault",
   "name": "Smoke Detect",
   "meaning": "Potential cause: The board is receiving an input from the smoke detector.",
   "causes": [
    "The board is receiving an input from the smoke detector."
   ],
   "checks": [
    "Verify the smoke detector functionality.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty smoke detector, replace smoke detector."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Supply Overload/Exhaust Overload",
   "codes": [
    "Supply Overload/Exhaust Overload",
    "Supply Overload",
    "Exhaust Overload"
   ],
   "kind": "HMI fault",
   "name": "Supply Overload/Exhaust Overload",
   "meaning": "Potential cause: Motor overload has tripped.",
   "causes": [
    "Motor overload has tripped."
   ],
   "checks": [
    "Check motor for debris.",
    "Check contactor/motor wiring connections.",
    "Check overload reset button.",
    "Check overload amperage setting.",
    "Check motor bearings."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Master ROM CRC",
   "codes": [
    "Master ROM CRC"
   ],
   "kind": "HMI fault",
   "name": "Master ROM CRC",
   "meaning": "Potential cause: Software mismatch.",
   "causes": [
    "Software mismatch."
   ],
   "checks": [
    "Contact technical support."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Flame Lockout",
   "codes": [
    "Flame Lockout"
   ],
   "kind": "HMI fault",
   "name": "Flame Lockout",
   "meaning": "Potential cause: The Flame Safety Control (FSC) verifies that airflow is sensed by the airflow sensor.",
   "causes": [
    "The Flame Safety Control (FSC) verifies that airflow is sensed by the airflow sensor."
   ],
   "checks": [
    "Verify spark gap. Refer to Figure 30 on page 63.",
    "Faulty flame rod.",
    "Faulty FSC, replace FSC."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Max FSC Cycles Fault",
   "codes": [
    "Max FSC Cycles Fault"
   ],
   "kind": "HMI fault",
   "name": "Max FSC Cycles Fault",
   "meaning": "Potential cause: FSC cycles on and off greater than 20 times in 60 minutes.",
   "causes": [
    "FSC cycles on and off greater than 20 times in 60 minutes."
   ],
   "checks": [
    "Verify heating activation, check for faulty Space/Intake/Discharge sensor."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Intake Firestat",
   "codes": [
    "Intake Firestat"
   ],
   "kind": "HMI fault",
   "name": "Intake Firestat",
   "meaning": "Potential cause: Intake temperature exceeds the firestat set point.",
   "causes": [
    "Intake temperature exceeds the firestat set point."
   ],
   "checks": [
    "Inspect intake area of the unit for unexpected heat source.",
    "Reset fault with HMI."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Discharge Firestat",
   "codes": [
    "Discharge Firestat"
   ],
   "kind": "HMI fault",
   "name": "Discharge Firestat",
   "meaning": "Potential cause: Discharge temperature exceed the firestat set point.",
   "causes": [
    "Discharge temperature exceed the firestat set point."
   ],
   "checks": [
    "Check for faulty regulators or modulating valves.",
    "Reset fault with HMI.",
    "Inspect discharge area of the unit for unexpected heat source."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Freezestat",
   "codes": [
    "Freezestat"
   ],
   "kind": "HMI fault",
   "name": "Freezestat",
   "meaning": "Potential cause: The discharge temperature was below the freezestat temperature set point for the duration of the freezestat timer set point.",
   "causes": [
    "The discharge temperature was below the freezestat temperature set point for the duration of the freezestat timer set point."
   ],
   "checks": [
    "Check gas pressure.",
    "Check for proper burner firing.",
    "Check discharge sensor values. Go to Service > Temperatures > Discharge.",
    "Reset fault with HMI."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "High Temp Limit",
   "codes": [
    "High Temp Limit"
   ],
   "kind": "HMI fault",
   "name": "High Temp Limit",
   "meaning": "Potential cause: Unit discharge temperature exceeds maximum limit.",
   "causes": [
    "Unit discharge temperature exceeds maximum limit."
   ],
   "checks": [
    "Check for proper airflow.",
    "Measure discharge sensor (ohm reading should be 10k @ 77°F)."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Fireye Alarm",
   "codes": [
    "Fireye Alarm"
   ],
   "kind": "HMI fault",
   "name": "Fireye Alarm",
   "meaning": "Potential cause: Fireye detected improper burner operation.",
   "causes": [
    "Fireye detected improper burner operation."
   ],
   "checks": [
    "Gas is off, turn gas on.",
    "Faulty ignition transformer, replace transformer.",
    "Faulty Fireye, replace Fireye.",
    "Improper flame/lighting, refer to \"Burner Troubleshooting\" on page 72."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Fireye Main",
   "codes": [
    "Fireye Main"
   ],
   "kind": "HMI fault",
   "name": "Fireye Main",
   "meaning": "Potential cause: Output signal is lost between the Fireye and main gas valve during heating operation.",
   "causes": [
    "Output signal is lost between the Fireye and main gas valve during heating operation."
   ],
   "checks": [
    "Check wiring between connector J30-5 to Fireye. Repair broken or loose wiring connections.",
    "Check wiring between connector J30-6 to the main gas valve. Repair broken or loose wiring connections."
   ],
   "page": 73,
   "pageLabel": "73",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Gas High PS",
   "codes": [
    "Gas High PS"
   ],
   "kind": "HMI fault",
   "name": "Gas High PS",
   "meaning": "Potential cause: The board lost input on the gas pressure high terminal. There should be an input when gas pressure is at the proper level.",
   "causes": [
    "The board lost input on the gas pressure high terminal. There should be an input when gas pressure is at the proper level."
   ],
   "checks": [
    "Adjust regulator or add regulator.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty high pressure gas switch, replace the switch."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Gas Low PS",
   "codes": [
    "Gas Low PS"
   ],
   "kind": "HMI fault",
   "name": "Gas Low PS",
   "meaning": "Potential cause: The board lost input on the gas pressure low terminal. There should be an input when gas pressure is at the proper level.",
   "causes": [
    "The board lost input on the gas pressure low terminal. There should be an input when gas pressure is at the proper level."
   ],
   "checks": [
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty low pressure gas switch, replace the switch."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "CO Alarm",
   "codes": [
    "CO Alarm"
   ],
   "kind": "HMI fault",
   "name": "CO Alarm",
   "meaning": "Potential cause: The board is receiving an input from the CO detector.",
   "causes": [
    "The board is receiving an input from the CO detector."
   ],
   "checks": [
    "Check for proper exhaust ventilation.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty CO detector, replace CO detector."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Evap Water PS",
   "codes": [
    "Evap Water PS"
   ],
   "kind": "HMI fault",
   "name": "Evap Water PS",
   "meaning": "Potential cause: Drain Closed - Water pressure should be present. The board should not receive 120VAC. A fault will occur if 120VAC is present for 5 seconds. Drain Open - Water pressure should not be present. The board should receive 120VAC. A fault will occur if 120VAC is not present for 15 seconds.",
   "causes": [
    "Drain Closed - Water pressure should be present. The board should not receive 120VAC. A fault will occur if 120VAC is present for 5 seconds. Drain Open - Water pressure should not be present. The board should receive 120VAC. A fault will occur if 120VAC is not present for 15 seconds."
   ],
   "checks": [
    "Verify freeze protection kit is installed.",
    "Check freeze protection kit is operational."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Evap Float",
   "codes": [
    "Evap Float"
   ],
   "kind": "HMI fault",
   "name": "Evap Float",
   "meaning": "Potential cause: Input signal from the evap float switch lost.",
   "causes": [
    "Input signal from the evap float switch lost."
   ],
   "checks": [
    "Check wiring. Repair broken or loose wiring connections.",
    "Clogged drain.",
    "Faulty float switch, replace switch."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "DX Float",
   "codes": [
    "DX Float"
   ],
   "kind": "HMI fault",
   "name": "DX Float",
   "meaning": "Potential cause: Input signal from the drain pan float switch lost.",
   "causes": [
    "Input signal from the drain pan float switch lost."
   ],
   "checks": [
    "Make sure the pan drain is clear and water is draining.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty float switch, replace the switch."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Supply VFD Comm",
   "codes": [
    "Supply VFD Comm"
   ],
   "kind": "HMI fault",
   "name": "Supply VFD Comm",
   "meaning": "Potential cause: Modbus communication fault.",
   "causes": [
    "Modbus communication fault."
   ],
   "checks": [
    "Check Modbus wiring and connections.",
    "Verify Modbus address.",
    "Verify Min and Max settings of the VFD to the MUA Board settings. Go to Factory Settings > Unit Options > Blower Config > VFD Freq Limits."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Modbus Fault VFD/MSC #",
   "codes": [
    "Modbus Fault VFD/MSC #",
    "Modbus Fault VFD/MSC",
    "Modbus Fault"
   ],
   "kind": "HMI fault",
   "name": "Modbus Fault VFD/MSC #",
   "meaning": "Potential cause: VFD or MSC not connected or powered properly.",
   "causes": [
    "VFD or MSC not connected or powered properly."
   ],
   "checks": [
    "Check Modbus connections.",
    "Verify Modbus address is correct on VFD or MSC."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Door Interlock",
   "codes": [
    "Door Interlock"
   ],
   "kind": "HMI fault",
   "name": "Door Interlock",
   "meaning": "Potential cause: Safety feature that will shut down supply fan when door signal lost.",
   "causes": [
    "Safety feature that will shut down supply fan when door signal lost."
   ],
   "checks": [
    "Verify door is closed.",
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty door switch, replace the switch."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Intake Damper End/Discharge Damper End",
   "codes": [
    "Intake Damper End/Discharge Damper End",
    "Intake Damper End",
    "Discharge Damper End"
   ],
   "kind": "HMI fault",
   "name": "Intake Damper End/Discharge Damper End",
   "meaning": "Potential cause: End limit input not received.",
   "causes": [
    "End limit input not received."
   ],
   "checks": [
    "Check wiring. Repair broken or loose wiring connections.",
    "Board damper output/input failed.",
    "Faulty damper, replace damper."
   ],
   "page": 74,
   "pageLabel": "74",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Supply (Blower) Air Proving",
   "codes": [
    "Supply (Blower) Air Proving"
   ],
   "kind": "HMI fault",
   "name": "Supply (Blower) Air Proving",
   "meaning": "Potential cause: Airflow proving pressure value is less than 0.05\" w.c.",
   "causes": [
    "Airflow proving pressure value is less than 0.05\" w.c."
   ],
   "checks": [
    "Kinked/blocked/damaged hose.",
    "Blockage in duct.",
    "Confirm proper CFM.",
    "Faulty airflow sensor, replace sensor."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Low PS Fault",
   "codes": [
    "Low PS Fault"
   ],
   "kind": "HMI fault",
   "name": "Low PS Fault",
   "meaning": "Potential cause: Profile Pressure is less than the low profiles pressure setpoint (0.15\" default), but greater than the Supply Air Proving minimum (0.05\").",
   "causes": [
    "Profile Pressure is less than the low profiles pressure setpoint (0.15\" default), but greater than the Supply Air Proving minimum (0.05\")."
   ],
   "checks": [
    "Burner profile pressure out of range.",
    "Adjust profile pressure. Factory Settings > Unit Options > Blower Config > Air Profile Limits.",
    "Increase blower speed."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "High PS Fault",
   "codes": [
    "High PS Fault"
   ],
   "kind": "HMI fault",
   "name": "High PS Fault",
   "meaning": "Potential cause: Profile pressure is greater than high profile pressure setpoint.",
   "causes": [
    "Profile pressure is greater than high profile pressure setpoint."
   ],
   "checks": [
    "Adjust profile pressure. Factory Settings > Unit Options > Blower Config > Air Profile Limits.",
    "Decrease blower speed."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Clgd Fltr Mtnce",
   "codes": [
    "Clgd Fltr Mtnce"
   ],
   "kind": "HMI fault",
   "name": "Clgd Fltr Mtnce",
   "meaning": "Potential cause: Input for clogged filters activated.",
   "causes": [
    "Input for clogged filters activated."
   ],
   "checks": [
    "Clean or replace filters.",
    "Check clogged filter switch adjustment.",
    "Faulty switch, replace switch."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Missing Sensor Intake/Discharge/Space/Outside Air/Return",
   "codes": [
    "Missing Sensor Intake/Discharge/Space/Outside Air/Return",
    "Missing Sensor"
   ],
   "kind": "HMI fault",
   "name": "Missing Sensor Intake/Discharge/Space/Outside Air/Return",
   "meaning": "Potential cause: When a sensor is not wired or there is an open circuit.",
   "causes": [
    "When a sensor is not wired or there is an open circuit."
   ],
   "checks": [
    "Check wiring. Repair broken or loose wiring connections.",
    "Install missing sensor.",
    "Replace faulty sensor."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Broken Sensor Intake/Discharge/Space/Outside Air/Return",
   "codes": [
    "Broken Sensor Intake/Discharge/Space/Outside Air/Return",
    "Broken Sensor"
   ],
   "kind": "HMI fault",
   "name": "Broken Sensor Intake/Discharge/Space/Outside Air/Return",
   "meaning": "Potential cause: Sensor or wiring shorted to ground.",
   "causes": [
    "Sensor or wiring shorted to ground."
   ],
   "checks": [
    "Check wiring. Repair grounded wiring.",
    "Faulty sensor, replace sensor."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Broken Pressure Sensor",
   "codes": [
    "Broken Pressure Sensor"
   ],
   "kind": "HMI fault",
   "name": "Broken Pressure Sensor",
   "meaning": "Potential cause: Pinched/missing airflow tubing. Faulty airflow sensor.",
   "causes": [
    "Pinched/missing airflow tubing. Faulty airflow sensor."
   ],
   "checks": [
    "Check tubing at the airflow pressure sensor on the MUA Board. Refer to \"Board Airflow Sensor\" on page 68."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "RTC 1 Temp Sensor",
   "codes": [
    "RTC 1 Temp Sensor"
   ],
   "kind": "HMI fault",
   "name": "RTC 1 Temp Sensor",
   "meaning": "Potential cause: Real-Time Clock (RTC) temperature sensor located on MUA Board.",
   "causes": [
    "Real-Time Clock (RTC) temperature sensor located on MUA Board."
   ],
   "checks": [
    "Verify there is no damage to the MUA Board or the wiring to the MUA Board."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "HMI Temp Invalid",
   "codes": [
    "HMI Temp Invalid"
   ],
   "kind": "HMI fault",
   "name": "HMI Temp Invalid",
   "meaning": "Potential cause: HMI internal temperature sensor readings incorrect.",
   "causes": [
    "HMI internal temperature sensor readings incorrect."
   ],
   "checks": [
    "Replace HMI."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Proof of Closure",
   "codes": [
    "Proof of Closure"
   ],
   "kind": "HMI fault",
   "name": "Proof of Closure",
   "meaning": "Potential cause: Input not received when there is a call for heat.",
   "causes": [
    "Input not received when there is a call for heat."
   ],
   "checks": [
    "Check wiring. Repair broken or loose wiring connections.",
    "Faulty gas valve, replace gas valve."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Low Flame Voltage",
   "codes": [
    "Low Flame Voltage"
   ],
   "kind": "HMI fault",
   "name": "Low Flame Voltage",
   "meaning": "Potential cause: The board is receiving poor flame voltage signal.",
   "causes": [
    "The board is receiving poor flame voltage signal."
   ],
   "checks": [
    "Check wiring. Repair broken or loose wiring connections.",
    "Improper flame. Adjust pilot and low fire settings.",
    "Faulty Fireye, replace Fireye."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "Communication Fault - Check Configuration / HMI MB Comm",
   "codes": [
    "Communication Fault - Check Configuration / HMI MB Comm",
    "Communication Fault - Check Configuration",
    "Communication Fault",
    "HMI MB Comm"
   ],
   "kind": "HMI fault",
   "name": "Communication Fault - Check Configuration / HMI MB Comm",
   "meaning": "Potential cause: HMI communication fault or software setting.",
   "causes": [
    "HMI communication fault or software setting."
   ],
   "checks": [
    "Improper software setting. If more than one HMI is installed, check all HMIs.",
    "Faulty Cat 5 cable, replace cable.",
    "Faulty HMI, replace the HMI."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
  },
  {
   "code": "CO2 Override",
   "codes": [
    "CO2 Override"
   ],
   "kind": "HMI fault",
   "name": "CO2 Override",
   "meaning": "Potential cause: High source of CO2, above PPM threshold.",
   "causes": [
    "High source of CO2, above PPM threshold."
   ],
   "checks": [
    "Check for proper exhaust ventilation."
   ],
   "page": 75,
   "pageLabel": "75",
   "section": "HMI Fault Codes (Fault, Potential Cause, Corrective Action)"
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 0. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 1. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 2. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 3. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 4. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 5. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 6. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 7. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 8. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 9. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 10. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 11. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 12. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 13. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 14. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 15. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 16. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 17. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
  },
  {
   "code": "VFD 18 - 27",
   "codes": [
    "VFD 18 - 27",
    "VFD 18",
    "VFD 19",
    "VFD 20",
    "VFD 21",
    "VFD 22",
    "VFD 23",
    "VFD 24",
    "VFD 25",
    "VFD 26",
    "VFD 27"
   ],
   "kind": "VFD fault",
   "name": "Internal Fault",
   "meaning": "VFD fault number 18 - 27: Internal Fault.",
   "causes": [],
   "checks": [],
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 18. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 28. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 29. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
  },
  {
   "code": "VFD 30 - 33",
   "codes": [
    "VFD 30 - 33",
    "VFD 30",
    "VFD 31",
    "VFD 32",
    "VFD 33"
   ],
   "kind": "VFD fault",
   "name": "Internal Fault",
   "meaning": "VFD fault number 30 - 33: Internal Fault.",
   "causes": [],
   "checks": [],
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 30. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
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
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 34. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
  },
  {
   "code": "VFD 35 - 44",
   "codes": [
    "VFD 35 - 44",
    "VFD 35",
    "VFD 36",
    "VFD 37",
    "VFD 38",
    "VFD 39",
    "VFD 40",
    "VFD 41",
    "VFD 42",
    "VFD 43",
    "VFD 44"
   ],
   "kind": "VFD fault",
   "name": "Network Fault",
   "meaning": "VFD fault number 35 - 44: Network Fault.",
   "causes": [],
   "checks": [],
   "page": 76,
   "pageLabel": "76",
   "section": "VFD Fault List (Fault Number, Description). Refer to VFD manufacturer manual for further details.",
   "note": "Type it as VFD 35. Refer to VFD manufacturer manual for further details. For i500 Series VFD Drive troubleshooting, refer to i500 Operation Manual."
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
