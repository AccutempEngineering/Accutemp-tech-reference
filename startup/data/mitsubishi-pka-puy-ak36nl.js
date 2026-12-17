(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Mitsubishi P-Series 3-ton cooling only wall-mounted system: indoor PKA-AK36NL-U1 and outdoor PUY-AK36NL-U1, R454B.
// Indoor unit installation manual BT79A140H03, 7. Test run. Outdoor unit installation manual BH79F094H10, 7. Test run.
function ms(t, page, label, extra) { var s = { t: t, page: page, pageLabel: String(label) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
var PKA = "Indoor unit PKA-AK36NL-U1, installation manual BT79A140H03";
var PUY = "Outdoor unit PUY-AK36NL-U1, installation manual BH79F094H10";
root.STARTUP_LISTS.push({
  id: "mitsubishi-pka-puy-ak36nl",
  faultList: "mitsubishi-pka-puy-ak36nl",
  brand: "Mitsubishi Electric",
  family: "P-Series 3-ton cooling only wall-mounted system, PKA-AK36NL indoor and PUY-AK36NL outdoor",
  label: "Mitsubishi PKA-AK36NL / PUY-AK36NL",
  modelPrefixes: ["PKA-AK36NL", "PUY-AK36NL"],
  modelNote: "P-Series 3-ton cooling only wall-mounted system: indoor unit PKA-AK36NL-U1 and outdoor unit PUY-AK36NL-U1 (R454B). Written from the test run sections of the indoor unit and outdoor unit installation manuals. The outdoor unit page on MitsubishiPro lists service reference PUY-AK36NL-U2 as the latest; these steps are from the PUY-AK36NL-U1 manuals. Crane and rigging: follow the lift plan and the crane and rigging requirements for the job. If anything differs from the manuals on site, stop and call the office.",
  source: { name: "Mitsubishi Electric PKA-AK NL Series Installation Manual, BT79A140H03, 7. Test run, and PUZ-AK NL, PUY-AK NL, SUZ-AK NL, SUZ-CK NLH Installation Manual, BH79F094H10, 7. Test run", url: "https://www.mitsubishipro.com/search?brand=mitsubishi&q=PKA-AK36NL", note: "Official Mitsubishi PDFs linked from MitsubishiPro (mitsubishipro.com): indoor installation manual https://metuspublicassets.s3.us-east-2.amazonaws.com/next2-automation/assets/BT79A140H03.pdf and outdoor installation manual https://metuspublicassets.s3.us-east-2.amazonaws.com/next2-automation/assets/BH79F094H10.pdf. Page numbers are PDF pages; the printed page number is shown too." },
  refrigerant: true,
  sections: [
    { title: "Outdoor unit PUY-AK36NL-U1: 7.1. Before test run", items: [
      ms("Crane and rigging: this is a crane job. Before the test run, confirm the outdoor unit was set and secured per the lift plan and the crane and rigging requirements for the job.", 15, 14, { k: "info" }),
      ms("After completing installation and the wiring and piping of the indoor and outdoor units, check for refrigerant leakage, looseness in the power supply or control wiring, wrong polarity, and no disconnection of one phase in the supply.", 15, 14),
      ms("Use a 500-volt megohmmeter to check that the resistance between the power supply terminals and ground is at least 1 MΩ.", 15, 14, { notes: ["Do not carry out this test on the control wiring (low voltage circuit) terminals.", "Warning: Do not use the air conditioner if the insulation resistance is less than 1 MΩ."] }),
      ms("Insulation resistance. After installation or after the power source to the unit has been cut for an extended period, the insulation resistance will drop below 1 MΩ due to refrigerant accumulating in the compressor. This is not a malfunction. Perform the following procedures.", 15, 14, { k: "info", list: [
        "1. Remove the wires from the compressor and measure the insulation resistance of the compressor.",
        "2. If the insulation resistance is below 1 MΩ, the compressor is faulty or the resistance dropped due the accumulation of refrigerant in the compressor.",
        "3. After connecting the wires to the compressor, the compressor will start to warm up after power is supplied. After supplying power for the times indicated below, measure the insulation resistance again.",
        "The insulation resistance drops due to accumulation of refrigerant in the compressor. The resistance will rise above 1 MΩ after the compressor is warmed up for 12 hours. (The time necessary to warm up the compressor varies according to atmospheric conditions and refrigerant accumulation.)",
        "To operate the compressor with refrigerant accumulated in the compressor, the compressor must be warmed up at least 12 hours to prevent breakdown.",
        "4. If the insulation resistance rises above 1 MΩ, the compressor is not faulty."
      ] }),
      ms("Caution: The compressor will not operate unless the power supply phase connection is correct.", 15, 14, { k: "info" }),
      ms("Caution: Turn on the power at least 12 hours before starting operation. Starting operation immediately after turning on the main power switch can result in severe damage to internal parts. Keep the power switch turned on during the operational season.", 15, 14),
      ms("The followings must be checked as well.", 15, 14, { k: "info" }),
      ms("The outdoor unit is not faulty. LED1 and LED2 on the control board of the outdoor unit flash when the outdoor unit is faulty.", 15, 14),
      ms("Both the gas and liquid stop valves are completely open.", 15, 14),
      ms("A protective sheet covers the surface of the DIP switch panel on the control board of the outdoor unit. Remove the protective sheet to operate the DIP switches easily.", 15, 14)
    ] },
    { title: "Outdoor unit PUY-AK36NL-U1: 7.2.1. Using SW4 in outdoor unit", items: [
      ms("2) PUY Type: SW4-1 ON, SW4-2 ON or OFF: Cooling operation.", 15, 14),
      ms("* After performing the test run, set SW4-1 to OFF.", 15, 14),
      ms("After power is supplied, a small clicking noise may be heard from the inside of the outdoor unit. The electronic expansion valve is opening and closing. The unit is not faulty.", 15, 14, { k: "info" }),
      ms("A few seconds after the compressor starts, a clanging noise may be heard from the inside of the outdoor unit. The noise is coming from the check valve due to the small difference in pressure in the pipes. The unit is not faulty.", 15, 14, { k: "info" }),
      ms("The test run operation mode cannot be changed by DIP switch SW4-2 during the test run. (To change the test run operation mode during the test run, stop the test run by DIP switch SW4-1. After changing the test run operation mode, resume the test run by switch SW4-1.)", 15, 14, { k: "info" })
    ] },
    { title: "Outdoor unit PUY-AK36NL-U1: 7.2.2. Using remote controller", items: [
      ms("Refer to the indoor unit installation manual.", 15, 14, { k: "info" }),
      ms("Note: Occasionally, vapor that is made by the defrost operation may seem as if smoke come up from the outdoor unit.", 15, 14, { k: "info" })
    ] },
    { title: "Indoor unit PKA-AK36NL-U1: 7.1. Before test run", items: [
      ms("After completing installation and the wiring and piping of the indoor and outdoor units, check for refrigerant leakage, looseness in the power supply or control wiring, wrong polarity, and no disconnection of one phase in the supply.", 20, 19),
      ms("Use a 500-volt megohmmeter to check that the resistance between the power supply terminals and ground is at least 1.0 MΩ.", 20, 19, { notes: ["Do not carry out this test on the control wiring (low voltage circuit) terminals.", "Warning: Do not use the air conditioner if the insulation resistance is less than 1.0 MΩ."] })
    ] },
    { title: "Indoor unit PKA-AK36NL-U1: 7.2.1. Using wired remote controller", items: [
      ms("Make sure to read operation manual before test run. (Especially items to secure safety)", 20, 19, { k: "info" }),
      ms("Step 1 Turn on the power.", 20, 19, { list: [
        "Remote controller: The system will go into startup mode, and the remote controller power lamp (green) and “Please Wait” will blink. While the lamp and message are blinking, the remote controller cannot be operated. Wait until “Please Wait” is not displayed before operating the remote controller. After the power is turned on, “Please Wait” will be displayed for approximately 3 minutes.",
        "Indoor controller board: LED 1 will be lit up, LED 2 will be lit up (if the address is 0) or off (if the address is not 0), and LED 3 will blink.",
        "Outdoor controller board: LED 1 (green) and LED 2 (red) will be lit up. (After the startup mode of the system finishes, LED 2 will be turned off.) If the outdoor controller board uses a digital display, [-] and [-] will be displayed alternately every second."
      ] }),
      ms("If the operations do not function correctly after the procedures in step 2 and thereafter are performed, the following causes should be considered and eliminated if they are found. (The symptoms below occur during the test run mode. “Startup” in the table means the LED display written above.)", 20, 19, { k: "info", list: [
        "Remote controller displays “Please Wait”, and cannot be operated. Outdoor board LED: after “startup” is displayed, only green lights up. <00>. Cause: After power is turned on, “Please Wait” is displayed for 3 minutes during system startup. (Normal)",
        "After power is turned on, “Please Wait” is displayed for 3 minutes, then error code is displayed. Outdoor board LED: green (once) and red (once) blink alternately. <F1>. Causes: Incorrect connection of outdoor terminal block (L1, L2, GR and S1, S2, S3). Outdoor unit’s protection devise connector is open.",
        "After power is turned on, “Please Wait” is displayed for 3 minutes, then error code is displayed. Outdoor board LED: green (once) and red (twice) blink alternately. <F3, F5, F9>. Cause: Incorrect wiring between the indoor and outdoor unit (Polarity is wrong for S1, S2, S3).",
        "No display appears even when remote controller operation switch is turned on. (Operation lamp does not light up.) Outdoor board LED: green (twice) and red (once) blink alternately. <EA. Eb>. Causes: Remote controller transmission wire short. There is no outdoor unit of address 0. (Address is other than 0.)",
        "No display appears even when remote controller operation switch is turned on. (Operation lamp does not light up.) Outdoor board LED: after “startup” is displayed, only green lights up. <00>. Cause: Remote controller transmission wire open.",
        "Display appears but soon disappears even when remote controller is operated. Outdoor board LED: after “startup” is displayed, only green lights up. <00>. Cause: After canceling function selection, operation is not possible for about 30 seconds. (Normal)"
      ] }),
      ms("Step 2 Switch the remote controller to “Test run”.", 20, 19, { list: [
        "1. Select “Test run” from the Service menu, and press the [SELECT/HOLD] button. (Fig. 7-1)",
        "2. Select “Test run” from the Test run menu, and press the [SELECT/HOLD] button. (Fig. 7-2)",
        "3. The test run operation starts, and the Test run operation screen is displayed."
      ] }),
      ms("Step 3 Perform the test run and check the airflow temperature and auto vane.", 20, 19, { list: [
        "1. Press the [F1] button to change the operation mode. (Fig. 7-3) Cooling mode: Check that cool air blows from the unit. Heating mode: Check that warm air blows from the unit.",
        "2. Press the [SELECT/HOLD] button to display the Vane operation screen, and then press the [F1] and [F2] buttons to check the auto vane. (Fig. 7-4) Press the [RETURN] button to return to the Test run operation screen."
      ] }),
      ms("Step 4 Confirm the operation of the outdoor unit fan.", 21, 20, { notes: ["The speed of the outdoor unit fan is controlled in order to control the performance of the unit. Depending on the ambient air, the fan will rotate at a slow speed and will keep rotating at that speed unless the performance is insufficient. Therefore, the outdoor wind may cause the fan to stop rotating or to rotate in the opposite direction, but this is not a problem."] }),
      ms("Step 5 Stop the test run.", 21, 20, { list: [
        "1. Press the [ON/OFF] button to stop the test run. (The Test run menu will appear.)"
      ], notes: ["Note: If an error is displayed on the remote controller, see the table below."] }),
      ms("Error codes on the remote controller LCD:", 21, 20, { k: "info", list: [
        "P1: Intake sensor error",
        "P2: Pipe sensor error (liquid pipe)",
        "P4: Drain float switch connector disconnected (CN4F)",
        "P5: Drain overflow protection operation",
        "P6: Freezing/overheating protection operation",
        "P8: Pipe temperature error",
        "P9: Pipe sensor error (dual-wall pipe)",
        "PA: Leakage error (refrigerant system)",
        "Pb: Indoor unit fan motor error",
        "PL: Refrigerant circuit abnormal",
        "FB: Indoor controller board error",
        "U*, F* (* indicates an alphanumeric character excluding FB.): Outdoor unit malfunction. Refer to the wiring diagram for the outdoor unit.",
        "E0 – E5: Communication error between the remote controller and the indoor unit",
        "E6 – EF: Communication error between the indoor unit and the outdoor unit"
      ] }),
      ms("See the table below for the details of the LED display (LED 1, 2, and 3) on the indoor controller board.", 21, 20, { k: "info", list: [
        "LED 1 (microcomputer power supply): Indicates whether control power is supplied. Make sure that this LED is always lit.",
        "LED 2 (remote controller power supply): Indicates whether power is supplied to the wired remote controller. The LED is lit only for the indoor unit that is connected to the outdoor unit that has an address of 0.",
        "LED 3 (indoor/outdoor unit communication): Indicates whether the indoor and outdoor units are communicating. Make sure that this LED is always blinking."
      ] })
    ] },
    { title: "Indoor unit PKA-AK36NL-U1: 7.2.2. Using wireless remote controller", items: [
      ms("Test run (Fig. 7-5)", 21, 20, { k: "info" }),
      ms("1. Press the button (1) to stop the air conditioner. If the weekly timer is enabled (is on), press the button (3) to disable it (is off).", 21, 20),
      ms("2. Press the button (2) for 5 seconds. Comes on and the unit enters the service mode.", 21, 20),
      ms("3. Press the button (2). (B) comes on and the unit enters the test run mode.", 21, 20),
      ms("4. Press the following buttons to start the test run.", 21, 20, { list: [
        "Switch the operation mode between cooling and heating and start the test run.",
        "Switch the fan speed and start the test run.",
        "Switch the airflow direction and start the test run.",
        "Switch the louver and start the test run.",
        "Start the test run."
      ] }),
      ms("5. Stop the test run. Press the button (1) to stop the test run. After 2 hours, the stop signal is transmitted.", 21, 20),
      ms("Self-check (Fig. 7-6)", 21, 20, { k: "info" }),
      ms("1. Press the button (1) to stop the air conditioner. If the weekly timer is enabled (is on), press the button (3) to disable it (is off).", 21, 20),
      ms("2. Press the button (2) for 5 seconds. (A) comes on and the unit enters the self-check mode.", 21, 20),
      ms("3. Press the button (5) to select the refrigerant address (M-NET address) (B) of the indoor unit for which you want to perform the self-check.", 21, 20),
      ms("4. Press the button (4). If an error is detected, the check code is indicated by the number of beeps from the indoor unit and the number of blinks of the OPERATION INDICATOR lamp.", 21, 20),
      ms("5. Press the button (1). (A) and the refrigerant address (M-NET address) (B) go off and the self-check is completed.", 21, 20)
    ] },
    { title: "Indoor unit PKA-AK36NL-U1: 7.3. Self-check", items: [
      ms("Refer to the installation manual that comes with each remote controller for details.", 22, 21, { k: "info" }),
      ms("Refer to the following tables for details on the check codes. (Wireless remote controller)", 22, 21, { k: "info" }),
      ms("[Output pattern A] Errors detected by indoor unit. Wireless remote controller beeper sounds/OPERATION INDICATOR lamp flashes (number of times), check code, symptom:", 22, 21, { k: "info", list: [
        "1: P1: Inlet sensor error",
        "2: P2, P9: Pipe (Liquid or 2-phase pipe) sensor error",
        "3: E6, E7: Indoor/outdoor unit communication error",
        "4: P4: Float switch connector CN4F open.",
        "5: P5: Drain pump error; PA: Forced compressor error",
        "6: P6: Freezing/Overheating safeguard operation",
        "7: EE: Communication error between indoor and outdoor units",
        "8: P8: Pipe temperature error",
        "9: E4: Remote controller signal receiving error",
        "10: –",
        "11: PB (Pb): Indoor unit fan motor error",
        "12: PB (Pb): Indoor unit control system error (memory error, etc.)",
        "14: PL: Refrigerant circuit abnormal",
        "No sound: E0, E3: Remote controller transmission error",
        "No sound: E1, E2: Remote controller control board error",
        "No sound: ––––: No corresponding"
      ] }),
      ms("[Output pattern B] Errors detected by unit other than indoor unit (outdoor unit, etc.). Wireless remote controller beeper sounds/OPERATION INDICATOR lamp flashes (number of times), check code, symptom:", 23, 22, { k: "info", list: [
        "1: E9: Indoor/outdoor unit communication error (Transmitting error) (Outdoor unit)",
        "2: UP: Compressor overcurrent interruption",
        "3: U3, U4: Open/short of outdoor unit thermistors",
        "4: UF: Compressor overcurrent interruption (When compressor locked)",
        "5: U2: Abnormal high discharging temperature/49C worked/insufficient refrigerant",
        "6: U1, Ud: Abnormal high pressure (63H worked)/Overheating safeguard operation",
        "7: U5: Abnormal temperature of heat sink",
        "8: U8: Outdoor unit fan safeguard stop",
        "9: U6: Compressor overcurrent interruption/Abnormal of power module",
        "10: U7: Abnormality of super heat due to low discharge temperature",
        "11: U9, UH: Abnormality such as overvoltage or voltage shortage and abnormal synchronous signal to main circuit/Current sensor error",
        "12: –",
        "13: –",
        "14: Others: Other errors (Refer to the technical manual for the outdoor unit.)",
        "Remark: For details, check the LED display of the outdoor controller board."
      ] }),
      ms("*1 If the beeper does not sound again after the initial 2 beeps to confirm the self-check start signal was received and the OPERATION INDICATOR lamp does not come on, there are no error records.", 22, 21, { k: "info" }),
      ms("*2 If the beeper sounds 3 times continuously “beep, beep, beep (0.4 + 0.4 + 0.4 sec.)” after the initial 2 beeps to confirm the self-check start signal was received, the specified refrigerant address is incorrect.", 22, 21, { k: "info" }),
      ms("On wireless remote controller: The continuous buzzer sounds from receiving section of indoor unit. On wired remote controller: Check code displayed in the LCD.", 23, 22, { k: "info" }),
      ms("If the unit cannot be operated properly after the above test run has been performed, refer to the following table to remove the cause.", 23, 22, { k: "info", list: [
        "Please Wait, for about 3 minutes following power-on. Outdoor LED 1, 2: After LED 1, 2 are lighted, LED 2 is turned off, then only LED 1 is lighted. (Correct operation). Cause: For about 3 minutes following power-on, operation of the remote controller is not possible due to system start-up. (Correct operation)",
        "Please Wait → Error code, after about 3 minutes has expired following power-on. Outdoor LED 1, 2: Only LED 1 is lighted. → LED 1, 2 blink. Causes: Connector for the outdoor unit’s protection device is not connected. Reverse or open phase wiring for the outdoor unit’s power terminal block (L1, L2, GR).",
        "Display messages do not appear even when operation switch is turned ON (operation lamp does not light up). Outdoor LED 1, 2: Only LED 1 is lighted. → LED 1 blinks twice, LED 2 blinks once. Causes: Incorrect wiring between indoor and outdoor units (incorrect polarity of S1, S2, S3). Remote controller wire short."
      ] }),
      ms("On the wireless remote controller with condition above, following phenomena takes place.", 23, 22, { k: "info", list: [
        "No signals from the remote controller are accepted.",
        "Operation lamp is blinking.",
        "The buzzer makes a short piping sound."
      ] }),
      ms("Note: Operation is not possible for about 30 seconds after cancellation of function selection. (Correct operation) For description of each LED (LED 1, 2, 3) provided on the indoor controller, refer to page 20.", 23, 22, { k: "info" })
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
