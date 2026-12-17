/* Daikin Rebel DPS MicroTech alarms and inverter fault codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "daikin-rebel-microtech",
 "startupList": "daikin-rebel-dps",
 "brand": "Daikin",
 "family": "Rebel DPS commercial packaged rooftop, MicroTech unit controller",
 "label": "Daikin Rebel DPS (MicroTech)",
 "modelPrefixes": [
  "DPS"
 ],
 "modelNote": "Daikin Rebel commercial packaged rooftop, model DPS, with the MicroTech unit controller (R-32). Alarm numbers and display names come from the alarm tables. Inverter board codes are read at Main menu, Alarm lists, Active alarms, Alarm details, INV/OF Flt Code Details. Rebel Applied (DPSA) uses a different manual and is not covered here.",
 "source": {
  "name": "Daikin Applied MicroTech Unit Controller for Rebel Commercial Packaged Rooftop Systems, Operation Manual OM 1382-2, December 2025",
  "url": "https://tahoeweb.daikinapplied.com/api/general/DownloadDocumentByName/media/OM%201382-2_pub%2012%2030%202025.pdf/",
  "note": "Official Daikin Applied IOM manuals page PDF (listed as Rebel DPS MicroTech Controls (R32) - OM 1382). Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "codeNote": "Alarms are Warnings (notifications only), Problems (unit operation altered) or Faults (unit shuts down completely). Type the alarm number, like 208, or the display name, like Airflow: Fault. Inverter codes like L1 can show more than one code text.",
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
   "meaning": "A warning alarm indicating the unit Main filter bank is dirty. The filter is considered dirty when the FilterSw1 (PSMF) across the Main filter bank is in alarm continuously for 60 seconds or Filter press 1 or 2 analog inputs is above the HiFltPress1Spt continuously for 60 seconds. This alarm requires a manual clear.",
   "checks": [],
   "page": 120,
   "pageLabel": "120",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "34",
   "codes": [
    "34",
    "Exh Fan: Warning",
    "Exh Fan"
   ],
   "kind": "Warning",
   "name": "Exh Fan: Warning",
   "meaning": "A warning alarm indicating the unit Exh Fan status is not as expected. This warning occurs only on units equipped with exhaust fans when the EF Status is expected to be true and it is false for at least 30 seconds. This alarm will automatically clear if status changes to the expected vale.",
   "checks": [],
   "page": 120,
   "pageLabel": "120",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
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
   "meaning": "A warning alarm indicating the unit is economizing when it should not be will be generated whenever the outdoor air dampers are stuck open while operating in the Econo or Cooling operating state. The dampers are considered stuck open when either of the following abnormal situations occurs: The damper command value is less than the calibrated damper end switch closed value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value dropping (and remaining) below the calibrated damper end switch open value (less the calibrated maximum switch differential). The over economizing warning will also be generated if the Econo Status is Enabled when the OAT is greater than the Max OAT Limit setting (default 75F). Exception: This case is ignored when the economizer enable decision is being controlled by a network input or when the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/ RAT). The alarm will automatically clear when the conditions causing the alarm are no longer present. NOTE: The damper end switch open (PosSwOpen%), Minimum switch differential (MinSwDiff), damper end switch closed (PosSwClose%) and maximum switch differential (MaxSwDiff) values are determined during the OAD damper end switch calibration process.",
   "checks": [],
   "page": 120,
   "pageLabel": "120",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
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
   "meaning": "A warning alarm indicating the unit is not economizing when it should be will be generated whenever the outdoor air dampers are stuck closed while operating in the Econo or Cooling state. The dampers are considered stuck closed when either of the following abnormal situations occurs: The damper command value is greater than the calibrated damper end switch open value continuously for 180 seconds yet the outside air damper end switch input remains open. The damper end switch input does not change from closed to open with 30 seconds of the damper command value rising above the calibrated damper end switch closed value (plus the calibrated minimum switch differential). The under economizing alarm will also be generated if the Econo Status is not Enabled when the OAT is less than the Min OAT Limit setting (default 70F). Exception: This case is ignored when the economizer enable decision is being controlled by a network input or when the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/ RAT). The under economizing alarm will also be generated when the OAT sensor is unreliable or the RAT sensor is unreliable while the OAT is below the Min OAT Limit setting (default 70F) and the economizer changeover method (EconChgovr) is set for OAT/RAT dry bulb comparison (OAT/ RAT). The alarm will automatically clear when the conditions causing the alarm are no longer present. NOTE: The damper end switch open (PosSwOpen%), Minimum switch differential (MinSwDiff), damper end switch closed (PosSwClose%) and maximum switch differential (MaxSwDiff) values are determined during the OAD damper end switch calibration process.",
   "checks": [],
   "page": 120,
   "pageLabel": "120",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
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
   "page": 121,
   "pageLabel": "121",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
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
   "page": 121,
   "pageLabel": "121",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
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
   "page": 121,
   "pageLabel": "121",
   "section": "Table 101, Main Menu \\ Service Menus \\ Active Alarms, Warnings"
  },
  {
   "code": "62",
   "codes": [
    "62",
    "Condensate Overflow Problem"
   ],
   "kind": "Problem",
   "name": "Condensate Overflow Problem",
   "meaning": "The condensate overflow problem occurs when the condensate overflow sensor digital input has been open for 10 seconds or more. As a result, the cooling system will be disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "The MHGRhtVlv1 Problem occurs when MHGRht valve synchronization sequence has started and is not completed successfully. As a result, the Dehumidification operation will be disabled unless primary heat back up reheat is available. This problem requires a Manual clear of the alarm.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "This alarm occurs when the DRT1 (Discharge Refrigerant Temperature) sensor input is shorted or open circuited for the Sensor Alarm Delay (default 30 seconds). It can also occur when the variable speed compressor is off and the input is above 329°F or the compressor has been off for 20 minutes and the input is below -4°F. When this alarm is active compressor cooling operation is disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "107",
   "codes": [
    "107",
    "4WV1 Problem"
   ],
   "kind": "Problem",
   "name": "4WV1 Problem",
   "meaning": "The 4WV problem alarm is triggered during compressorized heating or cooling when the differential between the PTD (Discharge Pressure Transducer) and PTS (Suction Pressure Transducer) drops below 57 psi for more than 15 minutes. The PTD and PTS differential is ignored during defrost state when the compressor enters initialization state.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "If the Variable Speed Compressor on Circuit 1 is enabled and commanded to run for 30 seconds but the controller fails to receive the variable speed run verification input the variable speed compressor is cycled OFF (a variable speed Compressor Emergency Stop Control Event is logged) for 5 secondes and then back on. The variable speed compressor is then ramped to 45%. If this occurs 5 times in a 100 min period the variable speed compressor is shut off and the VCmp1 Problem alarm is generated. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "Normal compressor control is limited when a high discharge line temperature conditions occur. If the variable speed compressor is operating and the discharge line temperature is greater than 250F for 15 seconds a High Discharge Line Temperature Event is generated and the variable speed compressor capacity is reduced every 15 seconds until the discharge line temperature falls below 220F. If the discharge line temperature is above 250F continuously for 3 minutes the variable speed compressor is stopped and a High Discharge Line Temperature problem alarm is generated. The alarm must be manually cleared.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "Exp Valve 1 Problem indicates the EVI valve resync Counter is greater than or equal to 4 or that EVI synchronization sequence is not completed within 60 seconds. This alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "Outdoor Fan 1 Problem indicates",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms",
   "note": "The manual prints only \"Outdoor Fan 1 Problem indicates\" for this row. No further description is given."
  },
  {
   "code": "133",
   "codes": [
    "133",
    "Refrigerant Leak Problem"
   ],
   "kind": "Problem",
   "name": "Refrigerant Leak Problem",
   "meaning": "The refrigerant leak problem occurs when a refrigerant leak sensor detects a refrigerant concentration above 15% of the refrigerant lower flammability level. As a result, compressors will be locked out and the supply fan speed may be overridden. See “A2L Detection and Mitigation” on page 175 for details. The alarm must be cleared manually once corrective action is taken.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "134",
   "codes": [
    "134",
    "Refrigerant Sensor Problem"
   ],
   "kind": "Problem",
   "name": "Refrigerant Sensor Problem",
   "meaning": "The refrigerant sensor problem occurs when a refrigerant leak sensor is determined to be faulty by the leak detection control board. As a result, compressors will be locked out and the supply fan speed may be overridden. See “A2L Detection and Mitigation” on page 175 for details. The alarm must be cleared manually once corrective action is taken.",
   "checks": [],
   "page": 122,
   "pageLabel": "122",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "PTS1 or 2 Sensor Problem indicates the a sensor malfunction. This alarm is present when the following is true for 30 seconds where PTS<96kPa and the CircState is not in pumpdown or where the following is true for 30 minutes; the SSH1-SSHSpt >20.0F, DSH1<5.0F, and EVI Pos >95%. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "This alarm occurs when either the circuit 1 discharge line pressure inputs (PTD1) remains above 705 psi for 10 seconds. When this alarm is active compressor cooling operation is disabled. The alarm must be manually cleared once corrective action is taken.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "The Lo Charge 1 Problem alarm indicates a condition that is consistent with a low refrigerant charge on circuit 1. This alarm occurs when the suction super heat is more than 20F greater than the setpoint, the expansion valve is >95% open for more than 30 min. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "The ChargeLoss 1 or 2 Problem alarm indicates a condition where the charge is not present. This alarm occurs when the suction superheat is more than 20F greater than the setpoint, the expansion valve is >95% open and the HDRT is > 150.0F for 30 minutes. This alarm must be manually cleared once corrective action has been taken.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
  },
  {
   "code": "190",
   "codes": [
    "190",
    "IFB1 Comm: Problem (VCmp1)",
    "IFB1 Comm: Problem",
    "IFB1 Comm"
   ],
   "kind": "Problem",
   "name": "IFB1 Comm: Problem (VCmp1)",
   "meaning": "The IFB1 Comm Problem alarm indicates a condition where the HP switches are normal and the IFB comm module has a loss of communication. This alarm automatically clears when comms are re-established unless there are 5 occurrences in a 100 minute period.",
   "checks": [],
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 123,
   "pageLabel": "123",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "meaning": "If the space air temperature sensor is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the space sensor problem occurs. When the space air temperature sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to space and control temperature source reverts from space to return temperature if a return temperature is present and reliable. When the alarm condition is no longer present, the space sensor problem automatically clears.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms",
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
   "meaning": "If the space air temperature sensor is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the space sensor problem occurs. When the space air temperature sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to space and control temperature source reverts from space to return temperature if a return temperature is present and reliable. When the alarm condition is no longer present, the space sensor problem automatically clears.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms",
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
   "meaning": "If the space air temperature sensor is present and either shorted or open circuited for longer than the Sensor Alarm Delay (default is 30 seconds), the space sensor problem occurs. When the space air temperature sensor problem occurs, the unit continues to operate with the following modifications: Cooling Reset and Heating Resets revert to None if they are set to space and control temperature source reverts from space to return temperature if a return temperature is present and reliable. When the alarm condition is no longer present, the space sensor problem automatically clears.",
   "checks": [],
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms",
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
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 124,
   "pageLabel": "124",
   "section": "Table 102, Main Menu \\ Service Menus \\ Problem Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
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
   "meaning": "When a unit is equipped with chilled water, hot water, or steam coil, the Freeze Fault occurs when the optional freezestat contacts open as a result of detecting an abnormally low water or steam coil temperature while the fans are running. When the Freeze fault occurs, the controller shuts down the fans, opens the chilled water, economizer, and heating valves and set a 10-minute timer. When the 10-minute timer expires, the controller checks the freezestat input again. If the freezestat contacts are closed the pump output is de-energized and the valves close. If the freezestat contacts are still open the pump output remains energized, the valves remain open, and the 10-minute timer resets. This continues until the fault is manually cleared through the keypad or via a network signal.",
   "checks": [],
   "page": 125,
   "pageLabel": "125",
   "section": "Table 103, Main Menu \\ Service Menus \\ Fault Alarms"
  },
  {
   "code": "E5",
   "codes": [
    "E5",
    "Compressor Lock"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Compressor Lock",
   "meaning": "HMI code text: Compressor Lock (Compressor Locked).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "L1",
   "codes": [
    "L1",
    "Current Sensor Alm",
    "DC Cur Sensor Alm",
    "EEPROM Setup Problem",
    "IGBT Problem",
    "JP Setup Problem",
    "Momntry Ovrcurrent"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Current Sensor Alm; DC Cur Sensor Alm; EEPROM Setup Problem; IGBT Problem; JP Setup Problem; Momntry Ovrcurrent",
   "meaning": "HMI code text: Current Sensor Alm (Current Sensor Alarm); DC Cur Sensor Alm (DC Current Sensor Alarm); EEPROM Setup Problem; IGBT Problem (Insulated Gate Bipolar Transistor Problem); JP Setup Problem (LP Setup Problem); Momntry Ovrcurrent (Momentary Over Current).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes",
   "note": "The manual lists 6 different code texts for L1. Read the code text on the INV/OF Flt Code Details screen to tell which one it is. The manual prints the extended text for JP Setup Problem as \"LP Setup Problem\"."
  },
  {
   "code": "L4",
   "codes": [
    "L4",
    "Fin Temp Rise"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Fin Temp Rise",
   "meaning": "HMI code text: Fin Temp Rise (Fin Temperature Rise).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "L5",
   "codes": [
    "L5",
    "Momntry Ovrcur (DC)"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Momntry Ovrcur (DC)",
   "meaning": "HMI code text: Momntry Ovrcur (DC) (Momentary DC Over Current).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "L8",
   "codes": [
    "L8",
    "Elec Therm (Cur1)",
    "Elec Therm (Cur2)",
    "Elec Therm (Step)",
    "Elec Therm (Surge)",
    "Time Lag Ovr Current"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Elec Therm (Cur1); Elec Therm (Cur2); Elec Therm (Step); Elec Therm (Surge); Time Lag Ovr Current",
   "meaning": "HMI code text: Elec Therm (Cur1) (Electrical Thermal (Current 1)); Elec Therm (Cur2) (Electrical Thermal (Current 2)); Elec Therm (Step) (Electrical Thermal (Out of Step)); Elec Therm (Surge) (Electrical Thermal (Surge)); Time Lag Ovr Current (Time Lag Over Current).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes",
   "note": "The manual lists 5 different code texts for L8. Read the code text on the INV/OF Flt Code Details screen to tell which one it is."
  },
  {
   "code": "L9",
   "codes": [
    "L9",
    "Stall Prevent (Strt)"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Stall Prevent (Strt)",
   "meaning": "HMI code text: Stall Prevent (Strt) (Startup Prevention (Startup)).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "P1",
   "codes": [
    "P1",
    "Pwr Sup Imbalance"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Pwr Sup Imbalance",
   "meaning": "HMI code text: Pwr Sup Imbalance (Power Supply Imbalance).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "P4",
   "codes": [
    "P4",
    "Fin Temp Sensor Alm"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Fin Temp Sensor Alm",
   "meaning": "HMI code text: Fin Temp Sensor Alm (Fin Temperature Sensor Alarm).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "PJ",
   "codes": [
    "PJ",
    "Model Setup Problem"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Model Setup Problem",
   "meaning": "HMI code text: Model Setup Problem.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes"
  },
  {
   "code": "U2",
   "codes": [
    "U2",
    "Phase Pwr Loss",
    "PN Short Circuit Alm",
    "Pwr Sup Insufficient"
   ],
   "kind": "Inverter compressor fault code",
   "name": "Phase Pwr Loss; PN Short Circuit Alm; Pwr Sup Insufficient",
   "meaning": "HMI code text: Phase Pwr Loss (Phase Power Loss); PN Short Circuit Alm (PN Electrical Short Circuit Alarm); Pwr Sup Insufficient (Power Supply Insufficient).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 104, Inverter Compressor Fault Codes",
   "note": "The manual lists 3 different code texts for U2. Read the code text on the INV/OF Flt Code Details screen to tell which one it is."
  },
  {
   "code": "E7",
   "codes": [
    "E7",
    "IPM Prot Active",
    "Momntry Ovrcurrent",
    "Motor Lock"
   ],
   "kind": "Outdoor fan fault code",
   "name": "IPM Prot Active; Momntry Ovrcurrent; Motor Lock",
   "meaning": "HMI code text: IPM Prot Active (IPM Protection Active); Momntry Ovrcurrent (Momentary Over Current); Motor Lock (Motor Locked).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes",
   "note": "The manual lists 3 different code texts for E7. Read the code text on the INV/OF Flt Code Details screen to tell which one it is."
  },
  {
   "code": "H7",
   "codes": [
    "H7",
    "Motor Alarm"
   ],
   "kind": "Outdoor fan fault code",
   "name": "Motor Alarm",
   "meaning": "HMI code text: Motor Alarm.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes"
  },
  {
   "code": "L1",
   "codes": [
    "L1",
    "EEPROM Problem",
    "EEPROM Setup Problem",
    "JP Setup Problem"
   ],
   "kind": "Outdoor fan fault code",
   "name": "EEPROM Problem; EEPROM Setup Problem; JP Setup Problem",
   "meaning": "HMI code text: EEPROM Problem; EEPROM Setup Problem; JP Setup Problem.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes",
   "note": "The manual lists 3 different code texts for L1. Read the code text on the INV/OF Flt Code Details screen to tell which one it is."
  },
  {
   "code": "L4",
   "codes": [
    "L4",
    "Fin Temp Rise"
   ],
   "kind": "Outdoor fan fault code",
   "name": "Fin Temp Rise",
   "meaning": "HMI code text: Fin Temp Rise (Fin Temperature Rise).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes"
  },
  {
   "code": "P4",
   "codes": [
    "P4",
    "Fin Temp Sensor Alm"
   ],
   "kind": "Outdoor fan fault code",
   "name": "Fin Temp Sensor Alm",
   "meaning": "HMI code text: Fin Temp Sensor Alm (Fin Temperature Sensor Alarm).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes"
  },
  {
   "code": "PJ",
   "codes": [
    "PJ",
    "Model Setup Problem"
   ],
   "kind": "Outdoor fan fault code",
   "name": "Model Setup Problem",
   "meaning": "HMI code text: Model Setup Problem.",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes"
  },
  {
   "code": "U2",
   "codes": [
    "U2",
    "Pwr Sup Voltage Alm"
   ],
   "kind": "Outdoor fan fault code",
   "name": "Pwr Sup Voltage Alm",
   "meaning": "HMI code text: Pwr Sup Voltage Alm (Power Supply Voltage Alarm).",
   "checks": [],
   "page": 126,
   "pageLabel": "126",
   "section": "Table 105, Outdoor Fan Fault Codes"
  }
 ]
};
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push(fam);
  if (typeof module !== "undefined" && module.exports) module.exports = fam;
})(typeof window !== "undefined" ? window : globalThis);
