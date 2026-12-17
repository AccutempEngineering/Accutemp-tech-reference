(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// CaptiveAire MUA Controls, Standard and Modular/Recirculating Direct Fired Heaters, A0033037 August 2026 Rev. 25:
// START-UP OPERATION, Unit Start-up Procedure, Pilot Adjustment, Main Burner Adjustment (Maxitrol and RTC), Final Start-up Procedure
function mu(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "captiveaire-mua-direct-fired",
  faultList: "captiveaire-mua-direct-fired",
  brand: "CaptiveAire",
  family: "MUA Controls, standard and modular/recirculating direct fired make-up air heaters",
  label: "CaptiveAire MUA (Direct Fired)",
  modelPrefixes: [],
  modelNote: "CaptiveAire standard and modular/recirculating direct fired make-up air heaters with MUA Controls. Written from the MUA Controls Installation, Operation, and Maintenance Manual: Unit Start-up Procedure, Pilot Adjustment, Main Burner Adjustment, and Final Start-up Procedure. The compact direct fired heater has its own manual with a similar procedure.",
  source: { name: "CaptiveAire MUA Controls, Standard and Modular/Recirculating Direct Fired Heaters, Installation, Operation, and Maintenance Manual, A0033037, August 2026 Rev. 25", url: "https://www.captiveaire.com/Manuals/MakeUpAir/Direct%20Fired%20MUA%20OIM.pdf", note: "Official CaptiveAire manuals page PDF. Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: false,
  sections: [
    { title: "Start-Up Operation", items: [
      mu("Before starting up or operating the unit, verify all fasteners are secure and tight. Check the set screw in the wheel hub. With power and gas OFF to the unit or before connecting the unit to power, turn the fan wheel by hand. Verify it is not striking the inlet or any obstructions. If necessary, re-center.", 57),
      mu("Special Tools Required: Standard Hand Tools, AC Voltage Meter, Tachometer, Amperage Meter, Manometer, Differential Pressure Gauge", 57, { k: "info" })
    ] },
    { title: "Unit Start-up Procedure", items: [
      mu("1. Check all electrical connections are secure and tight.", 57),
      mu("2. For belt drive units, check pulley alignment and belt tension. Refer to \u201cPulley Alignment/Proper Belt Tension\u201d on page 59.", 57, { notes: [
        "Pulley Alignment/Proper Belt Tension, page 59:",
        "1. Belts tend to stretch and settle into pulleys after an initial start-up sequence. Do not tension belts by changing the setting of the motor pulley, this will change the fan speed and may damage the motor.",
        "To re-tension belts, turn OFF power to the fan motor.",
        "Loosen all fasteners that hold the blower motor plate to the blower housing.",
        "Rotate the motor to the left or right to adjust the belt tension. Belt tension should be adjusted to allow 1/64\u201d of deflection per inch of belt span. Use extreme care when adjusting V-belts as not to misalign pulleys. Any misalignment will cause a sharp reduction in belt life and produce squeaky noises. Over-tightening will cause excessive belt and bearing wear as well as noise. Too little tension will cause slippage at start-up and uneven wear.",
        "Whenever belts are removed or installed, never force belts over pulleys without loosening motor first to relieve belt tension. When replacing belts, use the same type as supplied by the manufacturer. On units shipped with double groove pulleys, matched belts should always be used.",
        "2. All fasteners should be checked for tightness each time maintenance checks are performed before restarting unit."
      ] }),
      mu("3. Inspect the condition of the intake damper and damper linkage, if applicable.", 57),
      mu("4. Remove intake filters if not already installed, inspect the air stream for obstructions. Install intake filters.", 57),
      mu("5. Compare the supplied motor voltage with the fan\u2019s nameplate voltage. If this does not match, correct the problem.", 57),
      mu("6. Place the external disconnect to the ON position to start the unit. Immediately place the disconnect switch off. Check the rotation of the fan with the directional arrow on the blower scroll. Reversed rotation will result in poor air performance, motor overloading and possible burnout. For units equipped with a single-phase motor, check the motor wiring diagram to change rotation. For 3-phase motors, any two power leads can be interchanged to reverse motor direction.", 57),
      mu("7. When the fan is started, observe the operation and check for any unusual noises.", 57),
      mu("8. Place the external disconnect switch back to the ON position. The system should be in full operation with all ducts attached. Measure the system airflow.", 57),
      mu("9. Once the proper airflow is achieved, measure and record the fan speed with a reliable tachometer. Caution - Excessive speed will result in motor overloading or bearing failure. Do not set fan RPMs higher than specified in the maximum RPM chart. Refer to \u201cTROUBLESHOOTING\u201d on page 53 for more information.", 57, { notes: [
        "Table 9, Maximum RPM and HP Chart, page 58: 10\u201d blower 1800 RPM, 2 HP; 12\u201d 1500 RPM, 3 HP; 15\u201d 1400 RPM, 5 HP; 18\u201d 1200 RPM, 5 HP; 20\u201d 1000 RPM, 10 HP; 25\u201d 900 RPM, 20 HP."
      ] }),
      mu("10. Measure and record the voltage and amperage to the motor. Compare with the motor\u2019s nameplate to determine if the motor is operating under safe load conditions.", 57)
    ] },
    { title: "Pilot Adjustment", items: [
      mu("1. Restart the fan and check the gas supply pressure at the inlet gas gauge upstream of all electronic valves. The inlet pressure should be 7 - 14 inches wc (7 inches wc - 5 psi on Size 4-5 heaters). If the inlet pressure is too high, install an additional pressure regulator external to the unit.", 64),
      mu("2. Open the field-installed manual gas shut-off valve.", 64),
      mu("3. Close the ball valve located inside the cabinet.", 64),
      mu("4. Call for heat using the HMI Service > Test Menu > Test Heating > High Fire. If the pilot does not light, purge the pilot line. If air purging is required, disconnect the pilot line at the outlet of the pilot valve.", 64),
      mu("5. Check the pilot flame voltage on the HMI. The voltage reading should be 12V-15V DC. The Flame LED on the Flame Safety Controller should be illuminated too. A weak pilot flame can be caused by low gas pressure or a dirty pilot orifice.", 64),
      mu("6. To adjust the pilot flame, remove the cap from the pilot adjustment screw on the combination gas valve, refer to Figure 12. Increase the pilot gas flow by turning the screw counter-clockwise. Decrease the pilot gas flow by turning the screw clockwise. The flame signal voltage should read 12V-15V DC on the HMI under Service > Test Menu > Test Heating.", 64),
      mu("7. Once the pilot has been established, open the main manual gas shut-off valve downstream of the electronic valves. Verify the main gas valve opens and gas flows to the burner.", 64)
    ] },
    { title: "Main Burner Adjustment (Maxitrol Valve)", items: [
      mu("1. Once the pilot has been properly established, the manifold gas pressure or temperature rise should be adjusted to nameplate or design specifications. The gas pressure regulator is adjusted at the factory for average gas conditions. It is important that the gas supplied to the burner is in accordance with the input rating on the rating plate. Refer to \u201cGas Train\u201d on page 28.", 65, { list: [
        "For size 1-3 heaters, the gas pressure regulator is integral to the combination gas valve.",
        "For size 4-5 heaters, the gas pressure regulator is located on the modulating valve."
      ] }),
      mu("2. Use the service test menu to lock the unit in high fire: Service > Test Menu > Test Heating > State > High Fire. Press Enter.", 65),
      mu("3. The manifold pressure should be checked at the pressure gauge downstream of the modulating valve. Figure 34 on page 67 indicates the proper manifold pressure for the desired amount of BTUs per foot of burner. For natural gas systems, the high fire manifold pressure should not exceed 5 inches wc. For propane gas, the high fire manifold pressure should not exceed 2.5 inches wc. Another method of checking high fire is to measure the temperature rise of the unit. The temperature rise should be set to design specifications and typically is minimum 70\u00b0F.", 65),
      mu("4. Every unit has a specific design manifold gas pressure based on CFM and temperature rise. Refer to the unit\u2019s nameplate for the design manifold gas pressure.", 65),
      mu("5. For size 1-3, remove the cap from the combination gas valve for regulator adjustment. For size 4/5, remove the cap from the modulating valve (location #1 Figure 12).", 65),
      mu("6. Use the regulator pressure adjusting screw to adjust the high fire manifold pressure to design temperature rise (5 inches wc maximum for natural gas and 2.5 inches wc maximum for propane gas). High fire should be set to generate the design temperature rise. If the high fire screw is at the end of its adjustment and more pressure is needed, then adjust the main building gas pressure regulator spring (located external to the unit) to achieve the proper manifold pressure. Turning the regulator screw clockwise will increase pressure and counter-clockwise will decrease pressure. Remember - The high fire DC voltage should read 12V-18V on the HMI.", 65),
      mu("7. Use the service test menu to lock the unit in low fire: Service > Test Menu > Test Heating > State > Low Fire. Press Enter.", 65),
      mu("8. Verify that the unit is in low fire by confirming the voltage to the modulating valve is 0V DC.", 65),
      mu("9. Locate the bypass screw (under the cap of the valve - location #1, or side of the modulating valve - location #2), refer Figure 12.", 65),
      mu("10. Adjust the low fire manifold pressure until there is a very thin flame along the entire length of the burner. No dark spots should be seen in the burner. If the flame is too large at low fire, this will decrease the unit\u2019s turndown ratio.", 65),
      mu("11. The burner may be observed through the view-port located on the external wall of the heater. Replace the cap to the valve. Make sure all wiring and gas components are connected and operational.", 65),
      mu("12. A final gas leak check shall be performed to verify the gas-tightness of the heater\u2019s components and piping under normal operating conditions. This can be done by measuring the gas pressure at the 1/4\u201d gas plug just downstream of the modulating valve.", 65)
    ] },
    { title: "Main Burner Adjustment (RTC Valve)", items: [
      mu("1. Once the pilot has been properly established, the manifold gas pressure or temperature rise should be adjusted to nameplate or design specifications. The gas pressure regulator is adjusted at the factory for average gas conditions. It is important that the gas supplied to the burner is in accordance with the input rating on the rating plate. Refer to \u201cGas Train\u201d on page 16. For size 1-3 heaters, the gas pressure regulator is integral to the combination valve.", 66),
      mu("2. Use the service test menu to lock the unit in high fire: Service > Test Menu > Test Heating > State > High Fire. Press Enter.", 66),
      mu("3. The manifold pressure should be checked at the pressure gauge downstream of the modulating valve. Figure 34 on page 67 indicates the proper manifold pressure for the desired amount of BTUs per foot of burner. For natural gas systems, the high fire manifold pressure should not exceed 5 inches wc. For propane gas, the high fire manifold pressure should not exceed 2.5 inches wc. Another method of checking high fire is to measure the temperature rise of the unit. The temperature rise should be set to design specifications and typically is minimum 70\u00b0F.", 66),
      mu("4. Every unit has a specific design manifold gas pressure based on CFM and temperature rise. Refer to the unit\u2019s nameplate for the design manifold gas pressure.", 66),
      mu("5. For size 1-3, remove the cap from the combination gas valve for regulator adjustment.", 66),
      mu("6. Use the regulator pressure adjusting screw to adjust the high fire manifold pressure to design temperature rise (5 inches wc maximum for natural gas and 2.5 inches wc maximum for propane gas). High fire should be set to generate the design temperature rise. If the high fire screw is at the end of its adjustment and more pressure is needed, then adjust the main building gas pressure regulator spring (located external to the unit) to achieve the proper manifold pressure. Turning the regulator screw clockwise will increase pressure, and counter-clockwise will decrease pressure.", 66),
      mu("7. Use the service test menu to lock the unit in low fire: Service > Test Menu > Test Heating > State > Low Fire. Press Enter.", 66),
      mu("8. Verify that the unit is in low fire by confirming the voltage to the modulating valve is 2V DC.", 66),
      mu("9. Go to Factory Settings > Heating Config > Gas Valve Limits > Min% to adjust the low fire voltage.", 66),
      mu("10. Adjust the low fire manifold pressure until there is a very thin flame along the entire length of the burner. No dark spots should be seen in the burner. The burner may be observed through the viewport located on the external wall of the heater. Make sure all wiring and gas components are connected and operational.", 66),
      mu("11. A final gas leak check shall be performed to verify the gas-tightness of the heater\u2019s components and piping under normal operating conditions. This can be done by measuring the gas pressure at the 1/4\u201d gas plug just downstream of the modulating valve.", 66)
    ] },
    { title: "Final Start-up Procedure", items: [
      mu("1. With the air and burner systems in full operation and all ducts attached, measure the system airflow. The motor sheave (pulley) is variable pitch and allows for an increase or decrease of the fan RPM. For belt drive units, if an adjustment is needed, refer to \u201cPulley Adjustment\u201d on page 58. Reference Table 9 on page 58 and \u201cPulley Combination Chart\u201d on page 60 for adjustment specifications.", 67, { notes: [
        "Pulley Adjustment, page 58: The adjustable motor pulley is factory set for the RPM specified (Table 9). Speed can be increased by closing or decreased by opening the adjustable motor sheave. Two groove variable pitch pulleys must be adjusted to an equal number of turns open or closed. Any increase in speed represents a substantial increase in horsepower required by the unit. Motor amperage should always be checked to avoid serious damage to the motor when the speed is varied. Always torque set screws according to the torque specifications shown in Figure 26."
      ] }),
      mu("2. Once the proper airflow is achieved, measure and record the fan speed with a reliable tachometer. Caution - Excessive speed will result in motor overloading or bearing failure. Do not set fan RPMs higher than specified in the maximum RPM chart. See the troubleshooting guide for more information.", 67),
      mu("3. Measure and record the voltage and amperage to the motor and compare with the motor nameplate to determine if the motor is operating under safe load condition.", 67),
      mu("4. For belt drive units, once the RPM of the wheel has been properly set, disconnect power. Recheck belt tension and pulley alignment. Refer to \u201cPulley Adjustment\u201d on page 58.", 67)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
