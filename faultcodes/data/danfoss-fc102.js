/* Danfoss VLT HVAC Drive FC 102 warnings and alarms. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
   "id": "danfoss-fc102",
   "brand": "Danfoss",
   "family": "VLT HVAC Drive FC 102",
   "label": "Danfoss VLT HVAC FC 102",
   "modelPrefixes": [
    "FC102",
    "FC-102"
   ],
   "modelNote": "The type code on the label starts with FC-102.",
   "source": {
    "name": "Danfoss VLT HVAC Drive FC 102 Programming Guide, MG11CE02",
    "url": "https://files.danfoss.com/download/Drives/MG11CE02.pdf"
   },
   "codeNote": "The LCP shows the number with WARNING, ALARM or ALARM LOCK. Some numbers are listed only in the summary table, without a description; those are not loaded.",
   "entries": [
    {
     "code": "1",
     "codes": [
      "1"
     ],
     "kind": "Warning",
     "name": "10 Volts low",
     "meaning": "The control card voltage is <10 V from terminal 50. Remove some of the load from terminal 50, as the 10 V supply is overloaded. Maximum 15 mA or minimum 590 Ω. A short circuit in a connected potentiometer or incorrect wiring of the potentiometer can cause this condition.",
     "checks": [
      "Remove the wiring from terminal 50. If the warning clears, the problem is with the wiring. If the warning does not clear, replace the control card."
     ],
     "page": 216
    },
    {
     "code": "2",
     "codes": [
      "2"
     ],
     "kind": "Warning/Alarm",
     "name": "Live zero error",
     "meaning": "This warning or alarm only appears if programmed in parameter 6-01 Live Zero Timeout Function. The signal on 1 of the analog inputs is less than 50% of the minimum value programmed for that input. Broken wiring or a faulty device sending the signal can cause this condition.",
     "checks": [
      "Check the connections on all the analog mains terminals; Control card terminals 53 and 54 for signals, terminal 55 common; MCB 101 terminals 11 and 12 for signals, terminal 10 common; MCB 109 terminals 1, 3, and 5 for signals, terminals 2, 4, and 6 common.",
      "Check that the frequency converter programming and switch settings match the analog signal type.",
      "Perform an input terminal signal test."
     ],
     "page": 216
    },
    {
     "code": "4",
     "codes": [
      "4"
     ],
     "kind": "Warning/Alarm",
     "name": "Mains phase loss",
     "meaning": "A phase is missing on the supply side, or the mains voltage imbalance is too high. This message also appears for a fault in the input rectifier on the frequency converter. Options are programmed in parameter 14-12 Function at Mains Imbalance.",
     "checks": [
      "Check the supply voltage and supply currents to the frequency converter."
     ],
     "page": 216
    },
    {
     "code": "5",
     "codes": [
      "5"
     ],
     "kind": "Warning",
     "name": "DC link voltage high",
     "meaning": "The DC-link voltage (DC) is higher than the high-voltage warning limit. The limit depends on the frequency converter voltage rating. The unit is still active.",
     "checks": [],
     "page": 216
    },
    {
     "code": "6",
     "codes": [
      "6"
     ],
     "kind": "Warning",
     "name": "DC link voltage low",
     "meaning": "The DC-link voltage (DC) is lower than the low-voltage warning limit. The limit depends on the frequency converter voltage rating. The unit is still active.",
     "checks": [],
     "page": 216
    },
    {
     "code": "7",
     "codes": [
      "7"
     ],
     "kind": "Warning/Alarm",
     "name": "DC overvoltage",
     "meaning": "If the DC-link voltage exceeds the limit, the frequency converter trips after a time.",
     "checks": [
      "Connect a brake resistor.",
      "Extend the ramp time.",
      "Change the ramp type.",
      "Activate the functions in parameter 2-10 Brake Function.",
      "Increase parameter 14-26 Trip Delay at Inverter Fault.",
      "If the alarm/warning occurs during a power sag, use kinetic back-up (14-10 Mains Failure)."
     ],
     "page": 216
    },
    {
     "code": "8",
     "codes": [
      "8"
     ],
     "kind": "Warning/Alarm",
     "name": "DC under voltage",
     "meaning": "If the DC-link voltage drops below the undervoltage limit, the frequency converter checks if a 24 V DC back-up supply is connected. If no 24 V DC back-up supply is connected, the frequency converter trips after a fixed time delay. The time delay varies with unit size.",
     "checks": [
      "Check that the supply voltage matches the frequency converter voltage.",
      "Perform an input voltage test.",
      "Perform a soft charge circuit test."
     ],
     "page": 216
    },
    {
     "code": "9",
     "codes": [
      "9"
     ],
     "kind": "Warning/Alarm",
     "name": "Inverter overload",
     "meaning": "The frequency converter has run with more than 100% overload for too long and is about to cut-out. The counter for electronic thermal inverter protection issues a warning at 98% and trips at 100%, while giving an alarm. The frequency converter cannot be reset until the counter is below 90%.",
     "checks": [
      "Compare the output current shown on the LCP with the frequency converter rated current.",
      "Compare the output current shown on the LCP with the measured motor current.",
      "Display the thermal frequency converter load on the LCP and monitor the value. When running above the frequency converter continuous current rating, the counter increases. When running below the frequency converter continuous current rating, the counter decreases."
     ],
     "page": 216
    },
    {
     "code": "10",
     "codes": [
      "10"
     ],
     "kind": "Warning/Alarm",
     "name": "Motor overload temperature",
     "meaning": "According to the electronic thermal protection (ETR), the motor is too hot. Select whether the frequency converter issues a warning or an alarm when the counter reaches 100% in parameter 1-90 Motor Thermal Protection. The fault occurs when the motor runs with more than 100% overload for too long.",
     "checks": [
      "Check for motor overheating.",
      "Check if the motor is mechanically overloaded.",
      "Check that the motor current set in 1-24 Motor Current is correct.",
      "Ensure that the motor data in parameters 1-20 to 1-25 are set correctly.",
      "If an external fan is in use, check that it is selected in parameter 1-91 Motor External Fan.",
      "Running AMA in parameter 1-29 Automatic Motor Adaptation (AMA) tunes the frequency converter to the motor more accurately and reduces thermal loading."
     ],
     "page": 216
    },
    {
     "code": "11",
     "codes": [
      "11"
     ],
     "kind": "Warning/Alarm",
     "name": "Motor thermistor overtemp",
     "meaning": "Check whether the thermistor is disconnected. Select whether the frequency converter issues a warning or an alarm in parameter 1-90 Motor Thermal Protection.",
     "checks": [
      "Check for motor overheating.",
      "Check if the motor is mechanically overloaded.",
      "When using terminal 53 or 54, check that the thermistor is connected correctly between either terminal 53 or 54 (analog voltage input) and terminal 50 (+10 V supply). Also check that the terminal switch for 53 or 54 is set for voltage. Check that 1-93 Thermistor Source selects terminal 53 or 54.",
      "When using terminal 18, 19, 31, 32, or 33 (digital inputs), check that the thermistor is connected correctly between the digital input terminal used (digital input PNP only) and terminal 50. Select the terminal to use in 1-93 Thermistor Source."
     ],
     "page": 217
    },
    {
     "code": "12",
     "codes": [
      "12"
     ],
     "kind": "Warning/Alarm",
     "name": "Torque limit",
     "meaning": "The torque has exceeded the value in parameter 4-16 Torque Limit Motor Mode or the value in parameter 4-17 Torque Limit Generator Mode. Parameter 14-25 Trip Delay at Torque Limit can change this warning from a warning-only condition to a warning followed by an alarm.",
     "checks": [
      "If the motor torque limit is exceeded during ramp-up, extend the ramp-up time.",
      "If the generator torque limit is exceeded during ramp-down, extend the ramp-down time.",
      "If torque limit occurs while running, increase the torque limit. Make sure that the system can operate safely at a higher torque.",
      "Check the application for excessive current draw on the motor."
     ],
     "page": 217
    },
    {
     "code": "13",
     "codes": [
      "13"
     ],
     "kind": "Warning/Alarm",
     "name": "Over current",
     "meaning": "The inverter peak current limit (approximately 200% of the rated current) is exceeded. The warning lasts approximately 1.5 s, then the frequency converter trips and issues an alarm. Shock loading or quick acceleration with high-inertia loads can cause this fault. If the acceleration during ramp-up is quick, the fault can also appear after kinetic back-up. If extended mechanical brake control is selected, a trip can be reset externally.",
     "checks": [
      "Remove the power and check if the motor shaft can be turned.",
      "Check that the motor size matches the frequency converter.",
      "Check that the motor data is correct in parameters 1-20 to 1-25."
     ],
     "page": 217
    },
    {
     "code": "14",
     "codes": [
      "14"
     ],
     "kind": "Alarm",
     "name": "Earth (ground) fault",
     "meaning": "There is current from the output phase to ground, either in the cable between the frequency converter and the motor or in the motor itself.",
     "checks": [
      "Remove power to the frequency converter and repair the ground fault.",
      "Check for ground faults in the motor by measuring the resistance to ground of the motor cables and the motor with a megohmmeter."
     ],
     "page": 217
    },
    {
     "code": "15",
     "codes": [
      "15"
     ],
     "kind": "Alarm",
     "name": "Hardware mismatch",
     "meaning": "A fitted option is not operational with the present control board hardware or software. Record the value of the following parameters and contact Danfoss: 15-40 FC Type 15-41 Power Section 15-42 Voltage 15-43 Software Version 15-45 Actual Typecode String 15-49 SW ID Control Card 15-50 SW ID Power Card 15-60 Option Mounted 15-61 Option SW Version (for each option slot)",
     "checks": [],
     "page": 217
    },
    {
     "code": "16",
     "codes": [
      "16"
     ],
     "kind": "Alarm",
     "name": "Short circuit",
     "meaning": "There is short-circuiting in the motor or motor wiring.",
     "checks": [
      "Remove the power to the frequency converter and repair the short circuit."
     ],
     "page": 217
    },
    {
     "code": "17",
     "codes": [
      "17"
     ],
     "kind": "Warning/Alarm",
     "name": "Control word timeout",
     "meaning": "There is no communication to the frequency converter. The warning is only active when 8-04 Control Word Timeout Function is NOT set to [0] Off. If 8-04 Control Word Timeout Function is set to [5] Stop and Trip, a warning appears and the frequency converter ramps down until it stops, and then it displays an alarm.",
     "checks": [
      "Check the connections on the serial communication cable.",
      "Increase 8-03 Control Word Timeout Time.",
      "Check the operation of the communication equipment.",
      "Verify a proper installation based on EMC requirements."
     ],
     "page": 217
    },
    {
     "code": "18",
     "codes": [
      "18"
     ],
     "kind": "Alarm",
     "name": "Start failed",
     "meaning": "The speed has not been able to exceed parameter 1-77 Compressor Start Max Speed [RPM] during start within the allowed time. (set in parameter 1-79 Compressor Start Max Time to Trip). This may be caused by a blocked motor.",
     "checks": [],
     "page": 218
    },
    {
     "code": "23",
     "codes": [
      "23"
     ],
     "kind": "Warning",
     "name": "Internal fan fault",
     "meaning": "The fan warning function is an extra protective function that checks if the fan is running/mounted. The fan warning can be disabled in 14-53 Fan Monitor ([0] Disabled). For frequency converters with DC fans, there is a feedback sensor mounted in the fan. If the fan is commanded to run and there is no feedback from the sensor, this alarm appears. For frequency converters with AC fans, the voltage to the fan is monitored.",
     "checks": [
      "Check for proper fan operation.",
      "Cycle power to the frequency converter and check that the fan operates briefly at start-up.",
      "Check the sensors on the heat sink and control card."
     ],
     "page": 218
    },
    {
     "code": "24",
     "codes": [
      "24"
     ],
     "kind": "Warning",
     "name": "External fan fault",
     "meaning": "The fan warning function is an extra protective function that checks if the fan is running/mounted. The fan warning can be disabled in 14-53 Fan Monitor ([0] Disabled). For frequency converters with DC fans, there is a feedback sensor mounted in the fan. If the fan is commanded to run and there is no feedback from the sensor, this alarm appears. For frequency converters with AC fans, the voltage to the fan is monitored.",
     "checks": [
      "Check for proper fan operation.",
      "Cycle power to the frequency converter and check that the fan operates briefly at start-up.",
      "Check the sensors on the heat sink and control card."
     ],
     "page": 218
    },
    {
     "code": "25",
     "codes": [
      "25"
     ],
     "kind": "Warning",
     "name": "Brake resistor short circuit",
     "meaning": "The brake resistor is monitored during operation. If a short circuit occurs, the brake function is disabled and the warning appears. The frequency converter is still operational, but without the brake function.",
     "checks": [
      "Remove the power to the frequency converter and replace the brake resistor (see 2-15 Brake Check)."
     ],
     "page": 218
    },
    {
     "code": "26",
     "codes": [
      "26"
     ],
     "kind": "Warning/Alarm",
     "name": "Brake resistor power limit",
     "meaning": "The power transmitted to the brake resistor is calculated as a mean value over the last 120 s of run time. The calculation is based on the DC-link voltage and the brake resistor value set in 2-16 AC brake Max. Current. The warning is active when the dissipated braking power is higher than 90% of the brake resistor power. If option [2] Trip is selected in 2-13 Brake Power Monitoring, the frequency converter trips when the dissipated braking power reaches 100%.",
     "checks": [],
     "page": 218
    },
    {
     "code": "27",
     "codes": [
      "27"
     ],
     "kind": "Warning/Alarm",
     "name": "Brake chopper fault",
     "meaning": "The brake transistor is monitored during operation, and if a short circuit occurs, the brake function is disabled and a warning is issued. The frequency converter is still operational but, since the brake transistor has short-circuited, substantial power is transmitted to the brake resistor, even if it is inactive.",
     "checks": [
      "Remove power to the frequency converter and remove the brake resistor."
     ],
     "page": 218
    },
    {
     "code": "28",
     "codes": [
      "28"
     ],
     "kind": "Warning/Alarm",
     "name": "Brake check failed",
     "meaning": "The brake resistor is not connected or not working. Check 2-15 Brake Check.",
     "checks": [],
     "page": 218
    },
    {
     "code": "29",
     "codes": [
      "29"
     ],
     "kind": "Alarm",
     "name": "Heat Sink temp",
     "meaning": "The maximum temperature of the heat sink has been exceeded. The temperature fault does not reset until the temperature drops below a defined heat sink temperature. The trip and reset points are different based on the frequency converter power size.",
     "checks": [
      "Check for the following conditions.",
      "Ambient temperature too high.",
      "Motor cables too long.",
      "Incorrect airflow clearance above and below the frequency converter.",
      "Blocked airflow around the frequency converter.",
      "Damaged heat sink fan.",
      "Dirty heat sink."
     ],
     "page": 218
    },
    {
     "code": "30",
     "codes": [
      "30"
     ],
     "kind": "Alarm",
     "name": "Motor phase U missing",
     "meaning": "Motor phase U between the frequency converter and the motor is missing.",
     "checks": [
      "Remove the power from the frequency converter and check motor phase U."
     ],
     "page": 218
    },
    {
     "code": "31",
     "codes": [
      "31"
     ],
     "kind": "Alarm",
     "name": "Motor phase V missing",
     "meaning": "Motor phase V between the frequency converter and the motor is missing.",
     "checks": [
      "Remove the power from the frequency converter and check motor phase V."
     ],
     "page": 219
    },
    {
     "code": "32",
     "codes": [
      "32"
     ],
     "kind": "Alarm",
     "name": "Motor phase W missing",
     "meaning": "Motor phase W between the frequency converter and the motor is missing.",
     "checks": [
      "Remove the power from the frequency converter and check motor phase W."
     ],
     "page": 219
    },
    {
     "code": "33",
     "codes": [
      "33"
     ],
     "kind": "Alarm",
     "name": "Inrush fault",
     "meaning": "Too many power-ups have occurred within a short time period.",
     "checks": [
      "Let the unit cool to operating temperature."
     ],
     "page": 219
    },
    {
     "code": "34",
     "codes": [
      "34"
     ],
     "kind": "Warning/Alarm",
     "name": "Fieldbus communication fault",
     "meaning": "The fieldbus on the communication option card is not working.",
     "checks": [],
     "page": 219
    },
    {
     "code": "36",
     "codes": [
      "36"
     ],
     "kind": "Warning/Alarm",
     "name": "Mains failure",
     "meaning": "This warning/alarm is only active if the supply voltage to the frequency converter is lost and parameter 14-10 Mains Failure is not set to option [0] No Function. Check the fuses to the frequency converter and mains supply to the unit.",
     "checks": [],
     "page": 219
    },
    {
     "code": "38",
     "codes": [
      "38"
     ],
     "kind": "Alarm",
     "name": "Internal fault",
     "meaning": "When an internal fault occurs, a code number defined in Table 4.10 is displayed.",
     "checks": [
      "Cycle power.",
      "Check that the option is properly installed.",
      "Check for loose or missing wiring. It may be necessary to contact the Danfoss supplier or service department. Note the code number for further troubleshooting directions."
     ],
     "page": 219
    },
    {
     "code": "39",
     "codes": [
      "39"
     ],
     "kind": "Alarm",
     "name": "Heat sink sensor",
     "meaning": "No feedback from the heat sink temperature sensor. The signal from the IGBT thermal sensor is not available on the power card. The problem could be on the power card, on the gatedrive card, or the ribbon cable between the power card and gatedrive card.",
     "checks": [],
     "page": 219
    },
    {
     "code": "40",
     "codes": [
      "40"
     ],
     "kind": "Warning",
     "name": "Overload of digital output terminal 27",
     "meaning": "Check the load connected to terminal 27 or remove the short circuit connection. Check parameter 5-00 Digital I/O Mode and 5-01 Terminal 27 Mode.",
     "checks": [],
     "page": 219
    },
    {
     "code": "41",
     "codes": [
      "41"
     ],
     "kind": "Warning",
     "name": "Overload of digital output terminal 29",
     "meaning": "Check the load connected to terminal 29 or remove the short circuit connection. Check parameter 5-00 Digital I/O Mode and parameter 5-02 Terminal 29 Mode.",
     "checks": [],
     "page": 219
    },
    {
     "code": "42",
     "codes": [
      "42"
     ],
     "kind": "Warning",
     "name": "Overload of digital output on X30/6 or overload of digital output on X30/7",
     "meaning": "For X30/6, check the load connected to X30/6 or remove the short circuit connection. Check 5-32 Term X30/6 Digi Out (MCB 101). For X30/7, check the load connected to X30/7 or remove the short-circuit connection. Check 5-33 Term X30/7 Digi Out (MCB 101).",
     "checks": [],
     "page": 220
    },
    {
     "code": "45",
     "codes": [
      "45"
     ],
     "kind": "Alarm",
     "name": "Earth fault 2",
     "meaning": "Ground fault.",
     "checks": [
      "Check for proper grounding and loose connections.",
      "Check for proper wire size.",
      "Check the motor cables for short circuits or leakage currents."
     ],
     "page": 220
    },
    {
     "code": "46",
     "codes": [
      "46"
     ],
     "kind": "Alarm",
     "name": "Power card supply",
     "meaning": "The supply on the power card is out of range. There are 3 supplies generated by the switch mode supply (SMPS) on the power card: 24 V. 5 V. ±18 V. When powered with 24 V DC with the MCB 107 option, only the 24 V and 5 V supplies are monitored. When powered with 3-phase mains voltage, all 3 supplies are monitored.",
     "checks": [
      "Check for a defective power card.",
      "Check for a defective control card.",
      "Check for a defective option card.",
      "If a 24 V DC supply is used, verify proper supply power."
     ],
     "page": 220
    },
    {
     "code": "47",
     "codes": [
      "47"
     ],
     "kind": "Warning",
     "name": "24 V supply low",
     "meaning": "The supply on the power card is out of range. There are 3 supplies generated by the switch mode supply (SMPS) on the power card: 24 V. 5 V. ±18 V.",
     "checks": [
      "Check for a defective power card."
     ],
     "page": 220
    },
    {
     "code": "48",
     "codes": [
      "48"
     ],
     "kind": "Warning",
     "name": "1.8 V supply low",
     "meaning": "The 1.8 V DC supply used on the control card is outside of the allowable limits. The supply is measured on the control card. Check for a defective control card. If an option card is present, check for overvoltage.",
     "checks": [],
     "page": 220
    },
    {
     "code": "49",
     "codes": [
      "49"
     ],
     "kind": "Warning",
     "name": "Speed limit",
     "meaning": "When the speed is outside of the specified range in parameter 4-11 Motor Speed Low Limit [RPM] and parameter 4-13 Motor Speed High Limit [RPM], the frequency converter shows a warning. When the speed is below the specified limit in parameter 1-86 Trip Speed Low [RPM] (except when starting or stopping), the frequency converter trips.",
     "checks": [],
     "page": 220
    },
    {
     "code": "50",
     "codes": [
      "50"
     ],
     "kind": "Alarm",
     "name": "AMA calibration failed",
     "meaning": "Contact the Danfoss supplier or Danfoss Service.",
     "checks": [],
     "page": 220
    },
    {
     "code": "51",
     "codes": [
      "51"
     ],
     "kind": "Alarm",
     "name": "AMA check Unom and Inom",
     "meaning": "The settings for motor voltage, motor current, and motor power are wrong. Check the settings in parameters 1-20 to 1-25.",
     "checks": [],
     "page": 220
    },
    {
     "code": "52",
     "codes": [
      "52"
     ],
     "kind": "Alarm",
     "name": "AMA low Inom",
     "meaning": "The motor current is too low. Check the settings in parameter 4-18 Current Limit.",
     "checks": [],
     "page": 220
    },
    {
     "code": "53",
     "codes": [
      "53"
     ],
     "kind": "Alarm",
     "name": "AMA motor too big",
     "meaning": "The motor is too big for the AMA to operate.",
     "checks": [],
     "page": 220
    },
    {
     "code": "54",
     "codes": [
      "54"
     ],
     "kind": "Alarm",
     "name": "AMA motor too small",
     "meaning": "The motor is too small for the AMA to operate.",
     "checks": [],
     "page": 220
    },
    {
     "code": "55",
     "codes": [
      "55"
     ],
     "kind": "Alarm",
     "name": "AMA parameter out of range",
     "meaning": "The parameter values of the motor are outside of the acceptable range. AMA cannot run.",
     "checks": [],
     "page": 220
    },
    {
     "code": "56",
     "codes": [
      "56"
     ],
     "kind": "Alarm",
     "name": "AMA interrupted by user",
     "meaning": "The user has interrupted AMA.",
     "checks": [],
     "page": 220
    },
    {
     "code": "57",
     "codes": [
      "57"
     ],
     "kind": "Alarm",
     "name": "AMA internal fault",
     "meaning": "Try to restart AMA. Repeated restarts can overheat the motor.",
     "checks": [],
     "page": 220
    },
    {
     "code": "58",
     "codes": [
      "58"
     ],
     "kind": "Alarm",
     "name": "AMA Internal fault",
     "meaning": "Contact the Danfoss supplier.",
     "checks": [],
     "page": 220
    },
    {
     "code": "59",
     "codes": [
      "59"
     ],
     "kind": "Warning",
     "name": "Current limit",
     "meaning": "The current is higher than the value in parameter 4-18 Current Limit. Ensure that motor data in parameters 1-20 to 1-25 are set correctly. Increase the current limit if necessary. Ensure that the system can operate safely at a higher limit.",
     "checks": [],
     "page": 220
    },
    {
     "code": "60",
     "codes": [
      "60"
     ],
     "kind": "Warning",
     "name": "External interlock",
     "meaning": "A digital input signal is indicating a fault condition external to the frequency converter. An external interlock has commanded the frequency converter to trip. Clear the external fault condition. To resume normal operation, apply 24 V DC to the terminal programmed for external interlock. Reset the frequency converter.",
     "checks": [],
     "page": 220
    },
    {
     "code": "62",
     "codes": [
      "62"
     ],
     "kind": "Warning",
     "name": "Output frequency at maximum limit",
     "meaning": "The output frequency has reached the value set in parameter 4-19 Max Output Frequency. Check the application for possible causes. Possibly increase the output frequency limit. Be sure that the system can operate safely at a higher output frequency. The warning clears when the output drops below the maximum limit.",
     "checks": [],
     "page": 220
    },
    {
     "code": "65",
     "codes": [
      "65"
     ],
     "kind": "Warning/Alarm",
     "name": "Control card over temperature",
     "meaning": "The cut-out temperature of the control card is 80 °C.",
     "checks": [
      "Check that the ambient operating temperature is within the limits.",
      "Check for clogged filters.",
      "Check the fan operation.",
      "Check the control card."
     ],
     "page": 220
    },
    {
     "code": "66",
     "codes": [
      "66"
     ],
     "kind": "Warning",
     "name": "Heat sink temperature low",
     "meaning": "The frequency converter is too cold to operate. This warning is based on the temperature sensor in the IGBT module. Increase the ambient temperature of the unit. Also, a trickle amount of current can be supplied to the frequency converter whenever the motor is stopped by setting parameter 2-00 DC Hold/Preheat Current at 5% and parameter 1-80 Function at Stop.",
     "checks": [],
     "page": 221
    },
    {
     "code": "67",
     "codes": [
      "67"
     ],
     "kind": "Alarm",
     "name": "Option module configuration has changed",
     "meaning": "1 or more options have either been added or removed since the last power-down. Check that the configuration change is intentional and reset the unit.",
     "checks": [],
     "page": 221
    },
    {
     "code": "68",
     "codes": [
      "68"
     ],
     "kind": "Alarm",
     "name": "Safe Stop activated",
     "meaning": "STO has been activated. To resume normal operation, apply 24 V DC to terminal 37, then send a reset signal (via bus, digital I/O, or by pressing [Reset]).",
     "checks": [],
     "page": 221
    },
    {
     "code": "69",
     "codes": [
      "69"
     ],
     "kind": "Alarm",
     "name": "Power card temperature",
     "meaning": "The temperature sensor on the power card is either too hot or too cold.",
     "checks": [
      "Check that the ambient operating temperature is within limits.",
      "Check for clogged filters.",
      "Check fan operation.",
      "Check the power card."
     ],
     "page": 221
    },
    {
     "code": "70",
     "codes": [
      "70"
     ],
     "kind": "Alarm",
     "name": "Illegal FC configuration",
     "meaning": "The control card and power card are incompatible. To check compatibility, contact the Danfoss supplier with the type code of the unit from the nameplate and the part numbers of the cards.",
     "checks": [],
     "page": 221
    },
    {
     "code": "71",
     "codes": [
      "71"
     ],
     "kind": "Alarm",
     "name": "PTC 1 safe stop",
     "meaning": "STO has been activated from the VLT® PTC Thermistor Card MCB 112 (motor too warm). Normal operation can be resumed when the MCB 112 applies 24 V DC to terminal 37 again (when the motor temperature reaches an acceptable level) and when the digital input from the MCB 112 is deactivated. When that happens, send a reset signal (via bus or digital I/O, or press [Reset]).",
     "checks": [],
     "page": 221
    },
    {
     "code": "72",
     "codes": [
      "72"
     ],
     "kind": "Alarm",
     "name": "Dangerous failure",
     "meaning": "STO with trip lock. An unexpected combination of STO commands has occurred: VLT® PTC Thermistor Card MCB 112 enables X44/10, but STO is not enabled. MCB 112 is the only device using STO (specified through selection [4] PTC 1 Alarm or [5] PTC 1 Warning in parameter 5-19 Terminal 37 Safe Stop), STO is activated, and X44/10 is not activated.",
     "checks": [],
     "page": 221
    },
    {
     "code": "80",
     "codes": [
      "80"
     ],
     "kind": "Alarm",
     "name": "Drive initialised to default value",
     "meaning": "Parameter settings are initialised to default settings after a manual reset. To clear the alarm, reset the unit.",
     "checks": [],
     "page": 221
    },
    {
     "code": "92",
     "codes": [
      "92"
     ],
     "kind": "Alarm",
     "name": "No flow",
     "meaning": "A no-flow condition has been detected in the system. Parameter 22-23 No-Flow Function is set for alarm.",
     "checks": [
      "Troubleshoot the system and reset the frequency converter after the fault has been cleared."
     ],
     "page": 221
    },
    {
     "code": "93",
     "codes": [
      "93"
     ],
     "kind": "Alarm",
     "name": "Dry pump",
     "meaning": "A no-flow condition in the system with the frequency converter operating at high speed may indicate a dry pump. Parameter 22-26 Dry Pump Function is set for alarm.",
     "checks": [
      "Troubleshoot the system and reset the frequency converter after the fault has been cleared."
     ],
     "page": 221
    },
    {
     "code": "94",
     "codes": [
      "94"
     ],
     "kind": "Alarm",
     "name": "End of curve",
     "meaning": "The feedback is lower than the setpoint. This may indicate leakage in the system. Parameter 22-50 End of Curve Function is set for alarm.",
     "checks": [
      "Troubleshoot the system and reset the frequency converter after the fault has been cleared."
     ],
     "page": 221
    },
    {
     "code": "95",
     "codes": [
      "95"
     ],
     "kind": "Alarm",
     "name": "Broken belt",
     "meaning": "Torque is below the torque level set for no load, indicating a broken belt. Parameter 22-60 Broken Belt Function is set for alarm.",
     "checks": [
      "Troubleshoot the system and reset the frequency converter after the fault has been cleared."
     ],
     "page": 221
    },
    {
     "code": "96",
     "codes": [
      "96"
     ],
     "kind": "Alarm",
     "name": "Start delayed",
     "meaning": "Motor start has been delayed due to short-cycle protection. Parameter 22-76 Interval between Starts is enabled. Troubleshoot the system and reset the frequency converter after the fault has been cleared.",
     "checks": [],
     "page": 221
    },
    {
     "code": "97",
     "codes": [
      "97"
     ],
     "kind": "Warning",
     "name": "Stop delayed",
     "meaning": "Stopping the motor has been delayed due to short cycle protection. Parameter 22-76 Interval between Starts is enabled.",
     "checks": [
      "Troubleshoot the system and reset the frequency converter after the fault has been cleared."
     ],
     "page": 221
    },
    {
     "code": "98",
     "codes": [
      "98"
     ],
     "kind": "Warning",
     "name": "Clock fault",
     "meaning": "Time is not set or the RTC clock has failed. Reset the clock in parameter 0-70 Date and Time.",
     "checks": [],
     "page": 221
    },
    {
     "code": "200",
     "codes": [
      "200"
     ],
     "kind": "Warning",
     "name": "Fire mode",
     "meaning": "This warning indicates that the frequency converter is operating in fire mode. The warning clears when fire mode is removed. See the fire mode data in the alarm log.",
     "checks": [],
     "page": 222
    },
    {
     "code": "201",
     "codes": [
      "201"
     ],
     "kind": "Warning",
     "name": "Fire mode was active",
     "meaning": "This indicates that the frequency converter has entered fire mode. Cycle power to the unit to remove the warning. See the fire mode data in the alarm log.",
     "checks": [],
     "page": 222
    },
    {
     "code": "202",
     "codes": [
      "202"
     ],
     "kind": "Warning",
     "name": "Fire mode limits exceeded",
     "meaning": "While operating in fire mode, 1 or more alarm conditions have been ignored which would normally trip the unit. Operating in this condition voids unit warranty. Cycle power to the unit to remove the warning. See the fire mode data in the alarm log.",
     "checks": [],
     "page": 222
    },
    {
     "code": "203",
     "codes": [
      "203"
     ],
     "kind": "Warning",
     "name": "Missing motor",
     "meaning": "With a frequency converter operating multi-motors, an underload condition was detected. This could indicate a missing motor. Inspect the system for proper operation.",
     "checks": [],
     "page": 222
    },
    {
     "code": "204",
     "codes": [
      "204"
     ],
     "kind": "Warning",
     "name": "Locked rotor",
     "meaning": "With a frequency converter operating multi-motors, an overload condition was detected. This could indicate a locked rotor. Inspect the motor for proper operation.",
     "checks": [],
     "page": 222
    },
    {
     "code": "250",
     "codes": [
      "250"
     ],
     "kind": "Warning",
     "name": "New spare part",
     "meaning": "A component in the frequency converter has been replaced.",
     "checks": [
      "Reset the frequency converter for normal operation."
     ],
     "page": 222
    },
    {
     "code": "251",
     "codes": [
      "251"
     ],
     "kind": "Warning",
     "name": "New typecode",
     "meaning": "The power card or other components have been replaced and the type code has been changed.",
     "checks": [
      "Reset to remove the warning and resume normal operation."
     ],
     "page": 222
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
