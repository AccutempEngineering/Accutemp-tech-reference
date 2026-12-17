/* Mitsubishi City Multi water-source (PQHY/PQRY) error codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "mitsubishi-pqhy-pqry",
 "startupList": "mitsubishi-pqhy-pqry",
 "brand": "Mitsubishi Electric",
 "family": "City Multi water-source VRF (PQHY heat pump, PQRY heat recovery, indoor)",
 "label": "Mitsubishi City Multi Water-Source (PQHY/PQRY)",
 "modelPrefixes": [
  "PQHY",
  "PQRY"
 ],
 "modelNote": "Water-source outdoor (heat source) models start with PQHY (heat pump) or PQRY (heat recovery). Written for PQHY-P and PQRY-P TLMU-A1/-A2 and YLMU-A1/-A2. TLMU and YLMU models have separate entries for some inverter codes; check the model on the nameplate. Other water-source generations can use different checks; use that model's service handbook on MyLinkDrive or call the office.",
 "source": {
  "name": "Mitsubishi Electric CITY MULTI PQRY / PQHY-P TLMU / YLMU-A2 Service Handbook, HWE1414C (MyLinkDrive)",
  "url": "https://www.mylinkdrive.com/viewPdf?srcUrl=http://docs.mylinkdrive.com/DAMRoot/Original/10007%5CM_PQRY_PQHY%20A2_SERVICE.pdf",
  "note": "Mitsubishi Electric MyLinkDrive (USA). Page numbers are PDF pages; the printed page number is shown too."
 },
 "refrigerant": true,
 "codeNote": "City Multi shows a 4-digit error code on the remote or centralized controller and on the heat source unit LED. Inverter and sensor errors also show a detail code. Type the 4-digit code, or the code and detail code like 4220-108.",
 "entries": [
  {
   "code": "0403",
   "codes": [
    "0403"
   ],
   "kind": "Error, Heat source unit",
   "name": "Serial communication error",
   "meaning": "Serial communication error between the control board and the INV board on the compressor. Detail code 01: Between the control board and the INV board",
   "causes": [
    "(1) Faulty wiring",
    "(2) INV board failure and Control board failure"
   ],
   "checks": [
    "(1) Check the following wiring connections. 1) Between Control board and INV board: Control board CN61 to INV board CN2; Control board CN4 to INV board CN4(or CN43); Control board CN2 to INV board CN5V.",
    "(2) Replace the INV board or the Fan board when the power turns on automatically, even if the power source is reset.",
    "Note: Refer to section -6- \"Inverter\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 280,
   "pageLabel": "271",
   "section": "IX [2]"
  },
  {
   "code": "0403",
   "codes": [
    "0403"
   ],
   "kind": "Error, Indoor unit",
   "name": "Panel communication error (Indoor unit)",
   "meaning": "This error is detected when indoor units cannot successfully receive the signals from the Auto filter cleaning unit for one minute.",
   "causes": [
    "(1) Incorrect switch setting on the indoor unit circuit board",
    "(2) Power wire that connects the circuit board on the indoor unit and the circuit board on the cleaning unit is loose.",
    "(3) Communication wire that connects the circuit board on the indoor unit and the circuit board on the cleaning unit is loose.",
    "(4) Panel transceiver circuit fault (cleaning unit)",
    "(5) Panel transceiver circuit fault (indoor unit)",
    "(6) Electrical interference on the cleaning unit's communication cable"
   ],
   "checks": [
    "(1) Check SW3-3 on the indoor unit circuit board. Set SW3-3 to ON only when connecting an auto filter cleaning unit.",
    "(2) Check the LED1 (cleaning unit circuit board (microcomputer power)). Lit: Power is supplied properly. Unlit: Check for loose or disconnected power wire between the indoor unit circuit board (CNAC) and the cleaning unit circuit board (CN3A).",
    "(3) through (6): Check the LED4 (cleaning unit circuit board (communication)). Blinking: Normal communication. Unlit: Check for loose or disconnected communication wire between the indoor unit circuit board (CN3G) and the cleaning unit circuit board (CN3G).",
    "If the LED blinks at irregular intervals (normally blinks at 0.5-second intervals), electrical interference is suspected.",
    "Check the items above, turn the power off, and turn the power back on. If the error persists, replace either the cleaning unit circuit board or the indoor unit circuit board."
   ],
   "page": 280,
   "pageLabel": "271",
   "section": "IX [2]"
  },
  {
   "code": "0404",
   "codes": [
    "0404"
   ],
   "kind": "Error",
   "name": "A control communication reception error",
   "meaning": "Indoor controller board. Abnormal if data cannot be read normally from the nonvolatile memory of the indoor controller board.",
   "causes": [
    "Defective indoor controller board"
   ],
   "checks": [
    "Replace indoor controller board."
   ],
   "page": 281,
   "pageLabel": "272",
   "section": "IX [2]"
  },
  {
   "code": "1102",
   "codes": [
    "1102"
   ],
   "kind": "Error",
   "name": "Discharge temperature fault",
   "meaning": "1) If the discharge temperature of 120 °C [248°F] or more is detected during the operation (the first detection), the heat source unit stops once, turns to anti-restart mode for 3 minutes, and restarts after 3 minutes automatically. 2) If the discharge temperature of 120° C [248°F] or more is detected again (the second detection) within 30 minutes (PQRY: 5 minutes) after the second stop of the heat source unit described above, the mode will be changed to 3 - minute restart mode, then the heat source unit will restart in 3 minutes. 3) If the discharge temperature of 120°C [248°F] or more is detected (the 31st (PQRY: third) detection) within 30 minutes (PQRY: 5 minutes) after the stop of the heat source unit described above, the heat source unit will make an error stop, and the error code \"1102\" will be displayed. 4) If the discharge temperature of 120°C [248°F] or more is detected more than 30 minutes (PQRY: 5 minutes) after the previous stop of the heat source unit, the detection is regarded as the first detection, and the operation described in step 1 above will start. 5) For 30 minutes (PQRY: 5 minutes) after the stop (e.g. the first stop or the second stop) of the heat source unit, preliminary errors will be displayed on the LED display.",
   "causes": [
    "(1) Gas leak, gas shortage",
    "(2) Overload operation",
    "(3) LEV failure on the indoor unit",
    "(4) BC controller LEV malfunction. Cooling only: LEV3; Cooling main: LEV1,2,3; Heating only or heating main: LEV3",
    "(5) BC controller SVM1 and 2 malfunction -> Cooling only or defrost",
    "(6) BC controller SVA malfunction -> Cooling only or cooling main",
    "(7) BC controller SVB malfunction -> Heating only or heating main",
    "(8) Solenoid valve SV malfunction 4a-4d,7a,7b: heating only, heating main",
    "(9) Heat source unit LEV1,LEV6, LEV7 actuation failure",
    "(10) Port address setting error.",
    "(11) Closed ball valve",
    "(12) Insufficient heat source water flow, heat source water supply cutoff, dirty or clogged water heat exchanger → Heating",
    "(13) Gas leak between low and high pressures (4-way valve failure, Compressor failure, Solenoid valve (SV1a) failure)",
    "(14) Thermistor failure (TH4)",
    "(15) Input circuit failure on the controller board thermistor"
   ],
   "checks": [
    "(1) Refer to the page on refrigerant amount evaluation.",
    "(2) Check operating conditions and operation status of indoor/heat source units.",
    "(3) through (9): Perform a heating operation and check the operation. Cooling: LEV on the indoor unit; BC controller LEV1,2,3; Heat source unit LEV1,LEV7; BC controller SVM1,2; BC controller SVA,C. Heating: LEV on the indoor unit; Heat source unit LEV6,LEV7,SV4a - 4d,7a,7b; BC controller LEV3; BC controller SVB. Refer to the page on troubleshooting LEV.",
    "(10) Confirm the port address of the indoor unit.",
    "(11) Confirm that the ball valve is fully open.",
    "(12) Check the water heat exchanger for clogging. Check the heat source water circulation pump.",
    "(13) Perform a cooling or heating operation and check the operation.",
    "(14) Check the thermistor resistor.",
    "(15) Check the inlet air temperature on the LED monitor."
   ],
   "page": 282,
   "pageLabel": "273",
   "section": "IX [2]"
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
    "(1) Inner pressure drop due to a leakage.",
    "(2) Low pressure sensor failure",
    "(3) Short-circuited pressure sensor cable due to torn outer rubber",
    "(4) A pin on the male connector is missing.",
    "(5) Disconnected wire",
    "(6) Failure of the low pressure input circuit on the controller board"
   ],
   "checks": [
    "(1) through (6): Refer to the section on troubleshooting the low pressure sensor."
   ],
   "page": 283,
   "pageLabel": "274",
   "section": "IX [2]"
  },
  {
   "code": "1302",
   "codes": [
    "1302"
   ],
   "kind": "Error, High pressure fault 1 (Heat source unit)",
   "name": "High pressure fault 1 (Heat source unit)",
   "meaning": "1) If the pressure of 3.78MPa [548psi] or higher is detected by the pressure sensor during operation (the first detection), the heat source stops once, turns to antirestart mode for 3 minutes, and restarts after 3 minutes automatically. 2) If the pressure of 3.78MPa [548psi] or higher is detected by the pressure sensor again (the second detection) within 30 minutes after the first stop of the heat source unit, the heat source unit stops once, turns to anti-restart mode for 3 minutes, and restarts after 3 minutes automatically. 3) If the pressure of 3.87MPa [561psi] or higher is detected by the pressure sensor (the third (PQRY: 16th) detection) within 30 minutes of the second stop of the heat source unit, the heat source unit will make an error stop, and the error code \"1302\" will be displayed. 4) If the pressure of 3.78MPa [548psi] or higher is detected more than 30 minutes after the stop of the heat source unit, the detection is regarded as the first detection, and the operation described in step 1 above will start. 5) For 30 minutes after the stop of the heat source unit, preliminary errors will be displayed on the LED display. 6) The heat source unit makes an error stop immediately when not only the pressure sensor but also the pressure switch detects 4.15+0,-0.15 MPa [601+0,-22 psi] 7) Open phase due to unstable power supply voltage may cause the pressure switch to malfunction or cause the units to come to an abnormal stop.",
   "causes": [
    "(1) Indoor unit LEV actuation failure → Heating",
    "(2) BC controller LEV malfunction. Heating only or heating main: Indoor LEV 3",
    "(3) BC controller SVM1 and 2 malfunction ->Cooling only",
    "(4) BC controller SVA and SVC malfunction ->Cooling only or cooling main",
    "(5) BC controller SVB malfunction ->Heating only or heating main",
    "(6) Heat source unit LEV7 actuation failure →Cooling",
    "(7) Port address setting error.",
    "(8) Refrigerant service valve actuation failure",
    "(9) Short cycle on the indoor unit side",
    "(10) Clogged filter on the indoor unit",
    "(11) Reduced air flow due to dirty fan on the indoor unit fan",
    "(12) Dirty heat exchanger of the indoor unit",
    "(13) Insufficient heat source water flow",
    "(14) Heat source water supply cutoff",
    "(15) Dirty or clogged water heat exchanger. Items (13) through (15) above reduce the condensing capability of the unit, resulting in high-pressure rise during heating operation.",
    "(16) Solenoid valve (SV1a) malfunction. The by-pass valve (SV1a) can not control rise in high pressure.",
    "(17) Thermistor failure (TH3, TH7)",
    "(18) Pressure sensor failure",
    "(19) Failure of the thermistor input circuit and pressure sensor input circuit on the controller board",
    "(20) Thermistor mounting problem (TH3, TH7)",
    "(21) Disconnected male connector on the pressure switch (63H1) or disconnected wire",
    "(22) Voltage drop caused by unstable power supply voltage",
    "(23) SW4(810) setting error",
    "(24) Broken the water flow rate control valve"
   ],
   "checks": [
    "(1) through (6): Perform a heating operation and check the operation. Cooling: LEV on the indoor unit; Heat source unit LEV7; BC controller LEV1,2,3; BC controller SVM1,1b,2,2b; BC controller SVA. Heating: LEV on the indoor unit; Heat source unit LEV7; BC controller LEV3; BC controller SVM2,2b; BC controller SVB. Refer to the page on troubleshooting for LEV and solenoid valve.",
    "(7) Confirm the port address of the indoor unit.",
    "(8) Confirm that the refrigerant service valve is fully open.",
    "(9) through (12): Check the indoor units for problems and correct them, if any.",
    "(13) through (15): Check the water heat exchanger for clogging. Check the heat source water circulation pump.",
    "(16) Refer to the section on troubleshooting the solenoid valve.",
    "(17) Check the thermistor resistor.",
    "(18) Refer to the page on the troubleshooting of the high pressure sensor.",
    "(19) Check the sensor temperature/pressure on the LED monitor.",
    "(20) Check the sensor temperature/pressure on the LED monitor.",
    "(22) Check the input voltage at the power supply terminal TB1.",
    "(23) When using the water flow rate control valve, check the type of valve and setting the switch in the following. *SW4(810) is OFF: 0 V (Fully open), 10 V (Fully closed). *SW4(810) is ON: 0 V (Fully closed), 10 V (Fully open).",
    "(24) Replace the water flow rate control valve"
   ],
   "page": 284,
   "pageLabel": "275",
   "section": "IX [2]"
  },
  {
   "code": "1302",
   "codes": [
    "1302"
   ],
   "kind": "Error, High pressure fault 2 (Heat source unit)",
   "name": "High pressure fault 2 (Heat source unit)",
   "meaning": "If the pressure of 0.098MPa [14psi] or lower is registered on the pressure sensor immediately before start-up, it will trigger an abnormal stop, and error code \"1302\" will be displayed.",
   "causes": [
    "(1) Inner pressure drop due to a leakage.",
    "(2) Pressure sensor failure",
    "(3) Shorted-circuited pressure sensor cable due to torn outer rubber",
    "(4) A pin on the male connector on the pressure sensor is missing or contact failure",
    "(5) Disconnected pressure sensor cable",
    "(6) Failure of the pressure sensor input circuit on the controller board"
   ],
   "checks": [
    "(1) through (6): Refer to the page on the troubleshooting of the high pressure sensor."
   ],
   "page": 286,
   "pageLabel": "277",
   "section": "IX [2]"
  },
  {
   "code": "1500",
   "codes": [
    "1500"
   ],
   "kind": "Error",
   "name": "Refrigerant overcharge",
   "meaning": "An error can be detected by the discharge temperature superheat. 1) If the formula \"TdSH ≤ 10°C [18°F]\" is satisfied during operation (first detection), the heat source unit stops, goes into the 3-minute restart mode, and starts up in three minutes. 2) If the formula \"TdSH ≤ 10°C [18°F]\" is satisfied again within 40 minutes (PQRY: 30 minutes) of the first stoppage of the heat source unit (second detection), the unit comes to an abnormal stop, and the error code \"1500\" appears. 3) If the formula \"TdSH ≤ 10°C [18°F]\" is satisfied 40 minutes (PQRY: 30 minutes) or more after the first stoppage of the heat source unit, the same sequence as Item \"1 above (first detection) is followed. 4) For 40 minutes (PQRY: 30 minutes) after the stop of the heat source unit, preliminary errors will be displayed on the LED display.",
   "causes": [
    "(1) Overcharged refrigerant",
    "(2) Thermistor input circuit failure on the control board",
    "(3) Faulty mounting of thermistor (TH4)",
    "(4) Heat source unit LEV6 and LEV7 actuation failure →Heating"
   ],
   "checks": [
    "(1) Refer to the page on refrigerant amount evaluation.",
    "(2) Check the temperature and pressure readings on the sensor that are displayed on the LED monitor.",
    "(3) Check the temperature and pressure readings on the thermistor that are displayed on the LED monitor.",
    "(4) Refer to the section on troubleshooting the LEV."
   ],
   "page": 286,
   "pageLabel": "277",
   "section": "IX [2]"
  },
  {
   "code": "2000",
   "codes": [
    "2000"
   ],
   "kind": "Error",
   "name": "Pump interlock error",
   "meaning": "1) This error is detected by the pump interlock circuit (TB8 3-4). 2) If it is detected that the pump interlock circuit (TB8 3-4) is open (first detection) during operation or immediately before startup, the heat source unit stops and goes into the 3-minute restart delay mode. 3) If the pump interlock circuit (TB8 3-4) has remained open for continuous 10 minutes (second detection) since the first stoppage of the heat source unit, the unit will make an abnormal stop, and the error code \"2000\" appears on the LED. 4) For the 10 minutes from the time the heat source stopped is considered a preliminary error, and it is indicated on the LED. During pump interlock preliminary error, while the pump interlock circuit (TB8 3-4) is open, the compressor isn’t operated. 5) This error is indicated on the LED only when Dip switch SW4 No.919(SW6-10: ON) on the control board of the heat source unit is set to OFF.",
   "causes": [
    "(1) Heat source water circulation pump fault",
    "(2) Broken wire",
    "(3) Loose connectors or contact failure",
    "(4) Interlock signal input circuit fault on the I/O board",
    "(5) Interlock signal input circuit fault on the control board",
    "(6) SW4(917) setting error",
    "(7) SW4(901) and SW4(917) setting error",
    "(8) SW4(810) setting error",
    "(9) Broken the water flow rate control valve",
    "(10) Broken the water flow switch"
   ],
   "checks": [
    "(1) Operate the pump, and check for proper operation.",
    "(2) Check the field wiring for proper installation and conduction.",
    "(3) Check the control board connector CNOUT, CN63PW, CNAC2, CN510, and I/O board connector CNOUT2, CNPW, CNAC4, TB9 for proper connection.",
    "(4) (5) Replace the I/O board. If the problem persists, replace the control board.",
    "(6) When using pump operation ON signal, set SW4(917) to ON.",
    "(7) When using the water flow rate control valve, check the setting the switches in the following combinations. *Set SW4(901) to OFF and SW4(917) to ON. *Set SW4(901) to ON and SW4(917) to OFF.",
    "(8) When using the water flow rate control valve, check the type of valve and setting the switch in the following. *SW4(810) is OFF: 0 V (Fully open), 10 V (Fully closed). *SW4(810) is ON: 0 V (Fully closed), 10 V (Fully open).",
    "(9) Replace the water flow rate control valve",
    "(10) Replace the water flow switch"
   ],
   "page": 287,
   "pageLabel": "278",
   "section": "IX [2]"
  },
  {
   "code": "2134",
   "codes": [
    "2134"
   ],
   "kind": "Error",
   "name": "Abnormal water temperature",
   "meaning": "1) If a water inlet pipe temperature (TH7) of 5°C[41ºF] or below OR 50°C[122ºF] or above OR a water outlet temperature (TH8) of 70°C[158ºF] or above is detected (first detection) during operation, the heat source unit stops, goes into the 3-minute restart delay mode, and automatically restarts after three minutes. 2) If a water inlet pipe temperature (TH7) of 5°C[41ºF] or below OR 50°C[122ºF] or above OR a water outlet temperature (TH8) of 70°C[158ºF] or above is detected again (second detection) within 30 minutes of the first stoppage of the heat source unit, the unit will make an abnormal stop, and the error code \"2134\" appears on the LED. 3) If a water inlet pipe temperature (TH7) of 5°C[41ºF] or below OR 50°C[122ºF] or above OR a water outlet temperature (TH8) of 70°C[158ºF] or above is detected after 30 minutes of the first stoppage of the heat source unit, this is considered as the first detection, and the sequence as described in section 1) above is followed. 4) The period of 30 minutes after a stoppage of the heat source unit is considered a preliminary error, and a preliminary error code appears on the LED display.",
   "causes": [
    "(1) Heat source water circulation pump fault",
    "(2) Cooling tower or heater problem",
    "(3) Thermistor fault (TH7, TH8)",
    "(4) Thermistor signal input circuit fault on the control board",
    "(5) Improper installation of thermistor (TH7, TH8)"
   ],
   "checks": [
    "(1) Operate the pump, and check for proper operation.",
    "(2) Check the cooling tower and heater, and correct any problems found.",
    "(3) Check thermistor resistance.",
    "(4) Check the sensor reading on the LED.",
    "(5) Check the sensor reading on the LED."
   ],
   "page": 288,
   "pageLabel": "279",
   "section": "IX [2]"
  },
  {
   "code": "2135",
   "codes": [
    "2135"
   ],
   "kind": "Error",
   "name": "Water heat exchanger freeze up",
   "meaning": "1) If either of the following conditions is detected (first detection) during operation, the heat source unit stops, goes into the 3-minute restart delay mode, and automatically restarts after three minutes. Water outlet pipe temperature (TH8) of 4°C[39ºF] or below is detected. All of the following conditions are continuously met for one minute during Heating-only or Heating-main operation: Compressor frequency < Minimum frequency + 20 AND Evaporation temperature (Te) < -2ºC[28°F] AND Accumulator inlet pipe temperature (TH5) ≤ 3°C[37ºF]. 2) If the conditions above 1) are met again within 60 minutes of the first stoppage of the heat source unit (second detection), the unit will make an abnormal stop, and the error code \"2135\" will appear on the LED. 3) If the conditions above 1) are met again after 60 minutes of the first stoppage of the heat source unit, it is considered the first detection, and the sequence as described in section 1) above is followed. 4) For the 60 minutes from the time the heat source stopped is considered a preliminary error, and it is indicated on the LED.",
   "causes": [
    "(1) Heat source water circulation pump fault",
    "(2) Heater problem",
    "(3) Poorly maintained field-installed water pipes",
    "(4) Dirty or clogged water heat exchanger",
    "(5) Thermistor fault (TH5, TH8)",
    "(6) Thermistor signal input circuit fault on the control board",
    "(7) Improper installation of thermistor (TH5, TH8)",
    "(8) SW4(810) setting error",
    "(9) Broken the water flow rate control valve"
   ],
   "checks": [
    "(1) Operate the pump, and check for proper operation.",
    "(2) Check the heater, and correct any problems found.",
    "(3) Identify and remove the cause of water flow reduction, such as a clogged strainer or cavitation.",
    "(4) Check the pressure difference between the unit's inlet and outlet.",
    "(5) Check thermistor resistance.",
    "(6) Check the sensor reading on the LED.",
    "(7) Check the sensor reading on the LED.",
    "(8) When using the water flow rate control valve, check the type of valve and setting the switch in the following. *SW4(810) is OFF: 0 V (Fully open), 10 V (Fully closed). *SW4(810) is ON: 0 V (Fully closed), 10 V (Fully open).",
    "(9) Replace the water flow rate control valve"
   ],
   "page": 289,
   "pageLabel": "280",
   "section": "IX [2]"
  },
  {
   "code": "2500",
   "codes": [
    "2500"
   ],
   "kind": "Error, Models with a drain sensor",
   "name": "Drain sensor submergence (Models with a drain sensor)",
   "meaning": "1) If an immersion of the drain sensor in the water is detected while the unit is in any mode other than the Cool/Dry mode and when the drain pump goes from OFF to ON, this condition is considered preliminary water leakage. While this error is being detected, humidifier output cannot be turned on.(Applicable to the units manufactured in or after October 1996) 2) If the immersion of the sensor in the water is detected four consecutive times at an hour interval, this is considered water leakage, and \"2500\" appears on the monitor. 3) Detection of water leakage is also performed while the unit is stopped. 4) Preliminary water leakage is cancelled when the following conditions are met: One hour after the preliminary water leakage was detected, it is not detected that the drain pump goes from OFF to ON. The operation mode is changed to Cool/Dry. Liquid pipe temperature - inlet temperature ≤ -10°C[ -18°F]",
   "causes": [
    "(1) Drain water drainage problem: Clogged drain pump; Clogged drain piping; Backflow of drain water from other units",
    "(2) Adhesion of water drops to the drain sensor: Trickling of water along the lead wire; Rippling of drain water caused by filter clogging",
    "(3) Failure of the relay circuit for the solenoid valve",
    "(4) Indoor unit control board failure: Drain sensor circuit failure"
   ],
   "checks": [
    "(1) Check for proper drainage.",
    "(2) 1) Check for proper lead wire installation. 2) Check for clogged filter.",
    "(3) Replace the relay.",
    "(4) If the above item checks out OK, replace the indoor unit control board."
   ],
   "page": 290,
   "pageLabel": "281",
   "section": "IX [2]"
  },
  {
   "code": "2500",
   "codes": [
    "2500"
   ],
   "kind": "Error, Models with a float switch",
   "name": "Drain sensor submergence (Models with a float switch)",
   "meaning": "1) If an immersion of the float switch in the water is detected while the unit is in any mode other than the Cool/Dry mode and when the drain pump goes from OFF to ON, this condition is considered preliminary water leakage. While this error is being detected, humidifier output cannot be turned on. 2) If the drain pump turns on within one hour after preliminary water leakage is detected and the above-mentioned condition is detected two consecutive times, water leakage error water leakage is detected, and \"2500\" appears on the monitor. 3) Detection of water leakage is also performed while the unit is stopped. 4) Preliminary water leakage is cancelled when the following conditions are met: One hour after the preliminary water leakage was detected, it is not detected that the drain pump goes from OFF to ON. The operation mode is changed to Cool/Dry. Liquid pipe temperature - inlet temperature ≤ -10°C[-18°F]",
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
   "page": 291,
   "pageLabel": "282",
   "section": "IX [2]",
   "note": "The reference timing chart for drain pump operation triggered by submergence of the liquid level sensor is on page 291 (printed 282)."
  },
  {
   "code": "2502",
   "codes": [
    "2502"
   ],
   "kind": "Error, Models with a drain sensor",
   "name": "Drain pump fault (Models with a drain sensor)",
   "meaning": "1) Make the drain sensor thermistor self-heat. If the temperature rise is small, it is interpreted that the sensor is immersed in water. This condition is considered to be a preliminary error, and the unit goes into the 3-minute restart delay mode. 2) If another episode of the above condition is detected during the preliminary error, this is considered a drain pump error, and \"2502\" appears on the monitor. 3) This error is always detected while the drain pump is in operation. 4) The following criteria are met when the criteria for the forced stoppage of heat source unit (system stoppage) are met. \"Liquid pipe temperature - inlet temperature ≤ -10 °C [ -18°F] \" has been detected for 30 minutes. The immersion of drain sensor is detected 10 consecutive times. The conditions that are listed under items 1) through 3) above are always met before the criteria for the forced stoppage of the heat source unit. 5) The indoor unit that detected the conditions that are listed in item 4) above brings the heat source unit in the same refrigerant circuit to an error stop (compressor operation prohibited), and the heat source unit brings all the indoor units in the same refrigerant circuit that are in any mode other than Fan or Stop to an error stop. \"2502\" appears on the monitor of the units that came to an error stop. 6) Forced stoppage of the heat source unit. Detection timing: The error is detected whether the unit is in operation or stopped. 7) Ending criteria for the forced stoppage of heat source unit. Power reset the indoor unit that was identified as the error source and the heat source unit that is connected to the same refrigerant circuit. Forced stoppage of the heat source unit cannot be cancelled by stopping the unit via the remote controller. (Note) Items 1) - 3) and 4) - 7) are detected independently from each other. The address and attribute that appear on the remote controller are those of the indoor unit (or OA processing unit) that caused the error.",
   "causes": [
    "(1) Drain pump failure",
    "(2) Drain water drainage problem: Clogged drain pump; Clogged drain piping",
    "(3) Adhesion of water drops to the drain sensor: Trickling of water along the lead wire; Rippling of drain water caused by filter clogging",
    "(4) Indoor unit control board failure: Drain pump drive circuit failure; Drain heater output circuit failure",
    "(5) Items (1) through (4) above and an indoor unit electronic valve closure failure (leaky valve) occurred simultaneously.",
    "(6) Wrong dipswitch setting on the indoor unit controller board: Dipswitch for the new indoor unit controller board was wrongly set to \"unit model without drain pump\" instead of \"unit model with drain pump\" when the board was replaced."
   ],
   "checks": [
    "(1) Check for proper functioning of the drain pump.",
    "(2) Check for proper drainage.",
    "(3) 1) Check for proper lead wire installation. 2) Check for clogged filter.",
    "(4) If the above item checks out OK, replace the indoor unit control board.",
    "(5) Check the solenoid valves on the indoor unit for leaks.",
    "(6) Check for proper dipswitch model setting on the indoor unit controller board."
   ],
   "page": 292,
   "pageLabel": "283",
   "section": "IX [2]"
  },
  {
   "code": "2502",
   "codes": [
    "2502"
   ],
   "kind": "Error, Models with a float switch",
   "name": "Drain pump fault (Models with a float switch)",
   "meaning": "1) The immersion of sensor tip in water is detected by the ON/OFF signal from the float switch. Submergence of the sensor: When it is detected that the float switch has been ON for 15 seconds, it is interpreted that the sensor tip is immersed in water. Sensor in the air: When it is detected that the float switch has been OFF for 15 seconds, it is interpreted that the sensor tip is not immersed in water. 2) If it is detected that the float switch has been ON for 3 minutes after the immersion of the sensor tip was detected, this is considered a drain pump failure, and \"2502\" appears on the monitor. The total time it takes for this error to be detected is 3 minutes and 15 seconds, including the time it takes for the first immersion of the sensor tip to be detected. 3) Detection of drain pump failure is performed while the unit is stopped. 4) The following criteria are met when the criteria for the forced stoppage of heat source unit (system stoppage) are met. \"Liquid pipe temperature - inlet temperature ≤ -10°C [ -18°F] \" has been detected for 30 minutes. It is detected by the float switch that the sensor tip has been immersed in water for 15 minutes or more. The conditions that are listed under items 1) through 3) above are always met before the criteria for the forced stoppage of the heat source unit. 5) The indoor unit that detected the conditions that are listed in item 4) above brings the heat source unit in the same refrigerant circuit to an error stop (compressor operation prohibited), and the heat source unit brings all the indoor units in the same refrigerant circuit that are in any mode other than Fan or Stop to an error stop. 6) Forced stoppage of the heat source unit. Detection timing: The error is detected whether the unit is in operation or stopped. This error is detected whether the unit is in operation or stopped. 7) Ending criteria for the forced stoppage of heat source unit. Power reset the indoor unit that was identified as the error source and the heat source unit that is connected to the same refrigerant circuit. Forced stoppage of the heat source unit cannot be cancelled by stopping the unit via the remote controller. (Note) Items 1) - 3) and 4) - 7) are detected independently from each other. The address and attribute that appear on the remote controller are those of the indoor unit (or OA processing unit) that caused the error.",
   "causes": [
    "(1) Drain pump failure",
    "(2) Drain water drainage problem: Clogged drain pump; Clogged drain piping",
    "(3) Stuck float switch",
    "(4) Float switch failure",
    "(5) Indoor unit control board failure: Drain pump drive circuit failure; Float switch input circuit failure",
    "(6) Wrong dipswitch setting on the indoor unit controller board: Dipswitch for the new indoor unit controller board was wrongly set to \"unit model without drain pump\" instead of \"unit model with drain pump\" when the board was replaced."
   ],
   "checks": [
    "(1) Check for proper functioning of the drain pump mechanism",
    "(2) Check for proper drainage.",
    "(3) Check for normal operation of the float switch. Check for slime in the moving parts of the float switch.",
    "(4) Check the resistance with the float switch turned on and turned off.",
    "(5) Replace indoor unit control board.",
    "(6) Check for proper dipswitch model setting on the indoor unit controller board."
   ],
   "page": 293,
   "pageLabel": "284",
   "section": "IX [2]"
  },
  {
   "code": "2503",
   "codes": [
    "2503"
   ],
   "kind": "Error",
   "name": "Drain sensor (Thd) fault",
   "meaning": "If the open or short circuit of the thermistor has been detected for 30 seconds, this condition is considered to be a preliminary error, and the unit goes into the 3-minute restart delay mode. If another episode of the above condition is detected during the preliminary error, this is considered a drain sensor error.(If the short or open circuit of the thermistor is no longer detected, normal operation will be restored in 3 minutes.) This error is detected when one of the following conditions are met. During Cool/Dry operation. Liquid pipe temperature minus inlet temperature is equal to or smaller than - 10°C[ -18°F] (except during the defrost cycle). When the liquid temperature thermistor or suction temperature thermistor or short or open circuited. Drain pump is in operation. One hour has elapsed since the drain sensor went off. Short: 90 °C [194 °F] or above. Open: - 20 °C [-4 °F] or below.",
   "causes": [
    "(1) Faulty connector (CN31) insertion.",
    "(2) Broken or semi-broken thermistor wire",
    "(3) Thermistor failure",
    "(4) Indoor unit control board (error detection circuit) failure"
   ],
   "checks": [
    "1) Check for connector connection failure. Reinsert the connector, restart the operation, and check for proper operation.",
    "2) Check for a broken thermistor wire.",
    "3) Check the resistance of the thermistor. 0°C[32 °F]:6.0k; 10°C[50 °F]:3.9k; 20°C[68°F]:2.6k; 30°C[86°F]:1.8k; 40°C[104 °F]:1.3k",
    "4) Replace the indoor unit control board if the problem recurs when the unit is operated with the No.-1 and No.-2 pins on the drain sensor connector (CN31) being short-circuited. If the above item checks out OK, there are no problems with the drain sensor. Turn off the power and turn it back on."
   ],
   "page": 294,
   "pageLabel": "285",
   "section": "IX [2]"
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
   "page": 295,
   "pageLabel": "286",
   "section": "IX [2]"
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
    "(1) The water tank of the humidifier is empty.",
    "(2) The solenoid valve for humidification is OFF.",
    "(3) Disconnected float switch",
    "(4) Poor operation of float switch",
    "(5) Frozen water tank"
   ],
   "checks": [
    "(1) Check the amount of supply water. Check for the solenoid valve and for the connection.",
    "(2) Check the connector.",
    "(3) Check the connecting part.",
    "(4) Check for the float switch.",
    "(5) Turn off the power source of the water tank to defrost, and turn it on again."
   ],
   "page": 295,
   "pageLabel": "286",
   "section": "IX [2]"
  },
  {
   "code": "2602",
   "codes": [
    "2602"
   ],
   "kind": "Error",
   "name": "Function setting error",
   "meaning": "",
   "causes": [
    "(1) The function selection switch on the LOSSNAY unit (SW5-5) is set to ON."
   ],
   "checks": [
    "Set the function selection switch (SW5-5) on the LOSSNAY unit to OFF."
   ],
   "page": 295,
   "pageLabel": "286",
   "section": "IX [2]"
  },
  {
   "code": "4102",
   "codes": [
    "4102"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Open phase (TLMU-A1/-A2)",
   "meaning": "An open phase of the power supply was detected at power on. The open phase of the power supply may not always be detected if a power voltage from another circuit is applied.",
   "causes": [
    "(1) Power supply problem: Open phase voltage of the power supply; Power supply voltage drop",
    "(2) Noise filter problem: Coil problem; Circuit board failure",
    "(3) Wiring failure",
    "(4) Blown fuse",
    "(5) Control board failure"
   ],
   "checks": [
    "(1) Check the input voltage to the power supply terminal block TB1.",
    "(2) Check the coil connections. Check for coil burnout. Check that the voltage across TB21 and TB23 on the noise filter board is 188V or above. Confirm that the voltage at the CN012 connector is 188 V or above.",
    "(3) Check Noise filter CN110, relay connector CNFG2, and control board CN110 connector for damage to wire or for incomplete connection. Check Noise filter CN012 and control board CNAC connector.",
    "(4) Check that F001,F002 on the noise filter is not blown. ->If a blown fuse is found, check for a short-circuiting or earth fault of the actuator and Transformer T04.",
    "(5) Replace the control board if none of the above is causing the problem."
   ],
   "page": 296,
   "pageLabel": "287",
   "section": "IX [2]"
  },
  {
   "code": "4102",
   "codes": [
    "4102"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Open phase (YLMU-A1/-A2)",
   "meaning": "An open phase of the power supply (L1 phase, L2 phase) was detected at power on. The L3 phase current is outside of the specified range. The open phase of the power supply may not always be detected if a power voltage from another circuit is applied.",
   "causes": [
    "(1) Power supply problem: Open phase voltage of the power supply; Power supply voltage drop",
    "(2) Noise filter problem: Coil problem; Circuit board failure",
    "(3) Wiring failure",
    "(4) Blown fuse",
    "(5) CT3 failure",
    "(6) Control board failure"
   ],
   "checks": [
    "(1) Check the input voltage to the power supply terminal block TB1.",
    "(2) Check the coil connections. Check for coil burnout. Check that the voltage across TB21 and TB22 on the noise filter board is 414V or above.",
    "(3) Confirm that the voltage at the control board connector CNAC is 190 V or above. If the voltage is below 190, check the wiring between noise filter CN6, noise filter CN2, transformer box, and control board CNAC. Confirm that the wiring between noise filter TB23 and INV board SC-L3 is put through CT3.",
    "(4) Check F01 on the control board, F4, and F5 for a blown fuse. ->If a blown fuse is found, check for a short-circuiting or earth fault of the actuator and Transformer T04.",
    "(5) Replace the inverter if this problem is detected after the compressor has gone into operation.",
    "(6) Replace the control board if none of the above is causing the problem."
   ],
   "page": 297,
   "pageLabel": "288",
   "section": "IX [2]"
  },
  {
   "code": "4106",
   "codes": [
    "4106"
   ],
   "kind": "Error",
   "name": "Transmission power supply fault",
   "meaning": "<Transmission power supply fault error detail FF (Heat source unit)> Transmission power output failure. <Transmission power supply fault other than error detail code FF (Heat source unit)> Transmission power reception failure.",
   "causes": [
    "Error detail FF (Heat source unit): 1) Wiring failure",
    "2) Transmission power supply cannot output voltage because overcurrent was detected.",
    "3) Voltage cannot be output due to transmission power supply problem.",
    "4) Transmission voltage detection circuit failure",
    "Other than error detail code FF (Heat source unit): One of the heat source units stopped supplying power, but no other heat source units start supplying power."
   ],
   "checks": [
    "Error detail FF: Check the items in IX [4] -7- (2) Troubleshooting transmission power circuit of heat source unit on all heat source units in the same refrigerant circuit.",
    "Other than error detail code FF: Check the items in IX [4] -7- (2) Troubleshooting transmission power circuit of heat source unit on all heat source units in the same refrigerant circuit."
   ],
   "page": 298,
   "pageLabel": "289",
   "section": "IX [2]"
  },
  {
   "code": "4109",
   "codes": [
    "4109"
   ],
   "kind": "Error",
   "name": "Indoor unit fan operation error",
   "meaning": "During operation, it has been continuously detected for 100 seconds that the auxiliary relay (X13) for fan fault detection is not excited.",
   "causes": [
    "(1) Auxiliary relay (X13) fault",
    "(2) Connector (CN28) is disconnected.",
    "(3) Blown fuse",
    "(4) Motor error (thermistor error inside the motor)"
   ],
   "checks": [
    "(1) Coil failure, disconnected coil",
    "(2) Check the connector for proper connection.",
    "(3) Check the fuse on the control circuit board.",
    "(4) Check the unit fan for proper operation in the test run mode. If no problems are found with items 1 through 3 above and the fan does not operate, replace the motor."
   ],
   "page": 299,
   "pageLabel": "290",
   "section": "IX [2]"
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
    "(1) Fan motor connector contact failure",
    "(2) Contact failure of the relay connector for the fan motor",
    "(3) Indoor unit circuit board failure",
    "(4) Fan motor fault"
   ],
   "checks": [
    "(1) Check the fan motor connector CNMF for proper connection.",
    "(2) Check the relay connector for the fan motor for proper connection.",
    "(3) Remove the fan motor connector CNMF and check the voltage at the indoor unit circuit board. Testing point 1. 280 VDC (Between CNMF1 (+) and CNMF4 (-)). 2. 15 VDC (Between CNMF5 (+) and CNMF4 (-)). Replace the indoor unit circuit board if the voltage is abnormal. If the 4114 error persists after the indoor unit circuit board is replaced, replace the fan motor as well.",
    "(4) Replace the fan motor if the voltage is normal in step (3) above. If the 4114 error persists after the fan motor is replaced, replace the indoor unit circuit board as well."
   ],
   "page": 299,
   "pageLabel": "290",
   "section": "IX [2]"
  },
  {
   "code": "4115",
   "codes": [
    "4115"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Power supply signal sync error (TLMU-A1/-A2)",
   "meaning": "The frequency cannot be determined when the power is switched on.",
   "causes": [
    "(1) Power supply error",
    "(2) Noise filter problem: Coil problem; Circuit board failure",
    "(3) Faulty wiring",
    "(4) Wiring failure. Between noise filter board CN012 and control board CNAC",
    "(5) Control board failure"
   ],
   "checks": [
    "(1) Check the voltage of the power supply terminal block (TB1).",
    "(2) Check the coil connections. Check for coil burnout. Check that the voltage across TB21 and TB23 on the noise filter board is 188V or above. Confirm that the voltage at the CN012 connector is 188 V or above.",
    "(3) Check that F001,F002,on the noise filter is not blown. Check fuse F01 on the control board.",
    "(4) Confirm that the voltage at the control board connector CNAC is 188 V or above.",
    "(5) If none of the items described above is applicable, and if the trouble reappears even after the power is switched on again, replace the control board."
   ],
   "page": 300,
   "pageLabel": "291",
   "section": "IX [2]"
  },
  {
   "code": "4115",
   "codes": [
    "4115"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Power supply signal sync error (YLMU-A1/-A2)",
   "meaning": "The frequency cannot be determined when the power is switched on.",
   "causes": [
    "(1) Power supply error",
    "(2) Noise filter problem: Coil problem; Circuit board failure",
    "(3) Faulty wiring",
    "(4) Wiring failure. Between noise filter CN2, transformer box, and control board CNAC",
    "(5) Control board failure"
   ],
   "checks": [
    "(1) Check the voltage of the power supply terminal block (TB1).",
    "(2) Check the coil connections. Check for coil burnout. Check that the voltage across TB21 and TB22 on the noise filter board is 414V or above.",
    "(3) Check F01 on the control board, F4, and F5 for a blown fuse.",
    "(4) Confirm that the voltage at the control board connector CNAC is 190 V or above.",
    "(5) If none of the items described above is applicable, and if the trouble reappears even after the power is switched on again, replace the control board."
   ],
   "page": 300,
   "pageLabel": "291",
   "section": "IX [2]"
  },
  {
   "code": "4116",
   "codes": [
    "4116"
   ],
   "kind": "Error",
   "name": "RPM error/Motor error",
   "meaning": "LOSSNAY: The motor keep running even if the power is OFF. The thermal overload relay is ON. (Only for the three-phase model). Indoor unit: If detected less than 180rpm or more than 2000rpm, the indoor unit will restart and keep running for 3 minutes.If detected again, the display will appear.",
   "causes": [
    "(1) Board failure",
    "(2) Motor malfunction",
    "(3) Solenoid switch malfunction"
   ],
   "checks": [
    "(1) Replace the board.",
    "(2) (3) Check for the motor and the solenoid switch."
   ],
   "page": 301,
   "pageLabel": "292",
   "section": "IX [2]"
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
    "Heat source unit: (1) Dip switch setting error on the control board",
    "(2) Connector connection error on the control board",
    "(3) Control board failure"
   ],
   "checks": [
    "(1) Check the SW6-1 setting on the control board.",
    "(2) Check that nothing is connected to the connector CNAF on the control board.",
    "(3) Replace the control board if no problems are found with the two items above."
   ],
   "page": 301,
   "pageLabel": "292",
   "section": "IX [2]"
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
    "The resistance value is normal each. →Replace the indoor electronic control P.C. board.",
    "The resistance value is not normal each. →Replace the motor that indicates the abnormal value.",
    "Damper lock motor Right (ML1) and Left (ML2): Measure the resistance between the terminals with a tester (Part temperature: 10°C ~ 30°C). Color of the lead wire BRN-other one, Normal 235Ω~255Ω.",
    "Damper motor (MV2): Measure the resistance between the terminals with a tester (Part temperature: 10°C ~ 30°C). Color of the lead wire BRN-other one, Normal 282Ω~306Ω.",
    "3) If damper opens or closes, measure the voltage between CN1X1 (+) and (-) and the voltage between CN1Y1 (+) and (-) during the damper open by pressing VANE CONTROL button.",
    "There is not 0V DC between CN1X1 (+) and (-). →Replace the damper limit switch (open)",
    "There is not 5V DC between CN1Y1 (+) and (-). →Replace the damper limit switch (close)",
    "4) If damper opens or closes and voltages in 3) are normal, measure the voltage between CN1X1 (+) and (-) and the voltage between CN1Y1 (+) and (-) during the damper close by pressing VANE CONTROL button.",
    "There is not 5V DC between CN1X1 (+) and (-). →Replace the damper limit switch (open)",
    "There is not 0V DC between CN1Y1 (+) and (-). →Replace the damper limit switch (close)",
    "There is 5V DC between CN1X1 (+) and (-) and 0V DC between CN1Y1 (+) and (-). →Replace the indoor electronic control P.C. board."
   ],
   "page": 302,
   "pageLabel": "293",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 108",
   "codes": [
    "4220",
    "4220-108"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Abnormal bus voltage drop (Detail code 108), TLMU-A1/-A2",
   "meaning": "If Vdc 160V or less is detected during Inverter operation. (S/W detection)",
   "causes": [
    "(1) Power supply environment",
    "(2) Voltage drop detected",
    "(3) Control board failure"
   ],
   "checks": [
    "(1) Check whether the unit makes an instantaneous stop when the detection result is abnormal or a power failure occurs. Check whether the power voltage is 188V or less across all phases.",
    "(2) P72, 96, 120 models: Check the voltage between the tab terminal TB-P and TB-N on the INV board while the inverter is stopped.",
    "Check the following items if it is 253V or above. 1) Confirm on the LED monitor that the bus voltage is above 160 V. Replace the INV board if it is below 160 V. 2) Check the voltage at CNRYA on the control board. ->Go to (3). 3) Check the coil connections (L1 - L3) and for coil burnout. 4) Check the wiring connections between the following sections: Between the noise filter board and INV board. Between the INV board and DCL. Replace the noise filter board if no problems are found.",
    "Check the following items if the voltage is below 253V. 1) Check the coil connections (L1 - L3) and for coil burnout. 2) Check the wiring between the noise filter board and INV board. 3) Check the connection to SC-P1 and SC-P2 on the INV board. 4) Check the in-rush current resistor value. Replace the INV board if no problems are found.",
    "(2) P144, 168, 192 models: Check the voltage between the tab terminal SCP1 on the INV board and the terminal N on the IPM while the inverter is stopped.",
    "Check the following items if it is 253V or above. 1) Confirm on the LED monitor that the bus voltage is above 160 V. Replace the INV board if it is below 160 V. 2) Check the voltage at CNRYA on the control board. ->Go to (3). 3) Check the coil connections (L1 - L3) and for coil burnout. 4) Check the resistance of the diode stack. IX [4] -6- (8). 5) Check the wiring connections between the following sections: Between the noise filter board and INV board. Between the INV board and C1. Replace noise filter board if no problems are found.",
    "Check the following items if the voltage is below 253V. 1) Check the connection to SCP1 on the INV board and the terminal N on the IPM. 2) Check the wiring between the noise filter board and INV board. 3) Check the resistance of the diode stack. IX [4] -6- (8). 4) Check the in-rush current resistor value. IX [4] -6- (5). 5) Replace the noise filter board.",
    "(2) P216, 240 models: Check the voltage between the tab terminal SC-C and SC-N1 on the INV board while the inverter is stopped.",
    "Check the following items if it is 253V or above. 1) Confirm on the LED monitor that the bus voltage is above 160 V. Replace the INV board if it is below 160 V. 2) Check the coil connections (L) and for coil burnout. 3) Check the wiring connections between the following sections. Noise filter board-INV board, INV board-capacitor board (copper bar). 4) Change INV board if the same error occurs after restart.",
    "Check the following items if the voltage is below 253V. 1) Check the coil connections (L) and for coil burnout. 2) Check the wiring connections between the following sections. Noise filter board-INV board, INV board-capacitor board (copper bar). 3) Check the in-rush current resistor value. 4) Change INV board if the same error occurs after restart.",
    "(3) Check that 12 VDC is applied to connector CNRYA on the control board while the inverter is operating. If voltage is absent or the wrong voltage is applied, check the fuse F01. Replace the control board if no problems are found with the fuse.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 303,
   "pageLabel": "294",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 108",
   "codes": [
    "4220",
    "4220-108"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Abnormal bus voltage drop (Detail code 108), YLMU-A1/-A2",
   "meaning": "If Vdc 289V or less is detected during Inverter operation. (S/W detection)",
   "causes": [
    "(1) Power supply environment",
    "(2) Voltage drop detected",
    "(3) Control board failure"
   ],
   "checks": [
    "(1) Check whether the unit makes an instantaneous stop when the detection result is abnormal or a power failure occurs. Check whether the power voltage (Between L1 and L2, L2 and L3, and L1 and L3) is 414V or less across all phases.",
    "(2) Check the voltage between the FT-P and FT-N terminals on the INV board while the inverter is stopped and if it is 420 V or above, check the following items. 1) Confirm on the LED monitor that the bus voltage is above 289V. Replace the INV board if it is below 289 V. 2) Check the voltage at CNRYB on the control board. ->Go to (3). 3) Check the noise filter coil connections and for coil burnout. 4) Check the wiring connections between the following sections: Between the noise filter board and INV board. Between the INV board and DCL. Replace 72C if no problems are found. 5) Check the IGBT module resistance on the INV board (Refer to the Trouble shooting for IGBT module).",
    "Check the voltage between the FT-P and FT-N terminals on the INV board while the inverter is stopped and if it is less than 420 V, check the following items. 1) Check the coil connections and for coil burnout on the noise filter. 2) Check the wiring between the noise filter board and INV board. 3) Check the connection to SC-L1 and SC-L2 on the INV board. 4) Check the in-rush current resistor value. 5) Check the 72C resistance value. 6) Check the DCL resistance value. Replace the INV board if no problems are found.",
    "(3) Check that 12VDC is applied to connector CNRYB on the control board while the inverter is operating. If voltage is absent or the wrong voltage is applied, check the fuse F01. Replace the control board if no problems are found with the fuse.",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 304,
   "pageLabel": "295",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 109",
   "codes": [
    "4220",
    "4220-109"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Abnormal bus voltage rise (Detail code 109), TLMU-A1/-A2",
   "meaning": "If Vdc ≥ 400V is detected during inverter operation.",
   "causes": [
    "(1) Different voltage connection",
    "(2) INV board failure"
   ],
   "checks": [
    "(1) Check the power supply voltage on the power supply terminal block (TB1).",
    "(2) If the problem recurs, replace the INV board.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 305,
   "pageLabel": "296",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 109",
   "codes": [
    "4220",
    "4220-109"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Abnormal bus voltage rise (Detail code 109), YLMU-A1/-A2",
   "meaning": "If Vdc ≥ 830V is detected during inverter operation.",
   "causes": [
    "(1) Different voltage connection",
    "(2) INV board failure"
   ],
   "checks": [
    "(1) Check the power supply voltage on the power supply terminal block (TB1).",
    "(2) If the problem recurs, replace the INV board.",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 305,
   "pageLabel": "296",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 110",
   "codes": [
    "4220",
    "4220-110"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "VDC error (Detail code 110), TLMU-A1/-A2",
   "meaning": "Bus voltage drop. Bus voltage abnormality If Vdc ≥ 400V or Vdc ≤ 160V is detected. (H/W detection)",
   "causes": [],
   "checks": [
    "Same as detail code No.108 and 109 of 4220 error",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 305,
   "pageLabel": "296",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 111/112",
   "codes": [
    "4220",
    "4220-111",
    "4220-112"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Logic error (Detail code 111, 112) (Heat source unit), TLMU-A1/-A2",
   "meaning": "H/W error. If only the H/W error logic circuit operates, and no identifiable error is detected.",
   "causes": [
    "(1) External noise",
    "(2) INV board failure",
    "Check the following items on the P144, 168, and 192 systems. (1) IPM failure",
    "(2) DCCT sensor failure"
   ],
   "checks": [
    "(1) (2) Refer to IX [4] -6- (2) [1].",
    "P144, 168, and 192 systems: (1) Replace the IPM. (2) Replace the DCCT sensor.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 306,
   "pageLabel": "297",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 111",
   "codes": [
    "4220",
    "4220-111"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Logic error (Detail code 111), YLMU-A1/-A2",
   "meaning": "H/W error. If only the H/W error logic circuit operates, and no identifiable error is detected.",
   "causes": [
    "In the case of 4220: (1) External noise",
    "(2) INV board failure"
   ],
   "checks": [
    "Refer to IX [4] -6- (2) [1].",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 306,
   "pageLabel": "297",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 123",
   "codes": [
    "4220",
    "4220-123"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Pressure rise control error (Detail code 123) (Heat source unit), TLMU-A1/-A2",
   "meaning": "When a power source voltage drop or a malfunction of the pressure boost circuit is detected.",
   "causes": [
    "(1) Inverter output related"
   ],
   "checks": [
    "Refer to IX [4] -6- (2) [1]-[5].",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 307,
   "pageLabel": "298",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 124",
   "codes": [
    "4220",
    "4220-124"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "BUS voltage circuit fault (Detail code 124) (Heat source unit), TLMU-A1/-A2",
   "meaning": "When a malfunction of relays (RY2, RY3, or RY4) on the INV board is detected.",
   "causes": [
    "(1) Contact failure",
    "(2) Inverter output related"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [4].",
    "(2) Refer to IX [4] -6- (2) [1]-[5].",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 307,
   "pageLabel": "298",
   "section": "IX [2]"
  },
  {
   "code": "4220 detail 131",
   "codes": [
    "4220",
    "4220-131"
   ],
   "kind": "Error",
   "name": "Low bus voltage at startup (Detail code 131)",
   "meaning": "When Vdc ≤ 160 V is detected just before the inverter operation.",
   "causes": [
    "(1) Inverter main circuit failure"
   ],
   "checks": [
    "Same as detail code 108 of 4220 error",
    "Refer to section -6- \"Inverter\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 307,
   "pageLabel": "298",
   "section": "IX [2]"
  },
  {
   "code": "4230 detail 125",
   "codes": [
    "4230",
    "4230-125"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Heatsink overheat protection (Detail code 125), TLMU-A1/-A2",
   "meaning": "When the heat sink temperature (THHS) remains at or above TOH is detected. Model / TOH: P72, P96, P120 models 100°C [212°F]; P144, P168, P192 models 90°C [194°F]; P216, P240 models 98°C [208°F]",
   "causes": [
    "(1) Air passage blockage",
    "(2) THHS sensor failure"
   ],
   "checks": [
    "(1) Check that the heat sink cooling air passage is not blocked",
    "(2) In the case of P72, 96, 120, 216, 240 models: 1) Check for proper installation of the INV board IGBT. (Check for proper installation of the IGBT heatsink.) 2) Check the THHS sensor reading on the LED monitor. ->If an abnormal value appears, replace the INV board.",
    "In the case of P144, 168, 192 models: 3) Check the THHS sensor reading on the LED monitor. ->If an abnormal value appears, check the sensor resistance, and replace the sensor as necessary.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 308,
   "pageLabel": "299",
   "section": "IX [2]"
  },
  {
   "code": "4230 detail 126",
   "codes": [
    "4230",
    "4230-126"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCL temperature fault (Detail code 126) (Heat source unit), TLMU-A1/-A2",
   "meaning": "When DCL temperature that equals or exceeds 170˚C is detected (applicable to P216, 240 models only)",
   "causes": [
    "(1) Air passage blockage",
    "(2) Poor DCL temperature sensor contact",
    "(3) DCL error"
   ],
   "checks": [
    "(1) Check the DCL cooling air channel for clogging.",
    "(2) Check the connector (CNTH) on the INV board for proper connection.",
    "(3) Change DCL if the same error occurs after restart.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 308,
   "pageLabel": "299",
   "section": "IX [2]"
  },
  {
   "code": "4230",
   "codes": [
    "4230"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Heatsink overheat protection, YLMU-A1/-A2",
   "meaning": "When the heat sink temperature (THHS) remains at or above TOH is detected. Model / TOH: PQHY 105°C [221°F]; PQRY 100°C [212°F]",
   "causes": [
    "(1) Air passage blockage",
    "(2) THHS failure"
   ],
   "checks": [
    "(1) Check that the heat sink cooling air passage is not blocked",
    "(2) 1) Check for proper installation of the INV board IGBT. (Check for proper installation of the IGBT heatsink.) 2) Check the THHS sensor reading on the LED monitor. ->If an abnormal value appears, replace the INV board.",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 309,
   "pageLabel": "300",
   "section": "IX [2]"
  },
  {
   "code": "4240",
   "codes": [
    "4240"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Overload protection, TLMU-A1/-A2",
   "meaning": "If the output current of \"(Iac) >Imax (Arms)\" or \"THHS > TOL\" is continuously detected for 10 minutes during inverter operation. Refer to the relevant pages for the details of model names and the specified values.",
   "causes": [
    "(1) Air passage blockage",
    "(2) Power supply environment",
    "(3) Inverter failure",
    "(4) Current sensor (ACCT) failure",
    "(5) Compressor failure"
   ],
   "checks": [
    "(1) Check that the heat sink cooling air passage is not blocked",
    "(2) Power supply voltage is 188 V or above.",
    "(3) Refer to IX [4] -6-.",
    "(4) Refer to IX [4] -6-(5).",
    "(5) Check that the compressor has not overheated during operation. -> Check the refrigerant circuit (oil return section). Refer to IX [4] -6- (2) [2].",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 309,
   "pageLabel": "300",
   "section": "IX [2]"
  },
  {
   "code": "4240",
   "codes": [
    "4240"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Overload protection, YLMU-A1/-A2",
   "meaning": "If the output current of \"(Iac) >Imax (Arms)\" or \"THHS > TOL\" is continuously detected for 10 minutes during inverter operation. Refer to the relevant pages for the details of model names and the specified values.",
   "causes": [
    "(1) Air passage blockage",
    "(2) Power supply environment",
    "(3) Inverter failure",
    "(4) Compressor failure"
   ],
   "checks": [
    "(1) Check that the heat sink cooling air passage is not blocked",
    "(2) Power supply voltage is 414 V or above.",
    "(3) Refer to IX [4] -6-.",
    "(4) Check that the compressor has not overheated during operation. -> Check the refrigerant circuit (oil return section). Refer to IX [4] -6- (2) [2].",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 310,
   "pageLabel": "301",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 101",
   "codes": [
    "4250",
    "4250-101"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "IPM error (Detail code 101) (Heat source unit), TLMU-A1/-A2",
   "meaning": "In the case of P72, 96, 120 models: Overcurrent is detected by the overcurrent detection resistor (RSH) on the INV board. In the case of P144, 168, 192 models: IPM error signal is detected. In the case of P216, 240 models: Overcurrent is detected by the DCCT sensor on the INV board.",
   "causes": [
    "In the case of P72, 96, 120, 216, 240 models: (1) Inverter output related",
    "In the case of P144, 168, 192 models: (1) Inverter output related",
    "(2) Same as 4230 error"
   ],
   "checks": [
    "P72, 96, 120, 216, 240 models: (1) Refer to IX [4] -6- (2) [1]-[5].",
    "P144, 168, 192 models: (1) Refer to IX [4] -6- (2) [1]-[5]. (2) Same as 4230 error",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 310,
   "pageLabel": "301",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 101",
   "codes": [
    "4250",
    "4250-101"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "IPM error (Detail code 101), YLMU-A1/-A2",
   "meaning": "Overcurrent is detected by the overcurrent detection resistor (RSH) on the INV board.",
   "causes": [
    "(1) Inverter output related"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [1]-[4]. Check the IGBT module resistance value of the INV board, if no problems are found. (Refer to the Trouble shooting for IGBT module)",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 311,
   "pageLabel": "302",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 103/106/107",
   "codes": [
    "4250",
    "4250-103",
    "4250-106",
    "4250-107"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCCT overcurrent (Detail code 103), Instantaneous overcurrent (Detail code 106), Overcurrent (Detail code 107), TLMU-A1/-A2",
   "meaning": "When a DCL overcurrent is detected by the current sensor. Refer to the relevant pages for the details of model names and the specified values.",
   "causes": [
    "(1) Inverter output related"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [1]-[5]. Check the IGBT module resistance value of the INV board if no problems are found. (Refer to \"Troubleshooting\" for IGBT module related problems)",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 311,
   "pageLabel": "302",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 106/107",
   "codes": [
    "4250",
    "4250-106",
    "4250-107"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Instantaneous overcurrent (Detail code 106), Overcurrent (Detail code 107), YLMU-A1/-A2",
   "meaning": "When a DCL overcurrent is detected by the current sensor. Refer to the relevant pages for the details of model names and the specified values.",
   "causes": [
    "(1) Inverter output related"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [1]-[4]. Check the IGBT module resistance value of the INV board if no problems are found. (Refer to \"Troubleshooting\" for IGBT module related problems)",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 311,
   "pageLabel": "302",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 104",
   "codes": [
    "4250",
    "4250-104"
   ],
   "kind": "Error",
   "name": "Short-circuited IPM/Ground fault (Detail code 104)",
   "meaning": "When IPM/IGBT short damage or grounding on the load side is detected just before starting the inverter.",
   "causes": [
    "(1) Grounding fault compressor",
    "(2) Inverter output related"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [2].",
    "(2) Refer to IX [4] -6- (2) [1]-[4].",
    "Refer to section -6- \"Inverter\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 312,
   "pageLabel": "303",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 105",
   "codes": [
    "4250",
    "4250-105"
   ],
   "kind": "Error",
   "name": "Overcurrent error due to short-circuited motor (Detail code 105)",
   "meaning": "When a short is detected on the load side just before starting the inverter operation.",
   "causes": [
    "(1) Short - circuited compressor",
    "(2) Output wiring"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [2].",
    "(2) Check for a short circuit.",
    "Refer to section -6- \"Inverter\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 312,
   "pageLabel": "303",
   "section": "IX [2]"
  },
  {
   "code": "4250 detail 121/128/122",
   "codes": [
    "4250",
    "4250-121",
    "4250-128",
    "4250-122"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCL overcurrent (H/W detection) (Detail code 121, 128), DCL overcurrent (S/W detection) (Detail code 122) (Heat source unit), TLMU-A1/-A2",
   "meaning": "When a DCL overcurrent is detected by the current sensor. Refer to the relevant pages for the details of model names and the specified values.",
   "causes": [
    "(1) Inverter output related"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [1]-[5].",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 312,
   "pageLabel": "303",
   "section": "IX [2]"
  },
  {
   "code": "4260",
   "codes": [
    "4260"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Heatsink overheat protection at startup, TLMU-A1/-A2",
   "meaning": "The heatsink temperature (THHS) remains at or above TOH for 10 minutes or more at inverter startup. Model / TOH: P72, P96, P120 models 100°C [212°F]; P144, P168, P192 models 90°C [194°F]; P216, P240 models 98°C [208°F]",
   "causes": [],
   "checks": [
    "Same as 4230 error",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 313,
   "pageLabel": "304",
   "section": "IX [2]"
  },
  {
   "code": "4260",
   "codes": [
    "4260"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Heatsink overheat protection at startup, YLMU-A1/-A2",
   "meaning": "The heatsink temperature (THHS) remains at or above TOH for 10 minutes or more at inverter startup. Model / TOH: PQHY 105°C [221°F]; PQRY 100°C [212°F]",
   "causes": [],
   "checks": [
    "Same as 4230 error",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 313,
   "pageLabel": "304",
   "section": "IX [2]"
  },
  {
   "code": "5101, 5102, 5103, 5104",
   "codes": [
    "5101",
    "5102",
    "5103",
    "5104"
   ],
   "kind": "Error, Indoor unit",
   "name": "Return air, pipe, gas-side pipe and intake air temperature sensor fault (Indoor unit)",
   "meaning": "5101 Return air temperature sensor (TH21) fault (Indoor unit); Return air temperature sensor (TH4) fault (OA processing unit). 5102 Pipe temperature sensor (TH22) fault (Indoor unit); Pipe temperature sensor (TH2) fault (OA processing unit). 5103 Gas-side pipe temperature sensor (TH23) fault (Indoor unit); Gas-side pipe temperature sensor (TH3) fault (OA processing unit). 5104 Intake air temperature sensor (TH1) fault (OA processing unit); Intake air temperature sensor (TH24) fault (All-fresh (100% outdoor air) type indoor unit). If a short or an open is detected during thermostat ON, the heat source unit turns to anti-restart mode for 3 minutes. When the error is not restored after 3 minutes (if restored, the heat source unit runs normally), the heat source unit makes an error stop. Short: detectable at 90°C [194°F] or higher. Open: detectable at -40°C [-40°F] or lower. Sensor error at gas-side cannot be detected under the following conditions. During heating operation. During cooling operation for 3 minutes after the compressor turns on.",
   "causes": [
    "(1) Thermistor failure",
    "(2) Connector contact failure",
    "(3) Disconnected wire or partial disconnected thermistor wire",
    "(4) Unattached thermistor or contact failure",
    "(5) Indoor board (detection circuit) failure"
   ],
   "checks": [
    "(1) Check the thermistor resistor. 0°C [32°F]: 15 kohm; 10°C [50°F]: 9.7 kohm; 20°C [68°F]: 6.4 kohm; 30°C [86°F]: 4.3 kohm; 40°C [104°F]: 3.1 kohm",
    "(2) (3) (4) Check the connector contact.",
    "(5) When no fault is found, the indoor board is a failure."
   ],
   "page": 314,
   "pageLabel": "305",
   "section": "IX [2]"
  },
  {
   "code": "5102 to 5107",
   "codes": [
    "5102",
    "5103",
    "5104",
    "5105",
    "5106",
    "5107"
   ],
   "kind": "Error, Heat source unit",
   "name": "Heat source unit temperature sensor fault (TH2 to TH7)",
   "meaning": "5102 HIC bypass circuit outlet temperature sensor (TH2) fault (Heat source unit). 5103 Heat exchanger outlet temperature sensor (TH3) fault (Heat source unit). 5104 Discharge temperature sensor (TH4) fault (Heat source unit). 5105 Accumulator inlet temperature sensor (TH5) fault (Heat source unit). 5106 HIC circuit outlet temperature sensor (TH6) fault (Heat source unit). 5107 Water inlet temperature sensor (TH7) fault (Heat source unit). When a short (high temperature intake) or an open (low temperature intake) of the thermistor is detected (the first detection), the heat source unit stops, turns to anti-restart mode for 3 minutes, and restarts when the detected temperature of the thermistor. When a short or an open is detected again (the second detection) after the first restart of the heat source unit, the heat source unit stops, turns to anti-restart mode for 3 minutes, and restarts in 3 minutes when the detected temperature is within the normal range. When a short or an open is detected again (the third detection) after the previous restart of the heat source unit, the heat source unit makes an error stop. When a short or an open of the thermistor is detected just before the restart of the heat source unit, the heat source unit makes an error stop, and the error code \"5102\", \"5103\", 5104\", \"5105\", \"5106\"or \"5107\" will appear. During 3-minute antirestart mode, preliminary errors will be displayed on the LED display. A short or an open described above is not detected for 10 minutes after the compressor start, during defrost mode, or for 3 minutes after defrost mode.",
   "causes": [
    "(1) Thermistor failure",
    "(2) Pinched lead wire",
    "(3) Torn wire coating",
    "(4) A pin on the male connector is missing or contact failure",
    "(5) Disconnected wire",
    "(6) Thermistor input circuit failure on the control board"
   ],
   "checks": [
    "(1) Check thermistor resistance.",
    "(2) Check for pinched lead wire.",
    "(3) Check for wire coating.",
    "(4) Check connector.",
    "(5) Check for wire.",
    "(6) Check the intake temperature of the sensor with the LED monitor. When the temperature is far different from the actual temperature, replace the control board.",
    "<Reference> Short detection / Open detection:",
    "TH2: 70°C [158°F] and above (0.4 kΩ) / -40°C [-40°F] and below (130 kΩ)",
    "TH3: 110°C [230°F] and above (0.4 kΩ) / -40°C [-40°F] and below (130 kΩ)",
    "TH4: 240°C [464°F] and above (0.57 kΩ) / 0°C [32°F] and below (698 kΩ)",
    "TH5: 70°C [158°F] and above (0.4 kΩ) / -40°C [-40°F] and below (130 kΩ)",
    "TH6: 70°C [158°F] and above (1.14 kΩ) / -40°C [-40°F] and below (130 kΩ)",
    "TH7: 110°C [230°F] and above (0.4 kΩ) / -40°C [-40°F] and below (130 kΩ)"
   ],
   "page": 315,
   "pageLabel": "306",
   "section": "IX [2]"
  },
  {
   "code": "5110 detail 01",
   "codes": [
    "5110",
    "5110-01"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Heatsink temperature sensor (THHS) fault (Detail code 01), TLMU-A1/-A2",
   "meaning": "When a short or an open of THHS is detected just before or during the inverter operation.",
   "causes": [
    "In the case of P72, 96, 120, 216, 240 models: (1) INV board failure",
    "In the case of P144, 168, 192 models: (1) Contact failure",
    "(2) THHS sensor failure",
    "(3) INV board failure"
   ],
   "checks": [
    "P72, 96, 120, 216, 240 models: (1) If the problem recurs when the unit is put into operation, replace the INV board.",
    "P144, 168, 192 models: (1) Check the connector connection (CNTH) on the INV board.",
    "(2) Check the THHS sensor reading on the LED monitor. Replace the sensor if it reads below - 30°C [-22°F] or above 150°C[302°F].",
    "(3) If the problem recurs when the unit is put into operation, replace the INV board.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 316,
   "pageLabel": "307",
   "section": "IX [2]"
  },
  {
   "code": "5110 detail 01",
   "codes": [
    "5110",
    "5110-01"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Heatsink temperature sensor (THHS) fault (Detail code 01), YLMU-A1/-A2",
   "meaning": "When a short or an open of THHS is detected just before or during the inverter operation.",
   "causes": [
    "(1) INV board failure"
   ],
   "checks": [
    "(1) If the problem recurs when the unit is put into operation, replace the INV board.",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 316,
   "pageLabel": "307",
   "section": "IX [2]"
  },
  {
   "code": "5120 detail 01",
   "codes": [
    "5120",
    "5120-01"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCL temperature sensor circuit fault (Detail code 01), TLMU-A1/-A2",
   "meaning": "When an open or short-circuiting of the temperature sensor is detected immediately before inverter starts up or during operation (Applicable to P216, 240 only)",
   "causes": [
    "(1) Contact failure",
    "(2) DCL temperature sensor failure",
    "(3) INV board failure"
   ],
   "checks": [
    "(1) Check the connector connection (CNTH) on the INV board.",
    "(2) Remove the connector (CNTH), and measure the DCL temperature sensor resistance.",
    "(3) If the problem recurs when the unit is put into operation, replace the INV board.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 317,
   "pageLabel": "308",
   "section": "IX [2]"
  },
  {
   "code": "5201",
   "codes": [
    "5201"
   ],
   "kind": "Error",
   "name": "High-pressure sensor fault (63HS1)",
   "meaning": "If the high pressure sensor detects 0.098MPa [14psi] or less during the operation, the heat source unit stops once, turns to anti-restart mode for 3 minutes, and restarts after 3 minutes when the detected high pressure sensor is 0.098MPa [14psi] or more. If the high pressure sensor detects 0.098MPa [14psi] or less just before the restart, the heat source unit makes an error stop, and the error code \"5201\" will appear. During 3-minute antirestart mode, preliminary errors will be displayed on the LED display. A error is not detected for 3 minutes after the compressor start.",
   "causes": [
    "(1) High pressure sensor failure",
    "(2) Pressure drop due to refrigerant leak",
    "(3) Torn wire coating",
    "(4) A pin on the male connector is missing or contact failure",
    "(5) Disconnected wire",
    "(6) High pressure sensor input circuit failure on the control board"
   ],
   "checks": [
    "(1) through (6): Refer to the page on the troubleshooting of the high pressure sensor. (IX [4] -1-)"
   ],
   "page": 317,
   "pageLabel": "308",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 115",
   "codes": [
    "5301",
    "5301-115"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "ACCT sensor fault (Detail code 115), TLMU-A1/-A2",
   "meaning": "When the formula \"output current < 2 Arms\" remains satisfied for 10 seconds while the inverter is in operation.",
   "causes": [
    "In the case of P72, P96, 120, 216, 240 models: (1) Inverter open output phase",
    "(2) Compressor failure",
    "(3) INV board failure",
    "In the case of P144, P168, 192 models: (1) Contact failure",
    "(2) Inverter open output phase",
    "(3) ACCT sensor failure",
    "(4) Compressor failure",
    "(5) INV board failure"
   ],
   "checks": [
    "P72, P96, 120, 216, 240 models: (1) Check the output wiring connections. (2) Refer to IX [4] -6- (2) [2]. (3) If the problem recurs when the unit is put into operation, replace the INV board.",
    "P144, P168, 192 models: (1) Check the connector connection (CNCT2) on the INV board. (2) Check the output wiring connections. (3) Refer to IX [4] -6- (5). (4) Refer to IX [4] -6- (2) [2]. (5) If the problem recurs when the unit is put into operation, replace the INV board.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 318,
   "pageLabel": "309",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 115",
   "codes": [
    "5301",
    "5301-115"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "ACCT sensor fault (Detail code 115), YLMU-A1/-A2",
   "meaning": "When the formula \"output current < 1.8 Arms\" remains satisfied for 10 seconds while the inverter is in operation.",
   "causes": [
    "(1) Inverter open output phase",
    "(2) Compressor failure",
    "(3) INV board failure"
   ],
   "checks": [
    "(1) Check the output wiring connections.",
    "(2) Refer to IX [4] -6- (2) [2].",
    "(3) Refer to IX [4] -6- (2) [1], [3], [4].",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 318,
   "pageLabel": "309",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 116",
   "codes": [
    "5301",
    "5301-116"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCCT sensor fault (Detail code 116), TLMU-A1/-A2",
   "meaning": "When the bus current less than 18 Apeak is detected at startup (6Hz) (P144, 168, 192 models only)",
   "causes": [
    "(1) Contact failure",
    "(2) Misorientation",
    "(3) DCCT sensor failure",
    "(4) INV board failure"
   ],
   "checks": [
    "(1) Check the connector CNCT on the INV board and the DCCT-side connectors for proper contact.",
    "(2) Check the installation direction of DCCT sensor.",
    "(3) Replace the DCCT sensor.",
    "(4) If the problem recurs when the unit is put into operation, replace the INV board.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 319,
   "pageLabel": "310",
   "section": "IX [2]"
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
    "(1) INV board failure",
    "(2) Compressor failure"
   ],
   "checks": [
    "(1) Refer to IX [4] -6- (2) [1], [3], [4].",
    "(2) Refer to IX [4] -6- (2) [2].",
    "Refer to section -6- \"Inverter\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 319,
   "pageLabel": "310",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 118",
   "codes": [
    "5301",
    "5301-118"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCCT sensor circuit fault (Detail code 118), TLMU-A1/-A2",
   "meaning": "When an error value is detected with the DCCT detection circuit just before the inverter starts (P144, 168, 192 models only).",
   "causes": [
    "(1) Contact failure",
    "(2) INV board failure",
    "(3) DCCT sensor failure",
    "(4) Compressor failure",
    "(5) INV board failure"
   ],
   "checks": [
    "(1) Check the connector CNCT on the INV board and the DCCT-side connectors for proper contact.",
    "(2) Refer to IX [4] -6- (2)[1][3] [4].",
    "(3) Replace the DCCT sensor.",
    "(4) Refer to IX [4] -6- (2) [2].",
    "(5) Refer to IX [4] -6-.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 320,
   "pageLabel": "311",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 119",
   "codes": [
    "5301",
    "5301-119"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Open-circuited IPM/Loose ACCT connector (Detail code 119), TLMU-A1/-A2",
   "meaning": "Presence of enough current cannot be detected during the self-diagnostic operation immediately before inverter startup.",
   "causes": [
    "In the case of P72, P96, 120, 216, 240 models: (1) Inverter output wiring problem",
    "(2) INV board failure",
    "(3) Compressor failure",
    "In the case of P144, P168, 192 models: (1) ACCT sensor disconnection",
    "(2) ACCT sensor failure",
    "(3) INV board failure",
    "(4) Compressor failure"
   ],
   "checks": [
    "P72, P96, 120, 216, 240 models: (1) Check output wiring connections. Confirm that the U- and W-phase output cables are put through CT12 and CT22 on the INV board respectively. (2) Refer to IX [4] -6- (2) [3][4]. (3) Refer to IX [4] -6- (2) [2].",
    "P144, P168, 192 models: (1) Check the connector (CNCT2) on the INV board for proper connection.Check the ACCT for proper connection. (2) Refer to IX [4] -6- (5). (3) Refer to IX [4] -6- (2) [3][4]. (4) Refer to IX [4] -6- (2) [2].",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 320,
   "pageLabel": "311",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 119",
   "codes": [
    "5301",
    "5301-119"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Open-circuited IPM/Loose ACCT connector (Detail code 119), YLMU-A1/-A2",
   "meaning": "Presence of enough current cannot be detected during the self-diagnostic operation immediately before inverter startup.",
   "causes": [
    "(1) Inverter output wiring problem",
    "(2) Inverter failure",
    "(3) Compressor failure"
   ],
   "checks": [
    "(1) Check output wiring connections. Confirm that the U- and W-phase output cables are put through CT12 and CT22 on the INV board respectively.",
    "(2) Refer to IX [4] -6-(2) [3][4].",
    "(3) Refer to IX [4] -6- (2) [2].",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 321,
   "pageLabel": "312",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 120",
   "codes": [
    "5301",
    "5301-120"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "Faulty ACCT wiring (Detail code 120), TLMU-A1/-A2",
   "meaning": "Presence of target current cannot be detected during the self-diagnostic operation immediately before startup. (Detection of improperly mounted ACCT sensor)",
   "causes": [
    "In the case of P72, P96, 120, 216, 240 models: (1) Inverter output wiring problem",
    "(2) Inverter failure",
    "(3) Compressor failure",
    "(4) INV board failure",
    "In the case of P144, P168, 192 models: (1) Wrongly mounted ACCT sensor",
    "(2) ACCT sensor failure",
    "(3) INV board failure",
    "(4) Compressor failure"
   ],
   "checks": [
    "P72, P96, 120, 216, 240 models: (1) Check output wiring connections. P72, 96, 120 models: Confirm that the U- and W-phase output cables are put through CT11 and CT12 on the INV board respectively. P216, 240 models: Confirm that the U- and W-phase output cables are put through CT1 and CT2 on the INV board respectively. (2) Refer to IX [4] -6- (2) [3][4]. (3) Refer to IX [4] -6- (2) [2]. (4) If no problems are found with the items above, replace the INV board.",
    "P144, P168, 192 models: (1) Check for proper mounting of ACCT. Refer to IX [4] -6- (5). (2) Refer to IX [4] -6- (5). (3) Refer to IX [4] -6- (2) [3][4]. (4) Refer to IX [4] -6- (2) [2].",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 321,
   "pageLabel": "312",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 120",
   "codes": [
    "5301",
    "5301-120"
   ],
   "kind": "Error, YLMU-A1/-A2 models",
   "name": "Faulty ACCT wiring (Detail code 120), YLMU-A1/-A2",
   "meaning": "Presence of target current cannot be detected during the self-diagnostic operation immediately before startup. (Detection of improperly mounted ACCT sensor)",
   "causes": [
    "(1) Inverter output wiring problem",
    "(2) Inverter failure",
    "(3) Compressor failure",
    "(4) INV board failure"
   ],
   "checks": [
    "(1) Check output wiring connections. Confirm that the U- and W-phase output cables are put through CT11 and CT12 on the INV board respectively.",
    "(2) Refer to IX [4] -6- (2) [3][4].",
    "(3) Refer to IX [4] -6- (2) [2].",
    "(4) If no problems are found with the items above, replace the INV board.",
    "Refer to section -6- \"Inverter (YLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 322,
   "pageLabel": "313",
   "section": "IX [2]"
  },
  {
   "code": "5301 detail 127",
   "codes": [
    "5301",
    "5301-127"
   ],
   "kind": "Error, TLMU-A1/-A2 models",
   "name": "DCL Current sensor circuit fault (Detail code 127), TLMU-A1/-A2",
   "meaning": "When an abnormal value is detected by the DCL current sensor detection circuit",
   "causes": [
    "(1) Contact failure",
    "(2) Misorientation",
    "(3) INV board failure"
   ],
   "checks": [
    "(1) Check the wiring between CNCT4A and CNCT4B for proper connection.",
    "(2) Check the copper bar between the SC-L terminal and the module for proper mounting.",
    "(3) If the problem recurs when the unit is put into operation, replace the INV board.",
    "Refer to section -6- \"Inverter (TLMU-A1/-A2)\" under part [4] Troubleshooting Principal Parts for error codes related to the inverter."
   ],
   "page": 322,
   "pageLabel": "313",
   "section": "IX [2]"
  },
  {
   "code": "5401",
   "codes": [
    "5401"
   ],
   "kind": "Error",
   "name": "Humidity sensor fault",
   "meaning": "A short-circuit or an open-circuit of the humidity sensor is detected during operation.",
   "causes": [
    "(1) Connector contact failure (CN30) (Loose connector)",
    "(2) Broken or partially broken humidity sensor wire",
    "(3) Humidity sensor fault",
    "(4) Indoor unit control board (detection circuit) fault"
   ],
   "checks": [
    "1) Check the connector for proper contact. Reconnect the connector, and operate the unit to check for proper operation.",
    "2) Check for broken humidity sensor wire.",
    "3) Check the output voltage across No. 1 and No. 3 pins of connector CN30 with the connector being connected to the indoor unit control board. 30%: 1.25V; 40%: 1.52V; 50%: 1.88V; 60%: 2.19V; 70%: 2.48V; 80%: 2.79V",
    "4) If the above items check out okay, replace the indoor unit control board."
   ],
   "page": 323,
   "pageLabel": "314",
   "section": "IX [2]"
  },
  {
   "code": "5701",
   "codes": [
    "5701"
   ],
   "kind": "Error",
   "name": "Loose float switch connector",
   "meaning": "Detection of the disconnected float switch (open-phase condition) during operation",
   "causes": [
    "(1) CN4F disconnection or contact failure"
   ],
   "checks": [
    "Check for disconnection of the connector (CN4F) on the indoor unit control board."
   ],
   "page": 323,
   "pageLabel": "314",
   "section": "IX [2]"
  },
  {
   "code": "6201",
   "codes": [
    "6201"
   ],
   "kind": "Error",
   "name": "Remote controller board fault (nonvolatile memory error)",
   "meaning": "This error is detected when the data cannot be read out from the built-in nonvolatile memory on the remote controller.",
   "causes": [
    "(1) Remote controller failure"
   ],
   "checks": [
    "Replace the remote controller."
   ],
   "page": 323,
   "pageLabel": "314",
   "section": "IX [2]"
  },
  {
   "code": "6202",
   "codes": [
    "6202"
   ],
   "kind": "Error",
   "name": "Remote controller board fault (clock IC error)",
   "meaning": "This error is detected when the built-in clock on the remote controller is not properly functioning.",
   "causes": [
    "(1) Remote controller failure"
   ],
   "checks": [
    "Replace the remote controller."
   ],
   "page": 324,
   "pageLabel": "315",
   "section": "IX [2]"
  },
  {
   "code": "6600",
   "codes": [
    "6600"
   ],
   "kind": "Error",
   "name": "Address overlaps",
   "meaning": "An error in which signals from more than one indoor units with the same address are received. The address and attribute that appear on the remote controller indicate the controller that detected the error.",
   "causes": [
    "Two or more of the following have the same address: Heat source units, indoor units, LOSSNAY units, controllers such as M-NET remote controllers. <Example> 6600 \"01\" appears on the remote controller. Unit #01 detected the error. Two or more units in the system have 01 as their address."
   ],
   "checks": [
    "Find the unit that has the same address as that of the error source. Once the unit is found, correct the address. Then, turn off the heat source units, indoor units, and LOSSNAY units, keep them all turned off for at least five minutes, and turn them back on."
   ],
   "page": 324,
   "pageLabel": "315",
   "section": "IX [2]"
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
    "(1) No voltage is applied to the M-NET transmission line.",
    "(2) M-NET transmission line is short-circuited."
   ],
   "checks": [
    "(1) Check if power is supplied to the M-NET transmission line and correct any problem found."
   ],
   "page": 324,
   "pageLabel": "315",
   "section": "IX [2]"
  },
  {
   "code": "6602",
   "codes": [
    "6602"
   ],
   "kind": "Error",
   "name": "Transmission processor hardware error",
   "meaning": "Although \"0\" was surely transmitted by the transmission processor, \"1\" is displayed on the transmission line. The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [
    "1) When the wiring work of or the polarity of either the indoor or heat source transmission line is performed or is changed while the power is on, the transmitted data will collide, the wave shape will be changed, and an error will be detected.",
    "2) Grounding fault of the transmission line",
    "3) When grouping the indoor units that are connected to different heat source units, the male power supply connectors on the multiple heat source units are connected to the female power supply switch connector (CN40).",
    "4) When the power supply unit for transmission lines is used in the system connected with MELANS, the male power supply connector is connected to the female power supply switch connector (CN40) on the heat source unit.",
    "5) Controller failure of the source of the error",
    "6) When the transmission data is changed due to the noise on the transmission line",
    "7) Voltage is not applied on the transmission line for centralized control (in case of grouped indoor units connected to different heat source units or in case of the system connected with MELANS)"
   ],
   "checks": [],
   "page": 325,
   "pageLabel": "316",
   "section": "IX [2]",
   "note": "Follow the flowchart on page 325 (printed 316)."
  },
  {
   "code": "6603",
   "codes": [
    "6603"
   ],
   "kind": "Error",
   "name": "Transmission line bus busy error",
   "meaning": "Generated error when the command cannot be transmitted for 4-10 minutes in a row due to bus-busy. Generated error when the command cannot be transmitted to the transmission line for 4-10 minutes in a row due to noise. The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [
    "(1) The transmission processor cannot be transmitted as the short-wavelength voltage like noise exists consecutively on the transmission line.",
    "(2) Error source controller failure"
   ],
   "checks": [
    "(1) No noise indicates that the error source controller is a failure. If noise exists, investigate the noise. -> No noise indicates that the error source controller is a failure. -> If noise exists, investigate the noise."
   ],
   "page": 326,
   "pageLabel": "317",
   "section": "IX [2]"
  },
  {
   "code": "6606",
   "codes": [
    "6606"
   ],
   "kind": "Error",
   "name": "Communication error between device and transmission processors",
   "meaning": "Communication error between the main microcomputer on the indoor unit board and the microcomputer for transmission. The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [
    "(1) Data is not properly transmitted due to accidental erroneous operation of the controller of the error source.",
    "(2) Error source controller failure"
   ],
   "checks": [
    "(1) Turn off the power source of the heat source and the indoor units.(When the power source is turned off separately, the microcomputer will not be reset, and the error will not be corrected.)",
    "(2) -> If the same error occurs, the error source controller is a failure."
   ],
   "page": 326,
   "pageLabel": "317",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Heat source unit (OC), system with one heat source unit",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display: ME remote controller (RC), MA remote controller (MA). Detection method: No acknowledgement (ACK) at IC transmission to OC.",
    "(1) Contact failure of transmission line of OC or IC",
    "(2) Decrease of transmission line voltage/signal by exceeding acceptable range of transmission wiring. Farthest: 200 m [656ft] or less. Remote controller wiring: 10m [32ft] or less",
    "(3) Erroneous sizing of transmission line (Not within the range below). Wire diameter: 1.25mm2 [AWG16] or more",
    "(4) Heat source unit control board failure"
   ],
   "checks": [
    "Turn off the power source of the heat source unit, and turn it on again. If the error is accidental, it will run normally. If not, check the causes (1) - (4)."
   ],
   "page": 327,
   "pageLabel": "318",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: BC controller (BC), system with one heat source unit",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display: ME remote controller (RC), MA remote controller (MA). Detection method: No acknowledgement (ACK) at IC transmission to BC.",
    "(1) When BC controller address is changed or modified during operation.",
    "(2) Faulty or disconnected transmission wiring of BC controller",
    "(3) Disconnected connector of BC controller (CN02)",
    "(4) Faulty control board of BC controller"
   ],
   "checks": [
    "Turn off the heat source-indoor units for 5 or more minutes, and turn them on again. If the error is accidental, they will run normally. If not, check the causes (1) - (4)."
   ],
   "page": 327,
   "pageLabel": "318",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Indoor unit (IC), system with one heat source unit",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display: ME remote controller (RC), MA remote controller (MA). Detection method: No acknowledgement (ACK) at RC transmission to IC.",
    "(1) When IC unit address is changed or modified during operation.",
    "(2) Faulty or disconnected IC transmission wiring",
    "(3) Disconnected IC connector (CN2M)",
    "(4) Indoor unit controller failure",
    "(5) ME remote controller failure"
   ],
   "checks": [
    "Turn off the heat source-indoor units for 5 or more minutes, and turn them on again. If the error is accidental, they will run normally. If not, check the causes (1) - (5)."
   ],
   "page": 327,
   "pageLabel": "318",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: LOSSNAY (LC), system with one heat source unit",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display: ME remote controller (RC), MA remote controller (MA). Detection method: No acknowledgement (ACK) at IC transmission to LC.",
    "(1) The power source of LOSSNAY has been shut off.",
    "(2) When the address of LOSSNAY is changed in the middle of the operation",
    "(3) Faulty or disconnected transmission wiring of LOSSNAY",
    "(4) Disconnected connector (CN1) on LOSSNAY",
    "(5) Controller failure of LOSSNAY"
   ],
   "checks": [
    "Turn off the power source of LOSSNAY and turn it on again. If the error is accidental, it will run normally. If not, check the causes (1) - (5)."
   ],
   "page": 327,
   "pageLabel": "318",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: ME remote controller (RC), system with one heat source unit",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display: ME remote controller (RC), MA remote controller (MA). Detection method: No acknowledgement (ACK) at IC transmission to RC.",
    "(1) Faulty transmission wiring at IC unit side.",
    "(2) Faulty wiring of the transmission line for ME remote controller",
    "(3) When the address of ME remote controller is changed in the middle of the operation",
    "(4) ME remote controller failure"
   ],
   "checks": [
    "Turn off the power source of the heat source unit for 5 minutes or more, and turn it on again. If the error is accidental, it will run normally. If not, check the causes (1) - (4)."
   ],
   "page": 327,
   "pageLabel": "318",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Heat source unit (OC) or BC controller (BC), grouping of units with multiple heat source units",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Same cause as that for system with one heat source unit"
   ],
   "checks": [
    "Same remedy as that for system with one heat source unit"
   ],
   "page": 328,
   "pageLabel": "319",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Indoor unit (IC), grouping of units with multiple heat source units",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "(1) Same causes as (1) - (5) for system with one heat source unit",
    "(2) Disconnection or short circuit of the transmission line for the heat source unit on the terminal block for centralized control line connection (TB7)",
    "(3) When multiple heat source units are connected and the power source of one of the heat source units has been shut off.",
    "(4) The male power supply connector of the heat source unit is not connected to the female power supply switch connector (CN40).",
    "(5) The male power supply connectors on 2 or more heat source units are connected to the female power supply switch connector (CN40) for centralized control.",
    "If an error occurs, after the unit runs normally once, the following causes may be considered: Total capacity error (7100); Capacity code error (7101); Error in the number of connected units (7102); Address setting error (7105)."
   ],
   "checks": [
    "1) Turn off the power sources of the heat source and indoor units for 5 or more minutes, and turn them on again. If the error is accidental, the will run normally.If not, check the cause 2).",
    "2) Check the causes of (1) - (5). If the cause is found, correct it. If no cause is found, check 3).",
    "3) Check the LED displays for troubleshooting on other remote controllers whether an error occurs. If an error is found, -> If an error is found, check the check code definition, and correct the error. If no error is found, -> Indoor unit board failure"
   ],
   "page": 328,
   "pageLabel": "319",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: LOSSNAY (LC), grouping of units with multiple heat source units",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "(1) Factors (1) through (5) in the \"Factors in system with one heat source unit\" (When performing an interlocked operation of the LOSSNAY unit and the indoor units that are connected to different heat source units.)",
    "(2) Disconnection or short circuit of the transmission line for the heat source unit on the terminal block for centralized control line connection (TB7)",
    "(3) When multiple heat source units are connected and the power source of one of the heat source units has been shut off.",
    "(4) The male power supply connector of the heat source unit is not connected to the female power supply switch connector (CN40).",
    "(5) The male power supply connectors on 2 or more heat source units are connected to the female power supply switch connector (CN40) for centralized control.",
    "If an error occurs, after the unit runs normally once, the following causes may be considered: Total capacity error (7100); Capacity code error (7101); Error in the number of connected units (7102); Address setting error (7105)."
   ],
   "checks": [
    "1) Turn off the power source of heat source unit for 5 or more minutes, and turn it on again. If the error is accidental, it will run normally.If not, check the cause 2).",
    "2) Check the causes of (1) - (5). If the cause is found, correct it. If no cause is found, check 3).",
    "3) Same cause as that for indoor unit described in 3)"
   ],
   "page": 329,
   "pageLabel": "320",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: ME remote controller (RC), grouping of units with multiple heat source units",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "(1) Same causes as (1) - (4) for system with one heat source unit",
    "(2) Disconnection or short circuit of the transmission line for the heat source unit on the terminal block for centralized control line connection (TB7)",
    "(3) When multiple heat source units are connected and the power source of one of the heat source units has been shut off.",
    "(4) The male power supply connector of the heat source unit is not connected to the female power supply switch connector (CN40).",
    "(5) The male power supply connectors on 2 or more heat source units are connected to the female power supply switch connector (CN40) for centralized control.",
    "If the problem recurs after normal operation is restored, the problem is caused by one of the following factors: Total capacity error (7100); Capacity code setting error (7101); Error in the number of connected units (7102); Address setting error (7105)."
   ],
   "checks": [
    "1) Turn off the power source of heat source unit for 5 or more minutes, and turn it on again. If the error is accidental, it will run normally.If not, check the cause 2).",
    "2) Check the causes of (1) - (5). If the cause is found, correct it. If no cause is found, check 3).",
    "3) Same cause as that for indoor unit described in 3)"
   ],
   "page": 330,
   "pageLabel": "321",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Heat source unit (OC) or BC controller (BC), system connected to system controllers (MELANS)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Same cause as that for system with one heat source unit"
   ],
   "checks": [
    "Same remedy as that for system with one heat source unit"
   ],
   "page": 331,
   "pageLabel": "322",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: Indoor unit (IC), system connected to system controllers (MELANS)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display ME remote controller (RC), MA remote controller (MA), no acknowledgement (ACK) at RC transmission to IC: Same as grouping of units in a system with multiple heat source units",
    "Error display System controller (SC), no acknowledgement (ACK) at SC transmission to IC. 1. Error occurrence on some IC: (1) Same cause as that for system with one heat source unit",
    "2. Error occurrence on all IC in the system with one heat source unit: (1) Total capacity error (7100); (2) Capacity code error (7101); (3) Error in the number of connected units (7102); (4) Address setting error (7105); (5) Disconnection or short circuit of the transmission line for the heat source unit on the terminal block for centralized control line connection (TB7); (6) Turn off the power source of the heat source unit; (7) Malfunction of electrical system for the heat source unit",
    "3. Error occurrence on all IC: (1) Same causes as (1) - (7) described in 2.; (2) The male power supply connectors on 2 or more heat source units are connected to the female power supply switch connector (CN40) for the transmission line for centralized control.; (3) Disconnection or shutdown of the power source of the power supply unit for transmission line; (4) System controller (MELANS) malfunction"
   ],
   "checks": [
    "RC or MA display: Same remedy as that for grouping of units in a system with multiple heat source units",
    "SC display, 1. some IC: Same remedy as that for system with one heat source unit",
    "2. all IC in the system with one heat source unit: 1) Check the LED display for troubleshooting on the heat source unit. If an error is found, check the check code definition, and correct the error. If no error is found, check 2). 2) Check (5) - (7) on the left.",
    "3. Error occurrence on all IC: Check voltage of the transmission line for centralized control. 20V or more: Check (1) and (2) on the left. Less than 20V: Check (3) on the left."
   ],
   "page": 332,
   "pageLabel": "323",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: ME remote controller (RC), system connected to system controllers (MELANS)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Error display ME remote controller (RC), System controller (SC), MA remote controller (MA), no acknowledgement (ACK) at IC transmission to RC: Same as grouping of units in a system with multiple heat source units",
    "Error display System controller (SC), no acknowledgement (ACK) at MELANS transmission to RC. 1. Error occurrence on some IC: (1) Same cause as that for system with one heat source unit",
    "2. Error occurrence on all IC in the system with one heat source unit: (1) An error is found by the heat source unit. Total capacity error (7100); Capacity code error (7101); Error in the number of connected units (7102); Address setting error (7105). (2) Disconnection or short circuit of the transmission line for the heat source unit on the terminal block for centralized control line connection (TB7). (3) Turn off the power source of the heat source unit. (4) Malfunction of electrical system for the heat source unit",
    "3. Error occurrence on all IC: (1) Same causes as (1) - (4) described in 2.; (2) When the power supply unit for transmission lines is used and the male power supply connector is connected to the female power supply switch connector (CN40) for the transmission line for centralized control; (3) Disconnection or shutdown of the power source of the power supply unit for transmission line; (4) System controller (MELANS) malfunction"
   ],
   "checks": [
    "RC display: Same remedy as that for grouping of units in a system with multiple heat source units",
    "SC display, 1. some IC: Same remedy as that for system with one heat source unit",
    "2. all IC in the system with one heat source unit: 1) Check the LED display for troubleshooting on the heat source unit. If an error is found, check the check code definition, and correct the error. If no error is found, check the cause 2). 2) Check (2) - (4) on the left.",
    "3. Error occurrence on all IC: Check (1) - (4) on the left."
   ],
   "page": 333,
   "pageLabel": "324",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, Source: System controller (SC), system connected to system controllers (MELANS)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "1. Error display on some displays on ME remote controllers: (1) Faulty wiring of the transmission line for ME remote controller; (2) Disconnection or contact failure of the transmission connector for ME remote controller; (3) ME remote controller failure",
    "2. Error occurrence on all IC in the system with one heat source unit: (1) An error is found by the heat source unit. Total capacity error (7100); Capacity code error (7101); Error in the number of connected units (7102); Address setting error (7105). (2) Disconnection or short circuit of the transmission line for the heat source unit on the terminal block for centralized control line connection (TB7). (3) Turn off the power source of the heat source unit. (4) Malfunction of electrical system for the heat source unit",
    "3. Error display on all displays on ME remote controllers: (1) Same causes as (1) - (4) described in 2.; (2) When the power supply unit for transmission lines is used and the male power supply connector is connected to the female power supply switch connector (CN40) for the transmission line for centralized control; (3) Disconnection or shutdown of the power source of the power supply unit for transmission line; (4) System controller (MELANS) malfunction"
   ],
   "checks": [
    "1. Error display on some displays on ME remote controllers: Check (1) - (3) on the left.",
    "2. all IC in the system with one heat source unit: 1) Check the LED display for troubleshooting on the heat source unit. If an error is found, check the check code definition, and correct the error. If no error is found, check the cause 2). 2) Check (2) - (4) on the left.",
    "3. Error display on all displays on ME remote controllers: Check (1) - (4) on the left"
   ],
   "page": 334,
   "pageLabel": "325",
   "section": "IX [2]"
  },
  {
   "code": "6607",
   "codes": [
    "6607"
   ],
   "kind": "Error, No error source address (errors not limited to a particular system)",
   "name": "No ACK error",
   "meaning": "The error is detected when no acknowledgement (ACK signal) is received after the transmission. (eg. When the data is transmitted six times in a row with 30 seconds interval, the error is detected on the transmission side.) The address/attribute appeared on the display on the remote controller indicates the controller which did not provide the response (ACK).",
   "causes": [
    "Address which should not be existed: (1) Although the address of ME remote controller has been changed after the group is set using ME remote controller, the indoor unit is keeping the memory of the previous address. The same symptom will appear for the registration with SC.",
    "(2) Although the address of LOSSNAY has been changed after the interlock registration of LOSSNAY is made using ME remote controller, the indoor unit is keeping the memory of the previous address."
   ],
   "checks": [
    "Delete unnecessary information of non-existing address which some indoor units have. Use either of the following two methods for deletion.",
    "1) Address deletion by ME remote controller. Delete unnecessary address information using the manual setting function of ME remote controller. Refer to this service handbook \"IV [2] Group Settings and Interlock Settings via the ME Remote Controller 1. (3) Address deletion.\"",
    "2) Deletion of connection information of the heat source unit by the deleting switch. Note that this switch deletes all the group information set via ME remote controller and all the interlock information of LOSSNAY and the indoor unit.",
    "Turn off the power source of the heat source unit, and wait for 5 minutes. Turn on the dip switch (SW5-2) on the heat source unit control board. Turn on the power source of the heat source unit, and wait for 5 minutes. Turn off the power source of the heat source unit, and wait for 5 minutes. Turn off the dip switch (SW5-2) on the heat source unit control board. Turn on the power source of the heat source unit."
   ],
   "page": 335,
   "pageLabel": "326",
   "section": "IX [2]"
  },
  {
   "code": "6608",
   "codes": [
    "6608"
   ],
   "kind": "Error",
   "name": "No response error",
   "meaning": "When no response command is returned although acknowledgement (ACK) is received after transmission, an error is detected. When the data is transmitted 10 times in a row with 3 seconds interval, an error is detected on the transmission side. The address/attribute appeared on the display on the remote controller indicates the controller where an error occurred.",
   "causes": [
    "1) The transmission line work is performed while the power is on, the transmitted data will collide, and the wave shape will be changed.",
    "2) The transmission is sent and received repeatedly due to noise.",
    "3) Decrease of transmission line voltage/signal by exceeding acceptable range of transmission wiring. Farthest: 200m [656ft] or less. Remote controller wiring: 12m [39ft] or less",
    "4) The transmission line voltage/signal is decreased due to erroneous sizing of transmission line. Wire diameter: 1.25mm2[AWG16] or more"
   ],
   "checks": [
    "1) When an error occurs during commissioning, turn off the power sources for the heat source unit, indoor unit, BC controller, and LOSSNAY for 5 or more minutes, and then turn them on again. When they return to normal operation, the cause of the error is the transmission line work performed with the power on. If an error occurs again, check the cause 2).",
    "2) Check 3) and 4) above. If the cause is found, correct it. If no cause is found, check 3).",
    "3) Check transmission wave shape/ noise on trans-mission line by following \"IX [3] Checking Transmission Waveform and for Electrical Noise Interference\". Noise is the most possible cause of the error \"6608\"."
   ],
   "page": 336,
   "pageLabel": "327",
   "section": "IX [2]"
  },
  {
   "code": "6831",
   "codes": [
    "6831"
   ],
   "kind": "Error",
   "name": "MA controller signal reception error (No signal reception)",
   "meaning": "Communication between the MA remote controller and the indoor unit is not done properly. No proper data has been received for 3 minutes.",
   "causes": [
    "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit.",
    "2) All the remote controllers are set to SUB.",
    "3) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units",
    "4) The remote controller is removed after the installation without turning the power source off.",
    "5) Noise interference on the remote controller transmission lines",
    "6) Faulty circuit that is on the indoor board and performs transmission/ reception of the signal from the remote controller",
    "7) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller"
   ],
   "checks": [
    "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
    "2) Confirm that the power is supplied to the main power source and the remote controller line.",
    "3) Confirm that MA remote controller's capacity limit is not exceeded.",
    "4) Check the sub/main setting of the MA remote controllers. One of them must be set to MAIN.",
    "5) Diagnose the remote controller (described in the remote controller installation manual).",
    "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
    "[6832, 6833, ERC]: Due to noise interference <Go to 6)>",
    "6) Check wave shape/noise on MA remote controller line by following \"IX [3] Checking Transmission Waveform and for Electrical Noise Interference\".",
    "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 337,
   "pageLabel": "328",
   "section": "IX [2]"
  },
  {
   "code": "6832",
   "codes": [
    "6832"
   ],
   "kind": "Error",
   "name": "MA remote controller signal transmission error (Synchronization error)",
   "meaning": "MA remote controller and the indoor unit is not done properly. Failure to detect opening in the transmission path and unable to send signals. Indoor unit: 3 minutes. Remote controller: 6 seconds.",
   "causes": [
    "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit",
    "2) 2 or more remote controllers are set to MAIN",
    "3) Overlapped indoor unit address",
    "4) Noise interference on the remote controller lines",
    "5) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units",
    "6) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller"
   ],
   "checks": [
    "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
    "2) Confirm that the power is supplied to the main power source and the remote controller line.",
    "3) Confirm that MA remote controller's capacity limit is not exceeded.",
    "4) Check the sub/main setting of the MA remote controllers. One of them must be set to MAIN.",
    "5) Diagnose the remote controller (described in the remote controller installation manual).",
    "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
    "[6832, 6833, ERC]: Due to noise interference <Go to 6)>",
    "6) Check wave shape/noise on MA remote controller line by following \"IX [3] Checking Transmission Waveform and for Electrical Noise Interference\".",
    "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 338,
   "pageLabel": "329",
   "section": "IX [2]"
  },
  {
   "code": "6833",
   "codes": [
    "6833"
   ],
   "kind": "Error",
   "name": "MA remote controller signal transmission error (Hardware error)",
   "meaning": "Communication between the MA remote controller and the indoor unit is not done properly. An error occurs when the transmitted data and the received data differ for 30 times in a row.",
   "causes": [
    "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit",
    "2) 2 or more remote controllers are set to MAIN",
    "3) Overlapped indoor unit address",
    "4) Noise interference on the remote controller lines",
    "5) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units",
    "6) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller"
   ],
   "checks": [
    "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
    "2) Confirm that the power is supplied to the main power source and the remote controller line.",
    "3) Confirm that MA remote controller's capacity limit is not exceeded.",
    "4) Check the sub/main setting of the MA remote controllers. One of them must be set to MAIN.",
    "5) Diagnose the remote controller (described in the remote controller installation manual).",
    "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
    "[6832, 6833, ERC]: Due to noise interference <Go to 6)>",
    "6) Check wave shape/noise on MA remote controller line by following \"IX [3] Checking Transmission Waveform and for Electrical Noise Interference\".",
    "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 339,
   "pageLabel": "330",
   "section": "IX [2]"
  },
  {
   "code": "6834",
   "codes": [
    "6834"
   ],
   "kind": "Error",
   "name": "MA controller signal reception error (Start bit detection error)",
   "meaning": "Communication between the MA remote controller and the indoor unit is not done properly. No proper data has been received for 2 minutes.",
   "causes": [
    "1) Contact failure of the remote controller lines of MA remote controller or the indoor unit.",
    "2) All the remote controllers are set to SUB.",
    "3) Failure to meet wiring regulations: Wire length; Wire size; Number of remote controllers; Number of indoor units",
    "4) The remote controller is removed after the installation without turning the power source off.",
    "5) Noise interference on the remote controller transmission lines",
    "6) Faulty circuit that is on the indoor board and performs transmission/ reception of the signal from the remote controller",
    "7) Problems with the circuit on the remote controller that sends or receives the signals from the remote controller"
   ],
   "checks": [
    "1) Check for disconnected or loose transmission lines for the indoor units or MA remote controllers.",
    "2) Confirm that the power is supplied to the main power source and the remote controller line.",
    "3) Confirm that MA remote controller's capacity limit is not exceeded.",
    "4) Check the sub/main setting of the MA remote controllers. One of them must be set to MAIN.",
    "5) Diagnose the remote controller (described in the remote controller installation manual).",
    "[OK]: no problems with the remote controller (check the wiring regulations) [NG]: Replace the MA remote controller.",
    "[6832, 6833, ERC]: Due to noise interference <Go to 6)>",
    "6) Check wave shape/noise on MA remote controller line by following \"IX [3] Checking Transmission Waveform and for Electrical Noise Interference\".",
    "7) When no problems are found with items 1) through 6), replace the indoor unit board or the MA remote controller.",
    "The following status can be confirmed on LED1 and 2 on the indoor unit board. If LED1 is lit, the main power source of the indoor unit is turned on. If LED2 is lit, the MA remote controller line is being powered."
   ],
   "page": 340,
   "pageLabel": "331",
   "section": "IX [2]"
  },
  {
   "code": "7100",
   "codes": [
    "7100"
   ],
   "kind": "Error",
   "name": "Total capacity error",
   "meaning": "The model total of indoor units in the system with one heat source unit exceeds limitations. After troubleshooting the error using the check methods and remedies shown below, turn the power back on.",
   "causes": [
    "Heat source unit: (1) The model total of indoor units in the system with one heat source unit exceeds the following table.",
    "<PQHY> Model / Capacity Total: P72 model 93; P96 model 124; P120 model 156; P144 model 187; P168 model 218; P192 model 249; P216 model 280; P240 model 312; P288 model 374; P312 model 405; P336 model 436; P360 model 468",
    "<PQRY> Model / Capacity Total: P72 model 108; P96 model 144; P120 model 180; P144 model 216; P168 model 252; P192 model 288; P216 model 324; P240 model 360; P288 model 432; P312 model 468; P336 model 504",
    "(2) The model selection switches (SW5-3 - 5-6) on the heat source unit are set incorrectly.",
    "Model / SW5 3-4-5-6:",
    "72 model: OFF ON OFF OFF",
    "96 model: ON ON OFF OFF",
    "120 model: OFF OFF ON OFF",
    "144 model: ON ON ON OFF",
    "168 model: OFF OFF OFF ON",
    "192 model: ON OFF OFF ON",
    "216 model: OFF ON OFF ON",
    "240 model: ON ON OFF ON",
    "(3) The heat source unit and the auxiliary unit (OS) that is connected to the same system are not properly connected."
   ],
   "checks": [
    "(1) 1) Check the model total (capacity code total) of units connected. 2) Check the model name (capacity code) of the connected indoor unit set by the switch (SW2 on indoor unit board). When the model name set by the switch is different from that of the unit connected, turn off the power source of the heat source and the indoor units, and change the setting of the model name (capacity code).",
    "(2) Check the setting for the model selection switch on the heat source unit (Dipswitches SW5-3 - 5-6 on the heat source unit control board).",
    "(3) Confirm that the TB3 on the OC and OS are properly connected."
   ],
   "page": 341,
   "pageLabel": "332",
   "section": "IX [2]"
  },
  {
   "code": "7101",
   "codes": [
    "7101"
   ],
   "kind": "Error",
   "name": "Capacity code setting error",
   "meaning": "Connection of incompatible (wrong capacity code) indoor unit or heat source unit",
   "causes": [
    "Heat source unit, Indoor unit: (1) The model name (capacity code) set by the switch (SW2) is wrong. *The capacity of the indoor unit can be confirmed by the self-diagnosis function (SW4 operation(SW6-10: OFF)) of the heat source unit.",
    "Heat source unit: (2) The model selection switches (SW5-3 - 5-6) on the heat source unit are set incorrectly.",
    "Model / SW5 3-4-5-6:",
    "72 model: OFF ON OFF OFF",
    "96 model: ON ON OFF OFF",
    "120 model: OFF OFF ON OFF",
    "144 model: ON ON ON OFF",
    "168 model: OFF OFF OFF ON",
    "192 model: ON OFF OFF ON",
    "216 model: OFF ON OFF ON",
    "240 model: ON ON OFF ON"
   ],
   "checks": [
    "(1) 1) Check the model name (capacity code) of the indoor unit which has the error source address set by the switch (SW2 on indoor unit board). When the model name set by the switch is different from that of the unit connected, turn off the power source of the heat source and the indoor units, and change the setting of the capacity code.",
    "(2) Check the setting for the model selection switch on the heat source unit (Dipswitches SW5-3 - 5-6 on the heat source unit control board)."
   ],
   "page": 342,
   "pageLabel": "333",
   "section": "IX [2]"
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
    "Heat source unit: (1) Number of indoor units connected to the heat source terminal block (TB3) for indoor-heat source transmission lines exceeds limitations described below.",
    "Number of units / Restriction on the number of units. <PQHY> Total number of indoor units: 1 - 18: P72 model; 1 - 24: P96 model; 1 - 30: P120 model; 1 - 36: P144 model; 1 - 42: P168 model; 1 - 48: P192 model; 2 - 50: P216 model; 2 - 50: P240 - P360 models",
    "<PQRY> Total number of indoor units: 1 - 18: P72 model; 1 - 24: P96 model; 1 - 30: P120 model; 1 - 36: P144 model; 1 - 42: P168 model; 1 - 48: P192 model; 2 - 50: P216 - P336 models",
    "Number of BC controllers: 1 (P72 - P120 models only). Number of Main BC controllers: 0 or 1. Number of Sub BC controllers: 0 - 11. Total number of LOSSNAY units (During auto address start-up only): 0 or 1. Total number of heat source units: 1: P72 - P240 models; 2: P144 - P360 models",
    "(2) Disconnected transmission line from the heat source unit or BC controller",
    "(3) Short-circuited transmission line. When (2) and (3) apply, the following display will appear. M-NET remote controller: Nothing appears on the remote controller because it is not powered. MA remote controller: \"HO\" or \"PLEASE WAIT\" blinks.",
    "(4) The model selection switch (SW5-7) on the heat source unit is set to OFF. (Normally set to ON)",
    "(5) Heat source unit address setting error. The heat source units in the same refrigerant circuit do not have sequential address numbers.",
    "(6) A type-G BC controller is connected to a unit P144 model or above."
   ],
   "checks": [
    "1) Check whether the number of units connected to the heat source terminal block (TB3) for indoor-heat source transmission lines does not exceed the limitation. (See (1) and (2) on the left.)",
    "2) Check (2) - (3) on the left.",
    "3) Check whether the transmission line for the terminal block for centralized control (TB7) is not connected to the terminal block for the indoor-heat source transmission line (TB3).",
    "4) Check the setting for the model selection switch on the heat source unit (Dipswitches SW5-7 on the heat source unit control board)."
   ],
   "page": 343,
   "pageLabel": "334",
   "section": "IX [2]"
  },
  {
   "code": "7105",
   "codes": [
    "7105"
   ],
   "kind": "Error",
   "name": "Address setting error",
   "meaning": "Erroneous setting of OC unit address. Erroneous setting of BC controller address",
   "causes": [
    "Heat source unit, BC controller: Erroneous setting of OC unit address. The address of heat source unit is not being set to 51 - 100. The address of BC controller is not set to 51 - 100."
   ],
   "checks": [
    "Check that the heat source unit and BC controller addresses are set to 00 or a number between 51 and 100.",
    "If the heat source unit address is out of the valid range, reset the address with the power to the heat source unit turned off.",
    "If the BC controller address is out of the valid range, reset the address with the power to both the heat source unit and BC controller turned off."
   ],
   "page": 344,
   "pageLabel": "335",
   "section": "IX [2]"
  },
  {
   "code": "7106",
   "codes": [
    "7106"
   ],
   "kind": "Error",
   "name": "Attribute setting error",
   "meaning": "",
   "causes": [
    "A remote controller for use with indoor units, such as the MA remote controller, is connected to the OA processing unit whose attribute is FU."
   ],
   "checks": [
    "To operate the OA processing unit directly via a remote controller for use with indoor units, such as the MA remote controller, set the DIP SW 3-1 on the OA processing unit to ON.",
    "Operation Method / SW3-1: Interlocked operation with the indoor unit: OFF; Direct operation via the MA remote controller: ON"
   ],
   "page": 344,
   "pageLabel": "335",
   "section": "IX [2]"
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
    "BC controller: (1) Model total of indoor units per each port or per each port merge is greater than the specification. Total port number / Model total: Single branching 54; 2 branches merge 96",
    "(2) 4 or more indoor units are connected to the same port.",
    "(3) When two ports are used, the port with the smaller number is not connected to the indoor unit.",
    "(4) For the address of the BC controller (Sub1 - 11), 50 is not added to the smallest indoor unit address, which is connected to the BC controller (Sub1 - 11).",
    "(5) In the system to which multiple BC controllers are connected, the indoor unit address connected to the BC controller is not set as shown below. (i) The indoor unit address which is connected to the BC controller (main) (ii) The indoor unit address which is connected to the BC controller (Sub N) (iii) The indoor unit address which is connected to the BC controller (Sub N + 1). Address setting (i)<(ii)<(iii). *(ii) and (iii) can be reversed."
   ],
   "checks": [
    "Before resetting the port number using the port number setting switch or the model using the model (capacity code) setting switch, turn off the power of the heat source unit, the BC controller and the indoor unit."
   ],
   "page": 345,
   "pageLabel": "336",
   "section": "IX [2]",
   "note": "Follow the flowchart on page 345 (printed 336)."
  },
  {
   "code": "7110",
   "codes": [
    "7110"
   ],
   "kind": "Error",
   "name": "Connection information signal transmission/reception error",
   "meaning": "The given indoor unit is inoperable because it is not properly connected to the heat source unit in the same system.",
   "causes": [
    "Heat source unit: (1) Power to the transmission booster is cut off.",
    "(2) Power resetting of the transmission booster and heat source unit.",
    "(3) Wiring failure between OC and OS",
    "(4) Broken wire between OC and OS.",
    "(5) The model selection switch (SW5-7) on the heat source unit is set to OFF. (Normally set to ON)"
   ],
   "checks": [
    "1) Confirm that the power to the transmission booster is not cut off by the booster being connected to the switch on the indoor unit. (The unit will not function properly unless the transmission booster is turned on.) ->Reset the power to the heat source unit.",
    "2) Confirm that the TB3 on the OC and OS are properly connected.",
    "3) Check the model selection switch on the heat source unit (Dipswitch SW5-7 on the control board.)."
   ],
   "page": 346,
   "pageLabel": "337",
   "section": "IX [2]"
  },
  {
   "code": "7111",
   "codes": [
    "7111"
   ],
   "kind": "Error",
   "name": "Remote controller sensor fault",
   "meaning": "This error occurs when the temperature data is not sent although the remote controller sensor is specified.",
   "causes": [
    "Indoor unit, OA processing unit: The remote controller without the temperature sensor (the wireless remote controller or the ME compact remote controller (mounted type)) is used and the remote controller sensor for the indoor unit is specified. (SW1-1 is ON.)"
   ],
   "checks": [
    "Replace the remote controller with the one with built-in temperature sensor."
   ],
   "page": 346,
   "pageLabel": "337",
   "section": "IX [2]"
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
    "Heat source unit: (1) Wiring fault",
    "(2) Loose connectors, short-circuit, contact failure",
    "(3) Incompatible control board and INV board (replacement with a wrong circuit board)",
    "(4) DIP SW setting error on the control board"
   ],
   "checks": [
    "(Detail code 15) 1) Check the connector CNTYP5 on the control board for proper connection. 2) Check the connector CNTYP4 on the control board for proper connection.",
    "(Detail code 14) 1) Check the connector CNTYP4 on the control board for proper connection. 2) Check the connector CNTYP5 on the control board for proper connection. 3) Check the settings of SW5-3 through SW5-6 on the control board.",
    "(Detail code 12) 1) Check the connector CNTYP2 on the control board for proper connection. 2) Check the connector CNTYP5 on the control board for proper connection. 3) Check the connector CNTYP4 on the control board for proper connection. 4) Check the settings of SW5-3 through SW5-6 on the control board.",
    "(Detail code 16) 1) Check the connector CNTYP on the INV board for proper connection. 2) Check the connector CNTYP5 on the control board for proper connection. 3) Check the connector CNTYP4 on the control board for proper connection. 4) Check the settings of SW5-3 through SW5-6 on the control board. 5) Check the wiring between the control board and INV board. (Refer to the section on Error code 0403.)",
    "(Detail code 0, 1, 5, 6) 1) Check the wiring between the control board and INV board. (Refer to the section on Error code 0403.) 2) Check the settings of SW5-3 through SW5-6 on the control board. 3) Check the connector CNTYP5 on the control board for proper connection. 4) Check the connector CNTYP4 on the control board for proper connection.",
    "(Detail code Miscellaneous) *If a set-model-name identification error occurs, check the detail code on the unit on which the error occurred. The detail code that appears on other units will be different from the ones shown above."
   ],
   "page": 347,
   "pageLabel": "338",
   "section": "IX [2]"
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
    "Heat source unit: (1) Wiring fault",
    "(2) Loose connectors, short-circuit, contact failure"
   ],
   "checks": [
    "(Detail code 15) 1) Check the connector CNTYP5 on the control board for proper connection.",
    "(Detail code 14) 1) Check the connector CNTYP4 on the control board for proper connection.",
    "(Detail code 12) 1) Check the connector CNTYP2 on the control board for proper connection. 2) Check the connector CNTYP5 on the control board for proper connection.",
    "(Detail code 16) 1) Check the connector CNTYP on the INV board for proper connection. 2) Check the connector CNTYP5 on the control board for proper connection. 3) Check the connector CNTYP4 on the control board for proper connection. 4) Check the wiring between the control board and INV board. (Refer to the section on Error code 0403.)",
    "(Detail code 0, 1, 5, 6) 1) Check the wiring between the control board and INV board. (Refer to the section on Error code 0403.) 2) Check the settings of SW5-3 through SW5-6 on the control board. 3) Check the connector CNTYP5 on the control board for proper connection. 4) Check the connector CNTYP4 on the control board for proper connection.",
    "(Detail code Miscellaneous) *If a set-model-name identification error occurs, check the detail code on the unit on which the error occurred. The detail code that appears on other units will be different from the ones shown above."
   ],
   "page": 348,
   "pageLabel": "339",
   "section": "IX [2]"
  },
  {
   "code": "7130",
   "codes": [
    "7130"
   ],
   "kind": "Error",
   "name": "Incompatible unit combination",
   "meaning": "The check code will appear when the indoor units with different refrigerant systems are connected.",
   "causes": [
    "Heat source unit: (1) The connected indoor unit or BC controller is exclusively for use with R22 or R407C. An incompatible indoor unit or BC controller is connected. The M-NET connection adapter is connected to the indoor unit system in a system in which the Slim Model (A control) of units are connected to the M-NET.",
    "(2) Combination of heat source units. Incorrect combination of heat source units OC and OS.Only the combinations listed in \"II [1] System configuration\" are allowed. In addition, the connected heat source units cannot mix old and new model names."
   ],
   "checks": [
    "1) Check the model names of the connected indoor unit and the BC controller. Check whether the connecting adapter for M-NET is not connected to the indoor unit. (Connect the connecting adapter for M-NET to the heat source unit.)",
    "2) Check the model name of the heat source units (OC) and (OS). Check whether the combination of the heat source units is as per \"II [1] System configuration\"."
   ],
   "page": 349,
   "pageLabel": "340",
   "section": "IX [2]"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
