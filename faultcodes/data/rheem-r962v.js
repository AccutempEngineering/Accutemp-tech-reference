/* Rheem 96% variable speed normal operation codes and fault codes. Transcribed from the manual named in source. */
(function (root) {
  function e(code, codes, kind, name, meaning, checks, page, section) {
    return { code: code, codes: codes, kind: kind, name: name, meaning: meaning, checks: checks, page: page, pageLabel: String(page), section: section };
  }
  var N = "Table 19, 96% Variable Speed Normal Operation Codes";
  var F = "Table 20, 96% Variable Speed Fault Codes with Descriptions and Solutions";
  var fam = {
    id: "rheem-r962v",
    startupList: "rheem-r962v",
    brand: "Rheem",
    family: "R962V Endeavor Line Classic Plus 96% two-stage gas furnace, dual seven-segment display",
    label: "Rheem R962V Gas Furnace",
    modelPrefixes: ["R962V"],
    modelNote: "Codes shown on the dual seven-segment display of the furnace control. Source note: these codes are from the Rheem installation instructions 92-24161-124-12, titled for the (-)96V and (-)(-)96MDV series. That manual does not name the R962V. Confirm against the diagnostics label on the furnace door. If the code is not on the door label or differs, call the office.",
    source: {
      name: "Rheem Installation Instructions for 4 Position Condensing Two-Stage, Communicating Gas Furnaces w/ECM Blower, (-)96V Series & (-)(-)96MDV Series, 92-24161-124-12, Diagnostics and Troubleshooting",
      url: "https://pts.rheem.com/docstore/webdocs/Public/ServicePublic/Trouble2a/pdfs/Gas_Furnace/IO/(-)96V_92-24161-124-12.pdf",
      note: "Official Rheem PTS document store PDF. Page numbers are PDF pages; the printed page number is the same."
    },
    refrigerant: false,
    codeNote: "Standard operating codes are not fault codes; a standard operating code indicates a no-fault condition. Verify display orientation is correct before interpreting fault codes. Otherwise, the fault codes may be upside-down. If a fault code or operating code is not on these lists, the display may be upside-down.",
    entries: [
      e("0", ["0"], "Normal operation", "Standby Mode", "This code is displayed anytime there is no fault present and no thermostat call present. The furnace is idle.", [], 111, N),
      e("H or h", ["H", "h"], "Normal operation", "Gas Heat Mode", "This code is displayed anytime there is a call for gas heat. The lower-case \"h\" is displayed when the thermostat is requesting low gas heat and the upper-case \"H\" is displayed when the thermostat is requesting high-stage gas heat.", [], 111, N),
      e("C or c", ["C", "c"], "Normal operation", "Cooling Mode", "This code is displayed anytime there is a call for cooling. The lower-case \"c\" is displayed when the thermostat is requesting low-stage cooling and the upper-case \"C\" is displayed when the thermostat is requesting high-stage cooling.", [], 111, N),
      e("HP or hP", ["HP", "hP"], "Normal operation", "Heat-Pump Heating Mode", "This code is displayed anytime there is a call for heat-pump heat. The lower-case \"hP\" is displayed when the thermostat is requesting low-stage heat-pump heat and the upper-case \"HP\" is displayed when the thermostat is requesting high-stage heat-pump heat.", [], 111, N),
      e("F", ["F"], "Normal operation", "Continuous Fan Mode", "This code is displayed anytime there is a call for continuous fan from the thermostat.", [], 111, N),
      e("dF", ["dF"], "Normal operation", "Defrost Mode", "This code indicates that the heat-pump is in defrost mode (dual-fuel systems only) and furnace is operating for defrost operation which is fixed at low-stage gas heating operation.", [], 111, N),
      e("Cd or cd", ["Cd", "cd"], "Normal operation", "Cooling in De-Humidification Mode", "This code indicates that there is a both cooling and de-humidification demand present at the same time. When de-humidification is active, the cooling airflow will be reduced in order to allow water to accumulate on the condenser thereby removing humidity from the conditioned environment. The lower-case \"cd\" is displayed when the thermostat is requesting low-cooling with de-humidification and the upper-case \"Cd\" is displayed when the thermostat is requesting high-stage cooling with de-humidification.", [], 111, N),

      e("d1", ["d1"], "Fault", "No Model Data", "Critical fault. The furnace will not operate in any mode. Displayed anytime there is no model data at the furnace. Without the model data, the furnace cannot function. A missing memory card will display fault code \"d4\" if model data is available on the network.", [
        "Cause: Typically, the memory card will be missing from the furnace. In most cases, the cause of this fault will be the loss or disconnection of the original memory card from the furnace control (or I.F.C.). When the furnace control (or I.F.C.) is replaced, the memory card must be saved and installed in the replacement control.",
        "Solution: Replace the missing memory card into the connector labeled P6 on the furnace control (I.F.C.). If the original card can not be found, a replacement card can be ordered from ProStock. Be sure to order the correct memory card for the furnace.",
        "Note: Furnace power must be cycled off and then on again after replacing the card or the model data will not be read."
      ], 112, F),
      e("d4", ["d4"], "Fault", "No Valid Model Data on Memory Card", "Non-critical fault. The furnace should operate in any mode. The memory card inserted into the slot at position P6 of the furnace control is corrupt and can not be used OR there is no memory card installed at all. However, a valid copy of model data for the furnace still resides in the furnace microprocessor.", [
        "Cause: This fault is displayed when there is no information on the memory card (blank), the card is not present or the memory card has corrupted and can not be properly read.",
        "Solution: Remove the memory card and replace with the original memory card from the furnace or the correct replacement memory card. Never replace the memory card of a furnace with a memory card from another furnace or component (e.g. condenser or air handler). Doing so could result in improper operation of the blower which may cause damage to the heat exchanger."
      ], 112, F),
      e("d6", ["d6"], "Fault", "Horsepower Conflict on Memory Card", "Non-critical fault. The furnace should operate in any mode. The horsepower reported by the motor does not match the horsepower stored in memory in the model data of the memory card. However, the model data stored on the microprocessor of the furnace control does match the attached motor.", [
        "Cause: (1) The blower motor has recently been replaced and the wrong horsepower motor was used. (2) The memory card or furnace control has recently been replaced and the wrong card or replacement control was used.",
        "Solution: Determine the correct motor and/or model data card for the furnace and replace the incorrect or damaged part with a new, correct part. Never replace the memory card of a furnace with a memory card from another furnace or component."
      ], 112, F),
      e("10", ["10"], "Fault", "One-Hour Lockout", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function. When a failed ignition has occurred four times in a row, the control enters one-hour lockout and fault codes \"10\" and \"11\" will be displayed alternately at the seven-segment display. Also displayed alternately with \"59\" (Water Sense), \"93\", \"13\", \"14\" (unexpected flame) or \"61\", and after a one-hour lockout from the main limit control.", [
        "See fault code 59 for a description of expected operation, causes and solutions for this fault code.",
        "See fault code 61 for a description on expected operation, causes and solutions for this fault code.",
        "See fault code 93 for a description on expected operation, causes and solutions for this fault code.",
        "See fault code 11 for a description on expected operation, causes and solutions for this fault code.",
        "See fault code 13 for a description on expected operation, causes and solutions for this fault code.",
        "See fault code 14 for a description on expected operation, causes and solutions for this fault code."
      ], 113, F),
      e("11", ["11"], "Fault", "Failed Ignition", "Displayed at the furnace control after the first failed ignition attempt. Up to three failed ignitions will not constitute a critical condition. Critical condition (with no heating operation) is only noted when the furnace has failed to ignite four or more times consecutively. After four failed ignition attempts, the IFC enters one-hour lockout and the dual fault codes \"11\" and \"10\" are alternately displayed.", [
        "Cause: (1) The flame sense rod is unable to sense flame. It may need cleaning or may not be properly connected.",
        "(2) The gas valve may be turned off.",
        "(3) The igniter is not working properly. It may not be properly connected or the spark location may not be correct.",
        "(4) The furnace control may not be working properly and may need to be replaced.",
        "(5) The flame may not be properly spreading from the first burner to the last.",
        "Solution: (1) Clean or replace the flame sense rod or check all connections and wire between the rod and the furnace control (or I.F.C.). Make sure furnace ground is properly connected.",
        "(2) Turn the valve on.",
        "(3) Replace or reposition the igniter or check all connections and wire between the igniter and the furnace control (or I.F.C.).",
        "(4) Replace the furnace control.",
        "(5) Check the manifold pressure during ignition. For natural gas it should be approx. 3.5\" wc and for LP gas it should be approx. 10\" wc. If manifold pressure is good, watch the burner during ignition. If the first burner lights, but the second, third and so on do not light, the burner may need to be replaced."
      ], 113, F),
      e("12", ["12"], "Fault", "Low Flame Sense", "Non-critical. Furnace operation will continue as normal in heating (and all other) mode(s). If flame sense is low, the furnace control (or I.F.C.) may soon no longer be able to properly sense the flame and status of the problem may be elevated to the level of fault code \"13\" or fault \"11\" if flame can not be sensed at all.", [
        "Cause: (1) The most common cause for low flame sense during heat operation is that the flame sense rod may need cleaning or may not be properly connected or wiring between the rod and the furnace control may be shorted or opened.",
        "(2) Another cause for low flame may be an improperly mounted or poorly grounded flame sensor.",
        "Solution: (1) Clean or replace the flame sense rod or check all connections and wire between the rod and the furnace control (or I.F.C.).",
        "(2) Reinstall or replace flame sensor and check wiring and connections. Also make sure the furnace is properly grounded."
      ], 114, F),
      e("13", ["13"], "Fault", "Flame Lost After Established", "Flame loss is not a critical fault. Subsequent ignition attempts will follow and normal operation should resume. After a successful ignition trial, the flame (which was properly sensed) is no longer sensed. This can happen any time after successful ignition while a valid heat call is present.", [
        "Cause: (1) The most common cause for low flame sense during heat operation is that the flame sense rod may need cleaning or may not be properly connected or wiring between the rod and the furnace control may be shorted or opened.",
        "(2) Another cause for flame may be an improperly mounted or poorly grounded flame sensor.",
        "(3) Flame pattern may be unstable.",
        "Solution: (1) Clean or replace the flame sense rod or check all connections and wire between the rod and the furnace control (or I.F.C.).",
        "(2) Reinstall or replace flame sensor and check wiring and connections. Also make sure the furnace is properly grounded.",
        "(3) Check that all burner assembly components are properly installed. Check for good seals between the burner and blower compartments. Insure that the combustion door gasket is in place and the door is properly installed and sealed."
      ], 114, F),
      e("14", ["14"], "Fault", "Flame Present with Gas Valve Off", "Extremely critical fault. Should rarely (if ever) be seen in the field. The furnace will not operate with this fault present. This fault indicates flame is present when it should not be. Flame is seen to be present when the gas valve is supposed to be off.", [
        "Cause: (1) Field mis-wiring of 24VAC to the gas valve main solenoid.",
        "(2) Faulty gas valve stuck in the \"OPEN\" position.",
        "(3) Faulty furnace control (signal improperly sensed when it should not be sensed at all).",
        "Solution: (1) Wire properly.",
        "(2) Replace gas valve.",
        "(3) Replace furnace control."
      ], 114, F),
      e("22", ["22"], "Fault", "Main Limit Open", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function. The main limit has opened or is sensed to be opened. This normally means that the temperature inside the heat exchanger area has gone above a certain predetermined critical value and heating operation is not permitted until the limit cools to within normal parameters.", [
        "Cause: (1) No airflow (2) Insufficient airflow. (3) Faulty limit control (4) Loose or faulty wiring. (5) Dead (non-functional) blower. (6) Input too high",
        "Solution: (1) Check for proper blower operation. Is the blower turning during heat (or any other) mode? If not, a blower motor fault should also be present. Check the wiring to the motor then check the motor. It may need replacing.",
        "(2) Check ductwork and filters. Determine the static pressure and make sure it is not above the published values for the furnace. Check the rate and outlet air temperature for high and low heat using a jumper wire between R and W/W1 respectively. Compare them to the nameplate maximum values and adjust if necessary.",
        "(3) Replace the limit control.",
        "(4) Check wiring and connections. Replace and/or repair as necessary.",
        "(5) See Fault Code 61 for description, causes, operation and solutions.",
        "(6) Insure properly sized burner orifices are installed. Check the manifold pressure at high fire and compare to the nameplate values. Adjust as needed."
      ], 115, F),
      e("23", ["23"], "Fault", "HALC Open", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function. This fault is displayed when the IFC does not sense continuity between pins 3 and 5 of connector P1 on the furnace control. Note: The fault code exists in the list of fault codes but the furnace as currently configured does not include an HALC control. There is a jumper wire in place of the control and, when the furnace control displays this fault, it generally means that the jumper wire is not making connection between the two pins on the control.", [
        "Cause: No continuity between pins 3 and 5 of connector P1 on the furnace control.",
        "Solution: (1) Repair the jumper between pins 3 and 5 of connector P1 on the furnace control."
      ], 115, F),
      e("26", ["26"], "Fault", "Line and Neutral Reversed or Poor Ground", "Critical fault. The furnace will not operate in gas heat or any other modes. This fault code is an I.F.C. indication that line voltage and neutral are reversed to the furnace control or may also be an indication of a grounding issue. No operation is not allowed to proceed until the problem is corrected.", [
        "Cause: (1) Line and neutral to the furnace have been interchanged at the furnace.",
        "(2) Line voltage and neutral have been interchanged at the disconnect or at the breaker box.",
        "(3) Furnace control cannot properly sense ground.",
        "Solution: (1) Check voltage with meter and reverse line and neutral if necessary.",
        "(2) Check voltage with meter and reverse line and neutral if necessary.",
        "(3) Check ground wire inside furnace cabinet is attached to sheet metal, verify ground to furnace cabinet and at breaker box."
      ], 115, F),
      e("30", ["30"], "Fault", "Open Fuse", "Critical fault. The furnace will not operate in any mode. The fuse has been opened. This usually occurs when there is a 24VAC short to common or ground on the low-voltage side of the transformer.", [
        "Cause: An electrical short from low voltage (24VAC) to ground or common has occurred.",
        "Solution: Repair the short circuit condition and replace fuse."
      ], 116, F),
      e("33", ["33"], "Fault", "Over-Temperature Switch (Roll-Out) Open", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function. The Manually Reset Limit Control (M.R.L.C.) is also known by the name \"Rollout Limit\". There can be several on any given furnace. This fault will occur when flames have rolled out of the normal area in the heat exchanger and into the burner compartment.", [
        "Cause: (1) Insufficient venting through either the inlet or exhaust. (2) Loose or faulty wiring.",
        "(3) Unstable flame pattern.",
        "Solution: (1) Check that the pressure switch(es) have not been welded closed or bypassed. Check that the inducer is operating at the proper rpm. Insure that the venting does not exceed the maximum specified lengths. Check for obstructions in combustion venting. Check that all gaskets between the inducer and center panel / heat exchanger are properly installed and sealed.",
        "(2) Check wiring and connections. Replace and/or repair as necessary.",
        "(3) Check that all burner assembly components are properly installed. Check that all seals between the burner and blower compartments are tight. Insure that the door seals are in place and that the burner door is properly installed and does not leak. Check to make sure that the heat exchanger has not been damaged; i.e.: crushed tubes, breached collector box and etc."
      ], 116, F),
      e("44", ["44"], "Fault", "Low Pressure Switch Closed, Inducer Off", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if present simultaneously with a heating call (e.g. defrost call in dual-fuel mode). The low pressure control (or switch) should not be closed when the inducer is not running. If it is, this is a sign of a serious condition. The switch may be welded closed or purposely bypassed in the field. Before any heat cycle can begin, the pressure switch is tested to make sure that it is opened.", [
        "Cause: (1) Faulty switch. (2) Pressure switch physically bypassed in the field. (3) Loose or faulty wiring.",
        "(4) Abnormally high negative pressure present on vent system without inducer running.",
        "Solution: (1) Replace low pressure control (switch).",
        "(2) Remove bypass and restore correct operation. Determine reason for bypass (e.g. vent length too long) and correct issue. Notify homeowner and proper authorities of illegal tampering if necessary.",
        "(3) Check wiring and connections. Replace and/or repair as necessary.",
        "(4) Check for proper venting and terminations as defined in the furnace installation instructions."
      ], 116, F),
      e("45", ["45"], "Fault", "Low Pressure Switch Open, Inducer on High Speed", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if present simultaneously with a heating call (e.g. defrost call in dual-fuel mode). The low pressure switch is open when the inducer is energized at high speed. The switch must close after the inducer is energized and before the ignition sequence can begin.", [
        "Cause: (1) Blockage or improper termination in either the inlet or exhaust vents.",
        "(2) The flue vent length and/or number of elbows exceeds the maximum number specified.",
        "(3) Faulty or disconnected inducer.",
        "(4) Faulty control board (inducer relay).",
        "(5) Loose or faulty wiring.",
        "(6) Disconnected, blocked, split or cut pressure switch hoses.",
        "(7) Wind gusts (sporadic).",
        "(8) Faulty pressure switch.",
        "Solution: (1) Check the vent system for blockage and proper termination and repair as necessary.",
        "(2) Check the specification sheets and/or installation instructions. Remove excess venting.",
        "(3) Repair or replace inducer and/or inducer wiring and/or electrical connections.",
        "(4) Replace control board.",
        "(5) Check wiring and connections. Replace and/or repair as necessary.",
        "(6) Replace hoses as necessary.",
        "(7) Insure proper termination and determine if high altitude kit may be necessary.",
        "(8) Replace the pressure switch."
      ], 117, F),
      e("46", ["46"], "Fault", "Low Pressure Switch Open, Inducer on Low Speed", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if present simultaneously with a heating call (e.g. defrost call in dual-fuel mode). The low pressure switch is open when the inducer is energized at low speed. Since the furnace only ignites at high fire, this condition should never be seen except after the blower on-delay period of the ignition cycle and only after the furnace attempt to switch to low stage heating.", [
        "Cause: (1) Blockage or improper termination in either the inlet or exhaust vents.",
        "(2) The flue vent length and/or number of elbows exceeds the maximum number specified.",
        "(3) Faulty or disconnected inducer.",
        "(4) Faulty control board (inducer relay).",
        "(5) High altitude kit not installed in areas of high elevation.",
        "(6) Loose or faulty wiring.",
        "(7) Disconnected, blocked, split or cut pressure switch hoses.",
        "(8) Wind gusts (sporadic).",
        "(9) Faulty pressure switch.",
        "Solution: (1) Check the vent system for blockage and proper termination and repair as necessary.",
        "(2) Check the specification sheets and/or installation instructions. Remove excess venting.",
        "(3) Repair or replace inducer and/or inducer wiring and/or electrical connections.",
        "(4) Replace control board.",
        "(5) Check elevation of the installation and consult the specifications for the furnace to determine if a high altitude kit is needed.",
        "(6) Check wiring and connections. Replace and/or repair as necessary.",
        "(7) Replace hoses as necessary.",
        "(8) Insure proper termination and determine if high altitude kit may be necessary.",
        "(9) Replace the pressure switch."
      ], 117, F),
      e("55", ["55"], "Fault", "High Pressure Switch Closed, Inducer Off", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if present simultaneously with a heating call (e.g. defrost call in dual-fuel mode). The high pressure control (or switch) should not be closed when the inducer is not running. If it is, this is a sign of a serious condition. The switch may be welded closed or purposely bypassed in the field. Before any heat cycle can begin, the pressure switch is tested to make sure that it is opened.", [
        "Cause: (1) Faulty switch. (2) Pressure switch physically bypassed in the field. (3) Loose or faulty wiring.",
        "(4) Abnormally high negative pressure present on vent system without inducer running.",
        "Solution: (1) Replace high pressure control (switch).",
        "(2) Remove bypass and restore correct operation. Determine reason for bypass (e.g. vent length too long) and correct issue. Notify homeowner and proper authorities of illegal tampering if necessary.",
        "(3) Check wiring and connections. Replace and/or repair as necessary.",
        "(4) Check for proper venting and terminations as defined in the furnace installation instructions."
      ], 118, F),
      e("57", ["57"], "Fault", "High Pressure Switch Open, Inducer on High Speed", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if present simultaneously with a heating call (e.g. defrost call in dual-fuel mode). This fault indicates that the high pressure switch is open when the inducer is energized at high speed. The switch must close after the inducer is energized and before the ignition sequence can begin.", [
        "Cause: (1) Blockage or improper termination in either the inlet or exhaust vents.",
        "(2) The flue vent length and/or number of elbows exceeds the maximum number specified.",
        "(3) Faulty or disconnected inducer.",
        "(4) Faulty control board (inducer relay).",
        "(5) High altitude kit not installed in areas of high elevation.",
        "(6) Loose or faulty wiring.",
        "(7) Disconnected, blocked, split or cut pressure switch hoses.",
        "(8) Wind gusts (sporadic).",
        "(9) Faulty pressure switch.",
        "Solution: (1) Check the vent system for blockage and proper termination and repair as necessary.",
        "(2) Check the specification sheets and/or installation instructions. Remove excess venting.",
        "(3) Repair or replace inducer and/or inducer wiring and/or electrical connections.",
        "(4) Replace control board.",
        "(5) Check elevation of the installation and consult the specifications for the furnace to determine if a high altitude kit is needed.",
        "(6) Check wiring and connections. Replace and/or repair as necessary.",
        "(7) Replace hoses as necessary.",
        "(8) Insure proper termination and determine if high altitude kit may be necessary (see item 4).",
        "(9) Replace the pressure switch."
      ], 118, F),
      e("58", ["58"], "Fault", "Water Circuit Open", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if a call is present simultaneously with a heating call. The IFC cannot detect water between pins 1 and 2 of connector P4 of the furnace control. IFC looks for continuity between these pins to determine if the water sensors (2) are present in the circuit. When both sensors are present and properly connected and wiring is not damaged, there should be electrical continuity between these pins.", [
        "Cause: (1) Wiring has been damaged between the control or sensor.",
        "(2) Connection of P4 at the IFC or at the water sensors is not properly made.",
        "(3) Water sensor has been removed.",
        "Solution: (1) Repair or replace wiring.",
        "(2) Repair connections or replace wiring or sensors or controls as necessary.",
        "(3) Replace missing water sensor."
      ], 118, F),
      e("59", ["59"], "Fault", "Water Sensed", "Critical fault. The furnace will not operate in gas heat modes but all other modes (e.g. cooling) should function if a call is present. The IFC has detected current flowing from pin(s) 1 and/or 2 of connector P4 of the furnace control. The IFC looks for current flow from these pins to determine if water is present in the collector box. When water is present, the sensor will pass a small amount of electrical current to the sheet metal of the furnace. This current flow will notify the IFC that water is present. The condition must be present continuously for at least ten seconds before the IFC will declare the fault.", [
        "Cause: (1) A blocked condensate drain or the drain trap has become blocked and cannot allow condensate water to flow properly.",
        "(2) Wiring to the sensors has been damaged and exposed wiring is touching the furnace sheet metal.",
        "(3) Water sensor has been removed from the collector box with wires still attached and the metal probe is touching the sheet metal portion of the furnace.",
        "Solution: (1) Remove/Repair drain blockage.",
        "(2) Replace/Repair wiring between IFC and both sensors.",
        "(3) Return sensor(s) to proper location in the collector box."
      ], 119, F),
      e("60", ["60"], "Fault", "Blower Fault - Blower Can Still Run", "Non-critical fault. All operations (including thermostat calls) should continue as normal with no perceivable difference in operation. A blower fault which is non-critical allows the blower to continue to run but at less-than-optimal conditions.", [
        "Cause: (1) The blower has hit the maximum speed or torque limit specified by the manufacturer or is running at the temperature limit because the static pressure is too high.",
        "Solution: (1) The static pressure is too high because the ductwork is improperly designed or is restricted for some other reason or the filter needs cleaning or replacing. Remove the obstruction or repair the duct so that static pressure does not exceed published values in the specification sheets or installation instructions."
      ], 119, F),
      e("61", ["61"], "Fault", "Blower Fault - Motor Cannot Run", "Critical fault. The furnace will not operate in any mode. The blower has failed critically or there is a critical motor fault - such as thermal limit trip that prevents the blower motor from running.", [
        "Cause: (1) The motor has tripped on thermal limit because of a restriction or bearing failure.",
        "(2) The motor Power Factor Correction (P.F.C.) choke is faulty and needs replacing.",
        "(3) The furnace model data is faulty or corrupted.",
        "(4) Wiring to the motor and/or P.F.C. has become compromised.",
        "(5) The blower wheel has become damaged or is not properly attached to the motor shaft.",
        "(6) The motor has failed catastrophically.",
        "Solution: (1) Remove obstruction or replace motor.",
        "(2) Replace the Power Factor Correction choke.",
        "(3) Replace the furnace memory card with the correct replacement part from ProStock.",
        "(4) Inspect and replace or repair wiring and/or connectors to the motor and/or P.F.C. as necessary.",
        "(5) Replace the blower wheel and/or attach the blower wheel to the motor shaft properly.",
        "(6) Replace the motor."
      ], 119, F),
      e("66", ["66"], "Fault", "Blower Cutback", "Non-critical fault. All operations (including thermostat calls) should continue as normal with no perceivable difference in operation. The blower motor is operating at the highest rpm or torque that specifications allow but the application requires more torque or speed in order to get the desired airflow under the current static pressure conditions.", [
        "Cause: (1) The blower has hit the maximum speed or torque limit specified by the manufacturer because the static pressure is too high.",
        "Solution: (1) The static pressure is too high because the ductwork is improperly designed or is restricted for some other reason or the filter needs cleaning or replacing. Remove the obstruction or repair the duct so that static pressure does not exceed published values in the specification sheets or installation instructions."
      ], 120, F),
      e("68", ["68"], "Fault", "No Blower Communications", "Critical fault. The furnace will not operate in any mode. The furnace control (I.F.C.) can not communicate with the blower motor.", [
        "Cause: (1) The wires between the blower motor have been disconnected or there is a poor connection.",
        "(2) There is no line voltage to the motor.",
        "(3) The furnace model data is faulty or corrupted.",
        "(4) The motor has failed catastrophically.",
        "Solution: (1) Check wiring, connectors and terminals - repair or replace as necessary.",
        "(2) Check line voltage wiring, connectors and terminals to the Power Factor Correction choke and ECM motor. Repair and replace as necessary.",
        "(3) Replace the furnace memory card with the correct replacement part from ProStock.",
        "(4) Replace the motor."
      ], 120, F),
      e("93", ["93"], "Fault", "Internal Control Fault Detected", "Critical fault. The furnace will not operate in any mode. This is a severe fault that should rarely (if ever) be discovered in the field. It is an indicator of an internal microprocessor fault on the furnace control (or I.F.C.) or voltage applied to the main gas valve solenoid when there should be none.", [
        "Cause: (1) 24VAC or similar voltage applied to the main gas valve solenoid circuit unexpectedly.",
        "(2) Furnace control software test failure - failed furnace control (or I.F.C.).",
        "Solution: (1) Check for miswiring in the furnace.",
        "(2) Replace the furnace control (or I.F.C.)."
      ], 120, F),
      e("99", ["99"], "Fault", "Remote Faults Reset Performed", "This is a notification that fault codes in the fault buffer have been reset.", [], 120, F)
    ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
