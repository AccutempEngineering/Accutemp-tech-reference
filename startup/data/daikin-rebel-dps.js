(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Daikin Rebel commercial packaged rooftop, models DPS 03-31, IM 1370-4 (May 2026):
// Optional Gas Heat Start-Up Procedures, Preparing for Start Up (Pre-Start of Unit, Spring Isolated Fans, Power-Up, Phasing, Fan Start-Up),
// Check, Test, and Start the Unit (Economizer, Compressor, Checking Subcooling, Set Up for Optimum Control, Air Balancing, Energy Recovery Wheel)
function dk(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "daikin-rebel-dps",
  faultList: "daikin-rebel-microtech",
  brand: "Daikin",
  family: "Rebel DPS commercial packaged rooftop (DPS 03-31), MicroTech unit controller",
  label: "Daikin Rebel DPS",
  modelPrefixes: ["DPS"],
  modelNote: "Daikin Rebel commercial packaged rooftop systems, models DPS 03-31. Written from the unit Installation, Operation, & Maintenance manual: Optional Gas Heat Start-Up Procedures, Preparing for Start Up, and Check, Test, and Start the Unit. Rebel Applied (DPSA) uses a different manual and is not covered here.",
  source: { name: "Daikin Applied Rebel Commercial Packaged Rooftop Systems, Heating and Cooling, Models DPS 03-31, Installation, Operation, & Maintenance, IM 1370-4, May 2026", url: "https://tahoeweb.daikinapplied.com/api/general/DownloadDocumentByName/media/IM%201370-4.pdf/", note: "Official Daikin Applied IOM manuals page PDF (listed as Rebel DPS (R32) - IM 1370-4). Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: true,
  sections: [
    { title: "Optional Gas Heat: Start-Up Procedures", items: [
      dk("Start-Up Responsibility", 74, { k: "info" }),
      dk("The start-up organization is responsible for determining that the furnace, as installed and as applied, will operate within the limits specified on the furnace rating plate.", 74, { k: "info" }),
      dk("1. The furnace must not operate at insufficient airflow or temperature rise greater than specified (refer the tables beginning on page 53). On variable air volume systems it must be determined that the furnace will not be operated if or when system cfm is reduced below the specified minimum airflow cfm.", 74),
      dk("2. It must be established that the gas supply is within the proper pressure range (refer to Table 16 on page 53).", 74),
      dk("Start-up and service of this equipment must be performed by trained and experienced technicians. It is highly recommended that the initial start-up and future service be performed by Daikin Applied trained technicians who are familiar with working on live equipment. A representative of the owner or the operator of the equipment should be present during start-up to receive instructions in the operation, care and adjustment of the unit.", 74, { k: "info" }),
      dk("Before Start-Up", 74, { k: "info" }),
      dk("1. Notify inspectors or representatives who may be required to be present during start-up of gas fuel equipment. These could include the gas utility company, city gas inspectors, heating inspectors, etc.", 74),
      dk("2. Review the equipment and service literature and become familiar with the location and purpose of the furnace controls. Determine where the gas and power can be turned off at the unit and before the unit.", 74),
      dk("3. Determine that power is connected to the unit and available.", 74),
      dk("4. Determine that the gas piping, meter, and service regulator have been installed, tested, and meet the equipment requirements.", 74),
      dk("5. Determine that proper instruments will be available for the start-up. A proper start-up requires the following: voltmeter, manometer or gauges with ranges for both manifold pressure and inlet gas pressure.", 74),
      dk("Start-Up Preliminary: Close Gas Main", 74, { k: "info" }),
      dk("1. Check the burner fan wheel for binding, rubbing, or loose setscrews.", 74),
      dk("2. Check power.", 74),
      dk("3. Purge the gas lines.", 74),
      dk("4. Leak check. Using a rich soap-water mixture and a brush, check the gas lines for leaks. Correct all leaks before starting furnace.", 74),
      dk("Operating Procedures", 75, { k: "info" }),
      dk("Set the controller to the lowest setting.", 75),
      dk("1. Turn off all electric power to the appliance.", 75),
      dk("2. This appliance is equipped with an ignition device which automatically lights the burner. Do NOT try to light the pilot by hand.", 75),
      dk("3. Open the control access panel.", 75),
      dk("4. Turn the gas control clockwise to \u201cOFF\u201d.", 75),
      dk("5. Wait five (5) minutes to clear out any gas. Then, smell for gas, including near the floor. If you smell gas, STOP! Follow step \u201cB\u201d in the DANGER label on this page. If you don\u2019t smell gas, proceed to the next step.", 75),
      dk("6. Turn the gas control counter-clockwise to \u201cON\u201d.", 75),
      dk("7. Close the control access panel.", 75),
      dk("8. Turn on all electric power to the appliance.", 75),
      dk("9. Set controller to full heat.", 75),
      dk("10. Verify manifold pressure and rate.", 75),
      dk("11. If the appliance will not operate, refer to \u201cTurning Off Gas to the Appliance\u201d, and call a qualified service technician.", 75, { notes: [
        "Turning OFF Gas to the Appliance, page 75:",
        "1. Set the controller to the lowest setting.",
        "2. Turn OFF all electrical power to the appliance if service is to be performed.",
        "3. Open the control access panel.",
        "4. Turn gas control knob clockwise to \u201cOFF\u201d. Do not force.",
        "5. Close the control access panel."
      ] })
    ] },
    { title: "Preparing for Start Up: Pre-Start of Unit", items: [
      dk("All units are completely run tested at the factory to ensure proper operation prior to installation. However, to ensure proper operation once the unit is installed, the following check, test, and start procedures must be performed to properly start the unit.", 134, { k: "info" }),
      dk("To obtain full warranty coverage, complete and sign the check, test, and start form supplied with the unit and return it to Daikin Applied.", 134, { k: "info" }),
      dk("A representative of the owner or the operator of the equipment should be present during start-up to receive instructions in the operation, care, and maintenance of the unit.", 134, { k: "info" }),
      dk("Spring Isolated Fans, DPS 016-31 Only: Releasing Spring Mounts. The supply fan on DPS 16-31 units is spring isolated due to the relatively larger fan and increased applied energy. The spring-mounted supply fan is locked down with four shipping bolts for shipment. Remove each shipping bolt before operating the fans. Figure 147 shows a typical spring mount with a height adjustment nut and a shipping bolt. After removing the shipping bolts, rock the fan assembly by hand to check for freedom of movement.", 134),
      dk("Adjusting Spring Mounts. During operation all fans should ride level. Level the fan assembly by performing the following:", 134, { list: [
        "1. Loosen the 3/8\" cap screw (do not remove).",
        "2. Loosen the spring cap nut.",
        "3. Rotate the 5/8\" adjustment nut counter-clockwise to raise the fan assembly, or clockwise to lower the fan assembly.",
        "4. Tighten the 3/8\" cap screw.",
        "5. Tighten the spring cap nut."
      ] })
    ] },
    { title: "Preparing for Start Up: Before Start-Up", items: [
      dk("1. Remove shipping bolts from compressor(s).", 135),
      dk("2. Verify that the unit is completely and properly installed with ductwork connected.", 135),
      dk("3. Verify that all construction debris is removed, and that the filters are clean.", 135),
      dk("4. Verify that all electrical work is complete and properly terminated.", 135),
      dk("5. Verify that all electrical connections in the unit control panel are tight, and that the proper voltage is connected.", 135),
      dk("6. Verify all nameplate electrical data is compatible with the power supply.", 135),
      dk("7. Verify the phase voltage imbalance is no greater than 2%.", 135),
      dk("8. Verify that gas piping is complete and leak tight.", 135),
      dk("9. Verify that the shutoff cock is installed ahead of the furnace, and that all air has been bled from the gas lines.", 135),
      dk("10. Verify installation of gas flue and outside air vents.", 135),
      dk("11. Manually rotate all fans and verify that they rotate freely.", 135),
      dk("12. Verify that the evaporator condensate drain is trapped and that the drain pan is level.", 135),
      dk("13. If unit is curb mounted, verify that the curb is properly flashed to prevent water leakage.", 135),
      dk("14. Review the equipment and service literature, the sequences of operation, and the wiring diagrams to become familiar with the functions and purposes of the controls and devices.", 135),
      dk("15. Determine which optional controls are included with the unit.", 135),
      dk("16. Inspect the outside and inside of the unit for any signs of damage or rough handling. Excessive air leakage would be one possible, unacceptable consequence. If any problems are found, contact the local Daikin Applied representative for instructions.", 135)
    ] },
    { title: "Preparing for Start Up: Power-Up and Phasing", items: [
      dk("Servicing Control Panel Components: Disconnect electric power before servicing equipment.", 135, { k: "info" }),
      dk("Power-Up", 135, { k: "info" }),
      dk("1. Close the unit disconnect switch.", 135),
      dk("2. Power should now be supplied to the control panel.", 135),
      dk("Phasing the Rebel Unit", 135, { k: "info" }),
      dk("The supply and return fans, inverter compressor, and condenser fans are all inverter driven and are DC voltage motors. Care has to be taken to ensure proper phasing.", 135, { k: "info" }),
      dk("1. With a phase rotation indicating tool ensure phase rotation per the wiring diagrams on the inside door of the control panel.", 135)
    ] },
    { title: "Preparing for Start Up: Fan Start-Up", items: [
      dk("NOTE: This section does not apply to outdoor air fans (OAFs).", 135, { k: "info" }),
      dk("1. Verify all duct isolation dampers are open.", 135),
      dk("2. Enter 6363 password on MicroTech keypad.", 135),
      dk("3. Ensure Occ Mode is set to \"Occ\".", 135),
      dk("4. Change Control Mode to \"FanOnly\".", 135),
      dk("5. Once the MicroTech unit state changes from Start to Recirc (or FanOnly if 100% OA unit without recirculation), the SAFs and RF/EFs will receive command to run.", 135),
      dk("6. If any of the fans do not run, check the manual motor protectors or that the circuit breakers have not tripped.", 135),
      dk("7. Verify the rotation is correct.", 135)
    ] },
    { title: "Check, Test, and Start the Unit: Economizer Start-Up", items: [
      dk("NOTE: This applies to units with modulating outdoor air dampers. 100% OA units will have OAD 100% open if the unit is not in Off or Start state.", 136, { k: "info" }),
      dk("1. Check whether the outdoor air is suitable for free cooling.", 136),
      dk("2. At the keypad, set the cooling setpoint low enough so the controller calls for cooling.", 136),
      dk("3. Place the unit into cooling mode through the keypad menu.", 136),
      dk("4. Observe the outdoor air dampers:", 136, { list: [
        "a. If the outdoor enthalpy is low, the control algorithm should start to modulate the dampers open to maintain the discharge air setpoint.",
        "b. If the outdoor enthalpy is high, the dampers should maintain their minimum position."
      ], notes: [
        "NOTE: It may not be possible to check the economizer operation in both low and high enthalpy states on the same day. If this is the case, repeat this procedure on another day when the opposite outdoor air enthalpy conditions exist."
      ] })
    ] },
    { title: "Check, Test, and Start the Unit: Compressor Start-Up", items: [
      dk("CAUTION, Low ambient temperature hazard. Can cause compressor damage. Do not attempt to start up and check out the refrigeration system when the outdoor air temperature is below 0\u00b0F.", 136, { k: "info" }),
      dk("1. Inspect all refrigerant piping and look for leaks by looking for refrigerant oil residue. If any problem is found, reclaim any remaining refrigerant, fix the problem and then add the circuit's nameplate charge by weight before proceeding.", 136),
      dk("2. With the supply fan operational, prepare for compressor operation. Verify that the crankcase heaters are operating. These should operate for at least 24 hours before starting the compressors.", 136),
      dk("Perform the Following Procedure:", 136, { k: "info", notes: [
        "NOTICE: Venting refrigerant to atmosphere is not allowed per most local laws and/or codes."
      ] }),
      dk("1. At the keypad, set unit to Occupied and set the Occupied Cooling Setpoint low enough so that the controller will call for cooling.", 136),
      dk("2. Verify that the variable compressor starts. If the compressor motor hums but does not run, verify that it is phased correctly between the inverter board and compressor.", 136),
      dk("3. Verify that the fixed compressor starts (if applicable). Use a phase rotation meter to confirm phasing is clockwise. If the compressor is rotating properly when energized, the suction pressure will decrease and the discharge pressure will increase. If the compressor is rotating in reverse, the sound level is louder and current draw is reduced substantially. After several minutes of operation rotating in the incorrect direction, the compressor\u2019s motor protector may trip. Tripping will not damage the compressor as long as it does not continue to repeat this cycle.", 136, { notes: [
        "NOTE: Discharge air setpoint may need to be lowered to ensure fixed compressor starts up."
      ] }),
      dk("4. The compressor should operate continuously while there is a call for cooling. If the compressor cycles on and off on its low pressure switch, perform the following:", 136, { list: [
        "a. Verify that the circuit is not short of refrigerant.",
        "b. Check for low airflow across the evaporator coil.",
        "c. Check for clogged filters.",
        "d. Check for restricted ductwork.",
        "e. Check for very low temperature return air entering the unit.",
        "f. Verify that the liquid line components, expansion valve, and distributor tubes are feeding the evaporator coil.",
        "g. Verify that all air handling section panels are closed."
      ] }),
      dk("4. Verify that the condenser fans are cycling and rotating properly (blowing air upward). When the compressor starts, at least one condenser fan should also start.", 136)
    ] },
    { title: "Check, Test, and Start the Unit: Checking Subcooling", items: [
      dk("Following are recommendations for checking subcooling:", 136, { k: "info" }),
      dk("1. Run unit until it reaches steady state. Close the unit section doors. Running the unit with its doors open will affect system operation.", 136),
      dk("2. Subcooling can be read from the MicroTech unit controller.", 136)
    ] },
    { title: "Check, Test, and Start the Unit: Set Up for Optimum Control", items: [
      dk("The Outdoor Air Sensor Must be Calibrated.", 137, { k: "info" }),
      dk("Compare the MicroTech OAT reading to an external temperature measuring device. Go to the Quick Menu and OA Temp.", 137),
      dk("If there is more than 1.0\u00b0F difference between the two readings [Note the OAT reading should be taken after the outdoor fans have been running for at least 1 minute.], then correct this difference on the keypad. Go to Service Menus (see the unit controller manual for details), Sensor Offsets, and find OA temp to make the required adjustment. The adjustment has a range setting of +/\u2013 10.0\u00b0F.", 137)
    ] },
    { title: "Check, Test, and Start the Unit: Air Balancing", items: [
      dk("The following should be performed by a qualified air balancing technician:", 137, { k: "info" }),
      dk("1. Check the operating balance with the economizer dampers positioned for both full outdoor air and minimum outdoor air.", 137),
      dk("2. Verify that the total airflow will never be less than that required for operation of the electric heaters or gas furnace.", 137),
      dk("3. When the final drive adjustments or changes are complete, check the current draw of the supply fan motors. The amperage must not exceed the service factor stamped on the motor nameplate", 137, { notes: [
        "Minimum and maximum airflow/rpm settings can be adjusted using the MicroTech unit controller."
      ] })
    ] },
    { title: "Check, Test, and Start the Unit: Energy Recovery Wheel", items: [
      dk("Prestartup Checks", 137, { k: "info" }),
      dk("1. By hand, turn wheel clockwise (as viewed from the pulley side) to verify wheel turns freely through 360\u00b0 rotation.", 137),
      dk("2. During rotation confirm wheel segments are fully engaged in the wheel frame and segment retainers are completely fastened", 137),
      dk("3. With hands and objects away from moving parts, apply power and confirm wheel rotation. Wheel rotates clockwise as viewed from the pulley side.", 137),
      dk("4. If wheel has difficulty starting, disconnect power and inspect for excessive interference between the wheel surface and each of the four (4) diameter seals.", 137),
      dk("Diameter Seal Adjustment. The diameter seal is set at the factory. To check the seal, slide a \u00bc inch feeler gauge between the seal and the media at multiple locations on both sides of the bearing as you rotate the wheel slowly by hand (clockwise when viewed from the pulley side). Verify that the media slightly grabs the feeler gauge during the rotation. If necessary, follow the steps below to reset the seal to a slight interference fit with the wheel media.", 137, { list: [
        "1. Loosen diameter seal adjusting screws. See Figure 148.",
        "2. Move adjustable diameter seals away from wheel.",
        "3. Using a \u00bc inch feeler gauge, adjust the diameter against the wheel. See Figure 148.",
        "4. Tighten diameter seal adjusting screws.",
        "5. Apply power per the start up procedure."
      ] })
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
