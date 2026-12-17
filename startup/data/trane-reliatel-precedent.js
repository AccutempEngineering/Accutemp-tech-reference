(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Trane Precedent Gas/Electric 3 to 10 Tons, RT-SVX21AD-EN (June 2022):
// General Unit Requirements checklist, Pre-Start chapter, Unit Start-Up chapter (Economizer, Compressor, Dehumidification Option, Gas Heat Units, Final System Setup)
function rt(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "trane-reliatel-precedent",
  faultList: "trane-reliatel-rtrm",
  brand: "Trane",
  family: "ReliaTel controls, Precedent gas/electric rooftop 3 to 10 tons (YSC, YHC)",
  label: "Trane ReliaTel (Precedent 3 to 10 ton)",
  modelPrefixes: ["YSC", "YHC"],
  modelNote: "Trane Precedent gas/electric rooftop units, 3 to 10 tons, with ReliaTel controls (digit 9 = R) or electromechanical controls. Written from the unit Installation, Operation, and Maintenance manual: General Unit Requirements checklist, Pre-Start, and Unit Start-Up.",
  source: { name: "Trane Packaged Rooftop Air Conditioner Precedent Gas/Electric 3 to 10 Tons, Installation, Operation, and Maintenance, RT-SVX21AD-EN, June 2022", url: "https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Installation%20Operation%20and%20Maintenance/RT-SVX21AD-EN_06172022.pdf", note: "Official Trane eLibrary PDF. Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: true,
  sections: [
    { title: "General Unit Requirements (installation checklist)", items: [
      rt("The checklist listed below is a summary of the steps required to successfully install a commercial unit. This checklist is intended to acquaint the installing personnel with what is required in the installation process. It does not replace the detailed instructions called out in the applicable sections of this manual.", 30, { k: "info" }),
      rt("Check the unit for shipping damage and material shortage; file a freight claim and notify appropriate sales representative.", 30),
      rt("Verify correct model, options and voltage from unit nameplate.", 30),
      rt("Verify that the installation location of the unit will provide the required clearance for proper operation.", 30),
      rt("Assemble and install the roof curb (if applicable). Refer to the latest edition of the curb installers guide that ships with each curb kit.", 30),
      rt("Fabricate and install ductwork; secure ductwork to curb.", 30),
      rt("Install pitch pocket for power supply through building roof. (If applicable)", 30),
      rt("Rigging the unit.", 30),
      rt("Set the unit onto the curb; check for levelness.", 30, { notes: [
        "Note: Condensate Overflow Switch (if equipped) will not work if unit is not leveled properly."
      ] }),
      rt("Ensure unit-to-curb seal is tight and without buckles or cracks.", 30),
      rt("Install and connect a condensate drain line to the evaporator drain connection.", 30),
      rt("Factory Installed Economizer: Ensure the economizer has been pulled out into the operating position. Refer to the economizer installation guide for proper position and setup.", 30),
      rt("Install all access panels.", 30)
    ] },
    { title: "Pre-Start", items: [
      rt("Use the checklist provided below in conjunction with the \u201cGeneral Unit Requirements\u201d checklist to ensure that the unit is properly installed and ready for operation.", 48, { k: "info" }),
      rt("Verify that the condenser airflow will be unobstructed.", 48),
      rt("Verify that the condenser fan and indoor blower turn freely without rubbing and are properly tightened on the shafts.", 48),
      rt("Check the supply fan belts for proper tension and the fan bearings for sufficient lubrication. If the belts require adjustment, or if the bearings need lubricating, refer to the maintenance section of this manual for instructions.", 48),
      rt("Verify that a condensate trap is installed and the piping is properly sized and pitched.", 48),
      rt("Verify that the correct size and number of filters are in place.", 48),
      rt("Inspect the interior of the unit for tools and debris and install all panels in preparation for starting the unit.", 48)
    ] },
    { title: "Pre-Start: Voltage Imbalance", items: [
      rt("Three phase electrical power to the unit must meet stringent requirements for the unit to operate properly.", 48, { k: "info" }),
      rt("Measure each leg (phase-to-phase) of the power supply. Each reading must fall within the utilization range stamped on the unit nameplate. If any of the readings do not fall within the proper tolerances, notify the power company to correct this situation before operating the unit.", 48, { notes: [
        "Excessive three phase voltage imbalance between phases will cause motors to overheat and eventually fail. The maximum allowable voltage imbalance is 2%."
      ] }),
      rt("Measure and record the voltage between phases 1, 2, and 3 and calculate the amount of imbalance as follows:", 48, { list: [
        "% Voltage Imbalance = 100 x (AV - VD) / AV, where:",
        "AV (Average Voltage) = (Volt 1 + Volt 2 + Volt 3) / 3",
        "V1, V2, V3 = Line Voltage Readings",
        "VD = Line Voltage reading that deviates the farthest from the average voltage."
      ], notes: [
        "Example: If the voltage readings of the supply power measured 221, 230, and 227, the average volts would be: (221 + 230 + 227) / 3 = 226 Avg.",
        "VD (reading farthest from average) = 221. The percentage of imbalance equals: 100 x (226 - 221) / 226 = 2.2%",
        "The 2.2% imbalance in this example exceeds the maximum allowable imbalance of 2.0%. This much imbalance between phases can equal as much as a 20% current imbalance with a resulting increase in motor winding temperatures that will decrease motor life."
      ] }),
      rt("If the voltage imbalance is over 2%, notify the proper agencies to correct the voltage problem before operating this equipment.", 48)
    ] },
    { title: "Pre-Start: Electrical Phasing (Three Phase Motors)", items: [
      rt("The compressor motor(s) and the supply fan motor are internally connected for the proper rotation when the incoming power supply is phased as A, B, C.", 48, { k: "info" }),
      rt("Proper electrical supply phasing can be quickly determined and corrected before starting the unit by using an instrument such as an Associated Research Model 45 Phase Sequence Indicator and following the steps below:", 48, { k: "info" }),
      rt("1. Turn the field supplied disconnect switch that provides power to the main power terminal block or to the \u201cLine\u201d side of the optional factory mounted disconnect switch to the \u201cOff\u201d position.", 48),
      rt("2. Connect the phase sequence indicator leads to the terminal block or to the \u201cLine\u201d side of the optional factory mounted disconnect switch as follows:", 48, { list: [
        "Black (phase A) to L1",
        "Red (phase B) to L2",
        "Yellow (phase C) to L3"
      ] }),
      rt("3. Close the field supplied main power disconnect switch or circuit protector switch that provides the supply power to the unit.", 48, { notes: [
        "Note: Upon closing main power disconnect and the unit mounted disconnect switch or circuit breaker, the phase monitor will verify proper phasing. If LED on face of the monitor is red, correct supply power fault. (p. 49)"
      ] }),
      rt("4. Observe the ABC and CBA phase indicator lights on the face of the sequencer. The ABC indicator light will glow if the phase is ABC. If the CBA indicator light glows, open the disconnect switch or circuit protection switch and reverse any two power wires.", 49),
      rt("5. Restore the main electrical power and recheck the phasing. If the phasing is correct, open the disconnect switch or circuit protection switch and remove the phase sequence indicator.", 49)
    ] },
    { title: "Pre-Start: Compressor Crankcase Heaters (Optional)", items: [
      rt("Each compressor can be equipped with a crankcase heater (on some units the crankcase heater comes standard). The proper operation of the crankcase heater is important to maintain an elevated compressor oil temperature during the \u201cOff\u201d cycle to reduce oil foaming during compressor starts.", 49, { k: "info", notes: [
        "Oil foaming occurs when refrigerant condenses in the compressor and mixes with the oil. In lower ambient conditions, refrigerant migration to the compressor could increase.",
        "When the compressor starts, the sudden reduction in crankcase pressure causes the liquid refrigerant to boil rapidly causing the oil to foam. This condition could damage compressor bearings due to reduced lubrication and could cause compressor mechanical failures."
      ] }),
      rt("Before starting the unit in the \u201cCooling\u201d mode, set the system switch to the \u201cOff\u201d position and turn the main power disconnect to the \u201cOn\u201d position and allow the crankcase heater to operate a minimum of 8 hours.", 49),
      rt("Before closing the main power disconnect switch, insure that the \u201cSystem\u201d selection switch is in the \u201cOff\u201d position and the \u201cFan\u201d selection switch is in the \u201cAuto\u201d position.", 49),
      rt("Close the main power disconnect switch and the unit mounted disconnect switch, if applicable.", 49, { notes: [
        "Note: Upon closing main power disconnect and the unit mounted disconnect switch or circuit breaker, the phase monitor will verify proper phasing. If LED on face of the monitor is red, correct supply power fault."
      ] })
    ] },
    { title: "Pre-Start: ReliaTel Controls and Test Modes", items: [
      rt("Upon power initialization, the RTRM performs self-diagnostic checks to insure that all internal controls are functional. It also checks the configuration parameters against the components connected to the system. The Liteport LED located on the RTRM module is turned \u201cOn\u201d within one second of power-up if internal operation is okay.", 49, { k: "info" }),
      rt("Use one of the following \u201cTest\u201d procedure to bypass some time delays and to start the unit at the control panel. Each step of unit operation can be activated individually by temporarily shorting across the \u201cTest\u201d terminals for two to three seconds. The Liteport LED located on the RTRM module will blink when the test mode has been initiated. The unit can be left in any \u201cTest\u201d step for up to one hour before it will automatically terminate, or it can be terminated by opening the main power disconnect switch. Once the test mode has been terminated, the Liteport LED will glow continuously and the unit will revert to the \u201cSystem\u201d control.", 49, { k: "info" }),
      rt("The System LED located on the IGN module is turned \u201cOn\u201d within one second of power-up if internal operation is okay.", 50, { k: "info" }),
      rt("There are three methods in which the \u201cTest\u201d mode can be cycled at LTB-Test 1 and LTB-Test 2.", 50, { k: "info", list: [
        "1. Step Test Mode - This method initiates the different components of the unit, one at a time, by temporarily shorting across the two test terminals for two to three seconds. For the initial start-up of the unit, this method allows the technician to cycle a component \u201cOn\u201d and have up to one hour to complete the check.",
        "2. Resistance Test Mode - This method can be used for start-up providing a decade box for variable resistance outputs is available. This method initiates the different components of the unit, one at a time, when a specific resistance value is placed across the two test terminals. The unit will remain in the specific test mode for approximately one hour even though the resistance is left on the test terminals.",
        "3. Auto Test Mode - This method is not recommended for start-up due to the short timing between individual component steps. This method initiates the different components of the unit, one at a time, when a jumper is installed across the test terminals. The unit will start the first test step and change to the next step every 30 seconds. At the end of the test mode, control of the unit will automatically revert to the applied \u201cSystem\u201d control method."
      ], notes: [
        "For unit test steps, test modes, and step resistance values to cycle the various components, refer to Table 16, p. 50."
      ] }),
      rt("Table 16, Service test guide for component operation (Mode: outputs that are on):", 50, { k: "info", list: [
        "1. Fan / Minimum Ventilation: Fan",
        "2. Economizer Test Open: Fan, Econ Open",
        "3. Cool Stage 1: Fan, Comp 1",
        "4. Cool Stage 2: Fan, Comp 1, Comp 2",
        "5. Cool Stage 3: Fan, Comp 1, Comp 2",
        "6. Reheat: Fan, Econ Minimum, Comp 1, Comp 2",
        "7. Heat Stage 1: Fan, Heat 1",
        "8. Heat Stage 2: Fan, Heat 1, Heat 2",
        "(d) The condenser fans will operate any time a compressor is \u2018On\u2019 providing the outdoor air temperatures are within the operating values.",
        "(e) Steps for optional accessories and non-applicable modes in unit will be skipped.",
        "(f) Units with Enhanced Dehumidification only will not perform this step during Service Test."
      ] }),
      rt("Electromechanical Controls Test Procedure. See unit schematic for correct wire numbers.", 50, { k: "info", list: [
        "Fan Test and Minimum Ventilation: Connect red thermostat wire (R) to black thermostat wire (G).",
        "Economizer Cooling: Connect a jumper wire across OTS on Economizer Control (ECA). Connect red thermostat (R) wire to yellow thermostat wire (Y1).",
        "Cool 1: Connect red thermostat wire (R) to yellow thermostat wire (Y1).",
        "Cool 2: Connect red thermostat wire (R) to yellow thermostat wire (Y2).",
        "Heat 1: Connect red thermostat wire (R) to brown thermostat wire (W1).",
        "Heat 2: Connect red thermostat wire (R) to brown thermostat wire (W2)."
      ] })
    ] },
    { title: "Unit Start-Up: Economizer Start-Up, Minimum Position Setting for 17 Plus, 6 to 10 Ton with Multi-Speed, or Single Zone VAV", items: [
      rt("1. Apply power to the unit.", 64),
      rt("2. Using the Service Test Guide on unit access panel, momentarily jump across the Test 1 and Test 2 terminals on LTB1 one time to start indoor fan.", 64),
      rt("3. Turn the MIN POS - DCV potentiometer on the RTEM clockwise to open or counter-clockwise to close. The damper will open to this setting for low speed fan operation. When adjusting minimum position, the damper may move to the new setting in several small steps. Wait at least 15 seconds for the damper to settle at the new position.", 64, { notes: [
        "Range of damper for this setting is 0-100%."
      ] }),
      rt("4. Momentarily jump across the Test 1 and Test 2 terminals on LTB1, to cycle through test modes to Cool 1.", 64),
      rt("5. Turn the DCV SETPOINT - LL potentiometer on the RTEM clockwise to open or counter-clockwise to close. This will set the minimum damper position at an intermediate point of fan operation range of damper for this setting is 0-75%.", 64),
      rt("6. Momentarily jump across the Test 1 and Test 2 terminals on LTB1, to cycle through test modes to Cool 2.", 64),
      rt("7. Turn the MIN POS - DESIGN potentiometer on the RTEM clockwise to open or counter-clockwise to close. This will set the minimum damper position at maximum fan speed. Range of damper for this setting is 0-50%.", 64),
      rt("8. The economizer minimum damper position for all fan speeds is complete. The RTEM will control minimum damper position along an imaginary line between the 3 damper minimum positions based on fan speed. Note: The RTEM will limit intermediate minimum damper position to ensure proper ventilation based upon the low fan speed minimum damper position set in Step 3.", 64),
      rt("9. Replace the filter access panel. The damper will close when the blower circuit is de-energized.", 64)
    ] },
    { title: "Unit Start-Up: Economizer Start-Up", items: [
      rt("ReliaTel Control: Using the Service Test Guide in Table 16, p. 50, momentarily jump across the Test 1 and Test 2 terminals on LTB1 one time to start the Minimum Ventilation Test.", 64),
      rt("Electromechanical Control: Using the Service Test Guide perform the proper test mode connections.", 64),
      rt("1. Set the minimum position setpoint for the economizer to the required percentage of minimum ventilation using the setpoint potentiometer located on the Economizer Control (ECA).", 64, { notes: [
        "The economizer will drive to its minimum position setpoint, exhaust fans (if applicable) may start at random, and the supply fan will start when the SERVICE TEST is initiated.",
        "The Exhaust Fan will start anytime the economizer damper position is equal to or greater than the exhaust fan setpoint."
      ] }),
      rt("2. Verify that the dampers stroked to the minimum position.", 64),
      rt("ReliaTel Control: Momentarily jump across the Test 1 and Test 2 terminals on LTB1 one additional time if continuing from previous component start-up or until the desired start-up component test is started.", 64),
      rt("Electromechanical Control: Using the Service Test Guide perform the proper test mode connections.", 64),
      rt("3. Verify that the dampers stroked to the full open position.", 64),
      rt("4. To stop the SERVICE TEST, turn the main power disconnect switch to the \u201cOff\u201d position or proceed to the next component start-up procedure. Remove electromechanical test mode connections (if applicable).", 65)
    ] },
    { title: "Unit Start-Up: Compressor Start-Up", items: [
      rt("1. Attach a set of service gauges onto the suction and discharge gauge ports for each circuit. Refer to the refrigerant circuit illustration in the Service Facts.", 65, { list: [
        "ReliaTel Control: Momentarily jump across the Test 1 and Test 2 terminals on LTB1 one additional time if continuing from previous component start-up or until the desired start-up component Test is started.",
        "Electromechanical Control: Using the Service Test Guide perform the proper test mode connections.",
        "Scroll Compressors",
        "a. Once each compressor has started, verify that the rotation is correct. If a scroll compressor is rotating backwards, it will not pump and a loud rattling sound can be observed.",
        "b. If the electrical phasing is correct, before condemning a compressor, interchange any two leads (at the compressor Terminal block) to check the internal phasing. If the compressor runs backward for an extended period (15 to 30 minutes), the motor winding can overheat and cause the motor winding thermostat to open."
      ] }),
      rt("2. After the compressor and condenser fan have started and operated for approximately 30 minutes, observe the operating pressures. Compare the operating pressures to the operating pressure curve in the Service Facts.", 65),
      rt("3. Check system superheat. Follow the instruction listed on the superheat charging curve in the Service Facts. Superheat should be within \u00b15 F of the superheat chart value.", 65),
      rt("4. Repeat steps 1 through 4 for each refrigerant circuit.", 65),
      rt("5. To stop the SERVICE TEST, turn the main power disconnect switch to the \u201cOff\u201d position or proceed to the next component start-up procedure. Remove electromechanical test mode connections (if applicable).", 65)
    ] },
    { title: "Unit Start-Up: Dehumidification Option", items: [
      rt("Momentarily jump across the Test 1 and Test 2 terminals of the LTB1 until the unit enters test mode 7 (See Table 16, p. 50).", 65),
      rt("Once the unit is in the reheat test mode, verify that the 3 way valve has shifted to the reheat position and that the supply temperature rises 10\u00b0F more than when in cooling mode stage 2.", 65),
      rt("Monitor the suction pressure for 15 minutes. The suction pressure should remain within 5 psi of normal cooling operation.", 65)
    ] },
    { title: "Unit Start-Up: Gas Heat Units", items: [
      rt("Open the main disconnect switch to shut the unit off and to reset the RTRM.", 65),
      rt("ReliaTel Control: Follow the Test Guide in Table 16, p. 50 to start the unit in the heating mode. Momentarily jump across the Test 1 and Test 2 terminals on LTB1 one additional time if continuing from previous component start-up or until the desired start-up component Test is started.", 65),
      rt("Electromechanical Control: Using the Service Test Guide perform the proper test mode connections.", 65, { notes: [
        "When starting the unit for the first time or servicing the heaters, it is a good practice to start the heater with the main gas supply turned \u201cOff\u201d."
      ] }),
      rt("Once the ignition system and components have been checked, open the main power disconnect switch to reset the unit.", 65)
    ] },
    { title: "Unit Start-Up: Final System Setup", items: [
      rt("After completing all of the pre-start and start-up procedures outlined in the previous sections (i.e., operating the unit in each of its Modes through all available stages of cooling and heating), perform these final checks before leaving the unit:", 65, { k: "info" }),
      rt("Program the Night Setback (NSB) panel (if applicable) for proper unoccupied operation. Refer to the programming instructions for the specific panel.", 65),
      rt("Verify that the Remote panel \u201cSystem\u201d selection switch, \u201cFan\u201d selection switch, and \u201cZone Temperature\u201d settings for automatic operation are correct.", 65),
      rt("Inspect the unit for misplaced tools, hardware, and debris.", 65),
      rt("Verify that all exterior panels including the control panel doors and condenser grilles are secured in place.", 65),
      rt("Close the main disconnect switch or circuit protector switch that provides the supply power to the unit\u2019s terminal block or the unit mounted disconnect switch.", 65)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
