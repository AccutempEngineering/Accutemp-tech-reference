/* Mitsubishi PUMY (S series) check codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "mitsubishi-pumy",
 "startupList": "mitsubishi-pumy",
 "brand": "Mitsubishi Electric",
 "family": "PUMY S series small VRF (PUMY-P, PUMY-HP outdoor, indoor)",
 "label": "Mitsubishi PUMY (S series)",
 "modelPrefixes": [
  "PUMY"
 ],
 "modelNote": "PUMY outdoor models start with PUMY, including PUMY-P and PUMY-HP. Written from the PUMY-P-NKMU3 and PUMY-HP-NKMU1 service manual OCH733. The older PUMY-P-NKMU2 and PUMY-HP-NKMU (OCH695B) use the same check codes, but some checks differ, such as 4220 and the 7100 to 7102 limits; use that model's service manual on MyLinkDrive or call the office.",
 "source": {
  "name": "Mitsubishi Electric PUMY-P-NKMU3 / PUMY-HP-NKMU1 Service Manual, OCH733 (MyLinkDrive)",
  "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10009%5CM_PUMY%20P-NKMU3_PUMY%20HP-NKMU1_SERVICE_OCH733_02-20.pdf",
  "note": "Mitsubishi Electric MyLinkDrive (USA). Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "codeNote": "PUMY shows a 4-digit check code on the remote controller or the outdoor unit LED, and a 2-digit code such as U2 or UE on some displays. Type either one. Codes detected in the indoor unit or remote controller are listed with a pointer to the indoor unit service manual.",
 "entries": [
  {
   "code": "0403",
   "codes": [
    "0403",
    "Ed"
   ],
   "kind": "Check code (Ed)",
   "name": "Serial communication error",
   "page": 50,
   "meaning": "If serial communication between the outdoor controller board and outdoor power board is defective.",
   "causes": [
    "1 Wire breakage or contact failure of connector CN2 or CN4",
    "2 Malfunction of power board communication circuit on outdoor controller board",
    "3 Malfunction of communication circuit on outdoor power board"
   ],
   "checks": [
    "1. Check the connection of the communication line (CN2 and CN4) between the outdoor controller board and power board.",
    "2. Are they connected normally? No: Connect the CN2 and CN4 properly. Replace them in case of breakage.",
    "3. Yes: The communication circuit of either the outdoor controller board or power board is defective. If unable to identify the defective circuit: Replace the outdoor controller board if it does not recover. Replace the outdoor power board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "50",
   "section": "8-1-3"
  },
  {
   "code": "1102",
   "codes": [
    "1102",
    "U2"
   ],
   "kind": "Check code (U2)",
   "name": "Compressor temperature trouble",
   "page": 51,
   "meaning": "(1) If TH4 falls into following temperature conditions: exceeds 230°F [110°C] continuously for 5 minutes; exceeds 257°F [125°C]. (2) If a pressure detected by the high pressure sensor and converted to saturation temperature exceeds 104°F [40°C] during defrosting, and TH4 exceeds 230°F [110°C]. TH4: Thermistor <Compressor>. LEV: Linear expansion valve.",
   "causes": [
    "Malfunction of stop valve",
    "Over-heated compressor operation caused by shortage of refrigerant",
    "Defective thermistor",
    "Defective outdoor controller board",
    "LEV performance failure",
    "Defective indoor controller board",
    "Clogged refrigerant system caused by foreign object",
    "Refrigerant shortage while in heating operation (Refrigerant liquid accumulation in compressor while indoor unit is OFF/thermo-OFF.)"
   ],
   "checks": [
    "Chart 1 of 2 (page 51):",
    "1. Is 5101 displayed when restarted? Yes (5101): Refer to the diagnosis of check code 5101.",
    "2. No (1102): Is the outdoor stop valve (liquid/gas) fully open? No: Open the stop valve (liquid/gas) fully.",
    "3. Yes: Is there refrigerant leak? Yes: Repair the refrigerant leakage.",
    "4. No (no leak): Check the connection for thermistor wiring and indoor controller board connector. Is there any abnormality on connectors/wires such as a disconnection, half-disconnection or breakage? Yes: Connect the connector properly (Repair or replace it in case of breakage).",
    "5. No: Continue to the next page.",
    "Chart 2 of 2 (page 52):",
    "6. Disconnect the thermistor wiring to check the resistance. Is the resistance detected? No: Replace the thermistor.",
    "7. Yes: Check the voltage and appearance of the outdoor controller board. Is the voltage normal value? Is it free from any trace of overheating or burning? No: Replace the outdoor controller board.",
    "8. Yes: Disconnect the indoor LEV wiring and check the resistance. Is the resistance detected? No: Replace the indoor LEV.",
    "9. Yes: Replace the indoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "51",
   "section": "8-1-3"
  },
  {
   "code": "1302",
   "codes": [
    "1302",
    "UE"
   ],
   "kind": "Check code (UE)",
   "name": "High pressure trouble",
   "page": 53,
   "meaning": "(1) High pressure abnormality (63H operation): If 63H operates(*) during compressor operation. (*602 PSIG [4.15 MPaG]) (2) High pressure abnormality (63HS detected): 1. If a pressure detected by 63HS is 625 PSIG [4.31 MPaG] or more during compressor operation. 2. If a pressure detected by 63HS is 600 PSIG [4.14 MPaG] or more for 3 minutes during compressor operation. 63H: High pressure switch. 63HS: High pressure sensor. LEV: Linear expansion valve. SV1: Solenoid valve. TH7: Thermistor <Ambient>.",
   "causes": [
    "Defective operation of stop valve (not fully open)",
    "Clogged or broken pipe",
    "Malfunction or locked outdoor fan motor",
    "Short-cycle of outdoor unit",
    "Dirt of outdoor heat exchanger",
    "Remote controller transmitting error caused by noise interference",
    "Contact failure of the outdoor controller board connector",
    "Defective outdoor controller board",
    "Short-cycle of indoor unit",
    "Decreased airflow, clogged filter, or dirt on indoor unit.",
    "Malfunction or locked indoor fan motor",
    "Decreased airflow caused by defective inspection of outdoor temperature thermistor (It detects lower temperature than actual temperature.)",
    "Indoor LEV performance failure",
    "Malfunction of fan driving circuit",
    "SV1 performance failure",
    "Defective high pressure sensor",
    "Defective high pressure sensor input circuit on outdoor controller board"
   ],
   "checks": [
    "Chart 1 of 4 (page 53):",
    "1. Is 5201 displayed when restarted? Yes (5201): Refer to the diagnosis of check code 5201.",
    "2. No (1302): Is the outdoor stop valve (liquid/gas) fully open? No: Open the stop valve (liquid/gas) fully.",
    "3. Yes: Does the outdoor fan rotate while the operation? No: Check the outdoor fan motor. Refer to \"How to check the parts\" on the outdoor unit service manual.",
    "4. Yes: Does the indoor fan rotate while the operation? No: Check the indoor fan motor. Refer to \"How to check the parts\" on the indoor unit service manual.",
    "5. Yes: Is the indoor unit short-cycled? Yes (short-cycled): Solve the short-cycle.",
    "6. No (no short-cycle): Continue to the next page.",
    "Chart 2 of 4 (page 54):",
    "7. Is the indoor unit filter clogged? Yes (Clogged filter): Clean the filter.",
    "8. No (No clog): Is there dirt on the indoor heat exchanger? Yes (dirty): Wash the indoor heat exchanger.",
    "9. No (no dirt): Is the outdoor unit short-cycled? Yes (short-cycled): Solve the short cycle.",
    "10. No (no short-cycle): Is there dirt on the outdoor heat exchanger? Yes (dirty): Wash the outdoor heat exchanger.",
    "11. No (no dirt): Are the pipes clogged or broken? Yes: Correct defective pipes.",
    "12. No: Disconnect the TH7 wiring and check the resistance. Continue to the next page.",
    "Chart 3 of 4 (page 55):",
    "13. Is the resistance detected? No: Replace the TH7.",
    "14. Yes: Disconnect the indoor LEV wiring to check the resistance. Is the resistance detected? No: Replace the indoor LEV.",
    "15. Yes: Check the voltage(*) and appearance of the indoor controller board. Is the voltage normal? Is it free from any trace of overheating or burning? No: Replace the indoor controller board.",
    "16. Yes: Check the resistance of SV1. Continue to the next page.",
    "Chart 4 of 4 (page 56):",
    "17. Is the resistance detected? No: Replace the SV1.",
    "18. Yes: Is the connector for outdoor controller board 63H disconnected or loose? Yes: Reconnect the connector or connect it tightly.",
    "19. No: Check the 63HS voltage. Is the voltage(*) detected? No: Replace the 63HS.",
    "20. Yes: Replace the outdoor controller board.",
    "*For the voltage, refer to \"8-8. HOW TO CHECK THE COMPONENTS\"."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "53",
   "section": "8-1-3"
  },
  {
   "code": "1500",
   "codes": [
    "1500",
    "U7"
   ],
   "kind": "Check code (U7)",
   "name": "Superheat due to low discharge temperature trouble",
   "page": 57,
   "meaning": "If the discharge superheat is continuously detected -27°F [-15°C](*) or less for 5 minutes even though the indoor LEV has minimum open pulse after the compressor starts operating for 10 minutes. LEV: Linear expansion valve. TH4: Thermistor <Compressor>. 63HS: High pressure sensor. *At this temperature, conditions for the abnormality detection will not be satisfied if no abnormality is detected on either TH4 or 63HS.",
   "causes": [
    "Disconnection or loose connection of TH4",
    "Defective holder of TH4",
    "Disconnection of LEV coil",
    "Disconnection of LEV connector",
    "LEV performance failure"
   ],
   "checks": [
    "Chart 1 of 2 (page 57):",
    "1. Is the TH4 wiring disconnected? Yes (disconnected): Connect the wiring properly.",
    "2. No (connected properly): Check the resistance of TH4. 32°F [0°C]: 700 kΩ; 50°F [10°C]: 410 kΩ; 68°F [20°C]: 250 kΩ; 86°F [30°C]: 160 kΩ; 104°F [40°C]: 104 kΩ. Is the resistance normal? No: Replace the TH4.",
    "3. Yes: Check the connector contact and wiring of the indoor LEV. Is there any abnormality such as half-disconnection or breakage? Yes: Connect the connector properly, or replace the LEV.",
    "4. No: Disconnect the indoor LEV wiring to check the resistance. Continue to the next page.",
    "Chart 2 of 2 (page 58):",
    "5. Is the resistance detected? No: Replace the indoor LEV.",
    "6. Yes: Check the voltage and appearance of the indoor controller board. Is the voltage normal? Is it free from any trace of overheating or burning? No: Replace the indoor controller board.",
    "7. Yes: Check the 63HS voltage. Is the voltage(*) detected? No: Replace the 63HS.",
    "8. Yes: Replace the outdoor controller board.",
    "*For the voltage, refer to \"8-8. HOW TO CHECK THE COMPONENTS\"."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "57",
   "section": "8-1-3"
  },
  {
   "code": "1501",
   "codes": [
    "1501",
    "U2"
   ],
   "kind": "Check code (U2), Refrigerant shortage trouble",
   "name": "Refrigerant shortage trouble",
   "page": 59,
   "meaning": "(1) When all of the following conditions have been satisfied for 15 consecutive minutes: 1. The compressor is operating in HEAT mode. 2. Discharge super heat is 176°F [80°C] or more. 3. Difference between TH7 and the TH3 applies to the formula of (TH7-TH3 < 9°F [5°C]). 4. The saturation temperature converted from a high pressure sensor detects below 95°F [35°C]. (2) When all of the following conditions have been satisfied: 1. The compressor is in operation. 2. When cooling, discharge superheat is 144°F [80°C] or more, and the saturation temperature converted from a high pressure sensor is over -40°F [-40°C]. When heating, discharge superheat is 162°F [90°C] or more. TH3: Thermistor <Outdoor liquid pipe>. TH7: Thermistor <Ambient>. LEV: Linear expansion valve. 63HS: High pressure sensor.",
   "causes": [
    "Defective operation of stop valve (not fully open)",
    "Defective thermistor",
    "Defective outdoor controller board",
    "Indoor LEV performance failure",
    "Gas leakage or shortage",
    "Defective 63HS"
   ],
   "checks": [
    "Chart 1 of 2 (page 59):",
    "1. Is the outdoor stop valve (ball valve) fully open? No: Open the stop valve (ball valve) fully.",
    "2. Yes: Is there refrigerant leak? Yes (leaking): Repair the refrigerant leak.",
    "3. No (no leaking): Is 5104 displayed when restarted? Yes (5104): Refer to the diagnosis of check code 5104.",
    "4. No (1501): Check relevant thermistor wirings and connector contacts of the controller boards. Is there any abnormality on connectors such as disconnection, half-disconnection or breakage? Yes: Connect the connector properly (Repair or replace it in the case of breakage).",
    "5. No: Disconnect the thermistor wiring and check the resistance. Continue to the next page.",
    "Chart 2 of 2 (page 60):",
    "6. Is the resistance detected? No: Replace the thermistor.",
    "7. Yes: Check the 63HS voltage. Is the voltage detected? No: Replace the 63HS.",
    "8. Yes: Check the voltage and appearance of the outdoor controller board. Is the voltage normal value? Is it free from any trace of overheating or burning? No: Replace the outdoor controller board.",
    "9. Yes: Disconnect the indoor LEV wiring and check the resistance. Is the resistance detected? No: Replace the indoor LEV.",
    "10. Yes: Replace the indoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "59",
   "section": "8-1-3"
  },
  {
   "code": "1501",
   "codes": [
    "1501",
    "U2"
   ],
   "kind": "Check code (U2), Closed valve in cooling mode",
   "name": "Closed valve in cooling mode",
   "page": 61,
   "meaning": "If stop valve is closed during cooling operation. When both of the following temperature conditions have been satisfied for 20 minutes or more during cooling operation: 1. TH22j - TH21j ≤ -3.6°F [-2°C]. 2. TH23j - TH21j ≤ -3.6°F [-2°C]. Note: For indoor unit, the abnormality is detected if an operating unit satisfies the condition. TH21: Indoor intake temperature thermistor. TH22: Indoor liquid pipe temperature thermistor. LEV: Linear expansion valve.",
   "causes": [
    "Outdoor liquid/gas valve is closed.",
    "Mulfunction of outdoor LEV (LEV-A) (blockage)"
   ],
   "checks": [
    "1. Is the outdoor stop valve (liquid/gas) fully open? No: Open the outdoor stop valve (liquid/gas) fully.",
    "2. Yes: Disconnect the outdoor LEV wiring to check the resistance. Is the resistance detected? No: Replace the outdoor LEV.",
    "3. Yes: Replace the outdoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "61",
   "section": "8-1-3"
  },
  {
   "code": "1508",
   "codes": [
    "1508",
    "EF"
   ],
   "kind": "Check code (EF)",
   "name": "4-way valve trouble in heating mode",
   "page": 62,
   "meaning": "If 4-way valve does not operate during heating operation. When any of the following temperature conditions is satisfied for 3 minutes or more during heating operation when the outdoor temperature is -4°F [-20°C] or more: 1. TH22j - TH21j ≤ -18°F [-10°C]. 2. TH23j - TH21j ≤ -18°F [-10°C]. 3. TH22j ≤ 37.4°F [3°C]. 4. TH23j ≤ 37.4°F [3°C]. Note: For indoor unit, the abnormality is detected if an operating unit satisfies the condition. TH21: Indoor intake temperature thermistor. TH22: Indoor liquid pipe temperature thermistor.",
   "causes": [
    "4-way valve failure",
    "Disconnection or failure of 4-way valve coil",
    "Clogged drain pipe",
    "Disconnection or loose connection of connectors",
    "Malfunction of input circuit on outdoor controller board",
    "Defective outdoor power board"
   ],
   "checks": [
    "1. Is the connector for outdoor controller board or 4-way valve coil disconnected or loose? Yes: Reconnect the connector or connect it tightly.",
    "2. No: Disconnect the connector for outdoor controller board or 4-way valve coil to check the resistance. Is the resistance detected? No: Replace the 4-way coil. Please refer to \"8-7. HOW TO CHECK THE PARTS\" for ohm values.",
    "3. Yes: Check the voltage and appearance of the outdoor controller board. Is the detected voltage normal? Is it free from any trace of overheating or burning? No: Replace the outdoor multi controller circuit board.",
    "4. Yes: Replace the outdoor power circuit board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "62",
   "section": "8-1-3"
  },
  {
   "code": "2135",
   "codes": [
    "2135",
    "L6"
   ],
   "kind": "Check code (L6)",
   "name": "Circulation water freeze protection",
   "page": 49,
   "meaning": "Circulation water freeze protection",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "2500",
   "codes": [
    "2500",
    "PA"
   ],
   "kind": "Check code (PA)",
   "name": "Water leakage",
   "page": 49,
   "meaning": "Water leakage",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "2502",
   "codes": [
    "2502",
    "P5"
   ],
   "kind": "Check code (P5)",
   "name": "Drain overflow protection",
   "page": 49,
   "meaning": "Drain overflow protection",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "2503",
   "codes": [
    "2503",
    "P4"
   ],
   "kind": "Check code (P4)",
   "name": "Drain sensor abnormality",
   "page": 49,
   "meaning": "Drain sensor abnormality",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "3121",
   "codes": [
    "3121"
   ],
   "kind": "Check code",
   "name": "Out-of-range outside air temperature",
   "page": 63,
   "meaning": "When the thermistor temperature of -17°F [-27°C] or below has continuously been detected for 3 minutes during heating operation (during compressor operation), the unit makes an error stop and \"3121\" appears on the LED1 and LED2. The compressor restarts when the thermistor temperature is -13°F [-25°C] or above. If the unit is turned OFF, the outdoor temperature error will be canceled.",
   "causes": [
    "Outdoor air temperature",
    "Thermistor failure",
    "Wire failure",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the outdoor air temperature. Is the outdoor air temperature -17°F [-27°C] or higher? No: Use in operation range, which is -13°F [-25°C] or more in heating mode.",
    "2. Yes: Check the resistance of TH7. Is the resistance normal? No: Replace the TH7.",
    "3. Yes: Check for pinched lead wire, condition of wire coating and disconnected wire. Is wire condition normal? No: Remove the abnormal point.",
    "4. Yes: Replace the outdoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "63",
   "section": "8-1-3"
  },
  {
   "code": "4100",
   "codes": [
    "4100",
    "UF"
   ],
   "kind": "Check code (UF)",
   "name": "Compressor current interruption (Locked compressor)",
   "page": 64,
   "meaning": "If overcurrent of DC bus or compressor is detected before 30 seconds after the compressor starts operating.",
   "causes": [
    "Closed stop valve",
    "Decrease of power supply voltage",
    "Looseness, disconnection, or wrong phase of compressor wiring connection",
    "Incorrect DIP-SW setting of model selection on the outdoor controller board",
    "Defective compressor",
    "Defective outdoor power circuit board"
   ],
   "checks": [
    "Chart 1 of 2 (page 64):",
    "1. Check the stop valve. Is the stop valve (liquid/gas) fully open? No: Open the stop valve (liquid/gas) fully.",
    "2. Yes: Check the power supply voltage. Is the power supply voltage normal? No: Check the looseness, disconnection, or breakage of compressor wiring. Ensure power supply from the facility. (Check for power supply open phase.)",
    "3. Yes: Check if the model selection switch is set correctly on the outdoor multi controller circuit board. Are they set properly? No: Set the model selection switch correctly, then restart.",
    "4. Yes: Turn the power OFF to check for looseness, disconnection, or wrong phase of compressor wiring connection. Continue to the next page.",
    "Chart 2 of 2 (page 65):",
    "5. Are they connected properly? No: Connect the compressor wiring (U, V and W phase) properly, then turn the power back ON.",
    "6. Yes: Check whether the compressor is faultily grounded or not. Is the compressor faultily grounded? No: Replace the outdoor power circuit board (Defective outdoor power circuit board).",
    "7. Yes: Replace the compressor (Defective compressor)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "64",
   "section": "8-1-3"
  },
  {
   "code": "4114",
   "codes": [
    "4114",
    "Pb"
   ],
   "kind": "Check code (Pb)",
   "name": "Fan trouble (Indoor)",
   "page": 49,
   "meaning": "Fan trouble (Indoor)",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "4210",
   "codes": [
    "4210",
    "UP"
   ],
   "kind": "Check code (UP)",
   "name": "Compressor overcurrent interruption",
   "page": 66,
   "meaning": "If overcurrent of DC bus or compressor is detected after 30 seconds since the compressor starts operating.",
   "causes": [
    "Closed outdoor stop valve",
    "Decrease of power supply voltage",
    "Looseness, disconnection, or wrong phase of compressor wiring connection",
    "Model selection error on indoor controller board or outdoor multi controller circuit board",
    "Defective compressor",
    "Defective outdoor power circuit board",
    "Defective outdoor multi controller circuit board",
    "Malfunction of indoor/outdoor unit fan",
    "Short-cycle of indoor/outdoor unit"
   ],
   "checks": [
    "Chart 1 of 2 (page 66):",
    "1. Check the outdoor stop valve. Is the stop valve (liquid/gas) fully open? No: Open the stop valve (liquid/gas) fully.",
    "2. Yes: Check whether the power supply voltage is normal or not. Is the power supply voltage normal? No: Check the looseness, disconnection, or breakage of compressor wiring. Ensure power supply from the facility. (Check for power supply open phase.)",
    "3. Yes: Check if the model selection switch is set correctly on the indoor controller board or outdoor multi controller circuit board. Are they set properly? No: Set the model selection correctly.",
    "4. Yes: Turn the power OFF to check for looseness, disconnection, or wrong phases of the compressor wiring. Continue to the next page.",
    "Chart 2 of 2 (page 67):",
    "5. Are they connected properly? No: Connect the compressor wiring (U, V and W phase) properly, then turn the power back ON.",
    "6. Yes: Check the operation of indoor/outdoor fan motors. Does it operate normally? No: Check the DC fan motor.",
    "7. Yes: Check for indoor/outdoor short-cycle. Are those units short-cycled? Yes (short-cycled): Remove factor(s) causing the short-cycle.",
    "8. No (no short-cycled): Disconnect the compressor wiring from the outdoor power circuit board, then check the voltage among each phases U, V and W during test run (SW7-1 ON). Make sure to perform a voltage check with the same performing frequencies. Are the voltage among the phases U-V, V-W and W-U different? No: Replace the compressor.",
    "9. Yes: Replace the outdoor multi controller circuit board. Does it operate normally? No: Replace the outdoor power circuit board.",
    "10. Yes: Complete."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "66",
   "section": "8-1-3"
  },
  {
   "code": "4220",
   "codes": [
    "4220",
    "U9"
   ],
   "kind": "Check code (U9)",
   "name": "Voltage shortage/Overvoltage/PAM error/L1 open phase/Primary current sensor error/Power synchronization signal error",
   "page": 68,
   "meaning": "If any of following symptoms are detected: Decrease of DC bus voltage to 200 V (V model), 350 V (Y model). Increase of DC bus voltage to 400 V (V model), 760 V (Y model). DC bus voltage stays at 310 V or less for consecutive 30 seconds when the operational frequency is over 20 Hz. When any of following conditions is satisfied while the detections value of primary current is 0.1 A or less: 1. The operational frequency is 40 Hz or more. 2. The compressor current is 6 A or more. V model: single phase model. Y model: three phase four wire model.",
   "causes": [
    "Decrease/increase of power supply voltage",
    "L1 open-phase (Y model only)",
    "Primary current sensor failure",
    "Disconnection of compressor wiring",
    "Malfunction of 52C relay",
    "Defective outdoor power circuit board",
    "Malfunction of 52C relay driving circuit on outdoor multi controller circuit board",
    "Disconnection of CN5 (Y model only)",
    "Disconnection of CN2",
    "Malfunction of primary current detecting circuit on outdoor power circuit board",
    "Malfunction of resistor connected to 52C relay on outdoor power circuit board (Y model only)"
   ],
   "checks": [],
   "note": "Follow the flowchart on page 68 (printed 68), chart 1 of 2, and page 69 (printed 69), chart 2 of 2. The sub codes are displayed by an operation of SW1 on the outdoor controller board.",
   "pageLabel": "68",
   "section": "8-1-3"
  },
  {
   "code": "4230",
   "codes": [
    "4230",
    "U5"
   ],
   "kind": "Check code (U5)",
   "name": "Heat sink temperature trouble",
   "page": 70,
   "meaning": "If TH8 detects a temperature outside the specified range during compressor operation. TH8: Thermistor <Heat sink>.",
   "causes": [
    "Blocked outdoor fan",
    "Malfunction of outdoor fan motor",
    "Blocked airflow path",
    "Rise of ambient temperature",
    "Characteristic defect of thermistor",
    "Malfunction of input circuit on outdoor power board",
    "Malfunction of outdoor fan driving circuit"
   ],
   "checks": [
    "1. Is 5110 displayed when restarted? Yes: Refer to the diagnosis of check code 5110.",
    "2. No: Does the fan rotate during compressor operation? No: Refer to the diagnosis of check code 4400.",
    "3. Yes: Is there any obstacle which blocks airflow around the heat sink? Yes (air path blocked): Improve the airflow path.",
    "4. No (no obstacle): Check the wiring and connector connection TH8. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "5. No: Check the resistance of TH8. TH8 temp. - resistance characteristic: 32°F [0°C]: 180 kΩ; 77°F [25°C]: 50 kΩ; 122°F [50°C]: 17 kΩ; 158°F [70°C]: 8 kΩ; 194°F [90°C]: 4 kΩ. Is the resistance normal? No: Replace the thermistor (Defective thermistor).",
    "6. Yes: Replace the outdoor power board (Defective outdoor power board)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "70",
   "section": "8-1-3"
  },
  {
   "code": "4250",
   "codes": [
    "4250",
    "U6"
   ],
   "kind": "Check code (U6)",
   "name": "Power module trouble",
   "page": 71,
   "meaning": "If both of the following conditions have been satisfied: 1. Overcurrent of DC bus or compressor is detected during compressor operation. 2. Inverter power module is determined to be defected.",
   "causes": [
    "Short-circuit caused by looseness or disconnection of compressor wiring",
    "Defective compressor",
    "Defective outdoor power circuit board"
   ],
   "checks": [
    "1. Turn the power OFF to check for looseness or disconnection of the compressor wiring. Are they connected properly? No: Connect the compressor wiring (U, V and W phase) properly, then turn the power back ON.",
    "2. Yes: 1) Disconnect the compressor wiring (U-V-W phase). 2) Turn ON the SW7-1(*) on the outdoor multi controller circuit board. 3) Operate the unit. *SW7-1 ON: Ignore 5300 (UH) error.",
    "3. Is the check code <4250> still displayed? No: Replace the compressor (Defective compressor).",
    "4. Yes: Replace the outdoor power circuit board or the outdoor multi controller circuit board (Defective outdoor power circuit board)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "71",
   "section": "8-1-3"
  },
  {
   "code": "4400",
   "codes": [
    "4400",
    "U8"
   ],
   "kind": "Check code (U8)",
   "name": "Fan trouble (Outdoor)",
   "page": 72,
   "meaning": "If no rotational frequency is detected, or detected a value outside the specified range during fan motor operation.",
   "causes": [
    "Malfunction of fan motor",
    "Disconnection of CNF connector",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the fuse on the outdoor controller board. Has the fuse melted? Yes (Melted): Replace the outdoor controller board. Replace the defective fan motor.*",
    "2. No (Not melted): Check the fan motor connector (CNF1 and CNF2) for a disconnection or looseness. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of a breakage.",
    "3. No: 1) While the breaker is OFF, disconnect the compressor wirings (U/V/W) from the outdoor power circuit board. 2) While the breaker is OFF, disconnect the fan motor connector CNF1 and CNF2. 3) When 5 minutes have passed since turning ON the breaker, turn SW7-1 ON. 4) Check the voltage of the outdoor multi controller circuit board. Test points are: VDC approx. 310 to 350 V DC (fan connector 1-4); VCC approx. 15 V DC (fan connector 5-4); VCC approx. 0-6.5 V DC (fan connector 6-4).",
    "4. Is the voltage normal? No: Replace the outdoor controller board.",
    "5. Yes: Replace the defective fan motor.",
    "*For the detail, refer to \"Check method of DC fan motor (fan motor/outdoor multi controller circuit board)\" in chapter 8-7.",
    "Notes: Set SW7-1 OFF after the troubleshooting completes. The fan sometimes starts on-off cycle operation during low-load operation or cooling at low outside temperature on PUMY-(H)P36/48. It is not abnormal; the operation ensures reliability of the product."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "72",
   "section": "8-1-3"
  },
  {
   "code": "5101",
   "codes": [
    "5101",
    "U3"
   ],
   "kind": "Check code (U3), Detected in outdoor unit",
   "name": "Compressor temperature thermistor (TH4) open/short",
   "page": 73,
   "meaning": "If TH4 detects to be open/short. (The open/short detection is disabled for 10 minutes after compressor starts, during defrosting operation, or for 10 minutes after returning from the defrosting operation. The detection is also disabled when the outdoor temperature is 41°F [5°C] or less in cooling operation, and -4°F [-20°C] or less in heating.) Open: 37.4°F [3°C] or less. Short: 422.6°F [217°C] or more. TH4: Thermistor <Compressor>.",
   "causes": [
    "Disconnection or contact failure of connectors",
    "Characteristic defect of thermistor",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the wiring and connector connection of TH4. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Disconnect the connector to check the resistance of TH4 using a tester. Is the detected resistance normal? No: Replace the thermistor.",
    "3. Yes: Check the temperature of TH4. The detected temperature of TH4 can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit °F). Is the detected temperature normal? No: Replace the controller board (Malfunction of thermistor circuit).",
    "4. Yes: No abnormality (A connector contact failure is suspected)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards. The check code table on page 49 also lists 5101 for Air inlet thermistor (TH21) open/short.",
   "pageLabel": "73",
   "section": "8-1-3"
  },
  {
   "code": "5102",
   "codes": [
    "5102",
    "U4"
   ],
   "kind": "Check code (U4), Detected in outdoor unit",
   "name": "Suction pipe temperature thermistor (TH6) open/short",
   "page": 74,
   "meaning": "If TH6 detects to be open/short. (The open/short detection is disabled during 10 seconds to 10 minutes after compressor starts, during defrosting operation, or for 10 minutes after returning from the defrosting operation.) Open: -40°F [-40°C] or less. Short: 194°F [90°C] or more. TH6: Thermistor <Suction pipe>.",
   "causes": [
    "Disconnection or contact failure of connectors",
    "Characteristic defect of thermistor",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the wiring and connector connection of TH6. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Disconnect the connector to check the resistance of TH6 using a tester. Is the detected resistance normal? No: Replace the thermistor.",
    "3. Yes: Check the temperature of TH6. The detected temperature of TH6 can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit °F). Is the detected temperature normal? No: Replace the controller board (Malfunction of thermistor circuit).",
    "4. Yes: No abnormality (A connector contact failure is suspected)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards. The check code table on page 49 also lists 5102 for Liquid pipe temperature thermistor (TH22) open/short.",
   "pageLabel": "74",
   "section": "8-1-3"
  },
  {
   "code": "5103",
   "codes": [
    "5103",
    "U4"
   ],
   "kind": "Check code (U4)",
   "name": "Gas pipe temperature thermistor (TH23) open/short",
   "page": 49,
   "meaning": "Gas pipe temperature thermistor (TH23) open/short",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "5105",
   "codes": [
    "5105",
    "U4"
   ],
   "kind": "Check code (U4)",
   "name": "Outdoor liquid pipe temperature thermistor (TH3) open/short",
   "page": 75,
   "meaning": "If TH3 detects to be open/short. (The open/short detection is disabled during 10 seconds to 10 minutes after compressor starts, during defrosting operation, or for 10 minutes after returning from the defrosting operation.) Open: -40°F [-40°C] or less. Short: 194°F [90°C] or more. TH3: Thermistor <Outdoor liquid pipe>.",
   "causes": [
    "Disconnection or contact failure of connectors",
    "Characteristic defect of thermistor",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the wiring and connector connection of TH3. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Disconnect the connector to check the resistance of TH3 using a tester. Is the detected resistance normal? No: Replace the thermistor.",
    "3. Yes: Check the temperature of TH3. The detected temperature of TH3 can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit °F). Is the detected temperature normal? No: Replace the controller board (Malfunction of thermistor circuit).",
    "4. Yes: No abnormality (A connector contact failure is suspected)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "75",
   "section": "8-1-3"
  },
  {
   "code": "5106",
   "codes": [
    "5106",
    "U4"
   ],
   "kind": "Check code (U4)",
   "name": "Ambient temperature thermistor (TH7) open/short",
   "page": 76,
   "meaning": "If TH7 detects to be open/short. Open: -40°F [-40°C] or less. Short: 194°F [90°C] or more. TH7: Thermistor <Ambient>.",
   "causes": [
    "Disconnection or contact failure of connectors",
    "Characteristic defect of thermistor",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the wiring and connector connection of TH7. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Disconnect the connector to check the resistance of TH7 using a tester. Is the detected resistance normal? No: Replace the thermistor.",
    "3. Yes: Check the temperature of TH7. The detected temperature of TH7 can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit °F). Is the detected temperature normal? No: Replace the controller board (Malfunction of thermistor circuit).",
    "4. Yes: No abnormality (A connector contact failure is suspected)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "76",
   "section": "8-1-3"
  },
  {
   "code": "5109",
   "codes": [
    "5109",
    "U4"
   ],
   "kind": "Check code (U4)",
   "name": "HIC pipe temperature thermistor (TH2) open/short",
   "page": 77,
   "meaning": "If TH2 detects to be open/short. Open: -40°F [-40°C] or less. Short: 194°F [90°C] or more. TH2: Thermistor <HIC pipe>.",
   "causes": [
    "Disconnection or contact failure of connectors",
    "Characteristic defect of thermistor",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Check the wiring and connector connection of TH2. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Disconnect the connector to check the resistance of TH2 using a tester. Is the detected resistance normal? No: Replace the thermistor.",
    "3. Yes: Check the temperature of TH2. The detected temperature of TH2 can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit °F). Is the detected temperature normal? No: Replace the controller board (Malfunction of thermistor circuit).",
    "4. Yes: No abnormality (A connector contact failure is suspected)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "77",
   "section": "8-1-3"
  },
  {
   "code": "5110",
   "codes": [
    "5110",
    "U4"
   ],
   "kind": "Check code (U4)",
   "name": "Heat sink temperature thermistor (TH8) open/short",
   "page": 78,
   "meaning": "If TH8 detects to be open/short. Open: -31.2°F [-35.1°C] or less. Short: 338.5°F [170.3°C] or more. TH8: Thermistor <Heat sink>.",
   "causes": [
    "Disconnection or contact failure of connectors",
    "Characteristic defect of thermistor",
    "Defective outdoor controller board"
   ],
   "checks": [
    "1. Is it a model with internal thermistor? Yes: go to step 4 (Check the temperature of TH8). No: go to step 2.",
    "2. Check the wiring and connector connection of TH8. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "3. No: Disconnect the connector to check the resistance of TH8 using a tester. Is the detected resistance normal? No: Replace the thermistor.",
    "4. Yes: Check the temperature of TH8. The detected temperature of TH8 can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit °F). Is the detected temperature normal? No: Replace the controller board (Malfunction of thermistor circuit).",
    "5. Yes: No abnormality (A connector contact failure is suspected)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "78",
   "section": "8-1-3"
  },
  {
   "code": "5201",
   "codes": [
    "5201",
    "F5"
   ],
   "kind": "Check code (F5)",
   "name": "High pressure sensor (63HS) trouble",
   "page": 79,
   "meaning": "When the detected pressure in the high pressure sensor is 14 PSIG or less during operation, the compressor stops operation and enters into an anti-restart mode for 3 minutes. When the detected pressure is 14 PSIG or less immediately before restarting, the compressor falls into an abnormal stop with a check code <5201>. For 3 minutes after compressor restarting, during defrosting operation, and for 3 minutes after returning from defrosting operation, above mentioned symptoms are not determined as abnormal.",
   "causes": [
    "Defective high pressure sensor",
    "Decrease of internal pressure caused by gas leakage",
    "Disconnection or contact failure of connector",
    "Malfunction of input circuit on outdoor controller board"
   ],
   "checks": [
    "63HS: High pressure sensor",
    "1. Check the wiring and connector connection. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Check the internal pressure of the refrigerant circuit. Is the detected internal pressure normal? No: Check the refrigerant circuit, and recharge refrigerant after repairing the leakage.",
    "3. Yes: Check the detected pressure in 63HS(*), then compare it with the internal pressure. The detected pressure in 63HS can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit PSIG). *For the pressure, refer to \"8-8. HOW TO CHECK THE COMPONENTS\".",
    "4. Is the detected pressure normal? No: Replace the 63HS.",
    "5. Yes: Replace the outdoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "79",
   "section": "8-1-3"
  },
  {
   "code": "5202",
   "codes": [
    "5202",
    "F3"
   ],
   "kind": "Check code (F3)",
   "name": "Low pressure sensor (63LS) trouble",
   "page": 80,
   "meaning": "When the detected pressure in the low pressure sensor is -33 PSIG or less, or 329 PSIG or more during operation, the compressor stops operation with a check code <5202>. For 3 minutes after compressor restarting, during defrosting operation, and for 3 minutes after returning from defrosting operation, above mentioned symptoms are not determined as abnormal.",
   "causes": [
    "Defective low pressure sensor",
    "Decrease of internal pressure caused by gas leakage",
    "Disconnection or contact failure of connector",
    "Malfunction of input circuit on outdoor controller board"
   ],
   "checks": [
    "63LS: Low pressure sensor",
    "1. Check the wiring and connector connection. Is there any abnormality such as disconnection, looseness or breakage? Yes: Connect the wiring/connector properly. Replace it in case of breakage.",
    "2. No: Check the internal pressure of the refrigerant circuit. Is the detected internal pressure normal? No: Check the refrigerant circuit, and refill refrigerant after repairing the leakage.",
    "3. Yes: Check the detected pressure in 63LS, then compare it with the internal pressure. The detected pressure in 63LS can be displayed by an operation of SW1 on the outdoor controller board (display on LED1, 2, unit PSIG).",
    "4. Is the detected pressure normal? No: Replace the 63LS.",
    "5. Yes: Replace the outdoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "80",
   "section": "8-1-3"
  },
  {
   "code": "5300",
   "codes": [
    "5300",
    "UH"
   ],
   "kind": "Check code (UH)",
   "name": "Primary current error",
   "page": 81,
   "meaning": "If any of the following conditions is detected: 1. Primary current sensor detects any of the following conditions (single phase unit only): 10 consecutive-second detection 34 A; One-time detection 38 A. 2. Secondary current sensor detects 25 A or more. 3. Secondary current sensor detects 1.0 A or less.",
   "causes": [
    "Decrease/trouble of power supply voltage",
    "Disconnection of compressor wiring",
    "Current sensor trouble on outdoor power circuit board",
    "Wiring through current sensor (penetration type) is not done."
   ],
   "checks": [
    "1. Check the power specification of the outdoor unit. Is the power supply single phase? No (Three-phase): go to step 3.",
    "2. Yes (Single-phase): Does it satisfy the condition 1? No: The power supply voltage might be decreased or abnormal. Check the power supply facility.",
    "3. Yes, or three-phase: Check the value on the secondary current sensor during the error. The secondary current sensor value during the error can be displayed by an operation of SW1 on the outdoor multi controller circuit board (display on LED1, 2, unit Arms). Does it satisfy the condition 2 or 3? Yes: Check the compressor wiring. Is there any abnormality such as disconnection, looseness, or breakage? Yes: Connect the compressor wiring properly. No: Replace the outdoor power circuit board (Malfunction of current sensor circuit).",
    "4. Does it satisfy the condition 2 or 3? No: Replace the outdoor power circuit board (Malfunction of current sensor circuit)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "81",
   "section": "8-1-3"
  },
  {
   "code": "5701",
   "codes": [
    "5701",
    "P4"
   ],
   "kind": "Check code (P4)",
   "name": "Contact failure of drain float switch",
   "page": 49,
   "meaning": "Contact failure of drain float switch",
   "causes": [],
   "checks": [],
   "note": "Listed in the check code table on page 49 (printed 49). Refer to the service manual of indoor unit or remote controller for the detail of error detected in indoor unit or remote controller.",
   "pageLabel": "49",
   "section": "8-1-2"
  },
  {
   "code": "6600",
   "codes": [
    "6600",
    "A0"
   ],
   "kind": "Check code (A0)",
   "name": "Duplex address error",
   "page": 82,
   "meaning": "If 2 or more units with the same address are existing.",
   "causes": [
    "There are 2 units or more with the same address in their controller among outdoor unit, indoor unit, Fresh Master, Lossnay or remote controller",
    "Noise interference on indoor/outdoor connectors"
   ],
   "checks": [
    "1. Search for a unit with the same address as the source of abnormality. Is there any unit with the same address? Yes: Correct the address, and turn the power OFF of indoor/outdoor unit, Fresh Master or Lossnay simultaneously for 2 minutes or more, then turn the power back ON.",
    "2. No: Turn the power back ON. Does it operate normally? No: Malfunction of sending/receiving circuit on indoor/outdoor unit is suspected.",
    "3. Yes: There is no abnormality on the AC unit. It might be caused by an external noise, so check the transmission line to remove the factor(s)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "82",
   "section": "8-1-3"
  },
  {
   "code": "6602",
   "codes": [
    "6602",
    "A2"
   ],
   "kind": "Check code (A2)",
   "name": "Transmission processor hardware error",
   "page": 83,
   "meaning": "If the transmission line shows \"1\" although the transmission processor transmitted \"0\".",
   "causes": [
    "A transmitting data collision occurred because of a wiring work or polarity change has performed while the power is ON on either of the indoor/outdoor unit, Fresh Master or Lossnay",
    "Malfunction of transmitting circuit on transmission processor",
    "Noise interference on indoor/outdoor connectors"
   ],
   "checks": [
    "1. A wiring work was performed while the power OFF? No: If the wiring work was performed while the power ON, turn the power OFF of indoor/outdoor unit, Fresh Master or Lossnay simultaneously for 2 minutes or more, then turn the power back ON.",
    "2. Yes: Turn the power back ON. Does it operate normally? No: Replace the indoor/outdoor controller board.",
    "3. Yes: There is no abnormality on the AC unit. It might be caused by an external noise, so check the transmission line to remove the factor(s)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "83",
   "section": "8-1-3"
  },
  {
   "code": "6603",
   "codes": [
    "6603",
    "A3"
   ],
   "kind": "Check code (A3)",
   "name": "Transmission bus BUSY error",
   "page": 84,
   "meaning": "An abnormality when no transmission status caused by transmitting data collision continues for 8 to 10 minutes. An abnormality when data cannot be output on the transmission line consecutively because of noise etc. for 8 to 10 minutes.",
   "causes": [
    "The transmission processor is unable to transmit due to a short-cycle voltage such as noise is mixed on the transmission line.",
    "The transmission processor is unable to transmit due to an increase of transmission data amount caused by a miswiring of the terminal block (transmission line) (TB3) and the terminal block (centralized control line) (TB7) on the outdoor unit.",
    "The share on transmission line becomes high due to a mixed transmission caused by a malfunction of repeater on the outdoor unit, which is a function to connect/disconnect transmission from/to control system and centralized control system."
   ],
   "checks": [
    "1. Check whether the transmission line to the indoor unit, Fresh Master, Lossnay or remote controller is miswired to the terminal block (TB7) on outdoor unit or not. Is the transmission line miswired? Yes (miswired): Correct the wiring, then turn the power back ON.",
    "2. No (Not miswired): Check whether the transmission line with the other refrigerant system of the indoor unit, Fresh Master or Lossnay is miswired to the terminal block (TB3) on outdoor unit or not. Is the transmission line miswired? Yes (miswired): Correct the wiring, then turn the power back ON.",
    "3. No (Not miswired): Turn the power back ON. Does it operate normally? No: Replace the indoor/outdoor controller board.",
    "4. Yes: There is no abnormality on the AC unit. It might be caused by an external noise, so check the transmission line to remove the factor(s)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "84",
   "section": "8-1-3"
  },
  {
   "code": "6606",
   "codes": [
    "6606",
    "A6"
   ],
   "kind": "Check code (A6)",
   "name": "Signal communication error with transmission processor",
   "page": 85,
   "meaning": "If the data of unit/transmission processor were not normally transmitted. If the address transmission from the unit processor was not normally transmitted.",
   "causes": [
    "Accidental disturbance such as noise or lightning surge",
    "Hardware malfunction of transmission processor"
   ],
   "checks": [
    "1. Turn the power OFF of indoor/outdoor unit, Fresh Master, Lossnay and remote controller simultaneously for 2 minutes or more, then turn the power back ON.",
    "2. Does it operate normally? No: Replace the controller (Defect of error source controller).",
    "3. Yes: There is no abnormality on the AC unit. It might be caused by an external noise, so check the transmission line to remove the factor(s)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "85",
   "section": "8-1-3"
  },
  {
   "code": "6607",
   "codes": [
    "6607",
    "A7"
   ],
   "kind": "Check code (A7)",
   "name": "No ACK error",
   "page": 86,
   "meaning": "Represents a common error detection. An abnormality detected by the sending side controller when receiving no ACK from the receiving side, though signal was once sent. The sending side searches the error in 30 seconds interval for 6 times continuously. The manual lists the detection and causes by where the cause of the displayed address and attribute is: outdoor unit side, indoor unit side, remote controller side (pages 86 and 87), Fresh Master side, Lossnay side, and when the controller of the displayed address and attribute is not recognized (page 87).",
   "causes": [
    "The previous address unit does not exist since the address switch was changed while in electric continuity status.",
    "Decline of transmission voltage/signal caused by tolerance over on transmission line. At the furthest end: 656 ft [200 m]. On remote controller line: 39 ft [12 m].",
    "Decline of transmission voltage/signal due to unmatched transmission line types. Types for shield line: CVVS, CPEVS, or MVVS. Line diameter: AWG 16 [1.25 mm²].",
    "Decline of transmission voltage/signal due to excessive number of connected units",
    "Malfunction due to accidental disturbance such as noise or lightning surge",
    "Defect of error source controller",
    "Contact failure of indoor/outdoor unit transmission line",
    "Disconnection of transmission connector (CN2M) on indoor unit",
    "Malfunction of sending/receiving circuit on indoor/outdoor unit",
    "Disconnection of the connectors on the circuit board",
    "While operating with multi refrigerant system indoor units, an abnormality is detected when the indoor unit transmit signal to the remote controller during the other refrigerant-system outdoor unit is turned OFF, or within 2 minutes after it turned back ON.",
    "Contact failure of indoor unit or remote controller transmission line",
    "Malfunction of sending/receiving circuit on indoor unit or remote controller",
    "While the indoor unit is operating with multi refrigerant system Fresh Master, an abnormality is detected when the indoor unit transmits signal to the remote controller while the outdoor unit with the same refrigerant system as the Fresh Master is turned OFF, or within 2 minutes after it turned back ON.",
    "Contact failure of indoor unit or Fresh Master transmission line",
    "Disconnection of transmission connector (CN2M) on indoor unit or Fresh Master",
    "Malfunction of sending/receiving circuit on indoor unit or Fresh Master",
    "An abnormality is detected when the indoor unit transmits signal to Lossnay while the Lossnay is turned OFF.",
    "While the indoor unit is operating with the other refrigerant Lossnay, an abnormality is detected when the indoor unit transmits signal to the Lossnay while the outdoor unit with the same refrigerant system as the Lossnay is turned OFF, or within 2 minutes after it turned back ON.",
    "Contact failure of indoor unit or Lossnay transmission line",
    "Malfunction of sending/receiving circuit on indoor unit or Lossnay",
    "An abnormality detected at transmitting from the indoor unit since the Fresh Master/Lossnay address are changed after synchronized setting of Fresh Master/Lossnay by the remote controller."
   ],
   "checks": [],
   "note": "Follow the flowchart on page 88 (printed 88), chart 3 of 4, and page 89 (printed 89), chart 4 of 4. Note: When the address of the outdoor unit is displayed as abnormal, the outdoor circuit board may be faulty. If the unit is not restored after conducting the following procedure, check the outdoor circuit board.",
   "pageLabel": "86",
   "section": "8-1-3"
  },
  {
   "code": "6608",
   "codes": [
    "6608",
    "A8"
   ],
   "kind": "Check code (A8)",
   "name": "No response frame error",
   "page": 90,
   "meaning": "If receiving no response command while already received ACK. The sending side searches the error in 30 seconds interval for 6 times continuously.",
   "causes": [
    "Continuous failure of transmission due to noise etc",
    "Decline of transmission voltage/signal caused by tolerance over on transmission line. At the furthest end: 656 ft [200 m]. On remote controller line: 39 ft [12 m].",
    "Decline of transmission voltage/signal due to unmatched transmission line types. Types for shield line: CVVS, CPEVS, or MVVS. Line diameter: AWG 16 [1.25 mm²].",
    "Accidental malfunction of error source controller"
   ],
   "checks": [
    "1. Turn the power OFF of indoor/outdoor unit, Fresh Master, Lossnay and remote controller simultaneously for 2 minutes or more, then turn the power back ON. Does it operate normally? No: Replace the controller board (Defect of the controller which the displayed address/attribute belong to).",
    "2. Yes: Check the transmission line for a disconnection and looseness (on the terminal board and connector). The transmission line is connected properly? No: Connect the transmission line properly.",
    "3. Yes: Check the transmission line whether it exceeds the tolerance(*) or not. *For the tolerance, refer to the Installation Manual. It is not exceeding the tolerance? No: Correct it within the tolerance.",
    "4. Yes: Check whether the correct kind of transmission line is used or not. Is correct kind of transmission line used? No: Replace it with the correct kind of transmission line.",
    "5. Yes: There is no abnormality on the AC unit. Check the transmission line for transmission wave and noise."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "90",
   "section": "8-1-3"
  },
  {
   "code": "6831, 6834",
   "codes": [
    "6831",
    "6834",
    "E0",
    "E4"
   ],
   "kind": "Check code (E0/E4)",
   "name": "MA communication receive error",
   "page": 91,
   "meaning": "Detected in remote controller or indoor unit: When the main or sub remote controller cannot receive signal from indoor unit which has the \"0\" address. When the sub remote controller cannot receive signal. When the indoor controller board cannot receive signal from remote controller or another indoor unit. When the indoor controller board cannot receive signal.",
   "causes": [
    "Contact failure of remote controller wirings",
    "Irregular Wiring (A wiring length, number of connecting remote controllers or indoor units, or a wiring thickness does not meet the conditions specified in the chapter \"Electrical Work\" in the indoor unit Installation Manual.)",
    "Malfunction of the remote controller sending/receiving circuit on indoor unit with the LED2 is blinking.",
    "Malfunction of the remote controller sending/receiving circuit",
    "Remote controller transmitting error caused by noise interference"
   ],
   "checks": [
    "Chart 1 of 2 (page 91):",
    "1. Disconnect and reconnect the connector CN3A, then turn the power back ON. Is the check code <6831> or <6834> still displayed? No: No abnormality. A connector or wiring contact failure is suspected.",
    "2. Yes: Check the remote controller for main-sub setting. Is there only 1 remote controller set as the main controller? No: Set one remote controller to main remote controller, and the other to sub.",
    "3. Yes: Conduct the Remote Controller Diagnosis 2 or more times. Note: It takes 6 seconds at maximum until the result is displayed. Is \"OK\" displayed on all remote controllers?",
    "4. No: Is \"NG\" displayed? Yes: Replace the remote controller.",
    "5. No (NG not displayed): Turn the power back ON. Is \"6832\" or \"ERC\" displayed? Yes: No abnormality. It might be caused by an external noise, so check the transmission line. No: Replace the remote controller.",
    "6. Yes (OK on all): Does \"Please Wait\" disappear within 6 minutes? No: Replace the indoor controller board with the LED2 is blinking.",
    "7. Yes: Continue to the next page. Chart 2 of 2 (page 92): Refer to the chapter \"Electrical Work\". Is the wiring connected properly, meeting the condition? No: Connect the wiring properly as specified in the chapter \"Electrical Work\" in the indoor unit Installation Manual.",
    "8. Yes: No abnormality. It might be caused by an external noise, so check the transmission line to remove the factor(s)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "91",
   "section": "8-1-3"
  },
  {
   "code": "6832, 6833",
   "codes": [
    "6832",
    "6833",
    "E3",
    "E5"
   ],
   "kind": "Check code (E3/E5)",
   "name": "MA communication send error",
   "page": 93,
   "meaning": "Detected in remote controller or indoor unit.",
   "causes": [
    "There are 2 remote controllers set as main.",
    "Malfunction of remote controller sending/receiving circuit",
    "Malfunction of sending/receiving circuit on indoor controller board",
    "Remote controller transmitting error caused by noise interference"
   ],
   "checks": [
    "Chart 1 of 2 (page 93):",
    "1. Disconnect and reconnect the connector CN3A, then turn the power back ON. Is the check code <6832> or <6833> still displayed? No: No abnormality. A connector or wiring contact failure is suspected.",
    "2. Yes: Check the remote controller for main-sub setting. Is there only 1 remote controller set as the main controller? No: Set one remote controller to main remote controller, and the other to sub.",
    "3. Yes: Conduct the Remote Controller Diagnosis more than 2 times. Note: It takes 6 seconds at maximum until the result is displayed. Is \"OK\" displayed on all remote controllers?",
    "4. No: Is \"NG\" displayed? Yes: Replace the remote controller.",
    "5. No (NG not displayed): Turn the power back ON. Is \"6832\" or \"ERC\" displayed? Yes: No abnormality. It might be caused by an external noise, so check the transmission line. No: Replace the remote controller.",
    "6. Yes (OK on all): Does \"Please Wait\" disappear within 6 minutes? No: Replace the indoor controller board with the LED2 is blinking.",
    "7. Yes: Continue to the next page. Chart 2 of 2 (page 94): Refer to the chapter \"Electrical Work\". Is the wiring connected properly, meeting the condition? No: Connect the wiring properly as specified in the chapter \"Electrical Work\" in the indoor unit Installation Manual.",
    "8. Yes: No abnormality. It might be caused by an external noise, so check the transmission line to remove the factor(s)."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "93",
   "section": "8-1-3"
  },
  {
   "code": "7100",
   "codes": [
    "7100",
    "EF"
   ],
   "kind": "Check code (EF)",
   "name": "Total capacity error",
   "page": 95,
   "meaning": "When the total capacity of connected indoor units exceeds the specified capacity (130% of the outdoor unit capacity), a check code <7100> is displayed.",
   "causes": [
    "The total capacity of connected indoor units exceeds the specified capacity. P36, HP36: up to code 32. P48, HP48: up to code 43. P60: up to code 56.",
    "The model name code of the outdoor unit is registered wrongly."
   ],
   "checks": [
    "1. Check the total capacity of connected indoor units. Is the total under 130% of outdoor unit capacity? No: Correct it so that the total capacity of connected indoor units is under 130% of the outdoor unit capacity.",
    "2. Yes: Check the capacity code switch (SW2 on the indoor controller board) on the connected indoor unit. Is it set properly? No: Set the switch properly.",
    "3. Yes: Check the model selection switch (SW4 on the outdoor controller board) of the outdoor unit. Is it set properly? No: Set the switch properly.",
    "4. Yes: Complete."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "95",
   "section": "8-1-3"
  },
  {
   "code": "7101",
   "codes": [
    "7101",
    "EF"
   ],
   "kind": "Check code (EF)",
   "name": "Capacity code error",
   "page": 96,
   "meaning": "When the capacity of connected indoor unit is over, check code <7101> is displayed.",
   "causes": [
    "The model name of connected indoor unit (model code) is read as incompatible.",
    "The connectable indoor units are: P36, P48, HP36, HP48 model: P04 to P54 model (code 2 to 28). P60 model: P04 to P72 model (code 2 to 40)."
   ],
   "checks": [
    "1. Check the model selection switch (SW4 on the indoor controller board) of the connected indoor unit. Is it set properly? No: Set the switch properly.",
    "2. Yes: The model code of the connected indoor unit can be displayed by an operation of SW1 on the outdoor unit."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "96",
   "section": "8-1-3"
  },
  {
   "code": "7102",
   "codes": [
    "7102",
    "EF"
   ],
   "kind": "Check code (EF)",
   "name": "Connecting excessive number of units",
   "page": 97,
   "meaning": "When the connected indoor units exceed the limit, a check code <7102> is displayed.",
   "causes": [
    "Connecting more indoor units than the limit. Abnormal if connecting status does not comply with the following limit:",
    "Connectable up to 11 units for P36 and HP36, 12 units for P48, HP48, P60",
    "Connect at least 1 indoor unit (Abnormal if connected none).",
    "Connectable only 1 ventilation unit"
   ],
   "checks": [
    "1. Check whether the connecting unit exceeds the limit or not. Does it exceed the limit? Yes: Connect less number of units than the limit.",
    "2. No: The model code of the connected indoor unit can be displayed by an operation of SW1 on the outdoor unit. Check if at least 1 indoor unit is connected. Is an indoor unit connected? No: Connect indoor unit.",
    "3. Yes: Check whether the M-NET line to the indoor unit is connected or not."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "97",
   "section": "8-1-3"
  },
  {
   "code": "7105",
   "codes": [
    "7105",
    "EF"
   ],
   "kind": "Check code (EF)",
   "name": "Address setting error",
   "page": 98,
   "meaning": "The address setting of outdoor unit is wrong.",
   "causes": [
    "Wrongly set address",
    "The outdoor unit is not set in 000, or in the range of 51 to 100."
   ],
   "checks": [
    "<Outdoor unit>",
    "1. Check whether the outdoor unit address is set in 000, or in the range of 51 to 100. Is the address setting correct? No: Set the address properly, then turn the power OFF of indoor/outdoor unit, and remote controller simultaneously for 2 minutes or more, and turn the power back ON.",
    "2. Yes: Replace the outdoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "98",
   "section": "8-1-3"
  },
  {
   "code": "7130",
   "codes": [
    "7130",
    "EF"
   ],
   "kind": "Check code (EF)",
   "name": "Incompatible unit combination error",
   "page": 99,
   "meaning": "When the connected indoor unit is not compatible with the outdoor unit, the outdoor unit detects the error at startup.",
   "causes": [
    "Connecting indoor unit(s) which is not authorized to connect to the outdoor unit."
   ],
   "checks": [
    "1. Refer to the service manual of the outdoor unit or the connected indoor unit for the authorized combination. Is the indoor unit authorized to connect with the outdoor unit? No: Replace the indoor unit(s) to the one that is compatible.",
    "2. Yes: Check whether the model selection switch is set correctly. Are they correct? No: Set the model selection switch correctly, then restart.",
    "3. Yes: Replace the outdoor controller board."
   ],
   "note": "Make sure to turn the power OFF before connecting/disconnecting any connectors, or replacing boards.",
   "pageLabel": "99",
   "section": "8-1-3"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
