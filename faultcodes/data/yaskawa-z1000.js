/* Yaskawa Z1000 fault, alarm and error codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
   "id": "yaskawa-z1000",
   "brand": "Yaskawa",
   "family": "Z1000 HVAC drive",
   "label": "Yaskawa Z1000",
   "modelPrefixes": [
    "CIMRZU",
    "Z1000"
   ],
   "modelNote": "Model numbers start with CIMR-ZU.",
   "source": {
    "name": "Yaskawa AC Drive Z1000 User Manual, Manual No. TOEP C710616 45B",
    "url": "https://www.yaskawa.com.br/wp-content/uploads/2013/08/Manual_Ingl%C3%AAs_Z1000-Inversor-HVAC.pdf"
   },
   "codeNote": "Faults light the ALM LED steady. Minor faults and alarms make the ALM LED blink and the code flash.",
   "entries": [
    {
     "code": "bAT",
     "codes": [
      "bAT"
     ],
     "kind": "Fault",
     "name": "HOA Keypad Battery Voltage Low",
     "meaning": "",
     "checks": [
      "Replace the HOA keypad battery."
     ],
     "page": 197
    },
    {
     "code": "bUS",
     "codes": [
      "bUS"
     ],
     "kind": "Fault",
     "name": "Option Communication Error",
     "meaning": "The connection was lost after establishing initial communication. Only detected when the run command frequency reference is assigned to an option card.",
     "checks": [
      "Check for faulty wiring.",
      "Correct the wiring.",
      "Check for disconnected cables and short circuits and repair as needed.",
      "Check the various options available to minimize the effects of noise.",
      "Counteract noise in the control circuit, main circuit, and ground wiring.",
      "Ensure that other equipment such as switches or relays do not cause noise. Use surge absorbers if necessary.",
      "Use only recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Separate all communication wiring from drive power lines.",
      "Replace the option card if there are no problems with the wiring and the error continues to occur.",
      "The connector pins on the option card do not line up properly with the connector pins on the drive.",
      "Reinstall the option card."
     ],
     "page": 197
    },
    {
     "code": "CE",
     "codes": [
      "CE"
     ],
     "kind": "Fault",
     "name": "MEMOBUS/Modbus Communication Error",
     "meaning": "Control data was not received for the CE detection time set to H5-09.",
     "checks": [
      "Check for faulty wiring.",
      "Correct the wiring.",
      "Check for disconnected cables and short circuits and repair as needed.",
      "Check the various options available to minimize the effects of noise.",
      "Counteract noise in the control circuit, main circuit, and ground wiring.",
      "Use only recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Ensure that other equipment such as switches or relays do not cause noise. Use surge suppressors if required.",
      "Separate all communication wiring from drive power lines."
     ],
     "page": 197
    },
    {
     "code": "CoF",
     "codes": [
      "CoF"
     ],
     "kind": "Fault",
     "name": "Current Offset Fault",
     "meaning": "",
     "checks": [
      "Create a motor restart sequence that allows enough time for residual induction voltage to dissipate.",
      "Enable Speed Search at start (b3-01 = 1). Use the multi-function terminals to execute External Speed Search 1 and 2 (H1-oo = 61 or 62). Note: When using a PM motor, External Speed Searches 1 and 2 perform the same operation.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 197
    },
    {
     "code": "CPF00 / CPF01",
     "codes": [
      "CPF00",
      "CPF01"
     ],
     "kind": "Fault",
     "name": "Control Circuit Error",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board.",
      "Replace the operator."
     ],
     "page": 198
    },
    {
     "code": "CPF02",
     "codes": [
      "CPF02"
     ],
     "kind": "Fault",
     "name": "A/D Conversion Error",
     "meaning": "An A/D conversion error or control circuit error occurred.",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 198
    },
    {
     "code": "CPF03",
     "codes": [
      "CPF03"
     ],
     "kind": "Fault",
     "name": "Control Board Connection Error",
     "meaning": "Connection error between the control board and the drive",
     "checks": [
      "Turn off the power and check the connection between the control board and the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board.",
      "Check the various options available to minimize the effects of noise.",
      "Counteract noise in the control circuit, main circuit, and ground wiring.",
      "Use only recommended cables or other shielded line. Ground the shield on the controller side or the drive input power side.",
      "Ensure that other equipment such as switches or relays do not cause noise. Use surge suppressors if required.",
      "Separate all communication wiring from drive power lines."
     ],
     "page": 198
    },
    {
     "code": "CPF06",
     "codes": [
      "CPF06"
     ],
     "kind": "Fault",
     "name": "EEPROM Memory Data Error",
     "meaning": "Error in the data saved to EEPROM",
     "checks": [
      "Turn off the power and check the connection between the control board and the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board.",
      "Reinitialize the drive using parameter A1-03."
     ],
     "page": 198
    },
    {
     "code": "CPF07 / CPF08",
     "codes": [
      "CPF07",
      "CPF08"
     ],
     "kind": "Fault",
     "name": "Terminal Board Connection Error",
     "meaning": "",
     "checks": [
      "Turn off the power and check the connection between the control board and the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 198
    },
    {
     "code": "CPF20 / CPF21",
     "codes": [
      "CPF20",
      "CPF21"
     ],
     "kind": "Fault",
     "name": "Control Circuit Error",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 198
    },
    {
     "code": "CPF22",
     "codes": [
      "CPF22"
     ],
     "kind": "Fault",
     "name": "Hybrid IC Failure",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the power board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the power board."
     ],
     "page": 199
    },
    {
     "code": "CPF23",
     "codes": [
      "CPF23"
     ],
     "kind": "Fault",
     "name": "Control Board Connection Error",
     "meaning": "Connection error between the control board and the drive",
     "checks": [
      "Turn off the power and check the connection between the control board and the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 199
    },
    {
     "code": "CPF24",
     "codes": [
      "CPF24"
     ],
     "kind": "Fault",
     "name": "Drive Unit Signal Fault",
     "meaning": "The drive capacity cannot be detected correctly (drive capacity is checked when the drive is powered up).",
     "checks": [
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 199
    },
    {
     "code": "EF0",
     "codes": [
      "EF0"
     ],
     "kind": "Fault",
     "name": "Option Card External Fault",
     "meaning": "An external fault condition is present.",
     "checks": [
      "Remove the cause of the external fault.",
      "Remove the external fault input from the PLC.",
      "Check the PLC program and correct problems."
     ],
     "page": 199
    },
    {
     "code": "EF1",
     "codes": [
      "EF1"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S1)",
     "meaning": "External fault at multi-function input terminal S1.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "EF2",
     "codes": [
      "EF2"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S2)",
     "meaning": "External fault at multi-function input terminal S2.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "EF3",
     "codes": [
      "EF3"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S3)",
     "meaning": "External fault at multi-function input terminal S3.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "EF4",
     "codes": [
      "EF4"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S4)",
     "meaning": "External fault at multi-function input terminal S4.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "EF5",
     "codes": [
      "EF5"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S5)",
     "meaning": "External fault at multi-function input terminal S5.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "EF6",
     "codes": [
      "EF6"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S6)",
     "meaning": "External fault at multi-function input terminal S6.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "EF7",
     "codes": [
      "EF7"
     ],
     "kind": "Fault",
     "name": "External Fault (input terminal S7)",
     "meaning": "External fault at multi-function input terminal S7.",
     "checks": [
      "Remove the cause of the external fault and reset the fault.",
      "Properly connect the signal lines to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check for unused terminals set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 199
    },
    {
     "code": "Err",
     "codes": [
      "Err"
     ],
     "kind": "Fault",
     "name": "EEPROM Write Error",
     "meaning": "Data cannot be written to the EEPROM",
     "checks": [
      "Press “ENTER” on the HOA keypad.",
      "Correct the parameter setting.",
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 200
    },
    {
     "code": "FAn",
     "codes": [
      "FAn"
     ],
     "kind": "Fault",
     "name": "Internal Fan Fault",
     "meaning": "Fan or magnetic contactor failure",
     "checks": [
      "Cycle power to the drive.",
      "Check for fan operation.",
      "Verify the cumulative operation time of the fan with monitor U4-03, and verify the cumulative operation time of the fan maintenance timer with U4-04.",
      "If the cooling fan has exceeded its expected performance life or is damaged in any other way, follow the replacement instructions in the Peripheral Devices & Options chapter.",
      "Cycle power to the drive.",
      "If the fault continues to occur, replace the power board/gate drive board or the entire drive.",
      "Contact Yaskawa or a Yaskawa representative for instructions on replacing the power board/gate drive board."
     ],
     "page": 200
    },
    {
     "code": "Fn1",
     "codes": [
      "Fn1"
     ],
     "kind": "Fault",
     "name": "External Fan Fault",
     "meaning": "External fan failure",
     "checks": [
      "Cycle power to the drive.",
      "Check for fan operation.",
      "Verify the cumulative operation time of the fan with monitor U4-03, and verify the cumulative operation time of the fan maintenance timer with U4-04.",
      "If the cooling fan has exceeded its expected performance life or is damaged in any other way, follow the replacement instructions in the Peripheral Devices & Options chapter."
     ],
     "page": 200
    },
    {
     "code": "FbH",
     "codes": [
      "FbH"
     ],
     "kind": "Fault",
     "name": "Excessive PI Feedback",
     "meaning": "PI feedback input is greater than the level set to b5-36 for longer than the time set to b5-37. Set b5-12 to 2 or 5 to enable fault detection.",
     "checks": [
      "Check b5-36 and b5-37 settings.",
      "Correct the wiring.",
      "Check the sensor on the control side.",
      "Replace the sensor if damaged."
     ],
     "page": 200
    },
    {
     "code": "FbL",
     "codes": [
      "FbL"
     ],
     "kind": "Fault",
     "name": "PI Feedback Loss",
     "meaning": "This fault occurs when PI feedback loss detection is programmed to trigger a fault (b5-12 = 2) and the PI feedback level is below the detection level set to b5-13 for longer than the time set to b5-14.",
     "checks": [
      "Check b5-13 and b5-14 settings.",
      "Correct the wiring.",
      "Check the sensor on the control side.",
      "Replace the sensor if damaged."
     ],
     "page": 200
    },
    {
     "code": "GF",
     "codes": [
      "GF"
     ],
     "kind": "Fault",
     "name": "Ground Fault",
     "meaning": "A current short to ground exceeded 50% of rated current on the output side of the drive. Setting L8-09 to 1 enables ground fault detection in models CIMR-Zo2A0075 to 2A0396 and 4A0052 to 4A0590.",
     "checks": [
      "Check the insulation resistance of the motor.",
      "Replace the motor.",
      "Check the motor cable.",
      "Remove the short circuit and reapply power to the drive Check the resistance between the cable and the ground terminal.",
      "Replace the cable.",
      "Reduce the carrier frequency.",
      "Reduce the amount of stray capacitance.",
      "The set value exceeds the allowable setting range while the drive automatically adjusts the current offset. This only happens when attempting to restart a PM motor that is coasting to stop.",
      "Set b3-01 to 1 to enable Speed Search at Start.",
      "Perform Speed Search 1 or 2 (H1-oo = 61 or 62) via one of the external terminals. Note: Speed Searches 1 and 2 are the same when using OLV/PM.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 201
    },
    {
     "code": "LF",
     "codes": [
      "LF"
     ],
     "kind": "Fault",
     "name": "Output Phase Loss",
     "meaning": "Phase loss on the output side of the drive. Setting L8-07 to 1 or 2 enables Phase Loss Detection.",
     "checks": [
      "Check for wiring errors and properly connect the output cable.",
      "Correct the wiring.",
      "Check the resistance between motor lines.",
      "Replace the motor if the winding is damaged.",
      "Apply the tightening torque specified in this manual to fasten the terminals. Refer to Wire Gauges and Tightening Torque on page 77 for details.",
      "Check the drive and motor capacities.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board.",
      "The drive cannot operate a single phase motor."
     ],
     "page": 201
    },
    {
     "code": "LF2",
     "codes": [
      "LF2"
     ],
     "kind": "Fault",
     "name": "Output Current Imbalance",
     "meaning": "One or more of the phases in the output current are lost.",
     "checks": [
      "Check for faulty wiring or poor connections on the output side of the drive.",
      "Correct the wiring.",
      "Apply the tightening torque specified in this manual to fasten the terminals. Refer to Wire Gauges and Tightening Torque on page 77 for details.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board.",
      "Measure the line-to-line resistance for each motor phase. Ensure all values match.",
      "Replace the motor."
     ],
     "page": 201
    },
    {
     "code": "nSE",
     "codes": [
      "nSE"
     ],
     "kind": "Fault",
     "name": "Node Setup Error",
     "meaning": "A terminal assigned to the node setup function closed during run.",
     "checks": [
      "Stop the drive when using the node setup function."
     ],
     "page": 202
    },
    {
     "code": "oC",
     "codes": [
      "oC"
     ],
     "kind": "Fault",
     "name": "Overcurrent",
     "meaning": "Drive sensors detected an output current greater than the specified overcurrent level.",
     "checks": [
      "Check the insulation resistance.",
      "Replace the motor.",
      "Check the motor cables.",
      "Remove the short circuit and reapply power to the drive.",
      "Check the resistance between the motor cables and the ground terminal.",
      "Replace damaged cables.",
      "Measure the current flowing into the motor.",
      "Replace the drive with a larger capacity drive if the current value exceeds the rated current.",
      "Determine if there is sudden fluctuation in the current level.",
      "Reduce the load to avoid sudden changes in the current level or switch to a larger drive.",
      "Calculate the torque needed during acceleration relative to the load inertia and the specified acceleration time. If it is not possible to set the proper amount of torque, make the following changes:",
      "Increase the acceleration time (C1-01 and C1-03)",
      "Increase the S-curve characteristics (C2-01 and C2-02)",
      "Increase the capacity of the drive.",
      "Check the motor capacity.",
      "Ensure that the rated capacity of the drive is greater than or equal to the capacity rating found on the motor nameplate.",
      "Set up the operation sequence so the MC does not trip while the drive is outputting current.",
      "Check the ratios between the voltage and frequency.",
      "Set parameters E1-04 through E1-10 appropriately.",
      "Lower the voltage if it is too high relative to the frequency.",
      "Check the amount of torque compensation.",
      "Reduce the torque compensation gain (C4-01) until there is no speed loss and less current.",
      "Review the possible solutions provided for handling noise interference.",
      "Review the section on handling noise interference and check the control circuit lines, main circuit lines, and ground wiring.",
      "Check if the fault occurs simultaneously with overexcitation function operation.",
      "Consider motor flux saturation and reduce the value of n3-13 (Overexcitation Deceleration Gain).",
      "Set b3-01 to 1 to enable Speed Search at Start.",
      "Program the Speed Search command input through one of the multi-function contact input terminals (H1-oo = 61 or 62).",
      "Check the control mode.",
      "For IM motors, set A1-02 to 0.",
      "For PM motors, set A1-02 to 5.",
      "Use a larger drive."
     ],
     "page": 202
    },
    {
     "code": "oFA00",
     "codes": [
      "oFA00"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error at Option Port CN5",
     "meaning": "Option compatibility error",
     "checks": [
      "Check if the drive supports the option card to be installed. Contact Yaskawa for assistance."
     ],
     "page": 202
    },
    {
     "code": "oFA01",
     "codes": [
      "oFA01"
     ],
     "kind": "Fault",
     "name": "Option Card Fault at Option Port CN5",
     "meaning": "Option not properly connected",
     "checks": [
      "Turn off the power and reconnect the option card.",
      "Check if the option card is properly plugged into the option port. Make sure the card is fixed properly."
     ],
     "page": 203
    },
    {
     "code": "oFA05",
     "codes": [
      "oFA05"
     ],
     "kind": "Fault",
     "name": "Option Card Error Occurred at Option Port CN5",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA06",
     "codes": [
      "oFA06"
     ],
     "kind": "Fault",
     "name": "Option Card Error Occurred at Option Port CN5",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA10",
     "codes": [
      "oFA10"
     ],
     "kind": "Fault",
     "name": "Option Card Error Occurred at Option Port CN5",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA11",
     "codes": [
      "oFA11"
     ],
     "kind": "Fault",
     "name": "Option Card Error Occurred at Option Port CN5",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA12",
     "codes": [
      "oFA12"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA13",
     "codes": [
      "oFA13"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA14",
     "codes": [
      "oFA14"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA15",
     "codes": [
      "oFA15"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA16",
     "codes": [
      "oFA16"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA17",
     "codes": [
      "oFA17"
     ],
     "kind": "Fault",
     "name": "Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA30",
     "codes": [
      "oFA30"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA31",
     "codes": [
      "oFA31"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA32",
     "codes": [
      "oFA32"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA33",
     "codes": [
      "oFA33"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA34",
     "codes": [
      "oFA34"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA35",
     "codes": [
      "oFA35"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA36",
     "codes": [
      "oFA36"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA37",
     "codes": [
      "oFA37"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA38",
     "codes": [
      "oFA38"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA39",
     "codes": [
      "oFA39"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA40",
     "codes": [
      "oFA40"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA41",
     "codes": [
      "oFA41"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA42",
     "codes": [
      "oFA42"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oFA43",
     "codes": [
      "oFA43"
     ],
     "kind": "Fault",
     "name": "Communication Option Card Connection Error (CN5)",
     "meaning": "",
     "checks": [
      "Cycle power to the drive.",
      "If the problem continues, replace the control board or the entire drive. Contact Yaskawa or a Yaskawa representative for instructions on replacing the control board."
     ],
     "page": 203
    },
    {
     "code": "oH",
     "codes": [
      "oH"
     ],
     "kind": "Fault",
     "name": "Heatsink Overheat",
     "meaning": "The heatsink temperature exceeded the overheat pre-alarm level set to L8-02. The default value for L8-02 is determined by drive capacity (o2-04).",
     "checks": [
      "Check the temperature surrounding the drive. Verify temperature is within drive specifications.",
      "Improve the air circulation within the enclosure panel.",
      "Install a fan or air conditioner to cool the surrounding area.",
      "Remove anything near the drive that might be producing excessive heat.",
      "Measure the output current.",
      "Decrease the load.",
      "Lower the carrier frequency (C6-02).",
      "Replace the cooling fan.",
      "After replacing the cooling fan, set parameter o4-03 to 0 to reset the cooling fan maintenance."
     ],
     "page": 203
    },
    {
     "code": "oH1",
     "codes": [
      "oH1"
     ],
     "kind": "Fault",
     "name": "Overheat 1 (Heatsink Overheat)",
     "meaning": "The heatsink temperature exceeded the drive overheat level. Overheat level is determined by drive capacity (o2-04).",
     "checks": [
      "Check the temperature surrounding the drive.",
      "Improve the air circulation within the enclosure panel.",
      "Install a fan or air conditioner to cool the surrounding area.",
      "Remove anything near the drive that might be producing excessive heat.",
      "Measure the output current.",
      "Lower the carrier frequency (C6-02).",
      "Reduce the load."
     ],
     "page": 203
    },
    {
     "code": "oH3",
     "codes": [
      "oH3"
     ],
     "kind": "Fault",
     "name": "Motor Overheat Alarm (PTC Input)",
     "meaning": "The motor overheat signal to analog input terminals A1 or A2 exceeded the alarm detection level. Detection requires setting multi-function analog inputs H3-02 or H3-10 to E.",
     "checks": [
      "Check the size of the load, the accel/decel times, and the cycle times.",
      "Decrease the load.",
      "Increase the acceleration and deceleration times (C1-01 through C1-04).",
      "Adjust the preset V/f pattern (E1-04 through E1-10) by reducing E1-08 and E1-10.",
      "Do not set E1-08 and E1-10 too low. This reduces load tolerance at low speeds.",
      "Check the motor rated current.",
      "Enter the motor rated current to parameter E2-01 as indicated on the motor nameplate.",
      "Ensure the motor cooling system is operating normally.",
      "Repair or replace the motor cooling system."
     ],
     "page": 203
    },
    {
     "code": "oH4",
     "codes": [
      "oH4"
     ],
     "kind": "Fault",
     "name": "Motor Overheat Fault (PTC Input)",
     "meaning": "The motor overheat signal to analog input terminal A1 or A2 exceeded the fault detection level. Detection requires setting multi-function analog inputs H3-02 or H3-10 to E.",
     "checks": [
      "Check the size of the load, the accel/decel times, and the cycle times.",
      "Decrease the load.",
      "Increase the acceleration and deceleration times (C1-01 through C1-04).",
      "Adjust the preset V/f pattern (E1-04 through E1-10) by reducing E1-08 and E1-10.",
      "Do not set E1-08 and E1-10 too low. This reduces load tolerance at low speeds.",
      "Check the motor rated current.",
      "Enter the motor rated current to parameter E2-01 as indicated on the motor nameplate.",
      "Ensure the motor cooling system is operating normally.",
      "Repair or replace the motor cooling system."
     ],
     "page": 204
    },
    {
     "code": "oL1",
     "codes": [
      "oL1"
     ],
     "kind": "Fault",
     "name": "Motor Overload",
     "meaning": "The electronic motor overload protection tripped",
     "checks": [
      "Reduce the load.",
      "Increase the acceleration and deceleration times (C1-01 through C1-04).",
      "Reduce the load.",
      "Increase the speed.",
      "If the motor is supposed to operate at low speeds, either increase the motor capacity or use a motor specifically designed to operate in the desired speed range.",
      "Adjust the user-set V/f pattern (E1-04 through E1-10) by reducing E1-08 and E1-10.",
      "Do not set E1-08 and E1-10 too low. This reduces load tolerance at low speeds.",
      "Check the motor-rated current.",
      "Enter the motor rated current to parameter E2-01 as indicated on the motor nameplate.",
      "Enter the rated frequency to E1-06 (Base Frequency).",
      "Set L1-01 to 0 to disable the motor protection function and then install a thermal relay to each motor.",
      "Check the motor characteristics.",
      "Correct the type of motor protection that has been selected (L1-01).",
      "Install an external thermal relay.",
      "Check the current rating listed on the motor nameplate.",
      "Check the value set for the motor rated current (E2-01).",
      "Overexcitation increases the motor loss and the motor temperature. Excessive duration of overexcitation may cause motor damage. Prevent excessive overexcitation operation or apply proper cooling to the motor.",
      "Reduce the excitation deceleration gain (n3-13).",
      "Set L3-04 (Stall Prevention during Deceleration) to a value other than 4.",
      "Check values set to Speed Search related parameters.",
      "Adjust the Speed Search current and Speed Search deceleration times (b3-02 and b3-03 respectively)."
     ],
     "page": 204
    },
    {
     "code": "oL2",
     "codes": [
      "oL2"
     ],
     "kind": "Fault",
     "name": "Drive Overload",
     "meaning": "The thermal sensor of the drive triggered overload protection.",
     "checks": [
      "Reduce the load.",
      "Increase the settings for the acceleration and deceleration times (C1-01 through C1-04).",
      "Adjust the preset V/f pattern (E1-04 through E1-10) by reducing E1-08 and E1-10.",
      "Do not lower E1-08 and E1-10 excessively. This reduces load tolerance at low speeds.",
      "Replace the drive with a larger model.",
      "Reduce the load when operating at low speeds.",
      "Replace the drive with a model that is one frame size larger.",
      "Lower the carrier frequency (C6-02).",
      "Reduce the torque compensation gain in parameter C4-01 until there is no speed loss but less current.",
      "Check the settings for all Speed Search related parameters.",
      "Adjust the current used during Speed Search (b3-03) and the Speed Search deceleration time (b3-02).",
      "After Auto-Tuning, set b3-24 to 1 to enable Speed Estimation Speed Search."
     ],
     "page": 205
    },
    {
     "code": "oL3",
     "codes": [
      "oL3"
     ],
     "kind": "Fault",
     "name": "Overtorque Detection 1",
     "meaning": "The current has exceeded the value set for torque detection (L6-02) for longer than the allowable time (L6-03).",
     "checks": [
      "Check the status of the load. Remove the cause of the fault."
     ],
     "page": 205
    },
    {
     "code": "oL7",
     "codes": [
      "oL7"
     ],
     "kind": "Fault",
     "name": "High Slip Braking oL",
     "meaning": "The output frequency stayed constant for longer than the time set to n3-04 during High Slip Braking.",
     "checks": [
      "Reduce deceleration times in parameters C1-02 and C1-04 for applications that do not use High Slip Braking.",
      "Increase parameter n3-04 (High-slip Braking Overload Time).",
      "Install a thermal relay and increase the setting of n3-04 to maximum value."
     ],
     "page": 205
    },
    {
     "code": "oPr",
     "codes": [
      "oPr"
     ],
     "kind": "Fault",
     "name": "HOA Keypad Connection Fault",
     "meaning": "The HOA keypad has been disconnected from the drive. Note: An oPr fault will occur when all of the following conditions are true: Output is interrupted when the keypad is disconnected (o2-06 = 1). The Run command is assigned to the keypad (b1-02 = 0 and OFF mode has been selected).",
     "checks": [
      "Check the connection between the operator and the drive.",
      "Replace the cable if damaged.",
      "Turn off the drive input power and disconnect the operator. Reconnect the operator and reapply drive input power."
     ],
     "page": 205
    },
    {
     "code": "ov",
     "codes": [
      "ov"
     ],
     "kind": "Fault",
     "name": "Overvoltage",
     "meaning": "Voltage in the DC bus has exceeded the overvoltage detection level. For 200 V class drives: approximately 410 V For 400 V class drives: approximately 820 V (740 V when E1-01 is less than 400)",
     "checks": [
      "Increase the deceleration time (C1-02 and C1-04).",
      "Set L3-04 to 1 to enable stall prevention during deceleration. Stall Prevention is enabled as the default setting.",
      "Check if sudden drive acceleration triggers an overvoltage alarm.",
      "Increase the acceleration time.",
      "Use longer S-curve acceleration and deceleration times.",
      "Enable the Overvoltage Suppression function (L3-11 = 1).",
      "Lengthen the S-curve at acceleration end.",
      "Check the motor wiring for ground faults.",
      "Correct grounding shorts and reapply power.",
      "Check the settings for Speed Search-related parameters.",
      "Enable Speed Search restart function (b3-19 greater than or equal to 1 to 10).",
      "Adjust the current level during Speed Search and the deceleration time (b3-02 and b3-03 respectively).",
      "Perform Stationary Auto-Tuning for line-to-line resistance and then set b3-14 to 1 to enable Speed Estimation Speed Search.",
      "Check the voltage.",
      "Lower drive input power voltage within the limits listed in the specifications.",
      "Review the list of possible solutions provided for controlling noise.",
      "Review the section on handling noise interference and check the control circuit lines, main circuit lines, and ground wiring.",
      "Check the load inertia settings when using KEB, overvoltage suppression, or Stall Prevention during deceleration.",
      "Adjust the load inertia ratio in L3-25 to better match the load.",
      "Adjust the parameters that control hunting.",
      "Set the gain for Hunting Prevention (n1-02).",
      "Adjust the speed feedback detection suppression gain for PM motors (n8-45) and the time constant for pull-in current (n8-47)."
     ],
     "page": 206
    },
    {
     "code": "ov2",
     "codes": [
      "ov2"
     ],
     "kind": "Fault",
     "name": "Overvoltage 2",
     "meaning": "Bus voltage is boosted because the motor cable is too long.",
     "checks": [
      "Shorten the shielded motor cable Lower the carrier frequency Switch on the internal EMC filter if the power supply has a neutral ground"
     ],
     "page": 206
    },
    {
     "code": "PF",
     "codes": [
      "PF"
     ],
     "kind": "Fault",
     "name": "Input Phase Loss",
     "meaning": "Drive input power has an open phase or has a large imbalance of voltage between phases. Detected when L8-05 is set 1 (enabled).",
     "checks": [
      "Check for wiring errors in the main circuit drive input power.",
      "Correct the wiring.",
      "Ensure the terminals are tightened properly.",
      "Apply the tightening torque as specified in this manual. Refer to Wire Gauges and Tightening Torque on page 77 for details.",
      "Check the voltage from the drive input power.",
      "Review the possible solutions for stabilizing the drive input power.",
      "Stabilize drive input power or disable phase loss detection.",
      "Check the maintenance time for the capacitors (U4-05).",
      "Replace the capacitor if U4-05 is greater than 90%. For instructions on replacing the capacitor, contact Yaskawa or a Yaskawa representative. Check for problems with the drive input power. If drive input power appears normal but the alarm continues to occur, replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative."
     ],
     "page": 206
    },
    {
     "code": "SEr",
     "codes": [
      "SEr"
     ],
     "kind": "Fault",
     "name": "Too Many Speed Search Restarts",
     "meaning": "The number of Speed Search restarts exceeded the value set to b3-19.",
     "checks": [
      "Reduce the detection compensation gain during Speed Search (b3-10).",
      "Increase the current level when attempting Speed Search (b3-17).",
      "Increase the detection time during Speed Search (b3-18).",
      "Set b3-14 to 1 to enable Bi-Directional Speed Search."
     ],
     "page": 207
    },
    {
     "code": "STo",
     "codes": [
      "STo"
     ],
     "kind": "Fault",
     "name": "Motor Pull Out or Step Out Detection",
     "meaning": "Motor pull out or step out has occurred. Motor has exceeded its pull-out torque.",
     "checks": [
      "Increase the load inertia for PM motor (n8-55).",
      "Increase the pull-in current during accel/decel (n8-51).",
      "Reduce the load.",
      "Increase the motor or drive capacity.",
      "Increase the load inertia for PM motor (n8-55).",
      "Increase the S-curve acceleration and deceleration times (C2-01).",
      "Increase the load inertia for PM motor (n8-55)."
     ],
     "page": 207
    },
    {
     "code": "TdE",
     "codes": [
      "TdE"
     ],
     "kind": "Fault",
     "name": "Time Data Error",
     "meaning": "",
     "checks": [
      "Replace the HOA keypad. For instructions on replacing the HOA keypad, contact Yaskawa or your nearest sales representative."
     ],
     "page": 207
    },
    {
     "code": "TIM",
     "codes": [
      "TIM"
     ],
     "kind": "Fault",
     "name": "Time Not Set",
     "meaning": "",
     "checks": [
      "Set the time for the HOA keypad.",
      "Replace the HOA keypad battery and set the current time.",
      "Replace the HOA keypad. For instructions on replacing the HOA keypad, contact Yaskawa or your nearest sales representative."
     ],
     "page": 207
    },
    {
     "code": "UL3",
     "codes": [
      "UL3"
     ],
     "kind": "Fault",
     "name": "Undertorque Detection 1",
     "meaning": "The current has fallen below the minimum value set for torque detection (L6-02) for longer than the allowable time (L6-03).",
     "checks": [
      "Check the load for any problems."
     ],
     "page": 207
    },
    {
     "code": "UL6",
     "codes": [
      "UL6"
     ],
     "kind": "Fault",
     "name": "Motor Underload",
     "meaning": "The weight of the load has fallen below the underload curve defined in L6-14.",
     "checks": [
      "Adjust the value set to L6-14 so that output current remains above the motor underload curve during normal operation."
     ],
     "page": 207
    },
    {
     "code": "Uv1",
     "codes": [
      "Uv1"
     ],
     "kind": "Fault",
     "name": "DC Bus Undervoltage",
     "meaning": "Voltage in the DC bus fell below the undervoltage detection level (L2-05). For 200 V class drives: approximately 190 V For 400 V class drives: approximately 440 when using input voltages 460 V or higher (350 V when E1-01 is less than 400, and 380 V when 400V ≤ E1-01 < 460 V ) The fault is output only if L2-01 is set to 0 or 1 and the DC bus voltage has fallen below the level set to L2-05 for longer than the time set to L2-02.",
     "checks": [
      "The main circuit drive input power is wired incorrectly.",
      "Correct the wiring.",
      "Ensure there are no loose terminals.",
      "Apply the tightening torque specified in this manual to fasten the terminals. Refer to Wire Gauges and Tightening Torque on page 77 for details.",
      "Check the voltage.",
      "Correct the voltage to be within the range listed in drive input power specifications.",
      "If there is no problem with the power supply to the main circuit, check for problems with the main circuit magnetic contactor.",
      "Correct the drive input power.",
      "Check the maintenance time for the capacitors (U4-05).",
      "Replace either the control board or the entire drive if U4-05 exceeds 90%. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative.",
      "Cycle power to the drive and see if the fault reoccurs.",
      "If the problem continues, replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative.",
      "Check monitor U4-06 for the performance life of the soft-charge bypass.",
      "Replace either the control board or the entire drive if U4-06 exceeds 90%. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative."
     ],
     "page": 208
    },
    {
     "code": "Uv2",
     "codes": [
      "Uv2"
     ],
     "kind": "Fault",
     "name": "Control Power Supply Voltage Fault",
     "meaning": "Voltage is too low for the control drive input power.",
     "checks": [
      "Cycle power to the drive. Check if the fault reoccurs.",
      "If the problem continues, replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative."
     ],
     "page": 208
    },
    {
     "code": "Uv3",
     "codes": [
      "Uv3"
     ],
     "kind": "Fault",
     "name": "Undervoltage 3 (Soft-Charge Circuit Fault)",
     "meaning": "The soft-charge bypass circuit failed.",
     "checks": [
      "Cycle power to the drive and see if the fault reoccurs.",
      "If the problem continues, replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative.",
      "Check monitor U4-06 for the performance life of the soft-charge bypass.",
      "Replace either the control board or the entire drive if U4-06 exceeds 90%. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative."
     ],
     "page": 208
    },
    {
     "code": "voF",
     "codes": [
      "voF"
     ],
     "kind": "Fault",
     "name": "Output Voltage Detection Fault",
     "meaning": "Problem detected with the voltage on the output side of the drive.",
     "checks": [
      "Replace the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or a Yaskawa representative."
     ],
     "page": 208
    },
    {
     "code": "bb",
     "codes": [
      "bb"
     ],
     "kind": "Minor fault / alarm",
     "name": "Baseblock",
     "meaning": "Drive output interrupted as indicated by an external baseblock signal.",
     "checks": [
      "Check external sequence and baseblock signal input timing."
     ],
     "page": 209
    },
    {
     "code": "bUS",
     "codes": [
      "bUS"
     ],
     "kind": "Minor fault / alarm",
     "name": "Option Communication Error",
     "meaning": "The connection was lost after initial communication was established. Assign a Run command frequency reference to the option.",
     "checks": [
      "Check for faulty wiring.",
      "Correct the wiring.",
      "Check for disconnected cables and short circuits. Repair as needed.",
      "If there are no problems with the wiring and the fault continues to occur, replace the option.",
      "The connector pins on the option are not properly lined up with the connector pins on the drive.",
      "Reinstall the option.",
      "Check options available to minimize the effects of noise.",
      "Take steps to counteract noise in the control circuit wiring, main circuit lines and ground wiring.",
      "Try to reduce noise on the controller side.",
      "Use surge absorbers on magnetic contactors or other equipment causing the disturbance.",
      "Use recommended cables or some other type of shielded line. Ground the shield to the controller side or on the input power side.",
      "Separate the wiring for communication devices from the drive input power lines."
     ],
     "page": 209
    },
    {
     "code": "CALL",
     "codes": [
      "CALL"
     ],
     "kind": "Minor fault / alarm",
     "name": "Serial Communication Transmission Error",
     "meaning": "Communication has not yet been established.",
     "checks": [
      "Check for wiring errors.",
      "Correct the wiring.",
      "Check for disconnected cables and short circuits. Repair as needed.",
      "Check communications at start-up and correct programming errors.",
      "Perform a self-diagnostics check.",
      "If the problem continues, replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative.",
      "Install a termination resistor at both ends of a communication line. Set the internal termination resistor switch correctly on slave drives. Place DIP switch S2 to the ON position."
     ],
     "page": 209
    },
    {
     "code": "CE",
     "codes": [
      "CE"
     ],
     "kind": "Minor fault / alarm",
     "name": "MEMOBUS/Modbus Communication Error",
     "meaning": "Control data was not received correctly for two seconds.",
     "checks": [
      "Check options available to minimize the effects of noise.",
      "Take steps to counteract noise in the control circuit wiring, main circuit lines, and ground wiring.",
      "Reduce noise on the controller side.",
      "Use surge absorbers for the magnetic contactors or other components that may be causing the disturbance.",
      "Use only recommended shielded line. Ground the shield on the controller side or on the drive input power side.",
      "Separate all wiring for communication devices from drive input power lines.",
      "Check the H5 parameter settings and the protocol setting in the controller.",
      "Ensure settings are compatible.",
      "Check the PLC.",
      "Change the software settings in the PLC.",
      "Set a longer CE detection time using parameter H5-09.",
      "Check the PLC.",
      "Remove the cause of the error on the controller side.",
      "Check the connector to make sure the cable has a signal.",
      "Replace the communications cable."
     ],
     "page": 209
    },
    {
     "code": "CrST",
     "codes": [
      "CrST"
     ],
     "kind": "Minor fault / alarm",
     "name": "Cannot Reset",
     "meaning": "",
     "checks": [
      "Ensure that a Run command cannot be entered from the external terminals or option during fault reset.",
      "Turn off the Run command."
     ],
     "page": 210
    },
    {
     "code": "dnE",
     "codes": [
      "dnE"
     ],
     "kind": "Minor fault / alarm",
     "name": "Drive Disabled",
     "meaning": "",
     "checks": [
      "Check the operation sequence."
     ],
     "page": 210
    },
    {
     "code": "EF",
     "codes": [
      "EF"
     ],
     "kind": "Minor fault / alarm",
     "name": "Forward/Reverse Run Command Input Error",
     "meaning": "Both forward run and reverse run closed simultaneously for longer than 0.5 s.",
     "checks": [
      "Check the forward and reverse command sequence and correct the problem. Note: When minor fault EF detected, motor ramps to stop."
     ],
     "page": 210
    },
    {
     "code": "EF0",
     "codes": [
      "EF0"
     ],
     "kind": "Minor fault / alarm",
     "name": "Option Card External Fault",
     "meaning": "An external fault condition is present.",
     "checks": [
      "Remove the cause of the external fault.",
      "Remove the external fault input from the PLC.",
      "Check the PLC program and correct problems."
     ],
     "page": 210
    },
    {
     "code": "EF1",
     "codes": [
      "EF1"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S1)",
     "meaning": "External fault at multi-function input terminal S1.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "EF2",
     "codes": [
      "EF2"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S2)",
     "meaning": "External fault at multi-function input terminal S2.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "EF3",
     "codes": [
      "EF3"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S3)",
     "meaning": "External fault at multi-function input terminal S3.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "EF4",
     "codes": [
      "EF4"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S4)",
     "meaning": "External fault at multi-function input terminal S4.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "EF5",
     "codes": [
      "EF5"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S5)",
     "meaning": "External fault at multi-function input terminal S5.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "EF6",
     "codes": [
      "EF6"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S6)",
     "meaning": "External fault at multi-function input terminal S6.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "EF7",
     "codes": [
      "EF7"
     ],
     "kind": "Minor fault / alarm",
     "name": "External Fault (input terminal S7)",
     "meaning": "External fault at multi-function input terminal S7.",
     "checks": [
      "Remove the cause of the external fault and reset the multi-function input value.",
      "Ensure the signal lines have been connected properly to the terminals assigned for external fault detection (H1-oo = 20 to 2F).",
      "Reconnect the signal line.",
      "Check if the unused terminals have been set for H1-oo = 20 to 2F (External Fault).",
      "Change the terminal settings."
     ],
     "page": 211
    },
    {
     "code": "FbH",
     "codes": [
      "FbH"
     ],
     "kind": "Minor fault / alarm",
     "name": "Excessive PI Feedback",
     "meaning": "The PI feedback input is higher than the level set to b5-36 for longer than the time set to b5-37, and b5-12 is set to 1 or 4.",
     "checks": [
      "Check parameters b5-36 and b5-37.",
      "Correct the wiring.",
      "Check the sensor and replace it if damaged.",
      "Replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 211
    },
    {
     "code": "FbL",
     "codes": [
      "FbL"
     ],
     "kind": "Minor fault / alarm",
     "name": "PI Feedback Loss",
     "meaning": "The PI feedback input is lower than the level set to b5-13 for longer than the time set to b5-14, and b5-12 is set to 1 or 4.",
     "checks": [
      "Check parameters b5-13 and b5-14.",
      "Correct the wiring.",
      "Check the sensor and replace it if damaged.",
      "Replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 211
    },
    {
     "code": "HCA",
     "codes": [
      "HCA"
     ],
     "kind": "Minor fault / alarm",
     "name": "Current Alarm",
     "meaning": "Drive current exceeded overcurrent warning level (150% of the rated current).",
     "checks": [
      "Reduce the load for applications with repetitive operations (i.e., stops and starts), or replace the drive.",
      "Calculate the torque required during acceleration and for the inertia moment.",
      "If the torque level is not right for the load, take the following steps:",
      "Increase the acceleration and deceleration times (C1-01 to C1-04).",
      "Increase the capacity of the drive.",
      "Check the motor capacity.",
      "Use a motor appropriate for the drive. Ensure the motor is within the allowable capacity range.",
      "The alarm will only appear briefly. There is no need to take action to prevent the alarm from occurring in such instances."
     ],
     "page": 211
    },
    {
     "code": "inTLK",
     "codes": [
      "inTLK"
     ],
     "kind": "Minor fault / alarm",
     "name": "Interlock Open",
     "meaning": "ALM LED will not blink",
     "checks": [
      "Check the cause of interlock."
     ],
     "page": 212
    },
    {
     "code": "LT-1",
     "codes": [
      "LT-1"
     ],
     "kind": "Minor fault / alarm",
     "name": "Cooling Fan Maintenance Time",
     "meaning": "The cooling fan has reached its expected maintenance period and may need to be replaced. Note: An alarm output (H2-oo = 10) will only be triggered if both (H2-oo = 2F and H2- oo = 10) are set.",
     "checks": [
      "Replace the cooling fan and set o4-03 to 0 to reset the Maintenance Monitor."
     ],
     "page": 212
    },
    {
     "code": "LT-2",
     "codes": [
      "LT-2"
     ],
     "kind": "Minor fault / alarm",
     "name": "Capacitor Maintenance Time",
     "meaning": "The main circuit and control circuit capacitors are nearing the end of their expected performance life. Note: An alarm output (H2-oo = 10) will only be triggered if H2-oo = 2F.",
     "checks": [
      "Replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 212
    },
    {
     "code": "LT-3",
     "codes": [
      "LT-3"
     ],
     "kind": "Minor fault / alarm",
     "name": "Soft Charge Bypass Relay Maintenance Time",
     "meaning": "The DC bus soft charge relay is nearing the end of its expected performance life. Note: An alarm output (H2-oo = 10) will only be triggered if H2-oo = 2F.",
     "checks": [
      "Replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 212
    },
    {
     "code": "LT-4",
     "codes": [
      "LT-4"
     ],
     "kind": "Minor fault / alarm",
     "name": "IGBT Maintenance Time (50%)",
     "meaning": "IGBTs have reached 50% of their expected performance life. Note: An alarm output (H2-oo = 10) will only be triggered if H2-oo = 2F.",
     "checks": [
      "Check the load, carrier frequency, and output frequency."
     ],
     "page": 212
    },
    {
     "code": "oH",
     "codes": [
      "oH"
     ],
     "kind": "Minor fault / alarm",
     "name": "Heatsink Overheat",
     "meaning": "The temperature of the heatsink exceeded the overheat pre-alarm level set to L8-02 (90-100 °C). Default value for L8-02 is determined by drive capacity (o2-04).",
     "checks": [
      "Check the surrounding temperature.",
      "Improve the air circulation within the enclosure panel.",
      "Install a fan or air conditioner to cool surrounding area.",
      "Remove anything near drive that may cause extra heat.",
      "Replace the cooling fan.",
      "After replacing the drive, set parameter o4-03 to 0 to reset the cooling fan operation time.",
      "Provide proper installation space around the drive as indicated in the manual. Refer to Installation Orientation and Spacing on page 39 for details.",
      "Allow for the proper space and ensure that there is sufficient circulation around the control panel.",
      "Check for dust or other foreign materials clogging the cooling fan.",
      "Clear debris caught in the fan that restricts air circulation."
     ],
     "page": 212
    },
    {
     "code": "oH2",
     "codes": [
      "oH2"
     ],
     "kind": "Minor fault / alarm",
     "name": "Drive Overheat Warning",
     "meaning": "“Drive Overheat Warning” was input to a multi-function input terminal, S1 through S7 (H1-oo= B).",
     "checks": [
      "Search for the device that tripped the overheat warning. Remove the cause of the problem."
     ],
     "page": 213
    },
    {
     "code": "oH3",
     "codes": [
      "oH3"
     ],
     "kind": "Minor fault / alarm",
     "name": "Motor Overheat",
     "meaning": "The motor overheat signal entered to a multi-function analog input terminal exceeded the alarm level (H3-02 or H3-10 = E).",
     "checks": [
      "Repair the PTC input wiring.",
      "Check the status of the machine.",
      "Remove the cause of the fault.",
      "Check the load size, accel/decel times, and cycle times.",
      "Decrease the load.",
      "Increase accel and decel times (C1-01 to C1-08).",
      "Adjust the preset V/f pattern (E1-04 through E1-10). This involves reducing E1-08 and E1-10. Note: Refrain from lowering E1-08 and E1-10 excessively to prevent a reduction in load tolerance at low speeds.",
      "Check the motor-rated current.",
      "Enter motor-rated current on motor nameplate (E2-01).",
      "Ensure the motor cooling system is operating normally.",
      "Repair or replace the motor cooling system."
     ],
     "page": 213
    },
    {
     "code": "oL3",
     "codes": [
      "oL3"
     ],
     "kind": "Minor fault / alarm",
     "name": "Overtorque 1",
     "meaning": "Drive output current was greater than L6-02 for longer than the time set to L6-03.",
     "checks": [
      "Check parameters L6-02 and L6-03.",
      "Check the status of the machine.",
      "Remove the cause of the fault."
     ],
     "page": 213
    },
    {
     "code": "ov",
     "codes": [
      "ov"
     ],
     "kind": "Minor fault / alarm",
     "name": "DC Bus Overvoltage",
     "meaning": "The DC bus voltage exceeded the trip point. For 200 V class drives: approximately 410 V For 400 V class drives: approximately 820 V (740 V when E1-01 is less than 400)",
     "checks": [
      "Install an AC reactor.",
      "Voltage surge can result from a thyristor convertor and a phase advancing capacitor operating on the same drive input power system.",
      "Check the motor power cable, relay terminals and motor terminal box for short circuits.",
      "Correct grounding shorts and turn the power back on.",
      "Review possible solutions for handling noise interference.",
      "Review section on handling noise interference and check control circuit lines, main circuit lines and ground wiring.",
      "If the magnetic contactor is identified as a source of noise, install a surge protector to the MC coil.",
      "Set number of fault restarts (L5-01) to a value other than 0."
     ],
     "page": 213
    },
    {
     "code": "PASS",
     "codes": [
      "PASS"
     ],
     "kind": "Minor fault / alarm",
     "name": "MEMOBUS/Modbus Comm. Test Mode Complete",
     "meaning": "",
     "checks": [
      "This verifies that the test was successful."
     ],
     "page": 214
    },
    {
     "code": "SAFE",
     "codes": [
      "SAFE"
     ],
     "kind": "Minor fault / alarm",
     "name": "Customer Safety",
     "meaning": "Customer Safeties mult-function input is open. This alarm has display priority over the Interlock Open (inTLK).",
     "checks": [
      "Check the cause of the open safety."
     ],
     "page": 214
    },
    {
     "code": "SE",
     "codes": [
      "SE"
     ],
     "kind": "Minor fault / alarm",
     "name": "MEMOBUS/Modbus Communication Test Mode Error",
     "meaning": "Note: This alarm will not trigger a multi-function output terminal that is set for alarm output (H2-oo = 10).",
     "checks": [
      "Stop the drive and run the test again."
     ],
     "page": 214
    },
    {
     "code": "TrPC",
     "codes": [
      "TrPC"
     ],
     "kind": "Minor fault / alarm",
     "name": "IGBT Maintenance Time (90%)",
     "meaning": "IGBTs have reached 90% of their expected performance life.",
     "checks": [
      "Replace the drive."
     ],
     "page": 214
    },
    {
     "code": "UL3",
     "codes": [
      "UL3"
     ],
     "kind": "Minor fault / alarm",
     "name": "Undertorque Detection 1",
     "meaning": "Drive output current less than L6-02 for longer than L6-03 time.",
     "checks": [
      "Check parameters L6-02 and L6-03.",
      "Check for broken parts in the transmission system."
     ],
     "page": 214
    },
    {
     "code": "UL6",
     "codes": [
      "UL6"
     ],
     "kind": "Minor fault / alarm",
     "name": "Undertorque Detection 6",
     "meaning": "",
     "checks": [
      "Check parameters L6-13 and L6-14."
     ],
     "page": 214
    },
    {
     "code": "Uv",
     "codes": [
      "Uv"
     ],
     "kind": "Minor fault / alarm",
     "name": "Undervoltage",
     "meaning": "One of the following conditions was true when the drive was stopped and a Run command was entered: DC bus voltage dropped below the level specified in L2-05. Contactor to suppress inrush current in the drive was opened. Low voltage in the control drive input power. This alarm outputs only if L2-01 is not 0 and DC bus voltage is under L2-05.",
     "checks": [
      "Check for wiring errors in the main circuit drive input power. Correct the wiring.",
      "Ensure the terminals have been properly tightened.",
      "Apply the tightening torque to the terminals as specified. Refer to Wire Gauges and Tightening Torque on page 77.",
      "Check the voltage.",
      "Lower the voltage of the drive input power so that it is within the limits listed in the specifications.",
      "Check the maintenance time for the capacitors (U4-05).",
      "Replace either the control board or the entire drive if U4-05 exceeds 90%. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative.",
      "Check for an alarm when the magnetic contactor, line breaker, and leakage breaker are closed.",
      "Check the capacity of the drive input power transformer.",
      "Check the temperature inside the drive.",
      "Replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 214
    },
    {
     "code": "voF",
     "codes": [
      "voF"
     ],
     "kind": "Minor fault / alarm",
     "name": "Output Voltage Detection Fault",
     "meaning": "There is a problem with the output voltage.",
     "checks": [
      "Replace either the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 215
    },
    {
     "code": "WrUn",
     "codes": [
      "WrUn"
     ],
     "kind": "Minor fault / alarm",
     "name": "Waiting for Run",
     "meaning": "A Run command has been issued and the drive is waiting to begin running the motor.",
     "checks": [
      "This is not an error."
     ],
     "page": 215
    },
    {
     "code": "oPE01",
     "codes": [
      "oPE01"
     ],
     "kind": "Operator programming error",
     "name": "Drive Capacity Setting Fault",
     "meaning": "Drive capacity and the value set to o2-04 do not match.",
     "checks": [
      "Correct the value set to o2-04."
     ],
     "page": 216
    },
    {
     "code": "oPE02",
     "codes": [
      "oPE02"
     ],
     "kind": "Operator programming error",
     "name": "Parameter Range Setting Error",
     "meaning": "Use U1-18 to find parameters set outside the range.",
     "checks": [
      "Set parameters to the proper values."
     ],
     "page": 216
    },
    {
     "code": "oPE03",
     "codes": [
      "oPE03"
     ],
     "kind": "Operator programming error",
     "name": "Multi-Function Input Selection Error",
     "meaning": "A contradictory setting is assigned to multi-function contact inputs H1-01 to H1-07.",
     "checks": [
      "Ensure all multi-function inputs are assigned to different functions.",
      "Re-enter the multi-function settings to ensure this does not occur.",
      "Properly set the functions that required for use in combination with other functions.",
      "Properly set the functions that required for use in combination with other functions.",
      "Check if contradictory settings have simultaneously been assigned to the multi-function input terminals.",
      "Correct setting errors.",
      "Set b5-01 to 0 to disable control PI or disable the Up/Down command.",
      "Check if contradictory settings have simultaneously been assigned to the multi-function input terminals.",
      "Correct setting errors. Correct the settings for the multi-function input terminal parameters."
     ],
     "page": 216
    },
    {
     "code": "oPE05",
     "codes": [
      "oPE05"
     ],
     "kind": "Operator programming error",
     "name": "Run Command/Frequency Reference Source Selection Error",
     "meaning": "",
     "checks": [
      "Reconnect the input option card to the drive."
     ],
     "page": 217
    },
    {
     "code": "oPE07",
     "codes": [
      "oPE07"
     ],
     "kind": "Operator programming error",
     "name": "Multi-Function Analog Input Selection Error",
     "meaning": "A contradictory setting is assigned to multi-function analog inputs H3-02 or H3-10 and PI functions conflict.",
     "checks": [
      "Change the settings to H3-02 and H3-10 so that functions no longer conflict. Note: Both 0 (Frequency Reference Bias) and F (Not Used) can be set to H3-02 and H3-10 simultaneously.",
      "Disable one of the PI selections."
     ],
     "page": 217
    },
    {
     "code": "oPE08",
     "codes": [
      "oPE08"
     ],
     "kind": "Operator programming error",
     "name": "Parameter Selection Error",
     "meaning": "A function has been set that cannot be used in the motor control method selected.",
     "checks": [
      "When using a special-purpose motor, set E5-oo in accordance with the test report provided.",
      "Set E5-09 or E5-24 to the correct value, and set the other to 0.",
      "Set the motor rated current for PM to 0 (E5-03)."
     ],
     "page": 217
    },
    {
     "code": "oPE09",
     "codes": [
      "oPE09"
     ],
     "kind": "Operator programming error",
     "name": "PI Control Selection Fault",
     "meaning": "PI control function selection is incorrect. Requires that PI control is enabled (b5-01 = 1 or 3).",
     "checks": [
      "Set b5-15 to a value other than 0.0.",
      "Set the stopping method to coast to stop or ramp to stop (b1-03 = 0 or 1).",
      "Correct the parameter settings.",
      "Correct the parameter settings."
     ],
     "page": 218
    },
    {
     "code": "oPE10",
     "codes": [
      "oPE10"
     ],
     "kind": "Operator programming error",
     "name": "V/f Data Setting Error",
     "meaning": "One of the following setting errors has occurred: E1-04 ≥ E1-06 E1-06 ≥ E1-07 E1-07 ≥ E1-09 or E1-09 ≥ E1-11",
     "checks": [
      "Correct the settings for E1-04, E1-06, E1-07, E1-09, and E1-11."
     ],
     "page": 218
    },
    {
     "code": "oPE11",
     "codes": [
      "oPE11"
     ],
     "kind": "Operator programming error",
     "name": "Carrier Frequency Setting Error",
     "meaning": "Correct the setting for the carrier frequency.",
     "checks": [
      "Correct the parameter settings."
     ],
     "page": 218
    },
    {
     "code": "oPE16",
     "codes": [
      "oPE16"
     ],
     "kind": "Operator programming error",
     "name": "Energy Saving Constants Error",
     "meaning": "",
     "checks": [
      "Correct the parameter settings."
     ],
     "page": 218
    },
    {
     "code": "oPE27",
     "codes": [
      "oPE27"
     ],
     "kind": "Operator programming error",
     "name": "BP Program Error",
     "meaning": "Bypass mode is not correctly configured.",
     "checks": [
      "Correct the parameter settings."
     ],
     "page": 219
    },
    {
     "code": "oPE28",
     "codes": [
      "oPE28"
     ],
     "kind": "Operator programming error",
     "name": "Sequence Timer Error",
     "meaning": "One or more of the sequence timers is not set in the correct order.",
     "checks": [
      "Correct the parameter settings."
     ],
     "page": 219
    },
    {
     "code": "End3",
     "codes": [
      "End3"
     ],
     "kind": "Auto-tuning error",
     "name": "Rated Current Setting Alarm (displayed after Auto-Tuning is complete)",
     "meaning": "",
     "checks": [
      "Check the setting of parameter T1-04.",
      "Check the motor data and repeat Auto-Tuning."
     ],
     "page": 220
    },
    {
     "code": "End4",
     "codes": [
      "End4"
     ],
     "kind": "Auto-tuning error",
     "name": "Adjusted Slip Calculation Error",
     "meaning": "",
     "checks": [
      "Make sure the data entered for Auto-Tuning is correct."
     ],
     "page": 220
    },
    {
     "code": "End5",
     "codes": [
      "End5"
     ],
     "kind": "Auto-tuning error",
     "name": "Resistance Tuning Error",
     "meaning": "",
     "checks": [
      "Double-check the data entered for the Auto-Tuning process.",
      "Check the motor and motor cable connection for faults."
     ],
     "page": 220
    },
    {
     "code": "End7",
     "codes": [
      "End7"
     ],
     "kind": "Auto-tuning error",
     "name": "No-Load Current Alarm",
     "meaning": "",
     "checks": [
      "Check and correct faulty motor wiring.",
      "Double-check the data entered for the Auto-Tuning process."
     ],
     "page": 220
    },
    {
     "code": "Er-01",
     "codes": [
      "Er-01"
     ],
     "kind": "Auto-tuning error",
     "name": "Motor Data Error",
     "meaning": "",
     "checks": [
      "Check that the motor data entered to T1 parameters matches motor nameplate input before Auto- Tuning.",
      "Restart Auto-Tuning and enter the correct information.",
      "Check the drive and motor capacities.",
      "Correct the settings of parameters T1-02 and T1-04.",
      "Check the motor rated current and no-load current.",
      "Correct the settings of parameters T1-04 and E2-03.",
      "Correct the settings of parameters T1-05 and T1-07.",
      "Check that the correct number of poles were entered to T1-06."
     ],
     "page": 220
    },
    {
     "code": "Er-02",
     "codes": [
      "Er-02"
     ],
     "kind": "Auto-tuning error",
     "name": "Minor Fault",
     "meaning": "",
     "checks": [
      "Exit the Auto-Tuning menu, check the alarm code, remove the alarm cause, and repeat Auto-Tuning."
     ],
     "page": 220
    },
    {
     "code": "Er-03",
     "codes": [
      "Er-03"
     ],
     "kind": "Auto-tuning error",
     "name": "OFF Button Input",
     "meaning": "",
     "checks": [
      "Auto-Tuning did not complete properly. Restart Auto-Tuning."
     ],
     "page": 221
    },
    {
     "code": "Er-04",
     "codes": [
      "Er-04"
     ],
     "kind": "Auto-tuning error",
     "name": "Line-to-Line Resistance Error",
     "meaning": "",
     "checks": [
      "Make sure the data entered to the T1 parameters match the information written on the motor nameplate.",
      "Restart Auto-Tuning and enter the correct information.",
      "Check and correct faulty motor wiring."
     ],
     "page": 221
    },
    {
     "code": "Er-05",
     "codes": [
      "Er-05"
     ],
     "kind": "Auto-tuning error",
     "name": "No-Load Current Error",
     "meaning": "",
     "checks": [
      "Make sure the data entered to the T1 parameters match the information written on the motor nameplate.",
      "Restart Auto-Tuning and enter the correct information.",
      "Check and correct faulty motor wiring."
     ],
     "page": 221
    },
    {
     "code": "Er-08",
     "codes": [
      "Er-08"
     ],
     "kind": "Auto-tuning error",
     "name": "Rated Slip Error",
     "meaning": "",
     "checks": [
      "Make sure the data entered to the T1 parameters match the information written on the motor nameplate.",
      "Restart Auto-Tuning and enter the correct information.",
      "Check and correct faulty motor wiring."
     ],
     "page": 221
    },
    {
     "code": "Er-09",
     "codes": [
      "Er-09"
     ],
     "kind": "Auto-tuning error",
     "name": "Acceleration Error",
     "meaning": "",
     "checks": [
      "Increase the acceleration time (C1-01).",
      "Disconnect the machine from the motor if possible."
     ],
     "page": 221
    },
    {
     "code": "Er-12",
     "codes": [
      "Er-12"
     ],
     "kind": "Auto-tuning error",
     "name": "Current Detection Error",
     "meaning": "",
     "checks": [
      "Check motor wiring and correct any problems.",
      "Close any magnetic contactors used between motors.",
      "Replace the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative.",
      "Connect the motor and restart Auto-Tuning.",
      "Replace the control board or the entire drive. For instructions on replacing the control board, contact Yaskawa or your nearest sales representative."
     ],
     "page": 221
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
