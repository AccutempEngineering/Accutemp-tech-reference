(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Carrier 48/50HC 04-28 with ComfortLink Controls Version 3.X, 48/50HC-06T (11-2020):
// START-UP chapter (Unit Preparation through Gas Heat), CONTROLS QUICK SET-UP, EnergyX Unit Start-Up Checklist CL-1 and CL-2
function hc(t, page, label, extra) { var s = { t: t, page: page, pageLabel: String(label === undefined ? page : label) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "carrier-comfortlink-hc",
  brand: "Carrier",
  family: "ComfortLink controls version 3.X, 48/50HC 04-28 rooftop",
  label: "Carrier ComfortLink (48/50HC)",
  modelPrefixes: ["48HC", "50HC"],
  modelNote: "Carrier 48HC (gas/electric) and 50HC (electric/electric) 04-28 single package rooftop units with ComfortLink controls version 3.X. Written from the Controls, Start-Up, Operation and Troubleshooting manual: Start-Up, Controls Quick Set-Up, and the EnergyX Unit Start-Up Checklist.",
  source: { name: "Carrier 48/50HC 04-28 Single Package Rooftop Units with ComfortLink Controls Version 3.X and Puron (R-410A) Refrigerant, Controls, Start-Up, Operation and Troubleshooting, 48/50HC-06T, 11-2020", url: "https://www.shareddocs.com/hvac/docs/1005/Public/08/48-50HC-06T.pdf", note: "Official Carrier literature PDF (shareddocs.com). Page numbers are PDF pages; the printed page number is shown too (the EnergyX checklist pages are printed CL-1 and CL-2)." },
  refrigerant: true,
  sections: [
    { title: "Start-Up", items: [
      hc("IMPORTANT: Do not attempt to start unit, even momentarily, until all items on the Start-Up Checklist (see CL-1) and the following steps have been read/completed.", 7, 7, { k: "info" }),
      hc("Unit Preparation: Check that unit has been installed in accordance with these installation instructions and all applicable codes.", 7),
      hc("Compressor Mounting: Compressors are internally spring mounted. Do not loosen or remove compressor hold-down bolts.", 7),
      hc("Refrigerant Service Ports: Each independent refrigerant system has a total of 3 Schrader-type service gauge ports per circuit. One port is located on the suction line, one on the compressor discharge line, and one on the liquid line. Be sure that caps on the ports are tight.", 7),
      hc("Crankcase Heater(s): Compressor crankcase heater operation varies depending on the unit size and type. In general for all units, the crankcase heaters are energized if there is power to the unit and the compressor is not operating.", 7, undefined, { notes: [
        "IMPORTANT: Unit power must be on for 24 hours prior to start-up. Otherwise, damage to compressor may result."
      ] }),
      hc("Compressor Rotation: On 3-phase units, it is important to be certain the compressors are rotating in the proper direction. To determine whether or not compressors are rotating in the proper direction, use a phase-rotation meter on the unit input power to check for L1-L2-L3 or clockwise rotation or use the Service Test mode to energize a compressor. If the compressor is rotating in the wrong direction, the controls will stop the compressor and display alarm for \u201cCircuit x Failure to Pressurize\u201d where x is the corresponding A or B compressor circuit.", 7, undefined, { notes: [
        "CAUTION, EQUIPMENT DAMAGE HAZARD: Failure to follow this caution may result in damage to the unit. Do not bypass the VFD while running the motor. Do not change VFD parameter associated with motor characteristics, these are factory programmed for motor protection. Damage to the motor or the VFD can occur.",
        "CAUTION, UNIT DAMAGE HAZARD: Failure to follow this caution may result in unit damage. Improper wiring will cause compressor stoppage and alarm. Correct wiring by switching leads as indicated below.",
        "NOTE: Indoor or outdoor fan rotation direction may not indicate proper input power phase sequence, as some 3-phase units use single-phase fan motors."
      ], list: [
        "To correct the wrong compressor rotation direction, perform the following procedure:",
        "1. Turn off power to the unit and lock out the power.",
        "2. Switch any two of the incoming unit power leads.",
        "3. Turn on power to the unit.",
        "4. Verify corrected compressor rotation."
      ] }),
      hc("Power Supply: All 208/230-v units are factory wired for 230-v power supply. If the 208/230-v unit is to be connected to a 208-v power supply, the transformers must be rewired by moving the wire from the 230-volt connection and moving to the 200-volt terminal on the primary side of the transformer. Refer to unit label diagram for additional information.", 7),
      hc("Internal Wiring: Check all electrical connections in unit control boxes; tighten as required. See Fig. 4 and 5 for panel and filter locations.", 7),
      hc("Evaporator Fan: The evaporator fan should be checked and may need to be adjusted for specific applications. The 48/50HC04-06 size units can have a direct drive Electronic Commutated Motor (ECM) fan system; all other units have a belt drive motor. The belt drive motor can also be powered from an optional Variable Frequency Drive (VFD). Refer to the unit product data for Fan Performance tables and physical data.", 7),
      hc("48/50HC 04-06 Units with Direct Drive Fans: The ECM has 5 speed taps to allow a range of fan performance. The ComfortLink control has 1 output wire to connect to 1 tap. From the factory the control wire is connected to the first tap. The speed taps increase the speed the higher the tap number, so the first tap is the lowest speed and tap 5 is the highest speed.", 7),
      hc("Belt Drive Units: The fan belt and variable pulleys are factory installed and set, but may need to be adjusted for specific applications. Check the fan to ensure its rotation is in the proper direction before adjusting performance. To alter fan performance, adjust the pulley settings to provide the applications full load design air flow. Set the indoor fan pulley to the application design point CFM for heating and cooling so that the CFM is not lower than the minimum CFM allowed in the product data.", 8),
      hc("Belt Drive Units with a VFD: The fan belt and variable pulleys are factory installed and set, but may need to be adjusted for specific applications. Check the fan to ensure its rotation is in the proper direction before adjusting performance. To alter fan performance, first adjust the pulley settings to provide the applications full load design air flow when running at the Supply Fan Maximum Speed (Configuration\u2192UNIT\u2192FS.MX). The unit operating speeds can then be adjusted with Fan Speed - Free Cool Lo (Configuration\u2192I.FAN\u2192FS.E1), Fan Speed - Mech Cooling (Configuration\u2192I.FAN\u2192FS.CL), Fan Speed - Reheat 2 (Configuration\u2192I.FAN\u2192FS.RH), and Fan Speed - Ventilation (Configuration\u2192I.FAN\u2192FS.VN). Set the indoor fan pulley to the application design point CFM for heating and cooling at 100% fan speed so that the CFM is not lower than the minimum CFM allowed in the product data. If the exact CFM cannot be set by the half turn pulley settings then adjust the Supply Fan Maximum Speed (FS.MX) to fine tune the CFM to the application requirements. The VFD\u2019s settings should not be used for adjusting fan performance. Specific VFD information can be found in Appendix C.", 8, undefined, { notes: [
        "IMPORTANT: The Supply Fan Maximum Speed (FS.MX) RPM must not produce a supply CFM that is lower than the minimum CFM allowed in the product data for heating and cooling."
      ] }),
      hc("For belt drive units with a power exhaust option, the controls require an accurate supply duct CFM at the unit design point where the indoor fan will run at the Supply Fan Maximum Speed (FS.MX) for proper operation. The supply duct CFM is configured by the Indoor Fan Max Speed CFM (Configuration\u2192ECON\u2192IDF.C). Default values for Indoor Fan Max Speed CFM (IDF.C) are generally set per chassis and should be changed. It is preferred to use the supply duct CFM from an air balance report to configure the Indoor Fan Max Speed CFM (IDF.C). If an air balance report is not available, then use the fan tables to determine Fan Max Speed CFM (IDF.C). When using the fan tables to determine Fan Max Speed CFM (IDF.C) set Economizer Position Test (Service Test\u2192INDP\u2192ECON) to 0 (Economizer Damper Closed) and Indoor Fan Speed Test (Service Test\u2192FANS\u2192F.SPD) equal to Supply Fan Maximum Speed (FS.MX). Measure the supply to return duct static pressure difference and indoor fan RPM. Make correction to static pressure for all options installed in the unit per the accessory pressure drop table. Determine Indoor Fan Max Speed CFM (IDF.C) on the fan table where the corrected static pressure and RPM cross.", 8),
      hc("Condenser Fans and Motors: Condenser fans and motors are factory set.", 8, undefined, { k: "info" }),
      hc("Return-Air Filters: Check that correct filters are installed in filter tracks (see Physical Data table in Installation Instructions). Do not operate unit without return-air filters.", 8),
      hc("Outdoor-Air Inlet Screens: Outdoor-air inlet screens must be in place before operating unit.", 8),
      hc("Accessory Installation: Check to make sure that all accessories including space thermostats and sensors have been installed and wired as required by the instructions and unit wiring diagrams.", 8),
      hc("Orifice Change (48HC): This unit is factory assembled for heating operation using natural gas at an elevation from sea level to 2000 ft. Use accessory high altitude kit when installing this unit at an elevation of 2000 to 7000 ft. For elevations above 7000 ft, refer to High Altitude section to identify the correct orifice size for the elevation. Purchase these orifices from your local Carrier dealer. Follow instructions in accessory Installation Instructions to install the correct orifices. Use accessory LP (liquid propane) gas conversion kit when converting this unit for use with LP fuel usage for elevations up to 7000 ft. For elevations above 7000 ft, refer to High Altitude section to identify the correct orifice size for the elevation. Purchase these orifices from your local Carrier dealer. Follow instructions in accessory Installation Instructions to install the correct orifices.", 8),
      hc("Gas Heat (48HC): Inspect the gas heat section of the unit. Verify the number of burners match the number of heat exchanger openings and the burner assembly is properly aligned. If the orifices were changed out for elevation or Liquid Propane purposes, verify proper installation. Visually inspect other components in heat section.", 10),
      hc("Verify gas pressures before turning on heat as follows:", 10, undefined, { list: [
        "1. Turn off field-supplied manual gas stop, located external to unit.",
        "2. Connect pressure gauge to supply gas tap, located on field-supplied manual shutoff valve. (See Fig. 6.)",
        "3. Connect pressure gauge to manifold pressure tap.",
        "4. Turn on field-supplied manual gas stop. Enter Service Test mode by setting Service Test\u2192TEST to \u201cON\u201d using the scrolling marquee display. Temporarily install the jumper wire between \u201cR\u201d and \u201cW1\u201d on TB. Use the Service Test feature to set Service Test\u2192HEAT\u2192HT.1 to ON (first stage of heat) using the scrolling marquee.",
        "5. After the unit has run for several minutes, verify the supply gas pressure is adequate per the base unit installation instructions. If not, adjust accordingly. NOTE: Supply gas pressure must not exceed 13.0-in. wg.",
        "6. Set Service Test\u2192HEAT\u2192HT.1 to OFF using scrolling marquee.",
        "7. Remove jumper wire if the unit will be operating under thermostat mode. The jumper must remain if a space temperature sensor (T-55, T-56, T-58, or System Pilot device) will control the unit.",
        "8. Exit Service Test mode by setting Service Test\u2192TEST to \u201cOFF\u201d using the scrolling marquee."
      ] })
    ] },
    { title: "Controls Quick Set-Up", items: [
      hc("The following information will provide a quick guide to setting up and configuring the 48/50HC series units with ComfortLink controls. Unit controls are pre-configured at the factory for factory-installed options. Field-installed accessories will require configuration at start-up. Service Test is recommended for initial start-up. Additionally, specific job requirements may require changes to default configuration values. See the CCN and Display parameter tables and other sections of these instructions for more details. Refer to the Major System Components or accessory installation instructions for specific wiring detail.", 11, undefined, { k: "info" }),
      hc("Control Set Point and Configuration Log: During start up, accessory installation, and equipment service set points and/or configuration changes might have to be made. When setting set points or changing configuration settings, documentation is recommend. The Control Log starting on page 129. should be filled out and left with the unit at all times, a copy should also be provided to the equipment owner.", 11, undefined, { k: "info" }),
      hc("Thermostat Control: Wire accessory thermostat to the corresponding R, Y1, Y2, W1, W2, and G terminals on the field connection terminal board located at the unit control box.", 11, undefined, { notes: [
        "The Unit Control Type configuration, Configuration\u2192UNIT\u2192U.CTL, default value is for Thermostat (2) so there is no need to configure this item.",
        "The Thermostat Control Type, Configuration\u2192UNIT\u2192T.CTL, selects the unit response to the thermostat inputs above.",
        "NOTE: May not be compatible with heat anticipator thermostats."
      ] }),
      hc("Space Temperature Sensor Control - Direct Wired (T-55 or T-56 or T-59): Wire accessory space temperature sensor(s) to the T-55 terminals on the field connection terminal board located at the unit control box. Refer to Field-Installed Accessories section on page 86 for additional information.", 11, undefined, { notes: [
        "The Unit Control Type configuration, Configuration\u2192UNIT\u2192U.CTL, must be set to Space Sensor (3). The jumper wire in the installer\u2019s packet must be connected between R and W1 on TB for heating mode to operate. (p. 12)"
      ] }),
      hc("T-58 Communicating Room Sensor: Install the T-58 communicating thermostat. Connect the CCN communication bus from the T-58 to the CCN terminals on the field connection terminal board located at the unit control box. Configure the unit\u2019s CCN communication element number, bus number, and baud rate. Configure the T-58 sensor\u2019s CCN communication bus number and baud rate the same as the unit, while the element number has to be different. Configure the T-58 to send SPT to the unit\u2019s element number. Refer to the Field-Installed Accessories section page 86 for additional information.", 12, undefined, { notes: [
        "The Unit Control Type configuration, Configuration\u2192UNIT\u2192U.CTL, must be set to Space Sensor (3). The jumper wire in the installer\u2019s packet must be connected between R and W1 on TB for heating mode to operate."
      ] }),
      hc("CCN Linkage Control: The CCN communication must be properly configured for the 48/50HC units and all other devices. Linkage configuration is automatically done by the supervisory CCN Linkage device.", 12, undefined, { notes: [
        "The Unit Control Type configuration, Configuration\u2192UNIT\u2192U.CTL must be set to Space Sensor (3). The jumper wire in the installer\u2019s packet must be connected between R and W1 on TB for heating mode to operate.",
        "Installation of an accessory supply air temperature (SAT) sensor in the supply duct is recommended for Linkage applications. A supply duct SAT measurement is valid for heating mode display, while the factory-standard internal SAT is not valid for heating due to its location upstream of the heating section. When installing the supply duct SAT, the heating mode display is enabled by setting Configuration\u2192HEAT\u2192SAT.H to ENBL.",
        "Installation of an accessory return air temperature (RAT) sensor in the return duct and wired to the space sensor input is recommended for Linkage applications. This will allow the unit to continue to run if Linkage communication is lost."
      ] }),
      hc("System Pilot - Communication Space Sensor: Install the System Pilot and connect the CCN communication bus from it to the unit\u2019s CCN connection on the low voltage terminal board. Configure the unit\u2019s CCN communication element number, bus number, and baud rate. Refer to the System Pilot device\u2019s installation instructions for configuring it to be used as a space temperature and attaching it to a unit.", 12),
      hc("Accessories: Below are quick configuration settings for field installed accessories. If these accessories were installed by the factory, they will already be configured. See the Field-Installed Accessories section, third party control, control connection tables, and CCN or Display parameter tables for any accessories not mentioned below and any additional information on accessories.", 12, undefined, { k: "info" }),
      hc("Economizer: If an economizer accessory was field installed, the unit must be configured for it by setting Configuration\u2192ECON\u2192EC.EN to YES. The default settings for the other economizer configurations should be satisfactory. If they need to be changed, additional information about these configuration settings can be found in the Economizer section.", 12),
      hc("Power Exhaust: If a power exhaust accessory was field installed, the unit must be configured for it by setting Configuration\u2192ECON\u2192PE.EN to ENBL. The default settings for the other power exhaust configurations should be satisfactory. If they need to be changed, additional information about these configurations can be found in the Power Exhaust section.", 12),
      hc("Electric Heat: If an electric heat accessory was field installed, the unit must be configured for it by setting Configuration\u2192HEAT\u2192HT.TY to a value of 2. The number of electric heat stages must be configured by setting Configuration\u2192HEAT\u2192N.HTR per the installed heater.", 12),
      hc("Fire Shutdown: If a fire shutdown or smoke detector accessory was field installed, the unit must be configured for it by setting Configuration\u2192UNIT\u2192FS.SW to normally open (1) or normally closed (2) when there is not a fire alarm. Normally open (1) is the preferred configuration.", 12)
    ] },
    { title: "EnergyX Unit Start-Up Checklist (EnergyX units only)", items: [
      hc("To be used in conjunction with base Rooftop Unit Start-Up Checklist. Remove and Store in Job File.", 143, "CL-1", { k: "info" }),
      hc("NOTE: To avoid injury to personnel and damage to equipment or property when completing the procedures listed in this start-up checklist, use good judgment, follow safe practices, and adhere to the safety considerations/information as outlined in preceding sections of this Controls, Start-Up, Operation, Service and Troubleshooting document.", 143, "CL-1", { k: "info" }),
      hc("I. Pre-Start-Up: Verify that all packaging materials have been removed from unit", 143, "CL-1"),
      hc("I. Pre-Start-Up: Verify installation of outdoor air hoods and tubing", 143, "CL-1"),
      hc("I. Pre-Start-Up: Check that air filters are clean and in place on supply and exhaust of ERV wheel", 143, "CL-1"),
      hc("I. Pre-Start-Up: Check that outdoor air inlet screens are in place", 143, "CL-1"),
      hc("I. Pre-Start-Up: Verify configuration values for electronic controls", 143, "CL-1"),
      hc("II. Start-Up (Refer to unit service/maintenance manual for start-up instructions): record Supply Voltage, ERV Supply Fan-1 Amps, ERV Supply Fan-2 Amps, ERV Exhaust Fan-1 Amps and ERV Exhaust Fan-2 Amps for L1-L2, L2-L3 and L3-L1", 143, "CL-1", undefined, { notes: [
        "*Distribution Block on 575v units will be 230v or 460v"
      ] }),
      hc("II. Start-Up, Temperatures: record Outdoor-Air Temperature (OAT) \u00b0F DB, Return-Air Temperature (SPT or RAT) \u00b0F DB/\u00b0F WB, ERV Intake Leaving Air Temperature (LAT) \u00b0F, and ERV Exhaust Air Temperature (EXAT) \u00b0F", 143, "CL-1"),
      hc("II. Start-Up, General: ComfortLink controller minimum damper position set to \u201c0\u201d", 143, "CL-1"),
      hc("II. Start-Up, General: ERV minimum ventilation position per job requirements", 143, "CL-1"),
      hc("II. Start-Up, General: Verify energy recovery wheel is rotating", 143, "CL-1"),
      hc("II. Start-Up, General: Verify supply and exhaust blower fans rotating in proper direction", 143, "CL-1"),
      hc("II. Start-Up, General: Verify all external panels fully shut and latched", 143, "CL-1"),
      hc("II. Start-Up, General: Verify no active alarms", 143, "CL-1"),
      hc("II. Start-Up, General: Follow all accessory start-up procedures", 143, "CL-1"),
      hc("III. Configuration (Used in conjunction with base unit start-up configurations): record Minimum DCV Outside Air CFM (DCV.M), Minimum Outside Air CFM (OA.MN), Exhaust Air Offset CFM (PE.OF), Building Pressure Setpoint (BP.SP), and Frost Protection Dial Setpoint", 144, "CL-2")
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
