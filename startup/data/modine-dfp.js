(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
function md(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "modine-dfp",
  faultList: "modine-dfp",
  brand: "Modine",
  family: "DFP indoor power-vented gas-fired duct furnace",
  label: "Modine DFP Duct Furnace",
  modelPrefixes: ["DFP"],
  modelNote: "Modine DFP200AFRNN14A1: indoor power-vented duct furnace (DFP), 200,000 Btu/Hr input, aluminized steel heat exchanger, single stage, right hand access, natural gas with continuous retry ignition controller, single stage gas valve, 115/60/1, 40 VA transformer. Steps are from the Modine installation and service manual 5-564.4 (May 2021) for models DFG and DFP. Steps marked Model Digit 3=G are for gravity-vented DFG units and are left out. Electronic modulation steps (Digit 12=4 to 8) are left out because this unit has a single stage gas valve.",
  source: {
    name: "Modine Installation and Service Manual, Gas-Fired Indoor Gravity and Power Vented Duct Furnaces, Models DFG and DFP, 5-564.4, May 2021",
    url: "https://modine.worksmartsuite.com/PORTAL/io_modules/IOGETIMAGE.php?type=stream&filename=5-564.pdf",
    note: "Official Modine literature link from the Modine DFP product page. Page numbers are the printed manual pages."
  },
  refrigerant: false,
  sections: [
    { title: "Start-Up Procedure", items: [
      md("IMPORTANT: Start-up and adjustment procedures should be performed by a qualified service agency.", 10, { k: "info" }),
      md("1. Turn off power to the unit at the disconnect switch. Check that fuses or circuit breakers are in place and sized correctly. Turn all hand gas valves to the \"OFF\" position.", 10),
      md("2. Check that the supply voltage matches the unit supply voltage listed on the serial plate. Verify that all wiring is secure and properly protected. Trace circuits to insure that the unit has been wired according to the wiring diagram.", 10),
      md("3. Check to insure that the venting system is installed and free from obstructions.", 10),
      md("4. Check to see that there are no obstructions to the intake and discharge of the duct furnace.", 10),
      md("5. Perform a visual inspection of the unit to make sure no damage has occurred during installation.", 10),
      md("6. Turn on power to the unit at the disconnect switch. Check to insure that the voltage between terminals 1 and 2 is 24V.", 10),
      md("7. Check the thermostat, ignition control, gas valve, power exhauster motor (Model Digit 3=P only), and supply fan blower motor for electrical operation. If these do not function, recheck the wiring diagram. Check to insure that none of the Gas Control Options & Accessories (see page 14) have tripped.", 10),
      md("8. Recheck the gas supply pressure at the field installed manual-shut-off valve. The inlet pressure should be 6\"-7\" W.C. on natural gas and 11\"-14\" W.C. on propane gas. If inlet pressure is too high, install an additional pressure regulator upstream of the combination gas control.", 10),
      md("9. Open the field installed manual gas shut-off valve.", 10),
      md("10. Open the manual main gas valve on the combination gas control. Call for heat with the thermostat. On a call for heat, the power exhauster relay will energize the power exhauster motor (Model Digit 3=P only). Once the power exhauster motor has reached full speed, the differential pressure switch will close. The ignition controller will attempt to light the pilot. If the pilot does not light, purge the pilot line. If air purging is required, disconnect the pilot line at outlet of pilot valve. In no case should the line be purged into heat exchanger. Check the pilot flame length (See Pilot Burner Adjustment).", 10),
      md("11. Once the pilot has been established, check to make sure that the main gas valve opens. Check the manifold gas pressure (See Main Burner Adjustment) and flame length (See Air Shutter Adjustment) while the circulating air blower is operating.", 10),
      md("12. Check to insure that gas controls sequence properly (See Control Operating Sequence). Verify if the unit has any additional control devices and set according to the instructions in the Gas Controls Options.", 10),
      md("13. Check vent system to see that combustion products are being vented properly. Operate unit for several minutes and then pass a lighted match around the edge of the diverter relief opening. If the flame is drawn into the opening, the vent system is drawing properly. If not, refer to page 22.", 10, { notes: ["The diverter relief opening and page 22 (blocked vent safety switch) apply to gravity-vented Model Digit 3=G units. On a DFP, check the power exhauster venting."] }),
      md("14. Once proper operation of the duct furnace has been verified, remove any jumper wires that were required for testing.", 10),
      md("15. Close the electrical compartment door.", 10),
      md("16. If installed at altitudes above 2,000', affix label included with high altitude kit and fill in all fields with a permanent marker.", 10)
    ] },
    { title: "Pilot Burner Adjustment", items: [
      md("The pilot burner is orificed to burn properly with an inlet pressure of 6-7\" W.C. on natural gas and 11-14\" W.C. on propane gas, but final adjustment must be made after installation. If the pilot flame is too long or large, it is possible that it may cause soot and/or impinge on the heat exchanger causing failure. If the pilot flame is shorter than shown, it may cause poor ignition and result in the controls not opening the combination gas control. A short flame can be caused by a dirty pilot orifice. Pilot flame condition should be observed periodically to assure trouble-free operation.", 11, { k: "info" }),
      md("To Adjust the Pilot Flame:", 11, { list: [
        "1. Create a call for heat from the thermostat.",
        "2. Remove the cap from the pilot adjustment screw. For location, see the combination gas control literature supplied with unit.",
        "3. Adjust the pilot length by turning the screw in or out to achieve a soft steady flame 3/4\" to 1\" long and encompassing 3/8\"-1/2\" of the tip of the thermocouple or flame sensing rod (See Figure 11.1).",
        "4. Replace the cap from the pilot adjustment screw."
      ] })
    ] },
    { title: "Main Burner Adjustment (Manifold Pressure)", items: [
      md("The gas pressure regulator (integral to the combination gas control) is adjusted at the factory for average gas conditions. It is important that gas be supplied to the duct furnace in accordance with the input rating on the serial plate. Actual input should be checked and necessary adjustments made after the duct furnace is installed. Over-firing, a result of too high an input, reduces the life of the appliance and increases maintenance. Under no circumstances should the input exceed that shown on the serial plate.", 11, { k: "info" }),
      md("Measuring the manifold pressure is done at the tee in the manifold for premium gas controls (Digit 13=0, 1, 2, or 3) or at the pressure tap on the gas valve for standard gas controls (Digit 13=4). (See Figure 11.2).", 11, { k: "info" }),
      md("To Adjust the Manifold Pressure:", 11, { list: [
        "1. Move the field installed manual shut-off valve to the \"OFF\" position.",
        "2. Remove the 1/8\" pipe plug in the pipe tee or gas valve and attach a water manometer of \"U\" tube type which is at least 12\" high.",
        "3. Move the field installed manual gas shut-off valve to the \"ON\" position.",
        "4. Create a high fire call for heat from the thermostat.",
        "5. Determine the correct high fire manifold pressure (3.5\" W.C. for natural gas, 10\" W.C. for propane gas). (Pressures at 0-2,000' elevation are 3.5\" W.C. for natural gas, 10\" W.C. for propane gas, for elevations above 2,000' refer to the instructions in \"Gas Connections - High Altitude Accessory Kit\" on page 9). Adjust the main gas pressure regulator spring to achieve the proper manifold pressure (for location, see the combination gas control literature supplied with unit).",
        "7. After adjustment, move the field installed manual shut-off valve to the \"OFF\" position and replace the 1/8\" pipe plug.",
        "8. After the plug is in place, move the field installed manual shut-off valve to the \"ON\" position and recheck pipe plugs for gas leaks with soap solution."
      ], notes: ["Step 6 is the low fire adjustment for Electronic Modulation gas controls (Digit 12) and does not apply to this single stage unit."] })
    ] },
    { title: "Air Shutter Adjustment", items: [
      md("Proper operation provides a soft blue flame with a well-defined inner core. A lack of primary air will reveal soft yellow-tipped flames. Excess primary air produces short, well-defined flames with a tendency to lift off the burner ports. For both natural and propane gas, the air shutters can be adjusted to control the burner flame height. The air shutters can be accessed by reaching behind the gas valve in Figure 11.2. The larger models may require the removal of the manifold (see Manifold Assembly Removal).", 12, { k: "info" }),
      md("Natural Gas Flame Control: Control of burner flames on duct furnaces utilizing natural gas is achieved by resetting the primary air shutters (See Figure 19.2) to either increase or decrease primary combustion air. Prior to flame adjustment, operate duct furnace for about fifteen minutes. The main burner flame can be viewed after loosening and pushing aside the gas designation disc on the side of the burner box.", 12),
      md("To increase primary air, loosen the air shutter set screws and move the air shutters closer to the manifold until the yellow-tipped flames disappear. (See Figure 19.2 for air shutter and heat exchanger support locations.) To decrease primary air, move the air shutters away from the manifolds until flames no longer lift from burner ports, but being careful not to cause yellow tipping. Retighten set screws after adjustment.", 12),
      md("Propane Gas Flame Control: An optimum flame will show a slight yellow tip. Prior to flame adjustment, operate furnace for at least fifteen minutes. Loosen air shutter set screws and move the air shutters away from the manifold to reduce the primary air until the yellow flame tips appear. Then increase the primary air until yellow tips diminish and a clean blue flame with a well defined inner cone appears.", 12, { notes: ["This unit is natural gas. Use this only if it has been converted to propane."] })
    ] },
    { title: "Control Operating Sequence (Single Stage)", items: [
      md("IMPORTANT: To prevent premature heat exchanger failure, with all control systems, a blower starting mechanism must be provided so that the blower is running or energized within 45 seconds of the gas control operation.", 12, { k: "info" }),
      md("Indoor gravity and power vented duct furnaces are supplied with intermittent pilot systems with continuous retry, which both the main burner and pilot burner are turned off 100% when the thermostat is satisfied. On a call for heat, the system will attempt to light the pilot for 70 seconds. If the pilot is not sensed for any reason, the ignition control will wait for approximately six minutes with the combination gas control closed and no spark. After six minutes, the cycle will begin again. After three cycles, some ignition controllers lockout for approximately one hour before the cycle begins again. This will continue indefinitely until the pilot flame is sensed or power is interrupted to the system.", 12, { k: "info", notes: ["Note: Gas Control Options (see page 14) could change the listed sequence of operation based on their function."] }),
      md("1. The thermostat calls for heat. For BMS controlled units, the BMS closes a heat enable contact at the unit.", 12),
      md("2. Model Digit 3=P Only - The power exhauster relay is energized starting the power exhauster motor. Once the motor has reached full speed, the differential pressure switch closes. The power exhauster pre-purge time delay relay then closes after 20 to 40 seconds and energizes the gas control circuit.", 12),
      md("3. The pilot valve opens and the spark igniter sparks in an attempt to light the pilot. (If the unit was not provided with a time delay relay, the blower starts).", 12),
      md("4. Once the pilot is lit, the flame sensor proves the pilot and stops the spark igniter from sparking.", 12),
      md("5. The main gas valve is opened and the main burner is controlled as follows: a. Single-Stage Units: The main burner is lit to 100% full fire.", 12),
      md("6. If the unit was provided with a time delay relay, the blower starts after 30 to 45 seconds.", 13),
      md("7. The unit continues to operate until the thermostat is satisfied. Once satisfied: a. Single-Stage Units: Both the main and pilot valves close 100%.", 13),
      md("8. If the unit was not provided with a time delay relay, the blower stops immediately. If the unit was provided with a time delay relay, the blower stops after 30 to 45 seconds.", 13)
    ] },
    { title: "Gas Control Options (Only If Installed)", items: [
      md("The unit must be reviewed to determine if any of the listed gas control options were supplied.", 14, { k: "info" }),
      md("Time Delay Relay: The optional time delay relay allows the gas controls to operate for approximately 30 seconds before the blower starts. This allows the heat exchanger a warm up period so that the initial delivered air coming out of the ductwork is not cool. The time delay relay also keeps the motor running for approximately 30 seconds after the call for heat has been satisfied to remove the residual heat from the heat exchanger.", 14),
      md("Air Flow Proving Switch: The air flow proving switch is factory installed in the duct furnace electrical junction box. The air flow proving switch monitors the pressure differential between the duct furnace and the atmosphere. The purpose of the air flow proving switch is to cut power to the gas controls if a positive pressure is not measured by the switch. This could be caused by a lack of air movement through the heat exchanger.", 14, { notes: ["NOTE: The air flow proving switch will prevent any heat exchanger warm-up (the unit should not be equipped with a time delay relay) because the gas controls can not be energized until air flow is proven."] }),
      md("Setting the Air Flow Proving Switch: The range of the air flow proving switch is adjustable between 0.17\" to 5.0\" W.C.", 14, { list: [
        "1. Set the thermostat so that there is a call for heat. This should start the blower and fire the burner.",
        "2. Turn the set screw of the pressure switch clockwise until it stops. This will set the pressure at 5.0\" W.C.",
        "3. Turn the screw counter-clockwise until the gas controls light and then one additional full turn (This is approximately 0.25'' W.C.). This will allow for dirty filters or any other slight static pressure increases in the system."
      ] })
    ] },
    { title: "Automatic Reset High Limit", items: [
      md("The duct furnace comes standard with an automatic reset high limit switch that will shut-off the gas should the discharge air temperature become excessive. See Figure 14.1, indicator p for the location of either the standard automatic or optional manual reset high limit switch. The switch should operate only when something is seriously wrong with the unit operation. Anytime the switch operates, correct the difficulty immediately or serious damage may result. If the switch cuts off the gas supply during normal operation, refer to the \"Not Enough Heat\" section of Service & Troubleshooting.", 21)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
