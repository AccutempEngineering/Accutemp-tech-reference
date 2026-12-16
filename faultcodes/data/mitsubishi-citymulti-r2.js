/* Mitsubishi City Multi R2 (PURY) error codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "mitsubishi-citymulti-r2",
 "brand": "Mitsubishi Electric",
 "family": "City Multi R2 heat recovery VRF (PURY outdoor, BC controller, indoor)",
 "label": "Mitsubishi City Multi R2 (PURY)",
 "modelPrefixes": [
  "PURY"
 ],
 "modelNote": "R2 outdoor models start with PURY. Written for PURY-(E)P T(S)NU-A and Y(S)NU-A (US). Other City Multi generations can use different checks; use that model's service handbook on MyLinkDrive or call the office.",
 "source": {
  "name": "Mitsubishi Electric CITY MULTI PURY-(E)P T(S)NU-A / Y(S)NU-A Service Handbook, HWE1821E (MyLinkDrive)",
  "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10006%5CM_PURY-TNU_TSNU_YNU_YSNU-A_SERVICE_.pdf",
  "note": "Mitsubishi Electric MyLinkDrive (USA), the official Mitsubishi Electric Trane HVAC US document library. Page numbers are PDF pages; the printed page is shown as chapter 7 - N."
 },
 "refrigerant": true,
 "codeNote": "City Multi shows a 4-digit error code on the remote or centralized controller and on the outdoor unit LED. Inverter and sensor errors also show a detail code. Type the 4-digit code, or the code and detail code like 4250-104.",
 "entries": [
  {
   "code": "0403",
   "codes": [
    "0403"
   ],
   "kind": "Error",
   "name": "Serial communication error",
   "meaning": "Serial communication error between the control board and the INV board on the compressor, and between the control board and the Fan board Detail code 1: Between the control board and the INV board Detail code 5, 6: Between the control board and the Fan board",
   "causes": [],
   "checks": [
    "(1) Faulty wiring Check the following wiring connections.",
    "1) Between Control board and Fan board Control board FAN board CN4A CN80 CN4B CN80",
    "2) Between control board and INV board Control board INV board CN4 CN2",
    "3) Between power-supply board and INV board Power-supply board INV board CNINV CN19V",
    "4) Between power-supply board and Fan board Power-supply board FAN board CNFAN1 CN81 CNFAN2 CN81",
    "(2) PS board failure Replace the PS board if the LED on the INV board, Fan board, or control board is not lit.",
    "Using the detail codes, check the status of the LEDs on the circuit boards below.",
    "Detail code 1: LED on the INV board Detail code 5: LED on the right Fan board Detail code 6: LED on the left Fan board *When the power-supply board is normal, all LEDs will be lit.",
    "(3) INV board failure, Fan board failure and Control board failure If the problem persists after a power reset, replace the INV board, FAN board, or control board."
   ],
   "page": 225,
   "pageLabel": "chapter 7 - 8",
   "section": "7-2-1",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "0404",
   "codes": [
    "0404"
   ],
   "kind": "Error",
   "name": "Indoor unit control-related errors",
   "meaning": "Indoor controller board Abnormal if data cannot be read normally from the nonvolatile memory of the indoor controller board.",
   "causes": [],
   "checks": [
    "Replace indoor controller board.",
    "Error Code Definitions and Solutions: Codes [1000 - 1999]"
   ],
   "page": 226,
   "pageLabel": "chapter 7 - 9",
   "section": "7-2-2",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "1102",
   "codes": [
    "1102"
   ],
   "kind": "Error",
   "name": "Discharge temperature fault",
   "meaning": "1) If the discharge temperature of 120 °C [248°F] or more is detected during the operation (the first detection), the outdoor unit stops once, turns to anti-restart mode for 3 minutes, and restarts after 3 minutes automatically.",
   "causes": [
    "Gas leak, gas shortage",
    "Overload operation",
    "LEV failure on the indoor unit",
    "BC controller LEV malfunction Cooling only : LEV3 Cooling main : LEV1,3 Heating only or heating main : LEV3, 4 Defrost : LEV3, 4",
    "BC controller SVM1 and 2 malfunction → Cooling only or defrost",
    "BC controller SVA malfunction → Cooling only or cooling main",
    "BC controller SVB malfunction → Heating only or heating main",
    "Actuation failure in the four-way valve (21S4a, 21S4b, or 21S4c) or the expansion valve (LEV2a, LEV2b, or LEV2c) →heating only, heating main",
    "Port address setting error.",
    "Closed ball valve",
    "Outdoor fan (including fan parts) failure, motor failure, or fan controller malfunction Rise in discharge temp.",
    "Gas leak between low and high pressures (4-way valve failure, Compressor failure, Solenoid valve (SV1a) failure)",
    "Thermistor failure (TH4)",
    "Input circuit failure on the controller board thermistor"
   ],
   "checks": [
    "Refer to the following page(s). [6-3 Evaluating and Adjusting Refrigerant Charge]",
    "Check operating conditions and operation status of indoor/ outdoor units.",
    "Perform a heating operation and check the operation.",
    "Cooling: LEV on the indoor unit",
    "BC controller LEV1,3 SVM1,2 SVA,C Heating: LEV on the indoor unit BC controller LEV3, 4",
    "SVB SV4a, SV4b, SV4c, SV4d Refer to the following page(s). [8-8 Troubleshooting LEV",
    "Confirm the port address of the indoor unit.",
    "Confirm that the ball valve is fully open.",
    "Check the fan on the outdoor unit.",
    "Refer to the following page(s). [8-7 Troubleshooting Outdoor Unit Fan Problems]",
    "Perform a cooling or heating operation and check the operation.",
    "Refer to the following page(s). [7-7-2 Error Code [5103,5104,5105,5107,5115,5116,5117,5118]]",
    "Check the inlet air temperature on the LED monitor."
   ],
   "page": 227,
   "pageLabel": "chapter 7 - 10",
   "section": "7-3-1",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "1301",
   "codes": [
    "1301"
   ],
   "kind": "Error",
   "name": "Low pressure fault",
   "meaning": "When starting the compressor from Stop Mode for the first time if low pressure reads 0.098MPa [14psi] immediately before start-up, the operation immediately stops.",
   "causes": [
    "Inner pressure drop due to a leakage. Refer to Pressure",
    "Low pressure sensor failure",
    "Short-circuited pressure sensor cable due to torn outer rubber",
    "A pin on the male connector is missing.",
    "Disconnected wire",
    "Failure of the low pressure input circuit on the controller board hen a shut-off valve is installed as a safety measure, closing of the"
   ],
   "checks": [],
   "page": 228,
   "pageLabel": "chapter 7 - 11",
   "section": "7-3-2",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "1302",
   "codes": [
    "1302"
   ],
   "kind": "Error, during operation",
   "name": "High pressure fault 1 (Outdoor unit)",
   "meaning": "1) If the pressure of 3.78MPa [548psi] or higher is detected by the pressure sensor during operation (the first detection), the outdoor stops once, turns to antirestart mode for 3 minutes, and restarts after 3 minutes automatically.",
   "causes": [
    "Indoor unit LEV actuation failure",
    "BC controller LEV malfunction Heating only or heating main: Indoor LEV 3, 4 Defrost: LEV3, 4",
    "BC controller SVM1 and 2 malfunction →Cooling only or defrost",
    "BC controller SVA and SVC malfunction →Cooling only or cooling main",
    "BC controller SVB malfunction →Heating only or heating main Solenoid valve actuation failure (SV4a, SV4b, SV4c, or SV4d) →Cooling only or cooling main",
    "Actuation failure in the four-way valve (21S4a, 21S4b, or 21S4c) or the expansion valve (LEV2a, LEV2b, LEV2c, or LEV2d) →Cooling-only or cooling-main",
    "Port address setting error.",
    "Refrigerant service valve actuation failure",
    "Short cycle on the indoor unit side",
    "Clogged filter on the indoor unit",
    "Reduced air flow due to dirty fan on the indoor unit fan",
    "Dirty heat exchanger of the indoor unit",
    "Indoor fan (including fan parts) failure or motor failure Items (7) through (12) above reduce the condensing capability of the unit, resulting in high-pressure rise during heating operation.",
    "Short cycle on the outdoor unit",
    "Dirty heat exchanger of the outdoor unit",
    "Outdoor fan (including fan parts) failure, motor failure, or fan controller malfunction Items (13) through (15) above reduce the condensing capability of the unit, resulting in high-pressure rise during cooling operation.",
    "Solenoid valve (SV1a) malfunction The by-pass valve (SV1a) can not control rise in high pressure.",
    "Thermistor failure (TH3, TH7)",
    "Pressure sensor failure",
    "Failure of the thermistor input circuit and pressure sensor input circuit on the controller board (TH3, TH7) Check the sensor temperature/pressure on monitor. on the pressure switch (63H1) or ly due to improper power-supply Refer to item (6) in section [6-1 Read be Run]."
   ],
   "checks": [
    "Perform a heating operation and check the operation.",
    "Cooling: Four-way valves (21S4a, 21S4b, and 21S4c) on the outdoor unit Expansion valves (LEV2a, 2b, 2c, and 2d)",
    "LEV on the indoor unit BC controller LEV1,3,",
    "SVM1,1b,2,2b, SVA Heating: LEV on the indoor unit",
    "BC controller LEV3, SVM2,2b, SV4a,SV4b, SV4c,SV4d",
    "Refer to the following page(s). [8-8 Troubleshooting LEV Problems]",
    "Confirm the port address of the indoor unit.",
    "Confirm that the refrigerant service valve is fully",
    "Check the indoor units for problems and correct",
    "Check the outdoor units for problems and correct them, if any.",
    "Check the fan on the outdoor unit.",
    "Refer to the following page(s). [8-7 Troubleshooting Outdoor Unit Fan Problems]",
    "Refer to the following page(s). [8-6 Troubleshooting Solenoid Valve Problems]",
    "Refer to the following page(s). [7-7-2 Error Code [5103,5104,5105,5107,5115,5116,5117,5118]]",
    "Refer to the following page(s). [8-5-1 Comparing the High-Pressure Sensor Measurement and Gauge Pressure]",
    "Check the sensor temperature/pressure on the LED monitor."
   ],
   "page": 229,
   "pageLabel": "chapter 7 - 12",
   "section": "7-3-3",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "1302",
   "codes": [
    "1302"
   ],
   "kind": "Error, at startup",
   "name": "High pressure fault 2 (Outdoor unit)",
   "meaning": "If the pressure of 0.098MPa [14psi] or lower is registered on the pressure sensor immediately before start-up, it will trigger an abnormal stop, and error code \"1302\" will be displayed.",
   "causes": [
    "Inner pressure drop due to a leakage.",
    "Pressure sensor failure",
    "Shorted-circuited pressure sensor cable due to torn outer rubber",
    "A pin on the male connector on the pressure sensor is missing or contact failure",
    "Disconnected pressure sensor cable",
    "Failure of the pressure sensor input circuit on the controller board",
    "Open phase in the power-supply due to improper power-supply wiring"
   ],
   "checks": [
    "Refer to the following page(s). [8-5-1 Comparing the High-Pressure Sensor Measurement and Gauge",
    "Refer to item (6) in section [6-1 Read before Test Run]."
   ],
   "page": 230,
   "pageLabel": "chapter 7 - 13",
   "section": "7-3-4",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "1500",
   "codes": [
    "1500"
   ],
   "kind": "Error",
   "name": "Refrigerant overcharge",
   "meaning": "An error can be detected by the shell bottom superheat (TH15 - Te).",
   "causes": [
    "Overcharged refrigerant",
    "Thermistor input circuit failure on",
    "Faulty mounting of thermistor (TH4, 7-4"
   ],
   "checks": [
    "Refer to the following page(s). [6-3 Evaluating and Adjusting Refrigerant Charge]",
    "TH15) Check the temperature and pressure readings on the thermistor that are displayed on the LED monitor.",
    "Error Code Definitions and Solutions: Codes [2000 - 2999]"
   ],
   "page": 230,
   "pageLabel": "chapter 7 - 13",
   "section": "7-3-5",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "2500",
   "codes": [
    "2500"
   ],
   "kind": "Error, Models with a drain sensor",
   "name": "Drain sensor submergence",
   "meaning": "1) If an immersion of the drain sensor in the water is detected while the unit is in any mode other than the Cool/Dry mode and when the drain pump goes from OFF to ON, this condition is considered preliminary water leakage. While this error is being detected, humidifier output cannot be turned on.",
   "causes": [
    "Drain water drainage problem Clogged drain pump Clogged drain piping Backflow of drain water from other units",
    "Adhesion of water drops to the drain sensor Trickling of water along the lead wire Rippling of drain water caused by filter clogging",
    "Failure of the relay circuit for the solenoid valve",
    "Indoor unit control board failure Drain sensor circuit failure"
   ],
   "checks": [
    "Check for proper drainage.",
    "1) Check for proper lead wire installation.",
    "2) Check for clogged filter.",
    "Replace the relay.",
    "If the above item checks out OK, replace the indoor unit control board."
   ],
   "page": 231,
   "pageLabel": "chapter 7 - 14",
   "section": "7-4-1",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "2500",
   "codes": [
    "2500"
   ],
   "kind": "Error, Models with a float switch",
   "name": "Drain sensor submergence",
   "meaning": "1) If an immersion of the float switch in the water is detected while the unit is in any mode other than the Cool/Dry mode and when the drain pump goes from OFF to ON, this condition is considered preliminary water leakage. While this error is being detected, humidifier output cannot be turned on.",
   "causes": [
    "Drain water drainage problem Clogged drain pump Clogged drain piping Backflow of drain water from other units",
    "Stuck float switch Check for slime in the moving parts of the float switch.",
    "Float switch failure"
   ],
   "checks": [
    "Check for proper drainage.",
    "Check for normal operation of the float switch.",
    "Check the resistance with the float switch turned on and turned off. vel sensor 6 minutes 15 15 15 seconds seconds seconds Submergence of Sensor in the air Submergence of the sensor the sensor Water leakage Within 1-hour period"
   ],
   "page": 232,
   "pageLabel": "chapter 7 - 15",
   "section": "7-4-2",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "2502",
   "codes": [
    "2502"
   ],
   "kind": "Error, Models with a drain sensor",
   "name": "Drain pump fault",
   "meaning": "1) Make the drain sensor thermistor self-heat by passing current through it. If the temperature rise is small, it is interpreted that the sensor is immersed in water. This condition is considered to be a preliminary error, and the unit goes into the 3-minute restart delay mode.",
   "causes": [
    "Drain pump failure",
    "Drain water drainage problem Clogged drain pump Clogged drain piping",
    "Adhesion of water drops to the drain sensor Trickling of water along the lead wire Rippling of drain water caused by filter clogging",
    "Indoor unit control board failure Drain pump drive circuit failure Drain heater output circuit failure",
    "Wrong dipswitch setting on the indoor unit controller board Dipswitch for the new indoor unit controller board was wrongly set to \"unit model without drain pump\" instead of \"unit model with drain pump\" when the board was replaced."
   ],
   "checks": [
    "Check for proper functioning of the drain pump.",
    "Check for proper drainage.",
    "1) Check for proper lead wire installation.",
    "2) Check for clogged filter.",
    "If the above item checks out OK, replace the indoor unit control board.",
    "Check for proper dipswitch model setting on the indoor unit controller board."
   ],
   "page": 233,
   "pageLabel": "chapter 7 - 16",
   "section": "7-4-3",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "2502",
   "codes": [
    "2502"
   ],
   "kind": "Error, Models with a float switch",
   "name": "Drain pump fault",
   "meaning": "",
   "causes": [
    "Drain pump failure",
    "Drain water drainage problem Clogged drain pump Clogged drain piping",
    "Stuck float switch Check for slime in the moving parts of the float switch.",
    "Float switch failure",
    "Indoor unit control board failure Drain pump drive circuit failure Float switch input circuit failure",
    "Wrong dipswitch setting on the indoor unit controller board Dipswitch for the new indoor unit controller board was wrongly set to \"unit model without drain pump\" instead of \"unit model with drain pump\" when the board was replaced."
   ],
   "checks": [
    "Check for proper functioning of the drain pump mechanism",
    "Check for proper drainage.",
    "Check for normal operation of the float switch.",
    "Check the resistance with the float switch turned on and turned off.",
    "Replace indoor unit control board.",
    "Check for proper dipswitch model setting on the indoor unit controller board."
   ],
   "page": 234,
   "pageLabel": "chapter 7 - 17",
   "section": "7-4-4",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "2503",
   "codes": [
    "2503"
   ],
   "kind": "Error",
   "name": "Drain sensor (Thd) fault",
   "meaning": "If the open or short circuit of the thermistor has been detected for 30 seconds, this condition is considered to be a preliminary error, and the unit goes into the 3-minute restart delay mode. If another episode of the above condition is detected during the preliminary error, this is considered a drain sensor error.(If the short or open circuit of the thermistor is no longer detected, normal operation will be restored in 3 minutes.) This error is detected when one of the following conditions are met. ∗During Cool/Dry operation ∗Liquid pipe temperature minus inlet temperature is equal to or smaller than -10°C [-18°F] (except during the defrost cycle) ∗When the liquid temperature thermistor or suction temperature thermistor or short or open circuited. ∗Drain pump is in operation. ∗One hour has elapsed since the drain sensor went off.",
   "causes": [
    "Faulty connector (CN31) insertion.",
    "Broken or semi-broken thermistor wire",
    "Thermistor failure",
    "Indoor unit control board (error detection circuit) failure"
   ],
   "checks": [
    "1) Check for connector connection failure.",
    "Reinsert the connector, restart the operation, and check for proper operation.",
    "2) Check for a broken thermistor wire.",
    "3) Check the resistance of the thermistor. 0°C[32 °F]:6.0 kΩ 10°C[50 °F]:3.9 kΩ 20°C[68°F]:2.6 kΩ 30°C[86°F]:1.8 kΩ 40°C[104 °F]:1.3 kΩ",
    "4) Replace the indoor unit control board if the problem recurs when the unit is operated with the No.-1 and No.-2 pins on the drain sensor connector (CN31) being short-circuited.",
    "If the above item checks out OK, there are no problems with the drain sensor.",
    "Turn off the power and turn it back on."
   ],
   "page": 235,
   "pageLabel": "chapter 7 - 18",
   "section": "7-4-5",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "2600",
   "codes": [
    "2600"
   ],
   "kind": "Error",
   "name": "Water leakage",
   "meaning": "",
   "causes": [],
   "checks": [
    "Check that water does not leak from the pipes in such as the humidifier."
   ],
   "page": 236,
   "pageLabel": "chapter 7 - 19",
   "section": "7-4-6"
  },
  {
   "code": "2601",
   "codes": [
    "2601"
   ],
   "kind": "Error",
   "name": "Water supply cutoff",
   "meaning": "",
   "causes": [
    "The water tank of the humidifier is empty.",
    "The solenoid valve for humidification is OFF.",
    "Disconnected float switch",
    "Poor operation of float switch",
    "Frozen water tank 7-5 Error"
   ],
   "checks": [
    "Check the amount of supply water.",
    "Check for the solenoid valve and for the connection.",
    "Check the connector.",
    "Check the connecting part.",
    "Check for the float switch.",
    "Turn off the power source of the water tank to defrost, and turn it on again.",
    "Code Definitions and Solutions: Codes [3000 - 3999]"
   ],
   "page": 236,
   "pageLabel": "chapter 7 - 19",
   "section": "7-4-7"
  },
  {
   "code": "3121",
   "codes": [
    "3121"
   ],
   "kind": "Error",
   "name": "Out-of-range outside air temperature",
   "meaning": "When the thermistor temperature of -33°C[-27°F] or below has continuously been detected for 3 minutes during heating operation (during compressor operation), the unit makes an error stop and \"3121\" appears on the display. (Use the OC thermistor temperature to determine when two outdoor units are in operation.) The compressor restarts when the thermistor temperature is -31°C[-24°F] or above (both OC and OS) during error stop. (The error display needs to be canceled by setting the remote controller.) Outdoor temperature error is canceled if the units stop during error stop. (The error display needs to be canceled by setting the remote controller.)",
   "causes": [
    "Thermistor failure",
    "Pinched lead wire",
    "Torn wire coating",
    "A pin on the male connector is missing or contact failure",
    "Disconnected wire",
    "Thermistor input circuit failure on the control board"
   ],
   "checks": [
    "Check thermistor resistance.",
    "Check for pinched lead wire.",
    "Check for wire coating.",
    "Check connector.",
    "Check for wire.",
    "Check the intake temperature of the sensor with the LED monitor.",
    "When the temperature is far different from the actual temperature, replace the control board.",
    "Open detection (0.4 k ) -40 C [ -40 F ] and below (130 k )"
   ],
   "page": 237,
   "pageLabel": "chapter 7 - 20",
   "section": "7-5-1",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "3511",
   "codes": [
    "3511"
   ],
   "kind": "Error",
   "name": "Refrigerant overcooling",
   "meaning": "1) If the condition \"THHS ≤ A*1 °C remains true for continuous 6 minutes and 30 seconds\" is met (for the first time) during operation, the outdoor unit will stop, go into the three-minute restart delay mode, and then automatically resume operation after three minutes have passed.",
   "causes": [
    "Outdoor unit LEV9 malfunction",
    "THHS failure",
    "Thermistor failure (TH7)",
    "Low-pressure sensor fault"
   ],
   "checks": [
    "Check the operation of unit in the Cooing or in the Heating mode.",
    "LEV9 Refer to [8-8 Troubleshooting LEV Problems].",
    "1) Check the IGBT on the INV board for proper mounting.",
    "2) Check the THHS sensor reading on the LED. → Replace the INV board if the THHS value is abnormal.",
    "Resistance value of the thermistor",
    "Refer to [8-5 Pressure Sensor Circuit Configuration and Troubleshooting Pressure Sensor Problems]"
   ],
   "page": 238,
   "pageLabel": "chapter 7 - 21",
   "section": "7-5-2",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "3512",
   "codes": [
    "3512"
   ],
   "kind": "Error",
   "name": "Cooling fan locking",
   "meaning": "The motor on the cooling fan locks during operation.",
   "causes": [
    "Locked cooling fan motor",
    "Cooling fan motor trouble",
    "Contact failure",
    "Circuit board fault ions: Codes [4000 - 4999]"
   ],
   "checks": [
    "Check the fan blades for objects obstructing the rotation of the cooling fan.",
    "Disconnect the wiring from the cooling fan motor, and check the insulation resistance and the coil resistance of the motor.",
    "Replace the motor if problems are found.",
    "Criteria for insulation failure: Insulation failure if below 1 MΩ Wire disconnection: Normal if coil resistance is between 56 and 65 Ω",
    "Check the wiring between CN101 and CN63PW.",
    "Check the wiring between CN24V and RY24V.",
    "Check the RY24V terminal block for problems.",
    "If no problems are found with the items above, replace the control board and the PS board."
   ],
   "page": 239,
   "pageLabel": "chapter 7 - 22",
   "section": "7-5-3"
  },
  {
   "code": "4102",
   "codes": [
    "4102"
   ],
   "kind": "Error",
   "name": "Open phase",
   "meaning": "An open phase of the power supply was detected at power on. The open phase of the power supply may not always be detected if a power voltage from another circuit is applied.",
   "causes": [
    "Power supply problem Open phase voltage of the power supply Power supply voltage drop",
    "Noise filter problem Coil problem Circuit board failure",
    "Wiring failure",
    "Blown fuse",
    "Control board failure"
   ],
   "checks": [
    "Check the input voltage to the power supply terminal block TB1. Possible open phase in the power-supply due to improper power-supply wiring. (Refer to item (6) in section [6-1 Read before Test Run].)",
    "Check the coil connections. Check for coil burnout.",
    "[TNU models]",
    "Check the wiring between CN13 on the noise filter and CNAC on the control board.",
    "Check the wiring between CN11 on the noise filter and CN110 on the control board.",
    "[YNU models]",
    "Confirm that the voltage at the control board connector CNAC is 190 V or above.",
    "If the voltage is below 190, check the wiring between each of the following.",
    "TB21/TB22/TB23 of the noise filter - CN2 of the noise filter Transformer Box - CNAC of the control board.",
    "[TNU models]",
    "Check that F001 on the control board is not blown. →If a blown fuse is found, check for a short-circuiting or earth fault of the actuator.",
    "Check noise filter fuses F001 and F002. →If a blown fuse is found, check for a short-circuiting or earth fault of the actuator.",
    "[YNU models]",
    "Check the fuse F001 on the control board and the fuses F4 and F5 next to the power-supply terminal block for a blown fuse. →If a blown fuse is found, check for a short-circuiting or earth fault of the actuator.",
    "Replace the control board if none of the above is causing the problem."
   ],
   "page": 240,
   "pageLabel": "chapter 7 - 23",
   "section": "7-6-1"
  },
  {
   "code": "4106",
   "codes": [
    "4106"
   ],
   "kind": "Error",
   "name": "<Transmission power supply fault Error detail code FF (Outdoor unit)>",
   "meaning": "Transmission power output failure",
   "causes": [],
   "checks": [
    "Check the transmission power supply circuit on all outdoor units in a given refrigerant circuit for problems. [8-11-2 Troubleshooting Problems with Outdoor Unit Transmission Power Supply Circuit] 1. Error code definition <Transmission power supply fault other than error detail code FF (Outdoor unit)> 2.Error definition and error detection method Transmission power reception failure 3.Cause One of the outdoor units stopped supplying power, but no other outdoor units start supplying power. 4.Check method and remedy Check the transmission power supply circuit on all outdoor units in a given refrigerant circuit for problems. [8-11-2 Troubleshooting Problems with Outdoor Unit Transmission Power Supply Circuit]"
   ],
   "page": 241,
   "pageLabel": "chapter 7 - 24",
   "section": "7-6-2"
  },
  {
   "code": "4109",
   "codes": [
    "4109"
   ],
   "kind": "Error",
   "name": "Indoor unit fan operation error",
   "meaning": "1) Connector CN28 has remained open-circuited for 100 consecutive secondsduring operation.",
   "causes": [
    "Auxiliary relay fault",
    "Connector (CN28) is disconnected.",
    "Blown fuse",
    "Motor error (thermistor error inside the motor)"
   ],
   "checks": [
    "The coil or the wiring of the auxiliary relay connected to CN28 is faulty.",
    "Check the connector for proper connection.",
    "Check the fuse on the control circuit board.",
    "Check the unit fan for proper operation in the test run mode.",
    "If no problems are found with items 1 through 3 above and the fan does not operate, replace the motor."
   ],
   "page": 241,
   "pageLabel": "chapter 7 - 24",
   "section": "7-6-3"
  },
  {
   "code": "4114",
   "codes": [
    "4114"
   ],
   "kind": "Error",
   "name": "Indoor unit fan motor error",
   "meaning": "When the fan motor output from the indoor unit circuit board is ON and when the rotation speed input from the fan motor cannot be detected for 30 seconds or more",
   "causes": [
    "Fan motor connector contact failure",
    "Contact failure of the relay connector for the fan motor",
    "Indoor unit circuit board failure",
    "Fan motor fault"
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
   "page": 242,
   "pageLabel": "chapter 7 - 25",
   "section": "7-6-4"
  },
  {
   "code": "4116",
   "codes": [
    "4116"
   ],
   "kind": "Error",
   "name": "RPM error/Motor error",
   "meaning": "LOSSNAY ∗The motor keep running even if the power is OFF. ∗The thermal overload relay is ON. (Only for the three-phase model) Indoor unit If detected less than 180rpm or more than 2000rpm, the indoor unit will restart and keep running for 3 minutes.If detected again, the display will appear.",
   "causes": [
    "Board failure",
    "Motor malfunction",
    "Solenoid switch malfunction"
   ],
   "checks": [
    "Replace the board.",
    "Check for the motor and the solenoid switch."
   ],
   "page": 242,
   "pageLabel": "chapter 7 - 25",
   "section": "7-6-5"
  },
  {
   "code": "4121",
   "codes": [
    "4121"
   ],
   "kind": "Error",
   "name": "Function setting error",
   "meaning": "",
   "causes": [
    "Dip switch setting error on the control board",
    "Connector connection error on the control board",
    "Control board failure"
   ],
   "checks": [
    "Check the SW6-1 setting on the control board",
    "Check that nothing is connected to the connector CNAF on the control board.",
    "Replace the control board if no problems are found with the two items above."
   ],
   "page": 242,
   "pageLabel": "chapter 7 - 25",
   "section": "7-6-6"
  },
  {
   "code": "4124",
   "codes": [
    "4124"
   ],
   "kind": "Error",
   "name": "Electric system not operate due to damper abnormality",
   "meaning": "When the damper is not located at the designated position.",
   "causes": [],
   "checks": [
    "When the damper is not located at the designated position.",
    "1) Check there is something that interferes the opening or closing movement of the damper.",
    "2) If damper does not open or close, turn OFF the power supply and measure the resistance of the damper lock motors (ML1, ML2) and the damper motor (MV2).",
    "The resistance value is normal each. →Replace the indoor electronic control P.C.",
    "The resistance value is not normal each. →Replace the motor that indicates the abnormal value.",
    "Part name Check method and criteria Figure Damper lock motor Measure the resistance between the terminals with a tester.",
    "Right(ML1) (Part temperature: 10°C ~ 30°C) Damper lock motor Color of the lead wire Normal RED Left(ML2) BRN-other one 235Ω~255Ω ROTOR YLW Measure the resistance between the terminals with a tester.",
    "BRN (Part temperature: 10°C ~ 30°C) Damper motor (MV2) Color of the lead wire Normal ORN GRN BRN-other one 282Ω~306Ω",
    "3) If damper opens or closes, measure the voltage between CN1X1 (+) and (-) and the voltage between CN1Y1 (+) and (-) during the damper open by pressing VANE CONTROL button.",
    "There is not 0V DC between CN1X1 (+) and (-). →Replace the damper limit switch (open) There is not 5V DC between CN1X1 (+) and (-). →Replace the damper limit switch (close)",
    "4) If damper opens or closes and voltages in 3) are normal, measure the voltage between CN1X1 (+) and (-) and the voltage between CN1Y1 (+) and (-) during the damper close by pressing VANE CONTROL button.",
    "There is not 5V DC between CN1X1 (+) and (-). →Replace the damper limit switch (open) There is not 0V DC between CN1X1 (+) and (-). →Replace the damper limit switch (close) There is 5V DC between CN1X1 (+) and (-) and 0V DC between CN1X1 (+) and (-). →Replace the indoor electronic control P.C.",
    "Indoor electronic control P.C. Board Fuse(F11) JR05 JR06 VARISTOR(NR11) IC101 CN1X1 CN1Y1 CN151 R111 C111 T11 CN152 CN211 CN212 Note: Refer also to the Service Handbook for the indoor units."
   ],
   "page": 243,
   "pageLabel": "chapter 7 - 26",
   "section": "7-6-7",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4220 detail 108",
   "codes": [
    "4220",
    "4220-108",
    "4225",
    "4225-108",
    "4226",
    "4226-108"
   ],
   "kind": "Error, YNU models",
   "name": "Abnormal bus voltage drop (Detail code 108) (YNU)",
   "meaning": "If Vdc 289V or less is detected during Inverter operation. (S/W detection)",
   "causes": [],
   "checks": [
    "(1) Power supply environment Check the power-supply wiring for an open phase. Refer to item (6) in section [6-1 Read before Test Run].",
    "Find out if there was a (momentary) power failure.",
    "Check whether the power voltage (Between L1 and L2, L2 and L3, and L1 and L3) is 414 V or less across all phases.",
    "(2) Voltage drop detected 4220 INV35Y, INV42Y, and INV37YC Check the voltage at relay connector RYPN while the inverter is stopped.",
    "If the voltage is 420 V or above, check the following items.",
    "1) Check the LED monitor to see if the bus voltage is above 289 V, and replace the inverter board if it is 289 V or below.",
    "2) Check the coil (L) connections and for broken wiring.",
    "3) Check the wiring connections between noise filter board and INV board.",
    "4) If the problem persists after reboot, replace the INV board.",
    "If the voltage is below 420 V, check the following items.",
    "1) Check the coil (L) connections and for broken wiring.",
    "2) Check the wiring connections between noise filter board and INV board and between INV board and R1 through R5.",
    "3) Check the in-rush current resistor. Refer to the following page(s). [8-10-14 Simple Check on Inverter Circuit Components]",
    "4) If the problem persists after reboot, replace the INV board.",
    "4225, 4226 Check the voltage at relay connector RYPN while the inverter is stopped. If the voltage is below 420 V, check the following items.",
    "1) Check for proper connections of noise filter coil and DC reactor, and for broken wiring.",
    "2) Check the wiring connections between INV board and FAN board.",
    "3) Check item for 4220 Replace the FAN board if no problems are found. Check the voltage at connector RYPN while the inverter is stopped. If the voltage is 420 V or above, check the following items.",
    "1) Check the state of the wiring connections between the INV board and the Fan board.",
    "2) Check contents 4220 Replace the Fan board if no problems are found.",
    "(3) Control board failure Check that 12VDC is applied to connector CN72 on the control board while the inverter is operating. If voltage is absent or the wrong voltage is applied, check the fuse F01. Replace the control board if no problems are found with the fuse.",
    "For inverter-related error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 244,
   "pageLabel": "chapter 7 - 27",
   "section": "7-6-8"
  },
  {
   "code": "4220 detail 108",
   "codes": [
    "4220",
    "4220-108",
    "4225",
    "4225-108",
    "4226",
    "4226-108"
   ],
   "kind": "Error, TNU models",
   "name": "Abnormal bus voltage drop (Detail code 108) (TNU)",
   "meaning": "If Vdc 160V or less is detected during Inverter operation. (S/W detection)",
   "causes": [],
   "checks": [
    "(1) Power supply environment Check the power-supply wiring for an open phase. Refer to item (6) in section [6-1 Read before Test Run].",
    "Find out if there was a (momentary) power failure.",
    "Check whether the power voltage (Between L1 and L2, L2 and L3, and L1 and L3) is 188 V or less across all phases.",
    "(2) Voltage drop detected 4220 INV39C Check the voltage at relay connector RYPN while the inverter is stopped.",
    "If the voltage is 253 V or above, check the following items.",
    "1) Check the LED monitor to see if the bus voltage is above 160 V, and replace the inverter board if it is 160 V or below.",
    "2) Check the coil (L) connections and for broken wiring.",
    "3) Check the wiring connections between noise filter board and INV board.",
    "4) If the problem persists after reboot, replace the INV board.",
    "If the voltage is below 253 V, check the following items.",
    "1) Check the coil (L) connections and for broken wiring.",
    "2) Check the wiring connections between noise filter board and INV board and between INV board and R1.",
    "3) Check the in-rush current resistor. Refer to the following page(s). [8-10-14 Simple Check on Inverter Circuit Components]",
    "4) If the problem persists after reboot, replace the INV board.",
    "INV38 Check the voltage at relay connector RYPN while the inverter is stopped.",
    "If the voltage is 253 V or above, check the following items.",
    "1) Check the LED monitor to see if the bus voltage is above 160 V, and replace the inverter board if it is 160 V or below.",
    "2) Check the coil (L) connections and for broken wiring.",
    "3) Check the wiring connections between noise filter board and INV board and between INV board and capacitor board.",
    "4) If the problem persists after reboot, replace the INV board.",
    "If the voltage is below 253 V, check the following items.",
    "1) Check the coil (L) connections and for broken wiring.",
    "2) Check the wiring connections between noise filter board and INV board, between INV board and capacitor board, and between INV board and R1.",
    "3) Check the in-rush current resistor. Refer to the following page(s). [8-10-14 Simple Check on Inverter Circuit Components]",
    "4) If the problem persists after reboot, replace the INV board.",
    "4225, 4226 Check the voltage at relay connector RYPN while the inverter is stopped. If the voltage is below 420 V, check the following items.",
    "1) Check for proper connections of noise filter coil and DC reactor, and for broken wiring.",
    "2) Check the wiring connections between INV board and FAN board.",
    "3) Check item for 4220 Replace the FAN board if no problems are found. Check the voltage at connector RYPN while the inverter is stopped. If the voltage is 420 V or above, check the following items.",
    "1) Check the state of the wiring connections between the INV board and the Fan board.",
    "2) Check contents 4220 Replace the Fan board if no problems are found.",
    "(3) Control board failure Check that 12VDC is applied to connector CN72 on the control board while the inverter is operating. If voltage is absent or the wrong voltage is applied, check the fuse F01. Replace the control board if no problems are found with the fuse.",
    "For inverter-related error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 245,
   "pageLabel": "chapter 7 - 28",
   "section": "7-6-9"
  },
  {
   "code": "4220 detail 109",
   "codes": [
    "4220",
    "4220-109",
    "4225",
    "4225-109",
    "4226",
    "4226-109"
   ],
   "kind": "Error",
   "name": "Abnormal bus voltage rise (Detail code 109)",
   "meaning": "If Vdc 830V is detected during inverter operation. (YNU) If Vdc 400V is detected during inverter operation. (TNU)",
   "causes": [],
   "checks": [
    "(1) Different voltage connection Check the power supply voltage on the power supply terminal block (TB1).",
    "(2) INV board failure If the problem recurs, replace the INV board or fan board.",
    "In the case of 4220: INV board In the case of 4225 and 4226: Fan board For inverter-related error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 246,
   "pageLabel": "chapter 7 - 29",
   "section": "7-6-10"
  },
  {
   "code": "4220 detail 110",
   "codes": [
    "4220",
    "4220-110"
   ],
   "kind": "Error",
   "name": "VDC error (Detail code 110)",
   "meaning": "BUS voltage error When Vdc is equal to or greater than 814 volts (hardware detection) (YNU) BUS voltage error When Vdc is equal to or greater than 407 volts (hardware detection) (TNU)",
   "causes": [],
   "checks": [
    "Details of 4220 error: See No. 108 and 109.",
    "Also see error details No. 129 of 4220 error (applicable to INV37YC and INV39C only).",
    "For inverter-related error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 246,
   "pageLabel": "chapter 7 - 29",
   "section": "7-6-11"
  },
  {
   "code": "4220 detail 111/112",
   "codes": [
    "4220",
    "4220-111",
    "4220-112",
    "4225",
    "4225-111",
    "4225-112",
    "4226",
    "4226-111",
    "4226-112"
   ],
   "kind": "Error",
   "name": "Logic error (Detail code 111, 112)",
   "meaning": "Hardware error If only the hardware error logic circuit operates, and no identifiable error is detected.",
   "causes": [
    "External noise",
    "INV board failure n the case of 4225 and 4226 Cause",
    "External noise",
    "Fan board failure or inverter-related error codes,"
   ],
   "checks": [
    "Refer to the following page(s). [8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load] refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 247,
   "pageLabel": "chapter 7 - 30",
   "section": "7-6-12",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4220 detail 123",
   "codes": [
    "4220",
    "4220-123"
   ],
   "kind": "Error",
   "name": "Voltage boost control error (Detail code 123)(outdoor unit)",
   "meaning": "When a drop in power supply voltage or a malfunction in the booster circuit is detected",
   "causes": [
    "Inverter-output-related items or inverter-related error codes, refer"
   ],
   "checks": [
    "Refer to the following page(s). [8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "Refer to the following page(s). [8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s). [8-10-4 Checking the Inverter for Damage at NoLoad]",
    "Refer to the following page(s). [8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "Refer to the following page(s). [8-10-11 Checking the Installation Conditions] to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 247,
   "pageLabel": "chapter 7 - 30",
   "section": "7-6-13"
  },
  {
   "code": "4220 detail 129",
   "codes": [
    "4220",
    "4220-129"
   ],
   "kind": "Error",
   "name": "Control power supply error (Detail code 129)(outdoor unit)",
   "meaning": "INV35Y, INV42Y, and INV38 Detection of insufficient drive voltage for relays on INV board INV37YC and INV39C Detection of insufficient drive voltage for relays on INV board or for IGBT",
   "causes": [
    "Contact failure",
    "Voltage check",
    "Inverter board failure or inverter-related error codes, refer t"
   ],
   "checks": [
    "<INV35Y, INV42Y, and INV38> Check the connectors CNRY on INV board and CNRYA on MAIN board for proper connections.",
    "<INV37YC> Check the connectors CNRY on INV board and CNRYA on MAIN board for proper connections.",
    "Check the connectors CN200 on INV board and CN300 on PS board for proper connections.",
    "<INV39C> Check the connectors CNRY and CNRY2 on INV board and CNRYA on MAIN board for proper connections.",
    "Disconnect the connector CNRYA from the control board and check the voltage at the connector CNRYA. If a voltage of 13 V is not output, replace the control board and the PS board.",
    "If the problem persists after reboot, replace the INV board. o the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 248,
   "pageLabel": "chapter 7 - 31",
   "section": "7-6-14"
  },
  {
   "code": "4220 detail 131",
   "codes": [
    "4220",
    "4220-131",
    "4225",
    "4225-131",
    "4226",
    "4226-131"
   ],
   "kind": "Error, YNU models",
   "name": "Low bus voltage at startup (Detail code 131) (YNU)",
   "meaning": "When Vdc 289 V is detected just before the inverter operation. (YNU)",
   "causes": [],
   "checks": [
    "(1) Inverter main circuit failure Same as detail code 108 of 4220 error For inverter-related error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 248,
   "pageLabel": "chapter 7 - 31",
   "section": "7-6-15"
  },
  {
   "code": "4220 detail 131",
   "codes": [
    "4220",
    "4220-131",
    "4225",
    "4225-131",
    "4226",
    "4226-131"
   ],
   "kind": "Error, TNU models",
   "name": "Low bus voltage at startup (Detail code 131) (TNU)",
   "meaning": "When Vdc 160 V is detected just before the inverter operation. (TNU)",
   "causes": [],
   "checks": [
    "(1) Inverter main circuit failure Same as detail code 108 of 4220 error For inverter-related error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 249,
   "pageLabel": "chapter 7 - 32",
   "section": "7-6-16"
  },
  {
   "code": "4230 detail 125",
   "codes": [
    "4230",
    "4230-125"
   ],
   "kind": "Error",
   "name": "Heatsink overheat protection (Detail code 125)",
   "meaning": "When the heat sink temperature (THHS) remains at or above TOH is detected. models TOH INV35Y, INV42Y, INV38 100°C INV37YC 94°C INV39C 98°C",
   "causes": [
    "Fan board failure",
    "THHS failure",
    "Outdoor unit LEV9 malfunction",
    "Low-pressure sensor fault or inverter-related error codes, refer"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load]",
    "1) Check for proper installation of the INV board and FAN board IGBT. (Check for proper installation of the IGBT heatsink.)",
    "2) Check the THHS sensor reading on the LED monitor. →If an abnormal value appears, replace the INV board.",
    "Check the operation of the unit in the Cooing or in the Heating mode.",
    "LEV9 Refer to the following page(s). [8-8 Troubleshooting LEV Problems]",
    "Refer to the following page(s). [8-5 Pressure Sensor Circuit Configuration and Troubleshooting Pressure Sensor Problems] to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 249,
   "pageLabel": "chapter 7 - 32",
   "section": "7-6-17"
  },
  {
   "code": "4235 detail 125",
   "codes": [
    "4235",
    "4235-125",
    "4236",
    "4236-125"
   ],
   "kind": "Error",
   "name": "Heatsink overheat protection (Detail code 125) (outdoor unit)",
   "meaning": "Detection of fan INV heatsink temperature (THHS) ≥ 100°C",
   "causes": [
    "FAN board fault",
    "Outdoor unit fan failure",
    "Air passage blockage",
    "THHS failure or inverter-related error codes, refer"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load]",
    "1) Check the outdoor unit fan for proper operation.",
    "Check the fan motor if problems are found with the operation of the fan.",
    "Refer to the following page(s). [8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "1) Check the heatsink and the duct for blockage.",
    "Refer to the following page(s). [8-10-16 Checking the Fan Inverter Heatsink for Clogging]",
    "1) Check the IGBT heatsink for proper mounting.",
    "2) Check the THHS sensor reading on the LED. → Replace the INV board if the THHS value is abnormal. to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 250,
   "pageLabel": "chapter 7 - 33",
   "section": "7-6-18"
  },
  {
   "code": "4230 detail 126",
   "codes": [
    "4230",
    "4230-126"
   ],
   "kind": "Error",
   "name": "DCL temperature fault (Detail code 126)(outdoor unit)",
   "meaning": "When DCL temperature that equals or exceeds 150˚C is detected (applicable to INV37YC and INV39C)",
   "causes": [
    "Contact failure",
    "DCL temperature sensor fault",
    "INV board failure or inverter-related error codes,"
   ],
   "checks": [
    "Check the connector CNTH on the INV board for proper connection.",
    "Disconnect the connector (CNTH), and measure the resistance of the DCL temperature sensor. Replace the DCL temperature sensor if the value is abnormal. Refer to [3-3 Functions of the Major Components of Outdoor Unit].",
    "Replace the INV board if the problem persists after the operation is resumed. refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 250,
   "pageLabel": "chapter 7 - 33",
   "section": "7-6-19"
  },
  {
   "code": "4240",
   "codes": [
    "4240",
    "4245",
    "4246"
   ],
   "kind": "Error, YNU models",
   "name": "Overload protection (YNU)",
   "meaning": "If the output current of \"(Iac) >Imax (Arms)\" or \"THHS > TOL\" is continuously detected for 10 minutes during inverter operation. Refer to the following page(s). [7-1 Error Code and Preliminary Error Code Lists]",
   "causes": [
    "IPM contact failure",
    "Air passage blockage",
    "Power supply environment",
    "Inverter, FAN board failure",
    "Compressor failure",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly."
   ],
   "checks": [
    "Check the IPM and cooling plate for proper contact. (Remove the inverter board, and check the IPM heatsink grease.)",
    "Check that the heat sink cooling air passage is not blocked",
    "Power supply voltage is 414 V or above.",
    "Refer to the following page(s). [8-10 Troubleshooting Inverter Problems]",
    "Check that the compressor has not overheated during operation. → Check the refrigerant circuit (oil return section).",
    "Refer to the following page(s). [8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
    "For switch settings, refer to the following page(s). [7-9-2 Error Code [7101]] to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 251,
   "pageLabel": "chapter 7 - 34",
   "section": "7-6-20",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4240",
   "codes": [
    "4240",
    "4245",
    "4246"
   ],
   "kind": "Error, TNU models",
   "name": "Overload protection (TNU)",
   "meaning": "If the output current of \"(Iac) >Imax (Arms)\" or \"THHS > TOL\" is continuously detected for 10 minutes during inverter operation. Refer to the following page(s). [7-1 Error Code and Preliminary Error Code Lists]",
   "causes": [
    "IPM contact failure",
    "Air passage blockage",
    "Power supply environment",
    "Inverter, FAN board failure",
    "Compressor failure",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly."
   ],
   "checks": [
    "Check the IPM and cooling plate for proper contact. (Remove the inverter board, and check the IPM heatsink grease.)",
    "Check that the heat sink cooling air passage is not blocked",
    "Power supply voltage is 188 V or above.",
    "Refer to the following page(s). [8-10 Troubleshooting Inverter Problems]",
    "Check that the compressor has not overheated during operation. → Check the refrigerant circuit (oil return section).",
    "Refer to the following page(s). [8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
    "For switch settings, refer to the following page(s). [7-9-2 Error Code [7101]] to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 252,
   "pageLabel": "chapter 7 - 35",
   "section": "7-6-21",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4250 detail 101",
   "codes": [
    "4250",
    "4250-101",
    "4255",
    "4255-101",
    "4256",
    "4256-101"
   ],
   "kind": "Error",
   "name": "IPM error (Detail code 101)",
   "meaning": "In the case of 4250 If an overcurrent is detected by the overcurrent detection circuit (INV35Y: CT003, INV42Y: R100, INV37YC: R127, INV38(CT001), INV39C(CT-3)) on the INV board. In the case of 4255 and 4256 IPM error signal is detected.",
   "causes": [
    "Inverter output related",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly.",
    "Open phase in the powersupply due to improper power-supply wiring.",
    "Fan motor abnormality",
    "Fan board failure or inverter-related error codes, refer to"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "[8-10-4 Checking the Inverter for Damage at No-Load]",
    "[8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "[8-10-11 Checking the Installation Conditions]",
    "Check the IGBT module resistance value of the INV board, if no problems are found.",
    "[8-10-15 Troubleshooting Problems with IGBT Module]",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
    "For switch settings, refer to the following page(s). [7-9-2 Error Code [7101]]",
    "Refer to item (6) in section [6-1 Read before Test Run].",
    "Refer to the following page(s). [8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load] the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 253,
   "pageLabel": "chapter 7 - 36",
   "section": "7-6-22",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4250 detail 104",
   "codes": [
    "4250",
    "4250-104",
    "4255",
    "4255-104",
    "4256",
    "4256-104"
   ],
   "kind": "Error",
   "name": "Short-circuited IPM/Ground fault (Detail code 104)",
   "meaning": "When IPM/IGBT short damage or grounding on the load side is detected just before starting the inverter.",
   "causes": [
    "Grounding fault compressor",
    "Inverter output related",
    "Open phase in the power-supply due to improper power-supply wiring n the case of 4255 and 4256 Cause",
    "Grounding fault of fan motor",
    "Fan board failure or inverter-related error codes, refer to the follo"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s).",
    "[8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "[8-10-4 Checking the Inverter for Damage at No-Load]",
    "[8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "[8-10-11 Checking the Installation Conditions]",
    "Refer to item (6) in section [6-1 Read before Test Run]",
    "Refer to the following page(s).",
    "[8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load] wing page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 254,
   "pageLabel": "chapter 7 - 37",
   "section": "7-6-23",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4250 detail 105",
   "codes": [
    "4250",
    "4250-105",
    "4255",
    "4255-105",
    "4256",
    "4256-105"
   ],
   "kind": "Error",
   "name": "Overcurrent error due to short-circuited motor (Detail code 105)",
   "meaning": "When a short is detected on the load side just before starting the inverter operation.",
   "causes": [
    "Short - circuited compressor",
    "Output wiring n the case of 4255 and 4256 Cause",
    "Short - circuited fan motor",
    "Output wiring or inverter-related error codes, refer"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Check for a short circuit.",
    "Refer to the following page(s).",
    "[8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "Check for a short circuit. to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 255,
   "pageLabel": "chapter 7 - 38",
   "section": "7-6-24",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4250 detail 106/107",
   "codes": [
    "4250",
    "4250-106",
    "4250-107",
    "4255",
    "4255-106",
    "4255-107",
    "4256",
    "4256-106",
    "4256-107"
   ],
   "kind": "Error",
   "name": "Instantaneous overcurrent (Detail code 106) Overcurrent (effective value) (Detail code 107)",
   "meaning": "When a current above the specified value is detected by the electric current sensor. Refer to the relevant pages for the details of model names and the specified values.",
   "causes": [
    "Inverter output related",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly.",
    "Fan board failure",
    "Outdoor unit fan failure",
    "Air passage blockage",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly."
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "[8-10-4 Checking the Inverter for Damage at No-Load]",
    "[8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "[8-10-11 Checking the Installation Conditions]",
    "Check the IGBT module resistance value of the INV board, if no problems are found.",
    "[8-10-15 Troubleshooting Problems with IGBT Module]",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
    "For switch settings, refer to the following page(s). [7-9-2 Error Code [7101]]",
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load]",
    "Check the outdoor unit fan for proper operation.",
    "Check the fan motor if problems are found with the operation of the fan.",
    "Refer to the following page(s). [8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "Check that the heat sink cooling air passage is not blocked",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
    "For switch settings, refer to the following page(s). [7-9-2 Error Code [7101]] the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 256,
   "pageLabel": "chapter 7 - 39",
   "section": "7-6-25",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "4250 detail 121/128/122",
   "codes": [
    "4250",
    "4250-121",
    "4250-122",
    "4250-128"
   ],
   "kind": "Error",
   "name": "DCL overcurrent error (H/W) (Detail code 121 and 128)(outdoor unit) DCL overcurrent error (S/W) (Detail code 122) (outdoor unit)",
   "meaning": "When a DCL overcurrent is detected by the electric current sensor",
   "causes": [
    "Inverter-output-related items or inverter-related error codes, refer"
   ],
   "checks": [
    "Refer to the following page(s). [8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "Refer to the following page(s). [8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s). [8-10-4 Checking the Inverter for Damage at NoLoad]",
    "Refer to the following page(s). [8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "Refer to the following page(s). [8-10-11 Checking the Installation Conditions] to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 257,
   "pageLabel": "chapter 7 - 40",
   "section": "7-6-26"
  },
  {
   "code": "4255 detail 137",
   "codes": [
    "4255",
    "4255-137",
    "4256",
    "4256-137"
   ],
   "kind": "Error",
   "name": "Motor synchronization loss (Detail code 137)",
   "meaning": "Fan motor locking was detected during operation.",
   "causes": [
    "Fan motor locking",
    "Fan motor failure",
    "Fan board failure or inverter-related error codes,"
   ],
   "checks": [
    "Check the fan blades for objects obstructing fan rotation.",
    "Refer to the following page(s).",
    "[8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load] refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 257,
   "pageLabel": "chapter 7 - 40",
   "section": "7-6-27"
  },
  {
   "code": "4260",
   "codes": [
    "4260"
   ],
   "kind": "Error",
   "name": "Heatsink overheat protection at startup",
   "meaning": "When heatsink temperature (THHS) remains at or above TOH for 10 minutes or longer after inverter startup models TOH INV35Y, INV42Y, 100˚C INV38 INV37YC 94˚C INV39C 98˚C",
   "causes": [],
   "checks": [
    "Same as 4230 error 7-7 Error Code Definitions and Solutions: Codes [5000 - 5999]"
   ],
   "page": 258,
   "pageLabel": "chapter 7 - 41",
   "section": "7-6-28"
  },
  {
   "code": "5101",
   "codes": [
    "5101",
    "5102",
    "5103",
    "5104"
   ],
   "kind": "Error",
   "name": "5101 Return air temperature sensor (TH21) fault (Indoor unit) Return air temperature sensor (TH4) fault (OA processing unit) 5102 ...",
   "meaning": "If a short or an open is detected during thermostat ON, the outdoor unit turns to anti-restart mode for 3 minutes. When the error is not restored after 3 minutes (if restored, the outdoor unit runs normally), the outdoor unit makes an error stop.",
   "causes": [
    "Thermistor failure",
    "Connector contact failure",
    "Disconnected wire or partial disconnected thermistor wire",
    "Unattached thermistor or contact failure",
    "Indoor board (detection circuit) failure"
   ],
   "checks": [
    "Check the thermistor resistor. 0°C [32°F]: 15 kΩ",
    "10°C [50°F]: 9.7 kΩ",
    "20°C [68°F] : 6.4 kΩ 30°C [86°F] : 4.3 kΩ 40°C [104°F] : 3.1 kΩ",
    "Check the connector contact.",
    "When no fault is found, the indoor board is a failure."
   ],
   "page": 259,
   "pageLabel": "chapter 7 - 42",
   "section": "7-7-1",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "5103",
   "codes": [
    "5103",
    "5104",
    "5105",
    "5107",
    "5115",
    "5116",
    "5117",
    "5118"
   ],
   "kind": "Error",
   "name": "5103 Heat exchanger outlet temperature sensor (TH3) fault (Outdoor unit) 5104 Discharge temperature sensor (TH4) fault (Outdoor ...",
   "meaning": "When a short (high temperature intake) or an open (low temperature intake) of the thermistor is detected (the first detection), the outdoor unit stops, turns to anti-restart mode for 3 minutes, and restarts when the detected temperature of the thermistor. When a short or an open is detected again (the second detection) after the first restart of the outdoor unit, the outdoor unit stops, turns to anti-restart mode for 3 minutes, and restarts in 3 minutes when the detected temperature is within the normal range. When a short or an open is detected again (the third detection) after the previous restart of the outdoor unit, the outdoor unit makes an error stop. When a short or an open of the thermistor is detected just before the restart of the outdoor unit, the outdoor unit makes an error stop, and the error code \"5102\", \"5103\", \"5104\", \"5105\", \"5107\", \"5115\", \"5116\", \"5117\", or \"5118\" will appear. During 3-minute antirestart mode, preliminary errors will be displayed on the LED display. A short or an open described above is not detected for 10 minutes after the compressor start, during defrost mode, or for 3 minutes after defrost mode.",
   "causes": [
    "Thermistor failure",
    "Pinched lead wire",
    "Torn wire coating",
    "A pin on the male connector is missing or contact failure",
    "Disconnected wire",
    "Thermistor input circuit failure on the control board"
   ],
   "checks": [
    "Check thermistor resistance.",
    "Check for pinched lead wire.",
    "Check for wire coating.",
    "Check connector.",
    "Check for wire.",
    "Check the intake temperature of the sensor with the LED monitor.",
    "When the temperature is far different from the actual temperature, replace the control board.",
    "Open detection",
    "-40 °C [ -40 °F ] and below (130 kΩ and above ) 0 °C [ 32 °F ] and below (698 kΩ and above)",
    "-40 °C [ -40 °F ] and below (130 kΩ and above)",
    "-40 °C [ -40 °F ] and below (130 kΩ and above )",
    "-40 °C [ -40 °F ] and below (130 kΩ and above )",
    "-40 °C [ -40 °F ] and below (130 kΩ and above )",
    "-40 °C [ -40 °F ] and below (130 kΩ and above )",
    "-40 °C [ -40 °F ] and below (130 kΩ and above )"
   ],
   "page": 260,
   "pageLabel": "chapter 7 - 43",
   "section": "7-7-2",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "5110",
   "codes": [
    "5110"
   ],
   "kind": "Error",
   "name": "Heatsink temperature sensor (THHS) fault (Detail code 01, 05, 06)",
   "meaning": "When a short or an open of THHS is detected just before or during the inverter operation.",
   "causes": [
    "INV board or ure or inverter-related"
   ],
   "checks": [
    "Fan board fail- (Detail code 01) If the problem recurs when the unit is put into operation, replace the INV board. (Detail code 05, 06) If the problem recurs when the unit is put into operation, replace the Fan board. error codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 262,
   "pageLabel": "chapter 7 - 45",
   "section": "7-7-3"
  },
  {
   "code": "5111",
   "codes": [
    "5111",
    "5112",
    "5115",
    "5116"
   ],
   "kind": "Error",
   "name": "5111 Liquid inlet temperature sensor (TH11) fault (BC controller) 5112 Bypass outlet temperature sensor (TH12) fault (BC ...",
   "meaning": "If a shorted (high temperature intake) or open (low temperature intake) thermistor (TH11, TH12, TH15, or TH16) is detected during operation, the unit makes an error stop, and an error code \"5111,\" \"5112,\" \"5115,\" or \"5116\" appears on the display. Detection of a short- or open-circuit as described above is suspended during the defrost cycle and for 3 minutes after the operation mode is changed.",
   "causes": [
    "Thermistor failure",
    "Pinched lead wire",
    "Torn wire coating",
    "A pin on the male connector contact failure",
    "Disconnected wire",
    "Thermistor input circuit fai board"
   ],
   "checks": [
    "Check thermistor resistance.",
    "Check for pinched lead wire.",
    "Check for wire coating.",
    "Check for wire.",
    "When the temperature is far different from the actual temperature, replace the control board.",
    "Short detection Open detection 110 C [230 F ] and above (0.57 k ) -40 C [ -40 F ] and below (130 k ) 110 C [230 F ] and above (0.57 k ) -40 C [ -40 F ] and below (130 k ) 110 C [230 F ] and above (0.57 k ) -40 C [ -40 F ] and below (130 k ) 110 C [230 F ] and above (0.57 k ) -40 C [ -40 F ] and below (130 k )"
   ],
   "page": 262,
   "pageLabel": "chapter 7 - 45",
   "section": "7-7-4",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "5120",
   "codes": [
    "5120"
   ],
   "kind": "Error",
   "name": "DCL temperature sensor circuit fault (Detail code 01)(outdoor unit)",
   "meaning": "When an open phase or a short circuit of the temperature sensor is detected immediately before inverter startup or during operation (applicable to INV37YC and INV39C)",
   "causes": [
    "Contact failure",
    "DCL temperature sensor",
    "INV board failure or inverter-related error codes,"
   ],
   "checks": [
    "Check the connector (CNTH) on the inverter board for proper connection.",
    "Disconnect the connector (CNTH), check the resistance value of the DCL temperature sensor.",
    "Replace the DCL if the resistance is as follows: 0.5 kΩ or below (short-circuit) or 1963 kΩ or above (open-circuit).",
    "If the problem persists after restart operation, replace the inverter board. refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 263,
   "pageLabel": "chapter 7 - 46",
   "section": "7-7-5"
  },
  {
   "code": "5201",
   "codes": [
    "5201"
   ],
   "kind": "Error",
   "name": "High-pressure sensor fault (63HS1)",
   "meaning": "If the high pressure sensor detects 0.098MPa [14psi] or less during the operation, the outdoor unit stops once, turns to antirestart mode for 3 minutes, and restarts after 3 minutes when the detected high pressure sensor is 0.098MPa [14psi] or more. If the high pressure sensor detects 0.098MPa [14psi] or less just before the restart, the outdoor unit makes an error stop, and the error code \"5201\" will appear. During 3-minute antirestart mode, preliminary errors will be displayed on the LED display. A error is not detected for 3 minutes after the compressor start, during defrost operation, or 3 minutes after defrost operation.",
   "causes": [
    "High pressure sensor failure",
    "Pressure drop due to refrigerant leak",
    "Torn wire coating",
    "A pin on the male connector is missing or contact failure",
    "Disconnected wire",
    "High pressure sensor input circuit failure on the control board"
   ],
   "checks": [
    "Refer to the following page(s). [8-5-1 Comparing the High-Pressure Sensor Measurement and Gauge Pressure]",
    "Check for refrigerant leakage",
    "Check for damaged wire coating",
    "Check whether a connector pin is missing",
    "Check for disconnected or broken wire",
    "Check the temperature detected by the sensor from the LED monitor. If the temperatureis significantly different from the actual temperature, replace the control board."
   ],
   "page": 263,
   "pageLabel": "chapter 7 - 46",
   "section": "7-7-6",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "5201",
   "codes": [
    "5201",
    "5203"
   ],
   "kind": "Error (2)",
   "name": "5201 High-pressure sensor fault (BC controller PS1) 5203 Intermediate pressure sensor fault (BC controller PS3)",
   "meaning": "When a pressure sensor reading of 4.06 MPa [589 psi] or above OR 0.098Mpa[142psi] or below is detected, error codes \"5201\" OR \"5203\" will appear. The unit will continue its operation by using other sensors as a backup.",
   "causes": [
    "High pressure sensor failure",
    "Torn wire coating",
    "A pin on the male connector is missing or contact failure",
    "Disconnected wire",
    "High pressure sensor input circuit failure on the control board"
   ],
   "checks": [
    "Refer to the following page(s). [8-5-1 Comparing the High-Pressure Sensor Measurement and Gauge Pressure]",
    "Check for damaged wire coating",
    "Check whether a connector pin is missing",
    "Check for disconnected or broken wire",
    "Check the temperature detected by the sensor from the LED monitor. If the temperature is significantly different from the actual temperature, replace the control board."
   ],
   "page": 264,
   "pageLabel": "chapter 7 - 47",
   "section": "7-7-7"
  },
  {
   "code": "5301 detail 115",
   "codes": [
    "5301",
    "5301-115"
   ],
   "kind": "Error, YNU models",
   "name": "ACCT sensor fault (Detail code 115) (YNU)",
   "meaning": "When the formula \"output current < 1.8 Arms\" remains satisfied for 10 seconds while the inverter is in operation.",
   "causes": [
    "Contact failure",
    "INV output phase loss",
    "ACCT sensor failure",
    "Compressor failure",
    "INV board failure or inverter-related error codes,"
   ],
   "checks": [
    "Check the connector (CNCT2) on the INV board for proper connection.",
    "Check the output wire for proper connection.",
    "Refer to the following page(s).",
    "[8-10-14 Simple Check on Inverter Circuit Components]",
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Replace the INV board if the problem persists after the operation is resumed. refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 264,
   "pageLabel": "chapter 7 - 47",
   "section": "7-7-8"
  },
  {
   "code": "5301 detail 115",
   "codes": [
    "5301",
    "5301-115"
   ],
   "kind": "Error, TNU models",
   "name": "ACCT sensor fault (Detail code 115) (TNU)",
   "meaning": "When the formula \"output current < 2.0 Arms\" remains satisfied for 10 seconds while the inverter is in operation.",
   "causes": [
    "Contact failure",
    "INV output phase loss",
    "ACCT sensor failure",
    "Compressor failure",
    "INV board failure or inverter-related error codes,"
   ],
   "checks": [
    "Check the connector (CNCT2) on the INV board for proper connection.",
    "Check the output wire for proper connection.",
    "Refer to the following page(s).",
    "[8-10-14 Simple Check on Inverter Circuit Components]",
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems]",
    "Replace the INV board if the problem persists after the operation is resumed. refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 265,
   "pageLabel": "chapter 7 - 48",
   "section": "7-7-9"
  },
  {
   "code": "5301 detail 117",
   "codes": [
    "5301",
    "5301-117"
   ],
   "kind": "Error",
   "name": "ACCT sensor circuit fault (Detail code 117)",
   "meaning": "When an error value is detected with the ACCT detection circuit just before the inverter starts",
   "causes": [
    "INV board failure",
    "Compressor failure or inverter-related error"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-2 Checking the Inverter Board Error Detection Circuit]",
    "[8-10-4 Checking the Inverter for Damage at No-Load]",
    "[8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems] codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 266,
   "pageLabel": "chapter 7 - 49",
   "section": "7-7-10"
  },
  {
   "code": "5301 detail 119",
   "codes": [
    "5301",
    "5301-119"
   ],
   "kind": "Error",
   "name": "Open-circuited IPM/Loose ACCT connector (Detail code 119)",
   "meaning": "Presence of enough current cannot be detected during the self-diagnostic operation immediately before inverter startup.",
   "causes": [
    "ACCT sensor disconnection",
    "ACCT sensor failure",
    "Inverter failure",
    "Compressor failure or inverter-related error codes,"
   ],
   "checks": [
    "Check the connector CNCT2 on the INV board for proper connection.",
    "Check the ACCT for proper connection.",
    "Refer to the following page(s).",
    "[8-10-14 Simple Check on Inverter Circuit Components]",
    "Refer to the following page(s).",
    "[8-10-4 Checking the Inverter for Damage at No-Load]",
    "[8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems] refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 266,
   "pageLabel": "chapter 7 - 49",
   "section": "7-7-11"
  },
  {
   "code": "5301 detail 120",
   "codes": [
    "5301",
    "5301-120"
   ],
   "kind": "Error",
   "name": "Faulty ACCT wiring (Detail code 120)",
   "meaning": "Presence of target current cannot be detected during the self-diagnostic operation immediately before startup.",
   "causes": [
    "ACCT sensor connection",
    "ACCT sensor failure",
    "Inverter failure",
    "Compressor failure or inverter-related error codes,"
   ],
   "checks": [
    "Refer to the following page(s). [8-10-14 Simple Check on Inverter Circuit Components]",
    "Refer to the following page(s).",
    "[8-10-14 Simple Check on Inverter Circuit Components]",
    "Refer to the following page(s).",
    "[8-10-4 Checking the Inverter for Damage at No-Load]",
    "[8-10-5 Checking the Inverter for Damage during Compressor Operation]",
    "Refer to the following page(s).",
    "[8-10-3 Checking the Compressor for Ground Fault and Coil Resistance Problems] refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 267,
   "pageLabel": "chapter 7 - 50",
   "section": "7-7-12",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "5301 detail 127",
   "codes": [
    "5301",
    "5301-127"
   ],
   "kind": "Error",
   "name": "DCL electric current circuit error (Detail code 127)(outdoor unit)",
   "meaning": "When an abnormal value in the DCL electric current sensor detection circuit is detected",
   "causes": [
    "Contact failure",
    "Incorrect installation",
    "INV board failure or inverter-related error codes, refer"
   ],
   "checks": [
    "Check the wiring between CNCT1A and CNCT1B.",
    "Check the wiring of SC-L terminal (YNU) or SC-B terminal (TNU).",
    "If the problem persists after restart operation, replace the inverter board. to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 267,
   "pageLabel": "chapter 7 - 50",
   "section": "7-7-13"
  },
  {
   "code": "5305 detail 135",
   "codes": [
    "5305",
    "5305-135",
    "5306",
    "5306-135"
   ],
   "kind": "Error",
   "name": "Current sensor fault (Detail code 135)",
   "meaning": "Detection of output current below 0.2 Arms for 10 continuous seconds while fan motor is in operation",
   "causes": [
    "Open output phase",
    "Fan motor error",
    "Fan board failure or inverter-related error"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-7 Checking the Fan Motor for Ground Fault and Coil Resistance Problems]",
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load] codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 268,
   "pageLabel": "chapter 7 - 51",
   "section": "7-7-14",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "5305 detail 136",
   "codes": [
    "5305",
    "5305-136",
    "5306",
    "5306-136"
   ],
   "kind": "Error",
   "name": "Current sensor/circuit fault (Detail code 136)",
   "meaning": "Detection of abnormal value by the current detection circuit before the startup of fan motor",
   "causes": [
    "Fan board fault or inverter-related error"
   ],
   "checks": [
    "Refer to the following page(s).",
    "[8-10-8 Checking the Fan Board Error Detection Circuit at No Load]",
    "[8-10-9 Checking the Fan Board for Damage at No Load]",
    "[8-10-10 Checking the Fan Board for Damage with Load] codes, refer to the following page(s). [8-10 Troubleshooting Inverter Problems]"
   ],
   "page": 268,
   "pageLabel": "chapter 7 - 51",
   "section": "7-7-15"
  },
  {
   "code": "5701",
   "codes": [
    "5701"
   ],
   "kind": "Error",
   "name": "Loose float switch connector",
   "meaning": "Detection of the disconnected float switch (open-phase condition) during operation",
   "causes": [],
   "checks": [
    "(1) CN4F disconnection or contact failure Check for disconnection of the connector (CN4F) on the indoor unit control board.",
    "7-8 Error Code Definitions and Solutions: Codes [6000 - 6999]"
   ],
   "page": 269,
   "pageLabel": "chapter 7 - 52",
   "section": "7-7-16"
  },
  {
   "code": "6201",
   "codes": [
    "6201"
   ],
   "kind": "Error",
   "name": "Remote controller board fault (nonvolatile memory error)",
   "meaning": "This error is detected when the data cannot be read out from the built-in nonvolatile memory on the remote controller.",
   "causes": [],
   "checks": [
    "(1) Remote controller failure Replace the remote controller."
   ],
   "page": 270,
   "pageLabel": "chapter 7 - 53",
   "section": "7-8-1"
  },
  {
   "code": "6202",
   "codes": [
    "6202"
   ],
   "kind": "Error",
   "name": "Remote controller board fault (clock IC error)",
   "meaning": "This error is detected when the built-in clock on the remote controller is not properly functioning.",
   "causes": [],
   "checks": [
    "(1) Remote controller failure Replace the remote controller."
   ],
   "page": 270,
   "pageLabel": "chapter 7 - 53",
   "section": "7-8-2"
  },
  {
   "code": "6600",
   "codes": [
    "6600"
   ],
   "kind": "Error",
   "name": "Address overlaps",
   "meaning": "An error in which signals from more than one indoor units with the same address are received Detail code 001: Detection of overlapped address in centralized control system Detail code 002: Detection of overlapped address in indoor unit system The address and attribute that appear on the remote controller indicate the controller that detected the error.",
   "causes": [
    "Two or more of the following have the same address: Outdoor units, BC controllers, indoor units, LOSSNAY units, controllers such as ME remote controllers. <Example> 6600 \"01\" appears on the remote controller Unit #01 detected the error. Two or more units in the system have 01 as their address.",
    "Signals are distorted by the noise on the transmission line."
   ],
   "checks": [
    "Find the unit that has the same address as that of the error source.",
    "Once the unit is found, correct the address. Then, turn off the outdoor units, indoor units, BC controllers, and LOSSNAY units, keep them all turned off for at least five minutes, and turn them back on. When air conditioning units are operating normally despite the address overlap error",
    "Check the transmission wave shape and noise on the transmission line.",
    "Refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]"
   ],
   "page": 271,
   "pageLabel": "chapter 7 - 54",
   "section": "7-8-3"
  },
  {
   "code": "6601",
   "codes": [
    "6601"
   ],
   "kind": "Error",
   "name": "Polarity setting error",
   "meaning": "The error detected when transmission processor cannot distinguish the polarities of the M-NET transmission line.",
   "causes": [
    "No voltage is applied to the M-NET transmission line that AE-200E/AG-150A/GB-50ADA/PACYG50ECA/BAC-HD150 are connected to.",
    "M-NET transmission line to which AE-200/AG-150A/ GB-50ADA/PAC-YG50ECA/BAC-HD150 are connected is short-circuited.",
    "When two or more power supplies are connected to the M-NET"
   ],
   "checks": [
    "Check if power is supplied to the M-NET transmission line of the AE-200E/AG-150A/GB-50ADA/PACYG50ECA/BAC-HD150, and correct any problem found."
   ],
   "page": 271,
   "pageLabel": "chapter 7 - 54",
   "section": "7-8-4"
  },
  {
   "code": "6602",
   "codes": [
    "6602"
   ],
   "kind": "Error",
   "name": "Transmission processor hardware error",
   "meaning": "Although \"0\" was surely transmitted by the transmission processor, \"1\" is displayed on the transmission line. Detail code 001: Transmission processor hardware error in centralized control system Detail code 002: Transmission processor hardware error in indoor unit system The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [],
   "checks": [],
   "page": 272,
   "pageLabel": "chapter 7 - 55",
   "section": "7-8-5",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6603",
   "codes": [
    "6603"
   ],
   "kind": "Error",
   "name": "Transmission line bus busy error",
   "meaning": "Generated error when the command cannot be transmitted for 4-10 minutes in a row due to bus-busy Generated error when the command cannot be transmitted to the transmission line for 4-10 minutes in a row due to noise Detail code 001: Transmission Bus-Busy error in centralized control system Detail code 002: Transmission Bus-Busy error in indoor unit system The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [
    "The transmission processor cannot be transmitted as the short-wavelength voltage like noise exists consecutively on the transmission line.",
    "Error source controller failure"
   ],
   "checks": [
    "Check the transmission wave shape and noise on the transmission line.",
    "Refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference] → No noise indicates that the error source controller is a failure. → If noise exists, investigate the noise."
   ],
   "page": 273,
   "pageLabel": "chapter 7 - 56",
   "section": "7-8-6",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6606",
   "codes": [
    "6606"
   ],
   "kind": "Error",
   "name": "Communication error between device processor and transmission processor or M-NET processor",
   "meaning": "Communication error between device processor on circuit board and transmission processor or M-NET processor Detail code 003: Communication error between device processor on circuit board and M-NET processor The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [
    "Data is not properly transmitted due to accidental erroneous operation of the controller of the error source.",
    "Error source controller failure"
   ],
   "checks": [
    "Turn off the power source of the outdoor and the indoor units.(When the power source is turned off separately, the microcomputer will not be reset, and the error will not be corrected.) → If the same error occurs, the error source controller is a failure."
   ],
   "page": 273,
   "pageLabel": "chapter 7 - 56",
   "section": "7-8-7"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Outdoor Unit (OC)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Incidental cause",
    "Contact failure of transmission line of OC or IC",
    "Decrease of transmission line voltage/signal by exceeding acceptable range of transmission wiring. Farthest: 200 m [656ft] or less Remote controller wiring: 10m [32ft] or less",
    "Erroneous sizing of transmission line (Not within the range below). Wire diameter: 1.25mm2 [AWG16] or more",
    "Outdoor unit control board failure",
    "Firmware update error on the outdoor unit"
   ],
   "checks": [
    "1) Check whether Error Code [Er91] is displayed on the service LED on the outdoor unit.",
    "2) If the code is not displayed, turn off the power to the outdoor unit, and then turn it back on.",
    "3) If the error is accidental, it will run normally. If not, check the causes (2) - (5). * Skip check item 1) on the outdoor unit whose firmware does not need to be updated."
   ],
   "page": 274,
   "pageLabel": "chapter 7 - 57",
   "section": "7-8-8"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: BC controller (BC)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Incidental cause",
    "When BC controller address is changed or modified during operation.",
    "Faulty or disconnected transmission wiring of BC controller",
    "Disconnected connector of BC controller (CN02)",
    "Faulty control board of BC controller"
   ],
   "checks": [
    "1) Turn off the power to the outdoor unit and the BC controller, leave them turned off for at least 5 minutes, and then turn them back on.",
    "2) If the error is accidental, it will run normally. If not, check the causes (2) - (5)."
   ],
   "page": 275,
   "pageLabel": "chapter 7 - 58",
   "section": "7-8-9"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Indoor Unit (IC)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Incidental cause",
    "When IC unit address is changed or modified during op-",
    "Faulty or disconnected IC transmission wiring",
    "Disconnected IC connector (CN2M)",
    "Indoor unit controller failure",
    "ME remote controller failure",
    "Troubleshooting problems for indoor units (B) Cause",
    "When the power supply unit for transmiss and the male power supply connector is c female power supply switch connector (CN transmission line for centralized contro",
    "Disconnection or shutdown of the power s power supply unit for transmission line",
    "System controller (MELANS) malfunction"
   ],
   "checks": [
    "Turn off the outdoor/indoor units for 5 or more minnd turn them on again.",
    "40) for the 20 V or more: Check (1) on the left.",
    "2) Check the causes of the error indicated by the error codes listed in items (1) through (3) in the \"Cause\" column."
   ],
   "page": 276,
   "pageLabel": "chapter 7 - 59",
   "section": "7-8-10",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: LOSSNAY (LC)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Incidental cause",
    "The power source of LOSSNAY has been shut off.",
    "When the address of LOSSNAY is changed in the middle of the operation",
    "Faulty or disconnected transmission wiring of LOSSNAY",
    "Disconnected connector (CN1) on LOSSNAY",
    "Controller failure of LOSSNAY"
   ],
   "checks": [
    "1) Turn off the power source of LOSSNAY and turn it on again.",
    "2) If the error is accidental, it will run normally.",
    "If not, check the causes (2) - (6)."
   ],
   "page": 278,
   "pageLabel": "chapter 7 - 61",
   "section": "7-8-11"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: ME Remote Controller",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Incidental cause",
    "Faulty transmission wiring at IC unit side.",
    "Faulty wiring of the transmission line for ME remote controller",
    "When the address of ME remote controller is changed in the middle of the operation",
    "ME remote controller failure"
   ],
   "checks": [
    "1) Turn off the power source of the outdoor unit for 5 minutes or more, and turn it on again.",
    "2) If not, check the causes (2) - (5)."
   ],
   "page": 279,
   "pageLabel": "chapter 7 - 62",
   "section": "7-8-12"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: System Controller",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Incidental cause",
    "Faulty wiring of the transmission line for ME remote con-",
    "When the address of ME remote controller is changed in the middle of the operation",
    "ME remote controller failure"
   ],
   "checks": [
    "1) Turn off the power source of the outdoor unit for 5 minutes or more, and turn it on again.",
    "If not, check the causes (2) - (4)."
   ],
   "page": 280,
   "pageLabel": "chapter 7 - 63",
   "section": "7-8-13",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, All Error Source Addresses",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Disconnection or short circuit of the transmission line for",
    "When multiple outdoor units are connected and the pow-",
    "The male power supply connector of the outdoor unit is not connected to the female power supply switch connector (CN40).",
    "The male power supply connectors on 2 or more outdoor units are connected to the female power supply switch connector (CN40) for centralized control. If an error occurs, after the unit runs normally once, the following causes may be considered. Total capacity error (7100) Capacity code error (7101) Error in the number of connected units (7102) Address setting error (7105) ubleshooting problems for all units (B) Cause",
    "Total capacity error (7100)",
    "Capacity code error (7101)",
    "Error in the number of connected units (7102)",
    "Address setting error (7105)",
    "Disconnection or short circuit of the transmission line for the outdoor unit on the terminal block for centralized control line connection (TB7)",
    "Turn off the power source of the outdoor unit",
    "Malfunction of electrical system for the outdoor unit ubleshooting problems for all units (C) Cause",
    "When the power supply unit for transmission lines is used and the male power supply connector is connected to the female power supply switch connector (CN40) for the transmission line for centralized control",
    "Disconnection or shutdown of the power source of the power supply unit for transmission line",
    "System controller (MELANS) malfunction"
   ],
   "checks": [
    "Check the causes of (1) - (4). If the cause is found, correct it. If no cause is found, check 2).",
    "Check the LED displays for troubleshooting on other remote controllers whether an error occurs.",
    "When an error is present Check the causes of the error indicated by the error codes listed in item (4) in the \"Cause\" column. When no errors are present Indoor unit circuit board failure Check method and remedy",
    "Check the LED display for troubleshooting on the outdoor unit. When an error is present",
    "Check the causes of the error indicated by the error codes listed in items (1) through (4) in the",
    "\"Cause\" column.",
    "When no errors are present Check the causes of the error indicated by the error codes listed in items (5) through (7) in the \"Cause\" column.",
    "Check the causes of the error indicated by the error codes listed in items (1) through (3) in the \"Cause\" column."
   ],
   "page": 281,
   "pageLabel": "chapter 7 - 64",
   "section": "7-8-14",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, No Error Source Address",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Although the address of ME remote controller has been changed after the group is set using ME remote controller, the indoor unit is keeping the memory of the previous address. The same symptom will appear for the registration with SC.",
    "Although the address of LOSSNAY has been changed af-"
   ],
   "checks": [
    "Delete unnecessary information of non-existing address which some indoor units have.",
    "Use either of the following two methods for deletion.",
    "Address deletion by ME remote controller Delete unnecessary address information using the manual setting function of ME remote controller.",
    "Refer to the ME remote controller instructions manual for detail.",
    "Deletion of connection information of the outdoor unit by the deleting switch Note that the above method will delete all the group settings set via the ME remote controller and all the interlock settings between LOSSNAY units and indoor units.",
    "1) Turn off the power source of the outdoor unit, and wait for 5 minutes.",
    "2) Turn on the dip switch (SW5-2) on the outdoor unit control board.",
    "3) Turn on the power source of the outdoor unit, and wait for 5 minutes.",
    "4) Turn off the power source of the outdoor unit, and wait for 5 minutes.",
    "5) Turn off the dip switch (SW5-2) on the outdoor unit control board.",
    "6) Turn on the power source of the outdoor unit."
   ],
   "page": 282,
   "pageLabel": "chapter 7 - 65",
   "section": "7-8-15",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6608",
   "codes": [
    "6608"
   ],
   "kind": "Error",
   "name": "No response error",
   "meaning": "When no response command is returned although acknowledgement (ACK) is received after transmission, an error is detected. When the data is transmitted 10 times in a row with 3 seconds interval, an error is detected on the transmission side. The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [],
   "checks": [
    "1) When an error occurs during commissioning, turn off the power sources for the outdoor unit, indoor unit, BC controller, and LOSSNAY for 5 or more minutes, and then turn them on again.  When they return to normal operation, the cause of the error is the transmission line work performed with the power on. If an error occurs again, check the cause 2).",
    "2) Check 3) and 4) above. If the cause is found, correct it.  If no cause is found, check 3).",
    "3) Check the transmission waveform, and check the transmission line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference]",
    "Noise is the most possible cause of the error \"6608\"."
   ],
   "page": 283,
   "pageLabel": "chapter 7 - 66",
   "section": "7-8-16"
  },
  {
   "code": "6831",
   "codes": [
    "6831"
   ],
   "kind": "Error",
   "name": "MA remote controller signal reception error (No signal reception)",
   "meaning": "Communication between the MA remote controller and the indoor unit is not done properly. No proper data has been received for 3 minutes.",
   "causes": [],
   "checks": [
    ") Check for disconnected or loose transmission lines for the indoor units or MA remote controllers. ) Confirm that the power is supplied to the main power source and the remote controller line. ) Confirm that MA remote controller's capacity limit is not exceeded. ) Check the sub/main setting of the MA remote controllers.One of them must be set to MAIN. ) Diagnose the remote controller (described in the remote controller installation manual).",
    "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
    "[6832, 6833, ERC]: Due to noise interference <Go to 6)> ) Check the transmission waveform, and check the MA remote controller line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference] ) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 284,
   "pageLabel": "chapter 7 - 67",
   "section": "7-8-17"
  },
  {
   "code": "6832",
   "codes": [
    "6832"
   ],
   "kind": "Error",
   "name": "MA remote controller signal transmission error (Synchronization error)",
   "meaning": "MA remote controller and the indoor unit is not done properly. Failure to detect opening in the transmission path and unable to send signals ∗Indoor unit: 3 minutes ∗Remote controller: 6 seconds",
   "causes": [],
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
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 285,
   "pageLabel": "chapter 7 - 68",
   "section": "7-8-18"
  },
  {
   "code": "6833",
   "codes": [
    "6833"
   ],
   "kind": "Error",
   "name": "MA remote controller signal transmission error (Hardware error)",
   "meaning": "Communication between the MA remote controller and the indoor unit is not done properly. An error occurs when the transmitted data and the received data differ for 30 times in a row.",
   "causes": [],
   "checks": [
    ") Check for disconnected or loose transmission lines for the indoor units or MA remote controllers. ) Confirm that the power is supplied to the main power source and the remote controller line. ) Confirm that MA remote controller's capacity limit is not exceeded. ) Check the sub/main setting of the MA remote controllers.One of them must be set to MAIN. ) Diagnose the remote controller (described in the remote controller installation manual).",
    "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
    "[6832, 6833, ERC]: Due to noise interference <Go to 6)> ) Check the transmission waveform, and check the MA remote controller line for electrical noise. For details, refer to the following page(s). [8-4 Checking Transmission Waveform and for Electrical Noise Interference] ) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 286,
   "pageLabel": "chapter 7 - 69",
   "section": "7-8-19"
  },
  {
   "code": "6834",
   "codes": [
    "6834"
   ],
   "kind": "Error",
   "name": "MA remote controller signal reception error (Start bit detection error)",
   "meaning": "Communication between the MA remote controller and the indoor unit is not done properly. No proper data has been received for 2 minutes.",
   "causes": [],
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
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 287,
   "pageLabel": "chapter 7 - 70",
   "section": "7-8-20"
  },
  {
   "code": "6840",
   "codes": [
    "6840"
   ],
   "kind": "Error",
   "name": "Indoor-outdoor communication: Reception error",
   "meaning": "Abnormal if indoor controller board could not receive any signal normally for 6 minutes after turning the power on Abnormal if indoor controller board could not receive any signal normally for 3 minutes. Consider the unit as abnormal under the following condition. When 2 or more indoor units are connected to an outdoor unit, indoor controller board could not receive a signal for 3 minutes from outdoor controller circuit board, a signal which allows outdoor controller circuit board to transmit signals.",
   "causes": [
    "Contact failure, short circuit or miswiring (converse wiring) of indoor/outdoor unit connecting wire.",
    "Defective transmitting receiving circuit of outdoor controller circuit board.",
    "Defective transmitting receiving circuit of indoor controller board.",
    "Noise has entered into indoor/outdoor unit connecting wire.",
    "Defective fan motor",
    "Defective rush current resistor of outdoor power circuit board ote: Refer also to the Service Handbook for the indoor units."
   ],
   "checks": [
    "Check disconnecting or looseness of indoor /outdoor unit connecting wire of indoor unit or outdoor unit. Check all the units in case of twin/triple/quadruple indoor unit system.",
    "Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board or outdoor controller circuit",
    "Turn the power off, and detach fan motor from connector (CNF1, 2). Then turn the power on again. If abnormality is not displayed, replace fan motor. If abnormality is displayed, replace outdoor controller circuit board.",
    "Check the rush current resistor on outdoor power circuit board with tester. If open is detected, replace the power circuit board."
   ],
   "page": 288,
   "pageLabel": "chapter 7 - 71",
   "section": "7-8-21",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6841",
   "codes": [
    "6841"
   ],
   "kind": "Error",
   "name": "A control communication synchronism not recover",
   "meaning": "Indoor/outdoor unit communication error (Outdoor unit) Abnormal if \"0\" receiving is detected 30 times continuously though outdoor controller circuit board has transmitted \"1\". Abnormal if outdoor controller circuit board could not find blank of transmission path for 3 minutes.",
   "causes": [
    "Indoor/outdoor unit connecting wire has contact failure.",
    "Defective communication circuit of outdoor controller circuit board.",
    "Noise has entered power supply.",
    "Noise has entered indoor/outdoor unit connecting wire."
   ],
   "checks": [
    "Check disconnection or looseness of indoor/ outdoor unit connecting wire.",
    "Turn the power off, and on again to check.",
    "Replace outdoor controller circuit board if abnormality is displayed again."
   ],
   "page": 288,
   "pageLabel": "chapter 7 - 71",
   "section": "7-8-22",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6842",
   "codes": [
    "6842"
   ],
   "kind": "Error",
   "name": "Indoor-outdoor communication: Transmission error",
   "meaning": "Indoor/outdoor unit communication error (Transmitting error) Abnormal if \"1\" receiving is detected 30 times continuously though indoor controller board has transmitted \"0\".",
   "causes": [
    "Defective transmitting receiving circuit of indoor controller board",
    "Noise has entered into power supply.",
    "Noise has entered into outdoor control wire."
   ],
   "checks": [
    "Turn the power off, and on again to check. If abnormality generates again, replace indoor"
   ],
   "page": 289,
   "pageLabel": "chapter 7 - 72",
   "section": "7-8-23",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6843",
   "codes": [
    "6843"
   ],
   "kind": "Error",
   "name": "A control communication start bit detection error",
   "meaning": "Indoor/outdoor unit communication error Abnormal if indoor controller board could not receive any signal normally for 6 minutes after turning the power on. Abnormal if indoor controller board could not receive any signal normally for 3 minutes. Consider the unit as abnormal under the following condition. When 2 or more indoor units are connected to an outdoor unit, indoor controller board could not receive a signal for 3 minutes from outdoor controller circuit board, a signal which allows outdoor controller circuit board to transmit signals.",
   "causes": [
    "Contact failure, short circuit or miswiring (converse wiring) of indoor/outdoor unit connecting wire",
    "Defective transmitting receiving circuit of outdoor controller circuit board.",
    "Defective transmitting receiving circuit of indoor controller board.",
    "Noise has entered into indoor/outdoor unit connecting wire.",
    "Defective fan motor",
    "Defective rush current resistor of outdoor power circuit board or code definition control communication start bit detection error or definition and error detection method ndoor/outdoor unit communication error (Outdoor unit) bnormal if outdoor controller circuit board could not receive anything normally se, check method and remedy Cause",
    "Contact failure of indoor/outdoor unit connecting wire",
    "Defective communication circuit of outdoor controller circuit board",
    "Defective communication circuit of indoor controller board",
    "Noise has entered into indoor/outdoor unit connecting wire."
   ],
   "checks": [
    "Check disconnecting or looseness of indoor /outdoor unit connecting wire of all indoor units or outdoor units.",
    "Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board or outdoor controller circuit",
    "Note: other indoor controller board may have defect.",
    "Turn the power off, and detach fan motor from connector (CNF1, 2). Then turn the power on again. If abnormality is not displayed, replace fan motor. If abnormality is displayed, replace outdoor controller circuit board.",
    "Check the rush current resistor on outdoor power circuit board with tester. If open is detected, replace the power circuit board.",
    "Check disconnection or looseness of indoor/ outdoor unit connecting wire of indoor or outdoor units.",
    "Turn the power off, and on again to check.",
    "Replace indoor controller board or outdoor controller circuit board if abnormality is dis-"
   ],
   "page": 290,
   "pageLabel": "chapter 7 - 73",
   "section": "7-8-24",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "6846",
   "codes": [
    "6846"
   ],
   "kind": "Error",
   "name": "Start-up time over",
   "meaning": "Start-up time over The unit cannot finish start-up process within 4 minutes after power on.",
   "causes": [
    "Contact failure of indoor/outdoor unit connecting wire",
    "Diameter or length of indoor/outdoor unit connecting wire is out of specified capacity.",
    "2 or more outdoor units have refrigerant address \"0\". (In case of group control)",
    "Noise has entered into power supply or indoor/outdoor unit connecting wire. ote: Refer also to the Service Handbook for the indoor units."
   ],
   "checks": [
    "Check disconnection or looseness or polarity of indoor/outdoor unit connecting wire of indoor and outdoor units.",
    "Check the following: Diameter of the cables used for indoor-outdoor lines; maximum line distance between indoor and outdoor units (max. 50 m); maximum line distance between indoor units (daisy-changed cables) (max. 30 m); and if flat cables such as VVF is used, make sure they are connected in the order of S1, S2, and S3.",
    "When units are controlled as groups, check the refrigerant address (SW1 (3-6) on the outdoor unit control board settings) for duplicates.",
    "Check the transmission lines for problems."
   ],
   "page": 291,
   "pageLabel": "chapter 7 - 74",
   "section": "7-8-25",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7100",
   "codes": [
    "7100"
   ],
   "kind": "Error",
   "name": "Total capacity error",
   "meaning": "The model total of indoor units in the system with one outdoor unit exceeds limitations.",
   "causes": [
    "The Qj total of indoor units in the system with",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly.",
    "The outdoor unit and the auxiliary unit (OS) that is connected to the same system are not properly connected."
   ],
   "checks": [
    "Check the Qj total (capacity code total) of indoor units connected.",
    "Check the Qj setting (capacity code) of the connected indoor unit set by the switch (SW2 on indoor unit board).",
    "When the model name set by the switch is different from that of the unit connected, turn off the power source of the outdoor and the indoor units, and change the setting of the Qj (capacity code).",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board).",
    "Confirm that the TB3 on the OC and OS are properly connected."
   ],
   "page": 292,
   "pageLabel": "chapter 7 - 75",
   "section": "7-9-1",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7101",
   "codes": [
    "7101"
   ],
   "kind": "Error",
   "name": "Capacity code setting error",
   "meaning": "Connection of incompatible (wrong capacity code) indoor unit or outdoor unit",
   "causes": [
    "The model name (capacity code) set by the",
    "The model selection switches (SW5-3 - 5-8) on the outdoor unit are set incorrectly."
   ],
   "checks": [
    "Check the model name (capacity code) of the indoor unit which has the error source address set by the switch (SW2 on indoor unit board).",
    "When the model name set by the switch is different from that of the unit connected, turn off the power source of the outdoor and the indoor units, and change the setting of the capacity code.",
    "Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-3 - 5-8 on the outdoor unit control board)."
   ],
   "page": 293,
   "pageLabel": "chapter 7 - 76",
   "section": "7-9-2",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7102",
   "codes": [
    "7102"
   ],
   "kind": "Error",
   "name": "Wrong number of connected units",
   "meaning": "The number of connected indoor units is \"0\" or exceeds the allowable value.",
   "causes": [
    "Number of indoor units connected to the outdoor terminal block (TB3) for indoor/ outdoor transmission lines exceeds limitations described below.",
    "Disconnected transmission line from the outdoor unit or BC controller",
    "Short-circuited transmission line",
    "The model selection switch (SW5-7) on the outdoor unit is set to OFF. (Normally set to ON)",
    "Outdoor unit address setting error The outdoor units in the same refrigerant circuit do not have sequential address numbers."
   ],
   "checks": [
    "1) Check whether the number of units connected to the outdoor terminal block (TB3) for indoor/ outdoor transmission lines does not exceed the limitation. (See",
    "(1) and (2) on the left.)",
    "2) Check (2) - (3) on the left.",
    "3) Check whether the transmission line for the terminal block for centralized control (TB7) is not connected to the terminal block for the indoor/outdoor transmission line (TB3).",
    "4) Check the setting for the model selection switch on the outdoor unit (Dipswitches SW5-7 on the outdoor unit control board)."
   ],
   "page": 294,
   "pageLabel": "chapter 7 - 77",
   "section": "7-9-3",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7105",
   "codes": [
    "7105"
   ],
   "kind": "Error",
   "name": "Address setting error",
   "meaning": "Erroneous setting of OC unit address Erroneous setting of BC controller address",
   "causes": [],
   "checks": [
    "Outdoor unit Erroneous setting of OC unit address Check that the outdoor unit and BC controller BC controller The address of outdoor unit is not being set to 51 - addresses are set to 00 or a number between 100. 51 and 100.",
    "The address of BC controller is not set to 51 - 100. If the outdoor unit address is out of the valid range, reset the address with the power to the outdoor unit turned off.",
    "If the BC controller address is out of the valid range, reset the address with the power to both the outdoor unit and BC controller turned off."
   ],
   "page": 295,
   "pageLabel": "chapter 7 - 78",
   "section": "7-9-4"
  },
  {
   "code": "7106",
   "codes": [
    "7106"
   ],
   "kind": "Error",
   "name": "Attribute setting error",
   "meaning": "",
   "causes": [],
   "checks": [
    "- A remote controller for use with indoor To operate the OA processing unit directly via a reunits, such as the MA remote controller, is mote controller for use with indoor units, such as the connected to the OA processing unit whose MA remote controller, set the DIP SW 3-1 on the OA attribute is FU.",
    "Operation Method SW3-1 Interlocked operation with the indoor unit OFF Direct operation via the ON MA remote controller"
   ],
   "page": 295,
   "pageLabel": "chapter 7 - 78",
   "section": "7-9-5",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7107",
   "codes": [
    "7107"
   ],
   "kind": "Error",
   "name": "Port setting error",
   "meaning": "The port with wrong number is connected to the indoor unit.The model total connected to the port is greater than the specification.",
   "causes": [
    "Model total of indoor units per each port or per each port merge is greater than the specification. Total port number Model total Single branching 54 Two branches merge 96",
    "4 or more indoor units are connected to the same port.",
    "When two ports are used, the port with the smaller number is not connected to the indoor unit.",
    "For the address of the BC controller (Sub 1 - 11), 50 is not added to the smallest indoor unit address, which is connected to the BC controller (Sub 1 11).",
    "In the system to which multiple BC controllers are connected, the indoor unit address connected to the BC controller is not set as shown below. (i) The indoor unit address which is connected to the BC controller (main) (ii) The indoor unit address which is connected to the BC controller (Sub N) (iii) The indoor unit address which is connected to the BC controller (Sub N +"
   ],
   "checks": [
    "Before resetting the port number using the port number setting switch or the model using the model (capacity code) setting switch, turn off the power of the outdoor unit, the BC controller and the indoor unit."
   ],
   "page": 296,
   "pageLabel": "chapter 7 - 79",
   "section": "7-9-6",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7110",
   "codes": [
    "7110"
   ],
   "kind": "Error",
   "name": "Connection information signal transmission/reception error",
   "meaning": "The given indoor unit is inoperable because it is not properly connected to the outdoor unit in the same system.",
   "causes": [
    "Power to the transmission booster is cut off.",
    "Power resetting of the transmission booster and outdoor unit.",
    "Wiring failure between OC and OS",
    "Broken wire between OC and OS.",
    "The model selection switch (SW5-7) on the outdoor unit is set to OFF. (Normally set to ON)"
   ],
   "checks": [
    "1) Confirm that the power to the transmission booster is not cut off by the booster being connected to the switch on the indoor unit. (The unit will not function properly unless the transmission booster is turned on.)",
    "→Reset the power to the outdoor unit.",
    "2) Confirm that the TB3 on the OC and OS are properly connected.",
    "3) Check the model selection switch on the outdoor unit (Dipswitch SW5-7 on the control"
   ],
   "page": 297,
   "pageLabel": "chapter 7 - 80",
   "section": "7-9-7",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7111",
   "codes": [
    "7111"
   ],
   "kind": "Error",
   "name": "Remote controller sensor fault",
   "meaning": "This error occurs when the temperature data is not sent although the remote controller sensor is specified.",
   "causes": [],
   "checks": [
    "Indoor unit The remote controller without the temperature Replace the remote controller with the one OA process- sensor (the wireless remote controller or the with built-in temperature sensor. ing unit ME compact remote controller (mounted type)) is used and the remote controller sensor for the indoor unit is specified. (SW1-1 is ON.)"
   ],
   "page": 297,
   "pageLabel": "chapter 7 - 80",
   "section": "7-9-8"
  },
  {
   "code": "7113",
   "codes": [
    "7113"
   ],
   "kind": "Error",
   "name": "Function setting error (improper connection of CNTYP)",
   "meaning": "",
   "causes": [
    "Wiring fault",
    "Loose connectors, short-circuit, contact failure",
    "Incompatible control board and INV board (replacement with a wrong circuit board)",
    "DIP SW setting error on the control board Error source BC controller"
   ],
   "checks": [
    "(Detail code 15)",
    "1) Check the connector CNTYP5 on the control board for proper connection.",
    "2) Check the connector CNTYP4 on the control board for proper connection. (Detail code 14)",
    "1) Check the settings of SW5-3 through SW5-6 on the control board.",
    "2) Check the connector CNTYP4 on the control board for proper connection. (Detail code 12)",
    "1) Check the settings of SW5-3 through SW5-6 on the control board.",
    "2) Check the connector CNTYP2 on the control board for proper connection.",
    "3) Check the connector CNTYP5 on the control board for proper connection.",
    "4) Check the connector CNTYP on the INV board for proper connection. (Detail code 16)",
    "1) Check the settings of SW5-3 through SW5-6 on the control board.",
    "2) Check the connector CNTYP5 on the control board for proper connection.",
    "3) Check the connector CNTYP2 on the control board for proper connection.",
    "4) Check the wiring between the control board and INV board.",
    "Refer to the following page(s). [7-2-1 Error Code [0403]]",
    "5) Check the connector CNTYP on the INV board for proper connection. (Detail codes 56, 66)",
    "1) Check the settings of SW5-3 through SW5-6 on the control board.",
    "2) Check the wiring between the control board and the Fan INV board.",
    "Refer to the following page(s). [7-2-1 Error Code [0403]]",
    "3) Make sure the FAN INV board has been properly replaced. (Detail code 0, 1, 5, 6)",
    "1) Check the wiring between the control board and INV board.",
    "Refer to the following page(s). [7-2-1 Error Code [0403]]",
    "2) Check the settings of SW5-3 through SW5-6 on the control board.",
    "3) Check the connector CNTYP5 on the control board for proper connection. (Detail code Miscellaneous) *If a set-model-name identification error occurs, check the detail code on the unit on which the error occurred. The detail code that appears on other units will be different from the ones shown above.",
    "Cause Check method and remedy",
    "(1) Wiring fault 1) Check the connector TYP1 on the control board.",
    "(2) Loose connectors, short-cir- 2) Check the settings of SW4-1, SW5-7, and SW5-8 on the control board.",
    "(3) DIP SW setting error on the control board"
   ],
   "page": 298,
   "pageLabel": "chapter 7 - 81",
   "section": "7-9-9",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7117",
   "codes": [
    "7117"
   ],
   "kind": "Error",
   "name": "Model setting error",
   "meaning": "",
   "causes": [
    "Wiring fault",
    "Loose connectors, short-circuit, con-"
   ],
   "checks": [
    "(Detail code 15)",
    "Check the connector CNTYP5 on the control board for proper connection. (Detail code 14)",
    "1) Check the connector CNTYP4 on the control board for proper connection. (Detail code 12)",
    "1) Check the connector CNTYP2 on the control board for proper connection.",
    "2) Check the connector CNTYP5 on the control board for proper connection.",
    "3) Check the connector CNTYP on the INV board for proper connection. (Detail code 16)",
    "1) Check the connector CNTYP5 on the control board for proper connection.",
    "2) Check the connector CNTYP2 on the control board for proper connection.",
    "3) Check the wiring between the control board and INV board.",
    "Refer to the following page(s). [7-2-1 Error Code [0403]]",
    "4) Check the connector CNTYP on the INV board for proper connection. (Detail codes 56, 66)",
    "1) Check the wiring between the control board and the Fan INV board.",
    "Refer to the following page(s). [7-2-1 Error Code [0403]]",
    "2) Make sure the FAN INV board has been properly replaced. (Detail code 0, 1, 5, 6)",
    "1) Check the wiring between the control board and INV board.",
    "Refer to the following page(s). [7-2-1 Error Code [0403]]",
    "2) Check the settings of SW5-3 through SW5-6 on the control board.",
    "3) Check the connector CNTYP5 on the control board for proper connection. (Detail code Miscellaneous) *If a set-model-name identification error occurs, check the detail code on the unit on which the error occurred.",
    "The detail code that appears on other units will be different from the ones shown above."
   ],
   "page": 300,
   "pageLabel": "chapter 7 - 83",
   "section": "7-9-10",
   "note": "Part of this code's check table or flowchart is not shown here. Open the cited page for the full steps."
  },
  {
   "code": "7130",
   "codes": [
    "7130"
   ],
   "kind": "Error",
   "name": "Incompatible unit combination",
   "meaning": "The check code will appear when the indoor units and BC controller with different refrigerant systems are connected or when the combination of the outdoor units is not as per [2-1 System Configurations].",
   "causes": [
    "Indoor units for use with different refrigerant systems The connected indoor unit is for use with R22 or R407C. Incorrect type of indoor units are connected. The M-NET connection adapter is connected to the indoor unit system in a system in which the Slim Model (A control) of units are connected to the M-NET.",
    "Combination of outdoor units The outdoor unit (OC) is EP192 to EP240. The combination of the outdoor units is not as per [2-1 System Configurations]. In addition, the connected outdoor units cannot mix old and new model names. Due to a function setting failure in the BC controller, the BC controller is recognized as intended for use with R22 or R407C only.",
    "Wiring fault",
    "Loose connectors, short-circuit, contact failure"
   ],
   "checks": [
    "Check the connected indoor unit model.",
    "Check whether the connecting adapter for M-NET is not connected to the indoor unit. (Connect the connecting adapter for M-NET to the outdoor unit.)",
    "Check the model name of the outdoor units (OC) and (OS).",
    "Check whether the combination of the outdoor units is as per [2-1 System Configurations].",
    "Check the connector TYP1 on the control board of the BC controller."
   ],
   "page": 301,
   "pageLabel": "chapter 7 - 84",
   "section": "7-9-11"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
