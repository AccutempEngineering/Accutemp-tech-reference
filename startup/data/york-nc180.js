(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
function yk(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "york-nc180",
  brand: "York",
  family: "NC180 15 ton split system air handler, 2-pipe DX cooling coil",
  label: "York NC180 Air Handler",
  modelPrefixes: ["NC180"],
  modelNote: "York NC180C00D6AAA2A: NC180, cooling only (C00), 3.0 HP motor (D), 208/230/460-3-60 (6), second generation. Steps are from the York installation manual 5282466-YIM-D-0620 for NC090-240 and ND120-240, including its Start-Up Sheet for commercial split systems 7.5 to 50.0 ton. Only the steps that apply to an NC180 evaporator blower are listed. The matching condensing unit has its own manual (5184118 for cooling units, 1192365 for heat pumps).",
  source: {
    name: "York Installation Manual: NC/ND090 to NC/ND240 Split System Air Handler Units, 5282466-YIM-D-0620 (June 2020), with Start-Up Sheet 1034350-UCL-E-0318",
    url: "https://docs.johnsoncontrols.com/ductedsystems/api/khub/documents/0PLYwcmO2szumVZ0rEirhA/content",
    note: "Official Johnson Controls Ducted Systems Knowledge Exchange PDF. Page numbers are the printed manual pages."
  },
  refrigerant: true,
  sections: [
    { title: "Inspection", items: [
      yk("As soon as a unit is received, it should be inspected for possible damage during transit. If damage is evident, the extent of the damage should be noted on the carrier's freight bill. A separate request for inspection by the carrier's agent should be made in writing.", 2)
    ] },
    { title: "Pre-Start-Up: Refrigerant Mains", items: [
      yk("Before beginning installation of the main lines, be sure that the evaporator section has not developed a leak in transit. Check pressure at the Schrader valve located on the header of each coil. If pressure still exists in the system, it can be assumed to be leak free. If pressure DOES NOT exist the section will need to be repaired before evacuation and charging is performed.", 11),
      yk("A filter-drier MUST be field-installed in the liquid line of every system to prevent dirt and moisture from damaging the system. Properly sized filter-driers are shipped with each condensing section.", 11, { notes: ["NOTE: Installing a filter-drier does not eliminate the need for the proper evacuation of a system before it is charged."] }),
      yk("A field-installed moisture indicating sight-glass should be installed in the liquid line(s) between the filter-drier and the evaporator coil. The moisture indicating sight-glass can be used to check for excess moisture in the system.", 11)
    ] },
    { title: "Pre-Start-Up: Air System and Electrical", items: [
      yk("Air System Adjustment: Refer to Tables 7 thru 17 to adjust the air system.", 13),
      yk("Electrical Connections: The electric box ships complete with contractor, transformer, relays, circuit breaker and terminal block for making field connections.", 13, { list: [
        "Refer to Unit Wiring Diagram located within the electrical box of the product.",
        "Install a power supply to meet the electrical requirements listed in Table 5.",
        "Provide a disconnect switch and fusing as required.",
        "Install interconnecting control wiring between condensing section, evaporator system and room thermostat."
      ] })
    ] },
    { title: "Start-Up Sheet: Reference (General Inspection)", items: [
      yk("Unit inspected for shipping, storage, or rigging damage", 47),
      yk("Unit installed with proper clearances", 47),
      yk("Unit installed within slope limitations", 47),
      yk("Refrigeration system checked for gross leaks (presence of oil)", 47),
      yk("Terminal screws and wiring corrections checked for tightness", 47),
      yk("Filters installed correctly and clean", 47),
      yk("Condensate drain trapped properly, refer to Installation Manual", 47),
      yk("All field wiring (power and control) complete", 47)
    ] },
    { title: "Start-Up Sheet: Refrigerant Line Inspection (System 1)", items: [
      yk("Record the refrigerant line inspection for System 1:", 47, { list: [
        "Is Condenser below Evaporator? Yes / No",
        "Total Line Length end to end: Ft.",
        "Vertical Lift in Ft.: Ft.",
        "Vertical Fall in Ft.: Ft.",
        "Number of Elbows?: Ea.",
        "Liquid Line Size: Ea.",
        "Suction Line Size: Ea.",
        "Solenoid Valve? Yes / No",
        "Check Valves? Yes / No",
        "Check Valves / Solenoid arrangements installed as per the Ducted Systems Piping Guide: Yes / No",
        "Oil Separator? Yes / No",
        "Accumulator? Yes / No",
        "TXV - Hard shutoff: Yes / No",
        "Heatpump: Yes / No"
      ] })
    ] },
    { title: "Start-Up Sheet: Air Moving Inspection", items: [
      yk("Alignment of drive components", 47),
      yk("Belt tension adjusted properly", 47),
      yk("Blower pulleys tight on shaft, bearing set screws tight, wheel tight to shaft", 47),
      yk("Pressure switch or transducer tubing installed properly", 47)
    ] },
    { title: "Belt Tension (Supply Fan)", items: [
      yk("Procedure for adjusting belt tension:", 36, { list: [
        "1. Loosen four nuts (top and bottom) of the Belt Adjust/ Motor Mounting Bracket (A).",
        "2. Loosen Lock Nut (C).",
        "3. Adjust by turn Belt Tensioning Bolt (B).",
        "4. Use belt tension checker to apply a perpendicular force to one belt at the midpoint of the span as shown. Deflection distance of 4mm (5/32\") is obtained. To determine the deflection distance from normal position, use a straight edge from sheave to sheave as reference line. The recommended deflection force is as follows: Tension new belts at the max. deflection force recommended for the belt section. Check the belt tension at least two times during the first 24 hours of operation. Any retensioning should fall between the min. and max. deflection force values.",
        "5. After adjusting re-tighten nuts (A) and Lock Nut (C)."
      ], notes: ["Figure 25: Belt Adjustment."] }),
      yk("Twin Belt Drive Adjustment (180-240 Models Only): Check to see if both belts drive at the same speed. Do this by making a mark across both belts. Turn the drive several revolutions by hand. If the mark has not separated, the belts are traveling at the same speed.", 36),
      yk("Twin groove blower motor pulleys should be installed with the shaft set screw (A) towards the motor (see Figure 26).", 36, { list: [
        "If necessary to align pulleys, the housing of the twin groove motor pulley may extend 25% of its length beyond end of motor shaft.",
        "Always align twin groove pulleys using the stationary web."
      ] }),
      yk("The blower motor pulleys are adjustable by half turns. Select required RPM from Airflow Performance tables and adjust pulley.", 37)
    ] },
    { title: "Start-Up Sheet: Operating Measurements, Air Flow", items: [
      yk("Fan operates with proper rotation (All VFD equipped units with the optional Manual Bypass must be phased for correct blower rotation with the Bypass switch set in the LINE position): ID Fans / Exh. Fans / Cond. Fans", 48),
      yk("Record the air flow measurements:", 48, { list: [
        "Pressure drop across dry evaporator coil (At maximum design CFM): IWC",
        "External Static Pressure: IWC",
        "Return Static Pressure: IWC",
        "Supply Static Pressure: IWC",
        "Supply Air CFM Using Dry Coil Chart: CFM",
        "Final Adjusted Supply Air CFM: CFM"
      ] }),
      yk("1. Consult the proper airflow to pressure drop table to obtain the actual airflow at the measured pressure differential.", 48),
      yk("2. Was a motor pulley adjustment or change required to obtain the control airflow? Was it necessary to increase or decrease the airflow to meet the design conditions? If the motor pulley size was changed, measure the outside diameters of the motor and blower pulleys and record those diameters here:", 48, { list: [
        "Blower Motor HP: FLA:",
        "Pulley Pitch Diameter: Turns Out:",
        "Blower Pulley Pitch Diameter: Fixed Sheave",
        "Final Turns Out:"
      ] })
    ] },
    { title: "Supply Air CFM Check (Dry Coil Pressure Drop)", items: [
      yk("To check the supply air CFM after the initial balancing has been completed:", 34, { list: [
        "1. Drill two (2) 5/16-inch holes in the side panel as shown in Figure 23.",
        "2. Insert at least 8 inches of 1/4 inch tubing into each of these holes for sufficient penetration into the airflow on both sides of the evaporator coil.",
        "3. Using an inclined manometer, determine the pressure drop across a dry evaporator coil. Since the moisture on an evaporator coil may vary greatly, measuring the pressure drop across the wet coil under field conditions would be inaccurate. To assure a dry coil, the refrigerant system should be de-activated while the test is being run.",
        "4. Knowing the pressure drop across a dry coil, the actual CFM through the unit can be determined from the curves shown in Figure 24."
      ] }),
      yk("If the CFM is above or below the specified value, the supply air motor pulley may have to be readjusted. After one hour of operation, check the belt and pulleys for tightness and alignment.", 34, { notes: ["Failure to properly adjust the total system air quantity can result in extensive blower damage.", "After readings have been obtained, remove the tubes and seal up the drilled holes in the side panel. 5/16 inch dot plugs (P/N 029-12880) are available from your local Source 1 parts distribution center."] })
    ] },
    { title: "Start-Up Sheet: Electrical Data", items: [
      yk("Record: T1 - T2 Volts; T2 - T3 Volts; Control Voltage Volts; T1 - T3 Volts.", 48),
      yk("Supply Fan Motor: record Nameplate AMPS and Measured (List All Three Amperages) AMPS.", 48, { notes: ["The condenser fan and compressor rows on this sheet are for the condensing unit."] })
    ] },
    { title: "Sequence of Operation", items: [
      yk("Continuous Blower: Set the room thermostat fan switch to \"ON\". The 24V signal provided to the \"G1\" terminal directly from the thermostat or from the condenser / heat pump closes the coil of the fan motor relay (BR1).", 37, { list: [
        "Relay BR1 controls the coil for contactor M1.",
        "Contactor M1 controls the indoor fan motor FM1."
      ] }),
      yk("Intermittent Blower: Set the room thermostat fan switch to \"AUTO\" and set the system switch to \"AUTO\" or \"HEAT\". During a call for cooling or heating, the 24V signal provided to the \"G1\" terminal directly from the thermostat or from the condenser / heat pump closes the coil of the fan motor relay (BR1).", 37, { list: [
        "Relay BR1 controls the coil for contactor M1.",
        "Contactor M1 controls the indoor fan motor FM1."
      ] }),
      yk("Dual Stage, 2-Pipe Evaporator Unit (NC120-240): When the thermostat calls for the first stage of cooling (Y1), a 24V signal is provided to the \"S1\" terminal directly from the condenser / heat pump. This signal closes the coil of the solenoid control relay (RY1). The evaporator coil operates the lower refrigeration system only.", 37),
      yk("When the thermostat calls for the second stage of cooling (Y2), a 24V signal is provided to the \"S2\" terminal directly from the condenser / heat pump. This signal closes the coil of the solenoid control relay (RY2). The relays RY1 and RY2 operating in series then energize the solenoid valve (1LLS) allowing refrigerant to flow through the upper refrigeration system.", 37, { notes: ["NOTE: The unit controls are designed to allow lead-lag compressor operation. When both compressors are operating, the solenoid valve opens. If either compressor stops, its matching solenoid control relay closes thus closing shutting down the upper refrigeration system."] })
    ] },
    { title: "Start-Up Sheet: Operating Measurements, Cooling, and Refrigerant Safeties", items: [
      yk("Operating Measurements - Cooling: record for each stage (First, Second if equipped): Discharge Pressure; Discharge Temp.; Liquid Line Pressure At Service Valve; Liquid Line Temp.; Subcooling; Suction Pressure; Suction Temp.; Superheat.", 49, { list: [
        "1. Liquid line temperature should be taken before filter/drier.",
        "2. Subtract 10 psi from discharge pressure for estimated liquid line pressure.",
        "3. If Power valve installed, contact Technical Service."
      ] }),
      yk("Record air temperatures: Outside air temperature; Return Air Temperature; Mixed Air Temperature; Supply Air Temperature (db, wb, RH%).", 49),
      yk("Refrigerant Safeties: Prove Compressor Rotation (3 phase only) by guage pressure", 49),
      yk("Refrigerant Safeties: Prove High Pressure Safety, All Systems", 49),
      yk("Refrigerant Safeties: Prove Low Pressure Safety, All Systems", 49)
    ] },
    { title: "Start-Up Sheet: Staging Controls and Final Inspection", items: [
      yk("Verify Proper Operation of Heating/Cooling Staging Controls: Create a cooling demand at the Thermostat, BAS System or Smart Equipment. Verify that cooling/economizer stages are energized.", 50),
      yk("Verify that all operational control set points have been set to desired value", 50),
      yk("Verify that all access panels have been closed and secured", 50, { notes: ["The other Final Inspection rows on the sheet (setpoints and schedules, unit control board software options, backup file) are for units with a unit control board."] })
    ] },
    { title: "Maintenance", items: [
      yk("Filters must be cleaned or replaced as often as necessary to assure good airflow and filtering action.", 37, { list: [
        "To remove filters through the side of the unit, remove the solid side panel from either end of the unit.",
        "To remove the filters from the front of the unit, open access panel. The filters can be lifted out through the access panel."
      ] }),
      yk("The drain pan should be inspected regularly to assure proper drainage.", 37),
      yk("Blower bearings and motor bearings are permanently lubricated.", 37)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
