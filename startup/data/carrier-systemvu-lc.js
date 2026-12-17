(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Carrier 48/50LC 04-26 with SystemVu Controls, S-VU-LC-4-26-06T: START-UP section and UNIT START-UP CHECKLIST
function cv(t, page, label, extra) { var s = { t: t, page: page, pageLabel: String(label) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "carrier-systemvu-lc",
  faultList: "carrier-systemvu-lc",
  brand: "Carrier",
  family: "SystemVu controller, 48/50LC 04-26 rooftop",
  label: "Carrier SystemVu (48/50LC)",
  modelPrefixes: ["48LC", "50LC"],
  modelNote: "SystemVu controls on 48/50LC 04-26 rooftop units. Written from the SystemVu Controls, Start-Up, Operation, and Troubleshooting manual, which includes the Unit Start-Up Checklist.",
  source: { name: "Carrier 48/50LC 04-26 with SystemVu Controls Version 7.X, Controls, Start-Up, Operation, and Troubleshooting, S-VU-LC-4-26-06T", url: "https://brandportal.carrier.com/asset/4cca75f1-e40c-4439-aaee-26020fcf2db9/S-VU-LC-4-26-06T.pdf", note: "Official Carrier brand portal PDF. Page numbers are PDF pages; the printed page number is shown too (the checklist pages are printed CL-1 and CL-2)." },
  refrigerant: true,
  sections: [
    { title: "Start-Up (manual procedure)", items: [
      cv("IMPORTANT: Do not attempt to start unit, even momentarily, until all items on the Start-Up Checklist (see CL-1, CL-2) and the following steps have been read/completed.", 7, 7, { k: "info" }),
      cv("Unit Preparation: Check that unit has been installed in accordance with these installation instructions and all applicable codes. See Fig. 5-8 for panel locations.", 7, 7),
      cv("Refrigerant Service Ports: The refrigerant system has a total of 3 Schrader-type service gage ports per circuit. One port is located on the suction line, one on the compressor discharge line, and one on the liquid line. Be sure that caps on the ports are tight.", 7, 7),
      cv("Crankcase Heater: The compressor is equipped with a crankcase heater. There is a control function used to turn the crankcase heaters on and off when the compressor is not running. This is a configurable value for which the factory default value is set to 65°F. If the ambient is above the selected value, the control will prevent the crankcase heater from turning on.", 7, 7, { k: "info", notes: ["IMPORTANT: Unit power must be on for 24 hours prior to start-up to allow the crankcase heater to run. Otherwise, damage to the compressor may result."] }),
      cv("Compressor Rotation: On 3-phase units, it is important to be certain the compressors are rotating in the proper direction. To determine whether or not compressors are rotating in the proper direction, use a phase-rotation meter on the unit input power to check for L1-L2-L3 or clockwise rotation or use the Service Test mode to energize a compressor. If the compressor is rotating in the wrong direction, the controls will stop the compressor and display alarm for \"Circuit A Reverse Rotation\".", 7, 7, { notes: [
        "CAUTION, UNIT DAMAGE HAZARD: Failure to follow this caution may result in unit damage. Improper wiring will cause compressor stoppage and alarm. Correct wiring by switching leads as indicated in the following section.",
        "NOTE: Indoor or outdoor fan rotation direction may not indicate proper input power phase sequence, as some 3-phase units use single-phase fan motors."
      ], list: [
        "To correct the wrong compressor rotation direction, perform the following procedure:",
        "1. Turn off power to the unit and lock out the power.",
        "2. Switch any two of the incoming unit power leads.",
        "3. Turn on power to the unit.",
        "4. Verify corrected compressor rotation."
      ] }),
      cv("Power Supply: All 208/230-v units are factory wired for 230-v power supply. If the 208/230-v unit is to be connected to a 208-v power supply, the transformers must be rewired by moving the wire from the 230-volt connection and moving to the 200-volt terminal on the primary side of the transformer. Refer to unit label diagram for additional information.", 7, 7),
      cv("Internal Wiring: Check all electrical connections in unit control boxes; tighten as required.", 7, 7),
      cv("Evaporator Fan: The evaporator fan should be checked and may need to be adjusted for specific applications. The unit will have a belt drive motor powered by a Variable Frequency Drive (VFD). Refer to the unit product data for fan performance tables and physical data.", 7, 7, { notes: [
        "The fan belt and variable pulleys are factory installed and set, but may need to be adjusted for specific applications. Check the fan to ensure its rotation is in the proper direction before adjusting performance. To alter fan performance, first adjust the pulley settings to provide the application's full load design air flow when running at the IDF Maximum Fan Speed (MAXIMUM IDF SPEED).",
        "The unit operating speeds can then be adjusted with Free Cooling IDF Speed (FREE COOL IDF SPEED), High Cooling IDF Speed (HIGH COOL IDF SPEED), Medium Cooling IDF Speed (MED COOL IDF SPEED), Low Cooling IDF Speed (LOW COOL IDF SPEED), Heating IDF Speed (HEATING IDF SPEED), and Ventilation Only IDF Speed (VENT IDF SPEED).",
        "Set the indoor fan pulley to the greater application design point CFM for heating or cooling and equal to 100% fan speed. Adjust the Heating Fan Speed and High Cooling Fan Speed so that the CFM is not lower than the minimum CFM allowed in the product data. If the exact CFM cannot be set by the half turn pulley settings then adjust the IDF Maximum Fan Speed (MAXIMUM IDF SPEED) to fine tune the CFM to the application requirements.",
        "The VFD's settings should not be used for adjusting fan performance. Specific VFD information can be found in the major components section.",
        "IMPORTANT: The IDF Maximum Fan Speed (MAXIMUM IDF SPEED) RPM must not produce a supply CFM that is lower than the minimum CFM allowed in the product data for heating and cooling."
      ] }),
      cv("Condenser Fans and Motors: Condenser fans and motors are factory set.", 7, 7, { k: "info" }),
      cv("Return-Air Filters: Check that correct filters are installed in filter tracks (see physical data table in unit product data). Do not operate unit without return-air filters. Determine the filter change run time (DIRTY FILTER TIME) to be set in the quick setup configurations menu.", 7, 7),
      cv("Outdoor-Air Inlet Screens: Outdoor-air inlet screens must be in place before operating unit.", 8, 8),
      cv("Accessory Installation: Check to make sure that all accessories including space thermostats and sensors have been installed and wired as required by the instructions and unit wiring diagrams.", 8, 8),
      cv("Gas Heat (48LC units only): Inspect the gas heat section of the unit. Verify the number of burners match the number of heat exchanger openings and the burner assembly is properly aligned. If the orifices were changed out for elevation or liquid propane purposes, verify proper installation. Visually inspect other components in heat section.", 10, 10),
      cv("Verify gas pressures before turning on heat as follows:", 10, 10, { list: [
        "1. Close the field-supplied manual gas shut off valve, located external to the unit.",
        "2. Connect a pressure gage to the supply gas pressure tap, located on the field-supplied manual gas shut off valve (see Fig. 9).",
        "3. Connect a pressure gage to the manifold pressure tap on the burner assembly located inside the unit.",
        "4. Open the field-supplied manual gas shut off valve. Enter Service Test mode by setting TEST MODE to \"ON\" using the SystemVu controller interface. Use the Service Test feature to set HEAT 1 TEST to ON (first stage of heat) using the SystemVu controller interface.",
        "5. After the unit has run for several minutes, verify the supply gas pressure is adequate per the base unit installation instructions. If not, adjust accordingly. NOTE: Supply gas pressure must not exceed 13.0 in. wg.",
        "6. Set HEAT 1 TEST to OFF using the SystemVu controller interface.",
        "7. Exit Service Test mode by setting TEST MODE to \"OFF\" using the SystemVu controller interface."
      ] }),
      cv("Initial Startup: Initial Startup refers to the first time this particular unit has a start-up performed. The SystemVu controller will continually display the Initial Startup prompt until it is completed. To complete the initial startup you must complete the Quick Setup, Network Setup, and the System Auto Test.", 10, 10, { k: "info" }),
      cv("Quick Setup: This is a list of common adjusted configurations set during startup. These are common accessories and control means. See the list in Table 3. After setting these per the specific unit, set the QUICK SET CHKLIST point to done.", 10, 10, { list: [
        "DATE, Current Date: MM/DD/YYYY",
        "TIME, Clock Hour and Minute: HH:MM",
        "STARTUP DELAY, Unit Startup Delay: range 10 to 600, default 30",
        "UNIT CONTROL TYPE, Unit Control Type: 0=TSTAT, 1=SPACE SEN, 2=RAT SEN, default 0",
        "THERMOSTAT TYPE, Thermostat Hardware Type: 0=CONV 2C2H, 1=DIGI 2C2H, 2=CONV 3C2H, 3=DIGI 3C2H, default 2",
        "DIRTY FILTER TIME, Change Filter Timer: range 0 to 9999, default 0",
        "VENT IDF SPEED, Ventilation Only IDF Speed: range 0 to 100, default 67 (a)",
        "HEATING STAG QTY, Number of Heating Stages: range 1 to 2, default 2 (a)",
        "ECON INSTALLED?, Economizer Installed?: No/Yes, default No (a)",
        "FREECOOL MAX OAT, Free Cooling Max OAT: range 0 to 90, default 65",
        "FIRE SW CHANNEL, Fire Shutdown Switch: 0=None, 1=MBB DI12, 2=MBB DI13, 3=MBB DI14, 4=MBB DI02, 5=MBB DI03, 6=MBB DI04, 7=SIOB DI01, default 0 (a)",
        "QUICK SET CHKLIST, QUICK SETUP CHECKLIST: 0=Undone, 1=View, 2=Done, default 0",
        "NOTE (a): These defaults change based on the unit model number."
      ] }),
      cv("Network Setup: This is a shortcut to the Network Settings submenu. In this submenu are the specific network settings required to get the network piece up and running. After setting these per the specific unit, set the NETWORK CHKLIST point to done.", 10, 10),
      cv("System Auto Test: Turning this to Start will run enable test mode and execute the System Auto Test. After the auto test has completed, set this to done.", 10, 10),
      cv("Thermostat Control: Wire accessory thermostat to the corresponding R, Y1, Y2, Y3, W1, W2, and G terminals on the Main Base board.", 10, 10, { notes: [
        "The Unit Control Type configuration, (UNIT CONTROL TYPE) default value is for thermostat (0) so there is no need to configure this item.",
        "The Thermostat Hardware Type, (THERMOSTAT TYPE) selects the unit response to the thermostat inputs above.",
        "NOTE: May not be compatible with heat anticipator thermostats."
      ] }),
      cv("Control Set Point and Configuration Log: During start up, accessory installation, and equipment service set points and/or configuration changes might have to be made. When setting set points or configuration settings, documentation is recommended. The Control Set Point and Configuration Log starting on page 180 should be filled out and left with the unit at all times, and a copy should also be provided to the equipment owner. A USB jump drive can be used to back up the unit's configurations.", 10, 10, { k: "info" })
    ] },
    { title: "Unit Start-Up Checklist: II. Pre-Start-Up", items: [
      cv("NOTE: To avoid injury to personnel and damage to equipment or property when completing the procedures listed in this start-up checklist, use good judgment, follow safe practices, and adhere to the safety considerations/information as outlined in preceding sections of this Controls, Start-Up, Operation, and Troubleshooting document.", 197, "CL-1", { k: "info" }),
      cv("Verify that all packaging materials have been removed from unit", 197, "CL-1"),
      cv("Verify installation of outdoor air hood", 197, "CL-1"),
      cv("Verify installation of flue exhaust and inlet hood (48LC only)", 197, "CL-1"),
      cv("Verify that condensate connection is installed per instructions", 197, "CL-1"),
      cv("Verify that all electrical connections and terminals are tight", 197, "CL-1"),
      cv("Verify gas pressure to unit gas valve is within specified range (48LC only)", 197, "CL-1"),
      cv("Check gas piping for leaks (48LC only)", 197, "CL-1"),
      cv("Check that indoor-air filters are clean and in place", 197, "CL-1"),
      cv("Check that outdoor air inlet screens are in place", 197, "CL-1"),
      cv("Verify that unit is level", 197, "CL-1"),
      cv("Check fan wheels and propeller for location in housing/orifice and verify setscrew is tight", 197, "CL-1"),
      cv("Verify that fan sheaves are aligned and belts are properly tensioned", 197, "CL-1"),
      cv("Verify that scroll compressors are rotating in the correct direction", 197, "CL-1"),
      cv("Verify installation of thermostat/space sensor", 197, "CL-1"),
      cv("Verify that crankcase heaters have been energized for at least 24 hours (48LC only)", 197, "CL-1"),
      cv("Verify configuration values for electronic controls (refer to control set-up checklist)", 197, "CL-1")
    ] },
    { title: "Unit Start-Up Checklist: III. Start-Up", items: [
      cv("Electrical: record Supply Voltage, Compressor 1 Amps, Compressor 2 Amps / Stage 2 Amps, Supply Fan Amps and Outdoor Fan Amps for L1-L2, L2-L3 and L3-L1.", 197, "CL-1"),
      cv("Temperatures: record Outdoor-air Temperature (°F DB, °F WB), Return-air Temperature (°F DB, °F WB), Cooling Supply Air Temperature (°F DB, °F WB), Gas Heat Supply Air (48LC) (°F DB, °F WB) and Electric Heat Supply Air (50LC) (°F DB).", 197, "CL-1"),
      cv("Pressures: record Gas Inlet Pressure (48LC) (in. wg), Gas Manifold Pressure (48LC) STAGE 1 and STAGE 2 (in. wg), Refrigerant Suction CIRCUIT A and CIRCUIT B (PSIG), Refrigerant Discharge CIRCUIT A (PSIG), CIRCUIT A (superheat) (°F) and CIRCUIT A (subcooling) (°F).", 198, "CL-2"),
      cv("Verify Refrigerant Charge using Charging Charts", 198, "CL-2"),
      cv("General: Economizer minimum vent and changeover settings to job requirements (if equipped)", 198, "CL-2")
    ] },
    { title: "Unit Start-Up Checklist: IV. Humidi-MiZer System Start-Up", items: [
      cv("1. Start unit in cooling (Close Y1)", 198, "CL-2", { list: ["OBSERVE AND RECORD: A. Suction pressure (PSIG)", "B. Discharge pressure (PSIG)", "C. Entering air temperature (°F)", "D. Leaving air temperature (°F)"] }),
      cv("2. Switch unit to mixed cool and reheat mode (subcool)", 198, "CL-2", { list: ["OBSERVE: A. Reduction in suction pressure (5 to 7 psi expected)", "B. Discharge pressure unchanged", "C. Delta temperature decreases, close to neutral air"] }),
      cv("3. Switch unit to hot gas reheat mode.", 198, "CL-2", { list: ["OBSERVE: A. Suction pressure increases to normal cooling level", "B. Discharge pressure decreases (35 to 50 psi) (Limited by head pressure control)", "C. Liquid temperature returns to normal cooling level", "D. With unit in dehumid mode switch to heating and verify compressor and outdoor fan stop"] }),
      cv("4. Turn unit in dehumid mode switch to heating and verify compressor and outdoor fan stop", 198, "CL-2"),
      cv("5. Turn off heating, cooling, and reheat, restore set points for thermostat and humidistat", 198, "CL-2", { notes: ["REPEAT PROCESS FOR 2 COMPRESSOR SYSTEMS"] })
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
