/* CaptiveAire HMI Electrical Controls fault messages. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "captiveaire-hmi",
 "brand": "CaptiveAire",
 "family": "HMI controls (Electrical Controls panel, ECPM03 board), fault messages",
 "label": "CaptiveAire HMI (Electrical Controls)",
 "modelPrefixes": [],
 "modelNote": "CaptiveAire kitchen hood Electrical Controls panel with the HMI and ECPM03 board. Pick this list from the Product menu. Type the fault message shown on the HMI, like Proving Fault or Surfactant Low. The Troubleshooting Chart problems from page 25 are also listed.",
 "source": {
  "name": "CaptiveAire Electrical Controls, Installation, Operation, and Maintenance Manual, A0023032, August 2015 Rev. 8",
  "url": "https://www.captiveaire.com/MANUALS/ELECTRICAL/ELECTRICAL%20CONTROL%20OIM.PDF",
  "note": "Official CaptiveAire manuals page PDF. Page numbers are PDF pages; the printed page number is the same."
 },
 "startupList": "captiveaire-hmi",
 "refrigerant": false,
 "codeNote": "When a fault occurs, an audible alarm is triggered and a message is displayed on the HMI(s). The Audible Alarm can be silenced by pushing the Mute button.",
 "entries": [
  {
   "code": "Fire",
   "codes": [
    "Fire"
   ],
   "kind": "HMI fault message",
   "name": "Fire",
   "meaning": "Potential cause: FIRE or fire circuit not wired properly.",
   "causes": [
    "FIRE or fire circuit not wired properly."
   ],
   "checks": [
    "If no fire, verify connection between terminal blocks C1 and AR1."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "Light Fault Zone x Bx De-energized",
   "codes": [
    "Light Fault Zone x Bx De-energized",
    "Light Fault Bx De-energized",
    "Light Fault De-energized"
   ],
   "kind": "HMI fault message",
   "name": "Light Fault Zone x Bx De-energized",
   "meaning": "Potential cause: Light output is energized but no power is detected on terminal Bx.",
   "causes": [
    "Light output is energized but no power is detected on terminal Bx."
   ],
   "checks": [
    "Verify that the light relay is not damaged and that the light circuit breaker is not tripped."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "Light Fault Zone x Bx energized",
   "codes": [
    "Light Fault Zone x Bx energized",
    "Light Fault Bx energized",
    "Light Fault energized"
   ],
   "kind": "HMI fault message",
   "name": "Light Fault Zone x Bx energized",
   "meaning": "Potential cause: Light output is de-energized but power is detected on terminal Bx.",
   "causes": [
    "Light output is de-energized but power is detected on terminal Bx."
   ],
   "checks": [
    "Verify that the light relay contact is not welded in the close position."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "Overload Trip Zone x",
   "codes": [
    "Overload Trip Zone x",
    "Overload Trip"
   ],
   "kind": "HMI fault message",
   "name": "Overload Trip Zone x",
   "meaning": "Potential cause: One of the overload relays for fans associated with zone x is tripped.",
   "causes": [
    "One of the overload relays for fans associated with zone x is tripped."
   ],
   "checks": [
    "Reset overload relay. Monitor fan to see why overload tripped."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "Surfactant Low",
   "codes": [
    "Surfactant Low"
   ],
   "kind": "HMI fault message",
   "name": "Surfactant Low",
   "meaning": "Potential cause: Surfactant level is low.",
   "causes": [
    "Surfactant level is low."
   ],
   "checks": [
    "Refill Surfactant into the tank. Refer to Self-Cleaning or CORE manual."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "PCU Fault",
   "codes": [
    "PCU Fault"
   ],
   "kind": "HMI fault message",
   "name": "PCU Fault",
   "meaning": "Potential cause: PCU filters are clogged or missing.",
   "causes": [
    "PCU filters are clogged or missing."
   ],
   "checks": [
    "Verify PCU filters and replace if needed."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "Proving Fault",
   "codes": [
    "Proving Fault"
   ],
   "kind": "HMI fault message",
   "name": "Proving Fault",
   "meaning": "Potential cause: Fan Proving Interlock enabled. Exhaust fan not meeting its minimum calibrated load.",
   "causes": [
    "Fan Proving Interlock enabled. Exhaust fan not meeting its minimum calibrated load."
   ],
   "checks": [
    "Verify fans are running properly.",
    "Verify Fan Proving calibration. Refer to Fan Proving Interlock section."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "Fuse F1 Blown",
   "codes": [
    "Fuse F1 Blown",
    "F1 Blown"
   ],
   "kind": "HMI fault message",
   "name": "Fuse F1 Blown",
   "meaning": "Potential cause: Fuse F1 is blown or missing",
   "causes": [
    "Fuse F1 is blown or missing"
   ],
   "checks": [
    "Replace fuse and verify there is no short-circuit and load is below 4 amps."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "Temp Sensor x Not Connected",
   "codes": [
    "Temp Sensor x Not Connected",
    "Temp Sensor Not Connected"
   ],
   "kind": "HMI fault message",
   "name": "Temp Sensor x Not Connected",
   "meaning": "Potential cause: Temperature sensor x is not wired to the ECPM03 board.",
   "causes": [
    "Temperature sensor x is not wired to the ECPM03 board."
   ],
   "checks": [
    "Verify proper wiring to terminals TxA and TxB on the board and wiring to the sensor."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "Modbus Communication Fault",
   "codes": [
    "Modbus Communication Fault",
    "Modbus Fault"
   ],
   "kind": "HMI fault message",
   "name": "Modbus Communication Fault",
   "meaning": "Potential cause: One or several components on the Modbus network are not responding.",
   "causes": [
    "One or several components on the Modbus network are not responding."
   ],
   "checks": [
    "Verify HMIs are all plugged in. Verify CORE or PCU AFM are plugged in if configured as such."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "CORE x Fault",
   "codes": [
    "CORE x Fault",
    "CORE Fault"
   ],
   "kind": "HMI fault message",
   "name": "CORE x Fault",
   "meaning": "Potential cause: Specific fault is present on the CORE fire system",
   "causes": [
    "Specific fault is present on the CORE fire system"
   ],
   "checks": [
    "Refer to the CORE manual for specific fault description."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "PCU x Fault",
   "codes": [
    "PCU x Fault",
    "PCU AFM Fault"
   ],
   "kind": "HMI fault message",
   "name": "PCU x Fault",
   "meaning": "Potential cause: Specific fault is present on the PCU AFM x connected to the system.",
   "causes": [
    "Specific fault is present on the PCU AFM x connected to the system."
   ],
   "checks": [
    "Refer to the PCU AFM manual for specific fault description."
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "Temp Sensor x Bad Sensor",
   "codes": [
    "Temp Sensor x Bad Sensor",
    "Temp Sensor Bad Sensor",
    "Bad Sensor"
   ],
   "kind": "HMI fault message",
   "name": "Temp Sensor x Bad Sensor",
   "meaning": "Potential cause: Bad Temp Sensor due to overheating or internal failure",
   "causes": [
    "Bad Temp Sensor due to overheating or internal failure"
   ],
   "checks": [
    "Replace the Temperature Sensor"
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)",
   "note": "x is the zone, terminal or sensor number shown in the message."
  },
  {
   "code": "Communications fault Check Configuration",
   "codes": [
    "Communications fault Check Configuration",
    "Communications fault",
    "Check Configuration"
   ],
   "kind": "HMI fault message",
   "name": "Communications fault Check Configuration",
   "meaning": "Potential cause: ECPM03 board and HMI not communicating due to: Software incompatible; Switchplate # doesn't match number of zones",
   "causes": [
    "ECPM03 board and HMI not communicating due to: Software incompatible; Switchplate # doesn't match number of zones"
   ],
   "checks": [
    "Re-flash the HMI",
    "Change switchplate #",
    "Replace cat5 cable",
    "Replace EOL"
   ],
   "page": 26,
   "pageLabel": "26",
   "section": "Fault messages displayed on the HMI (Fault Message on HMI, Potential Cause, Corrective Action)"
  },
  {
   "code": "Smoke Rollout of Hood - Fans don't start-up when appliances are ON",
   "codes": [
    "Smoke Rollout of Hood - Fans don't start-up when appliances are ON"
   ],
   "kind": "Troubleshooting chart problem",
   "name": "Smoke Rollout of Hood - Fans don't start-up when appliances are ON",
   "meaning": "Problem from the Troubleshooting Chart.",
   "causes": [
    "Dirty temperature sensor",
    "Poor Heat detection",
    "Improper hood installation"
   ],
   "checks": [
    "Clean grease and dirt from sensor",
    "Decrease duct Temperature offset values",
    "Check for proper hood overhang, cross drafts or improper hood design"
   ],
   "page": 25,
   "pageLabel": "25",
   "section": "Troubleshooting Chart (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Fans Spin Wrong Direction",
   "codes": [
    "Fans Spin Wrong Direction"
   ],
   "kind": "Troubleshooting chart problem",
   "name": "Fans Spin Wrong Direction",
   "meaning": "Problem from the Troubleshooting Chart.",
   "causes": [
    "3 phase Motor output wired backward"
   ],
   "checks": [
    "Swap 2 of the 3 phase wires on the output of the starter feeding the motor"
   ],
   "page": 25,
   "pageLabel": "25",
   "section": "Troubleshooting Chart (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Light icon On but No Lights Come On",
   "codes": [
    "Light icon On but No Lights Come On"
   ],
   "kind": "Troubleshooting chart problem",
   "name": "Light icon On but No Lights Come On",
   "meaning": "Problem from the Troubleshooting Chart.",
   "causes": [
    "Light bulbs are blown",
    "Loose wiring connection"
   ],
   "checks": [
    "Replace hood light bulbs",
    "Check light terminal block wiring connections"
   ],
   "page": 25,
   "pageLabel": "25",
   "section": "Troubleshooting Chart (Problem, Potential Cause, Corrective Action)"
  },
  {
   "code": "Fan icon On but Fan doesn't comes On",
   "codes": [
    "Fan icon On but Fan doesn't comes On"
   ],
   "kind": "Troubleshooting chart problem",
   "name": "Fan icon On but Fan doesn't comes On",
   "meaning": "Problem from the Troubleshooting Chart.",
   "causes": [
    "Broken fan belt",
    "Loose wiring connection"
   ],
   "checks": [
    "Replace fan belt",
    "Check wiring connections on starters"
   ],
   "page": 25,
   "pageLabel": "25",
   "section": "Troubleshooting Chart (Problem, Potential Cause, Corrective Action)"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
