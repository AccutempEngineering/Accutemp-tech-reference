(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
function rg(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
var CL1 = "Start-Up Checklist, CL-1";
var CL2 = "Start-Up Checklist, CL-2";
root.STARTUP_LISTS.push({
  id: "icp-rgv072",
  faultList: "icp-rgv072",
  brand: "ICP",
  family: "RGV072 6 ton single package rooftop gas heat/electric cooling unit",
  label: "ICP RGV072 Rooftop Unit",
  modelPrefixes: ["RGV072"],
  modelNote: "ICP RGV072HFFA0AAAA: RGV072, 6 ton, 208/230-3-60 (H), high heat (F), direct drive X-Vane fan, medium static (F), no outdoor air options (A). Steps are from the RGV036-072 service and maintenance instructions RGV-036-072-01SM (Pre-Start-Up/Start-Up, pages 60 to 62) and the start-up checklist at the back of the RGV036-072 installation instructions RGV-036-072-01SI. The hot gas re-heat start-up section of the checklist is left out because this unit has no hot gas re-heat.",
  source: {
    name: "RGV036-072 Service and Maintenance Instructions, RGV-036-072-01SM (6-23), and RGV036-072 Installation Instructions, RGV-036-072-01SI (10-22), Start-Up Checklist",
    url: "https://www.shareddocs.com/hvac/docs/1011/Public/03/RGV-036-072-01SM.pdf",
    note: "Official Carrier literature library (shareddocs.com) PDFs; the installation instructions are at https://www.shareddocs.com/hvac/docs/1011/Public/06/RGV-036-072-01SI.pdf. Page numbers are the printed manual pages."
  },
  refrigerant: true,
  sections: [
    { title: "Pre-Start-Up: Inspect and Prepare the Unit", items: [
      rg("Proceed as follows to inspect and prepare the unit for initial start-up:", 60, { k: "info" }),
      rg("1. Remove all access panels.", 60),
      rg("2. Read and follow instructions on all WARNING, CAUTION, and INFORMATION labels attached to, or shipped with, unit.", 60),
      rg("3. Make the following inspections:", 60, { list: [
        "a. Inspect for shipping and handling damages such as broken lines, loose parts, or disconnected wires, etc.",
        "b. Inspect for oil at all refrigerant tubing connections and on unit base. Detecting oil generally indicates a refrigerant leak. Leak-test all refrigerant tubing connections using electronic leak detector, halide torch, or liquid-soap solution.",
        "c. Inspect all field-wiring and factory-wiring connections. Be sure that connections are completed and tight. Be sure that wires are not in contact with refrigerant tubing or sharp edges.",
        "d. Inspect coil fins. If damaged during shipping and handling, carefully straighten fins with a fin comb."
      ] }),
      rg("4. Verify the following conditions:", 60, { list: [
        "a. Make sure that condenser-fan blade are correctly positioned in fan orifice. See Condenser Fan Adjustment section for more details.",
        "b. Make sure that air filter(s) is in place.",
        "c. Make sure that condensate drain trap is filled with water to ensure proper drainage.",
        "d. Make sure that all tools and miscellaneous loose parts have been removed."
      ] })
    ] },
    { title: "Start-Up, General", items: [
      rg("Unit Preparation: Make sure that unit has been installed in accordance with installation instructions and applicable codes.", 60),
      rg("Additional Installation/Inspection: Inspect the field-installed accessories for proper installation, making note of which ones do or do not require configuration changes. Inspect the SAT sensor for relocation as intended during installation. Inspect special wiring as directed below.", 60),
      rg("Gas Piping: Check gas piping for leaks.", 60, { notes: ["FIRE, EXPLOSION HAZARD: Disconnect gas piping from unit when pressure testing at pressure greater than 0.5 psig (3450 Pa). Pressures greater than 0.5 psig will cause gas valve damage resulting in hazardous condition. If gas valve is subjected to pressure greater than 0.5 psig, it must be replaced before use. When pressure testing field-supplied gas piping at pressures of 0.5 psig or less, a unit connected to such piping must be isolated by closing the manual gas valve(s)."] }),
      rg("Return-Air Filters: Ensure correct filters are installed in unit (see Appendix B - Physical Data). Do not operate unit without return-air filters.", 61),
      rg("Outdoor-Air Inlet Screens: Outdoor-air inlet screen must be in place before operating unit.", 61),
      rg("Compressor Mounting: Compressors are internally spring mounted. Do not loosen or remove compressor hold down bolts.", 61),
      rg("Internal Wiring: Check all electrical connections in unit control boxes. Tighten as required.", 61),
      rg("Refrigerant Service Ports: Each unit system has two 1/4 in. SAE flare (with check valves) service ports: one on the suction line, and one on the compressor discharge line. Be sure that caps on the ports are tight.", 61)
    ] },
    { title: "Compressor Rotation (3-Phase)", items: [
      rg("Scroll compressors can only compress refrigerant if rotating in the right direction. Reverse rotation for extended times can result in internal damage to the compressor. Scroll compressors are sealed units and cannot be repaired on site location.", 61, { k: "info" }),
      rg("On 3-phase units with scroll compressors, it is important to be certain compressor is rotating in the proper direction. To determine whether or not compressor is rotating in the proper direction:", 61, { list: [
        "1. Connect service gauges to suction and discharge pressure fittings.",
        "2. Energize the compressor.",
        "3. The suction pressure should drop and the discharge pressure should rise, as is normal on any start-up."
      ] }),
      rg("If the suction pressure does not drop and the discharge pressure does not rise to normal levels:", 61, { list: [
        "1. Note that the evaporator fan is probably also rotating in the wrong direction.",
        "2. Turn off power to the unit and install lockout tag.",
        "3. Reverse any 2 of the unit power leads.",
        "4. Re-energize to the compressor. Check pressures. The suction and discharge pressure levels should now move to their normal start-up levels."
      ], notes: ["NOTE: When the compressor is rotating in the wrong direction, the unit will make an elevated level of noise and will not provide cooling."] })
    ] },
    { title: "Cooling", items: [
      rg("Set space thermostat to OFF position. To start unit, turn on main power supply. Set system selector switch at COOL position and fan switch at AUTO. position. Adjust thermostat to a setting below room temperature. Compressor starts on closure of contactor.", 61),
      rg("Check unit charge. Refer to Refrigerant Charge section on page 15.", 61),
      rg("Reset thermostat at a position above room temperature. Compressor will shut off. Evaporator fan will shut off after a 30-second delay.", 61),
      rg("To shut off unit, set system selector switch at OFF position. Resetting thermostat at a position above room temperature shuts unit off temporarily until space temperature exceeds thermostat setting.", 61)
    ] },
    { title: "Main Burner and Heating", items: [
      rg("Main burners are factory set and should require no adjustment.", 61, { k: "info" }),
      rg("To check ignition of main burners and heating controls, move thermostat setpoint above room temperature and verify that the burners light and evaporator fan is energized. Check heating effect, then lower the thermostat setting below the room temperature and verify that the burners and evaporator fan turn off.", 61),
      rg("Heating:", 62, { list: [
        "1. Purge gas supply line of air by opening union ahead of the gas valve. If gas odor is detected, tighten union and wait 5 minutes before proceeding.",
        "2. Turn on electrical supply and manual gas valve.",
        "3. Set system switch selector at HEAT position and fan switch at AUTO. or ON position. Set heating temperature lever above room temperature.",
        "4. The induced-draft motor will start.",
        "5. After a call for heating, the main burners should light within 5 seconds. If the burner does not light, then there is a 22 second delay before another 5 second try. If the burner still does not light, the time delay is repeated. If the burner does not light within 15 minutes, there is a lockout. To reset the control, break the 24 v power to W1.",
        "6. The evaporator-fan motor will turn on 45 seconds after burner ignition.",
        "7. The evaporator-fan motor will turn off in 45 seconds after the thermostat temperature is satisfied.",
        "8. Adjust airflow to obtain a temperature rise within the range specified on the unit nameplate."
      ], notes: ["NOTE: The default value for the evaporator-fan motor on/off delay is 45 seconds. The Integrated Gas Unit Controller (IGC) modifies this value when abnormal limit switch cycles occur. Based upon unit operating conditions, the on delay can be reduced to 0 seconds and the off delay can be extended to 180 seconds. When one flash of the LED is observed, the evaporator-fan on/off delay has been modified."] }),
      rg("Check gas pressures for this high heat 3-phase unit on natural gas:", 29, { list: [
        "Natural gas supply line pressure, RGV****F/T (High Heat), 048-072: minimum 5.0 in. wg (1245 Pa), maximum 13.0 in. wg (3240 Pa) (Table 7).",
        "Natural gas manifold pressure, RGV****F/T (High Heat), 048-072: high fire 3.5 in. wg (872 Pa) (Table 8).",
        "LOW FIRE, 1.7 in. wg (423 Pa), applies to the following 3-phase voltage units only: RGV036*E and RGV048/060/072*F."
      ] }),
      rg("To shut off unit, set system selector switch at OFF position. Resetting heating selector lever below room temperature will temporarily shut unit off until space temperature falls below thermostat setting.", 62)
    ] },
    { title: "Ventilation (Continuous Fan)", items: [
      rg("Set fan and system selector switches at ON and OFF positions, respectively. Evaporator fan operates continuously to provide constant air circulation. When the evaporator-fan selector switch is turned to the OFF position, there is a 30 second delay before the fan turns off.", 62)
    ] },
    { title: "Start-Up Checklist: Pre-Start-Up", items: [
      rg("Verify that all packaging materials have been removed from unit. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify installation of outdoor air hood. (Y/N)", 47, { pageLabel: CL1, notes: ["This unit has no outdoor air options (A)."] }),
      rg("Verify installation of flue exhaust and inlet hood. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify that condensate connection is installed per instructions. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify that all electrical connections and terminals are tight. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify ground integrity with a continuity test. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify gas pressure to unit gas valve is within specified range. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Check gas piping for leaks. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Check that indoor-air filters are clean and in place. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Check that outdoor air inlet screens are in place. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify that unit is level. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify that fan assembly is free of obstructions and rotor spins freely. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify that scroll compressors are rotating in the correct direction. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify installation of thermostat. (Y/N)", 47, { pageLabel: CL1 }),
      rg("Verify that crankcase heaters have been energized for at least 24 hours. (Y/N)", 47, { pageLabel: CL1 })
    ] },
    { title: "Start-Up Checklist: Start-Up Readings", items: [
      rg("Electrical: record Supply Voltage L1-L2, L2-L3, L3-L1; Compressor Amps 1 L1, L2, L3; Compressor Amps 2 L1, L2, L3; Supply Fan Amps L1, L2, L3.", 47, { pageLabel: CL1 }),
      rg("Temperatures: record Outdoor-Air Temperature (F DB); Return-Air Temperature (F DB, F WB); Cooling Supply Air Temperature (F); Gas Heat Supply Air (F).", 47, { pageLabel: CL1 }),
      rg("Pressures: record Gas Inlet Pressure (in. wg); Gas Manifold Pressure STAGE 1 and STAGE 2 (in. wg); Refrigerant Suction CIRCUIT A and CIRCUIT B (PSIG); Refrigerant Discharge CIRCUIT A and CIRCUIT B (PSIG).", 48, { pageLabel: CL2 }),
      rg("Verify Refrigerant Charge using Charging Charts. (Y/N)", 48, { pageLabel: CL2 }),
      rg("Economizer minimum vent and changeover settings to job requirements (if equipped). (Y/N)", 48, { pageLabel: CL2 }),
      rg("Verify smoke detector unit shutdown by utilizing magnet test. (Y/N)", 48, { pageLabel: CL2, notes: ["Only if a smoke detector is installed."] })
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
