/* Daikin Rebel Applied MicroTech alarms and tubular gas heater furnace controller codes. Transcribed from the manuals named in source. */
(function (root) {
  var fam = {
 "id": "daikin-rebel-applied",
 "startupList": "daikin-rebel-applied",
 "brand": "Daikin",
 "family": "Rebel Applied packaged rooftop, MicroTech unit controller alarms and tubular gas heater furnace controller codes",
 "label": "Daikin Rebel Applied (MicroTech)",
 "modelPrefixes": [
  "DPSA",
  "DHSA",
  "DAHA"
 ],
 "modelNote": "Daikin Applied Rebel Applied packaged rooftop, models DPSA, DAHA, DHSA, with the MicroTech unit controller (R-32). Alarm numbers and display names come from the alarm tables in OM 1373-2. Gas furnace codes come from the VB 1285 and VB 1287 furnace controller tables in IM 1384-3. Rebel DPS uses a different manual and is listed separately.",
 "source": {
  "name": "Daikin Applied MicroTech Unit Controller for Rebel Applied Rooftop Systems, Operation Manual OM 1373-2, April 2026; furnace codes from Rebel Applied Packaged Rooftop, Installation, Operation, & Maintenance, IM 1384-3, May 2026",
  "url": "https://tahoeweb.daikinapplied.com/api/general/DownloadDocumentByName/media/OM%201373-2%20042326.pdf/",
  "note": "Official Daikin Applied IOM manuals page PDFs (listed as Rebel Applied DPSA Controls (R-32) - OM 1373-2 and Rebel Applied 20-160 Tons (R32) - IM 1384-3). Furnace codes: https://tahoeweb.daikinapplied.com/api/general/DownloadDocumentByName/media/IM%201384-3.pdf/ . Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "codeNote": "MicroTech alarms are Warnings (notifications only), Problems (unit operation altered) or Faults (unit shuts down completely). Type the alarm number, like 208, or the display name, like Airflow: Fault. For the gas furnace, type VB1285 and the display text, like VB1285 E01, or VB1287 and the LED color and code, like VB1287 Red 43. The VB1285 display uses 7-segment characters, so 1 can look like I and 5 like S.",
 "entries": [
  {
   "code": "24",
   "codes": [
    "24",
    "Main Filter: Warning",
    "Main Filter"
   ],
   "kind": "Warning",
   "name": "Main Filter: Warning",
   "meaning": "A warning alarm indicating the unit Main filter bank is dirty. The filter is considered dirty when the FilterSw1 across the Main filter bank is in alarm continuously for 60 seconds or Filter press 1 or 2 analog inputs is above the HiFltPress1Spt continuously for 60 seconds. This alarm requires a manual clear.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "25",
   "codes": [
    "25",
    "Final Filter: Warning",
    "Final Filter"
   ],
   "kind": "Warning",
   "name": "Final Filter: Warning",
   "meaning": "A warning alarm indicating the unit Final filter bank is dirty. The filter is considered dirty when the FilterSw2 across the Final filter bank is in alarm continuously for 60 seconds or Filter press 3 analog input is above the HiFltPress3Spt continuously for 60 seconds. This alarm requires a manual clear.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "34",
   "codes": [
    "34",
    "Ret/Exh Fan: Warning",
    "Ret/Exh Fan"
   ],
   "kind": "Warning",
   "name": "Ret/Exh Fan: Warning",
   "meaning": "A warning alarm indicating the unit Ret/Exh Fan status is not as expected. This warning occurs only on units equipped with Return or exhaust fans when the RFEF Status is expected to be true and it is false for at least 30 seconds. This alarm will automatically clear if status changes to the expected vale.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "50",
   "codes": [
    "50",
    "Over Econo: Warning",
    "Over Econo"
   ],
   "kind": "Warning",
   "name": "Over Econo: Warning",
   "meaning": "A warning alarm indicating the unit is economizing when it should not be will be generated whenever the outdoor air dampers are stuck open while operating in the Econo or Cooling operating state. The dampers are considered stuck open when either of the following abnormal situations occurs: The damper command value is less than the calibrated damper end switch closed value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value dropping (and remaining) below the calibrated damper end switch open value (less the calibrated maximum switch differential). The over economizing warning will also be generated if the Econo Status is Enabled when the OAT is greater than the Max OAT Limit setting (default 75F). Exception: This case is ignored when the economizer enable decision is being controlled by a network input or when the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/RAT). The alarm will automatically clear when the conditions causing the alarm are no longer present. NOTE: The damper end switch open (PosSwOpen%), Minimum switch differential (MinSwDiff), damper end switch closed (PosSwClose%) and maximum switch differential (MaxSwDiff) values are determined during the OAD damper end switch calibration process.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "52",
   "codes": [
    "52",
    "Under Econo: Warning",
    "Under Econo"
   ],
   "kind": "Warning",
   "name": "Under Econo: Warning",
   "meaning": "A warning alarm indicating the unit is not economizing when it should be will be generated whenever the outdoor air dampers are stuck closed while operating in the Econo or Cooling state. The dampers are considered stuck closed when either of the following abnormal situations occurs: The damper command value is greater than the calibrated damper end switch open value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value rising above the calibrated damper end switch closed value (plus the calibrated minimum switch differential). The under economizing alarm will also be generated if the Econo Status is not Enabled when the OAT is less than the Min OAT Limit setting (default 70F). Exception: This case is ignored when the economizer enable decision is being controlled by a network input or when the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/RAT). The under economizing alarm will also be generated when the OAT sensor is unreliable or the RAT sensor is unreliable while the OAT is below the Min OAT Limit setting (default 70F) and the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/RAT). The alarm will automatically clear when the conditions causing the alarm are no longer present. NOTE: The damper end switch open (PosSwOpen%), Minimum switch differential (MinSwDiff), damper end switch closed (PosSwClose%) and maximum switch differential (MaxSwDiff) values are determined during the OAD damper end switch calibration process.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "54",
   "codes": [
    "54",
    "Excess OA: Warning",
    "Excess OA"
   ],
   "kind": "Warning",
   "name": "Excess OA: Warning",
   "meaning": "A warning alarm indicating the unit is delivering excessive outdoor air will be generated whenever the outdoor air dampers are stuck open. The outdoor dampers are considered stuck open when either of the following abnormal situations occurs: The damper command value is less than the calibrated damper end switch closed value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value dropping (and remaining) below the calibrated damper end switch open value (less the calibrated maximum switch differential). The excess outdoor air warning will also be generated while operating in the Econo or Cooling state when the Econo Status is Enabled and the OAT is greater than the Max OAT Limit setting (default 75F). Exception: This case is ignored when the economizer enable decision is being controlled by a network input or when the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/ RAT). The alarm will automatically clear when the conditions causing the alarm are no longer present. NOTE: The damper end switch open (PosSwOpen%), Minimum switch differential (MinSwDiff), damper end switch closed (PosSwClose%) and maximum switch differential (MaxSwDiff) values are determined during the OAD damper end switch calibration process. The alarm will automatically clear when the conditions causing the alarm are no longer valid.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "56",
   "codes": [
    "56",
    "OADStuck: Warning",
    "OADStuck"
   ],
   "kind": "Warning",
   "name": "OADStuck: Warning",
   "meaning": "A warning alarm indicating the outdoor air dampers are stuck and not modulating will be generated whenever the damper are stuck open or stuck closed. The dampers are considered stuck open when either of the following abnormal situations occurs: The damper command value is less than the calibrated damper end switch closed value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value dropping (and remaining) below the calibrated damper end switch open value (less the calibrated maximum switch differential). The dampers are considered stuck closed when either of the following abnormal situations occurs: The damper command value is greater than the calibrated damper end switch open value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value rising above the calibrated damper end switch closed value (plus the calibrated minimum switch differential). The damper stuck warning will also be generated when the damper end switch operation is unreliable. The ends switches are considered unreliable when the end switch input remains closed when the damper command value is between the calibrated end switch closed and open values (plus and minus the calibrated minimum and maximum switch differentials). The alarm will automatically clear when the conditions causing the alarm are no longer present.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "58",
   "codes": [
    "58",
    "ERWheel: Warning",
    "ERWheel"
   ],
   "kind": "Warning",
   "name": "ERWheel: Warning",
   "meaning": "Some units are equipped with a wheel rotation detection capability. This is present if the wheel is using an ECM motor. The ERWheel Warning flag is present if the wheel rotation is not detected. The alarm will automatically clear when the conditions causing the alarm are no longer present.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 106, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "61",
   "codes": [
    "61",
    "High Dewpoint Cooling Disabled: Problem",
    "High Dewpoint Cooling Disabled"
   ],
   "kind": "Problem",
   "name": "High Dewpoint Cooling Disabled: Problem",
   "meaning": "This alarm occurs when the Damper Type is not 100OA, the OA Dewpoint is greater than the HiOADwptValue setting, and the Occ Status is not Unocc. As a result, EffMinOAPos will be overridden to 0% The alarm will automatically clear when the OA Dewpoint is less than the HiOADwptValue by more than the HiOADwptDiff, or the Occ Status is Unocc.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "62",
   "codes": [
    "62",
    "Condensate Overflow: Problem",
    "Condensate Overflow"
   ],
   "kind": "Problem",
   "name": "Condensate Overflow: Problem",
   "meaning": "This alarm occurs when the Control Type is not RO_DCSA; the Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0; and the CondInput is Open continuously for 10 seconds. The problem requires a Manual clear, where the Cooling Status is set to OffAlm.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "64",
   "codes": [
    "64",
    "C1HiFCmp1Temp Problem"
   ],
   "kind": "Problem",
   "name": "C1HiFCmp1Temp Problem",
   "meaning": "This alarm occurs when C1HiFCmp1Temp, C1HiFCmp3Temp, or C1HiFCmp5Temp remain above 120.0°C continuously for 5 seconds. As a result, C1FCmp1, C1FCmp3, C1FCmp5Temp will be overridden off. The alarm will automatically clear once C1HiFCmp1Temp, C1HiFCmp3Temp, or C1FCmp5Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 64, 65 and 66 share one row and one description in the manual."
  },
  {
   "code": "65",
   "codes": [
    "65",
    "C1HiFCmp3Temp Problem"
   ],
   "kind": "Problem",
   "name": "C1HiFCmp3Temp Problem",
   "meaning": "This alarm occurs when C1HiFCmp1Temp, C1HiFCmp3Temp, or C1HiFCmp5Temp remain above 120.0°C continuously for 5 seconds. As a result, C1FCmp1, C1FCmp3, C1FCmp5Temp will be overridden off. The alarm will automatically clear once C1HiFCmp1Temp, C1HiFCmp3Temp, or C1FCmp5Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 64, 65 and 66 share one row and one description in the manual."
  },
  {
   "code": "66",
   "codes": [
    "66",
    "C1HiFCmp5Temp Problem"
   ],
   "kind": "Problem",
   "name": "C1HiFCmp5Temp Problem",
   "meaning": "This alarm occurs when C1HiFCmp1Temp, C1HiFCmp3Temp, or C1HiFCmp5Temp remain above 120.0°C continuously for 5 seconds. As a result, C1FCmp1, C1FCmp3, C1FCmp5Temp will be overridden off. The alarm will automatically clear once C1HiFCmp1Temp, C1HiFCmp3Temp, or C1FCmp5Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 64, 65 and 66 share one row and one description in the manual."
  },
  {
   "code": "67",
   "codes": [
    "67",
    "C1FCmp1TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C1FCmp1TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (default 30 seconds): • C1FCmp1T, C1FCmp3T, or C1FCmp5T sensor is shortened • Both of the following are true: - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is open circuited, or no sensor is detected connected to the hardware - C1FCmp3SSOut has been On for at least 60 seconds • All the following are true: - C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp > 165°C - C1FCmp1SSOut, C1FCmp3SSOut, or C1FCmp5SSOut is Off - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “open Loop” - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “No sensor” - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “over range” - Applicable CircState is not Off As a result, C1FCmp1, C1FCmp3, or C1FCmp5 will be overridden off. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 67, 68 and 69 share one row and one description in the manual."
  },
  {
   "code": "68",
   "codes": [
    "68",
    "C1FCmp3TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C1FCmp3TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (default 30 seconds): • C1FCmp1T, C1FCmp3T, or C1FCmp5T sensor is shortened • Both of the following are true: - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is open circuited, or no sensor is detected connected to the hardware - C1FCmp3SSOut has been On for at least 60 seconds • All the following are true: - C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp > 165°C - C1FCmp1SSOut, C1FCmp3SSOut, or C1FCmp5SSOut is Off - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “open Loop” - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “No sensor” - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “over range” - Applicable CircState is not Off As a result, C1FCmp1, C1FCmp3, or C1FCmp5 will be overridden off. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 67, 68 and 69 share one row and one description in the manual."
  },
  {
   "code": "69",
   "codes": [
    "69",
    "C1FCmp5TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C1FCmp5TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (default 30 seconds): • C1FCmp1T, C1FCmp3T, or C1FCmp5T sensor is shortened • Both of the following are true: - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is open circuited, or no sensor is detected connected to the hardware - C1FCmp3SSOut has been On for at least 60 seconds • All the following are true: - C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp > 165°C - C1FCmp1SSOut, C1FCmp3SSOut, or C1FCmp5SSOut is Off - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “open Loop” - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “No sensor” - The C1FCmp1Temp, C1FCmp3Temp, or C1FCmp5Temp sensor is not “over range” - Applicable CircState is not Off As a result, C1FCmp1, C1FCmp3, or C1FCmp5 will be overridden off. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 67, 68 and 69 share one row and one description in the manual."
  },
  {
   "code": "70",
   "codes": [
    "70",
    "C1DRT3 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C1DRT3 Sensor Problem",
   "meaning": "This alarm occurs when both of the following are true for longer than the Temperature Alarm Delay (default 30 seconds): • The C1DRT3 or C1DRT5 sensor is present • Any of the following are true: - The C1DRT3 or C1DRT5 sensor is shorted - All the following are true for at least 60 seconds: a. C1FCmp3SSOut or C1FCmp5SSOut is On b. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 c. The C1DRT3 or C1DRT5 sensor is open circuited, or no sensor is detected connected to the hardware - All the following are true for at least 60 seconds: a. EffOAT is greater than -3.3°C (26.06°F) b. The C1DRT3 or C1DRT5 sensor is open circuited, or no sensor is detected connected to the hardware c. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 - All the following are true: a. C1DRT3 or C1DRT5 sensor value > 165°C b. C1FCmp3SSOut or C1FCmp5SSOut is Off c. Applicable HPDFState is not Execute d. Applicable HPDFState is not Terminate e. It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, C1FCmp3 or C1FCmp5 will be overridden Off. This alarm requires a manual clear.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 70 and 71 share one row and one description in the manual."
  },
  {
   "code": "71",
   "codes": [
    "71",
    "C1DRT5 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C1DRT5 Sensor Problem",
   "meaning": "This alarm occurs when both of the following are true for longer than the Temperature Alarm Delay (default 30 seconds): • The C1DRT3 or C1DRT5 sensor is present • Any of the following are true: - The C1DRT3 or C1DRT5 sensor is shorted - All the following are true for at least 60 seconds: a. C1FCmp3SSOut or C1FCmp5SSOut is On b. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 c. The C1DRT3 or C1DRT5 sensor is open circuited, or no sensor is detected connected to the hardware - All the following are true for at least 60 seconds: a. EffOAT is greater than -3.3°C (26.06°F) b. The C1DRT3 or C1DRT5 sensor is open circuited, or no sensor is detected connected to the hardware c. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 - All the following are true: a. C1DRT3 or C1DRT5 sensor value > 165°C b. C1FCmp3SSOut or C1FCmp5SSOut is Off c. Applicable HPDFState is not Execute d. Applicable HPDFState is not Terminate e. It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, C1FCmp3 or C1FCmp5 will be overridden Off. This alarm requires a manual clear.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 70 and 71 share one row and one description in the manual."
  },
  {
   "code": "74",
   "codes": [
    "74",
    "C2HiFCmp2Temp Problem"
   ],
   "kind": "Problem",
   "name": "C2HiFCmp2Temp Problem",
   "meaning": "This alarm occurs when C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp remains above 120.0°C continuously for 5 seconds. As a result, C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp will be overridden off. The alarm will automatically clear once C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 74, 75 and 76 share one row and one description in the manual."
  },
  {
   "code": "75",
   "codes": [
    "75",
    "C2HiFCmp4Temp Problem"
   ],
   "kind": "Problem",
   "name": "C2HiFCmp4Temp Problem",
   "meaning": "This alarm occurs when C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp remains above 120.0°C continuously for 5 seconds. As a result, C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp will be overridden off. The alarm will automatically clear once C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 74, 75 and 76 share one row and one description in the manual."
  },
  {
   "code": "76",
   "codes": [
    "76",
    "C2HiFCmp6Temp Problem"
   ],
   "kind": "Problem",
   "name": "C2HiFCmp6Temp Problem",
   "meaning": "This alarm occurs when C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp remains above 120.0°C continuously for 5 seconds. As a result, C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp will be overridden off. The alarm will automatically clear once C2FCmp2Temp, C2HiFCmp4Temp, or C2HiFCmp6Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 74, 75 and 76 share one row and one description in the manual."
  },
  {
   "code": "77",
   "codes": [
    "77",
    "C2FCmp2TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C2FCmp2TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (Default 30 seconds): • The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is shorted • Both of the following are true: - The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is open circuited, or no sensor is detected connected to the hardware - C2FCmp2SSOut, C2FCmp4SSOut, C2FCmp6SSOut has been On for at least 60 seconds • All the following are true: - C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp value>165°C - C2FCmp2SSOut, C2FCmp4SSOut, C2FCmp6SSOut is Off - The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is not open circuited or not no sensor is detected connected to the hardware - Applicable CircState is not Off As a result, C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 77, 78 and 79 share one row and one description in the manual."
  },
  {
   "code": "78",
   "codes": [
    "78",
    "C2FCmp4TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C2FCmp4TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (Default 30 seconds): • The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is shorted • Both of the following are true: - The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is open circuited, or no sensor is detected connected to the hardware - C2FCmp2SSOut, C2FCmp4SSOut, C2FCmp6SSOut has been On for at least 60 seconds • All the following are true: - C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp value>165°C - C2FCmp2SSOut, C2FCmp4SSOut, C2FCmp6SSOut is Off - The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is not open circuited or not no sensor is detected connected to the hardware - Applicable CircState is not Off As a result, C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 77, 78 and 79 share one row and one description in the manual."
  },
  {
   "code": "79",
   "codes": [
    "79",
    "C2FCmp6TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C2FCmp6TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (Default 30 seconds): • The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is shorted • Both of the following are true: - The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is open circuited, or no sensor is detected connected to the hardware - C2FCmp2SSOut, C2FCmp4SSOut, C2FCmp6SSOut has been On for at least 60 seconds • All the following are true: - C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp value>165°C - C2FCmp2SSOut, C2FCmp4SSOut, C2FCmp6SSOut is Off - The C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp sensor is not open circuited or not no sensor is detected connected to the hardware - Applicable CircState is not Off As a result, C2FCmp2Temp, C2FCmp4Temp, or C2FCmp6Temp will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 77, 78 and 79 share one row and one description in the manual."
  },
  {
   "code": "80",
   "codes": [
    "80",
    "C2DRT4 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C2DRT4 Sensor Problem",
   "meaning": "This alarm occurs when Both of the following are true for longer than the Temperature Alarm Delay (Default 30 seconds): • The C2DRT4 or C2DRT6 sensor is present • Any of the following are true: - The C2DRT4 or C2DRT6 sensor is shorted for longer than the Temperature Alarm Delay (Default 30 seconds) - All the following are true for at least 60 seconds: a. C2FCmp4SSOut or C2FCmp6SSOut is On b. The C2DRT4 or C2DRT6 sensor is open circuited, or no sensor is detected connected to the hardware c. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 • All the following are true for at least 60 seconds: - EffOAT is greater than -3.3°C (26.06°F) - The C2DRT4 or C2DRT6 sensor is open circuited, or no sensor is detected connected to the hardware - Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 • All the following are true: - C2DRT4 or C2DRT6 sensor value > 165°C - C2FCmp4SSOut or C2FCmp6SSOut is Off - Applicable HPDFState is not Execute - Applicable HPDFState is not Terminate - It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, C2FCmp4 or C2FCmp6 will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 80 and 81 share one row and one description in the manual."
  },
  {
   "code": "81",
   "codes": [
    "81",
    "C2DRT6 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C2DRT6 Sensor Problem",
   "meaning": "This alarm occurs when Both of the following are true for longer than the Temperature Alarm Delay (Default 30 seconds): • The C2DRT4 or C2DRT6 sensor is present • Any of the following are true: - The C2DRT4 or C2DRT6 sensor is shorted for longer than the Temperature Alarm Delay (Default 30 seconds) - All the following are true for at least 60 seconds: a. C2FCmp4SSOut or C2FCmp6SSOut is On b. The C2DRT4 or C2DRT6 sensor is open circuited, or no sensor is detected connected to the hardware c. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 • All the following are true for at least 60 seconds: - EffOAT is greater than -3.3°C (26.06°F) - The C2DRT4 or C2DRT6 sensor is open circuited, or no sensor is detected connected to the hardware - Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 • All the following are true: - C2DRT4 or C2DRT6 sensor value > 165°C - C2FCmp4SSOut or C2FCmp6SSOut is Off - Applicable HPDFState is not Execute - Applicable HPDFState is not Terminate - It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, C2FCmp4 or C2FCmp6 will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 80 and 81 share one row and one description in the manual."
  },
  {
   "code": "82",
   "codes": [
    "82",
    "DFT1 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "DFT1 Sensor Problem",
   "meaning": "This alarm occurs when either of the following are true: • The DFT1, DFT2, or DFT3 sensor is present and either shorted or opened for longer than the Temperature Alarm Delay (Default 30 seconds) • All the following are true: - Either of the following are true: a. Both of the following are true: i. DFT1, DFT2, or DFT3 sensor value>90°C ii. HDRTMax < 70°C b. DFT1, DFT2, or DFT3 sensor value < -43.6°C - Applicable CircState is not Off - Applicable HPDFState is not Execute - Applicable HPDFState is not Terminate - It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, the Circuit 1, 2, or 3 compressor heating operation will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 82, 83 and 84 share one row and one description in the manual."
  },
  {
   "code": "83",
   "codes": [
    "83",
    "DFT2 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "DFT2 Sensor Problem",
   "meaning": "This alarm occurs when either of the following are true: • The DFT1, DFT2, or DFT3 sensor is present and either shorted or opened for longer than the Temperature Alarm Delay (Default 30 seconds) • All the following are true: - Either of the following are true: a. Both of the following are true: i. DFT1, DFT2, or DFT3 sensor value>90°C ii. HDRTMax < 70°C b. DFT1, DFT2, or DFT3 sensor value < -43.6°C - Applicable CircState is not Off - Applicable HPDFState is not Execute - Applicable HPDFState is not Terminate - It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, the Circuit 1, 2, or 3 compressor heating operation will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 82, 83 and 84 share one row and one description in the manual."
  },
  {
   "code": "84",
   "codes": [
    "84",
    "DFT3 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "DFT3 Sensor Problem",
   "meaning": "This alarm occurs when either of the following are true: • The DFT1, DFT2, or DFT3 sensor is present and either shorted or opened for longer than the Temperature Alarm Delay (Default 30 seconds) • All the following are true: - Either of the following are true: a. Both of the following are true: i. DFT1, DFT2, or DFT3 sensor value>90°C ii. HDRTMax < 70°C b. DFT1, DFT2, or DFT3 sensor value < -43.6°C - Applicable CircState is not Off - Applicable HPDFState is not Execute - Applicable HPDFState is not Terminate - It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, the Circuit 1, 2, or 3 compressor heating operation will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 82, 83 and 84 share one row and one description in the manual."
  },
  {
   "code": "85",
   "codes": [
    "85",
    "C3HiFCmp1Temp Problem"
   ],
   "kind": "Problem",
   "name": "C3HiFCmp1Temp Problem",
   "meaning": "This alarm occurs when C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp remains above 120.0°C continuously for 5 seconds. As a result, C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp will be overridden off. The alarm will automatically clear once C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 85, 86 and 87 share one row and one description in the manual."
  },
  {
   "code": "86",
   "codes": [
    "86",
    "C3HiFCmp3Temp Problem"
   ],
   "kind": "Problem",
   "name": "C3HiFCmp3Temp Problem",
   "meaning": "This alarm occurs when C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp remains above 120.0°C continuously for 5 seconds. As a result, C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp will be overridden off. The alarm will automatically clear once C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 85, 86 and 87 share one row and one description in the manual."
  },
  {
   "code": "87",
   "codes": [
    "87",
    "C3HiFCmp5Temp Problem"
   ],
   "kind": "Problem",
   "name": "C3HiFCmp5Temp Problem",
   "meaning": "This alarm occurs when C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp remains above 120.0°C continuously for 5 seconds. As a result, C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp will be overridden off. The alarm will automatically clear once C3HiFCmp1Temp, C3HiFCmp3Temp, or C3HiFCmp5Temp drops below 100.0°C continuously for 60 seconds. If the problem occurs three times in less than 100 minutes, the problem will revert to Manual reset.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 85, 86 and 87 share one row and one description in the manual."
  },
  {
   "code": "88",
   "codes": [
    "88",
    "C3FCmp1TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C3FCmp1TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (Default 30 seconds: • The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is shorted • Both of the following are true: - The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is open circuited, or no sensor is detected connected to the hardware - C3FCmp1SSOut, C3FCmp3SSOut, C3FCmp5SSOut has been On for at least 60 seconds • All the following are true: - C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp value >165°C - C3FCmp1SSOut, C3FCmp3SSOut, C3FCmp5SSOut is Off - The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is not open circuited or not no sensor is detected connected to the hardware - Applicable CircState is not Off As a result, C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 127,
   "pageLabel": "127",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 88, 89 and 90 share one row and one description in the manual."
  },
  {
   "code": "89",
   "codes": [
    "89",
    "C3FCmp3TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C3FCmp3TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (Default 30 seconds: • The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is shorted • Both of the following are true: - The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is open circuited, or no sensor is detected connected to the hardware - C3FCmp1SSOut, C3FCmp3SSOut, C3FCmp5SSOut has been On for at least 60 seconds • All the following are true: - C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp value >165°C - C3FCmp1SSOut, C3FCmp3SSOut, C3FCmp5SSOut is Off - The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is not open circuited or not no sensor is detected connected to the hardware - Applicable CircState is not Off As a result, C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 127,
   "pageLabel": "127",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 88, 89 and 90 share one row and one description in the manual."
  },
  {
   "code": "90",
   "codes": [
    "90",
    "C3FCmp5TSnsr Problem"
   ],
   "kind": "Problem",
   "name": "C3FCmp5TSnsr Problem",
   "meaning": "This alarm occurs when any of the following are true for the Temperature Alarm Delay (Default 30 seconds: • The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is shorted • Both of the following are true: - The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is open circuited, or no sensor is detected connected to the hardware - C3FCmp1SSOut, C3FCmp3SSOut, C3FCmp5SSOut has been On for at least 60 seconds • All the following are true: - C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp value >165°C - C3FCmp1SSOut, C3FCmp3SSOut, C3FCmp5SSOut is Off - The C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp sensor is not open circuited or not no sensor is detected connected to the hardware - Applicable CircState is not Off As a result, C3FCmp1Temp, C3FCmp3Temp, or C3FCmp5Temp will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 127,
   "pageLabel": "127",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 88, 89 and 90 share one row and one description in the manual."
  },
  {
   "code": "91",
   "codes": [
    "91",
    "C3DRT3 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C3DRT3 Sensor Problem",
   "meaning": "This alarm occurs when both of the following are true for longer than the Temperature Alarm Delay (Default 30 seconds): • The C3DRT3 or C3DRT5 sensor is present • Any of the following are true: - The C3DRT3 or C3DRT5 sensor is shorted - All the following are true for at least 60 seconds: a. C3FCmp3SSOut or C3FCmp5SSOut is On b. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 c. The C3DRT3 or C3DRT5 sensor is open circuited, or no sensor is detected connected to the hardware - All the following are true for at least 60 seconds: a. EffOAT is greater than -3.3°C (26.06°F) b. The C3DRT3 or C3DRT5 sensor is open circuited, or no sensor is detected connected to the hardware c. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 - All the following are true: a. C3DRT3 or C3DRT5 sensor value > 165°C b. C3FCmp3SSOut or C3FCmp5SSOut is Off c. Applicable HPDFState is not Execute d. Applicable HPDFState is not Terminate e. It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, C3FCmp3 or C3FCmp5 will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 127,
   "pageLabel": "127",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 91 and 92 share one row and one description in the manual."
  },
  {
   "code": "92",
   "codes": [
    "92",
    "C3DRT5 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C3DRT5 Sensor Problem",
   "meaning": "This alarm occurs when both of the following are true for longer than the Temperature Alarm Delay (Default 30 seconds): • The C3DRT3 or C3DRT5 sensor is present • Any of the following are true: - The C3DRT3 or C3DRT5 sensor is shorted - All the following are true for at least 60 seconds: a. C3FCmp3SSOut or C3FCmp5SSOut is On b. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 c. The C3DRT3 or C3DRT5 sensor is open circuited, or no sensor is detected connected to the hardware - All the following are true for at least 60 seconds: a. EffOAT is greater than -3.3°C (26.06°F) b. The C3DRT3 or C3DRT5 sensor is open circuited, or no sensor is detected connected to the hardware c. Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 - All the following are true: a. C3DRT3 or C3DRT5 sensor value > 165°C b. C3FCmp3SSOut or C3FCmp5SSOut is Off c. Applicable HPDFState is not Execute d. Applicable HPDFState is not Terminate e. It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off As a result, C3FCmp3 or C3FCmp5 will be overridden. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 127,
   "pageLabel": "127",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 91 and 92 share one row and one description in the manual."
  },
  {
   "code": "97",
   "codes": [
    "97",
    "C3DRT1 Sensor Problem"
   ],
   "kind": "Problem",
   "name": "C3DRT1 Sensor Problem",
   "meaning": "This alarm occurs when C3DRT1 sensor is present and any of the following are true for the Temperature Alarm Delay (Default 30 seconds): • The C3DRT1 sensor is shorted • Both of the following are true: - Any of the following are true: a. VCmp3SSOut is On for at least 60 seconds b. C3FCmp1SSOut is On for at least 60 seconds c. Both of the following are true for at least 60 seconds i. Refrig Type is R410A ii. Either of the following is true: • C3FCmp3SSOut is On • C3FCmp5SSOut is On d. EffOAT is greater than -3.3°C (26.06°F) for at least 60 seconds - The C3DRT1 sensor is open circuited, or no sensor is detected connected to the hardware • All the following are true: - C3DRT1 value > 165°C - Applicable HPDFState is not Execute - Applicable HPDFState is not Terminate - It has been at least 10 minutes since the applicable HPDFState changed from Terminate to Off - Either of the following is true: a. Both of the following are true: i. VarComps is greater than 2 ii. VCmp3SSOut is Off b. All the following are true: i. C3FCmp1 is present ii. C3FCmp1SSOut is Off iii. Either of the following is true: • Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0 • Both of the following are true: - C3FCmp3SSOut is Off - C3FCmp5SSOut is Off As a result, Circ3OffAlm flag will be set to True if VarComps>1, or C3FCmp1 will be overridden Off if VarComps<2 Refrig Type is R32, R32HP, R32HP75, R32HP50, R32HP25 or R32HP0. This problem requires a Manual clear of the alarm.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "101",
   "codes": [
    "101",
    "MHGRhtVlv1: Problem",
    "MHGRhtVlv1"
   ],
   "kind": "Problem",
   "name": "MHGRhtVlv1: Problem",
   "meaning": "This alarm occurs when MHGRht valve synchronization sequence has started and is not completed successfully. As a result, the Dehumidification operation will be disabled unless primary heat back up reheat is available. This problem requires a Manual clear of the alarm.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 101 and 102 share one row and one description in the manual."
  },
  {
   "code": "102",
   "codes": [
    "102",
    "MHGRhtVlv2: Problem",
    "MHGRhtVlv2"
   ],
   "kind": "Problem",
   "name": "MHGRhtVlv2: Problem",
   "meaning": "This alarm occurs when MHGRht valve synchronization sequence has started and is not completed successfully. As a result, the Dehumidification operation will be disabled unless primary heat back up reheat is available. This problem requires a Manual clear of the alarm.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 101 and 102 share one row and one description in the manual."
  },
  {
   "code": "105",
   "codes": [
    "105",
    "DRT1 Sensor: Problem",
    "DRT1 Sensor"
   ],
   "kind": "Problem",
   "name": "DRT1 Sensor: Problem",
   "meaning": "This alarm occurs when the DRT1 or DRT2 (Discharge Refrigerant Temperature) sensor input is shorted or open circuited for the Sensor Alarm Delay (default 30 seconds). It can also occur when the variable speed compressor is off and the input is above 329°F or the compressor has been off for 20 minutes and the input is below -4°F. When this alarm is active compressor cooling operation is disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 105 and 106 share one row and one description in the manual."
  },
  {
   "code": "106",
   "codes": [
    "106",
    "DRT2 Sensor: Problem",
    "DRT2 Sensor"
   ],
   "kind": "Problem",
   "name": "DRT2 Sensor: Problem",
   "meaning": "This alarm occurs when the DRT1 or DRT2 (Discharge Refrigerant Temperature) sensor input is shorted or open circuited for the Sensor Alarm Delay (default 30 seconds). It can also occur when the variable speed compressor is off and the input is above 329°F or the compressor has been off for 20 minutes and the input is below -4°F. When this alarm is active compressor cooling operation is disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 105 and 106 share one row and one description in the manual."
  },
  {
   "code": "109",
   "codes": [
    "109",
    "ProtIntrlck: Problem",
    "ProtIntrlck"
   ],
   "kind": "Problem",
   "name": "ProtIntrlck: Problem",
   "meaning": "When configured for refrigeration only control there is generic interlock digital input defined that must be made to allow cooling operation (for an airflow switch for example). If the field calls for cooling but this input in not made you end up with the ProtIntrlck: Problem alarm.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "110",
   "codes": [
    "110",
    "VCmp1: Problem",
    "VCmp1"
   ],
   "kind": "Problem",
   "name": "VCmp1: Problem",
   "meaning": "If the Variable Speed Compressor on Circuit 1 or Circuit 2 is enabled and commanded to run for 30 seconds but the controller fails to receive the variable speed run verification input the variable speed compressor is cycled OFF (a variable speed Compressor Emergency Stop Control Event is logged) for 5 seconds and then back on. The variable speed compressor is then ramped to 45%. If this occurs 5 times in a 100 min period the variable speed compressor is shut off and the VCmp1 or VCmp2: Problem alarm is generated. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 110 and 111 share one row and one description in the manual."
  },
  {
   "code": "111",
   "codes": [
    "111",
    "VCmp2: Problem",
    "VCmp2"
   ],
   "kind": "Problem",
   "name": "VCmp2: Problem",
   "meaning": "If the Variable Speed Compressor on Circuit 1 or Circuit 2 is enabled and commanded to run for 30 seconds but the controller fails to receive the variable speed run verification input the variable speed compressor is cycled OFF (a variable speed Compressor Emergency Stop Control Event is logged) for 5 seconds and then back on. The variable speed compressor is then ramped to 45%. If this occurs 5 times in a 100 min period the variable speed compressor is shut off and the VCmp1 or VCmp2: Problem alarm is generated. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 128,
   "pageLabel": "128",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 110 and 111 share one row and one description in the manual."
  },
  {
   "code": "115",
   "codes": [
    "115",
    "SRT Sensor 1: Problem",
    "SRT Sensor 1"
   ],
   "kind": "Problem",
   "name": "SRT Sensor 1: Problem",
   "meaning": "This alarm occurs when the SRT1 Sensor (Suction Refrigerant Temperature) sensor input is shorted or open for the Sensor Alarm Delay (default 30s) It can also occur when the variable speed compressor is off and the input is above 329°F.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 115 and 116 share one row and one description in the manual."
  },
  {
   "code": "116",
   "codes": [
    "116",
    "SRT Sensor 2: Problem",
    "SRT Sensor 2"
   ],
   "kind": "Problem",
   "name": "SRT Sensor 2: Problem",
   "meaning": "This alarm occurs when the SRT1 Sensor (Suction Refrigerant Temperature) sensor input is shorted or open for the Sensor Alarm Delay (default 30s) It can also occur when the variable speed compressor is off and the input is above 329°F.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 115 and 116 share one row and one description in the manual."
  },
  {
   "code": "120",
   "codes": [
    "120",
    "Hi DL Temp_1: Problem",
    "Hi DL Temp_1"
   ],
   "kind": "Problem",
   "name": "Hi DL Temp_1: Problem",
   "meaning": "Normal compressor control is limited when a high discharge line temperature conditions occur. If the variable speed compressor is operating and the discharge line temperature is greater than 250°F for 15 seconds a High Discharge Line Temperature Event is generated and the variable speed compressor capacity is reduced every 15 seconds until the discharge line temperature falls below 220°F. If the discharge line temperature is above 250°F continuously for 3 minutes the variable speed compressor is stopped and a High Discharge Line Temperature problem alarm is generated. The alarm must be manually cleared.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 120 and 121 share one row and one description in the manual."
  },
  {
   "code": "121",
   "codes": [
    "121",
    "Hi DL Temp_2: Problem",
    "Hi DL Temp_2"
   ],
   "kind": "Problem",
   "name": "Hi DL Temp_2: Problem",
   "meaning": "Normal compressor control is limited when a high discharge line temperature conditions occur. If the variable speed compressor is operating and the discharge line temperature is greater than 250°F for 15 seconds a High Discharge Line Temperature Event is generated and the variable speed compressor capacity is reduced every 15 seconds until the discharge line temperature falls below 220°F. If the discharge line temperature is above 250°F continuously for 3 minutes the variable speed compressor is stopped and a High Discharge Line Temperature problem alarm is generated. The alarm must be manually cleared.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 120 and 121 share one row and one description in the manual."
  },
  {
   "code": "125",
   "codes": [
    "125",
    "Exp Valve 1: Problem",
    "Exp Valve 1"
   ],
   "kind": "Problem",
   "name": "Exp Valve 1: Problem",
   "meaning": "Exp Valve 1 or 2 Problem indicates the EVI valve resync Counter is greater than or equal to 4 or that EVI synchronization sequence is not completed within 60 seconds. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 125 and 126 share one row and one description in the manual."
  },
  {
   "code": "126",
   "codes": [
    "126",
    "Exp Valve 2: Problem",
    "Exp Valve 2"
   ],
   "kind": "Problem",
   "name": "Exp Valve 2: Problem",
   "meaning": "Exp Valve 1 or 2 Problem indicates the EVI valve resync Counter is greater than or equal to 4 or that EVI synchronization sequence is not completed within 60 seconds. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 125 and 126 share one row and one description in the manual."
  },
  {
   "code": "130",
   "codes": [
    "130",
    "OA Fan 1: Problem",
    "OA Fan 1"
   ],
   "kind": "Problem",
   "name": "OA Fan 1: Problem",
   "meaning": "Outdoor Fan 1 or 2 Problem indicates.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 130 and 131 share one row and one description in the manual. The manual prints only \"Outdoor Fan 1 or 2 Problem indicates\" for this row. No further description is given."
  },
  {
   "code": "131",
   "codes": [
    "131",
    "OA Fan 2: Problem",
    "OA Fan 2"
   ],
   "kind": "Problem",
   "name": "OA Fan 2: Problem",
   "meaning": "Outdoor Fan 1 or 2 Problem indicates.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 130 and 131 share one row and one description in the manual. The manual prints only \"Outdoor Fan 1 or 2 Problem indicates\" for this row. No further description is given."
  },
  {
   "code": "133",
   "codes": [
    "133",
    "Refrig Leak Problem"
   ],
   "kind": "Problem",
   "name": "Refrig Leak Problem",
   "meaning": "This alarm occurs when A2LState is Alarm, Mitig, or Testing, and PrgmStrtFnshd flag has been true for a sensor warmup time period (SnsrWrmupTm; default 35 seconds - adjustable for development purposes). As a result, Circ1OffAlm, Circ2OffAlm and Circ3OffAlm flags will be set to True, and mitigate as specified. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "134",
   "codes": [
    "134",
    "Refrig Sensor Problem"
   ],
   "kind": "Problem",
   "name": "Refrig Sensor Problem",
   "meaning": "This alarm occurs when A2LState is Fault or NoComm, and PrgmStrtFnshd flag has been true for a sensor warmup period (SnsrWrmupTm; default 35 seconds - adjustable for development purposes). Mitigate as specified. The alarm will automatically clear when A2LState changes from Fault or NoComm to Run, Alarm, Mitigate or Test.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "135",
   "codes": [
    "135",
    "PTS1 Sensor: Problem",
    "PTS1 Sensor"
   ],
   "kind": "Problem",
   "name": "PTS1 Sensor: Problem",
   "meaning": "PTS1 or 2 Sensor Problem indicates the a sensor malfunction. This alarm is present when the following is true for 30 seconds where PTS<96kPa and the CircState is not in pumpdown or where the following is true for 30 minutes; the SSH1-SSHSpt >20.0°F, DSH1 < 5.0°F, and EVI Pos > 95%. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 135 and 136 share one row and one description in the manual."
  },
  {
   "code": "136",
   "codes": [
    "136",
    "PTS2 Sensor: Problem",
    "PTS2 Sensor"
   ],
   "kind": "Problem",
   "name": "PTS2 Sensor: Problem",
   "meaning": "PTS1 or 2 Sensor Problem indicates the a sensor malfunction. This alarm is present when the following is true for 30 seconds where PTS<96kPa and the CircState is not in pumpdown or where the following is true for 30 minutes; the SSH1-SSHSpt >20.0°F, DSH1 < 5.0°F, and EVI Pos > 95%. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 135 and 136 share one row and one description in the manual."
  },
  {
   "code": "140",
   "codes": [
    "140",
    "PTD1 Sensor: Problem",
    "PTD1 Sensor"
   ],
   "kind": "Problem",
   "name": "PTD1 Sensor: Problem",
   "meaning": "This alarm occurs when either the circuit 1 discharge line pressure inputs (PTD1) remains above 705 psi for 10 seconds or a compressor on circuit 2 has been operating for 60 seconds and the PTD1 value remains less than 155 psi. When this alarm is active compressor cooling operation is disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 140 and 141 share one row and one description in the manual."
  },
  {
   "code": "141",
   "codes": [
    "141",
    "PTD2 Sensor: Problem",
    "PTD2 Sensor"
   ],
   "kind": "Problem",
   "name": "PTD2 Sensor: Problem",
   "meaning": "This alarm occurs when either the circuit 1 discharge line pressure inputs (PTD1) remains above 705 psi for 10 seconds or a compressor on circuit 2 has been operating for 60 seconds and the PTD1 value remains less than 155 psi. When this alarm is active compressor cooling operation is disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 140 and 141 share one row and one description in the manual."
  },
  {
   "code": "145",
   "codes": [
    "145",
    "Lo Charge 1: Problem",
    "Lo Charge 1"
   ],
   "kind": "Problem",
   "name": "Lo Charge 1: Problem",
   "meaning": "The Lo Charge 1 Problem alarm indicates a condition that is consistent with a low refrigerant charge on circuit 1. This alarm occurs when the suction super heat is more than 20F greater than the set point, the expansion valve is >95% open for more than 30 min. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 145 and 146 share one row and one description in the manual."
  },
  {
   "code": "146",
   "codes": [
    "146",
    "Lo Charge 2: Problem",
    "Lo Charge 2"
   ],
   "kind": "Problem",
   "name": "Lo Charge 2: Problem",
   "meaning": "The Lo Charge 1 Problem alarm indicates a condition that is consistent with a low refrigerant charge on circuit 1. This alarm occurs when the suction super heat is more than 20F greater than the set point, the expansion valve is >95% open for more than 30 min. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 145 and 146 share one row and one description in the manual."
  },
  {
   "code": "150",
   "codes": [
    "150",
    "ChargeLoss 1: Problem",
    "ChargeLoss 1"
   ],
   "kind": "Problem",
   "name": "ChargeLoss 1: Problem",
   "meaning": "The ChargeLoss 1 or 2 Problem alarm indicates a condition where the charge is not present. This alarm occurs when the suction superheat is more than 20F greater than the set point, the expansion valve is >95% open and the HDRT is > 150.0F for 30 minutes. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 150 and 151 share one row and one description in the manual."
  },
  {
   "code": "151",
   "codes": [
    "151",
    "ChargeLoss 2: Problem",
    "ChargeLoss 2"
   ],
   "kind": "Problem",
   "name": "ChargeLoss 2: Problem",
   "meaning": "The ChargeLoss 1 or 2 Problem alarm indicates a condition where the charge is not present. This alarm occurs when the suction superheat is more than 20F greater than the set point, the expansion valve is >95% open and the HDRT is > 150.0F for 30 minutes. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 150 and 151 share one row and one description in the manual."
  },
  {
   "code": "155",
   "codes": [
    "155",
    "VCmp1LoDSH: Problem",
    "VCmp1LoDSH"
   ],
   "kind": "Problem",
   "name": "VCmp1LoDSH: Problem",
   "meaning": "The VCmp1LoDSH Problem alarm indicates a condition where the variable compressor has been disabled due to 3 lo discharge super heat events. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 155 and 156 share one row and one description in the manual."
  },
  {
   "code": "156",
   "codes": [
    "156",
    "VCmp2LoDSH: Problem",
    "VCmp2LoDSH"
   ],
   "kind": "Problem",
   "name": "VCmp2LoDSH: Problem",
   "meaning": "The VCmp1LoDSH Problem alarm indicates a condition where the variable compressor has been disabled due to 3 lo discharge super heat events. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 155 and 156 share one row and one description in the manual."
  },
  {
   "code": "160",
   "codes": [
    "160",
    "Lo Press 1: Problem",
    "Lo Press 1"
   ],
   "kind": "Problem",
   "name": "Lo Press 1: Problem",
   "meaning": "The Lo Press 1 Problem alarm indicates a condition a low pressure condition on a circuit. This condition occurs when the low pressure switch input has been in alarm (open) position for longer than the LP Pressure Switch Delay (Default = 2 Seconds). This alarm will automatically reset if the Lo Pressure Event has not occurred more than 4 times in 24 hours. Otherwise a manual clear is required once action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 160 and 161 share one row and one description in the manual."
  },
  {
   "code": "161",
   "codes": [
    "161",
    "Lo Press 2: Problem",
    "Lo Press 2"
   ],
   "kind": "Problem",
   "name": "Lo Press 2: Problem",
   "meaning": "The Lo Press 1 Problem alarm indicates a condition a low pressure condition on a circuit. This condition occurs when the low pressure switch input has been in alarm (open) position for longer than the LP Pressure Switch Delay (Default = 2 Seconds). This alarm will automatically reset if the Lo Pressure Event has not occurred more than 4 times in 24 hours. Otherwise a manual clear is required once action has been taken.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 160 and 161 share one row and one description in the manual."
  },
  {
   "code": "165",
   "codes": [
    "165",
    "Hi Press 1: Problem",
    "Hi Press 1"
   ],
   "kind": "Problem",
   "name": "Hi Press 1: Problem",
   "meaning": "Normal variable speed compressor control is limited when a high discharge pressure conditions occur on the variable speed compressor circuit. If the variable speed compressor is operating and the discharge pressure (PTD) is greater than 525 PSI, a High Pressure Unloading Control Event is generated and the variable speed compressor is slowed every 10 seconds until either the discharge pressure falls to less than 525 PSI or remains higher than 575 PSI for 10 minutes. If the discharge pressure is above 575 PSI for 10 minutes the variable speed compressor is shut off and a High Pressure Problem alarm is generated. If the OAT is below 45F at the time the variable speed compressor is shut off immediately and a High Pressure Problem alarm is generated anytime the discharge pressure rises above 575 PSI. The alarm must be manually cleared.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 165 and 166 share one row and one description in the manual."
  },
  {
   "code": "166",
   "codes": [
    "166",
    "Hi Press 2: Problem",
    "Hi Press 2"
   ],
   "kind": "Problem",
   "name": "Hi Press 2: Problem",
   "meaning": "Normal variable speed compressor control is limited when a high discharge pressure conditions occur on the variable speed compressor circuit. If the variable speed compressor is operating and the discharge pressure (PTD) is greater than 525 PSI, a High Pressure Unloading Control Event is generated and the variable speed compressor is slowed every 10 seconds until either the discharge pressure falls to less than 525 PSI or remains higher than 575 PSI for 10 minutes. If the discharge pressure is above 575 PSI for 10 minutes the variable speed compressor is shut off and a High Pressure Problem alarm is generated. If the OAT is below 45F at the time the variable speed compressor is shut off immediately and a High Pressure Problem alarm is generated anytime the discharge pressure rises above 575 PSI. The alarm must be manually cleared.",
   "checks": [],
   "page": 129,
   "pageLabel": "129",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 165 and 166 share one row and one description in the manual."
  },
  {
   "code": "170",
   "codes": [
    "170",
    "Lo Press Diff 1: Problem",
    "Lo Press Diff 1"
   ],
   "kind": "Problem",
   "name": "Lo Press Diff 1: Problem",
   "meaning": "The Lo Pressure Diff Problem alarm indicates a condition where the differential pressure between the high and low side of the refrigeration circuit becomes too low for proper oil lubrication in the inverter compressor. This alarm occurs when the counter exceeds 3 events in a 45 min period. Alarm requires manual reset once corrective action is taken.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 170 and 171 share one row and one description in the manual."
  },
  {
   "code": "171",
   "codes": [
    "171",
    "Lo Press Diff 2: Problem",
    "Lo Press Diff 2"
   ],
   "kind": "Problem",
   "name": "Lo Press Diff 2: Problem",
   "meaning": "The Lo Pressure Diff Problem alarm indicates a condition where the differential pressure between the high and low side of the refrigeration circuit becomes too low for proper oil lubrication in the inverter compressor. This alarm occurs when the counter exceeds 3 events in a 45 min period. Alarm requires manual reset once corrective action is taken.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 170 and 171 share one row and one description in the manual."
  },
  {
   "code": "175",
   "codes": [
    "175",
    "HiVCmpTmp 1: Problem",
    "HiVCmpTmp 1"
   ],
   "kind": "Problem",
   "name": "HiVCmpTmp 1: Problem",
   "meaning": "The HiVCmpTmp Problem alarm indicates a condition where the variable speed compressor exceeds its maximum temperature of 248F for 5 seconds. The alarm automatically resets after 100 min if the condition does not occur again.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 175 and 176 share one row and one description in the manual."
  },
  {
   "code": "176",
   "codes": [
    "176",
    "HiVCmpTmp 2: Problem",
    "HiVCmpTmp 2"
   ],
   "kind": "Problem",
   "name": "HiVCmpTmp 2: Problem",
   "meaning": "The HiVCmpTmp Problem alarm indicates a condition where the variable speed compressor exceeds its maximum temperature of 248F for 5 seconds. The alarm automatically resets after 100 min if the condition does not occur again.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 175 and 176 share one row and one description in the manual."
  },
  {
   "code": "180",
   "codes": [
    "180",
    "VCmpTSnsr 1: Problem",
    "VCmpTSnsr 1"
   ],
   "kind": "Problem",
   "name": "VCmpTSnsr 1: Problem",
   "meaning": "The VCmpTSnsr Problem alarm indicates a condition where the compressor temp sensor is present and shorted. The alarm requires manual clearing after manually cleared.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 180 and 181 share one row and one description in the manual."
  },
  {
   "code": "181",
   "codes": [
    "181",
    "VCmpTSnsr 2: Problem",
    "VCmpTSnsr 2"
   ],
   "kind": "Problem",
   "name": "VCmpTSnsr 2: Problem",
   "meaning": "The VCmpTSnsr Problem alarm indicates a condition where the compressor temp sensor is present and shorted. The alarm requires manual clearing after manually cleared.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 180 and 181 share one row and one description in the manual."
  },
  {
   "code": "185",
   "codes": [
    "185",
    "VCmp1HiDSH: Problem",
    "VCmp1HiDSH"
   ],
   "kind": "Problem",
   "name": "VCmp1HiDSH: Problem",
   "meaning": "The VCmp1HiDSH Problem alarm indicates a condition where the discharge super heat is detected and the compressor is forced to standby to prevent the variable speed compressor from operating under high motor, discharge port or oil temperature conditions. The alarm requires manual clearing.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 185 and 186 share one row and one description in the manual."
  },
  {
   "code": "186",
   "codes": [
    "186",
    "VCmp2HiDSH: Problem",
    "VCmp2HiDSH"
   ],
   "kind": "Problem",
   "name": "VCmp2HiDSH: Problem",
   "meaning": "The VCmp1HiDSH Problem alarm indicates a condition where the discharge super heat is detected and the compressor is forced to standby to prevent the variable speed compressor from operating under high motor, discharge port or oil temperature conditions. The alarm requires manual clearing.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Alarms 185 and 186 share one row and one description in the manual."
  },
  {
   "code": "192",
   "codes": [
    "192",
    "EFT/LCT Snsr: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "EFT/LCT Snsr: Problem",
    "EFT/LCT Snsr"
   ],
   "kind": "Problem",
   "name": "EFT/LCT Snsr: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "This alarm occurs when the Entering Fan Temperature/Leaving Coil Temperature sensor is present and either shorted or open circuited for longer than the Sensor Alarm Delay (Default = 30 seconds). When this alarm occurs the unit continues to operate however dehumidification operation is disabled until the sensor becomes reliable. The maximum DAT limit function associated with gas or electric heat is also disabled until the sensor becomes reliable.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "193",
   "codes": [
    "193",
    "RAT Sensor: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "RAT Sensor: Problem",
    "RAT Sensor"
   ],
   "kind": "Problem",
   "name": "RAT Sensor: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "If the return air temperature sensor (RAT) is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the Return Air Sensor problem occurs. When the RAT Sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to Return and Control temperature Source reverts from return to space temperature if a space temperature is present and reliable. When the alarm condition is no longer present, the RAT sensor problem automatically clears.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "194",
   "codes": [
    "194",
    "Space Sensor 1: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "Space Sensor 1: Problem",
    "Space Sensor 1"
   ],
   "kind": "Problem",
   "name": "Space Sensor 1: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "If the space air temperature sensor (SAT) is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the Space Sensor problem occurs. When the SAT Sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to Space and Control temperature Source reverts from Space to return temperature if a return temperature is present and reliable. When the alarm condition is no longer present, the Space sensor problem automatically clears.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Space Sensor 1, 2 and 3 share one description cell in the manual."
  },
  {
   "code": "195",
   "codes": [
    "195",
    "Space Sensor 2: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "Space Sensor 2: Problem",
    "Space Sensor 2"
   ],
   "kind": "Problem",
   "name": "Space Sensor 2: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "If the space air temperature sensor (SAT) is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the Space Sensor problem occurs. When the SAT Sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to Space and Control temperature Source reverts from Space to return temperature if a return temperature is present and reliable. When the alarm condition is no longer present, the Space sensor problem automatically clears.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Space Sensor 1, 2 and 3 share one description cell in the manual."
  },
  {
   "code": "196",
   "codes": [
    "196",
    "Space Sensor 3: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "Space Sensor 3: Problem",
    "Space Sensor 3"
   ],
   "kind": "Problem",
   "name": "Space Sensor 3: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "If the space air temperature sensor (SAT) is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the Space Sensor problem occurs. When the SAT Sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to Space and Control temperature Source reverts from Space to return temperature if a return temperature is present and reliable. When the alarm condition is no longer present, the Space sensor problem automatically clears.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "Space Sensor 1, 2 and 3 share one description cell in the manual."
  },
  {
   "code": "197",
   "codes": [
    "197",
    "OAT Sensor: Problem",
    "OAT Sensor"
   ],
   "kind": "Problem",
   "name": "OAT Sensor: Problem",
   "meaning": "If the outside air temperature sensor (OAT) is present, a valid OAT value is not provided via the network and the local OAT sensor is either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the Outside Air Sensor problem occurs. When the OAT Sensor problem occurs, the unit continues to operate with the following modifications: Heating is not locked out due to high OAT, Cooling is not locked out due to low OAT, Cooling Reset and Heating Reset revert to none if they are set to OAT and Economizer is locked out due to high OAT. When the alarm condition is no longer present, the OAT Sensor problem automatically clears.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "198",
   "codes": [
    "198",
    "Freeze: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "Freeze: Problem",
    "Freeze"
   ],
   "kind": "Problem",
   "name": "Freeze: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "When a unit is equipped with chilled water, hot water, or steam coil, the Freeze problem occurs when the optional freezestat contacts open as a result of detecting an abnormally low water or steam coil temperature while the fans are off. When the Freeze problem occurs, the controller opens the chilled water and heating valves, and sets a 10-minute timer. When the 10-minute timer expires, the controller checks the freezestat input again. If the freezestat contacts are closed the valves close. If the freezestat contacts are still open, the valves remain open, and the 10-minute timer resets. This continues while the unit remains off. Whenever the freezestat closes the Freeze problem automatically clears. This feature protects the coil(s) and allows the system to start normally when an occupied command is received.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "199",
   "codes": [
    "199",
    "Heat Fail: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
    "Heat Fail: Problem",
    "Heat Fail"
   ],
   "kind": "Problem",
   "name": "Heat Fail: Problem (Control Type: ZTC, DTC or 1ZnVAV)",
   "meaning": "When a unit is equipped with a Natural Gas or Propane Burner and the modulating burner Modbus status is Fault for 20 seconds. This automatically clears once communications are reestablished.",
   "checks": [],
   "page": 130,
   "pageLabel": "130",
   "section": "Table 107, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "205",
   "codes": [
    "205",
    "HiDptClgDsbld: Fault",
    "HiDptClgDsbld"
   ],
   "kind": "Fault",
   "name": "HiDptClgDsbld: Fault",
   "meaning": "The HiDptClgDsbld occurs when Damper Type is 100OA, OA Dewpoint is greater than the HiOADwptValue setting, and Occ Status is not Unocc. As a result, UnitStatus is set to OffAlm. The fault will automatically clear when OA Dewpoint is less than the HiOADwptValue by more than the HiOADwptDiff, CoolingStatus is enabled, or OCC Status is Unocc.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "208",
   "codes": [
    "208",
    "Airflow: Fault",
    "Airflow"
   ],
   "kind": "Fault",
   "name": "Airflow: Fault",
   "meaning": "The Airflow Fault occurs when the fan does not provide flow feedback after 5 start tries. This requires a manual clear once corrective action has been taken.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "212",
   "codes": [
    "212",
    "Lo Disch Temp: Fault",
    "Lo Disch Temp"
   ],
   "kind": "Fault",
   "name": "Lo Disch Temp: Fault",
   "meaning": "The Lo Disch Occurs If the unit is not in the operating state and the discharge air temperature is less than the Low Discharge Temperature Limit (Default = 40°F) for longer than 35 seconds and the supply fan has been on for longer than the LowDAT temperature alarm delay (Default = 6 minutes), the Low Discharge Air Temperature fault occurs. When the Low Discharge Air Temperature fault occurs, the unit is shut down. It remains shut down until the Low Discharge Air Temperature fault is manually cleared through the unit keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "216",
   "codes": [
    "216",
    "Hi Disch Temp: Fault",
    "Hi Disch Temp"
   ],
   "kind": "Fault",
   "name": "Hi Disch Temp: Fault",
   "meaning": "If the discharge air temperature is greater than the High Discharge Temperature Limit (Default = 170°F) and the supply fan has been on for longer than the Temperature Alarm Delay (Default = 35 seconds), the High Discharge Air Temperature fault occurs. When the High Discharge Air Temperature fault occurs, the unit is shut down. It remains shut down until the High Discharge Air Temperature fault is manually cleared through the unit keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "220",
   "codes": [
    "220",
    "Hi Return Tmp: Fault",
    "Hi Return Tmp"
   ],
   "kind": "Fault",
   "name": "Hi Return Tmp: Fault",
   "meaning": "If the return air temperature is greater than the Return Air Temperature Limit (Default = 120°F) and the supply fan has been on for longer than the temperature alarm delay (Default= 35 seconds), the High Return Air Temperature fault occurs. When the High Return Air Temperature fault occurs, the unit is shut down. It remains shut down until the High Return Air Temperature fault is manually cleared through the unit keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "224",
   "codes": [
    "224",
    "Duct Hi Limit: Fault",
    "Duct Hi Limit"
   ],
   "kind": "Fault",
   "name": "Duct Hi Limit: Fault",
   "meaning": "If the unit is variable air volume, the contacts of the duct high pressure limit control (DHL) open, and the unit state is not Off or Startup, the Duct High Limit fault occurs. When the Duct High Limit fault occurs, the unit is shut down. The unit remains shut down until the Duct High Limit fault is manually cleared through the unit keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "228",
   "codes": [
    "228",
    "Disch Tmp: Fault",
    "Disch Tmp"
   ],
   "kind": "Fault",
   "name": "Disch Tmp: Fault",
   "meaning": "If the discharge air temperature sensor (DAT) is open or short circuited for longer than the Sensor Alarm Delay (Default= 30 seconds), the Discharge Air Sensor fault occurs. When the Discharge Air Sensor fault occurs, the unit is shut down. It remains shut down until the Discharge Air Sensor fault is manually cleared through the unit keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "244",
   "codes": [
    "244",
    "Control Temp: Fault",
    "Control Temp"
   ],
   "kind": "Fault",
   "name": "Control Temp: Fault",
   "meaning": "If the temperature sensor (ZNT1, RAT, OAT, MAT) selected as the control temperature source is not reliable for longer than the Sensor Alarm Delay (Default= 30 seconds), a Control Temperature Fault occurs. When the Control Temperature Fault occurs, the unit is shut down. It remains shut down until the Control Temperature Fault is manually cleared through the unit keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "250",
   "codes": [
    "250",
    "Emerg Stop: Fault",
    "Emerg Stop"
   ],
   "kind": "Fault",
   "name": "Emerg Stop: Fault",
   "meaning": "An Emergency Stop Fault will occur if either of the following conditions is true: Emergency Stop Input in the Alarm (Open) condition Or The Net Emrg Ovrd input is set to Off via a network signal or the keypad/display.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "252",
   "codes": [
    "252",
    "Freeze: Fault",
    "Freeze"
   ],
   "kind": "Fault",
   "name": "Freeze: Fault",
   "meaning": "When a unit is equipped with a waterside economizer, chilled water, hot water, or steam coil, the Freeze Fault occurs when the optional freezestat contacts open as a result of detecting an abnormally low water or steam coil temperature while the fans are running. When the Freeze fault occurs, the controller shuts down the fans, opens the chilled water, economizer, and heating valves and set a 10-minute timer. If the unit is equipped with a waterside economizer, the pump output is also turned on. When the 10-minute timer expires, the controller checks the freezestat input again. If the freezestat contacts are closed the pump output is de-energized and the valves close. If the freezestat contacts are still open the pump output remains energized, the valves remain open, and the 10-minute timer resets. This continues until the fault is manually cleared through the keypad or via a network signal.",
   "checks": [],
   "page": 131,
   "pageLabel": "131",
   "section": "Table 108, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "VB1285 888",
   "codes": [
    "VB1285 888",
    "888",
    "Diagnostic Code 1"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "888: Board Failure (Also during power up)",
   "meaning": "Display Information 888, Diagnostic Code 1, Type: Lockout. Description: Board Failure (Also during power up).",
   "checks": [
    "Check wiring, replace control"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 OFF",
   "codes": [
    "VB1285 OFF",
    "OFF",
    "Diagnostic Code 2"
   ],
   "kind": "VB 1285 furnace controller display (Status)",
   "name": "OFF: UP Mode: Burner state= Off",
   "meaning": "Display Information OFF, Diagnostic Code 2, Type: Status. Description: UP Mode: Burner state= Off.",
   "checks": [
    "Normal - no action required"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 PUR",
   "codes": [
    "VB1285 PUR",
    "PUR"
   ],
   "kind": "VB 1285 furnace controller display (Status)",
   "name": "PUR: UP Mode: Burner state = Purge",
   "meaning": "Display Information PUR, Type: Status. Description: UP Mode: Burner state = Purge.",
   "checks": [
    "Normal - no action required"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "The manual leaves the Diagnostic Code column blank for this row."
  },
  {
   "code": "VB1285 LEIM",
   "codes": [
    "VB1285 LEIM",
    "LEIM",
    "Diagnostic Code 3"
   ],
   "kind": "VB 1285 furnace controller display (Status)",
   "name": "LEIM: UP Mode: Burner state= Ignition",
   "meaning": "Display Information LEIM, Diagnostic Code 3, Type: Status. Description: UP Mode: Burner state= Ignition.",
   "checks": [
    "Normal - no action required"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1285 HEA",
   "codes": [
    "VB1285 HEA",
    "HEA"
   ],
   "kind": "VB 1285 furnace controller display (Status)",
   "name": "HEA: UP Mode: Burner state= Warm-up",
   "meaning": "Display Information HEA, Type: Status. Description: UP Mode: Burner state= Warm-up.",
   "checks": [
    "Normal - no action required"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "The manual leaves the Diagnostic Code column blank for this row."
  },
  {
   "code": "VB1285 RUN",
   "codes": [
    "VB1285 RUN",
    "RUN"
   ],
   "kind": "VB 1285 furnace controller display (Status)",
   "name": "RUN: UP Mode: Burner state= Run",
   "meaning": "Display Information RUN, Type: Status. Description: UP Mode: Burner state= Run.",
   "checks": [
    "Normal - no action required"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "The manual leaves the Diagnostic Code column blank for this row."
  },
  {
   "code": "VB1285 RET",
   "codes": [
    "VB1285 RET",
    "RET",
    "Diagnostic Code 4/5"
   ],
   "kind": "VB 1285 furnace controller display (Status)",
   "name": "RET: UP Mode: Burner state= Retry",
   "meaning": "Display Information RET, Diagnostic Code 4/5, Type: Status. Description: UP Mode: Burner state= Retry.",
   "checks": [
    "None - burner lost flame and is in retry"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A01",
   "codes": [
    "VB1285 A01",
    "A01",
    "Diagnostic Code 4"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A01: Failed Ignition attempt",
   "meaning": "Display Information A01, Diagnostic Code 4, Type: Alert. Description: Failed Ignition attempt.",
   "checks": [
    "Check for spark, gas valve is on, voltage at gas valve, make sure gas is on."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A02",
   "codes": [
    "VB1285 A02",
    "A02",
    "Diagnostic Code 5"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A02: Lost Flame",
   "meaning": "Display Information A02, Diagnostic Code 5, Type: Alert. Description: Lost Flame.",
   "checks": [
    "Check and clean flame sensor, check gas supply, valve is on, voltage to valve."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A03",
   "codes": [
    "VB1285 A03",
    "A03",
    "Diagnostic Code 6"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A03: Insufficient Combustion Air-auto-derating",
   "meaning": "Display Information A03, Diagnostic Code 6, Type: Alert. Description: Insufficient Combustion Air-auto-derating.",
   "checks": [
    "Check for flue blockage, hose blockage or leakage, proper inducer operation."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A04",
   "codes": [
    "VB1285 A04",
    "A04",
    "Diagnostic Code 7"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A04: Limited Low Fire (due to Lost Flame Auto Adaption)",
   "meaning": "Display Information A04, Diagnostic Code 7, Type: Alert. Description: Limited Low Fire (due to Lost Flame Auto Adaption).",
   "checks": [
    "Check and clean flame sensor or replace."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A05",
   "codes": [
    "VB1285 A05",
    "A05",
    "Diagnostic Code 8"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A05: Weak Flame Signal, Main burner",
   "meaning": "Display Information A05, Diagnostic Code 8, Type: Alert. Description: Weak Flame Signal, Main burner.",
   "checks": [
    "Check and clean flame sensor or replace."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1285 A07",
   "codes": [
    "VB1285 A07",
    "A07",
    "Diagnostic Code 33"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A07: Air Modulating Failure (Inducer isn't modulating down)",
   "meaning": "Display Information A07, Diagnostic Code 33, Type: Alert. Description: Air Modulating Failure (Inducer isn't modulating down).",
   "checks": [
    "Check for flue blockage, hose blockage or leakage, proper inducer operation."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A08",
   "codes": [
    "VB1285 A08",
    "A08",
    "Diagnostic Code 34"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A08: Air Sensor Null Pressure Check (out of tolerance)",
   "meaning": "Display Information A08, Diagnostic Code 34, Type: Alert. Description: Air Sensor Null Pressure Check (out of tolerance).",
   "checks": [
    "Check pressure switch is closed during normal operation, check hoses for leaks."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A11",
   "codes": [
    "VB1285 A11",
    "A11",
    "Diagnostic Code 24"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A11: Failed Ignition, Split manifold burner, retries exhausted",
   "meaning": "Display Information A11, Diagnostic Code 24, Type: Alert. Description: Failed Ignition, Split manifold burner, retries exhausted.",
   "checks": [
    "Check gas valve is on, voltage to valve."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 A15",
   "codes": [
    "VB1285 A15",
    "A15",
    "Diagnostic Code 10"
   ],
   "kind": "VB 1285 furnace controller display (Alert)",
   "name": "A15: Weak Flame Signal, one or more split-manifold staged burners",
   "meaning": "Display Information A15, Diagnostic Code 10, Type: Alert. Description: Weak Flame Signal, one or more split-manifold staged burners.",
   "checks": [
    "Check and clean flame sensor, make sure immersed in flame. Check manifold pressure."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 E01",
   "codes": [
    "VB1285 E01",
    "E01",
    "Diagnostic Code 11"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E01: Failed Ignition, retries have been exhausted",
   "meaning": "Display Information E01, Diagnostic Code 11, Type: Lockout. Description: Failed Ignition, retries have been exhausted.",
   "checks": [
    "Check for spark, gas valve is on, voltage at gas valve, make sure gas is on."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1285 E02",
   "codes": [
    "VB1285 E02",
    "E02",
    "Diagnostic Code 12"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E02: Primary Limit Failure (or open fuse)",
   "meaning": "Display Information E02, Diagnostic Code 12, Type: Lockout. Description: Primary Limit Failure (or open fuse).",
   "checks": [
    "Check unit airflow, filters and blower motor operation, reset power to control."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 E03",
   "codes": [
    "VB1285 E03",
    "E03",
    "Diagnostic Code 13"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E03: Modulating Valve Failure",
   "meaning": "Display Information E03, Diagnostic Code 13, Type: Lockout. Description: Modulating Valve Failure.",
   "checks": [
    "Check AC and DC voltage to valve"
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 E04",
   "codes": [
    "VB1285 E04",
    "E04",
    "Diagnostic Code 14"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E04: Air Pressure Sensor Reading Low (Pressure switch failed to open or insufficient air/blocked vent)",
   "meaning": "Display Information E04, Diagnostic Code 14, Type: Lockout. Description: Air Pressure Sensor Reading Low (Pressure switch failed to open or insufficient air/blocked vent).",
   "checks": [
    "Check for flue blockage, hose blockage or leakage, proper inducer operation."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 E05",
   "codes": [
    "VB1285 E05",
    "E05",
    "Diagnostic Code 15"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E05: Air Pressure Sensor Reading High (Pressure switch failed to close)",
   "meaning": "Display Information E05, Diagnostic Code 15, Type: Lockout. Description: Air Pressure Sensor Reading High (Pressure switch failed to close).",
   "checks": [
    "Check for flue blockage, hose blockage or leakage, proper inducer operation."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1285 E08",
   "codes": [
    "VB1285 E08",
    "E08",
    "Diagnostic Code 18"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E08: Unexpected flame, Main burner",
   "meaning": "Display Information E08, Diagnostic Code 18, Type: Lockout. Description: Unexpected flame, Main burner.",
   "checks": [
    "Check for short to ground on flame sensor, check wiring."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1285 E09",
   "codes": [
    "VB1285 E09",
    "E09",
    "Diagnostic Code 19"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E09: No R-W enable signal during CFH",
   "meaning": "Display Information E09, Diagnostic Code 19, Type: Lockout. Description: No R-W enable signal during CFH.",
   "checks": [
    "Check wiring and component in circuit for proper operation."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 E13",
   "codes": [
    "VB1285 E13",
    "E13",
    "Diagnostic Code 23"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E13: Open fuse",
   "meaning": "Display Information E13, Diagnostic Code 23, Type: Lockout. Description: Open fuse.",
   "checks": [
    "Check for shorts in 24V circuit."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting"
  },
  {
   "code": "VB1285 E18",
   "codes": [
    "VB1285 E18",
    "E18",
    "Diagnostic Code 22"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "E18: Unexpected flame, Split manifold burner",
   "meaning": "Display Information E18, Diagnostic Code 22, Type: Lockout. Description: Unexpected flame, Split manifold burner.",
   "checks": [
    "Check for short to ground on flame sensor, check wiring."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1285 ED",
   "codes": [
    "VB1285 ED",
    "ED",
    "Diagnostic Code 20"
   ],
   "kind": "VB 1285 furnace controller display (Lockout)",
   "name": "ED: Invalid I.D. Plug Installed",
   "meaning": "Display Information ED, Diagnostic Code 20, Type: Lockout. Description: Invalid I.D. Plug Installed.",
   "checks": [
    "Remove and check ID plug connections, reset power if problem persists replace ID plug."
   ],
   "page": 188,
   "pageLabel": "188",
   "section": "Table 65: VB 1285 Troubleshooting",
   "note": "Read from the 7-segment style display text in the manual."
  },
  {
   "code": "VB1287 Green 11",
   "codes": [
    "VB1287 Green 11",
    "VB1287 11"
   ],
   "kind": "VB 1287 furnace controller LED code (Green, Status)",
   "name": "11 Green: Control is idle. Control is in the OFF state.",
   "meaning": "Display Code 11, LED Display Color Green, Type: Status. Description: Control is idle. Control is in the OFF state..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 66: VB 1287 Normal Furnace Operation",
   "note": "Normal furnace operation status, not a fault."
  },
  {
   "code": "VB1287 Green 12",
   "codes": [
    "VB1287 Green 12",
    "VB1287 12"
   ],
   "kind": "VB 1287 furnace controller LED code (Green, Status)",
   "name": "12 Green: Call for heat. Control is in the PURGE state.",
   "meaning": "Display Code 12, LED Display Color Green, Type: Status. Description: Call for heat. Control is in the PURGE state..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 66: VB 1287 Normal Furnace Operation",
   "note": "Normal furnace operation status, not a fault."
  },
  {
   "code": "VB1287 Green 13",
   "codes": [
    "VB1287 Green 13",
    "VB1287 13"
   ],
   "kind": "VB 1287 furnace controller LED code (Green, Status)",
   "name": "13 Green: Call for heat. Prime burner is in the RUN state.",
   "meaning": "Display Code 13, LED Display Color Green, Type: Status. Description: Call for heat. Prime burner is in the RUN state..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 66: VB 1287 Normal Furnace Operation",
   "note": "Normal furnace operation status, not a fault."
  },
  {
   "code": "VB1287 Green 33",
   "codes": [
    "VB1287 Green 33",
    "VB1287 33"
   ],
   "kind": "VB 1287 furnace controller LED code (Green, Status)",
   "name": "33 Green: Call for heat. Prime and split burners are in the RUN state.",
   "meaning": "Display Code 33, LED Display Color Green, Type: Status. Description: Call for heat. Prime and split burners are in the RUN state..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 66: VB 1287 Normal Furnace Operation",
   "note": "Normal furnace operation status, not a fault."
  },
  {
   "code": "VB1287 Yellow 11, 21, 31",
   "codes": [
    "VB1287 Yellow 11",
    "VB1287 Yellow 21",
    "VB1287 Yellow 31",
    "VB1287 11",
    "VB1287 21",
    "VB1287 31"
   ],
   "kind": "VB 1287 furnace controller LED code (Yellow, Alert)",
   "name": "11, 21, 31 Yellow: Indicates that flame rod has low current.",
   "meaning": "Display Code 11, 21, 31, LED Display Color Yellow, Type: Alert. Description: Indicates that flame rod has low current..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts",
   "note": "Potential Action(s) in the manual: N/A."
  },
  {
   "code": "VB1287 Yellow 13, 23",
   "codes": [
    "VB1287 Yellow 13",
    "VB1287 Yellow 23",
    "VB1287 13",
    "VB1287 23"
   ],
   "kind": "VB 1287 furnace controller LED code (Yellow, Alert)",
   "name": "13, 23 Yellow: Call for heat prime burner is in RETRY.",
   "meaning": "Display Code 13, 23, LED Display Color Yellow, Type: Alert. Description: Call for heat prime burner is in RETRY..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts",
   "note": "Potential Action(s) in the manual: N/A."
  },
  {
   "code": "VB1287 Yellow 52",
   "codes": [
    "VB1287 Yellow 52",
    "VB1287 52"
   ],
   "kind": "VB 1287 furnace controller LED code (Yellow, Alert)",
   "name": "52 Yellow: Control is in idle mode. Keep alive timeout is expired.",
   "meaning": "Display Code 52, LED Display Color Yellow, Type: Alert. Description: Control is in idle mode. Keep alive timeout is expired..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts",
   "note": "Potential Action(s) in the manual: N/A."
  },
  {
   "code": "VB1287 Yellow 53",
   "codes": [
    "VB1287 Yellow 53",
    "VB1287 53"
   ],
   "kind": "VB 1287 furnace controller LED code (Yellow, Alert)",
   "name": "53 Yellow: Control is in idle mode. Manual override is in OFF position.",
   "meaning": "Display Code 53, LED Display Color Yellow, Type: Alert. Description: Control is in idle mode. Manual override is in OFF position..",
   "checks": [],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts",
   "note": "Potential Action(s) in the manual: N/A."
  },
  {
   "code": "VB1287 Red 54",
   "codes": [
    "VB1287 Red 54",
    "VB1287 54"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "54 Red: ID plug failure.",
   "meaning": "Display Code 54, LED Display Color Red, Type: Lockout. Description: ID plug failure..",
   "checks": [
    "Replace the ID chip."
   ],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts"
  },
  {
   "code": "VB1287 Red 55",
   "codes": [
    "VB1287 Red 55",
    "VB1287 55"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "55 Red: Control board failure.",
   "meaning": "Display Code 55, LED Display Color Red, Type: Lockout. Description: Control board failure..",
   "checks": [
    "Replace the controller."
   ],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts"
  },
  {
   "code": "VB1287 Red 21, 31",
   "codes": [
    "VB1287 Red 21",
    "VB1287 Red 31",
    "VB1287 21",
    "VB1287 31"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "21, 31 Red: Flame detected without call for heat.",
   "meaning": "Display Code 21, 31, LED Display Color Red, Type: Lockout. Description: Flame detected without call for heat..",
   "checks": [
    "Check for voltage to the gas valve. Repair or replace the wiring if voltage is present. If voltage is not present, check for gas flow. If gas is flowing, verify supply and manifold pressures before replacing the valve."
   ],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts"
  },
  {
   "code": "VB1287 Red 43",
   "codes": [
    "VB1287 Red 43",
    "VB1287 43"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "43 Red: Low pressure switch is open.",
   "meaning": "Display Code 43, LED Display Color Red, Type: Lockout. Description: Low pressure switch is open..",
   "checks": [
    "Potential failed draft inducer fan.",
    "Check pressure switch hose for leaks or blockage.",
    "Check for blockage in the inducer barb fitting.",
    "Check for condensate accumulation in the pressure switch and hose.",
    "Check the pressure switch wiring.",
    "Replace the pressure switch."
   ],
   "page": 189,
   "pageLabel": "189",
   "section": "Table 67: VB 1287 Alerts and Lockouts"
  },
  {
   "code": "VB1287 Red 44",
   "codes": [
    "VB1287 Red 44",
    "VB1287 44"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "44 Red: High pressure switch is open.",
   "meaning": "Display Code 44, LED Display Color Red, Type: Lockout. Description: High pressure switch is open..",
   "checks": [
    "Potential failed draft inducer fan.",
    "Check pressure switch hose for leaks or blockage.",
    "Check for blockage in the inducer barb fitting.",
    "Check for condensate accumulation in the pressure switch and hose.",
    "Check the pressure switch wiring.",
    "Replace the pressure switch."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 41, 42",
   "codes": [
    "VB1287 Red 41",
    "VB1287 Red 42",
    "VB1287 41",
    "VB1287 42"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "41, 42 Red: Pressure switch closed while inducer is off.",
   "meaning": "Display Code 41, 42, LED Display Color Red, Type: Lockout. Description: Pressure switch closed while inducer is off..",
   "checks": [
    "Check pressure switch wiring.",
    "Check draft inducer wiring.",
    "Check pressure switch for closed contact using Ohmmeter.",
    "Replace the pressure switch."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 12, 22",
   "codes": [
    "VB1287 Red 12",
    "VB1287 Red 22",
    "VB1287 12",
    "VB1287 22"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "12, 22 Red: Exceeded number of ignition trials.",
   "meaning": "Display Code 12, 22, LED Display Color Red, Type: Lockout. Description: Exceeded number of ignition trials..",
   "checks": [
    "Check gas supply pressure to the unit.",
    "Check manifold pressure.",
    "Check the gas valve is switch is in the on position.",
    "Check to make sure spark is present if igniter is damaged replace it.",
    "Check flame sensor for damage or corrosion. If damaged, replace it.",
    "Check flame sensor wiring.",
    "Check for air leaks.",
    "Check for re-circulation of flue products."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 13, 23, 33",
   "codes": [
    "VB1287 Red 13",
    "VB1287 Red 23",
    "VB1287 Red 33",
    "VB1287 13",
    "VB1287 23",
    "VB1287 33"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "13, 23, 33 Red: Too many flame losses.",
   "meaning": "Display Code 13, 23, 33, LED Display Color Red, Type: Lockout. Description: Too many flame losses..",
   "checks": [
    "Check the flame sensor for damage or corrosion. If damaged, replace it.",
    "Check the flame sensor wire is connected correctly.",
    "Check for flue product recirculation.",
    "Check flame stability."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 51",
   "codes": [
    "VB1287 Red 51",
    "VB1287 51"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "51 Red: High limit or rollout switch open.",
   "meaning": "Display Code 51, LED Display Color Red, Type: Lockout. Description: High limit or rollout switch open..",
   "checks": [
    "Check for open switches with Ohmmeter.",
    "If limit switch is open, check unit temp rise and airflow.",
    "If rollout is open, check for flue vent blockage or air leaks in the cabinet.",
    "Reset the rollout switch and observe the flame for signs of rollout."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 52",
   "codes": [
    "VB1287 Red 52",
    "VB1287 52"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "52 Red: Safety checks at start-up failed.",
   "meaning": "Display Code 52, LED Display Color Red, Type: Lockout. Description: Safety checks at start-up failed..",
   "checks": [
    "Check rollout.",
    "Check limit.",
    "Check APS."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 15, 25, 35",
   "codes": [
    "VB1287 Red 15",
    "VB1287 Red 25",
    "VB1287 Red 35",
    "VB1287 15",
    "VB1287 25",
    "VB1287 35"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "15, 25, 35 Red: Gas valve is in the incorrect state.",
   "meaning": "Display Code 15, 25, 35, LED Display Color Red, Type: Lockout. Description: Gas valve is in the incorrect state..",
   "checks": [
    "Check gas valve wiring.",
    "Check for shorts in 24V circuits.",
    "Replace controller."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red 14, 24, 34",
   "codes": [
    "VB1287 Red 14",
    "VB1287 Red 24",
    "VB1287 Red 34",
    "VB1287 14",
    "VB1287 24",
    "VB1287 34"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "14, 24, 34 Red: Gas valve is shorted to 24V.",
   "meaning": "Display Code 14, 24, 34, LED Display Color Red, Type: Lockout. Description: Gas valve is shorted to 24V..",
   "checks": [
    "Check wiring.",
    "Change gas valve."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red Steady On",
   "codes": [
    "VB1287 Red Steady On",
    "VB1287 Steady On"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "Steady On Red: Controller failure.",
   "meaning": "Display Code Steady On, LED Display Color Red, Type: Lockout. Description: Controller failure..",
   "checks": [
    "Replace control board."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  },
  {
   "code": "VB1287 Red Rapid Blinking",
   "codes": [
    "VB1287 Red Rapid Blinking",
    "VB1287 Rapid Blinking"
   ],
   "kind": "VB 1287 furnace controller LED code (Red, Lockout)",
   "name": "Rapid Blinking Red: ID chip failure.",
   "meaning": "Display Code Rapid Blinking, LED Display Color Red, Type: Lockout. Description: ID chip failure..",
   "checks": [
    "Remove power from the board and replace ID chip."
   ],
   "page": 190,
   "pageLabel": "190",
   "section": "Table 67: VB 1287 Alerts and Lockouts (continued)"
  }
 ]
};
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push(fam);
  if (typeof module !== "undefined" && module.exports) module.exports = fam;
})(typeof window !== "undefined" ? window : globalThis);
