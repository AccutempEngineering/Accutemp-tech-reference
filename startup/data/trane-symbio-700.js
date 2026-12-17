(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Trane Precedent Cooling and Gas/Electric, Ultra High Efficiency 12.5 to 25 Tons, with Symbio 700 controls, RT-SVX077B-EN (August 2023):
// General Unit Requirements checklist, Pre-Start chapter, Unit Start-Up chapter (Compressor Start-Up, Hot Gas Reheat, Gas Heat Units, Final System Setup)
function tr(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "trane-symbio-700-precedent",
  faultList: "trane-symbio-700-precedent",
  brand: "Trane",
  family: "Symbio 700 controls, Precedent gas/electric rooftop 12.5 to 25 tons (YZJ150 to YZJ300)",
  label: "Trane Symbio 700 (Precedent 12.5 to 25 ton)",
  modelPrefixes: ["YZJ"],
  modelNote: "Trane Precedent cooling and gas/electric ultra high efficiency rooftop units, 12.5 to 25 tons, with Symbio 700 controls. Written from the unit Installation, Operation, and Maintenance manual: General Unit Requirements checklist, Pre-Start, and Unit Start-Up.",
  source: { name: "Trane Packaged Rooftop Air Conditioners Precedent Cooling and Gas/Electric Ultra High Efficiency 12.5 to 25 Tons, Installation, Operation, and Maintenance, RT-SVX077B-EN, August 2023", url: "https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Installation%20Operation%20and%20Maintenance/RT-SVX077B-EN_08192023.pdf", note: "Official Trane eLibrary PDF. Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: true,
  sections: [
    { title: "General Unit Requirements (installation checklist)", items: [
      tr("The following checklist is a summary of the steps required to successfully install a commercial unit. Installers should use this checklist to validate what is required in the installation process. It does not replace the detailed instructions called out in the applicable sections of this manual.", 22, { k: "info" }),
      tr("Check the unit for shipping damage and material shortage. File a freight claim and notify appropriate sales representative.", 23),
      tr("Verify correct model, options, and voltage from unit nameplate.", 23),
      tr("Verify the installation location of the unit will provide the required clearance for proper operation.", 23),
      tr("Assemble and install the roof curb (if applicable). Refer to the latest version of the curb installation instructions that ships with each curb kit.", 23),
      tr("Fabricate and install ductwork. Secure ductwork to curb.", 23),
      tr("If applicable, install pitch pocket for power supply through building roof.", 23),
      tr("Rig the unit.", 23),
      tr("Set the unit on the curb and verify the unit is level.", 23),
      tr("Confirm unit-to-curb seal is tight, without buckles or cracks.", 23),
      tr("Install and connect a condensate drain line to the evaporator drain connection.", 23)
    ] },
    { title: "Pre-Start", items: [
      tr("Use the checklist provided below in conjunction with the General Unit Requirements checklist to confirm the unit is properly installed and ready for operation.", 35, { k: "info" }),
      tr("Check all electrical connections for tightness and point of termination accuracy.", 35),
      tr("Verify that the condenser airflow will be unobstructed.", 35),
      tr("Verify that the condenser fan and indoor blower turn freely without rubbing and are properly tightened on the shafts.", 35),
      tr("Verify that a condensate trap is installed and the piping is properly sized and pitched.", 35),
      tr("Verify that the correct size and number of filters are in place.", 35),
      tr("Inspect the interior of the unit for tools and debris and install all panels in preparation for starting the unit.", 35)
    ] },
    { title: "Pre-Start: Voltage Imbalance", items: [
      tr("Three phase electrical power to the unit must meet stringent requirements for the unit to operate properly.", 35, { k: "info" }),
      tr("1. Measure each leg (phase-to-phase) of the power supply. Each reading must fall within the utilization range stamped on the unit nameplate. If any of the readings do not fall within the proper tolerances, notify the power company to correct this situation before operating the unit.", 35, { notes: [
        "Excessive three phase voltage imbalance between phases will cause motors to overheat and eventually fail. The maximum allowable voltage imbalance is 2 percent."
      ] }),
      tr("2. Measure and record the voltage between phases 1, 2, and 3 and calculate the amount of imbalance as follows:", 35, { list: [
        "% Voltage Imbalance = 100 x (AV - VD) / AV, where:",
        "AV (Average Voltage) = (Volt1 + Volt2 + Volt3) / 3",
        "V1, V2, V3 = Line Voltage Readings",
        "VD = Line Voltage reading that deviates the farthest from the average voltage."
      ], notes: [
        "Example: If the voltage readings of the supply power measured 221, 230, and 227, the average volts would be: (221 + 230 + 227) / 3 = 226 Avg.",
        "VD (reading farthest from average) = 221. The percentage of Imbalance equals: 100 x (226 - 221) / 226 = 2.2%",
        "The 2.2 percent imbalance in this example exceeds the maximum allowable imbalance of 2.0 percent. This much imbalance between phases can equal as much as a 20 percent current imbalance with a resulting increase in motor winding temperatures that will decrease motor life."
      ] }),
      tr("3. If the voltage imbalance is over 2 percent, notify the proper agencies to correct the voltage problem before operating this equipment.", 35)
    ] },
    { title: "Pre-Start: Electrical Phasing (Three Phase Motors)", items: [
      tr("The compressor motor(s) and the supply fan motor are internally connected for the proper rotation when the incoming power supply is phased as A, B, C.", 35, { k: "info" }),
      tr("Proper electrical supply phasing can be quickly determined and corrected before starting the unit by using an instrument such as an Associated Research Model 45 Phase Sequence Indicator and following the steps below.", 35, { k: "info" }),
      tr("1. Turn the field supplied disconnect switch that provides power to the main power terminal block or to the line side of the optional factory mounted disconnect switch OFF.", 36),
      tr("2. Connect the phase sequence indicator leads to the terminal block or to the line side of the optional factory mounted disconnect switch as follows:", 36, { list: [
        "a. Brown (phase A) to L1",
        "b. Orange (phase B) to L2",
        "c. Yellow (phase C) to L3"
      ] }),
      tr("3. Close the field supplied main power disconnect switch or circuit protector switch that provides the supply power to the unit.", 36, { notes: [
        "Note: Upon closing main power disconnect and the unit mounted disconnect switch or circuit breaker, the phase monitor will verify proper phasing. If LED on face of the monitor is red, correct supply power fault."
      ] }),
      tr("4. Observe the ABC and CBA phase indicator lights on the face of the sequencer. The ABC indicator light will glow if the phase is ABC. If the CBA indicator light glows, open the disconnect switch or circuit protection switch and reverse any two power wires.", 36),
      tr("5. Restore the main electrical power and recheck the phasing. If the phasing is correct, open the disconnect switch or circuit protection switch and remove the phase sequence indicator.", 36)
    ] },
    { title: "Pre-Start: Compressor Crankcase Heaters", items: [
      tr("Each compressor can be equipped with a crankcase heater (Some units include crankcase heater as standard). The proper operation of the crankcase heater is important to maintain an elevated compressor oil temperature during the off cycle to reduce oil foaming during compressor starts.", 36, { k: "info", notes: [
        "Oil foaming occurs when refrigerant condenses in the compressor and mixes with the oil. In lower ambient conditions, refrigerant migration to the compressor could increase.",
        "When the compressor starts, the sudden reduction in crankcase pressure causes the liquid refrigerant to boil rapidly causing the oil to foam. This condition could damage compressor bearings due to reduced lubrication and could cause compressor mechanical failures."
      ] }),
      tr("1. Before starting the unit in the cooling mode, flip the system switch OFF.", 36),
      tr("2. Turn the main power disconnect ON and allow the crankcase heater to operate a minimum of 8 hours.", 36),
      tr("1. Before closing the main power disconnect switch, confirm the system selection switch is OFF and the fan selection switch is in the AUTO position.", 36),
      tr("2. Close the main power disconnect switch and the unit mounted disconnect switch, if applicable.", 36, { notes: [
        "Note: When closing main power disconnect and the unit mounted disconnect switch or circuit breaker, the phase monitor will verify proper phasing. If LED on face of the monitor is red, correct supply power fault."
      ] })
    ] },
    { title: "Pre-Start: Symbio Controls", items: [
      tr("The Symbio 700 supports a Service Test Mode that can be used to energize the various components of the system, either to support general system startup tasks or to support troubleshooting. The user can initiate Service Test Mode through the controller user interfaces, including the Symbio Service and Installation mobile application.", 36, { k: "info" }),
      tr("The modes shown below can be initiated. Depending on the equipment configuration, the controller will energize the appropriate outputs. A user-selected timeout value will determine how long the controller will remain in any given state once initiated. For detailed information on how each Service Test State is interpreted based on the equipment configuration, see ACC-APG002*-EN, Symbio 700 for Precedent Packaged Rooftop Air-Conditioners Application Guide. See Figure 33, Symbio 700 service test mode.", 37, { k: "info" })
    ] },
    { title: "Unit Start-Up: Sequence of Operation", items: [
      tr("See ACC-APG002*-EN, Application Guide, Symbio 700 Controller with Precedent Packaged Rooftop Air-Conditioners.", 38, { k: "info" }),
      tr("Note: For complete Gas Heat User information, Operation, Start-up, Shutdown and Maintenance refer to \"Gas Heat Operation and Maintenance,\" p. 53.", 38, { k: "info" })
    ] },
    { title: "Unit Start-Up: Compressor Start-Up", items: [
      tr("1. Attach a set of service gauges on the suction and discharge gauge ports for each circuit.", 40, { notes: [
        "Proceed to the next Service Test step if continuing from previous component start-up or until the desired start-up component test is started."
      ] }),
      tr("2. After the compressor and condenser fan have started and operated for approximately 30 minutes, observe the operating pressures. Compare the operating pressures to the label on the access panel.", 41),
      tr("3. Check system superheat. Follow the instruction listed on the superheat charging curve. Superheat should be within ±5ºF of the superheat chart value.", 41),
      tr("4. Repeat steps 1 through 4 for each refrigerant circuit.", 41),
      tr("5. To stop the SERVICE TEST, flip the main power disconnect switch OFF or proceed to the next component start-up procedure. Remove electromechanical test mode connections (if applicable).", 41)
    ] },
    { title: "Unit Start-Up: Hot Gas Reheat", items: [
      tr("1. Set the unit to Service Test step Reheat.", 41),
      tr("2. Once the unit is in the reheat test mode, verify the three way valve has shifted to the reheat position and that the supply temperature rises 10ºF more than when in cooling mode stage 2.", 41),
      tr("3. Monitor the suction pressure for 15 minutes. The suction pressure should remain within 5 psi of normal cooling operation.", 41),
      tr("4. If the unit has a two speed outdoor fan and if the outdoor air temperature is below 70°F, verify that the OD fan is in low speed.", 41),
      tr("5. Clamp an amp meter around one of 1st stage heater power wires at the heater contactor.", 41),
      tr("6. Using the Service Test Guide in Figure 33, p. 37, continue the SERVICE TEST start-up procedure for each compressor circuit.", 41),
      tr("7. Select the next desired Service Test Mode if continuing from previous component start up or exit Service Test if complete.", 41)
    ] },
    { title: "Unit Start-Up: Gas Heat Units", items: [
      tr("1. Open the main disconnect switch to shut the unit off and to reset the RTRM.", 41),
      tr("2. Follow the Test Guide in Figure 33, p. 37 to start the unit in the heating mode.", 41),
      tr("3. Momentarily jump across the Test 1 and Test 2 terminals on LTB1 one additional time if continuing from previous component start-up or until the desired start-up component test is started.", 41, { notes: [
        "Note: When starting the unit for the first time or servicing the heaters, start the heater with the main gas supply turned OFF."
      ] }),
      tr("4. Once the ignition system and components have been checked, open the main power disconnect switch to reset the unit.", 41)
    ] },
    { title: "Unit Start-Up: Final System Setup", items: [
      tr("After completing all of the pre-start and start-up procedures outlined in the previous sections (i.e., operating the unit in each of its modes through all available stages of cooling and heating), perform these final checks before leaving the unit.", 41, { k: "info" }),
      tr("1. Program the Night Setback (NSB) panel (if applicable) for proper unoccupied operation. Refer to the programming instructions for the specific panel.", 41),
      tr("2. Verify that the Remote panel system selection switch, fan selection switch, and zone temperature settings for automatic operation are correct.", 41),
      tr("3. Inspect the unit for misplaced tools, hardware, and debris.", 41),
      tr("4. Verify all exterior panels including the control panel doors and condenser grilles are secured in place.", 41),
      tr("5. Close the main disconnect switch or circuit protector switch that provides the supply power to the unit's terminal block or the unit mounted disconnect switch.", 41)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
