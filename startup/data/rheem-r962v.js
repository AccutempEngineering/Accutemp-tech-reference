(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Rheem (-)96V / (-)(-)96MDV installation instructions 92-24161-124-12, used for the Rheem R962V (Endeavor Line Classic Plus) gas furnace.
function rh(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
var HCHECK = [
  "VERIFY ALL HOSES ARE SECURE AND FULLY SEATED.",
  "CONFIRM THAT ALL HOSES ARE FREE OF KINKS.",
  "CONFIRM ALL HOSES AND OTHER DRAIN PARTS HAVE A SLOPE IN DIRECTION OF WATER FLOW.",
  "ALL CLAMPS AND COUPLINGS ARE TIGHTENED",
  "ALL DRAIN PORTS ARE PLUGGED.",
  "UNIT HAS FORWARD PITCH.",
  "HEAT TAPE INSTALLED(IF REQUIRED)"
];
var HCHECK_FLUE = HCHECK.slice(0, 3).concat(["BOTH WORM DRIVES ON THE HOSE CLAMPS OF THE FLUE TRANSITION MUST BE LOCATED ON THE TOP OF THE COUPLING. SEE LOCATION DETAIL IN THE GENERAL CONVERSION INSTRUCTIONS AT THE BEGINNING OF THIS SECTION."], HCHECK.slice(3));
root.STARTUP_LISTS.push({
  id: "rheem-r962v",
  faultList: "rheem-r962v",
  brand: "Rheem",
  family: "R962V Endeavor Line Classic Plus 96% two-stage gas furnace, 4-way multi-position",
  label: "Rheem R962V Gas Furnace",
  modelPrefixes: ["R962V"],
  modelNote: "Rheem R962V Endeavor Line Classic Plus, 96% AFUE, two-stage, constant CFM, 4-way multi-position gas furnace (for example R962V1155A24M4SCAP). Source note: the steps below are from the Rheem installation instructions 92-24161-124-12, titled for the (-)96V and (-)(-)96MDV series. That manual does not name the R962V, and the R962V spec sheet (G11-676 Rev. 4) describes dip switch free commissioning over Bluetooth with the Rheem Contractor App. Confirm settings and codes against the label on the furnace door. If they differ, stop and call the office.",
  source: { name: "Rheem Installation Instructions for 4 Position Condensing Two-Stage, Communicating Gas Furnaces w/ECM Blower, (-)96V Series & (-)(-)96MDV Series, 92-24161-124-12", url: "https://pts.rheem.com/docstore/webdocs/Public/ServicePublic/Trouble2a/pdfs/Gas_Furnace/IO/(-)96V_92-24161-124-12.pdf", note: "Official Rheem PTS document store PDF. Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: false,
  sections: [
    { title: "Safety", items: [
      rh("Safety: gas furnace. Shut off gas and electrical power and follow lockout/tagout, local codes, and all applicable safety and compliance requirements before opening the unit or working on gas piping. Never use an open flame to test for gas leaks. On a horizontal install above the floor, use fall protection and secure support. If anything does not match the furnace door label, stop and call the office.", 69, { k: "info", pageLabel: "69, 83" })
    ] },
    { title: "Support and Level (Horizontal)", items: [
      rh("IMPORTANT: Support this unit when installed. Since this furnace is suitable for attic or crawl space installation, it may be installed on combustible wood flooring or by using support brackets.", 9),
      rh("IMPORTANT: Furnace must be installed level from front-to-back or with a slight tilt such that the back of the furnace is up to 1/2\" higher than the front of the furnace as shown in Figure 3.", 9, { notes: ["Figure 3, horizontal (left or right): 1/4\" MIN. TO 1/2\" MAX. TILT TOWARD THE FRONT, 0-1/2\" HIGHER THAN FRONT OF THE CABINET IN ALL INSTALLATIONS AND ORIENTATIONS."] }),
      rh("1. IMPORTANT: If installing the unit over a finished ceiling or living area, be certain to install an auxiliary condensate drain pan under the entire unit. This auxiliary drain pan should extend under any evaporator coil installed with the furnace and the open portion of the condensate drain assembly. See \"Condensate Drain/Neutralizer\" section for more details.", 9)
    ] },
    { title: "Horizontal Condensate Trap (Mounted Externally Below the Unit)", items: [
      rh("HORIZONTAL INSTALLATIONS REQUIRE CONDENSATE TRAP TO BE MOUNTED EXTERNALLY BELOW THE UNIT:", 12, { list: [
        "-USE CAUTION-MOUNT THE TRAP AFTER THE UNIT IS AT THE POINT OF INSTALLATION TO PREVENT DAMAGE TO THE TRAP DURING TRANSPORT.",
        "-HAND TIGHTEN SCREWS WHEN MOUNTING THE TRAP OR THE BULKHEAD COUPLING TO THE CABINET TO PREVENT DAMAGE TO THE MOUNTING FLANGE.",
        "-USE PROPER FREEZE PROTECTION IF REQUIRED.",
        "-ALLOW MINIMUM OF 6\" BELOW THE FURNACE FOR CLEARANCE."
      ], notes: ["ALL CONVERSIONS REQUIRE THE CONDENSATE PLUMBING TO HAVE DECLINE IN THE DIRECTION OF THE WATER FLOW.", "WHEN INSTALLING AND MOVING CONDENSATE PLUMBING THE HOSES SHOULD BE FREE OF KINKS FOR PROPER WATER FLOW."] })
    ] },
    { title: "Field Conversion: Which Kit", items: [
      rh("HORIZONTAL RIGHT WITH RIGHT VENT (REQUIRES CONVERSION KIT RXGY-CK), pages 28-30.", 14, { k: "info" }),
      rh("HORIZONTAL RIGHT WITH VERTICAL VENT (REQUIRES CONVERSION KIT RXGY-CK), pages 31-33.", 14, { k: "info" }),
      rh("HORIZONTAL LEFT WITH RIGHT VENT (REQUIRES CONVERSION KIT RXGY-CK AND ZERO-CLEARANCE KIT RXGY-ZK), pages 34-38.", 14, { k: "info" }),
      rh("HORIZONTAL LEFT WITH LEFT VENT (REQUIRES CONVERSION KIT RXGY-CK), pages 39-41.", 14, { k: "info" })
    ] },
    { title: "Horizontal Right / Right Vent (RXGY-CK)", items: [
      rh("PARTS NEEDED FOR THIS CONVERSION REQUIRE ITEMS FROM THE PARTS BAG AND CONVERSION KIT RXGY-CK. YOU MUST HAVE THE PARTS OUTLINED BELOW BEFORE PROCEEDING.", 28, { k: "info" }),
      rh("1a - REMOVE TRAP AND HOSES (NOTE: TO REMOVE TRAP, REMOVE (2) SCREWS AND PULL STRAIGHT OUT)", 28),
      rh("1b - INSTALL INTAKE COUPLING IN TOP PLATE AS SHOWN.", 28),
      rh("2a - RELOCATE 1/2\" VINYL CAP (YELLOW) ON THE INDUCER COUPLING", 28),
      rh("2b - RELOCATE THE .403\" DRAIN PLUG IN THE COLLECTOR BOX.", 28),
      rh("2c - RELOCATE 1/4\" VINYL CAP (YELLOW) ON COLLECTOR BOX VENT TAP.", 28),
      rh("3a - REMOVE RECTANGLE FLUSH MOUNT PLUG FROM JACKET SIDE-DISCARD", 29),
      rh("3b - PRE-DRILL (3) 1/8\" HOLES AS SHOWN FOR CONDENSATE TRAP", 29),
      rh("4a - REMOVE METAL BRACKET AND THE .403 DRAIN PLUG- DISCARD.", 29),
      rh("4b - REMOVE HOSE \"A\" - DISCARD", 29),
      rh("4c - INSTALL .559\" CONDENSATE DRAIN PLUG AND CONDENSATE TRAP GASKET AS SHOWN.", 29),
      rh("4d - INSTALL CONDENSATE TRAP. MAKE SURE THE CHANNEL AT THE LOCATION SHOWN IN THE \"IMPORTANT SECTION\" ENGAGES THE EDGE OF THE JACKET AT THE LOCATION SPECIFIED.", 29, { notes: ["IMPORTANT: THIS CHANNEL MUST ENGAGE JACKET AT THIS EDGE TO AVOID AIR LEAKS TO THE BURNER VESTIBULE!", "NOTE: TO PREVENT DAMAGE TO THE TRAP, THE INSTALLER MAY ELECT TO INSTALL IT DURING A LATER STEP. (AFTER THE UNIT IS ROTATED)"] }),
      rh("4e - SECURE USING (3) SCREWS.", 29),
      rh("5a - ROTATE UNIT 90", 29, { notes: ["NOTE: REMAINING STEPS SHOWN WITH FURNACE IN HORIZONTAL RIGHT ORIENTATION"] }),
      rh("5b - CUT 1/4\" VENT HOSE TO FIT (APPROX. 5-1/2\") AND INSTALL AS SHOWN.", 29),
      rh("5c - CUT HOSE E AT LINE 1- INSTALL. NOTE: MAKE SURE CUT IS STRAIGHT AND SQUARE", 29),
      rh("5d - CUT HOSE F ON LINE CORRESPONDING TO UNIT WIDTH AND INSTALL. NOTE: 17.5\": LINE 1, 21\": LINE 2, 24.5\": DO NOT CUT", 29, { notes: ["NOTE: USE SOAPY WATER TO FACILITATE EASY HOSE AND TUBE ASSEMBLY", "SEE CRITICAL HOSE CLAMP LOCATION NOTE IN THE GENERAL CONVERSION INSTRUCTIONS."] }),
      rh("Checklist:", 30, { k: "info", list: HCHECK_FLUE })
    ] },
    { title: "Horizontal Right / Vertical Vent (RXGY-CK)", items: [
      rh("PARTS NEEDED FOR THIS CONVERSION REQUIRE ITEMS FROM THE PARTS BAG AND CONVERSION KIT RXGY-CK. YOU MUST HAVE THE PARTS OUTLINED BELOW BEFORE PROCEEDING.", 31, { k: "info" }),
      rh("1a - REMOVE FLUE TRANSITION, TRANSITION COUPLING, AND ELBOW. (NOTE: REMOVE INDUCER COUPLING W/ ELBOW FOR EASIER REMOVAL).", 31),
      rh("1b - REMOVE CONDENSATE TRAP AND HOSES. (NOTE: TO REMOVE TRAP REMOVE (2) SCREWS AND PULL STRAIGHT OUT).", 31),
      rh("2a - RELOCATE 1/2\" VINYL CAP (YELLOW) ON THE INDUCER COUPLING.", 31),
      rh("2b - REMOVE 3-3/8\" FLUSH MOUNT PLUG FROM JACKET SIDE-DISCARD.", 31),
      rh("2c - RELOCATE 2-3/8\" FLUSH MOUNT PLUG FROM JACKET TO TOP PLATE.", 31),
      rh("2d - INSTALL 2-5/8\" FLUSH MOUNT PLUG IN TOP PLATE.", 31, { notes: ["NOTE: IF THE IDB COUPLING IS REMOVED, IT MUST BE REPLACED IN THE PROPER ORIENTATION. AN ARROW IS PRESENT ON THE COUPLING TO INDICATE THE DIRECTION OF EXHAUST FLOW. MAKE SURE THE ARROW POINTS IN THE CORRECT DIRECTION."] }),
      rh("3a - RELOCATE THE .403\" DRAIN PLUG IN THE COLLECTOR BOX.", 32),
      rh("3b - RELOCATE 1/4\" VINYL CAP (YELLOW) ON COLLECTOR BOX VENT TAP.", 32),
      rh("4a - REMOVE RECTANGLE FLUSH MOUNT PLUG FROM JACKET SIDE - DISCARD", 32),
      rh("4b - PRE-DRILL (3) 1/8\" HOLES AS SHOWN FOR CONDENSATE TRAP", 32),
      rh("4c - INSTALL 2\" PIPE GROMMET IN JACKET", 32),
      rh("4d - SLIDE AIR DIFFUSER INTO INTAKE COUPLING AND INSTALL INTO JACKET AS SHOWN.", 32),
      rh("5a - REMOVE METAL BRACKET AND THE .403 DRAIN PLUG- DISCARD.", 32),
      rh("5b - REMOVE HOSE \"A\" - DISCARD", 32),
      rh("5c - INSTALL .559\" CONDENSATE DRAIN PLUG AND CONDENSATE TRAP GASKET AS SHOWN.", 32),
      rh("5d - INSTALL CONDENSATE TRAP. MAKE SURE THE CHANNEL AT THE LOCATION SHOWN IN THE \"IMPORTANT SECTION\" ENGAGES THE EDGE OF THE JACKET AT THE LOCATION SPECIFIED.", 32, { notes: ["IMPORTANT: THIS CHANNEL MUST ENGAGE JACKET AT THIS EDGE TO AVOID AIR LEAKS TO THE BURNER VESTIBULE!", "NOTE: TO PREVENT DAMAGE TO THE TRAP, THE INSTALLER MAY ELECT TO INSTALL IT DURING A LATER STEP. (AFTER THE UNIT IS ROTATED)"] }),
      rh("5e - SECURE USING (3) SCREWS.", 32),
      rh("6a - ROTATE UNIT 90", 33, { notes: ["NOTE: REMAINING STEPS SHOWN WITH FURNACE IN HORIZONTAL RIGHT ORIENTATION"] }),
      rh("6b - CUT 1/4\" VENT HOSE TO FIT (APPROX. 5-1/2\") AND INSTALL AS SHOWN", 33),
      rh("6c - CUT HOSE E AT LINE 1- INSTALL. NOTE: MAKE SURE CUT IS STRAIGHT AND SQUARE", 33),
      rh("6d - CUT HOSE F ON LINE CORRESPONDING TO UNIT WIDTH AND INSTALL. NOTE: 17.5\": LINE 1, 21\": LINE 2, 24.5\": DO NOT CUT", 33, { notes: ["NOTE: USE SOAPY WATER TO FACILITATE EASY HOSE AND TUBE ASSEMBLY"] }),
      rh("Checklist:", 33, { k: "info", list: HCHECK })
    ] },
    { title: "Horizontal Left / Right Vent (RXGY-CK and RXGY-ZK)", items: [
      rh("PARTS NEEDED FOR THIS CONVERSION REQUIRE ITEMS FROM THE PARTS BAG, CONVERSION KIT RXGY-CK AND RXGY-ZK. YOU MUST HAVE THE PARTS OUTLINED BELOW BEFORE PROCEEDING.", 34, { k: "info" }),
      rh("1a - REMOVE ELBOW, (2) COUPLINGS, AND FLUE TRANSITION. NOTE: RETAIN ELBOW AND COUPLINGS FOR LATER USE.", 34),
      rh("1b - REMOVE CONDENSATE TRAP AND HOSES. (NOTE: TO REMOVE TRAP REMOVE (2) SCREWS AND PULL STRAIGHT OUT).", 34),
      rh("2a - INSTALL 2-5/8\" FLUSH MOUNT PLUG", 34),
      rh("2b - REMOVE LEFT 2-3/8\" FLUSH PLUG IN BLOWER SHELF - DISCARD.", 34),
      rh("2c - RELOCATE RIGHT 2-3/8\" FLUSH MOUNT PLUG FROM BLOWER SHELF TO TOP PLATE", 34),
      rh("2d - RELOCATE .403\" DRAIN PLUG IN THE COLLECTOR BOX.", 34),
      rh("2e - REMOVE RECTANGLE FLUSH MOUNT PLUG-DISCARD", 34),
      rh("3. INSTALL HOSE D ON COLLECTOR BOX AS SHOWN. NOTE: LET THE OPEN END HANG FREE UNTIL STEP 10.", 35),
      rh("4a - RE-INSTALL ELBOW AND COUPLINGS (FROM STEP 1) IN THE ORIENTATION AS SHOWN.", 35),
      rh("4b - REMOVE .403\" DRAIN PLUG FROM ELBOW DRAIN PORT - DISCARD.", 35),
      rh("4c - INSTALL 1/2\" VINYL CAP (YELLOW) ON INDUCER COUPLING. NOTE: LEAVE COUPLING CLAMP CONNECTIONS LOOSE UNTIL STEP 10.", 35, { notes: ["NOTE: IF THE IDB COUPLING IS REMOVED, IT MUST BE REPLACED IN THE PROPER ORIENTATION. AN ARROW IS PRESENT ON THE COUPLING TO INDICATE THE DIRECTION OF EXHAUST FLOW. MAKE SURE THE ARROW POINTS IN THE CORRECT DIRECTION."] }),
      rh("5a - ROTATE UNIT 180", 35, { notes: ["NOTE: STEPS 5 - 7 SHOWN WITH FURNACE IN DOWN FLOW ORIENTATION"] }),
      rh("5b - REMOVE KNOCKOUTS WITH HAMMER AND FLAT HEAD SCREWDRIVER.", 35),
      rh("5c - PRE-DRILL (2) 1/8\" HOLES IN BLOWER SHELF AS SHOWN FOR FLUE PIPE ASSEMBLY.", 35),
      rh("5d - PRE-DRILL (3) 1/8\" HOLES IN JACKET AS SHOWN FOR CONDENSATE TRAP.", 35),
      rh("5e - THE JUNCTION BOX WILL HAVE TO BE RELOCATED FOR FLUE PIPE INSTALLATION. NOTE: SEE ELECTRICAL WIRING SECTION FOR INSTRUCTIONS.", 35),
      rh("6. INSTALL INTAKE COUPLING IN BLOWER SHELF HOLE AS SHOWN. INSERT AIR DIFFUSER INTO COUPLING UNTIL TABS ARE SEATED.", 36, { notes: ["NOTE: DIFFUSER MAY HAVE A TENDENCY TO FALL OUT OF THE COUPLING AT THIS STEP. THE INSTALLER MAY ELECT TO INSTALL THE DIFFUSER AFTER ROTATING THE FURNACE TO THE HORIZONTAL POSITION."] }),
      rh("7a - INSTALL INTAKE PIPE. SLIDE INTAKE PIPE THROUGH THE LEFT SIDE KNOCKOUT. CLEAN AND PVC GLUE TO INTAKE COUPLING AS SHOWN.", 36),
      rh("7b - INSTALL FLUE PIPE ASSEMBLY. INSERT FLUE PIPE ASSEMBLY THROUGH RIGHT SIDE KNOCKOUT. (NOTE: SLIDE FROM UNDER PLATE), SLIDE ANGLES AND THROUGH OPENING IN BLOWER SHELF AND ALIGN WITH ELBOW COUPLING. SECURE PIPE ASSEMBLY TO BLOWER SHELF WITH (2) SCREWS, (2) PLATES, AND (4) SCREWS SHOWN IN DETAIL (7 PIECES).", 36),
      rh("7c - SLIDE PIPE COLLAR ASSEMBLY OVER THE (2) PIPES AND DRILL (6) 1/8\" HOLES USING THE COLLARS AS A TEMPLATE. SECURE WITH (6) SCREWS AS SHOWN.", 36),
      rh("8a - REMOVE HOSE \"A\" FROM TRAP ASSEMBLY AND DISCARD.", 37),
      rh("8b - REMOVE THE SMALL MOUNTING BRACKET AND THE .403\" DRAIN PLUG - DISCARD.", 37),
      rh("8c - INSTALL .559\" DRAIN PLUG IN CONDENSATE TRAP.", 37),
      rh("8d - APPLY CONDENSATE TRAP GASKET AS SHOWN.", 37),
      rh("8e - INSTALL CONDENSATE TRAP. MAKE SURE THE CHANNEL AT THE LOCATION SHOWN IN THE \"IMPORTANT SECTION\" ENGAGES THE EDGE OF THE JACKET AT THE LOCATION SPECIFIED.", 37, { notes: ["IMPORTANT: THIS CHANNEL MUST ENGAGE JACKET AT THIS EDGE TO AVOID AIR LEAKS TO THE BURNER VESTIBULE!", "NOTE: TO PREVENT DAMAGE TO THE TRAP, THE INSTALLER MAY ELECT TO INSTALL IT DURING A LATER STEP. (AFTER THE UNIT IS ROTATED)"] }),
      rh("8f - SECURE USING 3 SCREWS.", 37),
      rh("8g - ROTATE UNIT 90", 37, { notes: ["NOTE: REMAINING STEPS SHOWN WITH FURNACE IN HORIZONTAL LEFT ORIENTATION."] }),
      rh("9a - ATTACH HOSE G TO THE TOP OF CONDENSATE TRAP.", 37),
      rh("9b - LOCATE HOSE D (REMOVED IN STEP 1) - CUT ON LINE 1 - INSTALL. NOTE: ROUTE FROM FLUE ELBOW TO FLUE SIDE TAP IN THE CONDENSATE TRAP.", 37),
      rh("9c - CUT 1/4\" VENT TUBE TO FIT (APPROX. 12-1/2\") AND INSTALL AS SHOWN. NOTE: ROUTE FROM COLLECTOR BOX TO TOP OF CONDENSATE TRAP", 37),
      rh("9d - TIGHTEN ELBOW AND INDUCER CLAMPS TO FLUE PIPE W/ 5/16\" NUT DRIVER.", 37, { notes: ["SEE CRITICAL HOSE CLAMP LOCATION NOTE IN THE GENERAL CONVERSION INSTRUCTIONS."] }),
      rh("Checklist:", 38, { k: "info", list: HCHECK_FLUE })
    ] },
    { title: "Horizontal Left / Left Vent (RXGY-CK)", items: [
      rh("PARTS NEEDED FOR THIS CONVERSION REQUIRE ITEMS FROM THE PARTS BAG AND CONVERSION KIT RXGY-CK. YOU MUST HAVE THE PARTS OUTLINED BELOW BEFORE PROCEEDING.", 39, { k: "info" }),
      rh("1 - REMOVE CONDENSATE TRAP AND HOSES. (RETAIN HOSE D FOR LATER USE.) (NOTE: TO REMOVE TRAP, REMOVE (2) SCREWS AND PULL STRAIGHT OUT).", 39),
      rh("2a - REMOVE .403\" DRAIN PLUG FROM FLUE ELBOW - DISCARD.", 39),
      rh("2b - INSTALL INTAKE COUPLING IN TOP PLATE.", 39),
      rh("2c - INSTALL 1/2\" VINYL CAP (YELLOW) IN INDUCER COUPLING AS SHOWN.", 39),
      rh("2d - REMOVE RECTANGLE FLUSH MOUNT PLUG FROM JACKET SIDE-DISCARD.", 39),
      rh("3. PRE-DRILL (3) 1/8\" HOLES AS SHOWN FOR CONDENSATE TRAP.", 40),
      rh("4a - REMOVE METAL BRACKET AND .403\" DRAIN PLUG - DISCARD.", 40),
      rh("4b - REMOVE HOSE \"A\" - DISCARD", 40),
      rh("4c - INSTALL .559\" CONDENSATE DRAIN PLUG", 40),
      rh("4d - CONDENSATE TRAP GASKET AS SHOWN", 40),
      rh("4e - INSTALL CONDENSATE TRAP. MAKE SURE THE CHANNEL AT THE LOCATION SHOWN IN THE \"IMPORTANT SECTION\" ENGAGES THE EDGE OF THE JACKET AT THE LOCATION SPECIFIED.", 40, { notes: ["IMPORTANT: THIS CHANNEL MUST ENGAGE JACKET AT THIS EDGE TO AVOID AIR LEAKS TO THE BURNER VESTIBULE!", "NOTE: TO PREVENT DAMAGE TO THE TRAP, THE INSTALLER MAY ELECT TO INSTALL IT DURING A LATER STEP. (AFTER THE UNIT IS ROTATED)"] }),
      rh("4f - SECURE USING 3 SCREWS.", 40),
      rh("5a - ROTATE UNIT 90", 40, { notes: ["The page note reads: REMAINING STEPS SHOWN WITH FURNACE IN HORIZONTAL RIGHT ORIENTATION."] }),
      rh("5b - CUT 1/4\" VENT HOSE TO FIT (APPROX. 6-1/2\") AND INSTALL AS SHOWN.", 40),
      rh("5c - CUT HOSE E AT LINE 1 - INSTALL. NOTE: MAKE SURE CUT IS STRAIGHT AND SQUARE", 40),
      rh("5d - CUT HOSE D (REMOVED IN STEP 1) AT LINE 2 - INSTALL", 40, { notes: ["NOTE: USE SOAPY WATER TO FACILITATE EASY HOSE AND TUBE ASSEMBLY", "SEE CRITICAL HOSE CLAMP LOCATION NOTE IN THE GENERAL CONVERSION INSTRUCTIONS."] }),
      rh("Checklist:", 41, { k: "info", list: HCHECK_FLUE })
    ] },
    { title: "Horizontal Ducting", items: [
      rh("1. Position the unit to minimize long runs of duct or runs of duct with many turns and elbows.", 43),
      rh("2. If summer air conditioning is desired, position the indoor coil on the supply air side of the unit. Ensure that no air can bypass this coil.", 44),
      rh("3. Connect the furnace to the supply air plenum.", 44),
      rh("4. Connect the return air ducting to the return air opening at the return-air end of the unit. Make the connection air tight to prevent the migration of toxic fumes and odors including carbon monoxide from migrating into the living space from an adjacent fuel-burning appliance.", 44, { notes: ["NOTE: In horizontal configuration, side return air cut out is not permitted."] }),
      rh("5. If a filter is installed near the furnace, be sure to have adequate space for installation and removal of the unit filter.", 44, { notes: ["NOTE: DO NOT take return air from furnace rooms, garages or cold areas. Avoid return air from utility rooms, kitchens, laundry rooms and bathrooms."] })
    ] },
    { title: "Gas Supply Leak Check", items: [
      rh("BEFORE ATTEMPTING TO LIGHT THE FURNACE, MAKE SURE TO LOOK AND SMELL FOR GAS LEAKS. USE A SOAPY SOLUTION TO CHECK ALL GAS FITTINGS AND CONNECTIONS.", 69, { notes: ["BUBBLING AT A CONNECTION INDICATES A LEAK THAT MUST BE CORRECTED.", "GAS SUPPLY - NEVER USE AN OPEN FLAME TO TEST FOR GAS LEAKS."] })
    ] },
    { title: "Setting Gas Pressure", items: [
      rh("The maximum gas supply pressure to the furnace must not exceed 10.5\" w.c. natural gas, or 13\" w.c. LP gas. The minimum supply gas pressure to the gas valve should be 5\" w.c. natural gas or 11\" w.c. LP gas. A properly calibrated manometer is required for accurate gas pressure measurements.", 75, { k: "info" }),
      rh("Supply Gas Pressure Measurement", 75, { k: "info" }),
      rh("1. With gas shut off to the furnace at the manual gas valve outside the unit.", 75),
      rh("2. Loosen (do NOT remove) the inlet pressure tap using a 3/32 allen-head wrench (see Figure 37).", 75),
      rh("3. Connect a manometer to the pressure tap. The pressure tap requires a 5/16 I.D. hose.", 75),
      rh("4. Turn on the gas supply and operate the furnace and all other gas-fired units on the same gas line as the furnace.", 75),
      rh("5. Note or adjust the line gas pressure to give: A. 5 - 10.5 w.c. for natural gas. B. 11 - 13 w.c. for LP gas.", 75),
      rh("6. Shut off the gas at the manual gas valve and remove the manometer and hose.", 75),
      rh("Manifold Gas Pressure", 75, { k: "info", notes: ["Natural gas manifold pressure should be 3.5\" (+/- .3) w.c. for high fire and 1.8\" (+/- .1) w.c. for low fire. LP gas manifold pressure should be 10.0\" (+/- .5) w.c. for high fire and 4.9\" (+/- .2) w.c. for low fire. Only small variations in gas pressure should be made by adjusting the pressure regulator."] }),
      rh("1. With the gas to the unit shut off at the manual gas valve outside the unit.", 75),
      rh("2. Loosen (do NOT remove) the outlet pressure tap plug using a 3/32 allen-head wrench (see Figure 37).", 75),
      rh("3. Connect a manometer to the pressure tap. The pressure tap requires a 5/16 I.D. hose.", 75),
      rh("4. Turn on the gas supply and operate the furnace (apply a heat call).", 75)
    ] },
    { title: "To Start the Furnace", items: [
      rh("SHOULD OVERHEATING OCCUR OR THE GAS SUPPLY FAIL TO SHUT OFF, CLOSE THE MANUAL GAS VALVE FOR THE APPLIANCE BEFORE SHUTTING OFF THE ELECTRICAL SUPPLY.", 83, { k: "info" }),
      rh("1. Remove the burner compartment control access door.", 83),
      rh("2. IMPORTANT: Be sure that the manual gas control has been in the \"OFF\" position for at least five minutes. Do not attempt to manually light the main burners.", 83),
      rh("3. Turn off the furnace electrical power and set the room thermostat to its lowest setting.", 83),
      rh("4. Turn the gas control to the \"ON\" position or move the gas control lever to the \"On\" position.", 83),
      rh("5. Replace the burner compartment control access door.", 83),
      rh("6. Turn on the furnace electrical power.", 83),
      rh("7. Set the room thermostat to a point above room temperature to light the main burners. The heat call should be adequate to activate the high stage gas heat - generally, the thermostat setpoint should be more than 2F above room temperature. Consult your thermostat specs to be sure.", 83),
      rh("8. Operate high gas heat for a minimum period of 15 minutes and adjust input rate (See Section of this book titled Adjusting Input Rate) and observe condensate system for leaks. Correct leaks and set rate, shut down furnace and repeat until no leaks in condensate system can be detected.", 83),
      rh("9. Once high heat operation has been successfully verified and rate adjusted, the thermostat should be adjusted to set the heat call to low stage. This is generally with the heating setpoint at about 1F above room temperature. Consult your thermostat specs to be sure.", 83),
      rh("10. Operate low gas heat for a minimum period of 15 minutes and adjust input rate (page 88) and observe condensate system for leaks. Correct leaks and set rate, shut down furnace and repeat until no leaks in condensate system can be detected.", 83, { notes: ["The step text says page 88. Adjusting Or Checking Furnace Input is printed on page 106."] })
    ] },
    { title: "Adjusting or Checking Furnace Input", items: [
      rh("The manifold pressure should be set at 3.5\" w.c. high fire, 1.8\" low fire, for natural gas and 10\" w.c. high fire and 4.9\" w.c. low fire for L.P. Only small variations in the gas flow should be made by means of the pressure regulator adjustment. In no case should the final manifold pressure vary more than plus or minus 0.3\" w.c. from the above-specified pressures.", 106, { k: "info" }),
      rh("To adjust the pressure regulator, remove the regulator cap and turn the adjustment screw clockwise to increase pressure or counterclockwise to decrease pressure. Then replace the regulator cap securely. Any necessary major changes in the gas flow rate should be made by changing the size of the burner orifices.", 106),
      rh("Checking furnace input is important to prevent over firing beyond its design-rated input. NEVER SET INPUT ABOVE THAT SHOWN ON THE RATING PLATE. Use the following table or formula to determine input rate. Start the furnace and measure the time required to burn one cubic foot of gas. Prior to checking the furnace input, make certain that all other gas appliances are shut off, with the exception of pilot burners. Time the meter with only the furnace in operation.", 106, { notes: [
        "Table 18, Meter Time, page 107, natural gas, 112,000 BTU/HR input (no 115,000 row is printed):",
        "Heating value 900 BTU/ft3: 1 ft3 dial 0 min 29 sec; 10 ft3 dial 4 min 49 sec.",
        "1000 BTU/ft3: 1 ft3 dial 0 min 32 sec; 10 ft3 dial 5 min 21 sec.",
        "1040 BTU/ft3: 1 ft3 dial 0 min 33 sec; 10 ft3 dial 5 min 34 sec.",
        "1100 BTU/ft3: 1 ft3 dial 0 min 35 sec; 10 ft3 dial 5 min 54 sec.",
        "Formula: Input BTU/HR = Heating Value of Gas (BTU/FT3) x 3600 x correction factor / Time (in seconds) for 1 cubic FT of Gas."
      ] })
    ] },
    { title: "To Shut Down the Furnace", items: [
      rh("1. Set the room thermostat to its lowest setting and wait for furnace to shut down.", 83),
      rh("2. Remove the burner compartment control access door.", 83),
      rh("3. Shut off the gas to the main burners by turning the gas control to the \"OFF\" position.", 83)
    ] },
    { title: "LP Conversion (Only If Converting to LP)", items: [
      rh("This job is natural gas. Use this section only if the furnace is being converted to LP. The valve can be converted to use liquified petroleum (LP) gas by replacing the pressure regulator springs with the conversion kit springs. NOTE: Order the correct LP conversion kit from the furnace manufacturer. Furnace conversion to LP gas must be performed by a qualified installer, service agency or the gas supplier.", 74, { k: "info", notes: ["The R962V spec sheet (G11-676 Rev. 4) lists the LP conversion kit as RXGJ-FP34."] }),
      rh("To change orifice spuds for either conversion to LP or for elevation:", 74, { k: "info" }),
      rh("1. Shut off the manual main gas valve and remove the gas manifold.", 74),
      rh("2. Replace the orifice spuds.", 74),
      rh("3. Reassemble in reverse order.", 74),
      rh("4. Turn the gas supply back on and check for proper operation and manifold pressure.", 74),
      rh("5. Attach the notice label alerting the next service technician that the furnace has been converted to LP gas.", 74)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
