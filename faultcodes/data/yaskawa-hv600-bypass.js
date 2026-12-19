/* Yaskawa HV600 Narrow Bypass and Enclosed Bypass fault, minor fault, alarm and error codes. Transcribed from the manuals named in source. */
(function (root) {
  var fam = {
   "id": "yaskawa-hv600-bypass",
   "brand": "Yaskawa",
   "family": "HV600 bypass package (Narrow Bypass H6BP, Enclosed Bypass H6B1)",
   "label": "Yaskawa HV600 Narrow / Enclosed Bypass",
   "modelPrefixes": [
    "HV600",
    "H6BP",
    "H6B1"
   ],
   "modelNote": "Bypass catalog codes start with H6BP (Narrow Bypass) or H6B1 (Enclosed Bypass). The HV600 drive inside has a catalog code starting with HV60U. This list is the bypass keypad code list, which includes AL02 Interlock Open. Page numbers are the printed pages of the Narrow Bypass manual; the same entry is 8 pages later in the Enclosed Bypass manual.",
   "source": {
    "name": "Yaskawa HV600 Narrow Bypass Installation & Startup, TOEPYAIH6B01, Rev. F",
    "url": "https://www.yaskawa.com/delegate/getAttachment?documentId=TOEPYAIH6B01&cmd=documents&documentName=TOEPYAIH6B01.pdf",
    "note": "Page numbers are the printed manual pages."
   },
   "sources": [
    {
     "name": "Yaskawa HV600 Enclosed Bypass Installation & Startup, TOEPYAIH6B03, Rev. F",
     "url": "https://www.yaskawa.com/delegate/getAttachment?documentId=TOEPYAIH6B03&cmd=documents&documentName=TOEPYAIH6B03.pdf",
     "note": "Same code tables and troubleshooting text as the Narrow Bypass manual. Each entry is 8 pages later."
    }
   ],
   "codeNote": "Covers Yaskawa HV600 Narrow Bypass and HV600 Enclosed Bypass. The code tables and troubleshooting text are the same in both manuals. Drive Faults thrown by the HV600 drive stop the bypass from running the drive but do not stop it from running in Bypass Mode. System Faults stop the drive and also keep it from running in Bypass Mode. Faults light the ALM LED steady. Minor faults and alarms make the ALM LED flash. Some codes, like bUS, show as both a fault and an alarm, so check the kind.",
   "entries": [
    {
     "code": "AUXFB",
     "codes": [
      "AUXFB"
     ],
     "kind": "Drive Fault",
     "name": "PI Aux Feedback Level Loss",
     "meaning": "",
     "causes": [
      "The analog input from the terminal set for PI Auxiliary Control Feedback Level [H3-xx = 27] is more than 21 mA or less than 3 mA for longer than 1 s."
     ],
     "checks": [
      "Repair transducer or wiring."
     ],
     "page": 79,
     "section": "Faults",
     "note": "Table 5.2: AUXFB (0420), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 87."
    },
    {
     "code": "bAT",
     "codes": [
      "bAT"
     ],
     "kind": "Drive Fault",
     "name": "Keypad Battery Low Voltage",
     "meaning": "",
     "causes": [
      "The keypad battery voltage is low."
     ],
     "checks": [
      "Replace the keypad battery."
     ],
     "page": 79,
     "section": "Faults",
     "note": "Table 5.2: bAT (0402), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 87."
    },
    {
     "code": "bCE",
     "codes": [
      "bCE"
     ],
     "kind": "Drive Fault",
     "name": "Bluetooth Communication Fault",
     "meaning": "",
     "causes": [
      "The smartphone or tablet with DriveWizard Mobile installed is too far from the keypad.",
      "Radio waves from a different device are causing interference with communications between the smartphone or tablet and keypad."
     ],
     "checks": [
      "Use the smartphone or tablet 10 m (32.8 ft) or nearer to the keypad.",
      "Note: bCE can occur when the smartphone or tablet is 10 m (32.8 ft) or nearer to the keypad depending on the specifications of the smartphone or tablet.",
      "Make sure that no device around the keypad uses the same radio bandwidth (2400 MHz to 2480 MHz), and prevent radio interference."
     ],
     "page": 79,
     "section": "Faults",
     "note": "Table 5.2: bCE (0416), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 87."
    },
    {
     "code": "bUS",
     "codes": [
      "bUS"
     ],
     "kind": "Drive Fault",
     "name": "Option Communication Error",
     "meaning": "",
     "causes": [
      "The drive did not receive a signal from the controller.",
      "The communications cable wiring is incorrect.",
      "There is a short-circuit in the communications cable or the communications cable is not connected.",
      "Electrical interference caused a communication data error.",
      "The option is incorrectly installed to the bypass control board A2.",
      "The option is damaged."
     ],
     "checks": [
      "Correct wiring errors.",
      "Repair short circuits and connect cables.",
      "Replace the defective communications cable.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Make sure that a magnetic contactor is not the source of the electrical interference, then use a Surge Protective Device if necessary.",
      "Use only the recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Separate the communication wiring from drive power lines, and install a noise filter to the input side of the power supply for communication.",
      "Decrease the effects of electrical interference from the controller.",
      "Correctly install the option to the bypass control board A2.",
      "If the fault continues and the wiring is correct, replace the option."
     ],
     "page": 79,
     "section": "Faults",
     "note": "Table 5.2: bUS (0022), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 87."
    },
    {
     "code": "CE",
     "codes": [
      "CE"
     ],
     "kind": "Drive Fault",
     "name": "Serial Communication Error",
     "meaning": "",
     "causes": [
      "The communications cable wiring is incorrect.",
      "There is a short circuit in the communications cable or the communications cable is not connected.",
      "Electrical interference caused a communication data error."
     ],
     "checks": [
      "Correct wiring errors.",
      "Repair short circuits and connect cables.",
      "Replace the defective communications cable.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Make sure that a magnetic contactor is not the source of the electrical interference, then use a Surge Protective Device if necessary.",
      "Use only the recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Separate the communication wiring from drive power lines, and install a noise filter to the input side of the power supply for communication.",
      "Decrease the effects of electrical interference from the controller."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CE (0021), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CoF",
     "codes": [
      "CoF"
     ],
     "kind": "Drive Fault",
     "name": "Current Offset Fault",
     "meaning": "",
     "causes": [
      "The drive starts operation while the induced voltage stays in the motor (during coasting to a stop or after fast deceleration).",
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Make a sequence that does not restart operation when induced voltage stays in the motor.",
      "Set b3-01 = 1 [Speed Search at Start Selection = Enabled].",
      "Use Speed Search from Fmax or Fref [H1-xx = 61, 62] to do a speed search through one of the external terminals.",
      "Replace the drive."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CoF (0046), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF00",
     "codes": [
      "CPF00"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF00 (0081), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF01",
     "codes": [
      "CPF01"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF01 (0082), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF02",
     "codes": [
      "CPF02"
     ],
     "kind": "Drive Fault",
     "name": "A/D Conversion Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF02 (0083), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF03",
     "codes": [
      "CPF03"
     ],
     "kind": "Drive Fault",
     "name": "Control Board Connection Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF03 (0084), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF06",
     "codes": [
      "CPF06"
     ],
     "kind": "Drive Fault",
     "name": "EEPROM Memory Data Error",
     "meaning": "",
     "causes": [
      "The drive power supply was de-energized while a communication option card entered a parameter Write command.",
      "An EEPROM peripheral circuit error occurred."
     ],
     "checks": [
      "Set A1-03 = 2220 [Initialize Parameters = 2-Wire Initialization] and initialize the drive.",
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF06 (0087), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF07",
     "codes": [
      "CPF07"
     ],
     "kind": "Drive Fault",
     "name": "Terminal Board Connection Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF07 (0088), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF08",
     "codes": [
      "CPF08"
     ],
     "kind": "Drive Fault",
     "name": "Terminal Board Connection Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF08 (0089), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF11",
     "codes": [
      "CPF11"
     ],
     "kind": "Drive Fault",
     "name": "RAM Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 80,
     "section": "Faults",
     "note": "Table 5.2: CPF11 (008C), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 88."
    },
    {
     "code": "CPF12",
     "codes": [
      "CPF12"
     ],
     "kind": "Drive Fault",
     "name": "FLASH Memory Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF12 (008D), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF13",
     "codes": [
      "CPF13"
     ],
     "kind": "Drive Fault",
     "name": "Watchdog Circuit Exception",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF13 (008E), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF14",
     "codes": [
      "CPF14"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF14 (008F), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF16",
     "codes": [
      "CPF16"
     ],
     "kind": "Drive Fault",
     "name": "Clock Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF16 (0091), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF17",
     "codes": [
      "CPF17"
     ],
     "kind": "Drive Fault",
     "name": "Timing Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF17 (0092), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF18",
     "codes": [
      "CPF18"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF18 (0093), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF19",
     "codes": [
      "CPF19"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive and check if the fault still remains.",
      "Replace the control board or the entire drive if the fault continues. Contact Yaskawa or your nearest sales representative for instructions on replacing the control board."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF19 (0094), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF20",
     "codes": [
      "CPF20"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF20 (0095), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF21",
     "codes": [
      "CPF21"
     ],
     "kind": "Drive Fault",
     "name": "Control Circuit Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF21 (0096), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF22",
     "codes": [
      "CPF22"
     ],
     "kind": "Drive Fault",
     "name": "Hybrid IC Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF22 (0097), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF23",
     "codes": [
      "CPF23"
     ],
     "kind": "Drive Fault",
     "name": "Control Board Connection Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF23 (0098), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF24",
     "codes": [
      "CPF24"
     ],
     "kind": "Drive Fault",
     "name": "Drive Unit Signal Fault",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF24 (0099), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF26",
     "codes": [
      "CPF26"
     ],
     "kind": "Drive Fault",
     "name": "BB Circuit Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF26 (009B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF27",
     "codes": [
      "CPF27"
     ],
     "kind": "Drive Fault",
     "name": "PWM Set Reg Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF27 (009C), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF28",
     "codes": [
      "CPF28"
     ],
     "kind": "Drive Fault",
     "name": "PWM Pattern Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF28 (009D), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF29",
     "codes": [
      "CPF29"
     ],
     "kind": "Drive Fault",
     "name": "On-Delay Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF29 (009E), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF30",
     "codes": [
      "CPF30"
     ],
     "kind": "Drive Fault",
     "name": "BB On Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 81,
     "section": "Faults",
     "note": "Table 5.2: CPF30 (009F), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 89."
    },
    {
     "code": "CPF31",
     "codes": [
      "CPF31"
     ],
     "kind": "Drive Fault",
     "name": "ASIC Code Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF31 (00A0), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF32",
     "codes": [
      "CPF32"
     ],
     "kind": "Drive Fault",
     "name": "ASIC Startup Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF32 (00A1), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF33",
     "codes": [
      "CPF33"
     ],
     "kind": "Drive Fault",
     "name": "Watch-dog Eror",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF33 (00A2), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF34",
     "codes": [
      "CPF34"
     ],
     "kind": "Drive Fault",
     "name": "Power/Clock Eror",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF34 (00A3), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF35",
     "codes": [
      "CPF35"
     ],
     "kind": "Drive Fault",
     "name": "Ext A/D Conv Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF35 (00A4), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF36",
     "codes": [
      "CPF36"
     ],
     "kind": "Drive Fault",
     "name": "ASIC COM Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF36 (00A5), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF37",
     "codes": [
      "CPF37"
     ],
     "kind": "Drive Fault",
     "name": "ASIC COM Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF37 (00A6), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF38",
     "codes": [
      "CPF38"
     ],
     "kind": "Drive Fault",
     "name": "EEPROM Memory Data Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF38 (00A7), ALM LED: Illuminated, Type: Drive Fault. Table 5.2 names it \"EEPROM Data Error\". Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "CPF39",
     "codes": [
      "CPF39"
     ],
     "kind": "Drive Fault",
     "name": "CPU-ASIC Communication Error",
     "meaning": "",
     "causes": [
      "A drive hardware problem occurred."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: CPF39 (00A8), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "dEv",
     "codes": [
      "dEv"
     ],
     "kind": "Drive Fault",
     "name": "Speed Deviation",
     "meaning": "",
     "causes": [
      "The load is too heavy.",
      "Acceleration and deceleration times are set too short.",
      "The dEv detection level settings are incorrect.",
      "The load is locked up.",
      "The holding brake is stopping the motor."
     ],
     "checks": [
      "Decrease the load.",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Time].",
      "Adjust F1-10 [Speed Deviation Detection Level] and F1-11 [Speed Deviation Detect DelayTime].",
      "Examine the machine.",
      "Release the holding brake."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.3 (faults by decimal): decimal 25, dEv (0019), ALM LED: Illuminated, Type: Drive Fault. Not listed in Table 5.2. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "DIFF",
     "codes": [
      "DIFF"
     ],
     "kind": "Drive Fault",
     "name": "Differential Feedback Exceeded",
     "meaning": "",
     "causes": [
      "The difference between the PID Feedback and Differential Level Source [H3-xx = 2D] is more than the level set in Y4-18 [Differential Level] for the time set in Y4-19 [Differential Lvl Detection Time]."
     ],
     "checks": [
      "Replace the feedback transducer or transducers.",
      "Make sure that the settings of Y4-18 [Differential Level] to Y4-20 [Differential Level Detection Sel] are correct."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: DIFF (0421), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "dv7",
     "codes": [
      "dv7"
     ],
     "kind": "Drive Fault",
     "name": "Polarity Judge Timeout",
     "meaning": "",
     "causes": [
      "There is a disconnection in the motor coil winding.",
      "The screws on the drive output terminals are loose."
     ],
     "checks": [
      "Measure the motor line-to-line resistance and replace the motor if a coil is disconnected.",
      "Tighten the terminal screws to the correct tightening torque."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: dv7 (005B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "EF0",
     "codes": [
      "EF0"
     ],
     "kind": "Drive Fault",
     "name": "Option Card External Fault",
     "meaning": "",
     "causes": [
      "The communication option received an external fault from the controller.",
      "A programming error occurred on the controller side."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input from the controller.",
      "Examine the operation of the controller program."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: EF0 (0027), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "EF1",
     "codes": [
      "EF1"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S1)",
     "meaning": "",
     "causes": [
      "MFDI terminal S1 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-01 = 20 to 2B] is set to MFDI terminal S1, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S1.",
      "Correctly set the MFDI."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: EF1 (0042), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "EF2",
     "codes": [
      "EF2"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S2)",
     "meaning": "",
     "causes": [
      "MFDI terminal S2 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-02 = 20 to 2B] is set to MFDI terminal S2, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S2.",
      "Correctly set the MFDI."
     ],
     "page": 82,
     "section": "Faults",
     "note": "Table 5.2: EF2 (0043), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 90."
    },
    {
     "code": "EF3",
     "codes": [
      "EF3"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S3)",
     "meaning": "",
     "causes": [
      "MFDI terminal S3 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-03 = 20 to 2B] is set to MFDI terminal S3, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S3.",
      "Correctly set the MFDI."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: EF3 (0011), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "EF4",
     "codes": [
      "EF4"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S4)",
     "meaning": "",
     "causes": [
      "MFDI terminal S4 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-04 = 20 to 2B] is set to MFDI terminal S4, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S4.",
      "Correctly set the MFDI."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: EF4 (0012), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "EF5",
     "codes": [
      "EF5"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S5)",
     "meaning": "",
     "causes": [
      "MFDI terminal S5 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-05 = 20 to 2B] is set to MFDI terminal S5, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S5.",
      "Correctly set the MFDI."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: EF5 (0013), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "EF6",
     "codes": [
      "EF6"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S6)",
     "meaning": "",
     "causes": [
      "MFDI terminal S6 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-06 = 20 to 2B] is set to MFDI terminal S6, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S6.",
      "Correctly set the MFDI."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: EF6 (0014), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "EF7",
     "codes": [
      "EF7"
     ],
     "kind": "Drive Fault",
     "name": "External Fault (Terminal S7)",
     "meaning": "",
     "causes": [
      "MFDI terminal S7 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-07 = 20 to 2B] is set to MFDI terminal S7, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S7.",
      "Correctly set the MFDI."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: EF7 (0015), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "Err",
     "codes": [
      "Err"
     ],
     "kind": "Drive Fault",
     "name": "EEPROM Write Error",
     "meaning": "",
     "causes": [
      "There was a problem with the EEPROM hardware.",
      "Electrical interference corrupted the data while it was writing to the EEPROM of the drive."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. Contact Yaskawa or your nearest sales representative to replace the board.",
      "Push ENTER Key.",
      "Set the parameters again."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: Err (001F), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "FAn1",
     "codes": [
      "FAn1"
     ],
     "kind": "Drive Fault",
     "name": "Drive Cooling Fan Fault",
     "meaning": "",
     "causes": [
      "The cooling fan stopped operating correctly.",
      "The circulation fan is damaged."
     ],
     "checks": [
      "Examine cooling fan operation.",
      "Re-energize the drive.",
      "Examine U4-03 [Cooling Fan Ope Time] and U4-04 [Cool Fan Maintenance]. If the performance life of the cooling fan is expired or if there is damage to the fan, replace the fan.",
      "Examine circulation fan operation.",
      "Re-energize the drive.",
      "Examine U4-03 [Cooling Fan Ope Time] and U4-04 [Cool Fan Maintenance]. If there is damage to the circulation fan or if the performance life of the fan is expired, replace the fan."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: FAn1 (0413), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "FB02",
     "codes": [
      "FB02"
     ],
     "kind": "System Fault",
     "name": "Wait For Interlock Timeout",
     "meaning": "",
     "causes": [
      "The digital input set to Run Interlock is open. This will usually be Terminal TB2-3 on bypass control PCB A2."
     ],
     "checks": [
      "Install a NC BAS Interlock Circuit/Damper Interlock between TB2-3 and TB2-9 on the bypass control board A2.",
      "Install a jumper between TB2-3 and TB2-9 on the bypass control board A2.. Use this method when you will add a BAS (Building Automation System) Interlock circuit in the future or if you will not use a Building Automation System interlock circuit.",
      "Make sure that the input assigned for the Interlock is active in the timeout period set in Z1-15."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: FB02 (043A), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "FB03",
     "codes": [
      "FB03"
     ],
     "kind": "System Fault",
     "name": "External Fault Bypass (EFB)",
     "meaning": "",
     "causes": [
      "An digital input set for external fault (EFB) was activated.",
      "An external fault (EFB) was received from the serial communications network."
     ],
     "checks": [
      "Remove the cause of the external fault.",
      "Remove the cause of the external fault.",
      "Remove the external fault input from the controller.",
      "Make sure that the controller program is correct."
     ],
     "page": 83,
     "section": "Faults",
     "note": "Table 5.2: FB03 (043B), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 91."
    },
    {
     "code": "FB05",
     "codes": [
      "FB05"
     ],
     "kind": "System Fault",
     "name": "Motor Overload",
     "meaning": "",
     "causes": [
      "The load is too heavy.",
      "The acceleration/deceleration times or cycle times are too short.",
      "Overload occurred while running at low speed.",
      "Starting the motor too often in Bypass Mode.",
      "The V/f pattern does not fit the motor qualities.",
      "E1-06 [Base Frequency] is set incorrectly.",
      "One drive is operating more than one motor.",
      "The electronic thermal protector is operating at an incorrect level.",
      "There is increased motor loss from overexcitation operation.",
      "The speed search-related parameters are set incorrectly.",
      "Phase loss in the input power supply is causing the output current to change.",
      "Overload occurred during overexcitation deceleration."
     ],
     "checks": [
      "Decrease the load.",
      "Note: You can only reset FB05 when U4-16 [Motor oL1 Level] < 100.",
      "Examine the acceleration/deceleration times and the motor start/stop frequencies (cycle times).",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Times].",
      "Decrease the load when running at low speed.",
      "Increase the motor speed.",
      "If the motor is run frequently at low speeds, replace the motor with a larger motor or use a drive-dedicated motor.",
      "Note: For general-purpose motors, overload can occur while running at low speed when operating at below the rated current.",
      "Decrease the number of times the motor is started in Bypass Mode.",
      "Examine the ratios between the V/f pattern frequency and voltage. Decrease the voltage if it is too high compared to the frequency.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters]. Decrease the values set in E1-08 [Mid Point A Voltage] and E1-10 [Minimum Output Voltage].",
      "Note: If the values set in E1-08 and E1-10 are too low, the overload tolerance will decrease at low speeds.",
      "Set E1-06 to the rated frequency shown on the motor nameplate.",
      "Set L1-01 = 0 [Motor Overload (oL1) Protection = Disabled], connect thermal overload relay to each motor to prevent damage to the motors.",
      "Set E2-01 [Motor Rated Current (FLA)] correctly to the value specified by the motor nameplate.",
      "Check that L1-08 = 0.0 A [oL1 Current Level = 0.0] or the correct value specified by the motor nameplate.",
      "Lower the value set in n3-13 [OverexcitationBraking (OEB) Gain].",
      "Set L3-04 ≠ 4 [Stall Prevention during Decel ≠ Overexcitation/High Flux].",
      "Set n3-23 = 0 [Overexcitation Braking Operation = Disabled].",
      "Examine the settings for all speed search related parameters.",
      "Adjust b3-03 [Speed Search Deceleration Time].",
      "Set b3-24 = 1 [Speed Search Method Selection = Speed Estimation] after Auto-Tuning.",
      "Make sure that there is no phase loss, and repair problems.",
      "Decrease the value set in n3-13 [OverexcitationBraking (OEB) Gain].",
      "Decrease the value set in n3-21 [HSB Current Suppression Level]."
     ],
     "page": 84,
     "section": "Faults",
     "note": "Table 5.2: FB05 (043D), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 92."
    },
    {
     "code": "FB06",
     "codes": [
      "FB06"
     ],
     "kind": "System Fault",
     "name": "External Overload 1",
     "meaning": "",
     "causes": [
      "The load is too heavy.",
      "The cycle times for acceleration and deceleration are too short.",
      "The external motor overload is set incorrectly.",
      "External motor overload wiring error."
     ],
     "checks": [
      "Decrease the load.",
      "Increase the acceleration and deceleration times in C1-01 and C1-02.",
      "Adjust the dial on the external motor overload to align with the motor nameplate rating.",
      "Make sure that the wiring is correct between the normally-closed control contacts on the external motor overload and the digital input [Z2-0x] programmed to 29 [External Overload Motor 1 (NC)]."
     ],
     "page": 84,
     "section": "Faults",
     "note": "Table 5.2: FB06 (043E), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 92."
    },
    {
     "code": "FB07",
     "codes": [
      "FB07"
     ],
     "kind": "System Fault",
     "name": "External Overload 2",
     "meaning": "",
     "causes": [
      "The load is too heavy.",
      "The cycle times for acceleration and deceleration are too short.",
      "The external motor overload is set incorrectly.",
      "External motor overload wiring error."
     ],
     "checks": [
      "Decrease the load.",
      "Increase the acceleration and deceleration times in C1-01 and C1-02.",
      "Adjust the dial on the external motor overload to align with the motor nameplate rating.",
      "Make sure that the wiring is correct between the normally-closed control contacts on the external motor overload and the digital input [Z2-0x] programmed to 30 [External Overload Motor 2 (NC)]."
     ],
     "page": 84,
     "section": "Faults",
     "note": "Table 5.2: FB07 (043F), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 92."
    },
    {
     "code": "FB08",
     "codes": [
      "FB08"
     ],
     "kind": "System Fault",
     "name": "Brownout Detected",
     "meaning": "",
     "causes": [
      "Input power is too low.",
      "The brownout settings are incorrect."
     ],
     "checks": [
      "Make sure that the input power is sufficient to power the bypass.",
      "Make sure that Z1-27 [Brownout Voltage Level] and Z1-28 [Brownout Time] are correct."
     ],
     "page": 84,
     "section": "Faults",
     "note": "Table 5.2: FB08 (0440), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 92."
    },
    {
     "code": "FB09",
     "codes": [
      "FB09"
     ],
     "kind": "System Fault",
     "name": "Blackout Detected",
     "meaning": "",
     "causes": [
      "Input power is too low.",
      "The blackout settings are incorrect."
     ],
     "checks": [
      "Make sure that the input power is sufficient to power the bypass.",
      "Make sure that Z1-29 [Blackout Voltage Level] is correct.",
      "Set Z1-60 ≠0 [Blackout Operation Select ≠Fault]."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB09 (0441), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB10",
     "codes": [
      "FB10"
     ],
     "kind": "Drive Fault",
     "name": "Loss of Drive Communications",
     "meaning": "",
     "causes": [
      "The cable between the bypass controller and the drive is disconnected or damaged.",
      "The drive does not have power (look at the CHARGE LED to verify).",
      "The bypass controller circuit is defective.",
      "The drive circuitry is defective."
     ],
     "checks": [
      "Make sure that the cable between the bypass controller board (A2) connector CN6 to drive terminal CN6 is connected at both ends and is not damaged.",
      "If equipped, check the drive input disconnect switch, the drive input fuses, and/or correct operation of the K1 input contactor.",
      "Switch the system into Bypass Mode.",
      "Replace the bypass control board.",
      "Replace the drive."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB10 (0442), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB13",
     "codes": [
      "FB13"
     ],
     "kind": "System Fault",
     "name": "Loss of Load",
     "meaning": "",
     "causes": [
      "The motor is disconnected from the drive",
      "The load is disconnected from the motor.",
      "The Loss of Load settings are incorrect."
     ],
     "checks": [
      "Check the continuity between the drive/bypass and the motor.",
      "Check the belt/coupling between the motor and the load.",
      "Make sure that the settings in Z1-31 to Z1-36 are correct."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB13 (0445), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB15",
     "codes": [
      "FB15"
     ],
     "kind": "System Fault",
     "name": "Input Phase Loss",
     "meaning": "",
     "causes": [
      "Bypass Mode current unbalance condition is more than the unbalance level limit in Z1-50 for the length of time in Z1-51."
     ],
     "checks": [
      "Make sure that the input wiring including fuses, breakers, and connections upstream from the bypass is correct.",
      "Make sure that the motor wiring and connections are correct.",
      "To disable this fault, set Z1-51 [Bypass Input Phase Loss Delay] to 0.0 sec."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB15 (0447), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB16",
     "codes": [
      "FB16"
     ],
     "kind": "System Fault",
     "name": "Input Phase Rotation",
     "meaning": "",
     "causes": [
      "Incorrect phase rotation while Z1-52 = 2 in Bypass Mode."
     ],
     "checks": [
      "Make sure that the sequence (phase rotation) of the input wiring to the bypass package is correct.",
      "To disable this fault, set Z1-52 [Input Phase Rotation Detection] to 0 or 1"
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB16 (0448), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB17",
     "codes": [
      "FB17"
     ],
     "kind": "System Fault",
     "name": "Load Verify Fault",
     "meaning": "",
     "causes": [
      "The drive or bypass output current is less than 5% of E2-01, Motor Rated Current for longer than 10 seconds."
     ],
     "checks": [
      "Close all external output disconnects.",
      "Make sure that the frequency reference or PID output > 0.",
      "Check motor wiring.",
      "Set d2-02 > 0.0%",
      "To disable this fault, set Z1-53 = 0 [Load Verify Detection = Disabled]."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB17 (0449), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB18",
     "codes": [
      "FB18"
     ],
     "kind": "System Fault",
     "name": "Welded Bypass Contactor Detected",
     "meaning": "",
     "causes": [
      "The bypass detected a welded contactor condition."
     ],
     "checks": [
      "Inspect the K3 bypass contactor."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB18 (044A), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB26",
     "codes": [
      "FB26"
     ],
     "kind": "Drive Fault",
     "name": "Option on Drive Detected",
     "meaning": "",
     "causes": [
      "There is a communications option PCB connected to the CN5 port on the drive."
     ],
     "checks": [
      "Remove the option PCB from the drive and install it in the CN5 port of the bypass controller."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB26 (0452), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB27",
     "codes": [
      "FB27"
     ],
     "kind": "Drive Fault",
     "name": "Drive Hardware Fault (CPFx oFx)",
     "meaning": "",
     "causes": [
      "There is a CPFxx or oFA fault on the drive."
     ],
     "checks": [
      "Remove the cause of the fault on the drive."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB27 (0453), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB28",
     "codes": [
      "FB28"
     ],
     "kind": "System Fault",
     "name": "Drive Faulted",
     "meaning": "",
     "causes": [
      "Generic fault code to identify a drive fault that was duplicated or not detected by the bypass."
     ],
     "checks": [
      "Investigate and remove the cause of the drive fault."
     ],
     "page": 85,
     "section": "Faults",
     "note": "Table 5.2: FB28 (0454), ALM LED: Illuminated, Type: System Fault. Enclosed Bypass manual TOEPYAIH6B03: page 93."
    },
    {
     "code": "FB30",
     "codes": [
      "FB30"
     ],
     "kind": "Drive Fault",
     "name": "Conflicting SW Check UB-99",
     "meaning": "",
     "causes": [
      "The bypass controller software version does not align with the drive software version.",
      "The bypass controller firmware is for a different drive series than HV600. You can see the drive series on the keypad during a power-up sequence (splash screen)."
     ],
     "checks": [
      "Do ONE of these solutions:",
      "1. Update the firmware in the HV600 drive to align with what is displayed in bypass monitor Ub-99 (set A1-01 = 3 to be able to view this monitor).",
      "2. Update the firmware in the bypass controller to one that aligns with the firmware in the HV600 drive as listed in the table below:",
      "Table: HV600 Drive Software (Read from U1-25) / Update Bypass Controller Firmware Version to: 01011 / 00442; 01012 / 00442; 01013 / 00444; 01014 / 00444; 01015 / 00445; 01016 / 00446; 01017 / 00447 or 00448 *1; 01018 / 00449 *1; 01019 / 00450 *1; 01020 / 00451 *1.",
      "If your bypass controller has firmware version 00451 or later, do not downgrade to an older version of firmware.",
      "3. Disable firmware version checking. Set Z1-98 or Z1-99 so that Z1-98 ≤ U1-25 ≤ Z1-99. (set A1-01 = 3 to be able to change these parameters). Refer to the Z1-99 [Maximum Drive SW Ver] Parameter Details description in the Technical Reference for more information."
     ],
     "page": 86,
     "section": "Faults",
     "note": "Table 5.2: FB30 (0456), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 94."
    },
    {
     "code": "FDBKL",
     "codes": [
      "FDBKL"
     ],
     "kind": "Drive Fault",
     "name": "WIRE Break",
     "meaning": "",
     "causes": [
      "The analog input from the terminal set for PID Feedback [H3-xx = B] is more than 21mA or less than 3mA for longer than 1 s in these conditions:",
      "b5-82 = 2 [Feedback Loss 4～20mA Detect Sel = Fault]",
      "b5-01 ≠ 0 [PID Mode Setting ≠ Disabled]",
      "H3-01 or H3-09 = 2 [Terminal A1/A2 Signal Level Selection = 4 to 20 mA]"
     ],
     "checks": [
      "Make sure that you install the PID feedback source and it operates correctly."
     ],
     "page": 86,
     "section": "Faults",
     "note": "Table 5.2: FDBKL (0422), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 94."
    },
    {
     "code": "GF",
     "codes": [
      "GF"
     ],
     "kind": "Drive Fault",
     "name": "Ground Fault",
     "meaning": "",
     "causes": [
      "Overheating caused damage to the motor or the motor insulation is not satisfactory.",
      "The motor main circuit cable is contacting ground to make a short circuit.",
      "An increase in the stray capacitance of the cable and the ground terminal caused an increase in the leakage current.",
      "There was a problem with the drive hardware."
     ],
     "checks": [
      "Measure the motor insulation resistance, and replace the motor if there is electrical conduction or unserviceable insulation.",
      "Examine the motor main circuit cable for damage, and repair short circuits.",
      "Measure the resistance between the motor main circuit cable and the ground terminal. If there is electrical conduction, replace the cable.",
      "If the wiring length of the cable is more than 100 m, decrease the carrier frequency.",
      "Decrease the stray capacitance.",
      "Replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 86,
     "section": "Faults",
     "note": "Table 5.2: GF (0006), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 94."
    },
    {
     "code": "HFB",
     "codes": [
      "HFB"
     ],
     "kind": "Drive Fault",
     "name": "High Feedback Sensed",
     "meaning": "",
     "causes": [
      "The feedback level is more than the level set in Y1-11 [High Feedback Level] for the time set in Y1-12 [High Feedback Lvl Fault Dly Time]."
     ],
     "checks": [
      "Decrease the feedback level less than Y1-11.",
      "Set Y1-11 and Y1-12 correctly."
     ],
     "page": 86,
     "section": "Faults",
     "note": "Table 5.2: HFB (0423), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 94."
    },
    {
     "code": "HIAUX",
     "codes": [
      "HIAUX"
     ],
     "kind": "Drive Fault",
     "name": "High PI Aux Feedback Level",
     "meaning": "",
     "causes": [
      "PI Auxiliary Feedback is more than the level set in YF-12 [PI Aux Control High Level Detect] for the time set in YF-13 [PI Aux High Level Detection Time] in these conditions:",
      "The drive operates in AUTO Mode.",
      "The output frequency > 0."
     ],
     "checks": [
      "Decrease the PI Auxiliary Feedback level less than YF-12.",
      "Set YF-12 and YF-13 correctly."
     ],
     "page": 86,
     "section": "Faults",
     "note": "Table 5.2: HIAUX (0424), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 94."
    },
    {
     "code": "LF",
     "codes": [
      "LF"
     ],
     "kind": "Drive Fault",
     "name": "Output Phase Loss",
     "meaning": "",
     "causes": [
      "The motor main circuit cable is disconnected.",
      "There is a disconnection in the motor coil winding.",
      "The screws on the drive output terminals are loose.",
      "The rated current of the motor is less than 5% of the drive rated output current.",
      "You are trying to use a single-phase motor.",
      "The output transistor in the drive is damaged.",
      "One of the output contactors K2 (K4 or K5 if equipped) is defective."
     ],
     "checks": [
      "Connect motor main circuit cable wiring. Correct wiring errors in the main circuit drive input power.",
      "If a coil is disconnected, measure the motor Line-to-Line Resistance and replace the motor.",
      "Tighten the terminal screws to the correct tightening torque.",
      "Examine the drive capacity or the motor output to be applied.",
      "The drive cannot operate a single-phase motor.",
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative.",
      "Contact Yaskawa or your nearest sales representative."
     ],
     "page": 86,
     "section": "Faults",
     "note": "Table 5.2: LF (001C), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 94."
    },
    {
     "code": "LF2",
     "codes": [
      "LF2"
     ],
     "kind": "Drive Fault",
     "name": "Output Current Imbalance",
     "meaning": "",
     "causes": [
      "Phase loss occurred in the wiring on the output side of the drive.",
      "The output terminal screws of the drive are loose.",
      "The drive output circuit is broken."
     ],
     "checks": [
      "Examine for wiring errors or disconnected wires on the output side of the drive, and repair problems.",
      "Tighten the terminal screws to the correct tightening torque.",
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 87,
     "section": "Faults",
     "note": "Table 5.2: LF2 (0036), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 95."
    },
    {
     "code": "LFB",
     "codes": [
      "LFB"
     ],
     "kind": "Drive Fault",
     "name": "Low Feedback Sensed",
     "meaning": "",
     "causes": [
      "The feedback level is less than the level set in Y1-08 [Low Feedback Level] for the time set in Y1-09 [Low Feedback Lvl Fault Dly Time]."
     ],
     "checks": [
      "Increase the feedback level to more than Y1-08.",
      "Set Y1-08 and Y1-09 correctly."
     ],
     "page": 87,
     "section": "Faults",
     "note": "Table 5.2: LFB (0425), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 95."
    },
    {
     "code": "LOAUX",
     "codes": [
      "LOAUX"
     ],
     "kind": "Drive Fault",
     "name": "Low PI Aux Feedback Level",
     "meaning": "",
     "causes": [
      "When the drive operates in AUTO Mode or HAND Mode, PI Auxiliary Feedback is less than the level set in YF-09 [PI Aux Control Low Lvl Detection] for the time set in YF-10 [PI Aux Control Low Lvl Det Time] and the drive is running."
     ],
     "checks": [
      "Increase the PI Auxiliary Feedback level to be more than YF-09.",
      "Set YF-09 and YF-10 correctly."
     ],
     "page": 87,
     "section": "Faults",
     "note": "Table 5.2: LOAUX (0426), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 95."
    },
    {
     "code": "LOP",
     "codes": [
      "LOP"
     ],
     "kind": "Drive Fault",
     "name": "Loss of Prime",
     "meaning": "",
     "causes": [
      "The drive used the Y1-18 [Prime Loss Detection Method] setting and measured a pump load that is less than the level set in Y1-19 [Prime Loss Level] for the time set in Y1-20 [Prime Loss Time], and the output frequency is Y1-21 [Prime Loss Activation Freq] or more."
     ],
     "checks": [
      "Examine for a dry well, air in the system, or no water in the system. Use preferred priming method suggested by the pump manufacturer to restart the pump.",
      "When there is resistance in the pump, let the system pump water again.",
      "Set Y1-18 to Y1-21 correctly."
     ],
     "page": 87,
     "section": "Faults",
     "note": "Table 5.2: LOP (0427), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 95."
    },
    {
     "code": "NMS",
     "codes": [
      "NMS"
     ],
     "kind": "Drive Fault",
     "name": "Setpoint Not Met",
     "meaning": "",
     "causes": [
      "The feedback deviates from the setpoint at a level more than Y1-15 [Maximum Setpoint Difference] for the time set in Y1-16 [Not Maintaining Setpoint Time]."
     ],
     "checks": [
      "Examine for a blocked impeller, over cycling, or broken pipe.",
      "Set Y1-15 and Y1-16 correctly."
     ],
     "page": 87,
     "section": "Faults",
     "note": "Table 5.2: NMS (0429), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 95."
    },
    {
     "code": "oC",
     "codes": [
      "oC"
     ],
     "kind": "Drive Fault",
     "name": "Overcurrent",
     "meaning": "",
     "causes": [
      "The load is too large.",
      "Overheating caused damage to the motor or the motor insulation is not satisfactory.",
      "The motor main circuit cable is contacting ground to make a short circuit.",
      "A short circuit or ground fault on the drive output side caused damage to the output transistor of the drive.",
      "The acceleration time is too short.",
      "The drive is trying to operate a specialized motor or a motor that is larger than the maximum applicable motor output of the drive.",
      "A magnetic contactor was switched at the output.",
      "The V/f pattern settings are incorrect.",
      "The torque compensation gain is too large.",
      "Electrical interference caused a problem.",
      "The gain during overexcitation operation is too large.",
      "The drive received a Run command while the motor was coasting.",
      "The motor main circuit cable is too long.",
      "The relay or contactor on the soft-charge bypass relay is damaged.",
      "An overcurrent condition occurred during overexcitation deceleration."
     ],
     "checks": [
      "Measure the current flowing into the motor.",
      "Replace the drive with a larger capacity model if the current value is more than the drive rated current.",
      "Decrease the load or replace with a larger drive to prevent sudden changes in the current level.",
      "Measure the motor insulation resistance, and replace the motor if there is electrical conduction or unserviceable insulation.",
      "Examine the motor main circuit cable for damage, and repair short circuits.",
      "Measure the resistance between the motor main circuit cable and the ground terminal. If there is electrical conduction, replace the cable.",
      "Make sure that there is not a short circuit in terminals - and terminals U/T1, V/T2, and W/T3.",
      "If there is a short circuit, contact Yaskawa or your nearest sales representative.",
      "Calculate the torque necessary during acceleration related to the load inertia and the specified acceleration time.",
      "Increase the values set in C1-01 or C1-03 [Acceleration Times] to get the necessary torque.",
      "Increase the values set in C2-01 to C2-04 [S-Curve Characteristics] to get the necessary torque.",
      "Replace the drive with a larger capacity model.",
      "Examine the motor nameplate, the motor, and the drive to make sure that the drive rated current is larger than the motor rated current.",
      "Replace the drive with a larger capacity model.",
      "Set the operation sequence to not turn ON or OFF the magnetic contactor while the drive is outputting voltage.",
      "Examine the ratios between the V/f pattern frequency and voltage. Decrease the voltage if it is too high compared to the frequency.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters].",
      "Decrease the value set in C4-01 [Torque Compensation Gain] to make sure that the motor does not stall.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Find the time when the fault occurs.",
      "If the fault occurs at the same time as overexcitation operation, decrease the value set in n3-13 [OverexcitationBraking (OEB) Gain] and consider the motor flux saturation.",
      "Examine the sequence and input the Run command after the motor fully stops.",
      "Set b3-01 = 1 [Speed Search at Start Selection = Enabled] or set H1-xx = 61, 62 [Speed Search from Fmax or Fref] to input speed search commands from the MFDI terminals.",
      "Replace the drive with a larger capacity model.",
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive.",
      "Decrease the value set in n3-13 [OverexcitationBraking (OEB) Gain].",
      "Decrease the value set in n3-21 [HSB Current Suppression Level]."
     ],
     "page": 87,
     "section": "Faults",
     "note": "Table 5.2: oC (0007), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 95."
    },
    {
     "code": "OD",
     "codes": [
      "OD"
     ],
     "kind": "Drive Fault",
     "name": "Output Disconnect",
     "meaning": "",
     "causes": [
      "The output circuit between the drive and the motor is open, and the drive output current is less than 5% of E2-01 [Motor Rated Current (FLA)]."
     ],
     "checks": [
      "Close the disconnected output circuit between the drive and the motor.",
      "You can adjust Y4-42 [Output Disconnect Detection Sel] to disable this fault."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: OD (042A), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA00",
     "codes": [
      "oFA00"
     ],
     "kind": "Drive Fault",
     "name": "Option Not Compatible with Port",
     "meaning": "",
     "causes": [
      "The option card connected to connector CN5 is not compatible or it is not functioning correctly.",
      "The DIP switches on a JOHB-SMP3 Multi-Protocol Ethernet card are set incorrectly for your protocol."
     ],
     "checks": [
      "Remove the option PCB connected to CN5 on the bypass controller.",
      "Check the DIP switch settings for your protocol. Refer to the instructions packaged with the JOHB-SMP3 card for more information."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA00 (0101), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA01",
     "codes": [
      "oFA01"
     ],
     "kind": "Drive Fault",
     "name": "Option Fault/Connection Error",
     "meaning": "",
     "causes": [
      "The option card connected to connector CN5 is not compatible."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Refer to the option card manual and correctly connect the option card to the connector on the bypass controller."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA01 (0102), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA05",
     "codes": [
      "oFA05"
     ],
     "kind": "Drive Fault",
     "name": "Option A/D Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA05 (0106), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA06",
     "codes": [
      "oFA06"
     ],
     "kind": "Drive Fault",
     "name": "Option Communication Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA06 (0107), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA10",
     "codes": [
      "oFA10"
     ],
     "kind": "Drive Fault",
     "name": "Option RAM Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA10 (0111), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA11",
     "codes": [
      "oFA11"
     ],
     "kind": "Drive Fault",
     "name": "Option Ope Mode Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA11 (0112), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA12",
     "codes": [
      "oFA12"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive CRC Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA12 (0113), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA13",
     "codes": [
      "oFA13"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Frame Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA13 (0114), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA14",
     "codes": [
      "oFA14"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Abort Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA14 (0115), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA15",
     "codes": [
      "oFA15"
     ],
     "kind": "Drive Fault",
     "name": "Option Receive CRC Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 88,
     "section": "Faults",
     "note": "Table 5.2: oFA15 (0116), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 96."
    },
    {
     "code": "oFA16",
     "codes": [
      "oFA16"
     ],
     "kind": "Drive Fault",
     "name": "Option Receive Frame Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA16 (0117), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA17",
     "codes": [
      "oFA17"
     ],
     "kind": "Drive Fault",
     "name": "Option Receive Abort Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA17 (0118), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA30",
     "codes": [
      "oFA30"
     ],
     "kind": "Drive Fault",
     "name": "COM ID Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA30 (0131), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA31",
     "codes": [
      "oFA31"
     ],
     "kind": "Drive Fault",
     "name": "Type Code Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA31 (0132), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA32",
     "codes": [
      "oFA32"
     ],
     "kind": "Drive Fault",
     "name": "SUM Check Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA32 (0133), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA33",
     "codes": [
      "oFA33"
     ],
     "kind": "Drive Fault",
     "name": "Option Receive Time Over",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA33 (0134), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA34",
     "codes": [
      "oFA34"
     ],
     "kind": "Drive Fault",
     "name": "Memobus Time Over",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA34 (0135), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA35",
     "codes": [
      "oFA35"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Time Over 1",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA35 (0136), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA36",
     "codes": [
      "oFA36"
     ],
     "kind": "Drive Fault",
     "name": "CI Check Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA36 (0137), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA37",
     "codes": [
      "oFA37"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Time Over 2",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA37 (0138), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA38",
     "codes": [
      "oFA38"
     ],
     "kind": "Drive Fault",
     "name": "Control Reference Error",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA38 (0139), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA39",
     "codes": [
      "oFA39"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Time Over 3",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA39 (013A), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA40",
     "codes": [
      "oFA40"
     ],
     "kind": "Drive Fault",
     "name": "CtrlResSel 1Err",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA40 (013B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA41",
     "codes": [
      "oFA41"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Time Over 4",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA41 (013C), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA42",
     "codes": [
      "oFA42"
     ],
     "kind": "Drive Fault",
     "name": "CtrlResSel 2Err",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA42 (013D), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oFA43",
     "codes": [
      "oFA43"
     ],
     "kind": "Drive Fault",
     "name": "Drive Receive Time Over 5",
     "meaning": "",
     "causes": [
      "A fault occurred in the option card."
     ],
     "checks": [
      "1. De-energize the drive.",
      "2. Make sure that the option card is correctly connected to the connector.",
      "3. If the problem continues, replace the option card."
     ],
     "page": 89,
     "section": "Faults",
     "note": "Table 5.2: oFA43 (013E), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 97."
    },
    {
     "code": "oH",
     "codes": [
      "oH"
     ],
     "kind": "Drive Fault",
     "name": "Heatsink Overheat",
     "meaning": "",
     "causes": [
      "The ambient temperature is high and the heatsink temperature of the drive is more than the value set in L8-02 [Overheat Alarm Level].",
      "The load is too heavy.",
      "The internal cooling fan of the drive stopped."
     ],
     "checks": [
      "Measure the ambient temperature.",
      "Increase the airflow in the control panel.",
      "Install a cooling device (cooling fan or air conditioner) to lower the ambient temperature.",
      "Remove objects near the drive that are producing too much heat.",
      "Measure the output current.",
      "Decrease the load.",
      "Decrease the value set in C6-02 [Carrier Frequency Selection].",
      "1. Use the procedures in this manual to replace the cooling fan.",
      "2. Set o4-03 = 0 [Fan Operation Time Setting = 0 h]."
     ],
     "page": 90,
     "section": "Faults",
     "note": "Table 5.2: oH (0009), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 98."
    },
    {
     "code": "oH1",
     "codes": [
      "oH1"
     ],
     "kind": "Drive Fault",
     "name": "Heatsink Overheat",
     "meaning": "",
     "causes": [
      "The ambient temperature is high and the heatsink temperature of the drive is more than the oH1 detection level.",
      "The load is too heavy."
     ],
     "checks": [
      "Measure the ambient temperature.",
      "Increase the airflow in the control panel.",
      "Install a cooling device (cooling fan or air conditioner) to lower the ambient temperature.",
      "Remove objects near the drive that are producing too much heat.",
      "Measure the output current.",
      "Decrease the load.",
      "Decrease the value set in C6-02 [Carrier Frequency Selection]."
     ],
     "page": 90,
     "section": "Faults",
     "note": "Table 5.2: oH1 (000A), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 98."
    },
    {
     "code": "oH3",
     "codes": [
      "oH3"
     ],
     "kind": "Drive Fault",
     "name": "Motor Overheat (PTC Input)",
     "meaning": "",
     "causes": [
      "The thermistor wiring that detects motor temperature is defective.",
      "A fault occurred on the machine. Example: The machine is locked.",
      "The motor has overheated."
     ],
     "checks": [
      "Correct wiring errors.",
      "Examine the machine and remove the cause of the fault",
      "Check the load level, acceleration/deceleration time, and motor start/stop frequency (cycle time).",
      "Decrease the load.",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Times].",
      "Set E2-01 [Motor Rated Current (FLA)] correctly to the value specified by the motor nameplate.",
      "Make sure that the motor cooling system is operating correctly, and repair or replace it if it is damaged.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters]. Decrease the values set in E1-08 [Mid Point A Voltage] and E1-10 [Minimum Output Voltage].",
      "Note: If the values set in E1-08 and E1-10 are too low, the overload tolerance will decrease at low speeds."
     ],
     "page": 90,
     "section": "Faults",
     "note": "Table 5.2: oH3 (001D), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 98."
    },
    {
     "code": "oH4",
     "codes": [
      "oH4"
     ],
     "kind": "Drive Fault",
     "name": "Motor Overheat Fault (PTC Input)",
     "meaning": "",
     "causes": [
      "The motor has overheated."
     ],
     "checks": [
      "Check the load level, acceleration/deceleration time, and motor start/stop frequency (cycle time).",
      "Decrease the load.",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Times].",
      "Set E2-01 [Motor Rated Current (FLA)] correctly to the value specified by the motor nameplate.",
      "Make sure that the motor cooling system is operating correctly, and repair or replace it if it is damaged.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters]. Decrease the values set in E1-08 [Mid Point A Voltage] and E1-10 [Minimum Output Voltage].",
      "Note: If E1-08 and E1-10 are set too low, the overload tolerance will decrease at low speeds."
     ],
     "page": 90,
     "section": "Faults",
     "note": "Table 5.2: oH4 (0020), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 98."
    },
    {
     "code": "oL1",
     "codes": [
      "oL1"
     ],
     "kind": "Drive Fault",
     "name": "Motor Overload",
     "meaning": "",
     "causes": [
      "The load is too heavy.",
      "The acceleration/deceleration times or cycle times are too short.",
      "Overload occurred while running at low speed.",
      "The V/f pattern does not fit the motor qualities.",
      "E1-06 [Base Frequency] is set incorrectly.",
      "One drive is operating more than one motor.",
      "The electronic thermal protector qualities and the motor overload properties do not align.",
      "The electronic thermal protector is operating at an incorrect level.",
      "There is increased motor loss from overexcitation operation.",
      "The speed search-related parameters are set incorrectly.",
      "Phase loss in the input power supply is causing the output current to change.",
      "Overload occurred during overexcitation deceleration."
     ],
     "checks": [
      "Decrease the load.",
      "Note: Reset oL1 when U4-16 [Motor oL1 Level] < 100.",
      "Examine the acceleration/deceleration times and the motor start/stop frequencies (cycle times).",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Times].",
      "Decrease the load when running at low speed.",
      "Increase the motor speed.",
      "If the motor is run frequently at low speeds, replace the motor with a larger motor or use a drive-dedicated motor.",
      "Note: For general-purpose motors, overload can occur while running at low speed when operating at below the rated current.",
      "Examine the ratios between the V/f pattern frequency and voltage. Decrease the voltage if it is too high compared to the frequency.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters]. Decrease the values set in E1-08 [Mid Point A Voltage] and E1-10 [Minimum Output Voltage].",
      "Note: If the values set in E1-08 and E1-10 are too low, the overload tolerance will decrease at low speeds.",
      "Set E1-06 to the rated frequency shown on the motor nameplate.",
      "Set L1-01 = 0 [Motor Overload (oL1) Protection = Disabled], connect thermal overload relay to each motor to prevent damage to the motor.",
      "Connect a thermal overload relay to the motor.",
      "Set E2-01 [Motor Rated Current (FLA)] correctly to the value specified by the motor nameplate.",
      "Lower the value set in n3-13 [OverexcitationBraking (OEB) Gain].",
      "Set L3-04 ≠ 4 [Stall Prevention during Decel ≠ Overexcitation/High Flux].",
      "Set n3-23 = 0 [Overexcitation Braking Operation = Disabled].",
      "Examine the settings for all speed search related parameters.",
      "Adjust b3-03 [Speed Search Deceleration Time].",
      "Set b3-24 = 1 [Speed Search Method Selection = Speed Estimation] after Auto-Tuning.",
      "Make sure that there is no phase loss, and repair problems.",
      "Decrease the value set in n3-13 [OverexcitationBraking (OEB) Gain].",
      "Decrease the value set in n3-21 [HSB Current Suppression Level]."
     ],
     "page": 90,
     "section": "Faults",
     "note": "Table 5.2: oL1 (000B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 98."
    },
    {
     "code": "oL2",
     "codes": [
      "oL2"
     ],
     "kind": "Drive Fault",
     "name": "Drive Overload",
     "meaning": "",
     "causes": [
      "The load is too large.",
      "The acceleration/deceleration times or cycle times are too short.",
      "The V/f pattern does not fit the motor qualities.",
      "The drive capacity is too small.",
      "Overload occurred while running at low speed.",
      "The torque compensation gain is too large.",
      "The speed search-related parameters are set incorrectly.",
      "Phase loss in the input power supply is causing the output current to change.",
      "Overload occurred during overexcitation deceleration."
     ],
     "checks": [
      "Decrease the load.",
      "Examine the acceleration/deceleration times and the motor start/stop frequencies (cycle times).",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Times].",
      "Examine the ratios between the V/f pattern frequency and voltage. Decrease the voltage if it is too high compared to the frequency.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters]. Decrease the values set in E1-08 [Mid Point A Voltage] and E1-10 [Minimum Output Voltage].",
      "Note: If the values set in E1-08 and E1-10 are too low, the overload tolerance will decrease at low speeds.",
      "Replace the drive with a larger capacity model.",
      "Decrease the load when running at low speed.",
      "Replace the drive with a larger capacity model.",
      "Decrease the value set in C6-02 [Carrier Frequency Selection].",
      "Decrease the value set in C4-01 [Torque Compensation Gain] to make sure that the motor does not stall.",
      "Examine the settings for all speed search-related parameters.",
      "Adjust b3-03 [Speed Search Deceleration Time].",
      "Set b3-24 = 1 [Speed Search Method Selection = Speed Estimation] after Auto-Tuning.",
      "Correct errors with the wiring for main circuit drive input power.",
      "Make sure that there is no phase loss, and repair problems.",
      "Decrease the value set in n3-13 [OverexcitationBraking (OEB) Gain].",
      "Decrease the value set in n3-21 [HSB Current Suppression Level]."
     ],
     "page": 91,
     "section": "Faults",
     "note": "Table 5.2: oL2 (000C), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 99."
    },
    {
     "code": "oL3",
     "codes": [
      "oL3"
     ],
     "kind": "Drive Fault",
     "name": "Overtorque Detection 1",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: The machine is locked.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-02 [Torque Detection Level 1] and L6-03 [Torque Detection Time 1] settings."
     ],
     "page": 91,
     "section": "Faults",
     "note": "Table 5.2: oL3 (000D), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 99."
    },
    {
     "code": "oL4",
     "codes": [
      "oL4"
     ],
     "kind": "Drive Fault",
     "name": "Overtorque Detection 2",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: The machine is locked.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-05 [Torque Detection Level 2] and L6-06 [Torque Detection Time 2] settings."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: oL4 (000E), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "oL7",
     "codes": [
      "oL7"
     ],
     "kind": "Drive Fault",
     "name": "High Slip Braking Overload",
     "meaning": "",
     "causes": [
      "The load inertia is too large.",
      "An external force on the load side rotated the motor.",
      "Something is preventing deceleration on the load side.",
      "The value set in n3-04 [HSB Overload Time] is too small."
     ],
     "checks": [
      "Decrease deceleration times in C1-02 and C1-04 [Deceleration Times] for applications that do not use High Slip Braking.",
      "Increase the value set in n3-04.",
      "Connect a thermal overload relay to the motor, and set n3-04 = 1200 s (maximum value)."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: oL7 (002B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "oPr",
     "codes": [
      "oPr"
     ],
     "kind": "Drive Fault",
     "name": "Keypad Connection Fault",
     "meaning": "",
     "causes": [
      "The keypad is not securely connected to the connector on the bypass controller.",
      "The connection cable between the bypass controller and the keypad is disconnected."
     ],
     "checks": [
      "Examine the connection between the keypad and the bypass controller.",
      "Remove the keypad and connect it again.",
      "If the cable is damaged, replace it."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: oPr (001E), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "ov",
     "codes": [
      "ov"
     ],
     "kind": "Drive Fault",
     "name": "Overvoltage",
     "meaning": "",
     "causes": [
      "Deceleration time is too short and regenerative energy is flowing from the motor into the drive.",
      "The acceleration time is too short.",
      "The drive output cable or motor is shorted to ground (the current short to ground is charging the main circuit capacitor of the drive through the power supply).",
      "If the drive detects ov in these conditions, the speed search-related parameters are incorrect:",
      "During speed search",
      "During momentary power loss recovery",
      "When the drive starts again automatically",
      "When you do rotational Auto-Tuning",
      "The power supply voltage is too high.",
      "Electrical interference caused a drive malfunction.",
      "The load inertia is set incorrectly.",
      "There is motor hunting."
     ],
     "checks": [
      "Set L3-04 = 1 [Stall Prevention during Decel = General Purpose].",
      "Increase the values set in C1-02 or C1-04 [Deceleration Times].",
      "Do Deceleration Rate Auto-Tuning.",
      "Make sure that sudden drive acceleration does not cause the fault.",
      "Increase the values set in C1-01 or C1-03 [Acceleration Times].",
      "Increase the value set in C2-02 [S-Curve Time @ End of Accel].",
      "Set L3-11 = 1 [Overvoltage Suppression Select = Enabled].",
      "1. Examine the motor main circuit cable, terminals, and motor terminal box, and then remove ground faults.",
      "2. Re-energize the drive.",
      "Examine the settings for all speed search related parameters.",
      "Set b3-19 ≠ 0 [Speed Search Restart Attempts ≠ 0 times].",
      "Adjust b3-03 [Speed Search Deceleration Time] setting.",
      "Do Stationary Auto-Tuning for Line-to-Line Resistance and then set b3-24 = 1 [Speed Search Method Selection = Speed Estimation].",
      "Increase the value set in L2-04 [Powerloss V/f Recovery Ramp Time].",
      "Decrease the power supply voltage to align with the drive rated voltage.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Make sure that a magnetic contactor is not the source of the electrical interference, then use a Surge Protective Device if necessary.",
      "Examine the load inertia settings with overvoltage suppression or stall prevention during deceleration.",
      "Adjust L3-25 [Load Inertia Ratio] to align with the qualities of the machine.",
      "Adjust n1-02 [Hunting Prevention Gain Setting] settings."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: ov (0008), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "ov2",
     "codes": [
      "ov2"
     ],
     "kind": "Drive Fault",
     "name": "DC Bus Overvoltage 2",
     "meaning": "",
     "causes": [
      "The wiring is too long and DC bus voltage is too large."
     ],
     "checks": [
      "Shorten the shielded motor cable.",
      "Decrease the carrier frequency.",
      "If the power supply has a neutral ground, switch on the internal EMC filter."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: ov2 (0405), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "PE1 / PE2",
     "codes": [
      "PE1",
      "PE2"
     ],
     "kind": "Drive Fault",
     "name": "PLC Faults",
     "meaning": "",
     "causes": [
      "The communication option detected a fault."
     ],
     "checks": [
      "Refer to the manual for the communication option card."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: PE1 (0047), PE2 (0048), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "PF",
     "codes": [
      "PF"
     ],
     "kind": "Drive Fault",
     "name": "Input Phase Loss",
     "meaning": "",
     "causes": [
      "There is a phase loss in the drive input power.",
      "There is loose wiring in the drive input power terminals.",
      "The drive input power voltage is changing too much.",
      "There is unsatisfactory balance between voltage phases.",
      "The main circuit capacitors have become unserviceable."
     ],
     "checks": [
      "Correct errors with the wiring for main circuit drive input power.",
      "Tighten the terminal screws to the correct tightening torque.",
      "Examine the input power for problems.",
      "Make the drive input power stable.",
      "If the input power supply is good, examine the magnetic contactor on the main circuit side for problems.",
      "Examine the input power for problems.",
      "Make the drive input power stable.",
      "Set L8-05 = 0 [Input Phase Loss Protection Sel = Disabled].",
      "Examine the capacitor maintenance time in monitor U4-05 [CapacitorMaintenance]. If U4-05 is more than 90%, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative.",
      "If drive input power is correct and the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 92,
     "section": "Faults",
     "note": "Table 5.2: PF (001B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 100."
    },
    {
     "code": "PSE",
     "codes": [
      "PSE"
     ],
     "kind": "Drive Fault",
     "name": "JOHB-SMP3 Protocol Set Error",
     "meaning": "",
     "causes": [
      "The DIP switches on the JOHB-SMP3 Multi-Protocol Ethernet Card are at factory default settings.",
      "The DIP switches on the JOHB-SMP3 are not set to a valid protocol."
     ],
     "checks": [
      "Remove power from the drive, wait for the charge light to go out, then set the DIP switches on the JOHB-SMP3 to the desired protocol.",
      "Note: Refer to the instructions packaged with the JOHB-SMP3 for more information about DIP switch settings."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: PSE (0437), ALM LED: Illuminated, Type: Drive Fault. Table 5.2 names it \"JOHB-SMP3 Protocol set Error\". Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "SC",
     "codes": [
      "SC"
     ],
     "kind": "Drive Fault",
     "name": "Short Circuit/IGBT Failure",
     "meaning": "",
     "causes": [
      "Overheating caused damage to the motor or the motor insulation is not satisfactory.",
      "The motor main circuit cable is contacting ground to make a short circuit.",
      "A short circuit or ground fault on the drive output side caused damage to the output transistor of the drive."
     ],
     "checks": [
      "Measure the motor insulation resistance, and replace the motor if there is electrical conduction or unserviceable insulation.",
      "Examine the motor main circuit cable for damage, and repair short circuits.",
      "Measure the resistance between the motor main circuit cable and the ground terminal. If there is electrical conduction, replace the cable.",
      "Make sure that there is not a short circuit in terminal B1 and terminals U/T1, V/T2, and W/T3. Make sure that there is not a short circuit in terminals - and terminals U/T1, V/T2, and W/T3.",
      "If there is a short circuit, contact Yaskawa or your nearest sales representative."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: SC (0005), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "SCF",
     "codes": [
      "SCF"
     ],
     "kind": "Drive Fault",
     "name": "Safety Circuit Fault",
     "meaning": "",
     "causes": [
      "The safety circuit is broken."
     ],
     "checks": [
      "Replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: SCF (040F), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "SEr",
     "codes": [
      "SEr"
     ],
     "kind": "Drive Fault",
     "name": "Speed Search Retries Exceeded",
     "meaning": "",
     "causes": [
      "The speed search-related parameters are set incorrectly.",
      "The motor is coasting in the opposite direction of the Run command."
     ],
     "checks": [
      "Decrease b3-10 [Speed Estimation Detection Gain].",
      "Increase b3-17 [Speed Est Retry Current Level].",
      "Increase b3-18 [Speed Est Retry Detection Time].",
      "Do Auto-Tuning again.",
      "Set b3-14 = 1 [Bi-directional Speed Search = Enabled]."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: SEr (003B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "TiM",
     "codes": [
      "TiM"
     ],
     "kind": "Drive Fault",
     "name": "Keypad Time Not Set",
     "meaning": "",
     "causes": [
      "There is a battery in the keypad, but the date and time are not set."
     ],
     "checks": [
      "Use the keypad to set the date and time."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: TiM (0401), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "UL3",
     "codes": [
      "UL3"
     ],
     "kind": "Drive Fault",
     "name": "Undertorque Detection 1",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: There is a broken pulley belt.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-02 [Torque Detection Level 1] and L6-03 [Torque Detection Time 1] settings."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: UL3 (0029), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "UL4",
     "codes": [
      "UL4"
     ],
     "kind": "Drive Fault",
     "name": "Undertorque Detection 2",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: There is a broken pulley belt.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-05 [Torque Detection Level 2] and L6-06 [Torque Detection Time 2] settings."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: UL4 (002A), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "UL6",
     "codes": [
      "UL6"
     ],
     "kind": "Drive Fault",
     "name": "Underload or Belt Break Detected",
     "meaning": "",
     "causes": [
      "The output current decreased less than the motor underload curve set in L6-14 [Motor Underload Level @ Min Freq] for longer than the time set in L6-03 [Torque Detection Time 1]."
     ],
     "checks": [
      "Adjust the L6-14 setting to set the output current to stay the level more than the motor underload curve during usual operations."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: UL6 (005A), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "Uv1",
     "codes": [
      "Uv1"
     ],
     "kind": "Drive Fault",
     "name": "DC Bus Undervoltage",
     "meaning": "",
     "causes": [
      "There is a phase loss in the drive input power.",
      "There is loose wiring in the drive input power terminals.",
      "The drive input power voltage is changing too much.",
      "There was a loss of power.",
      "The main circuit capacitors have become unserviceable.",
      "The relay or contactor on the soft-charge bypass relay is damaged."
     ],
     "checks": [
      "Correct errors with the wiring for main circuit drive input power.",
      "Tighten the terminal screws to the correct tightening torque.",
      "Examine the input power for problems.",
      "Make the drive input power stable.",
      "If the input power supply is good, examine the magnetic contactor on the main circuit side for problems.",
      "Use a better power supply.",
      "Examine the capacitor maintenance time in monitor U4-05 [CapacitorMaintenance]. If U4-05 is more than 90%, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative.",
      "U4-06 [PreChargeRelayMainte] shows the performance life of the soft-charge bypass relay. If U4-06 is more than 90%, replace the board or the drive. For information about replacing the board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 93,
     "section": "Faults",
     "note": "Table 5.2: Uv1 (0002), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 101."
    },
    {
     "code": "Uv2",
     "codes": [
      "Uv2"
     ],
     "kind": "Drive Fault",
     "name": "Control Power Undervoltage",
     "meaning": "",
     "causes": [
      "The value set in L2-02 [Power Loss Ride Through Time] increased and the momentary power loss recovery unit is not connected to the drive.",
      "There was a problem with the drive hardware."
     ],
     "checks": [
      "Connect the momentary power loss recovery unit to the drive.",
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 94,
     "section": "Faults",
     "note": "Table 5.2: Uv2 (0003), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "Uv3",
     "codes": [
      "Uv3"
     ],
     "kind": "Drive Fault",
     "name": "Soft Charge Answerback Fault",
     "meaning": "",
     "causes": [
      "The relay or contactor on the soft-charge bypass relay is damaged."
     ],
     "checks": [
      "Re-energize the drive.",
      "If the fault stays, replace the control board or the drive.",
      "Check monitor U4-06 [PreChargeRelayMainte], which shows the performance life of the soft-charge bypass relay. If U4-06 is more than 90%, replace the board or the drive. For information about replacing the board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 94,
     "section": "Faults",
     "note": "Table 5.2: Uv3 (0004), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "VLTS",
     "codes": [
      "VLTS"
     ],
     "kind": "Drive Fault",
     "name": "Thermostat Fault",
     "meaning": "",
     "causes": [
      "The digital input from the terminal set for Thermostat Fault [H1-xx = 88] is active."
     ],
     "checks": [
      "Examine the wiring or wait for the motor to cool."
     ],
     "page": 94,
     "section": "Faults",
     "note": "Table 5.2: VLTS (042B), ALM LED: Illuminated, Type: Drive Fault. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AFBL",
     "codes": [
      "AFBL"
     ],
     "kind": "Alarm",
     "name": "Analog Fbk Lost, Switched to Net",
     "meaning": "",
     "causes": [
      "The analog input source is defective or broken.",
      "The parameter setting is H3-xx ≠ B [MFAI Function Selection ≠ PID Feedback]."
     ],
     "checks": [
      "Make sure that you install the PID Feedback source and it operates correctly.",
      "Set H3-xx = B to use the analog input source for PID Feedback."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AFBL (00A2), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AuDis",
     "codes": [
      "AuDis"
     ],
     "kind": "Alarm",
     "name": "Low PI Aux Fdbk Drive Disabled",
     "meaning": "",
     "causes": [
      "PI Auxiliary Feedback is less than the YF-06 [PI Aux Control Wake-up Level] setting, and the drive is stopped or running as a Lag drive."
     ],
     "checks": [
      "Make sure that the YF-06 setting is correct.",
      "Wait for the PI Auxiliary Feedback to recover."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AuDis (00A3), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL02",
     "codes": [
      "AL02"
     ],
     "kind": "Alarm",
     "name": "Interlock Open",
     "meaning": "",
     "causes": [
      "The digital input set to interlock is open"
     ],
     "checks": [
      "Make sure that the damper is functioning correctly. The damper could be opening and the switch could be open."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL02 (00B2), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL03",
     "codes": [
      "AL03"
     ],
     "kind": "Alarm",
     "name": "Emergency Override Bypass",
     "meaning": "",
     "causes": [
      "The digital input terminal set to H2-0x = 25 [Digital input function selection = Emergency Override Bypass] activated."
     ],
     "checks": [
      "When the emergency condition is gone, deactivate the digital input set to Emergency Override Bypass."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL03 (00B3), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL09",
     "codes": [
      "AL09"
     ],
     "kind": "Alarm",
     "name": "Restart Delay Active",
     "meaning": "",
     "causes": [
      "The restart delay is active and the drive received a Run command."
     ],
     "checks": [
      "This is not an alarm. It is information to show that the drive is not running. When you remove the Run command to the drive, the AL09 alarm will go away.",
      "Parameters Z1-60 [Blackout Operation Select] and Z1-61 [Power Loss Restart Delay Time] set restart delay."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL09 (00B9), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL13",
     "codes": [
      "AL13"
     ],
     "kind": "Alarm",
     "name": "Loss of Load Detected",
     "meaning": "",
     "causes": [
      "The motor is disconnected from the load."
     ],
     "checks": [
      "Replace the belt or coupling between the motor and the load. If the bypass detected this alarm incorrectly, make sure that parameters Z1-31 to Z1-36 are correct for your application."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL13 (00BD), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL16",
     "codes": [
      "AL16"
     ],
     "kind": "Alarm",
     "name": "Input Phase Rotation",
     "meaning": "",
     "causes": [
      "The phase rotation is incorrect while Z1-52 = 1 in Bypass Mode."
     ],
     "checks": [
      "Make sure that the sequence (phase rotation) of the input wiring to the bypass package is correct."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL16 (00C0), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL17",
     "codes": [
      "AL17"
     ],
     "kind": "Alarm",
     "name": "Remote Xfer disabled in Reverse",
     "meaning": "",
     "causes": [
      "The drive is running in reverse and it received a Remote Transfer command."
     ],
     "checks": [
      "This is not an alarm. It is information to show that the bypass cannot remote transfer when the drive is running in reverse."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL17 (00C1), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AL18",
     "codes": [
      "AL18"
     ],
     "kind": "Alarm",
     "name": "Auto Xfer disabled in Reverse",
     "meaning": "",
     "causes": [
      "When auto transfer is enabled, the drive detects a fault and it cannot transfer while it is running in reverse."
     ],
     "checks": [
      "This is not an alarm. It is information to show that the drive cannot auto transfer when reverse run is active."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AL18 (00C2), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AuFbl",
     "codes": [
      "AuFbl"
     ],
     "kind": "Alarm",
     "name": "PI Aux Fdbk Lost Switched to Net",
     "meaning": "",
     "causes": [
      "The analog input source is defective or broken."
     ],
     "checks": [
      "Make sure that you install the Auxiliary PI Feedback source and it operates correctly."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AuFbl (00A5), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "AUXFB",
     "codes": [
      "AUXFB"
     ],
     "kind": "Alarm",
     "name": "PI Aux Feedback Level Loss",
     "meaning": "",
     "causes": [
      "The analog input from the terminal set to H3-xx = 27 [MFAI Function Selection = PI Auxiliary Control Feedback Level] is more than 21 mA or less than 3 mA for longer than 1 s."
     ],
     "checks": [
      "Repair transducer or wiring."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: AUXFB (00A4), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "bAT",
     "codes": [
      "bAT"
     ],
     "kind": "Alarm",
     "name": "Keypad Battery Low Voltage",
     "meaning": "",
     "causes": [
      "The keypad battery voltage is low."
     ],
     "checks": [
      "Replace the keypad battery."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: bAT (0085), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "bb",
     "codes": [
      "bb"
     ],
     "kind": "Alarm",
     "name": "Baseblock",
     "meaning": "",
     "causes": [
      "An external baseblock command was entered through one of the drive MFDI terminals Sx, and the drive output stopped as shown by an external baseblock command."
     ],
     "checks": [
      "Examine the external sequence and timing of the baseblock command input."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: bb (0008), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "bCE",
     "codes": [
      "bCE"
     ],
     "kind": "Alarm",
     "name": "Bluetooth Communication Error",
     "meaning": "",
     "causes": [
      "The smartphone or tablet with DriveWizard Mobile is too far from the keypad.",
      "Radio waves from a different device are causing interference with communications between the smartphone or tablet and keypad."
     ],
     "checks": [
      "Move to 10 m (32.8 ft) or less from the keypad.",
      "Note: bCE can occur when the smartphone or tablet is 10 m (32.8 ft) or nearer to the keypad for different smartphone and tablet specifications.",
      "Make sure that no device around the keypad uses the same radio bandwidth (2400 MHz to 2480 MHz), and prevent radio interference."
     ],
     "page": 94,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: bCE (008A), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 102."
    },
    {
     "code": "BuDif",
     "codes": [
      "BuDif"
     ],
     "kind": "Alarm",
     "name": "Main Fdbk Lost, Using Diff Fdbk",
     "meaning": "",
     "causes": [
      "Parameter Y4-41 = 1 [Diff Lvl Src Fdbk Backup Select = Enabled] and the drive detected a wire-break on the analog input terminal set for PID Feedback [H3-xx = B].",
      "Main PID Feedback Transducer is broken."
     ],
     "checks": [
      "Examine the connection of the Main PID Feedback Transducer.",
      "Replace Main PID Feedback Transducer."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: BuDif (00A6), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "Bu-Fb",
     "codes": [
      "Bu-Fb"
     ],
     "kind": "Alarm",
     "name": "Main Fdbk Lost Using Backup Fdbk",
     "meaning": "",
     "causes": [
      "The drive detected wire-break on the analog input terminal set to H3-xx = B [MFAI Function Selection = PID Feedback].",
      "Main PID Feedback Transducer is broken."
     ],
     "checks": [
      "Examine the connection of the Main PID Feedback Transducer.",
      "Replace Main PID Feedback Transducer."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: Bu-Fb (0090), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "BuFbl",
     "codes": [
      "BuFbl"
     ],
     "kind": "Alarm",
     "name": "Backup Fdbk Lost Chk/Repl Xducer",
     "meaning": "",
     "causes": [
      "The drive detected wire-break on the analog input terminal set for PID Feedback Backup [H3-xx = 24].",
      "Backup PID Feedback Transducer is broken.",
      "Parameter Y4-41 = 1 [Diff Lvl Src Fdbk Backup Select = Enabled] and the drive detected a wire-break on the analog input terminal set for Differential Level Source [H3-xx = 2D].",
      "Parameter Y4-41 = 1 and the Differential PID Feedback Transducer is broken."
     ],
     "checks": [
      "Examine the connection of the Differential PID Feedback transducer.",
      "Replace Backup PID Feedback Transducer.",
      "Examine the connection of the Differential PID Feedback transducer.",
      "Replace the Differential PID Feedback Transducer.",
      "Set Y4-41 = 0 [Disabled]."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: BuFbl (0091), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "bUS",
     "codes": [
      "bUS"
     ],
     "kind": "Alarm",
     "name": "Option Communication Error",
     "meaning": "",
     "causes": [
      "The communications cable wiring is incorrect.",
      "There is a short-circuit in the communications cable or the communications cable is not connected.",
      "Electrical interference caused a communication data error.",
      "The option card is incorrectly installed to the bypass controller.",
      "The option card is damaged."
     ],
     "checks": [
      "Correct wiring errors.",
      "Repair short circuits and connect cables.",
      "Replace the defective communications cable.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Make sure that a magnetic contactor is not the source of the electrical interference, then use a Surge Protective Device if necessary.",
      "Use only the recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Separate the communication wiring from drive power lines, and install a noise filter to the input side of the power supply for communication.",
      "Decrease the effects of electrical interference from the controller.",
      "Correctly install the option card to the bypass controller.",
      "If the alarm continues and the wiring is correct, replace the option card."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: bUS (0015), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "bUSy",
     "codes": [
      "bUSy"
     ],
     "kind": "Not an alarm.",
     "name": "Busy",
     "meaning": "",
     "causes": [
      "You set the bypass controller to use serial communications to change parameters, but you used the keypad to change parameters.",
      "You tried to change a parameter while the bypass controller was changing a setting."
     ],
     "checks": [
      "Use serial communications to enter the enter command, then use the keypad to change the parameter.",
      "Wait until the process is complete."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: ALM LED: -, Type: Not an alarm.. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "CALL",
     "codes": [
      "CALL"
     ],
     "kind": "Alarm",
     "name": "Serial Comm Transmission Error",
     "meaning": "",
     "causes": [
      "The communications cable wiring is incorrect.",
      "There is a short circuit in the communications cable or the communications cable is not connected.",
      "A programming error occurred on the controller side.",
      "There is damage to the communications circuitry.",
      "The termination resistor setting for RS-485 based communications is incorrect."
     ],
     "checks": [
      "Correct wiring errors.",
      "Repair the short-circuited or disconnected portion of the cable.",
      "Replace the defective communications cable.",
      "Examine communications at start-up and correct programming errors.",
      "Do a self-diagnostics check.",
      "If the problem continues, replace the control board or the drive. Contact Yaskawa or your nearest sales representative to replace the control board.",
      "On the last drive of an RS-485 based network, set DIP switch S2 to the ON position to enable the termination resistor."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: CALL (001D), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "CE",
     "codes": [
      "CE"
     ],
     "kind": "Alarm",
     "name": "Serial Communication Error",
     "meaning": "",
     "causes": [
      "The communications cable wiring is incorrect.",
      "There is a short circuit in the communications cable or the communications cable is not connected.",
      "Electrical interference caused a communication data error.",
      "The communication protocol is not compatible.",
      "The value set in H5-09 [CE Detection Time] is too small for the communications cycle.",
      "The controller software or hardware is causing a communication problem."
     ],
     "checks": [
      "Correct wiring errors.",
      "Repair short circuits and connect cables.",
      "Replace the defective communications cable.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Make sure that a magnetic contactor is not the source of the electrical interference, then use a Surge Protective Device if necessary.",
      "Use only the recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Separate the communication wiring from drive power lines, and install a noise filter to the input side of the power supply for communication.",
      "Decrease the effects of electrical interference from the controller.",
      "Examine the values set in H5-xx.",
      "Examine the settings on the controller side and correct the difference in communication conditions.",
      "Change the controller software settings.",
      "Increase the value set in H5-09.",
      "Examine the controller and remove the cause of the problem."
     ],
     "page": 95,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: CE (0014), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 103."
    },
    {
     "code": "CE",
     "codes": [
      "CE"
     ],
     "kind": "Alarm, Run at H5-34 (CE Go-To-Freq)",
     "name": "Run at H5-34 (CE Go-To-Freq)",
     "meaning": "",
     "causes": [
      "The communications cable wiring is incorrect.",
      "There is a short circuit in the communications cable or the communications cable is not connected.",
      "Electrical interference caused a communication data error.",
      "The communication protocol is not compatible.",
      "The value set in H5-09 [CE Detection Time] is too small for the communications cycle.",
      "The controller software or hardware is causing a communication problem."
     ],
     "checks": [
      "Correct wiring errors.",
      "Repair short circuits and connect cables.",
      "Replace the defective communications cable.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and decrease the effects of electrical interference.",
      "Make sure that a magnetic contactor is not the source of the electrical interference, then use a Surge Protective Device if necessary.",
      "Use only recommended shielded line. Ground the shield on the controller side or on the drive input power side.",
      "Separate the communication wiring from drive power lines, and install a noise filter to the input side of the power supply for communication.",
      "Decrease the effects of electrical interference from the controller.",
      "Examine the values set in H5-xx.",
      "Examine the settings on the controller side and correct the difference in communication conditions.",
      "Make sure that the settings are compatible.",
      "Change the software settings in the PLC.",
      "Increase the value set in H5-09.",
      "Examine the controller and remove the cause of the problem."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: CE (0092), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "CrST",
     "codes": [
      "CrST"
     ],
     "kind": "Not an alarm.",
     "name": "Cannot Reset",
     "meaning": "",
     "causes": [
      "The drive received a fault reset command when a Run command was active."
     ],
     "checks": [
      "Turn off the Run command or switch into OFF mode, then reset the fault."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: ALM LED: Flashing, Type: Not an alarm.. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "CyPo",
     "codes": [
      "CyPo"
     ],
     "kind": "Alarm",
     "name": "Cycle Power to Accept Changes",
     "meaning": "",
     "causes": [
      "Although F6-15 = 1 [Comm. Option Parameters Reload = Reload Now], the drive does not update the communication option parameters."
     ],
     "checks": [
      "De-energize then re-energize the bypass to activate the new option communication parameters."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: CyPo (0029), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "DIFF",
     "codes": [
      "DIFF"
     ],
     "kind": "Alarm",
     "name": "Differential Feedback Exceeded",
     "meaning": "",
     "causes": [
      "The difference between the PID Feedback and Differential Level Source [H3-xx = 2D] is more than the level set in Y4-18 [Pre-Charge Loss of Prime Level 2] for the time set in Y4-19 [Differential Lvl Detection Time]."
     ],
     "checks": [
      "Replace the feedback transducer or transducers.",
      "Set Y4-18 and Y4-19 correctly."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: DIFF (0093), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "dnE",
     "codes": [
      "dnE"
     ],
     "kind": "Alarm",
     "name": "Drive Disabled",
     "meaning": "",
     "causes": [
      "A terminal set for H1-xx = 6A [MFDI Function Selection = Drive Enable] deactivated."
     ],
     "checks": [
      "Examine the operation sequence."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: dnE (002A), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "EF",
     "codes": [
      "EF"
     ],
     "kind": "Alarm",
     "name": "FWD/REV Run Command Input Error",
     "meaning": "",
     "causes": [
      "The drive received a forward command and a reverse command at the same time for longer than 0.5 s."
     ],
     "checks": [
      "Examine the forward and reverse command sequence and correct the problem."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF (0007), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "EF0",
     "codes": [
      "EF0"
     ],
     "kind": "Alarm",
     "name": "Option Card External Fault",
     "meaning": "",
     "causes": [
      "The communication option card received an external fault from the controller.",
      "Programming error occurred on the controller side."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input from the controller.",
      "Examine the operation of the controller program."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF0 (001A), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "EF1",
     "codes": [
      "EF1"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S1)",
     "meaning": "",
     "causes": [
      "MFDI terminal S1 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-01 = 2C to 2F] is set to MFDI terminal S1, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S1.",
      "Correctly set the MFDI."
     ],
     "page": 96,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF1 (0039), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 104."
    },
    {
     "code": "EF2",
     "codes": [
      "EF2"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S2)",
     "meaning": "",
     "causes": [
      "MFDI terminal S2 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-02 = 2C to 2F] is set to MFDI terminal S2, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S2.",
      "Correctly set the MFDI."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF2 (003A), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EF3",
     "codes": [
      "EF3"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S3)",
     "meaning": "",
     "causes": [
      "MFDI terminal S3 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-03 = 2C to 2F] is set to MFDI terminal S3, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S3.",
      "Correctly set the MFDI."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF3 (0009), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EF4",
     "codes": [
      "EF4"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S4)",
     "meaning": "",
     "causes": [
      "MFDI terminal S4 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-04 = 2C to 2F] is set to MFDI terminal S4, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S4.",
      "Correctly set the MFDI."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF4 (000A), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EF5",
     "codes": [
      "EF5"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S5)",
     "meaning": "",
     "causes": [
      "MFDI terminal S5 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-05 = 2C to 2F] is set to MFDI terminal S5, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S5.",
      "Correctly set the MFDI."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF5 (000B), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EF6",
     "codes": [
      "EF6"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S6)",
     "meaning": "",
     "causes": [
      "MFDI terminal S6 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-06 = 2C to 2F] is set to MFDI terminal S6, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S6.",
      "Correctly set the MFDI."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF6 (000C), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EF7",
     "codes": [
      "EF7"
     ],
     "kind": "Alarm",
     "name": "External Fault (Terminal S7)",
     "meaning": "",
     "causes": [
      "MFDI terminal S7 caused an external fault through an external device.",
      "The wiring is incorrect.",
      "External Fault [H1-07 = 2C to 2F] is set to MFDI terminal S7, but the terminal is not in use."
     ],
     "checks": [
      "1. Find the device that caused the external fault and remove the cause.",
      "2. Clear the external fault input in the MFDI.",
      "Correctly connect the signal line to MFDI terminal S7.",
      "Correctly set the MFDI."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EF7 (000D), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EOF",
     "codes": [
      "EOF"
     ],
     "kind": "Alarm",
     "name": "Emergency Override FWD",
     "meaning": "",
     "causes": [
      "The digital input terminal set to H1-xx = AF [MFDI Function Selection = Emergency Override FWD] activated."
     ],
     "checks": [
      "When the emergency condition is gone, deactivate the digital input set to Emergency Override FWD."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EOF (0067), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EOR",
     "codes": [
      "EOR"
     ],
     "kind": "Alarm",
     "name": "Emergency Override REV",
     "meaning": "",
     "causes": [
      "The digital input terminal set to H1-xx = B0 [MFDI Function Selection = Emergency Override REV] activated."
     ],
     "checks": [
      "When the emergency condition is gone, deactivate the digital input set to Emergency Override REV."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EOR (0068), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "EP24v",
     "codes": [
      "EP24v"
     ],
     "kind": "Alarm",
     "name": "External Power 24V Supply",
     "meaning": "",
     "causes": [
      "The voltage of the main circuit power supply decreased, and the 24 V power supply is supplying power to the drive."
     ],
     "checks": [
      "Examine the main circuit power supply.",
      "Turn ON the main circuit power supply to run the drive."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: EP24v (0081), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "FDBKL",
     "codes": [
      "FDBKL"
     ],
     "kind": "Alarm",
     "name": "Feedback Loss Wire Break",
     "meaning": "",
     "causes": [
      "The analog input from the terminal set to H3-xx = B [MFAI Function Selection = PID Feedback ] is more than 21 mA or less than 3 mA for longer than 1 s in these conditions:",
      "b5-82 = 1 [Feedback Loss 4～20mA Detect Sel = Alarm Only]",
      "b5-01 ≠ 0 [PID Mode Setting ≠ Disabled]",
      "H3-01 or H3-09 = 2 [Terminal A1/A2 Signal Level Selection = 4 to 20 mA]"
     ],
     "checks": [
      "Make sure that you install the PID feedback source and it operates correctly."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: FDBKL (0094), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "FLGT",
     "codes": [
      "FLGT"
     ],
     "kind": "Alarm",
     "name": "Feedback Loss, Go To Freq b5-83",
     "meaning": "",
     "causes": [
      "The analog input from the terminal set to H3-xx = B [MFAI Function Selection = PID Feedback ] is more than 21 mA or less than 3 mA for longer than 1 s in these conditions:",
      "b5-82 = 3 [Feedback Loss 4～20mA Detect Sel = Run At b5-83]",
      "b5-01 ≠ 0 [PID Mode Setting ≠ Disabled]",
      "H3-01 or H3-09 = 2 [Terminal A1/A2 Signal Level Selection = 4 to 20 mA]"
     ],
     "checks": [
      "Make sure that you install the PID feedback source and it operates correctly."
     ],
     "page": 97,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: FLGT (0095), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 105."
    },
    {
     "code": "FIRE_ST",
     "codes": [
      "FIRE_ST"
     ],
     "kind": "Alarm",
     "name": "Fire Stat Open",
     "meaning": "",
     "causes": [
      "The bypass detected a Fire Stat condition."
     ],
     "checks": [
      "Check the digital input programmed for Fire Stat Switch (Z2-0x = 38).",
      "Check the connected device for continuity.",
      "Check Bypass Digital Input Invert Settings in Z2-09 to Z2-16."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: FIRE_ST (00CA), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "FREEZ_ST",
     "codes": [
      "FREEZ_ST"
     ],
     "kind": "Alarm",
     "name": "Freeze Stat Open",
     "meaning": "",
     "causes": [
      "The bypass detected a Freeze Stat condition."
     ],
     "checks": [
      "Check the digital input programmed for Freeze Stat Switch (Z2-0x = 39).",
      "Check the connected device for continuity.",
      "Check Bypass Digital Input Invert Settings in Z2-09 to Z2-16."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: FREEZ_ST (00CB), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "FR<MS",
     "codes": [
      "FR<MS"
     ],
     "kind": "Alarm",
     "name": "Freq Ref < Minimum Speed (Y1-06)",
     "meaning": "",
     "causes": [
      "The drive frequency reference setting is less than the value set in Y1-06 [Minimum Speed] in these conditions:",
      "The drive is not in PI Mode",
      "The drive is running",
      "Minimum Speed is enabled (Y1-06 > 0.00)",
      "Y1-06 > Y4-12 [Thrust Frequency]"
     ],
     "checks": [
      "Increase the frequency reference to a value more than Y1-06."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: FR<MS (009E), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "FR<TH",
     "codes": [
      "FR<TH"
     ],
     "kind": "Alarm",
     "name": "Freq. Reference < Thrust (Y4-12)",
     "meaning": "",
     "causes": [
      "The drive frequency reference setting is less than the value set in Y4-12 [Thrust Frequency] in these conditions:",
      "The drive is not in PI Mode",
      "The drive is running",
      "Thrust is enabled (Y4-11 [Thrust Acceleration Time] > 0.00 and Y4-12 > Y1-06 [Minimum Speed])"
     ],
     "checks": [
      "Increase the frequency reference to a value more than Y4-12."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: FR<TH (009F), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "HCA",
     "codes": [
      "HCA"
     ],
     "kind": "Alarm",
     "name": "High Current Alarm",
     "meaning": "",
     "causes": [
      "The load is too heavy.",
      "The acceleration time is too short.",
      "The drive is trying to operate a specialized motor or a motor that is larger than the maximum applicable motor output of the drive.",
      "The current level temporarily increased because of speed search after a momentary power loss or while trying to Auto Restart."
     ],
     "checks": [
      "Decrease the load for applications with repetitive starts and stops.",
      "Replace the drive with a larger capacity model.",
      "Calculate the torque necessary during acceleration related to the load inertia and the specified acceleration time.",
      "Increase the values set in C1-01 or C1-03 [Acceleration Times] until you get the necessary torque.",
      "Increase the values set in C2-01 to C2-04 [S-Curve Characteristics] until you get the necessary torque.",
      "Replace the drive with a larger capacity model.",
      "Examine the motor nameplate, the motor, and the drive to make sure that the drive rated current is larger than the motor rated current.",
      "Replace the drive with a larger capacity model.",
      "If speed search or Auto Restart cause an increase in current, the drive can temporarily show this alarm. The time that the drive shows the alarm is short. No more steps are necessary to clear the alarm."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: HCA (0034), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "HIAUX",
     "codes": [
      "HIAUX"
     ],
     "kind": "Alarm",
     "name": "High PI Aux Feedback Level",
     "meaning": "",
     "causes": [
      "PI Auxiliary Feedback is more than the level set in YF-12 [PI Aux Control High Level Detect] for the time set in YF-13 [PI Aux High Level Detection Time] in these conditions:",
      "The drive operates in AUTO Mode.",
      "The output frequency > 0."
     ],
     "checks": [
      "Decrease the PI Auxiliary Feedback level to less than YF-12.",
      "Set YF-12 and YF-13 correctly."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: HIAUX (0096), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "HIFB",
     "codes": [
      "HIFB"
     ],
     "kind": "Alarm",
     "name": "High Feedback Sensed",
     "meaning": "",
     "causes": [
      "The feedback level is more than the level set in Y1-11 [High Feedback Level]."
     ],
     "checks": [
      "Decrease the feedback level to less than Y1-11 - Y1-14 [Hysteresis Level].",
      "Set Y1-11 and Y1-12 correctly."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: HIFB (0097), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "INTLK",
     "codes": [
      "INTLK"
     ],
     "kind": "Alarm",
     "name": "BAS Interlock",
     "meaning": "",
     "causes": [
      "The digital input terminal set to H1-xx = B2 [MFDI Function Selection = BAS Interlock] deactivates."
     ],
     "checks": [
      "Make sure the cause of interlock."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: INTLK (0069), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "L24v",
     "codes": [
      "L24v"
     ],
     "kind": "Minor fault / alarm",
     "name": "Loss of External Power 24 Supply",
     "meaning": "",
     "causes": [
      "The voltage of the backup 24 V power supply has decreased. The main circuit power supply is operating correctly."
     ],
     "checks": [
      "Examine the external 24 V power supply for disconnected wires and wiring errors and repair the problems.",
      "Examine the external 24 V power supply for problems."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Listed in the Minor Faults/Alarms table, but not in Table 5.2. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "LCP",
     "codes": [
      "LCP"
     ],
     "kind": "Alarm",
     "name": "Low City Pressure",
     "meaning": "",
     "causes": [
      "Insufficient pressure is present on the inlet to the pump in these conditions:",
      "Y4-24 = 0 [Low City Alarm Text = Low City Pressure]",
      "The terminal set for Z2-0x =46 [Bypass MFDI Function Selection - Low City Pressure] activates"
     ],
     "checks": [
      "Examine the pressure switch contact for correct operation.",
      "Make sure that control wiring to drive terminal strip from pressure switch contact.",
      "Make sure that suction pressure is present with an isolated measuring device.",
      "Set Y4-22 [Low City On-Delay Time] and Y4-23 [Low City Off-Delay Time] correctly.",
      "Deactivate the digital input terminals set to Z2-0x =46 [Bypass MFDI Function Selection - Low City Pressure]."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LCP (00A7), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "LOAUX",
     "codes": [
      "LOAUX"
     ],
     "kind": "Alarm",
     "name": "Low PI Aux Feedback Level",
     "meaning": "",
     "causes": [
      "When the drive operates in AUTO Mode or HAND Mode, PI Auxiliary Feedback is less than the level set in YF-09 [PI Aux Control Low Lvl Detection] for the time set in YF-10 [PI Aux Control Low Lvl Det Time] and the drive is running."
     ],
     "checks": [
      "Increase the PI Auxiliary Feedback level more than YF-09.",
      "Set YF-09 and YF-10 correctly."
     ],
     "page": 98,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LOAUX (0099), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 106."
    },
    {
     "code": "LOFB",
     "codes": [
      "LOFB"
     ],
     "kind": "Alarm",
     "name": "Low Feedback Sensed",
     "meaning": "",
     "causes": [
      "The feedback level is less than the level set in Y1-08 [Low Feedback Level] for the time set in Y1-09 [Low Feedback Lvl Fault Dly Time]."
     ],
     "checks": [
      "Increase the feedback level to more than Y1-08 + Y1-14 [High Feedback Hysteresis Level].",
      "Set Y1-08 and Y1-09 correctly."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LOFB (009A), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LoG",
     "codes": [
      "LoG"
     ],
     "kind": "Alarm",
     "name": "Com Error / Abnormal SD Card",
     "meaning": "",
     "causes": [
      "There is not a micro SD card in the keypad.",
      "The drive is connected to USB.",
      "The number of log communication files is more than 1000.",
      "The micro SD card does not have available memory space.",
      "The line number data in a log communication file was changed.",
      "A communication error between the keypad and drive occurred during a log communication."
     ],
     "checks": [
      "Put a micro SD card in the keypad.",
      "Set o5-01 = 0 [Log Start/Stop Selection = OFF]."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LOP",
     "codes": [
      "LOP"
     ],
     "kind": "Alarm",
     "name": "Loss of Prime",
     "meaning": "",
     "causes": [
      "The pump load that measured based on the Y1-18 [Prime Loss Detection Method] setting is less than the level set in Y1-19 [Prime Loss Level] for the time set in Y1-20 [Prime Loss Time], and the output frequency is Y1-21 [Prime Loss Activation Freq] or more."
     ],
     "checks": [
      "Examine a dry well, air in the system, or no water in the system. Use preferred priming method suggested by the pump manufacturer to restart the pump.",
      "When there is resistance in the pump, allow the system to pump water again.",
      "Set Y1-18 to Y1-21 correctly."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LOP (009B), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LOW_SUCT",
     "codes": [
      "LOW_SUCT"
     ],
     "kind": "Alarm",
     "name": "Low Suction Detected",
     "meaning": "",
     "causes": [
      "The bypass detected a Low Suction condition."
     ],
     "checks": [
      "Check the digital input programmed for Low Suction Switch (Z2-0x = 42).",
      "Check the connected device for continuity.",
      "Check Bypass Digital Input Invert Settings in Z2-09 to Z2-16."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LOW_SUCT (00CE), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LSP",
     "codes": [
      "LSP"
     ],
     "kind": "Alarm",
     "name": "Low Suction Pressure",
     "meaning": "",
     "causes": [
      "An external input has indicated that an insufficient suction pressure condition exists in these conditions:",
      "Y4-24 = 1 [Low City Alarm Text = Low Suction Pressure]",
      "The terminal set for H1-xx = B8 or 1B8 [MFDI Function Selection = Low City Pressure or !Low City Pressure] activates"
     ],
     "checks": [
      "Examine the pressure switch contact for correct operation.",
      "Make sure that control wiring to drive terminal strip from pressure switch contact.",
      "Make sure that suction pressure is present with an isolated measuring device.",
      "Increase the system pressure.",
      "Set Y4-22 [Low City On-Delay Time] and Y4-23 [Low City Off-Delay Time] correctly.",
      "Deactivate the digital input terminals set to H1-xx = B8 or 1B8."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LSP (00A8), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LT-1",
     "codes": [
      "LT-1"
     ],
     "kind": "Alarm",
     "name": "Cooling Fan Maintenance Time",
     "meaning": "",
     "causes": [
      "The cooling fan is at 90% of its performance life estimate."
     ],
     "checks": [
      "1. Replace the cooling fan.",
      "2. Set o4-03 = 0 [Fan Operation Time Setting = 0 h] to reset the cooling fan operation time."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LT-1 (0035), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LT-2",
     "codes": [
      "LT-2"
     ],
     "kind": "Alarm",
     "name": "Capacitor Maintenance Time",
     "meaning": "",
     "causes": [
      "The capacitors for the main circuit and control circuit are at 90% of their performance life estimate."
     ],
     "checks": [
      "Replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LT-2 (0036), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LT-3",
     "codes": [
      "LT-3"
     ],
     "kind": "Alarm",
     "name": "SoftChargeBypassRelay MainteTime",
     "meaning": "",
     "causes": [
      "The soft charge bypass relay is at 90% of its performance life estimate."
     ],
     "checks": [
      "Replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LT-3 (0043), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LT-4",
     "codes": [
      "LT-4"
     ],
     "kind": "Alarm",
     "name": "IGBT Maintenance Time (50%)",
     "meaning": "",
     "causes": [
      "The IGBT is at 50% of its performance life estimate."
     ],
     "checks": [
      "Check the load, carrier frequency, and output frequency."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LT-4 (0044), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "LWT",
     "codes": [
      "LWT"
     ],
     "kind": "Alarm",
     "name": "Low Water In Tank",
     "meaning": "",
     "causes": [
      "An external input has indicated that the water level in the tank is too low in these conditions:",
      "Y4-24 = 2 [Low City Alarm Text = Low Water in Tank]",
      "The terminal set for H1-xx = B8 or 1B8 [MFDI Function Selection = Low City Pressure or !Low City Pressure] activates"
     ],
     "checks": [
      "Examine the pressure switch contact for correct operation.",
      "Make sure that control wiring to drive terminal strip from pressure switch contact.",
      "Make sure that suction pressure is present with an isolated measuring device.",
      "Increase the water level.",
      "Set Y4-22 [Low City On-Delay Time] and Y4-23 [Low City Off-Delay Time] correctly.",
      "Deactivate the digital input terminals set to H1-xx = B8 or 1B8."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: LWT (00A9), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "NMS",
     "codes": [
      "NMS"
     ],
     "kind": "Alarm",
     "name": "Setpoint Not Met",
     "meaning": "",
     "causes": [
      "The feedback deviates from the setpoint at a level more than Y1-15 [Maximum Setpoint Difference] for the time set in Y1-16 [Not Maintaining Setpoint Time]."
     ],
     "checks": [
      "Examine for a blocked impeller, over cycling, or broken pipe.",
      "Set Y1-15 and Y1-16 correctly."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: NMS (009C), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "OD",
     "codes": [
      "OD"
     ],
     "kind": "Alarm",
     "name": "Output Disconnect",
     "meaning": "",
     "causes": [
      "The output circuit between the drive and the motor is open, and the drive output current is less than 5% of E2-01 [Motor Rated Current (FLA)]."
     ],
     "checks": [
      "Close the disconnected output circuit between the drive and the motor.",
      "If you do not use a motor disconnect, set Y4-42 = 0 [Disabled]."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: OD (009D), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "oH",
     "codes": [
      "oH"
     ],
     "kind": "Alarm",
     "name": "Heatsink Overheat",
     "meaning": "",
     "causes": [
      "The ambient temperature is high and the heatsink temperature is more than the L8-02 [Overheat Alarm Level].",
      "There is not sufficient airflow around the drive.",
      "The internal cooling fan or fans stopped."
     ],
     "checks": [
      "Measure the ambient temperature.",
      "Increase the airflow around the drive.",
      "Install a cooling device (cooling fan or air conditioner) to decrease the ambient temperature.",
      "Remove objects near the drive that are producing too much heat.",
      "Give the drive the correct installation space as shown in the manual.",
      "Make sure that there is sufficient circulation around the control panel.",
      "Examine the drive for dust or other unwanted materials that could clog the cooling fan.",
      "Remove unwanted materials that prevent air circulation.",
      "1. Replace the cooling fan.",
      "2. Set o4-03 = 0 [Fan Operation Time Setting = 0 h] to reset the cooling fan operation time."
     ],
     "page": 99,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: oH (0003), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 107."
    },
    {
     "code": "oH2",
     "codes": [
      "oH2"
     ],
     "kind": "Alarm",
     "name": "External Overheat (H1-XX=B)",
     "meaning": "",
     "causes": [
      "An external device sent an oH2 alarm."
     ],
     "checks": [
      "1. Find the external device that output the overheat alarm.",
      "2. Remove the cause of the problem.",
      "3. Clear the Overheat Alarm (oH2) [H1-xx = B] in MFDI terminals S1 to S7."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: oH2 (0004), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "oH3",
     "codes": [
      "oH3"
     ],
     "kind": "Alarm",
     "name": "Motor Overheat (PTC Input)",
     "meaning": "",
     "causes": [
      "The thermistor wiring that detects motor temperature is defective.",
      "A fault occurred on the machine. Example: The machine is locked.",
      "The motor has overheated."
     ],
     "checks": [
      "Correct wiring errors.",
      "Examine the machine and remove the cause of the fault",
      "Check the load level, acceleration/deceleration time, and motor start/stop frequency (cycle time).",
      "Decrease the load.",
      "Increase the values set in C1-01 to C1-04 [Acceleration/Deceleration Times].",
      "Set E2-01 [Motor Rated Current (FLA)] correctly to the value specified by the motor nameplate.",
      "Make sure that the motor cooling system is operating correctly, and repair or replace it if it is damaged.",
      "Adjust E1-04 to E1-10 [V/f Pattern Parameters]. Decrease the values set in E1-08 [Mid Point A Voltage] and E1-10 [Minimum Output Voltage].",
      "Note: If the values set in E1-08 and E1-10 are too low, the overload tolerance will decrease at low speeds."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: oH3 (0022), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "oL3",
     "codes": [
      "oL3"
     ],
     "kind": "Alarm",
     "name": "Overtorque 1",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: The machine is locked.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-02 [Torque Detection Level 1] and L6-03 [Torque Detection Time 1] settings."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: oL3 (0005), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "oL4",
     "codes": [
      "oL4"
     ],
     "kind": "Alarm",
     "name": "Overtorque 2",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: The machine is locked.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-05 [Torque Detection Level 2] and L6-06 [Torque Detection Time 2] settings."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: oL4 (0006), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "ov",
     "codes": [
      "ov"
     ],
     "kind": "Alarm",
     "name": "DC Bus Overvoltage",
     "meaning": "",
     "causes": [
      "The drive output cable or motor is shorted to ground (the current short to ground is charging the main circuit capacitor of the drive through the power supply).",
      "The power supply voltage is too high.",
      "Electrical interference caused a drive malfunction."
     ],
     "checks": [
      "1. Examine the motor main circuit cable, terminals, and motor terminal box, and then remove ground faults.",
      "2. Re-energize the drive.",
      "Decrease the power supply voltage to align with the drive rated voltage.",
      "Examine the control circuit lines, main circuit lines, and ground wiring, and minimize the effects of noise.",
      "Find the source of the noise. If a magnetic contactor is the source, use Surge Protective Device if necessary.",
      "Set L5-01 ≠ 0 [Number of Auto-Restart Attempts ≠ 0 times]."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: ov (0002), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "ovEr",
     "codes": [
      "ovEr"
     ],
     "kind": "Not an alarm.",
     "name": "Too Many Parameters Changed",
     "meaning": "",
     "causes": [
      "You tried to change more than 150 parameters."
     ],
     "checks": [
      "Make sure that parameters that do not have an effect on drive operation are at their default settings.",
      "Note: You can change 150 parameters maximum.",
      "If you change parameters that have dependencies, the drive can detect ovEr when the number of changed parameters is fewer than 150."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: ALM LED: -, Type: Not an alarm.. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "OV_PRESS",
     "codes": [
      "OV_PRESS"
     ],
     "kind": "Alarm",
     "name": "Over Pressure Detected",
     "meaning": "",
     "causes": [
      "The bypass detected an Over Pressure condition."
     ],
     "checks": [
      "Check the digital input programmed for Over Pressure Switch (Z2-0x = 41).",
      "Check the connected device for continuity.",
      "Check Bypass Digital Input Invert Settings in Z2-09 to Z2-16."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: OV_PRESS (00CD), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "PA1",
     "codes": [
      "PA1"
     ],
     "kind": "Alarm",
     "name": "PLC Error 1",
     "meaning": "",
     "causes": [
      "The network speed on one port does not align with the network speed on the other port."
     ],
     "checks": [
      "Make sure that the network speeds on both ports are the same."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: PA1 (003F), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "PASS",
     "codes": [
      "PASS"
     ],
     "kind": "Not an alarm.",
     "name": "Serial Communication Test",
     "meaning": "",
     "causes": [
      "The serial communications test is complete."
     ],
     "checks": [
      "The PASS display will turn off after communications test mode is cleared."
     ],
     "page": 100,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: ALM LED: Flashing, Type: Not an alarm.. Enclosed Bypass manual TOEPYAIH6B03: page 108."
    },
    {
     "code": "PF",
     "codes": [
      "PF"
     ],
     "kind": "Alarm",
     "name": "Input Phase Loss",
     "meaning": "",
     "causes": [
      "There is a phase loss in the drive input power.",
      "Loose wiring in the input power terminals.",
      "The drive input power voltage is changing too much.",
      "Unsatisfactory balance between voltage phases.",
      "The main circuit capacitors are unserviceable."
     ],
     "checks": [
      "Correct errors with the wiring for main circuit drive input power.",
      "Tighten the terminal screws to the correct tightening torque.",
      "Examine the input power for problems.",
      "Make the drive input power stable.",
      "Examine the input power for problems.",
      "Make the drive input power stable.",
      "If the input power supply is good, examine the magnetic contactor on the main circuit side for problems.",
      "Examine the capacitor maintenance time in monitor U4-05 [CapacitorMaintenance].",
      "If U4-05 is more than 90%, replace the capacitor. Contact Yaskawa or your nearest sales representative for more information.",
      "Examine the input power for problems.",
      "Re-energize the drive.",
      "If the alarm stays, replace the circuit board or the drive. Contact Yaskawa or your nearest sales representative for more information."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: PF (0047), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "SAFE",
     "codes": [
      "SAFE"
     ],
     "kind": "Alarm",
     "name": "Safety Open",
     "meaning": "",
     "causes": [
      "The bypass detected a Open Safety condition."
     ],
     "checks": [
      "Check the digital input programmed for Run Enable - Safety (NC) Z2-0x = 22.",
      "Check the connected device for continuity.",
      "Check the Bypass Digital Input Invert settings in Z2-09 to Z2-16."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: SAFE (00C9), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "SE",
     "codes": [
      "SE"
     ],
     "kind": "Alarm",
     "name": "Modbus Test Mode Error",
     "meaning": "",
     "causes": [
      "Serial Hardware communications self-diagnostics [Z2-xx = 45] was done while the drive was running."
     ],
     "checks": [
      "Stop the drive and do MEMOBUS/Modbus communications self-diagnostics."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: SE (0020), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "SMK_ALRM",
     "codes": [
      "SMK_ALRM"
     ],
     "kind": "Alarm",
     "name": "Smoke Alarm Active",
     "meaning": "",
     "causes": [
      "The bypass detected a Smoke Alarm condition."
     ],
     "checks": [
      "Check the digital input programmed for Smoke Alarm (Z2-0x = 40).",
      "Check the connected device for continuity.",
      "Check Bypass Digital Input Invert Settings in Z2-09 to Z2-16."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: SMK_ALRM (00CC), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "STo",
     "codes": [
      "STo"
     ],
     "kind": "Alarm",
     "name": "Safe Torque OFF",
     "meaning": "",
     "causes": [
      "Safe Disable inputs H1-HC and H2-HC are open.",
      "There is internal damage to the two Safe Disable channels."
     ],
     "checks": [
      "Make sure that the Safe Disable signal is input from an external source to terminal H1-HC and H2-HC.",
      "When the Safe Disable function is not in use, use a jumper to connect terminals H1-HC and H2-HC.",
      "Replace the board or the drive. Contact Yaskawa or your nearest sales representative to replace the board."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: STo (003C), ALM LED: -, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "SToF",
     "codes": [
      "SToF"
     ],
     "kind": "Alarm",
     "name": "Safe Torque OFF Hardware",
     "meaning": "",
     "causes": [
      "One of the two terminals H1-HC or H2-HC received the Safe Disable input signal.",
      "The Safe Disable input signal is wired incorrectly.",
      "There is internal damage to one Safe Disable channel."
     ],
     "checks": [
      "Make sure that the Safe Disable signal is input from an external source to terminals H1-HC or H2-HC.",
      "When the Safe Disable function is not in use, use a jumper to connect terminals H1-HC and H2-HC.",
      "Replace the board or the drive. Contact Yaskawa or your nearest sales representative to replace the board."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: SToF (003B), ALM LED: Flashing, Type: Alarm. Table 5.2 names it \"Safe Torque OFF\". Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "TiM",
     "codes": [
      "TiM"
     ],
     "kind": "Alarm",
     "name": "Keypad Time Not Set",
     "meaning": "",
     "causes": [
      "There is a battery in the keypad, but you have not set the date and time."
     ],
     "checks": [
      "Use the keypad to set the date and time."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: TiM (0089), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "TrPC",
     "codes": [
      "TrPC"
     ],
     "kind": "Alarm",
     "name": "IGBT Maintenance Time (90%)",
     "meaning": "",
     "causes": [
      "The IGBT is at 90% of its performance life estimate."
     ],
     "checks": [
      "Replace the IGBT or the drive. For more information, contact Yaskawa or your nearest sales representative."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: TrPC (0042), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "UL3",
     "codes": [
      "UL3"
     ],
     "kind": "Alarm",
     "name": "Undertorque Detection 1",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: There is a broken pulley belt.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-02 [Torque Detection Level 1] and L6-03 [Torque Detection Time 1] settings."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: UL3 (001E), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "UL4",
     "codes": [
      "UL4"
     ],
     "kind": "Alarm",
     "name": "Undertorque Detection 2",
     "meaning": "",
     "causes": [
      "A fault occurred on the machine. Example: There is a broken pulley belt.",
      "The parameters are incorrect for the load."
     ],
     "checks": [
      "Examine the machine and remove the cause of the fault.",
      "Adjust L6-05 [Torque Detection Level 2] and L6-06 [Torque Detection Time 2] settings."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: UL4 (001F), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "UL6",
     "codes": [
      "UL6"
     ],
     "kind": "Alarm",
     "name": "Underload or Belt Break Detected",
     "meaning": "",
     "causes": [
      "The output current decreased less than the motor underload curve set in L6-14 [Motor Underload Level @ Min Freq] for longer than the time set in L6-03 [Torque Detection Time 1].",
      "The belt has broken disconnecting the motor from the load."
     ],
     "checks": [
      "Examine parameters L6-13 [Motor Underload Curve Select] and L6-14."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: UL6 (004E), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "Uv",
     "codes": [
      "Uv"
     ],
     "kind": "Alarm",
     "name": "Undervoltage",
     "meaning": "",
     "causes": [
      "The drive input power voltage is changing too much.",
      "There is a phase loss in the drive input power.",
      "There is loose wiring in the drive input power terminals.",
      "There was a loss of power.",
      "The main circuit capacitors have become unserviceable.",
      "The drive input power transformer is too small and voltage drops when the power is switched on."
     ],
     "checks": [
      "Examine the input power for problems.",
      "Make the drive input power stable.",
      "If the input power supply is good, examine the magnetic contactor on the main circuit side for problems.",
      "Correct errors with the wiring for main circuit drive input power.",
      "Tighten the terminal screws to the correct tightening torque.",
      "Use a better power supply.",
      "Examine the capacitor maintenance time in monitor U4-05 [CapacitorMaintenance]. If U4-05 is more than 90%, replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative.",
      "Check for an alarm when a molded-case circuit breaker, Leakage Breaker (ELCB or GFCI) (with overcurrent protective function), or magnetic contactor is ON.",
      "Check the capacity of the drive power supply transformer."
     ],
     "page": 101,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: Uv (0001), ALM LED: Flashing, Type: Alarm. Table 5.2 names it \"DC Bus Undervoltage\". Enclosed Bypass manual TOEPYAIH6B03: page 109."
    },
    {
     "code": "VBRATION",
     "codes": [
      "VBRATION"
     ],
     "kind": "Alarm",
     "name": "Vibration Detected",
     "meaning": "",
     "causes": [
      "The bypass detected a Vibration condition."
     ],
     "checks": [
      "Check the digital input programmed for Vibration Switch (Z2-0x = 43).",
      "Check the connected device for continuity.",
      "Check Bypass Digital Input Invert Settings in Z2-09 to Z2-16."
     ],
     "page": 102,
     "section": "Minor Faults/Alarms",
     "note": "Table 5.2: VBRATION (00CF), ALM LED: Flashing, Type: Alarm. Enclosed Bypass manual TOEPYAIH6B03: page 110."
    },
    {
     "code": "oPE01",
     "codes": [
      "oPE01"
     ],
     "kind": "Parameter Setting Error",
     "name": "Drive Capacity Setting Error",
     "meaning": "",
     "causes": [
      "The value set in o2-04 [Drive Model (KVA) Selection] does not agree with the drive model."
     ],
     "checks": [
      "Consult Yaskawa technical support."
     ],
     "page": 102,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Table 5.2 names it \"Drive Capacity Setting Fault\". Enclosed Bypass manual TOEPYAIH6B03: page 110."
    },
    {
     "code": "oPE02",
     "codes": [
      "oPE02"
     ],
     "kind": "Parameter Setting Error",
     "name": "Parameter Range Setting Error",
     "meaning": "",
     "causes": [
      "Parameters settings are not in the applicable setting range.",
      "You set E2-01 ≤ E2-03 [Motor Rated Current (FLA) ≤ Motor No-Load Current].",
      "You set S3-09 < S3-10 [PI2 Control Output Upper Limit < PI2 Control Output Lower Limit].",
      "You set S3-13 > S3-15 [PI2 Control Low Feedback Lvl > PI2 Control High Feedback Lvl]."
     ],
     "checks": [
      "1. Push to show U1-18 [oPE Fault Parameter], and find parameters that are not in the applicable setting range.",
      "2. Correct the parameter settings.",
      "Note: If more than one error occurs at the same time, other oPExx errors have priority over oPE02.",
      "Make sure that E2-01 > E2-03.",
      "Note: If it is necessary to set E2-01 < E2-03, first lower the value set in E2-03, and then set E2-01.",
      "Make sure that S3-09 > S3-10 at all times.",
      "Make sure that S3-13 < S3-15 at all times."
     ],
     "page": 102,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 110."
    },
    {
     "code": "oPE03",
     "codes": [
      "oPE03"
     ],
     "kind": "Parameter Setting Error",
     "name": "Multi-Function Input Setting Err",
     "meaning": "",
     "causes": [
      "The settings for these parameters do not agree:",
      "Z2-01 to Z2-08 [Digital Input 1 Function (TB2-1) to Digital Input 8 Function (TB2-8)]",
      "H1-01 to H1-07 [Terminals S1 to S7 Function Selection]",
      "The settings for the bypass MFDIs Z2-01 to Z2-08 overlap and/or the setting for the drive MFDIs H1-01 to H1-07 overlap",
      "Note: This does not include H1-xx = 20 to 2F [MFDI Function Selection = External Fault].",
      "A minimum of two of these MFDI combinations are set to Digital Inputs (H1-xx and H7-01 to H7-04) at the same time:",
      "Setting value 1E [Reference Sample Hold]",
      "Setting values 44 to 46 [Add Offset Frequency 1 to 3 (d7-01 to d7-03)]",
      "These commands are set in Digital Inputs (H1-xx and H7-01 to H7-04) at the same time:",
      "Setting values 61 [Speed Search from Fmax] and 62 [Speed Search from Fref]",
      "These groups of MFDI functions are not set to Digital Inputs (H1-xx and H7-01 to H7-04) at the same time:",
      "Setting values 3E [PID Setpoint Selection 1] and 3F [PID Setpoint Selection 2]",
      "Setting values 83 [Dedicated Multi-Setpoint YA-02], 84 [Dedicated Multi-Setpoint YA-03], and 85 [Dedicated Multi-Setpoint YA-04]",
      "Settings for N.C. and N.O. input [H1-xx] for these functions were selected at the same time:",
      "Setting value 15 [Fast Stop (N.O.)]",
      "Setting value 17 [Fast Stop (N.C.)]",
      "These MFDI functions are set at the same time:",
      "H1-xx = 6A [Drive Enable]",
      "H1-xx = 70 [Drive Enable 2]",
      "These parameters are set at the same time:",
      "H1-xx = 62 [Speed Search from Fref]",
      "H5-22 = 1 [Speed Search from MODBUS = Enabled]",
      "Parameter S3-01 ≠ 0 [PI2 Control Enable Selection ≠ Disabled] and MFDI set for H1-xx = AD [Select PI2 Control PI Parameters] is ON or MFDI set for H1-xx = 1AD [!Select PI2 Control PI Parameters] is OFF."
     ],
     "checks": [
      "Correct the parameter settings.",
      "Check the settings and make sure that you did not program two or more MFDIs to the same value.",
      "Remove the function settings that are not in use.",
      "Remove the function settings that are not in use.",
      "Set the MFDI groups correctly.",
      "Remove one of the function settings.",
      "Remove one of the function settings.",
      "Remove one of the function settings.",
      "Set S3-01 = 0 to use H1-xx = AD or 1AD for the adjustments of S3-06 [PI2 Control Proportional Gain] and S3-07 [PI2 Control Integral Time] instead of the primary PI controller Proportional and Integral adjustments.",
      "When PI2 Control is necessary, remove the MFDI function setting."
     ],
     "page": 102,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 110."
    },
    {
     "code": "oPE05",
     "codes": [
      "oPE05"
     ],
     "kind": "Parameter Setting Error",
     "name": "Run Cmd/Freq Ref Source Sel Err",
     "meaning": "",
     "causes": [
      "There is an option card installed on the drive.",
      "The setting to assign the Run command or frequency reference to an option card is incorrect.",
      "Z1-39 = 3 [Drive/Bypass Source Select = Option PCB] is set, but there is no option card connected.",
      "b1-01 = 3 [Frequency Reference Selection 1 = Option PCB] is set, but there is no option card connected.",
      "b1-02 = 3 [Run Command Selection 1 = Option PCB] is set, but there is no option card connected."
     ],
     "checks": [
      "Remove the option card from the drive. If it is compatible, install the option card on the bypass control board.",
      "Correct the parameter settings.",
      "Connect an option card."
     ],
     "page": 103,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 111."
    },
    {
     "code": "oPE07",
     "codes": [
      "oPE07"
     ],
     "kind": "Parameter Setting Error",
     "name": "Analog Input Selection Error",
     "meaning": "",
     "causes": [
      "The settings for H3-02 and H3-10 [MFAI Function Selection] and H7-30 [Virtual Analog Input Selection] overlap."
     ],
     "checks": [
      "Set H3-02, H3-10, and H7-30 correctly to prevent overlap.",
      "Note: It is possible to set these functions to multiple analog input terminals at the same time:",
      "Setting value 0 [Frequency Reference]",
      "Setting values F and 1F [Not Used]"
     ],
     "page": 103,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 111."
    },
    {
     "code": "oPE08",
     "codes": [
      "oPE08"
     ],
     "kind": "Parameter Setting Error",
     "name": "Parameter Selection Error",
     "meaning": "",
     "causes": [
      "You set these parameters:",
      "S1-01 = 1 [Dynamic Noise Control = Enabled]",
      "Y4-42 ≠ 0 [Output Disconnect Detection Sel ≠ Disabled]",
      "You set L6-02 [Torque Detection Level 1] < L6-14 [Motor Underload Level @ Min Freq]."
     ],
     "checks": [
      "Set S1-01 = 0 or Y4-42 = 0.",
      "Set parameters to be L6-02 ≥ L6-14."
     ],
     "page": 103,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 111."
    },
    {
     "code": "oPE09",
     "codes": [
      "oPE09"
     ],
     "kind": "Parameter Setting Error",
     "name": "PID Control Selection Fault",
     "meaning": "",
     "causes": [
      "These parameters are set at the same time:",
      "b5-01 = 1",
      "b5-11 = 1 [PID Output Reverse Selection = Negative Output Accepted]",
      "And one of these parameters is set:",
      "d2-02 ≠ 0.0 [Frequency Reference Lower Limit ≠ 0.0%]",
      "Y1-06 ≠ 0.0 [Minimum Speed ≠ 0.0%]",
      "Y4-12 ≠ 0.0 [Thrust Frequency ≠ 0.0%]",
      "YF-01≠ 0 [PI Aux Control Selection ≠ Disabled]",
      "Parameter b5-01 = 3 and one of these parameters is set at the same time:",
      "d2-02 ≠ 0.0",
      "Y1-06 ≠ 0.0",
      "Y4-12 ≠ 0.0",
      "YF-01≠ 0"
     ],
     "checks": [
      "Correct the parameter settings.",
      "Correct the parameter settings."
     ],
     "page": 103,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 111."
    },
    {
     "code": "oPE10",
     "codes": [
      "oPE10"
     ],
     "kind": "Parameter Setting Error",
     "name": "V/f Data Setting Error",
     "meaning": "",
     "causes": [
      "The parameters that set the V/f pattern do not satisfy these conditions:",
      "E1-09 ≤ E1-07 < E1-06 ≤ E1-11 ≤ E1-04 [Minimum Output Frequency ≤ Mid Point A Frequency < Base Frequency ≤ Mid Point B Frequency ≤ Maximum Output Frequency]"
     ],
     "checks": [
      "Set the parameters correctly to satisfy the conditions."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "oPE11",
     "codes": [
      "oPE11"
     ],
     "kind": "Parameter Setting Error",
     "name": "Carrier Frequency Setting Error",
     "meaning": "",
     "causes": [
      "These parameters are set at the same time:",
      "C6-05 > 6 [Carrier Freq Proportional Gain > 6]",
      "C6-04 > C6-03 [Carrier Frequency Lower Limit > Carrier Frequency Upper Limit]",
      "Note: When C6-05 < 7, C6-04 becomes disabled. C6-03 stays active.",
      "C6-02 to C6-05 settings are not in the applicable setting range."
     ],
     "checks": [
      "Set C6-02 to C6-05 correctly."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "oPE16",
     "codes": [
      "oPE16"
     ],
     "kind": "Parameter Setting Error",
     "name": "Energy Saving Constants Error",
     "meaning": "",
     "causes": [
      "These parameters are set at the same time:",
      "b8-01 = 1 [Energy Saving Control Selection = Enabled]",
      "S1-01 = 1 [Dynamic Noise Control = Enabled]"
     ],
     "checks": [
      "Disable Energy Saving Control or Dynamic Noise Control."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "oPE20",
     "codes": [
      "oPE20"
     ],
     "kind": "Parameter Setting Error",
     "name": "No Motor Overload Set",
     "meaning": "",
     "causes": [
      "L1-01 = 0 [Motor Overload (oL1) Protection = Disabled] and Z2-0x ≠ 29 or 30 [Digital Input x Function (TB2-x) ≠ External Overload Motor 1 (NC) or External Overload Motor 1 (NC)]."
     ],
     "checks": [
      "Set L1-01 = 1 [Motor Overload (oL1) Protection = Enabled].",
      "Set one digital input to motor overload Z2-0x = 29 or 30 and connect a thermal motor overload relay to that input."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "oPE29",
     "codes": [
      "oPE29"
     ],
     "kind": "Parameter Setting Error",
     "name": "Baud Rate Setting Error",
     "meaning": "",
     "causes": [
      "The baud rate setting [H5-02] does not align with the currently selected protocol [H5-08].",
      "One of these contradictory settings is true:",
      "H5-08 = 1 and H5-02 ≠3 [Communication Protocol Selection = Metasys/N2 and Communication Speed Selection ≠ 9600 bps]",
      "H5-08 = 2 and H5-02 ≠ 2, 3 [Communication Protocol Selection = Apogee/P1 and Communication Speed Selection ≠ 4800 bps, 9600 bps]",
      "H5-08 = 3 and H5-02 ≠ 3, 4, 5, 7 [Communication Protocol Selection = BACnet and Communication Speed Selection ≠ 9600 bps, 19.2 kbps, 38.4 kbps, 76.8 kbps]"
     ],
     "checks": [
      "Correct the parameter settings."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "oPE34",
     "codes": [
      "oPE34"
     ],
     "kind": "Parameter Setting Error",
     "name": "HAND/OFF/AUTO Input Setting",
     "meaning": "",
     "causes": [
      "Parameter b1-02 = 7 to 9 and only HAND or AUTO MFDI [Z2-0x = 31 or 32] is programmed.",
      "Parameter b1-02 = 1 to 3 and the AUTO MFDI [Z2-0x = 32] is programmed",
      "Parameter b1-02 = 0 and either HAND or AUTO MFDI [Z2-0x = 31 or 32] are programmed."
     ],
     "checks": [
      "Program HAND and AUTO MFDIs [Z2-0x = 31 and 32].",
      "Un-program HAND and AUTO MFDIs, so neither are selected.",
      "Un-program the AUTO MFDI.",
      "Un-program the HAND and AUTO MFDIs."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "oPE36",
     "codes": [
      "oPE36"
     ],
     "kind": "Parameter Setting Error",
     "name": "Bypass Energy Savings Setting Err",
     "meaning": "",
     "causes": [
      "These parameters are set at the same time:",
      "Z1-16 ≠ 0 [Energy Savings Mode ≠ Disabled]",
      "Y4-42 ≠ 0 [Output Disconnect Detection Sel ≠ Disabled]"
     ],
     "checks": [
      "Set Z1-16 or Y4-42 = 0."
     ],
     "page": 104,
     "section": "Parameter Setting Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: Parameter Setting Error. Enclosed Bypass manual TOEPYAIH6B03: page 112."
    },
    {
     "code": "End1",
     "codes": [
      "End1"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Excessive Rated Voltage Setting",
     "meaning": "",
     "causes": [
      "The torque reference was more than 20% during Auto-Tuning or the no-load current that was measured after Auto-Tuning is more than 80%."
     ],
     "checks": [
      "Make sure that the input motor nameplate data is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data.",
      "If you can uncouple the motor and load, remove the motor from the machine and do Rotational Auto-Tuning again.",
      "If you cannot uncouple the motor and load, use the results from Auto-Tuning."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "End2",
     "codes": [
      "End2"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Iron Core Saturation Coefficient",
     "meaning": "",
     "causes": [
      "The motor nameplate data entered during Auto-Tuning is incorrect."
     ],
     "checks": [
      "Make sure that the input motor nameplate data is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "End3",
     "codes": [
      "End3"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Rated Current Setting Alarm",
     "meaning": "",
     "causes": [
      "The rated current value is incorrect."
     ],
     "checks": [
      "Do Auto-Tuning again and set the correct rated current shown on the motor nameplate."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "End4",
     "codes": [
      "End4"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Adjusted Slip Calculation Error",
     "meaning": "",
     "causes": [
      "The Auto-Tuning results were not in the applicable parameter setting range.",
      "The motor rated slip that was measured after Stationary Auto-Tuning was 0.2 Hz or lower.",
      "The secondary resistor measurement results were not in the applicable range."
     ],
     "checks": [
      "Make sure the input motor nameplate data is correct.",
      "Do Rotational Auto-Tuning again and correctly set the motor nameplate data.",
      "If you cannot uncouple the motor and load, do Stationary Auto-Tuning 2."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "End5",
     "codes": [
      "End5"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Resistance Tuning Error",
     "meaning": "",
     "causes": [
      "The Auto-Tuning results of the Line-to-Line Resistance were not in the applicable range."
     ],
     "checks": [
      "Make sure that the input motor nameplate data is correct.",
      "Examine and repair damaged motor wiring."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "End6",
     "codes": [
      "End6"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Leakage Inductance Alarm",
     "meaning": "",
     "causes": [
      "The Auto-Tuning results were not in the applicable parameter setting range."
     ],
     "checks": [
      "Make sure that the input motor nameplate data is correct, and do Auto-Tuning again."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "End7",
     "codes": [
      "End7"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "No-Load Current Alarm",
     "meaning": "",
     "causes": [
      "The Auto-Tuning results of the motor no-load current value were not in the applicable range.",
      "Auto-Tuning results were less than 5% of the motor rated current."
     ],
     "checks": [
      "Examine and repair damaged motor wiring.",
      "Make sure that the input motor nameplate data is correct, and do Auto-Tuning again."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "Er-01",
     "codes": [
      "Er-01"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Motor Data Error",
     "meaning": "",
     "causes": [
      "The motor nameplate data entered during Auto-Tuning is incorrect.",
      "The combination of the motor rated power and motor rated current do not match.",
      "The combination of the motor rated current that was entered during Auto-Tuning and E2-03 [Motor No-Load Current] do not match.",
      "The combination of the setting values of Motor Base Frequency and Motor Base Speed do not match."
     ],
     "checks": [
      "Make sure that the motor nameplate data is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data.",
      "Examine the combination of drive capacity and motor output.",
      "Do Auto-Tuning again, and correctly set the motor rated power and motor rated current.",
      "Examine the motor rated current and the no-load current.",
      "Set E2-03 correctly.",
      "Do Auto-Tuning again, and correctly set the motor rated current.",
      "Do Auto-Tuning again, and correctly set the Motor Base Frequency and Motor Base Speed."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "Er-02",
     "codes": [
      "Er-02"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Drive in an Alarm State",
     "meaning": "",
     "causes": [
      "The motor nameplate data entered during Auto-Tuning is incorrect.",
      "You did Auto-Tuning while the drive had a minor fault or alarm.",
      "There is a defective motor cable or cable connection.",
      "The load is too large.",
      "The drive detected a minor fault during Auto-Tuning."
     ],
     "checks": [
      "Make sure that the motor nameplate data entered in Auto-Tuning is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data.",
      "Clear the minor fault or alarm and do Auto-Tuning again.",
      "Examine and repair motor wiring.",
      "Decrease the load.",
      "Examine the machine area to see if, for example, the motor shaft is locked.",
      "1. Stop Auto-Tuning.",
      "2. Examine the minor fault code and remove the cause of the problem.",
      "3. Do Auto-Tuning again."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "Er-03",
     "codes": [
      "Er-03"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "OFF Button was Pressed",
     "meaning": "",
     "causes": [
      "You pushed the OFF button during Auto-Tuning."
     ],
     "checks": [
      "Auto-Tuning did not complete correctly. Do Auto-Tuning again."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Table 5.2 names it \"STOP Button was Pressed\". Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "Er-04",
     "codes": [
      "Er-04"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Line-to-Line Resistance Error",
     "meaning": "",
     "causes": [
      "The Auto-Tuning results were not in the applicable parameter setting range.",
      "Auto-Tuning did not complete in a pre-set length of time.",
      "There is a defective motor cable or cable connection.",
      "The motor nameplate data entered during Auto-Tuning is incorrect."
     ],
     "checks": [
      "Examine and repair motor wiring.",
      "Disconnect the machine from the motor and do Rotational Auto-Tuning again.",
      "Make sure that the input motor nameplate data is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data."
     ],
     "page": 105,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 113."
    },
    {
     "code": "Er-05",
     "codes": [
      "Er-05"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "No-Load Current Error",
     "meaning": "",
     "causes": [
      "The Auto-Tuning results were not in the applicable parameter setting range.",
      "Auto-Tuning did not complete in a pre-set length of time.",
      "The motor nameplate data entered during Auto-Tuning is incorrect.",
      "Rotational Auto-Tuning was done with a load that was more than 30% of the rating connected to the motor."
     ],
     "checks": [
      "Examine and repair motor wiring.",
      "Disconnect the machine from the motor and do Rotational Auto-Tuning again.",
      "Make sure that the input motor nameplate data is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data.",
      "Disconnect the machine from the motor and do Rotational Auto-Tuning again.",
      "If you cannot uncouple the motor and load, make sure that the load is less than 30% of the motor rating. If a mechanical brake is installed in the motor, release the brake during Rotational Auto-Tuning."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "Er-08",
     "codes": [
      "Er-08"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Rated Slip Error",
     "meaning": "",
     "causes": [
      "The motor nameplate data entered during Auto-Tuning is incorrect.",
      "Auto-Tuning did not complete in a pre-set length of time.",
      "The Auto-Tuning results were not in the applicable parameter setting range.",
      "Rotational Auto-Tuning was done with a load that was more than 30% of the rating connected to the motor."
     ],
     "checks": [
      "Make sure that the input motor nameplate data is correct.",
      "Do Auto-Tuning again and correctly set the motor nameplate data.",
      "Examine and repair the motor wiring.",
      "If the motor and machine are connected during Rotational Auto-Tuning, decouple the motor from the machinery.",
      "Disconnect the machine from the motor and do Rotational Auto-Tuning again.",
      "If you cannot uncouple the motor and load, make sure that the load is less than 30% of the motor rating. If a mechanical brake is installed in the motor, release the brake during Rotational Auto-Tuning."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "Er-09",
     "codes": [
      "Er-09"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Acceleration Error",
     "meaning": "",
     "causes": [
      "The motor did not accelerate for the specified acceleration time.",
      "Rotational Auto-Tuning was done with a load that was more than 30% of the rating connected to the motor."
     ],
     "checks": [
      "1. Increase the value set in C1-01 [Acceleration Time 1].",
      "2. Disconnect the machine from the motor and do Rotational Auto-Tuning again.",
      "Disconnect the machine from the motor and do Rotational Auto-Tuning again.",
      "If you cannot uncouple the motor and load, make sure that the load is less than 30% of the motor rating. If a mechanical brake is installed in the motor, release the brake during Rotational Auto-Tuning."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "Er-12",
     "codes": [
      "Er-12"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Current Detection Error",
     "meaning": "",
     "causes": [
      "There is a phase loss in the wiring between the output terminal block (or motor overload) and the motor.",
      "The current exceeded the current rating of the drive.",
      "The output current is too low.",
      "You tried Auto-Tuning without a motor connected to the drive.",
      "There was a current detection signal error."
     ],
     "checks": [
      "Examine and repair wiring.",
      "Check the motor wiring for any short circuits between the wires.",
      "Check and turn ON any magnetic contactors used between motors.",
      "Replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative.",
      "Connect the motor and do Auto-Tuning.",
      "Replace the control board or the drive. For information about replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "Er-13",
     "codes": [
      "Er-13"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Leakage Inductance Error",
     "meaning": "",
     "causes": [
      "The motor rated current value is incorrect.",
      "The drive could not complete tuning for leakage inductance in fewer than 300 s."
     ],
     "checks": [
      "Correctly set the rated current indicated on the motor nameplate and do Auto-Tuning again.",
      "Examine and repair motor wiring."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "Er-18",
     "codes": [
      "Er-18"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "Back EMF Error",
     "meaning": "",
     "causes": [
      "The result of the induced voltage tuning was not in the applicable range."
     ],
     "checks": [
      "1. Make sure that the input motor nameplate data is correct.",
      "2. Do Auto-Tuning again and correctly set the motor nameplate data."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "Er-25",
     "codes": [
      "Er-25"
     ],
     "kind": "An Auto-Tuning Error",
     "name": "HighFreq Inject Param Tuning Err",
     "meaning": "",
     "causes": [
      "The motor data is incorrect."
     ],
     "checks": [
      "Do Stationary Auto-Tuning again.",
      "Note: If the drive detects Er-25 after you do Stationary Auto-Tuning, it is possible that the motor cannot use high frequency injection. For more information, contact Yaskawa or your nearest sales representative."
     ],
     "page": 106,
     "section": "Auto-Tuning Errors",
     "note": "Table 5.2: ALM LED: Flashing, Type: An Auto-Tuning Error. Enclosed Bypass manual TOEPYAIH6B03: page 114."
    },
    {
     "code": "CPyE",
     "codes": [
      "CPyE"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Error Writing Data",
     "meaning": "",
     "causes": [
      "Parameter restore did not end correctly."
     ],
     "checks": [
      "Restore the parameters."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "CSEr",
     "codes": [
      "CSEr"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Control Mode Mismatch",
     "meaning": "",
     "causes": [
      "The keypad is broken."
     ],
     "checks": [
      "Replace the keypad."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "dFPS",
     "codes": [
      "dFPS"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Drive Model Mismatch",
     "meaning": "",
     "causes": [
      "You tried to restore parameters to a different drive model than the one that you backed up."
     ],
     "checks": [
      "1. Examine the drive model that you used to back up the parameters.",
      "2. Restore the parameters."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "iFEr",
     "codes": [
      "iFEr"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Keypad Communication Error",
     "meaning": "",
     "causes": [
      "There was a communications error between the keypad and the drive."
     ],
     "checks": [
      "Examine the connector or cable connection."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Table 5.2 names it \"Communication Err\". Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "ndAT",
     "codes": [
      "ndAT"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Error Received Data",
     "meaning": "",
     "causes": [
      "The parameter settings for model and specifications (power supply voltage and capacity) are different between the keypad and the drive.",
      "The parameters are not stored in the keypad."
     ],
     "checks": [
      "1. Make sure that drive model and the value set in o2-04 [Drive Model (KVA) Selection] agree.",
      "2. Restore the parameters.",
      "1. Connect a keypad that has the correct parameters.",
      "2. Restore the parameters."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Table 5.2 names it \"Model,VolClass,Capacity Mismatch\". Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "rdEr",
     "codes": [
      "rdEr"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Error Reading Data",
     "meaning": "",
     "causes": [
      "You tried to back up the data when o3-02 = 0 [Copy Allowed Selection = Disabled]."
     ],
     "checks": [
      "Set o3-02 = 1 [Enabled] and back up again."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "vAEr",
     "codes": [
      "vAEr"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Voltage Class, Capacity Mismatch",
     "meaning": "",
     "causes": [
      "The power supply specifications or drive capacity parameter settings are different between the keypad and the drive."
     ],
     "checks": [
      "1. Make sure that drive model and the value set in o2-04 [Drive Model (KVA) Selection] agree.",
      "2. Restore the parameters."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Enclosed Bypass manual TOEPYAIH6B03: page 115."
    },
    {
     "code": "vFyE",
     "codes": [
      "vFyE"
     ],
     "kind": "Backup Function Runtime Error",
     "name": "Parameters do not Match",
     "meaning": "",
     "causes": [
      "The parameters that are backed up in the keypad and the parameters in the drive are not the same."
     ],
     "checks": [
      "1. Restore or backup the parameter again.",
      "2. Verify the parameters."
     ],
     "page": 107,
     "section": "Backup Function Operating Mode Display and Errors",
     "note": "Table 5.2: ALM LED: -, Type: Backup Function Runtime Error. Enclosed Bypass manual TOEPYAIH6B03: page 115."
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
