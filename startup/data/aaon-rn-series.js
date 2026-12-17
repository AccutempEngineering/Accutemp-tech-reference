(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// AAON RN Series 6-70 ton packaged rooftop units, heat pumps, and outdoor air handling units, IOM Rev D Version 20260915:
// 7. Startup (Filters, Air Flow Monitoring, Supply Fans), Appendix D RN Series Start-Up Forms 14.1 to 14.16
function aa(t, page, label, extra) { var s = { t: t, page: page, pageLabel: String(label) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "aaon-rn-series",
  faultList: "aaon-vccx2",
  brand: "AAON",
  family: "RN Series 6-70 ton packaged rooftop units, heat pumps, and outdoor air handling units",
  label: "AAON RN Series (6 to 70 ton)",
  modelPrefixes: ["RN"],
  modelNote: "AAON RN Series 6 to 70 ton packaged rooftop units, heat pumps, and outdoor air handling units. Written from the unit Installation, Operation, and Maintenance Manual: Startup chapter and the RN Series Start-Up Forms in Appendix D. The fault codes link opens the AAON VCCX2 controller alarm list.",
  source: { name: "AAON RN Series (6-70 ton) Packaged Rooftop Units, Heat Pumps, and Outdoor Air Handling Units, Installation, Operation, and Maintenance Manual, Rev D Version 20260915", url: "https://www.aaon.com/hubfs/RN%20Series%20IOM%2020260915.pdf", note: "Official AAON website PDF. Page numbers are PDF pages; the printed page number is shown too." },
  refrigerant: true,
  sections: [
    { title: "7. Startup", items: [
      aa("Note: See the back of the manual for the startup form.", 71, 60, { k: "info" }),
      aa("During startup, it is necessary to perform routine checks on the performance of the unit. This includes checking the air flow, air filters, condenser water flow, dampers, heaters, and refrigerant charge.", 71, 60, { k: "info" }),
      aa("7.1. Filters: Do not operate the unit without filters in place. Check the unit for correct filter placement during startup. Operation of the equipment without filters will result in a clogged evaporator coil.", 71, 60),
      aa("7.2. Air Flow Monitoring: Some units include an air flow monitoring device. Air flow can be measured either at the outside air opening, supply fans and/or return fans. Outside air uses a measuring grid and the fans use a piezo ring on their inlets to collect this information. A singular processor located in the vestibule handles all of these different readings.", 71, 60, { k: "info" }),
      aa("7.3. Supply Fans: RN Series units are equipped with direct drive backward curved plenum fan assemblies that are selected to deliver the air volume specified according to unit size and job requirements. This is either done with air volume bands in the blower wheels or with variable frequency drives. Field airflow adjustment may be required at startup.", 71, 60, { k: "info", notes: [
        "Air volume bands for the wheels are sized according to the unit\u2019s air delivery specifications and can also be ordered from the factory for field installation. Wheels come standard with a 10% air volume band, as a safety factor, in case additional air volume is required from the unit."
      ] }),
      aa("7.3.1. Air Flow Adjustment: If reduced air volume is required an air volume band or larger air volume band can be installed within the blower wheel to reduce the amount of air delivered by the wheel. If the unit is factory equipped with the air volume band and additional air volume is required, the band can be removed from the wheel. Use fan program in AAON ECat to determine the new band size for the required cfm and static pressure.", 71, 60, { notes: [
        "Air volume bands are made of aluminum, sized and equipped with easy bend tabs that are to be inserted into pre-punched slots provided on the wheel. Once the band has been inserted into the slots, it MUST BE secured by bending the tabs over from the back side of the wheel and also MUST BE secured from the inside by connecting the ends together with a pop-rivet in the holes provided on the ends of the band. (p. 61)"
      ] }),
      aa("CAUTION: Before completing startup and leaving the unit a complete operating cycle must be observed to verify that all components are functioning properly.", 76, 65),
      aa("7.6. Adjusting Refrigerant Charge: Adjusting the charge of a system in the field must be based on determination of liquid sub-cooling and evaporator superheat. On a system with an expansion valve liquid sub-cooling is more representative of the charge than evaporator superheat but both measurements must be taken.", 76, 65, { k: "info", notes: [
        "For RN Series units selected as a DX Air Handling Unit, when charge is adjusted in the field, the total system charge must be written on the decal near the nameplate using a permanent marker. Ensure that the space served by the unit has a sufficient floor area in accordance with Table 22 - Minimum Circulation Airflow and Room Area for a Given Charge",
        "Acceptable sub-cooling and superheat values are in Tables 16 to 21, pages 66 and 67. Follow 7.6.1 Adjusting Sub-Cooling and Superheat Temperatures, 7.6.2 Checking Liquid Sub-Cooling, and 7.6.3 Checking Evaporator Superheat on page 67."
      ] })
    ] },
    { title: "14.1. Pre-Startup Checklist", items: [
      aa("The installing contractor must verify the following items.", 147, 136, { k: "info" }),
      aa("1. Is there any visible shipping damage?", 147, 136),
      aa("2. Is the unit level?", 147, 136),
      aa("3. Are the unit clearances adequate for service and operation?", 147, 136),
      aa("4. Do all access doors open freely, and are the handles operational?", 147, 136),
      aa("5. Have all of the shipping braces been removed?", 147, 136),
      aa("6. Have all of the electrical connections been tested for tightness?", 147, 136),
      aa("7. Has all gas heat piping been checked for leaks?", 147, 136),
      aa("8. Does the electrical service correspond to the unit nameplate?", 147, 136),
      aa("9. Has the transformer tap been checked for the 208/230V units?", 147, 136),
      aa("10. Has adequate overcurrent protection been installed to match the requirements listed on the unit nameplate?", 147, 136),
      aa("11. Have all set screws on the fans been tightened?", 147, 136),
      aa("12. Do all of the fans rotate freely?", 147, 136),
      aa("13. Does the field water piping to the unit appear to be correct per design parameters?", 147, 136),
      aa("14. Is all of the copper tubing isolated so it does not rub?", 147, 136),
      aa("15. Have the damper assemblies been inspected?", 147, 136),
      aa("16. Are the air filters installed with proper orientation?", 147, 136),
      aa("17. Have the condensate drain and p-trap been connected?", 147, 136),
      aa("18. Is the actual refrigerant charge of the largest circuit in accordance with the required conditioned floor area according to Table 16?", 147, 136),
      aa("19. Are the ventilation and exhaust openings unobstructed?", 147, 136),
      aa("20. Are the markings, decals, and warnings on the unit clearly visible?", 147, 136),
      aa("21. Have all of the damaged or illegible markings and warnings been replaced?", 147, 136)
    ] },
    { title: "14.2. A2L Refrigerant Detection System (RDS) Pre-Start Checklist", items: [
      aa("1. Does each port (sensors 1-3) have a male connector plugged into both the Cabinet and Airstream connections on the mitigation board?", 148, 137),
      aa("2. Do the compressor and gas heat operation shut off when the cabinet board sensor trips?", 148, 137),
      aa("3. Does normal unit operation commence, except for the compressor and gas heater, after the cabinet board sensor trips?", 148, 137),
      aa("4. Does the compressor shut off and the fan stay on when the Airstream board sensor trips?", 148, 137),
      aa("5. Does the non-compressor or gas heating/cooling stay on when both boards trip? (electric heater stays on)", 148, 137),
      aa("6. When the A2L airstream alarm is activated, do the supply fans start, VAV boxes open, and compressors stop?", 148, 137)
    ] },
    { title: "14.3. Ambient Temperature", items: [
      aa("Ambient Temperature: record Ambient Dry Bulb Temperature (\u00b0C/\u00b0F) and Ambient Wet Bulb Temperature (\u00b0C/\u00b0F)", 148, 137)
    ] },
    { title: "14.4. Supply Fan Assembly", items: [
      aa("Supply Fan Assembly: Alignment, Check Rotation, Nameplate Amps. For each fan, record Hp and L1, L2, L3 Volts/Amps. Record Band Size, VAV Controls, and VFD Frequency.", 148, 137)
    ] },
    { title: "14.5. Energy Recovery Wheel Assembly", items: [
      aa("Energy Recovery Wheel Assembly: Wheel(s) Spin Freely, Check Rotation, FLA. For each wheel, record Hp and L1, L2, L3 Volts/Amps.", 148, 137)
    ] },
    { title: "14.6. Power Exhaust Fan Assembly", items: [
      aa("Power Exhaust Fan Assembly: Alignment, Check Rotation, Nameplate Amps. For each fan, record Hp and L1, L2, L3 Volts/Amps. Record Band Size and VFD Frequency.", 148, 137)
    ] },
    { title: "14.7. Outside Air/Economizer Dampers", items: [
      aa("Outside Air/Economizer Dampers: Operation Check. Record Damper Actuator Type and Economizer Changeover Type and Operations. Damper Wiring Check. Gears Check.", 149, 138)
    ] },
    { title: "14.8. Unit Configuration", items: [
      aa("Unit Configuration: Water-Cooled Condenser, Air Cooled Condenser, No Water Leaks, Evaporative Condenser, Condenser Safety Check. Record Water Flow (GPM), Water Inlet Temperature (\u00b0F), and Water Outlet Temperature (\u00b0F).", 149, 138)
    ] },
    { title: "14.9. Compressors/DX Cooling", items: [
      aa("Compressors/DX Cooling: for each compressor, record L1, L2, L3 Volts/Amps, Head Pressure (PSIG), Suction Pressure (PSIG), and Crankcase Heater Amps.", 149, 138)
    ] },
    { title: "14.10. Refrigeration Systems", items: [
      aa("Refrigeration System 1 Full Capacity - Cooling Mode: record Pressure, Saturated Temperature, Line Temperature, Sub-cooling, and Superheat for Discharge, Suction, and Liquid.", 149, 138),
      aa("Refrigeration System 1 Reduced Capacity - Cooling Mode: record Pressure, Saturated Temperature, Line Temperature, Sub-cooling, and Superheat for Discharge, Suction, and Liquid.", 150, 139),
      aa("Refrigeration System 1 Full Capacity - Heating Mode (Heat Pump Only): record Pressure, Saturated Temperature, Line Temperature, Sub-cooling, and Superheat for Discharge, Suction, and Liquid.", 150, 139),
      aa("Refrigeration System 1 Reduced Capacity - Heating Mode (Heat Pump Only): record Pressure, Saturated Temperature, Line Temperature, Sub-cooling, and Superheat for Discharge, Suction, and Liquid.", 150, 139)
    ] },
    { title: "14.11. Air-Cooled Condenser Fans", items: [
      aa("Air-Cooled Condenser Fans: Alignment, Check Rotation, Nameplate Amps. For each fan, record Hp and L1, L2, L3 Volts/Amps.", 150, 139)
    ] },
    { title: "14.12. Water/Glycol System", items: [
      aa("1. Has the entire system been flushed and pressure checked?", 151, 140),
      aa("2. Has the entire system been filled with fluid?", 151, 140),
      aa("3. Has air been bled from the heat exchangers and piping?", 151, 140),
      aa("4. If glycol is used, is it the proper type and concentration (N/A if water)?", 151, 140),
      aa("5. Is there a minimum load of 50% of the design load?", 151, 140),
      aa("6. Has the water piping been insulated?", 151, 140),
      aa("7. What is the freezing point of the glycol (N/A if water)?", 151, 140)
    ] },
    { title: "14.13. Gas Heating", items: [
      aa("Gas Heating: Natural Gas, Propane, Purge Air from Lines, Verify Pilot Spark. For each stage, record Manifold Pressure (w.c.) inlet and Manifold Pressure (w.c.) outlet.", 151, 140)
    ] },
    { title: "14.14. Electric Heating", items: [
      aa("Electric Heating: record Stages. Limit Lockout, Aux. Limit Lockout. For each stage, record Volts/Amps.", 151, 140)
    ] },
    { title: "14.15. Electric Preheating", items: [
      aa("Electric Preheating: record Stages. Limit Lockout, Aux. Limit Lockout. For each stage, record Volts/Amps.", 152, 141)
    ] },
    { title: "14.16. Additional Findings", items: [
      aa("Additional Findings: record any additional findings.", 153, 142)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
