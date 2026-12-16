/* ABB ACH580 warning and fault codes. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
   "id": "abb-ach580",
   "brand": "ABB",
   "family": "ACH580 HVAC drive",
   "label": "ABB ACH580",
   "modelPrefixes": [
    "ACH580"
   ],
   "modelNote": "Model numbers start with ACH580.",
   "source": {
    "name": "ABB ACH580 HVAC control program firmware manual, 3AXD50000027537 (rev B)",
    "url": "https://cdn.shopify.com/s/files/1/0288/8554/files/EN_ACH580_HVAC_control_program_FW_B_A5_screen.pdf"
   },
   "codeNote": "Codes are 4-character hex codes shown in the event log. The panel also shows the name.",
   "entries": [
    {
     "code": "64FF",
     "codes": [
      "64FF"
     ],
     "kind": "Warning",
     "name": "Fault reset",
     "meaning": "A fault has been reset from the panel, Drive composer PC tool, fieldbus or I/O.",
     "checks": [
      "Event. Informative only."
     ],
     "page": 312
    },
    {
     "code": "A2A1",
     "codes": [
      "A2A1"
     ],
     "kind": "Warning",
     "name": "Current calibration",
     "meaning": "Current offset and gain measurement calibration will occur at next start.",
     "checks": [
      "Informative warning. (See parameter 99.13 ID run requested.)"
     ],
     "page": 312
    },
    {
     "code": "A2B1",
     "codes": [
      "A2B1"
     ],
     "kind": "Warning",
     "name": "Overcurrent",
     "meaning": "Output current has exceeded internal fault limit. In addition to an actual overcurrent situation, this warning may also be caused by an earth fault or supply phase loss.",
     "checks": [
      "Check motor load.",
      "Check acceleration times in parameter group 23 Speed reference ramp (speed control), 26 Torque reference chain (torque control) or 28 Frequency reference chain (frequency control). Also check parameters 46.01 Speed scaling, 46.02 Frequency scaling and 46.03 Torque scaling.",
      "Check motor and motor cable (including phasing and delta/star connection).",
      "Check for an earth fault in motor or motor cables by measuring the insulation resistances of motor and motor cable. See chapter Electrical installation, section Checking the insulation of the assembly in the Hardware manual of the drive.",
      "Check there are no contactors opening and closing in motor cable.",
      "Check that the start-up data in parameter group 99 Motor data corresponds to the motor rating plate.",
      "Check that there are no power factor correction capacitors or surge absorbers in motor cable."
     ],
     "page": 312
    },
    {
     "code": "A2B3",
     "codes": [
      "A2B3"
     ],
     "kind": "Warning",
     "name": "Earth leakage",
     "meaning": "Drive has detected load unbalance typically due to earth fault in motor or motor cable.",
     "checks": [
      "Check there are no power factor correction capacitors or surge absorbers in motor cable.",
      "Check for an earth fault in motor or motor cables by measuring the insulation resistances of motor and motor cable. See chapter Electrical installation, section Checking the insulation of the assembly in the Hardware manual of the drive. If an earth fault is found, fix or change the motor cable and/or motor.",
      "If no earth fault can be detected, contact your local ABB representative."
     ],
     "page": 312
    },
    {
     "code": "A2B4",
     "codes": [
      "A2B4"
     ],
     "kind": "Warning",
     "name": "Short circuit",
     "meaning": "Short-circuit in motor cable(s) or motor.",
     "checks": [
      "Check motor and motor cable for cabling errors.",
      "Check motor and motor cable (including phasing and delta/star connection).",
      "Check for an earth fault in motor or motor cables by measuring the insulation resistances of motor and motor cable. See chapter Electrical installation, section Checking the insulation of the assembly in the Hardware manual of the drive.",
      "Check there are no power factor correction capacitors or surge absorbers in motor cable."
     ],
     "page": 313
    },
    {
     "code": "A2BA",
     "codes": [
      "A2BA"
     ],
     "kind": "Warning",
     "name": "IGBT overload",
     "meaning": "Excessive IGBT junction to case temperature. This warning protects the IGBT(s) and can be activated by a short circuit in the motor cable.",
     "checks": [
      "Check motor cable.",
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 313
    },
    {
     "code": "A3A1",
     "codes": [
      "A3A1"
     ],
     "kind": "Warning",
     "name": "DC link overvoltage",
     "meaning": "Intermediate circuit DC voltage too high (when the drive is stopped).",
     "checks": [
      "Check the supply voltage setting (parameter 95.01 Supply voltage). Note that the wrong setting of the parameter may cause the motor to rush uncontrollably, or may overload the brake chopper or resistor."
     ],
     "page": 313
    },
    {
     "code": "A3A2",
     "codes": [
      "A3A2"
     ],
     "kind": "Warning",
     "name": "DC link undervoltage",
     "meaning": "Intermediate circuit DC voltage too low (when the drive is stopped).",
     "checks": [
      "Check the supply voltage."
     ],
     "page": 313
    },
    {
     "code": "A3AA",
     "codes": [
      "A3AA"
     ],
     "kind": "Warning",
     "name": "DC not charged",
     "meaning": "The voltage of the intermediate DC circuit has not yet risen to operating level.",
     "checks": [
      "If the problem persists, contact your local ABB representative."
     ],
     "page": 313
    },
    {
     "code": "A491",
     "codes": [
      "A491"
     ],
     "kind": "Warning",
     "name": "External temperature 1",
     "meaning": "Measured temperature 1 has exceeded warning limit.",
     "checks": [
      "Check the value of parameter 35.02 Measured temperature 1.",
      "Check the cooling of the motor (or other equipment whose temperature is being measured)."
     ],
     "page": 313,
     "note": "(Editable message text)"
    },
    {
     "code": "A492",
     "codes": [
      "A492"
     ],
     "kind": "Warning",
     "name": "External temperature 2",
     "meaning": "Measured temperature 2 has exceeded warning limit.",
     "checks": [
      "Check the value of parameter 35.03 Measured temperature 2.",
      "Check the cooling of the motor (or other equipment whose temperature is being measured)."
     ],
     "page": 313,
     "note": "(Editable message text)"
    },
    {
     "code": "A4A1",
     "codes": [
      "A4A1"
     ],
     "kind": "Warning",
     "name": "IGBT overtemperature",
     "meaning": "Estimated drive IGBT temperature is excessive.",
     "checks": [
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 313
    },
    {
     "code": "A4A9",
     "codes": [
      "A4A9"
     ],
     "kind": "Warning",
     "name": "Cooling",
     "meaning": "Drive module temperature is excessive.",
     "checks": [
      "Check ambient temperature. If it exceeds 40 °C/104 °F (frames R5…R9) or if it exceeds 50 °C /122 °F (frames R0…R9), ensure that load current does not exceed derated load capacity of drive. See chapter Technical data, section Derating in the Hardware manual of the drive.",
      "Check drive module cooling air flow and fan operation.",
      "Check inside of cabinet and heatsink of drive module for dust pick-up. Clean whenever necessary."
     ],
     "page": 313
    },
    {
     "code": "A4B0",
     "codes": [
      "A4B0"
     ],
     "kind": "Warning",
     "name": "Excess temperature",
     "meaning": "Power unit module temperature is excessive.",
     "checks": [
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 314
    },
    {
     "code": "A4B1",
     "codes": [
      "A4B1"
     ],
     "kind": "Warning",
     "name": "Excess temperature difference",
     "meaning": "High temperature difference between the IGBTs of different phases.",
     "checks": [
      "Check the motor cabling.",
      "Check cooling of drive module(s)."
     ],
     "page": 314
    },
    {
     "code": "A4F6",
     "codes": [
      "A4F6"
     ],
     "kind": "Warning",
     "name": "IGBT temperature",
     "meaning": "Drive IGBT temperature is excessive.",
     "checks": [
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 314
    },
    {
     "code": "A580",
     "codes": [
      "A580"
     ],
     "kind": "Warning",
     "name": "PU communication",
     "meaning": "Communication errors detected between the drive control unit and the power unit.",
     "checks": [
      "Check the connections between the drive control unit and the power unit.",
      "Check the value of parameter 95.04 Control board supply."
     ],
     "page": 314
    },
    {
     "code": "A5A0",
     "codes": [
      "A5A0"
     ],
     "kind": "Warning",
     "name": "Safe torque off",
     "meaning": "Safe torque off function is active, ie safety circuit signal(s) connected to connector STO is lost.",
     "checks": [
      "Check safety circuit connections. For more information, chapter The Safe torque off function in the Hardware manual of the drive and description of parameter 31.22 STO indication run/stop (page 183).",
      "Check the value of parameter 95.04 Control board supply."
     ],
     "page": 314,
     "note": "Programmable warning: 31.22 STO indication run/stop"
    },
    {
     "code": "A5EA",
     "codes": [
      "A5EA"
     ],
     "kind": "Warning",
     "name": "Measurement circuit temperature",
     "meaning": "Problem with internal temperature measurement of the drive.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 314
    },
    {
     "code": "A5EB",
     "codes": [
      "A5EB"
     ],
     "kind": "Warning",
     "name": "PU board powerfail",
     "meaning": "Power unit power supply failure.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 314
    },
    {
     "code": "A5ED",
     "codes": [
      "A5ED"
     ],
     "kind": "Warning",
     "name": "Measurement circuit ADC",
     "meaning": "Measurement circuit fault.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 314
    },
    {
     "code": "A5EE",
     "codes": [
      "A5EE"
     ],
     "kind": "Warning",
     "name": "Measurement circuit DFF",
     "meaning": "Measurement circuit fault.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 314
    },
    {
     "code": "A5EF",
     "codes": [
      "A5EF"
     ],
     "kind": "Warning",
     "name": "PU state feedback",
     "meaning": "State feedback from output phases does not match control signals.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 314
    },
    {
     "code": "A5F0",
     "codes": [
      "A5F0"
     ],
     "kind": "Warning",
     "name": "Charging feedback",
     "meaning": "Charging feedback signal missing.",
     "checks": [
      "Check the feedback signal coming from the charging system."
     ],
     "page": 314
    },
    {
     "code": "A6A4",
     "codes": [
      "A6A4"
     ],
     "kind": "Warning",
     "name": "Motor nominal value",
     "meaning": "The motor parameters are set incorrectly. The drive is not dimensioned correctly.",
     "checks": [
      "Check the settings of the motor configuration parameters in group 99.",
      "Check that the drive is sized correctly for the motor."
     ],
     "page": 314
    },
    {
     "code": "A6A5",
     "codes": [
      "A6A5"
     ],
     "kind": "Warning",
     "name": "No motor data",
     "meaning": "Parameters in group 99 have not been set.",
     "checks": [
      "Check that all the required parameters in group 99 have been set. appear during the start-up and continue until the motor data is entered."
     ],
     "page": 314
    },
    {
     "code": "A6A6",
     "codes": [
      "A6A6"
     ],
     "kind": "Warning",
     "name": "Voltage category unselected",
     "meaning": "The voltage category has not been defined.",
     "checks": [
      "Set voltage category in parameter 95.01 Supply voltage."
     ],
     "page": 314
    },
    {
     "code": "A6D1",
     "codes": [
      "A6D1"
     ],
     "kind": "Warning",
     "name": "FBA A parameter conflict",
     "meaning": "The drive does not have a functionality requested by a PLC, or requested functionality has not been activated.",
     "checks": [
      "Check PLC programming.",
      "Check settings of parameter groups 50 Fieldbus adapter (FBA)."
     ],
     "page": 314
    },
    {
     "code": "A6E5",
     "codes": [
      "A6E5"
     ],
     "kind": "Warning",
     "name": "AI parametrization",
     "meaning": "The current/voltage hardware setting of an analog input does not correspond to parameter settings.",
     "checks": [
      "Check the event log for an auxiliary code.",
      "The code identifies the analog input whose settings are in conflict.",
      "Adjust either the hardware setting (on the drive control unit) or parameter 12.15/12.25. cycling the power or through parameter 96.08 Control board boot) is required to validate any changes in the hardware settings."
     ],
     "page": 315
    },
    {
     "code": "A780",
     "codes": [
      "A780"
     ],
     "kind": "Warning",
     "name": "Motor stall",
     "meaning": "Motor is operating in stall region because of e.g. excessive load or insufficient motor power.",
     "checks": [
      "Check motor load and drive ratings.",
      "Check fault function parameters."
     ],
     "page": 315,
     "note": "Programmable warning: 31.24 Stall function"
    },
    {
     "code": "A791",
     "codes": [
      "A791"
     ],
     "kind": "Warning",
     "name": "Brake resistor",
     "meaning": "Brake resistor broken or not connected.",
     "checks": [
      "Check that a brake resistor has been connected.",
      "Check the condition of the brake resistor."
     ],
     "page": 315
    },
    {
     "code": "A793",
     "codes": [
      "A793"
     ],
     "kind": "Warning",
     "name": "BR excess temperature",
     "meaning": "Brake resistor temperature has exceeded warning limit defined by parameter 43.12 Brake resistor warning limit.",
     "checks": [
      "Stop drive. Let resistor cool down.",
      "Check resistor overload protection function settings (parameter group 43 Brake chopper).",
      "Check warning limit setting, parameter 43.12 Brake resistor warning limit.",
      "Check that the resistor has been dimensioned correctly.",
      "Check that braking cycle meets allowed limits."
     ],
     "page": 315
    },
    {
     "code": "A794",
     "codes": [
      "A794"
     ],
     "kind": "Warning",
     "name": "BR data",
     "meaning": "Brake resistor data has not been given.",
     "checks": [
      "Check the resistor data settings (parameters 43.08…43.10)."
     ],
     "page": 315
    },
    {
     "code": "A79C",
     "codes": [
      "A79C"
     ],
     "kind": "Warning",
     "name": "BC IGBT excess temperature",
     "meaning": "Brake chopper IGBT temperature has exceeded internal warning limit.",
     "checks": [
      "Let chopper cool down.",
      "Check for excessive ambient temperature.",
      "Check for cooling fan failure.",
      "Check for obstructions in the air flow.",
      "Check the dimensioning and cooling of the cabinet.",
      "Check resistor overload protection function settings (parameters 43.06…43.10).",
      "Check minimum allowed resistor value for the chopper being used.",
      "Check that braking cycle meets allowed limits.",
      "Check that drive supply AC voltage is not excessive."
     ],
     "page": 315
    },
    {
     "code": "A7AB",
     "codes": [
      "A7AB"
     ],
     "kind": "Warning",
     "name": "Extension I/O configuration failure",
     "meaning": "Installed CMOD module is not the same as configured.",
     "checks": [
      "Check that the installed module (shown by parameter 15.02 Detected extension module) is the same as selected by parameter 15.01 Extension module type."
     ],
     "page": 315
    },
    {
     "code": "A7C1",
     "codes": [
      "A7C1"
     ],
     "kind": "Warning",
     "name": "FBA A communication",
     "meaning": "Cyclical communication between drive and fieldbus adapter module A or between PLC and fieldbus adapter module A is lost.",
     "checks": [
      "Check status of fieldbus communication. See user documentation of fieldbus interface.",
      "Check settings of parameter groups 50 Fieldbus adapter (FBA), 51 FBA A settings, 52 FBA A data in and 53 FBA A data out.",
      "Check cable connections.",
      "Check if communication master is able to communicate."
     ],
     "page": 316,
     "note": "Programmable warning: 50.02 FBA A comm loss func"
    },
    {
     "code": "A7CE",
     "codes": [
      "A7CE"
     ],
     "kind": "Warning",
     "name": "EFB comm loss",
     "meaning": "Communication break in embedded fieldbus (EFB) communication.",
     "checks": [
      "Check the status of the fieldbus master (online/offline/error etc.).",
      "Check cable connections to the EIA-485/X5 terminals 29, 30 and 31 on the control unit."
     ],
     "page": 316,
     "note": "Programmable warning: 58.14 Communication loss action"
    },
    {
     "code": "A7EE",
     "codes": [
      "A7EE"
     ],
     "kind": "Warning",
     "name": "Panel loss",
     "meaning": "Control panel or PC tool selected as active control location for drive has ceased communicating.",
     "checks": [
      "Check PC tool or control panel connection.",
      "Check control panel connector.",
      "Check mounting platform if being used.",
      "Disconnect and reconnect the control panel."
     ],
     "page": 316,
     "note": "Programmable warning: 49.05 Communication loss action"
    },
    {
     "code": "A8A0",
     "codes": [
      "A8A0"
     ],
     "kind": "Warning",
     "name": "AI supervision",
     "meaning": "An analog signal is outside the limits specified for the analog input.",
     "checks": [
      "Check signal level at the analog input.",
      "Check the wiring connected to the input.",
      "Check the minimum and maximum limits of the input in parameter group 12 Standard AI."
     ],
     "page": 316,
     "note": "Programmable warning: 12.03 AI supervision function"
    },
    {
     "code": "A8A1",
     "codes": [
      "A8A1"
     ],
     "kind": "Warning",
     "name": "RO life warning 0001 0002 0003",
     "meaning": "The relay has changed states more than the recommended number of times. Relay output 1 Relay output 2 Relay output 3",
     "checks": [
      "Change the control board or stop using the relay output.",
      "Change the control board or stop using relay output 1.",
      "Change the control board or stop using relay output 2.",
      "Change the control board or stop using relay output 3."
     ],
     "page": 316
    },
    {
     "code": "A8A2",
     "codes": [
      "A8A2"
     ],
     "kind": "Warning",
     "name": "RO toggle warning 0001 0002 0003",
     "meaning": "The relay output is changing states faster than recommended, eg. if a fast changing frequency signal is connected to it. The relay lifetime will be exceeded shortly. Relay output 1 Relay output 2 Relay output 3",
     "checks": [
      "Replace the signal connected to the relay output source with a less frequently changing signal.",
      "Select a different signal with parameter 10.24 RO1 source.",
      "Select a different signal with parameter 10.27 RO2 source.",
      "Select a different signal with parameter 10.30 RO3 source."
     ],
     "page": 316
    },
    {
     "code": "A8B0",
     "codes": [
      "A8B0"
     ],
     "kind": "Warning",
     "name": "Signal supervision",
     "meaning": "Warning generated by the signal supervision function 1.",
     "checks": [
      "Check the source of the warning (parameter 32.07 Supervision 1 signal)."
     ],
     "page": 316,
     "note": "(Editable message text) Programmable warning: 32.06 Supervision 1 action"
    },
    {
     "code": "A8B1",
     "codes": [
      "A8B1"
     ],
     "kind": "Warning",
     "name": "Signal supervision",
     "meaning": "Warning generated by the signal supervision function 2.",
     "checks": [
      "Check the source of the warning (parameter 32.17 Supervision 2 signal)."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 32.16 Supervision 2 action"
    },
    {
     "code": "A8B2",
     "codes": [
      "A8B2"
     ],
     "kind": "Warning",
     "name": "Signal supervision",
     "meaning": "Warning generated by the signal supervision function 3.",
     "checks": [
      "Check the source of the warning (parameter 32.27 Supervision 3 signal)."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 32.26 Supervision 3 action"
    },
    {
     "code": "A8B3",
     "codes": [
      "A8B3"
     ],
     "kind": "Warning",
     "name": "Signal supervision",
     "meaning": "Warning generated by the signal supervision function 4.",
     "checks": [
      "Check the source of the warning (parameter 32.37 Supervision 4 signal)."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 32.36 Supervision 4 action"
    },
    {
     "code": "A8B4",
     "codes": [
      "A8B4"
     ],
     "kind": "Warning",
     "name": "Signal supervision",
     "meaning": "Warning generated by the signal supervision function 5.",
     "checks": [
      "Check the source of the warning (parameter 32.47 Supervision 5 signal)."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 32.46 Supervision 5 action"
    },
    {
     "code": "A8B5",
     "codes": [
      "A8B5"
     ],
     "kind": "Warning",
     "name": "Signal supervision",
     "meaning": "Warning generated by the signal supervision function 6.",
     "checks": [
      "Check the source of the warning (parameter 32.57 Supervision 6 signal)."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 32.56 Supervision 6 action"
    },
    {
     "code": "A8C0",
     "codes": [
      "A8C0"
     ],
     "kind": "Warning",
     "name": "ULC invalid speed table",
     "meaning": "User load curve: X-axis points (speed) are not valid.",
     "checks": [
      "Check that points fulfill conditions. See parameter 37.11 ULC speed table point 1."
     ],
     "page": 317
    },
    {
     "code": "A8C1",
     "codes": [
      "A8C1"
     ],
     "kind": "Warning",
     "name": "ULC overload warning",
     "meaning": "User load curve: Signal has been too long over the overload curve.",
     "checks": [
      "See parameter 37.03 ULC overload actions."
     ],
     "page": 317
    },
    {
     "code": "A8C4",
     "codes": [
      "A8C4"
     ],
     "kind": "Warning",
     "name": "ULC underload warning",
     "meaning": "User load curve: Signal has been too long under the underload curve.",
     "checks": [
      "See parameter 37.04 ULC underload actions."
     ],
     "page": 317
    },
    {
     "code": "A8C5",
     "codes": [
      "A8C5"
     ],
     "kind": "Warning",
     "name": "ULC invalid underload table",
     "meaning": "User load curve: Underload curve points are not valid.",
     "checks": [
      "Check that points fulfill conditions. See parameter 37.21 ULC underload point 1."
     ],
     "page": 317
    },
    {
     "code": "A8C6",
     "codes": [
      "A8C6"
     ],
     "kind": "Warning",
     "name": "ULC invalid overload table",
     "meaning": "User load curve: Overload curve points are not valid.",
     "checks": [
      "Check that points fulfill conditions. See parameter 37.31 ULC overload point 1."
     ],
     "page": 317
    },
    {
     "code": "A8C8",
     "codes": [
      "A8C8"
     ],
     "kind": "Warning",
     "name": "ULC invalid frequency table",
     "meaning": "User load curve: X-axis points (frequency) are not valid.",
     "checks": [
      "Check that points fulfill conditions. - 500.0 Hz < 37.16 < 37.17 < 37.18 < 37.19 < 37.20 < 500.0 Hz. See parameter 37.16 ULC frequency table point 1."
     ],
     "page": 317
    },
    {
     "code": "A981",
     "codes": [
      "A981"
     ],
     "kind": "Warning",
     "name": "External warning 1",
     "meaning": "Fault in external device 1.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.01 External event 1 source."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 31.01 External event 1 source 31.02 External event 1 type"
    },
    {
     "code": "A982",
     "codes": [
      "A982"
     ],
     "kind": "Warning",
     "name": "External warning 2",
     "meaning": "Fault in external device 2.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.03 External event 2 source."
     ],
     "page": 317,
     "note": "(Editable message text) Programmable warning: 31.03 External event 2 source 31.04 External event 2 type"
    },
    {
     "code": "A983",
     "codes": [
      "A983"
     ],
     "kind": "Warning",
     "name": "External warning 3",
     "meaning": "Fault in external device 3.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.05 External event 3 source."
     ],
     "page": 318,
     "note": "(Editable message text) Programmable warning: 31.05 External event 3 source 31.06 External event 3 type"
    },
    {
     "code": "A984",
     "codes": [
      "A984"
     ],
     "kind": "Warning",
     "name": "External warning 4",
     "meaning": "Fault in external device 4.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.07 External event 4 source."
     ],
     "page": 318,
     "note": "(Editable message text) Programmable warning: 31.07 External event 4 source 31.08 External event 4 type"
    },
    {
     "code": "A985",
     "codes": [
      "A985"
     ],
     "kind": "Warning",
     "name": "External warning 5",
     "meaning": "Fault in external device 5.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.09 External event 5 source."
     ],
     "page": 318,
     "note": "(Editable message text) Programmable warning: 31.09 External event 5 source 31.10 External event 5 type"
    },
    {
     "code": "AF88",
     "codes": [
      "AF88"
     ],
     "kind": "Warning",
     "name": "Season configuration warning",
     "meaning": "You have configured a season which starts before the previous season.",
     "checks": [
      "Configure the seasons with increasing start dates, see parameters 34.60 Season 1 start date…34.63 Season 4 start date."
     ],
     "page": 318
    },
    {
     "code": "AF8C",
     "codes": [
      "AF8C"
     ],
     "kind": "Warning",
     "name": "Process PID sleep mode",
     "meaning": "The drive is entering sleep mode.",
     "checks": [
      "Informative warning. See section Sleep and boost functions for process PID control (page 64), and parameters 40.43…40.48."
     ],
     "page": 318
    },
    {
     "code": "AFAA",
     "codes": [
      "AFAA"
     ],
     "kind": "Warning",
     "name": "Autoreset",
     "meaning": "A fault is about to be autoreset.",
     "checks": [
      "Informative warning. See the settings in parameter group 31 Fault functions."
     ],
     "page": 318
    },
    {
     "code": "AFE1",
     "codes": [
      "AFE1"
     ],
     "kind": "Warning",
     "name": "Emergency stop (off2)",
     "meaning": "Drive has received an emergency stop (mode selection off2) command.",
     "checks": [
      "Check that it is safe to continue operation. Then return emergency stop push button to normal position. Restart drive."
     ],
     "page": 318
    },
    {
     "code": "AFE2",
     "codes": [
      "AFE2"
     ],
     "kind": "Warning",
     "name": "Emergency stop (off1 or off3)",
     "meaning": "Drive has received an emergency stop (mode selection off1 or off3) command.",
     "checks": [
      "If the emergency stop was unintentional, check the source selected by parameter 21.05 Emergency stop source."
     ],
     "page": 318
    },
    {
     "code": "AFE9",
     "codes": [
      "AFE9"
     ],
     "kind": "Warning",
     "name": "Start delay",
     "meaning": "The start delay is active and the drive will start the motor after a predefined delay.",
     "checks": [
      "Informative warning. See parameter 21.22 Start delay."
     ],
     "page": 318
    },
    {
     "code": "AFEC",
     "codes": [
      "AFEC"
     ],
     "kind": "Warning",
     "name": "External power signal missing",
     "meaning": "95.04 Control board supply is set to External 24V but no voltage is connected to the control unit.",
     "checks": [
      "Check the external 24 V DC power supply to the control unit, or change the setting of parameter 95.04."
     ],
     "page": 318
    },
    {
     "code": "AFF6",
     "codes": [
      "AFF6"
     ],
     "kind": "Warning",
     "name": "Identification run",
     "meaning": "Motor ID run will occur at next start.",
     "checks": [
      "Informative warning."
     ],
     "page": 318
    },
    {
     "code": "B5A0",
     "codes": [
      "B5A0"
     ],
     "kind": "Warning",
     "name": "STO event",
     "meaning": "Safe torque off function is active, ie. safety circuit signal(s) connected to connector STO is lost.",
     "checks": [
      "Check safety circuit connections. For more information, see chapter The Safe torque off function in the Hardware manual of the drive and description of parameter 31.22 STO indication run/stop (page 183)."
     ],
     "page": 318,
     "note": "Programmable event: 31.22 STO indication run/stop"
    },
    {
     "code": "1080",
     "codes": [
      "1080"
     ],
     "kind": "Fault",
     "name": "Backup/Restore timeout",
     "meaning": "Panel or PC tool has failed to communicate with the drive when backup was being made or restored.",
     "checks": [
      "Request backup or restore again."
     ],
     "page": 319
    },
    {
     "code": "1081",
     "codes": [
      "1081"
     ],
     "kind": "Fault",
     "name": "Rating ID fault",
     "meaning": "Drive software has not been able to read the rating ID of the drive.",
     "checks": [
      "Reset the fault to make the drive try to reread the rating ID.",
      "If the fault reappears, cycle the power to the drive. You may have to be repeat this.",
      "If the fault persists, contact your local ABB representative."
     ],
     "page": 319
    },
    {
     "code": "2310",
     "codes": [
      "2310"
     ],
     "kind": "Fault",
     "name": "Overcurrent",
     "meaning": "Output current has exceeded internal fault limit. In addition to an actual overcurrent situation, this fault may also be caused by an earth fault or supply phase loss.",
     "checks": [
      "Check motor load.",
      "Check acceleration times in parameter group 23 Speed reference ramp (speed control), 26 Torque reference chain (torque control) or 28 Frequency reference chain (frequency control). Also check parameters 46.01 Speed scaling, 46.02 Frequency scaling and 46.03 Torque scaling.",
      "Check motor and motor cable (including phasing and delta/star connection).",
      "Check there are no contactors opening and closing in motor cable.",
      "Check that the start-up data in parameter group 99 corresponds to the motor rating plate.",
      "Check that there are no power factor correction capacitors or surge absorbers in motor cable.",
      "Check for an earth fault in motor or motor cables by measuring the insulation resistances of motor and motor cable. See chapter Electrical installation, section Checking the insulation of the assembly in the Hardware manual of the drive."
     ],
     "page": 319
    },
    {
     "code": "2330",
     "codes": [
      "2330"
     ],
     "kind": "Fault",
     "name": "Earth leakage",
     "meaning": "Drive has detected load unbalance typically due to earth fault in motor or motor cable.",
     "checks": [
      "Check there are no power factor correction capacitors or surge absorbers in motor cable.",
      "Check for an earth fault in motor or motor cables by measuring the insulation resistances of motor and motor cable.",
      "Try running the motor in scalar control mode if allowed. (See parameter 99.04 Motor control mode.)",
      "If no earth fault can be detected, contact your local ABB representative."
     ],
     "page": 319,
     "note": "Programmable fault: 31.20 Earth fault"
    },
    {
     "code": "2340",
     "codes": [
      "2340"
     ],
     "kind": "Fault",
     "name": "Short circuit",
     "meaning": "Short-circuit in motor cable(s) or motor",
     "checks": [
      "Check motor and motor cable for cabling errors.",
      "Check there are no power factor correction capacitors or surge absorbers in motor cable.",
      "Cycle the power to the drive."
     ],
     "page": 319
    },
    {
     "code": "2381",
     "codes": [
      "2381"
     ],
     "kind": "Fault",
     "name": "IGBT overload",
     "meaning": "Excessive IGBT junction to case temperature. This fault protects the IGBT(s) and can be activated by a short circuit in the motor cable.",
     "checks": [
      "Check motor cable.",
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 320
    },
    {
     "code": "3130",
     "codes": [
      "3130"
     ],
     "kind": "Fault",
     "name": "Input phase loss",
     "meaning": "Intermediate circuit DC voltage is oscillating due to missing input power line phase or blown fuse.",
     "checks": [
      "Check input power line fuses.",
      "Check for loose power cable connections.",
      "Check for input power supply imbalance."
     ],
     "page": 320,
     "note": "Programmable fault: 31.21 Supply phase loss"
    },
    {
     "code": "3181",
     "codes": [
      "3181"
     ],
     "kind": "Fault",
     "name": "Wiring or earth fault",
     "meaning": "Incorrect input power and motor cable connection (ie. input power cable is connected to drive motor connection).",
     "checks": [
      "Check input power connections."
     ],
     "page": 320,
     "note": "Programmable fault: 31.23 Wiring or earth fault"
    },
    {
     "code": "3210",
     "codes": [
      "3210"
     ],
     "kind": "Fault",
     "name": "DC link overvoltage",
     "meaning": "Excessive intermediate circuit DC voltage.",
     "checks": [
      "Check that overvoltage control is on (parameter 30.30 Overvoltage control).",
      "Check that the supply voltage matches the nominal input voltage of the drive.",
      "Check the supply line for static or transient overvoltage.",
      "Check brake chopper and resistor (if present).",
      "Check deceleration time.",
      "Use coast-to-stop function (if applicable).",
      "Retrofit drive with brake chopper and brake resistor.",
      "Check that the brake resistor is dimensioned properly and the resistance is between acceptable range for the drive."
     ],
     "page": 320
    },
    {
     "code": "3220",
     "codes": [
      "3220"
     ],
     "kind": "Fault",
     "name": "DC link undervoltage",
     "meaning": "Intermediate circuit DC voltage is not sufficient because of a missing supply phase, blown fuse or fault in the rectifier bridge.",
     "checks": [
      "Check supply cabling, fuses and switchgear."
     ],
     "page": 320
    },
    {
     "code": "3381",
     "codes": [
      "3381"
     ],
     "kind": "Fault",
     "name": "Output phase loss",
     "meaning": "Motor circuit fault due to missing motor connection (all three phases are not connected).",
     "checks": [
      "Connect motor cable."
     ],
     "page": 320,
     "note": "Programmable fault: 31.19 Motor phase loss"
    },
    {
     "code": "4110",
     "codes": [
      "4110"
     ],
     "kind": "Fault",
     "name": "Control board temperature",
     "meaning": "Control board temperature is too high.",
     "checks": [
      "Check proper cooling of the drive.",
      "Check the auxiliary cooling fan."
     ],
     "page": 320
    },
    {
     "code": "4210",
     "codes": [
      "4210"
     ],
     "kind": "Fault",
     "name": "IGBT overtemperature",
     "meaning": "Estimated drive IGBT temperature is excessive.",
     "checks": [
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 320
    },
    {
     "code": "4290",
     "codes": [
      "4290"
     ],
     "kind": "Fault",
     "name": "Cooling",
     "meaning": "Drive module temperature is excessive.",
     "checks": [
      "Check ambient temperature. If it exceeds 40 °C/104 °F (frames R5…R9) or if it exceeds 50 °C /122 °F (frames R0…R9), ensure that load current does not exceed derated load capacity of drive. See chapter Technical data, section Derating in the Hardware manual of the drive.",
      "Check drive module cooling air flow and fan operation.",
      "Check inside of cabinet and heatsink of drive module for dust pick-up. Clean whenever necessary."
     ],
     "page": 321
    },
    {
     "code": "42F1",
     "codes": [
      "42F1"
     ],
     "kind": "Fault",
     "name": "IGBT temperature",
     "meaning": "Drive IGBT temperature is excessive.",
     "checks": [
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 321
    },
    {
     "code": "4310",
     "codes": [
      "4310"
     ],
     "kind": "Fault",
     "name": "Excess temperature",
     "meaning": "Power unit module temperature is excessive.",
     "checks": [
      "Check ambient conditions.",
      "Check air flow and fan operation.",
      "Check heatsink fins for dust pick-up.",
      "Check motor power against drive power."
     ],
     "page": 321
    },
    {
     "code": "4380",
     "codes": [
      "4380"
     ],
     "kind": "Fault",
     "name": "Excess temperature difference",
     "meaning": "High temperature difference between the IGBTs of different phases.",
     "checks": [
      "Check the motor cabling.",
      "Check cooling of drive module(s)."
     ],
     "page": 321
    },
    {
     "code": "4981",
     "codes": [
      "4981"
     ],
     "kind": "Fault",
     "name": "External temperature 1",
     "meaning": "Measured temperature 1 has exceeded fault limit.",
     "checks": [
      "Check the value of parameter 35.02 Measured temperature 1.",
      "Check the cooling of the motor (or other equipment whose temperature is being measured)."
     ],
     "page": 321,
     "note": "(Editable message text)"
    },
    {
     "code": "4982",
     "codes": [
      "4982"
     ],
     "kind": "Fault",
     "name": "External temperature 2",
     "meaning": "Measured temperature 2 has exceeded fault limit.",
     "checks": [
      "Check the value of parameter 35.03 Measured temperature 2.",
      "Check the cooling of the motor (or other equipment whose temperature is being measured)."
     ],
     "page": 321,
     "note": "(Editable message text)"
    },
    {
     "code": "5081",
     "codes": [
      "5081"
     ],
     "kind": "Fault",
     "name": "Auxiliary fan broken",
     "meaning": "An auxiliary cooling fan (connected to the fan connectors on the control unit) is stuck or disconnected.",
     "checks": [
      "Check auxiliary fan(s) and connection(s).",
      "Replace fan if faulty.",
      "Make sure the front cover of the drive module is in place and tightened.",
      "Reboot the control unit (using parameter 96.08 Control board boot) or by cycling power."
     ],
     "page": 321
    },
    {
     "code": "5090",
     "codes": [
      "5090"
     ],
     "kind": "Fault",
     "name": "STO hardware failure",
     "meaning": "STO hardware diagnostics has detected hardware failure.",
     "checks": [
      "Contact your local ABB representative for hardware replacement."
     ],
     "page": 321
    },
    {
     "code": "5091",
     "codes": [
      "5091"
     ],
     "kind": "Fault",
     "name": "Safe torque off",
     "meaning": "Safe torque off function is active, ie. safety circuit signal(s) connected to connector STO is broken during start or run.",
     "checks": [
      "Check safety circuit connections. For more information, see chapter The Safe torque off function in the Hardware manual of the drive and description of parameter 31.22 STO indication run/stop (page 183).",
      "Check the value of parameter 95.04 Control board supply."
     ],
     "page": 321,
     "note": "Programmable fault: 31.22 STO indication run/stop"
    },
    {
     "code": "5092",
     "codes": [
      "5092"
     ],
     "kind": "Fault",
     "name": "PU logic error",
     "meaning": "Power unit memory has cleared.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 321
    },
    {
     "code": "5093",
     "codes": [
      "5093"
     ],
     "kind": "Fault",
     "name": "Rating ID mismatch",
     "meaning": "The hardware of the drive does not match the information stored in the memory. This may occur eg. after a firmware update.",
     "checks": [
      "Cycle the power to the drive. You may have to be repeat this."
     ],
     "page": 322
    },
    {
     "code": "5094",
     "codes": [
      "5094"
     ],
     "kind": "Fault",
     "name": "Measurement circuit temperature",
     "meaning": "Problem with internal temperature measurement of the drive.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "50A0",
     "codes": [
      "50A0"
     ],
     "kind": "Fault",
     "name": "Fan",
     "meaning": "Cooling fan stuck or disconnected.",
     "checks": [
      "Check fan operation and connection.",
      "Replace fan if faulty."
     ],
     "page": 322
    },
    {
     "code": "5681",
     "codes": [
      "5681"
     ],
     "kind": "Fault",
     "name": "PU communication",
     "meaning": "Communication errors detected between the drive control unit and the power unit.",
     "checks": [
      "Check the connection between the drive control unit and the power unit.",
      "Check the value of parameter 95.04 Control board supply."
     ],
     "page": 322
    },
    {
     "code": "5682",
     "codes": [
      "5682"
     ],
     "kind": "Fault",
     "name": "Power unit lost",
     "meaning": "Connection between the drive control unit and the power unit is lost.",
     "checks": [
      "Check the connection between the control unit and the power unit."
     ],
     "page": 322
    },
    {
     "code": "5690",
     "codes": [
      "5690"
     ],
     "kind": "Fault",
     "name": "PU communication internal",
     "meaning": "Internal communication error.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "5691",
     "codes": [
      "5691"
     ],
     "kind": "Fault",
     "name": "Measurement circuit ADC",
     "meaning": "Measurement circuit fault.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "5692",
     "codes": [
      "5692"
     ],
     "kind": "Fault",
     "name": "PU board powerfail",
     "meaning": "Power unit power supply failure.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "5693",
     "codes": [
      "5693"
     ],
     "kind": "Fault",
     "name": "Measurement circuit DFF",
     "meaning": "Measurement circuit fault.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "5696",
     "codes": [
      "5696"
     ],
     "kind": "Fault",
     "name": "PU state feedback",
     "meaning": "State feedback from output phases does not match control signals.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "5697",
     "codes": [
      "5697"
     ],
     "kind": "Fault",
     "name": "Charging feedback",
     "meaning": "Charging feedback signal missing.",
     "checks": [
      "Check the feedback signal coming from the charging system"
     ],
     "page": 322
    },
    {
     "code": "6181",
     "codes": [
      "6181"
     ],
     "kind": "Fault",
     "name": "FPGA version incompatible",
     "meaning": "Firmware and FPGA versions are incompatible.",
     "checks": [
      "Reboot the control unit (using parameter 96.08 Control board boot) or by cycling power. If the problem persists, contact your local ABB representative"
     ],
     "page": 322
    },
    {
     "code": "6306",
     "codes": [
      "6306"
     ],
     "kind": "Fault",
     "name": "FBA A mapping file",
     "meaning": "Fieldbus adapter A mapping file read error.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 322
    },
    {
     "code": "6481",
     "codes": [
      "6481"
     ],
     "kind": "Fault",
     "name": "Task overload",
     "meaning": "Internal fault.",
     "checks": [
      "Reboot the control unit (using parameter 96.08 Control board boot) or by cycling power. If the problem persists, contact your local ABB representative"
     ],
     "page": 322
    },
    {
     "code": "6487",
     "codes": [
      "6487"
     ],
     "kind": "Fault",
     "name": "Stack overflow",
     "meaning": "Internal fault.",
     "checks": [
      "Reboot the control unit (using parameter 96.08 Control board boot) or by cycling power. If the problem persists, contact your local ABB representative"
     ],
     "page": 322
    },
    {
     "code": "64A1",
     "codes": [
      "64A1"
     ],
     "kind": "Fault",
     "name": "Internal file load",
     "meaning": "File read error.",
     "checks": [
      "Reboot the control unit (using parameter 96.08 Control board boot) or by cycling power. If the problem persists, contact your local ABB representative"
     ],
     "page": 322
    },
    {
     "code": "64B2",
     "codes": [
      "64B2"
     ],
     "kind": "Fault",
     "name": "User set fault",
     "meaning": "Loading of user parameter set failed because • requested set does not exist • set is not compatible with control program • drive was switched off during loading.",
     "checks": [
      "Ensure that a valid user parameter set exists. Reload if uncertain."
     ],
     "page": 323
    },
    {
     "code": "64E1",
     "codes": [
      "64E1"
     ],
     "kind": "Fault",
     "name": "Kernel overload",
     "meaning": "Operating system error.",
     "checks": [
      "Reboot the control unit (using parameter 96.08 Control board boot) or by cycling power. If the problem persists, contact your local ABB representative"
     ],
     "page": 323
    },
    {
     "code": "6581",
     "codes": [
      "6581"
     ],
     "kind": "Fault",
     "name": "Parameter system",
     "meaning": "Parameter load or save failed.",
     "checks": [
      "Try forcing a save using parameter 96.07 Parameter save manually. Retry."
     ],
     "page": 323
    },
    {
     "code": "65A1",
     "codes": [
      "65A1"
     ],
     "kind": "Fault",
     "name": "FBA A parameter conflict",
     "meaning": "The drive does not have a functionality requested by PLC, or requested functionality has not been activated.",
     "checks": [
      "Check PLC programming.",
      "Check settings of parameter groups 50 Fieldbus adapter (FBA) and 51 FBA A settings."
     ],
     "page": 323
    },
    {
     "code": "6681",
     "codes": [
      "6681"
     ],
     "kind": "Fault",
     "name": "EFB comm loss",
     "meaning": "Communication break in embedded fieldbus (EFB) communication.",
     "checks": [
      "Check the status of the fieldbus master (online/offline/error etc.).",
      "Check cable connections to the EIA-485/X5 terminals 29, 30 and 31 on the control unit."
     ],
     "page": 323,
     "note": "Programmable fault: 58.14 Communication loss action"
    },
    {
     "code": "6682",
     "codes": [
      "6682"
     ],
     "kind": "Fault",
     "name": "EFB config file",
     "meaning": "Embedded fieldbus (EFB) configuration file could not be read.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 323
    },
    {
     "code": "6683",
     "codes": [
      "6683"
     ],
     "kind": "Fault",
     "name": "EFB invalid parameterization",
     "meaning": "Embedded fieldbus (EFB) parameter settings inconsistent or not compatible with selected protocol.",
     "checks": [
      "Check the settings in parameter group 58 Embedded fieldbus."
     ],
     "page": 323
    },
    {
     "code": "6684",
     "codes": [
      "6684"
     ],
     "kind": "Fault",
     "name": "EFB load fault",
     "meaning": "Embedded fieldbus (EFB) protocol firmware could not be loaded. Version mismatch between EFB protocol firmware and drive firmware.",
     "checks": [
      "Contact your local ABB representative."
     ],
     "page": 323
    },
    {
     "code": "6685",
     "codes": [
      "6685"
     ],
     "kind": "Fault",
     "name": "EFB fault 2",
     "meaning": "Fault reserved for the EFB protocol application.",
     "checks": [
      "Check the documentation of the protocol."
     ],
     "page": 323
    },
    {
     "code": "6686",
     "codes": [
      "6686"
     ],
     "kind": "Fault",
     "name": "EFB fault 3",
     "meaning": "Fault reserved for the EFB protocol application.",
     "checks": [
      "Check the documentation of the protocol."
     ],
     "page": 323
    },
    {
     "code": "6882",
     "codes": [
      "6882"
     ],
     "kind": "Fault",
     "name": "Text 32-bit table overflow",
     "meaning": "Internal fault.",
     "checks": [
      "Reset the fault. Contact your local ABB representative if the fault persists."
     ],
     "page": 323
    },
    {
     "code": "6885",
     "codes": [
      "6885"
     ],
     "kind": "Fault",
     "name": "Text file overflow",
     "meaning": "Internal fault.",
     "checks": [
      "Reset the fault. Contact your local ABB representative if the fault persists."
     ],
     "page": 323
    },
    {
     "code": "7081",
     "codes": [
      "7081"
     ],
     "kind": "Fault",
     "name": "Control panel loss",
     "meaning": "Control panel or PC tool selected as active control location for drive has ceased communicating.",
     "checks": [
      "Check PC tool or control panel connection.",
      "Check control panel connector.",
      "Disconnect and reconnect the control panel."
     ],
     "page": 323,
     "note": "Programmable fault: 49.05 Communication loss action"
    },
    {
     "code": "7121",
     "codes": [
      "7121"
     ],
     "kind": "Fault",
     "name": "Motor stall",
     "meaning": "Motor is operating in stall region because of e.g. excessive load or insufficient motor power.",
     "checks": [
      "Check motor load and drive ratings.",
      "Check fault function parameters."
     ],
     "page": 323,
     "note": "Programmable fault: 31.24 Stall function"
    },
    {
     "code": "7181",
     "codes": [
      "7181"
     ],
     "kind": "Fault",
     "name": "Brake resistor",
     "meaning": "Brake resistor broken or not connected.",
     "checks": [
      "Check that a brake resistor has been connected.",
      "Check the condition of the brake resistor.",
      "Check the dimensioning of the brake resistor."
     ],
     "page": 324
    },
    {
     "code": "7183",
     "codes": [
      "7183"
     ],
     "kind": "Fault",
     "name": "BR excess temperature",
     "meaning": "Brake resistor temperature has exceeded fault limit defined by parameter 43.11 Brake resistor fault limit.",
     "checks": [
      "Stop drive. Let resistor cool down.",
      "Check resistor overload protection function settings (parameter group 43 Brake chopper).",
      "Check fault limit setting, parameter 43.11 Brake resistor fault limit.",
      "Check that braking cycle meets allowed limits."
     ],
     "page": 324
    },
    {
     "code": "7184",
     "codes": [
      "7184"
     ],
     "kind": "Fault",
     "name": "Brake resistor wiring",
     "meaning": "Brake resistor short circuit or brake chopper control fault.",
     "checks": [
      "Check brake chopper and brake resistor connection.",
      "Ensure brake resistor is not damaged."
     ],
     "page": 324
    },
    {
     "code": "7191",
     "codes": [
      "7191"
     ],
     "kind": "Fault",
     "name": "BC short circuit",
     "meaning": "Short circuit in brake chopper IGBT.",
     "checks": [
      "Ensure brake resistor is connected and not damaged.",
      "Check the electrical specifications of the brake resistor against chapter Resistor braking in the Hardware manual of the drive.",
      "Replace brake chopper (if replaceable)."
     ],
     "page": 324
    },
    {
     "code": "7192",
     "codes": [
      "7192"
     ],
     "kind": "Fault",
     "name": "BC IGBT excess temperature",
     "meaning": "Brake chopper IGBT temperature has exceeded internal fault limit.",
     "checks": [
      "Let chopper cool down.",
      "Check for excessive ambient temperature.",
      "Check for cooling fan failure.",
      "Check for obstructions in the air flow.",
      "Check resistor overload protection function settings (parameter group 43 Brake chopper).",
      "Check that braking cycle meets allowed limits.",
      "Check that drive supply AC voltage is not excessive."
     ],
     "page": 324
    },
    {
     "code": "7310",
     "codes": [
      "7310"
     ],
     "kind": "Fault",
     "name": "Overspeed",
     "meaning": "Motor is turning faster than highest allowed speed due to incorrectly set minimum/maximum speed, insufficient braking torque or changes in load when using torque reference.",
     "checks": [
      "Check minimum/maximum speed settings, parameters 30.11 Minimum speed and 30.12 Maximum speed.",
      "Check adequacy of motor braking torque.",
      "Check applicability of torque control.",
      "Check need for brake chopper and resistor(s)."
     ],
     "page": 324
    },
    {
     "code": "73B0",
     "codes": [
      "73B0"
     ],
     "kind": "Fault",
     "name": "Emergency ramp failed",
     "meaning": "Emergency stop did not finish within expected time.",
     "checks": [
      "Check the settings of parameters 31.32 Emergency ramp supervision and 31.33 Emergency ramp supervision delay.",
      "Check the predefined ramp times (23.11…23.15 for mode Off1, 23.23 for mode Off3)."
     ],
     "page": 324
    },
    {
     "code": "7510",
     "codes": [
      "7510"
     ],
     "kind": "Fault",
     "name": "FBA A communication",
     "meaning": "Cyclical communication between drive and fieldbus adapter module A or between PLC and fieldbus adapter module A is lost.",
     "checks": [
      "Check status of fieldbus communication. See user documentation of fieldbus interface.",
      "Check settings of parameter groups 50 Fieldbus adapter (FBA), 51 FBA A settings, 52 FBA A data in and 53 FBA A data out.",
      "Check cable connections.",
      "Check if communication master is able to communicate."
     ],
     "page": 325,
     "note": "Programmable fault: 50.02 FBA A comm loss func"
    },
    {
     "code": "8001",
     "codes": [
      "8001"
     ],
     "kind": "Fault",
     "name": "ULC underload fault",
     "meaning": "User load curve: Signal has been too long under the underload curve.",
     "checks": [
      "See parameter 37.04 ULC underload actions."
     ],
     "page": 325
    },
    {
     "code": "8002",
     "codes": [
      "8002"
     ],
     "kind": "Fault",
     "name": "ULC overload fault",
     "meaning": "User load curve: Signal has been too long over the overload curve.",
     "checks": [
      "See parameter 37.03 ULC overload actions."
     ],
     "page": 325
    },
    {
     "code": "80A0",
     "codes": [
      "80A0"
     ],
     "kind": "Fault",
     "name": "AI supervision",
     "meaning": "An analog signal is outside the limits specified for the analog input.",
     "checks": [
      "Check signal level at the analog input.",
      "Check the wiring connected to the input.",
      "Check the minimum and maximum limits of the input in parameter group 12 Standard AI."
     ],
     "page": 325,
     "note": "Programmable fault: 12.03 AI supervision function"
    },
    {
     "code": "80B0",
     "codes": [
      "80B0"
     ],
     "kind": "Fault",
     "name": "Signal supervision",
     "meaning": "Fault generated by the signal supervision function 1.",
     "checks": [
      "Check the source of the fault (parameter 32.07 Supervision 1 signal)."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 32.06 Supervision 1 action"
    },
    {
     "code": "80B1",
     "codes": [
      "80B1"
     ],
     "kind": "Fault",
     "name": "Signal supervision",
     "meaning": "Fault generated by the signal supervision function 2.",
     "checks": [
      "Check the source of the fault (parameter 32.17 Supervision 2 signal)."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 32.16 Supervision 2 action"
    },
    {
     "code": "80B2",
     "codes": [
      "80B2"
     ],
     "kind": "Fault",
     "name": "Signal supervision",
     "meaning": "Fault generated by the signal supervision function 4.",
     "checks": [
      "Check the source of the fault (parameter 32.27 Supervision 3 signal)."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 32.26 Supervision 3 action"
    },
    {
     "code": "80B3",
     "codes": [
      "80B3"
     ],
     "kind": "Fault",
     "name": "Signal supervision",
     "meaning": "Fault generated by the signal supervision function 4.",
     "checks": [
      "Check the source of the fault (parameter 32.37 Supervision 4 signal)."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 32.36 Supervision 4 action"
    },
    {
     "code": "80B4",
     "codes": [
      "80B4"
     ],
     "kind": "Fault",
     "name": "Signal supervision",
     "meaning": "Fault generated by the signal supervision function 5.",
     "checks": [
      "Check the source of the fault (parameter 32.47 Supervision 5 signal)."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 32.46 Supervision 5 action"
    },
    {
     "code": "80B5",
     "codes": [
      "80B5"
     ],
     "kind": "Fault",
     "name": "Signal supervision",
     "meaning": "Fault generated by the signal supervision function66.",
     "checks": [
      "Check the source of the fault (parameter 32.57 Supervision 6 signal)."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 32.56 Supervision 6 action"
    },
    {
     "code": "9081",
     "codes": [
      "9081"
     ],
     "kind": "Fault",
     "name": "External fault 1",
     "meaning": "Fault in external device 1.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.01 External event 1 source."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 31.01 External event 1 source 31.02 External event 1 type"
    },
    {
     "code": "9082",
     "codes": [
      "9082"
     ],
     "kind": "Fault",
     "name": "External fault 2",
     "meaning": "Fault in external device 2.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.03 External event 2 source."
     ],
     "page": 325,
     "note": "(Editable message text) Programmable fault: 31.03 External event 2 source 31.04 External event 2 type"
    },
    {
     "code": "9083",
     "codes": [
      "9083"
     ],
     "kind": "Fault",
     "name": "External fault 3",
     "meaning": "Fault in external device 3.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.05 External event 3 source."
     ],
     "page": 326,
     "note": "(Editable message text) Programmable fault: 31.05 External event 3 source 31.06 External event 3 type"
    },
    {
     "code": "9084",
     "codes": [
      "9084"
     ],
     "kind": "Fault",
     "name": "External fault 4",
     "meaning": "Fault in external device 4.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.07 External event 4 source."
     ],
     "page": 326,
     "note": "(Editable message text) Programmable fault: 31.07 External event 4 source 31.08 External event 4 type"
    },
    {
     "code": "9085",
     "codes": [
      "9085"
     ],
     "kind": "Fault",
     "name": "External fault 5",
     "meaning": "Fault in external device 5.",
     "checks": [
      "Check the external device.",
      "Check setting of parameter 31.09 External event 5 source."
     ],
     "page": 326,
     "note": "(Editable message text) Programmable fault: 31.09 External event 5 source 31.10 External event 5 type"
    },
    {
     "code": "FA81",
     "codes": [
      "FA81"
     ],
     "kind": "Fault",
     "name": "Safe torque off 1",
     "meaning": "Safe torque off function is active, ie. STO circuit 1 is broken.",
     "checks": [
      "Check safety circuit connections. For more information, see chapter The Safe torque off function in the Hardware manual of the drive and description of parameter 31.22 STO indication run/stop (page 183)."
     ],
     "page": 326
    },
    {
     "code": "FA82",
     "codes": [
      "FA82"
     ],
     "kind": "Fault",
     "name": "Safe torque off 2",
     "meaning": "Safe torque off function is active, ie. STO circuit 2 is broken.",
     "checks": [
      "Check the value of parameter 95.04 Control board supply."
     ],
     "page": 326
    },
    {
     "code": "FF61",
     "codes": [
      "FF61"
     ],
     "kind": "Fault",
     "name": "ID run",
     "meaning": "Motor ID run was not completed successfully.",
     "checks": [
      "Check the nominal motor values in parameter group 99 Motor data.",
      "Check that no external control system is connected to the drive.",
      "Cycle the power to the drive (and its control unit, if powered separately).",
      "Check that no operation limits prevent the completion of the ID run. Restore parameters to default settings and try again.",
      "Check that the motor shaft is not locked."
     ],
     "page": 326
    },
    {
     "code": "FF81",
     "codes": [
      "FF81"
     ],
     "kind": "Fault",
     "name": "FB A force trip",
     "meaning": "A fault trip command has been received through fieldbus adapter A.",
     "checks": [
      "Check the fault information provided by the PLC."
     ],
     "page": 326
    },
    {
     "code": "FF8E",
     "codes": [
      "FF8E"
     ],
     "kind": "Fault",
     "name": "EFB force trip",
     "meaning": "A fault trip command has been received through the embedded fieldbus interface.",
     "checks": [
      "Check the fault information provided by the PLC."
     ],
     "page": 326
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
