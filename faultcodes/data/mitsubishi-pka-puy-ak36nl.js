/* Mitsubishi P-Series PKA-AK36NL indoor and PUY-AK36NL outdoor error codes. Transcribed from the manuals named in source. */
(function (root) {
  function e(code, codes, kind, name, meaning, checks, page, section, src) {
    return { code: code, codes: codes, kind: kind, name: name, meaning: meaning, checks: checks, page: page, pageLabel: String(page), section: section, src: src };
  }
  var OUT = "Outdoor unit service manual OCH869B, 10-3. Self-diagnosis action table";
  var IN = "Indoor unit service manual OCH859A, 9-3. Self-diagnosis action table";
  var O = "outdoor", I = "indoor";
  var fam = {
    id: "mitsubishi-pka-puy-ak36nl",
    startupList: "mitsubishi-pka-puy-ak36nl",
    brand: "Mitsubishi Electric",
    family: "P-Series 3-ton cooling only wall-mounted system, PKA-AK36NL indoor and PUY-AK36NL outdoor",
    label: "Mitsubishi PKA-AK36NL / PUY-AK36NL",
    modelPrefixes: ["PKA-AK36NL", "PUY-AK36NL"],
    modelNote: "P-Series 3-ton cooling only wall-mounted system: indoor unit PKA-AK36NL-U1 and outdoor unit PUY-AK36NL-U1 (R454B). Indoor unit codes are from the PKA-AK36NL-U1 service manual OCH859A. Outdoor unit codes are from the PUY-AK36NL-U1 service manual OCH869B. MitsubishiPro lists service reference PUY-AK36NL-U2 as the latest outdoor unit, with its own service manual OCH884; this list uses the U1 manuals. Type the error code shown on the wired remote controller, like P1 or U1.",
    source: {
      name: "Mitsubishi Electric Service Manual, Series PKA Wall Mounted R454B, No. OCH859, Revised Edition-A, July 2025, and Service Manual R454B, outdoor unit, No. OCH869, Revised Edition-B, December 2025",
      url: "https://www.mitsubishipro.com/search?brand=mitsubishi&q=PKA-AK36NL",
      note: "Official Mitsubishi PDFs linked from MitsubishiPro (mitsubishipro.com): indoor service manual https://metuspublicassets.s3.us-east-2.amazonaws.com/next2-automation/assets/OCH859A.pdf and outdoor service manual https://metuspublicassets.s3.us-east-2.amazonaws.com/next2-automation/assets/OCH869B.pdf. Page numbers are PDF pages; the printed page number is the same."
    },
    refrigerant: true,
    codeNote: "Present and past error codes are logged, and they can be displayed on the wired remote controller and control board of outdoor unit. Codes marked indoor are from the indoor unit service manual. Codes marked outdoor are from the outdoor unit service manual. The outdoor manual says to refer to the indoor unit section for the codes starting with P and E.",
    entries: [
      e("P1", ["P1"], "Indoor unit", "Room temperature thermistor (TH1)", "The unit is in 3-minute resume prevention mode if short/open of thermistor is detected. Abnormal if the unit does not reset normally after 3 minutes. Constantly detected during cooling, drying and heating operation. Short: 90°C [194°F] or more. Open: -40°C [-40°F] or less.", [
        "Check resistance value of thermistor.",
        "Check contact failure of connector (CN20) on the indoor controller board.",
        "Check room temperature display on remote controller. Replace indoor controller board if there is abnormal difference with actual room temperature.",
        "Turn the power off, and on again to operate after checking."
      ], 17, IN, I),
      e("P2", ["P2"], "Indoor unit", "Pipe temperature thermistor/Liquid (TH2)", "The unit is in 3-minute resume prevention mode if short/open of thermistor is detected. Abnormal if the unit does not reset normally after 3 minutes. Constantly detected during cooling, drying, and heating (except defrosting) operation. Short: 90°C [194°F] or more. Open: -40°C [-40°F] or less.", [
        "Check resistance value of thermistor.",
        "Check contact failure of connector (CN44) on the indoor controller board.",
        "Check pipe <liquid> temperature with remote controller in test run mode.",
        "Turn the power off, and on again to operate after checking."
      ], 17, IN, I),
      e("P4", ["P4"], "Indoor unit", "Contact failure of drain float switch (CN4F)", "Extract when the connector of drain float switch is disconnected. Constantly detected during cooling operation.", [
        "Check contact failure of float switch connector.",
        "Turn the power on again and check after inserting connector again.",
        "Operate with connector (CN4F) short-circuited. Replace indoor controller board if abnormality reappears."
      ], 17, IN, I),
      e("P5", ["P5"], "Indoor unit", "Drain overflow protection operation", "Suspected abnormality, if drain float switch is detected to be underwater for 1 minute and 30 seconds continuously with drain pump on. Drain pump is abnormal if the condition above is detected during suspended drain pump operation. Constantly detected during drain pump operation.", [
        "Check if drain-up machine works.",
        "Check drain function.",
        "Remove drain float switch connector CN4F and check if it is short (Switch-on) with the moving part of float switch UP, or OPEN with the moving part of float switch down. Replace float switch if it is short with the moving part of float switch down.",
        "Replace indoor controller board if it is short-circuited between CN4F and the drain float switch connector and abnormality reappears."
      ], 17, IN, I),
      e("P6", ["P6"], "Indoor unit", "Freezing/overheating protection is operating", "Freezing protection (Cooling mode): Abnormal if it stays under -15°C [5°F] for 3 minutes again within 16 minutes after 6-minute resume prevention mode. Overheating protection (Heating mode): Abnormal if the temperature of over 70°C [158°F] is detected again within 30 minutes after 6-minute resume prevention mode.", [
        "Check clogging of the filter.",
        "Remove shields.",
        "Check indoor fan motor.",
        "Check outdoor fan motor.",
        "Check operating condition of refrigerant circuit."
      ], 18, IN, I),
      e("P8", ["P8"], "Indoor unit", "Pipe temperature", "Cooling mode: Detected as abnormal when the pipe temperature is not in the cooling range 3 minutes after compressor start and 6 minutes after the liquid or condenser/evaporator pipe is out of cooling range. Heating mode: detected as abnormal when condenser/evaporator pipe temperature is not in heating range within 20 minutes.", [
        "Check pipe <liquid or condenser/evaporator> temperature with room temperature display on remote controller and outdoor controller circuit board.",
        "Check reversed connection of extension pipe or reversed wiring of indoor/outdoor unit connecting wire."
      ], 18, IN, I),
      e("P9", ["P9"], "Indoor unit", "Pipe temperature thermistor/Condenser/Evaporator (TH5)", "The unit is in 3-minute resume prevention mode if short/open of thermistor is detected. Abnormal if the unit does not get back to normal within 3 minutes. Constantly detected during cooling, drying, and heating operation (except defrosting). Short: 90°C [194°F] or more. Open: -40°C [-40°F] or less.", [
        "Check resistance value of thermistor.",
        "Check contact failure of connector (CN44) on the indoor controller board.",
        "Operate in test run mode and check pipe <condenser/evaporator> temperature with outdoor control circuit board.",
        "Turn the power off and on again to operate."
      ], 19, IN, I),
      e("PA", ["PA"], "Indoor unit", "Forced compressor stop (due to water leakage abnormality)", "The unit has a water leakage abnormality when the drain sensor detects water, the drain sensor is abnormal, or the drain float switch detects water for more than 15 minutes. Once the water leakage abnormality is detected, abnormality state will not be released until the main power is reset.", [
        "Check the drain pump.",
        "Check whether water can be drained.",
        "Check the resistance of the float switch.",
        "Check the connector contact failure.",
        "Check the float switch leadwire mounted.",
        "Check the filter clogging.",
        "Check the piping connection.",
        "Check the indoor/outdoor connecting wires."
      ], 19, IN, I),
      e("PB (Pb)", ["PB", "Pb"], "Indoor unit", "Fan motor trouble", "Fan motor trouble.", [
        "Defective fan motor",
        "Defective indoor controller board",
        "Contact failure of fan motor connector"
      ], 19, IN, I),
      e("E0 or E4", ["E0", "E4"], "Indoor unit", "Remote controller transmission error (E0)/signal receiving error (E4)", "Abnormal if main or sub remote controller cannot receive any transmission normally from indoor unit of refrigerant address “0” for 3 minutes. (Error code: E0) Abnormal if indoor controller board cannot receive normally any data from remote controller board or from other indoor controller board for 3 minutes. (Error code: E4)", [
        "Check disconnection or looseness of indoor unit or transmission wire of remote controller.",
        "Set one of the remote controllers “main”, if there is no problem with the action above.",
        "Check wiring of remote controller.",
        "Diagnose remote controllers."
      ], 20, IN, I),
      e("E3 or E5", ["E3", "E5"], "Indoor unit", "Remote controller transmission error (E3)/signal receiving error (E5)", "Abnormal if remote controller could not find blank of transmission path for 6 seconds and could not transmit. (Error code: E3) Abnormal if indoor controller board could not find blank of transmission path. (Error code: E5)", [
        "Set a remote controller to main, and the other to sub.",
        "Remote controller is connected with only one indoor unit.",
        "The address changes to a separate setting.",
        "Diagnose remote controller."
      ], 20, IN, I),
      e("E6", ["E6"], "Indoor unit", "Indoor/outdoor unit communication error (Signal receiving error)", "Abnormal if indoor controller board cannot receive any signal normally for 6 minutes after turning the power on. Abnormal if indoor controller board cannot receive any signal normally for 3 minutes.", [
        "Check LED display on the outdoor control circuit board.",
        "Check disconnection or looseness of indoor/outdoor unit connecting wire of indoor unit or outdoor unit.",
        "Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board or outdoor controller circuit board."
      ], 20, IN, I),
      e("E7", ["E7"], "Indoor unit", "Indoor/outdoor unit communication error (Transmitting error)", "Abnormal if “1” receiving is detected 30 times continuously though indoor controller board has transmitted “0”.", [
        "Turn the power off, and on again to check. If abnormality generates again, replace indoor controller board."
      ], 21, IN, I),
      e("FB (Fb)", ["FB", "Fb"], "Indoor unit", "Indoor controller board", "Abnormal if data cannot be normally read from the nonvolatile memory of the indoor controller board.", [
        "Replace indoor controller board."
      ], 21, IN, I),
      e("E1 or E2", ["E1", "E2"], "Indoor unit", "Remote controller control board", "Abnormal if data cannot be read normally from the nonvolatile memory of the remote controller control board. (Error code: E1) Abnormal if the clock function of remote controller cannot be operated normally. (Error code: E2)", [
        "Replace remote controller."
      ], 21, IN, I),
      e("PL", ["PL"], "Indoor unit", "Abnormal refrigerant circuit", "During Cooling, Drying, or Auto Cooling operation, the following conditions are regarded as failures when detected for 1 second. The compressor continues to run for 30 or more seconds, and the liquid pipe temperature (TH2) or the condenser/evaporator temperature (TH5) is 75°C [167°F] or more. These detected errors will not be cancelled until the power source is reset.", [
        "When this error occurs, be sure to replace the 4-way valve.",
        "Check refrigerant pipes for disconnection or leakage.",
        "After the recovery of refrigerant, vacuum dry the whole refrigerant circuit.",
        "Check refrigerant circuit for operation."
      ], 21, IN, I),

      e("None", ["None"], "Outdoor unit", "No error code", "Abnormalities detected when the power is turned on, with no error code.", [
        "Check power supply breaker.",
        "Check connection of power supply terminal block (TB1).",
        "Check connection of the connector (CNDC) on the outdoor controller circuit board.",
        "Check connection of reactor. (DCL or ACL)",
        "Replace outdoor power circuit board.",
        "Replace outdoor controller circuit board."
      ], 31, OUT, O),
      e("F5", ["F5"], "Outdoor unit", "63H or TRS connector open", "Abnormal if 63H or TRS connector circuit is open for 3 minutes continuously after power supply. 63H: High pressure switch. TRS: Thermal protector.", [
        "Check connection of 63H and TRS connector on outdoor controller circuit board.",
        "Check the 63H and TRS side of connecting wire.",
        "Check continuity by multimeter. Replace the parts if the parts are defective.",
        "Replace outdoor controller circuit board."
      ], 31, OUT, O),
      e("EA", ["EA"], "Outdoor unit", "Miswiring of indoor/outdoor unit connecting wire", "Outdoor controller circuit board can automatically check the number of connected indoor units. Abnormal if the number cannot be checked automatically due to miswiring of indoor/outdoor unit connecting wire, etc. after power is turned on for 4 minutes.", [
        "Check disconnection or looseness or polarity of indoor/outdoor unit connecting wire of indoor and outdoor units.",
        "Check diameter and length of indoor/outdoor unit connecting wire.",
        "Check the number of indoor units that are connected to one outdoor unit.",
        "Turn the power off once and on again to check."
      ], 32, OUT, O),
      e("Eb", ["Eb", "EB"], "Outdoor unit", "Miswiring of indoor/outdoor unit connecting wire (converse wiring or disconnection)", "Outdoor controller circuit board can automatically set the unit number of indoor units. Abnormal if the indoor unit number cannot be set within 4 minutes after power on because of miswiring (converse wiring or disconnection) of indoor/outdoor unit connecting wire.", [
        "Check if refrigerant addresses (SW1-3 to SW1-6 on outdoor controller circuit board) are overlapping in the case of group control system.",
        "Check transmission path and remove the cause."
      ], 32, OUT, O),
      e("EC", ["EC"], "Outdoor unit", "Startup time over", "The unit cannot finish Startup process within 4 minutes after power on.", [
        "Check connection of the indoor/outdoor unit connecting wire.",
        "Check diameter or length of indoor/outdoor unit connecting wire.",
        "2 or more outdoor units have refrigerant address “0” (In the case of group control)."
      ], 32, OUT, O),
      e("U1", ["U1"], "Outdoor unit", "High pressure (High pressure switch 63H operated) / High compressor temperature (Thermal protector TRS operated)", "Abnormal if high pressure switch 63H (4.15 MPa, 602psig) or thermal protector TRS (248°F [120°C]) operated during compressor operation.", [
        "Check indoor unit and repair defect.",
        "Check if stop valve is fully open.",
        "Check piping and repair defect.",
        "Check outdoor unit and repair defect.",
        "Check the detected temperature of outside temperature thermistor on LED display.",
        "Check linear expansion valve.",
        "Check intake superheat.",
        "Check leakage of refrigerant.",
        "Charge additional refrigerant."
      ], 32, OUT, O),
      e("U2", ["U2"], "Outdoor unit", "High discharge temperature", "Abnormal if discharge temperature thermistor (TH4) exceeds 239°F [115°C] or 221°F [105°C] continuously for 5 minutes.", [
        "Check intake superheat.",
        "Check leakage of refrigerant.",
        "Charge additional refrigerant.",
        "Check if stop valve is fully open.",
        "Check linear expansion valve.",
        "After recovering refrigerant, remove water from entire refrigerant circuit under vacuum more than 1 hour."
      ], 33, OUT, O),
      e("U3", ["U3"], "Outdoor unit", "Open/short circuit of outdoor unit temperature thermistor (TH4, TH33)", "Abnormal if open (TH3°C [37°F] or less) or short (217°C [423°F] or more) is detected during compressor operation.", [
        "Check connection of connector (TH4, TH33) on the outdoor controller circuit board.",
        "Check resistance value of TH4, TH33, or temperature by microprocessor."
      ], 33, OUT, O),
      e("U4", ["U4"], "Outdoor unit", "Open/short of outdoor unit thermistors (TH3, TH6, TH7, TH8 and TH32)", "Abnormal if open or short is detected during compressor operation. Open detection differs for each thermistor.", [
        "Check connection of connector (TH3, TH6/TH7, TH32) on the outdoor controller circuit board.",
        "Check breaking of the lead wire for thermistor.",
        "Check resistance value of thermistor or check temperature by microprocessor.",
        "Replace outdoor controller circuit board."
      ], 33, OUT, O),
      e("U5", ["U5"], "Outdoor unit", "Temperature of heat sink", "Abnormal if heat sink thermistor (TH8) detects temperature indicated below. AK36/42: 177°F [81°C].", [
        "Check outdoor fan.",
        "Check airflow path for cooling.",
        "Turn off power and on again to check if U5 is displayed within 30 minutes.",
        "Check resistance value of thermistor (TH8).",
        "Replace outdoor power circuit board.",
        "Replace outdoor controller circuit board."
      ], 34, OUT, O),
      e("U6", ["U6"], "Outdoor unit", "Power module", "Check abnormality by driving power module if overcurrent is detected. (UF or UP error condition)", [
        "Open stop valve.",
        "Check facility of power supply.",
        "Correct the wiring (U·V·W phase) to compressor.",
        "Check compressor.",
        "Replace outdoor power circuit board."
      ], 34, OUT, O),
      e("U7", ["U7"], "Outdoor unit", "Too low superheat due to low discharge temperature", "Abnormal if discharge superheat is continuously detected less than or equal to -15°C for 3 minutes even though linear expansion valve has minimum open pulse after compressor starts operating for 15 minutes.", [
        "Check the installation conditions of discharge thermistor (TH4).",
        "Check the coil of linear expansion valve.",
        "Check the connection or contact of LEV-A and LEV-B on outdoor controller circuit board.",
        "Check linear expansion valve."
      ], 34, OUT, O),
      e("U8", ["U8"], "Outdoor unit", "Outdoor fan motor", "Abnormal if the rotational frequency of fan motor is not detected during DC fan motor operation.", [
        "Failure in the operation of the DC fan motor.",
        "Failure in the outdoor circuit controller board."
      ], 34, OUT, O),
      e("U9", ["U9"], "Outdoor unit", "Overvoltage, undervoltage, power synchronous signal, PFC, or input voltage sensor error", "Detailed codes: 01 Overvoltage error, 02 Undervoltage error, 04 Input current sensor error, 08 Abnormal power synchronous signal, 10 PFC error (Overvoltage/Undervoltage/Overcurrent), 80 Input voltage sensor error. To find out the detail history (latest) about U9 error, turn ON SW2-1, 2-2, and 2-6.", [
        "Check the field facility for the power supply.",
        "Correct the wiring (U.V.W phase) to compressor.",
        "Check ground wiring.",
        "Check CN2 wiring.",
        "Replace outdoor power circuit board.",
        "Replace outdoor controller circuit board."
      ], 35, OUT, O),
      e("UF", ["UF"], "Outdoor unit", "Compressor overcurrent interruption (When compressor locked)", "Abnormal if overcurrent of DC bus or compressor is detected within 30 seconds after compressor starts operating.", [
        "Open stop valve.",
        "Check facility of power supply.",
        "Correct the wiring (U·V·W phase) to compressor.",
        "Check compressor.",
        "Replace outdoor power circuit board.",
        "Check that the DIP switch setting is correct on the outdoor power circuit board."
      ], 36, OUT, O),
      e("UH", ["UH"], "Outdoor unit", "Current sensor error", "It is abnormal for 38A the input current or 10 seconds continuous 34A or more. (AK36/42)", [
        "Replace outdoor power circuit board.",
        "Check the facility of power supply."
      ], 36, OUT, O),
      e("Ud", ["Ud", "UD"], "Outdoor unit", "Overheat protection", "Abnormal if outdoor liquid pipe thermistor (TH3) detects 158°F [70°C] or more during compressor operation.", [
        "Check outdoor unit air passage.",
        "Turn the power off and on again to check the error code. If U4 is displayed, follow the U4 processing direction."
      ], 36, OUT, O),
      e("UL", ["UL"], "Outdoor unit", "Low pressure", "Abnormal if the following conditions are detected continuously for 3 minutes after compressor starts operating for 10 minutes.", [
        "Check stop valve.",
        "Check intake superheat.",
        "Check leakage of refrigerant.",
        "Check additional refrigerant.",
        "Check linear expansion valve.",
        "After recovering refrigerant, remove water from entire refrigerant circuit under vacuum more than 1 hour."
      ], 36, OUT, O),
      e("UP", ["UP"], "Outdoor unit", "Compressor overcurrent interruption", "Abnormal if overcurrent DC bus or compressor is detected after compressor starts operating for 30 seconds.", [
        "Open stop valve.",
        "Check facility of power supply.",
        "Correct the wiring (U·V·W phase) to compressor.",
        "Check indoor/outdoor fan.",
        "Resolve short cycle.",
        "Check compressor."
      ], 37, OUT, O),
      e("E8", ["E8"], "Outdoor unit", "Indoor/outdoor unit communication error (Signal receiving error) (Outdoor unit)", "Abnormal if outdoor controller circuit board could not receive anything normally for 3 minutes.", [
        "Check disconnection or looseness of indoor/outdoor unit connecting wire of indoor or outdoor units.",
        "Turn the power off and on again to check. Replace indoor controller board or outdoor controller circuit board if abnormality is displayed again."
      ], 38, OUT, O),
      e("E9", ["E9"], "Outdoor unit", "Indoor/outdoor unit communication error (Transmitting error) (Outdoor unit)", "Abnormal if “0” receiving is detected 30 times continuously though outdoor controller circuit board has transmitted “1”. Abnormal if outdoor controller circuit board could not find blank of transmission path for 3 minutes.", [
        "Check disconnection or looseness of indoor/outdoor unit connecting wire.",
        "Turn the power off and on again to check. Replace outdoor controller circuit board if abnormality is displayed again."
      ], 38, OUT, O),
      e("EF", ["EF"], "Outdoor unit", "Non defined error code", "This code is displayed when non defined error code is received.", [
        "Turn the power off and on again to check.",
        "Replace indoor controller board or outdoor controller circuit board if abnormality is displayed again."
      ], 38, OUT, O),
      e("EE", ["EE"], "Outdoor unit", "Unauthorized connection of indoor unit and outdoor unit", "Abnormal if a connection of indoor unit and outdoor unit which uses different refrigerant is detected.", [
        "Alter the connection referring to the combination as shown in the Cause column."
      ], 38, OUT, O),
      e("Ed", ["Ed", "ED"], "Outdoor unit", "Serial communication error", "Abnormal if serial communication between outdoor controller circuit board and outdoor power circuit board is defective. Abnormal if communication between outdoor controller circuit board and M-NET board is not available.", [
        "Check connection of each connector CN2 and CN4 between the outdoor controller circuit board and the outdoor power circuit board.",
        "Replace outdoor power circuit board.",
        "Replace outdoor controller circuit board."
      ], 39, OUT, O),
      e("FH", ["FH"], "Outdoor unit", "Refrigerant sensor error", "Abnormal if refrigerant sensor cannot detect errors normally.", [
        "Turn the power off, check the connection of some parts such as connectors and turn the power on again.",
        "When the error has not been cleared, replace the refrigerant sensor."
      ], 39, OUT, O),
      e("FL", ["FL"], "Outdoor unit", "Refrigerant leakage", "Abnormal if the refrigerant leakage detected by a refrigerant sensor.", [
        "Turn off the power after FAN operation is finished. (FAN operation continues for 8 hours.)",
        "Check the indoor unit to detect the part where the refrigerant leaks.",
        "Repair the part where refrigerant leaks.",
        "Turn on the power again.",
        "Replace the refrigerant sensor if the problem is not fixed."
      ], 40, OUT, O),
      e("A0", ["A0"], "Outdoor unit", "Address duplicate definition", "This error is displayed when transmission from the units of same address is detected.", [
        "Search the unit with same address as abnormality is detected.",
        "Check transmission waveform or noise on transmission wire."
      ], 40, OUT, O),
      e("A2", ["A2"], "Outdoor unit", "Hardware error of transmission processor", "Transmission processor intended to transmit “0”, but “1” appeared on transmission wire.", [
        "Check transmission waveform or noise on transmission wire."
      ], 40, OUT, O),
      e("A3", ["A3"], "Outdoor unit", "BUS BUSY", "Abnormal if transmitting signal is not possible for 8–10 minutes continuously because of collision of transmission.", [
        "Check if transmission wire of indoor unit, FRESH MASTER, LOSSNAY, or remote controller is not connected to terminal block for transmission wire of outdoor unit.",
        "Check transmission waveform or noise on transmission wire."
      ], 40, OUT, O),
      e("A6", ["A6"], "Outdoor unit", "Communication error with communication processor", "Defective communication between unit processor and transmission processor.", [
        "Turn off the power supply of outdoor unit, indoor unit, FRESH MASTER, and LOSSNAY at the same time for 2 minutes or more, and turn the power on again."
      ], 40, OUT, O),
      e("A7", ["A7"], "Outdoor unit", "NO ACK signal", "Transmitting side controller detects abnormal if a message was transmitted but there is no reply (ACK) that a message was received. Transmitting side detects abnormality every 30 seconds, 6 times continuously.", [
        "Turn off the power supply of outdoor unit, indoor unit, FRESH MASTER, and LOSSNAY at the same time for 2 minutes or more, and turn the power on again.",
        "Check address switch of abnormality occurred address.",
        "Check disconnection or looseness of transmission wire."
      ], 41, OUT, O),
      e("A8", ["A8"], "Outdoor unit", "M-NET NO RESPONSE", "Abnormal if a message was transmitted and there were reply (ACK) that message was received, but response command does not return. Transmitting side detects abnormality every 30 seconds, 6 times continuously.", [
        "Check transmission waveform or noise on transmission wire.",
        "Turn off the power supply of the outdoor unit, indoor unit, FRESH MASTER, and LOSSNAY at the same time for 2 minutes or more, and turn the power on again."
      ], 43, OUT, O)
    ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== "undefined" ? window : globalThis);
