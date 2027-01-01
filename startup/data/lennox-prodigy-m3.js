(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
var II = "Installation Instructions 506765-05, page ";
var SG = "Prodigy 2.0 Setup Guide 507241-07, page ";
function ii(t, page, extra) { var s = { t: t, page: page, pageLabel: II + page }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
function sg(t, page, extra) { var s = { t: t, page: page, pageLabel: SG + page, notes: ["Prodigy 2.0 (M3 Unit Controller) Setup Guide 507241-07."] }; for (var k in (extra || {})) { if (k === "notes") s.notes = s.notes.concat(extra[k]); else s[k] = extra[k]; } return s; }
root.STARTUP_LISTS.push({
  id: "lennox-prodigy-m3",
  faultList: "lennox-prodigy-m3",
  brand: "Lennox",
  family: "Energence LGH/LCH242H, 300H, 360H (20 to 30 ton) rooftop with Prodigy 2.0 (M3) unit controller",
  label: "Lennox Energence LGH/LCH242H-360H Rooftop (Prodigy 2.0 M3)",
  modelPrefixes: ["LGH242H", "LCH242H", "LGH300H", "LCH300H", "LGH360H", "LCH360H"],
  allowPartialModel: true,
  modelNote: "Lennox Energence gas/electric (LGH) and electric/electric (LCH) rooftop units, 242H (20 ton), 300H (25 ton) and 360H (30 ton), with the Prodigy 2.0 (M3) unit controller. Covers only the models on the cover of Installation Instructions 506765-05. Other Lennox rooftops with an M3 controller are not covered by this checklist; use the installation instructions for that unit. Steps are from Installation Instructions 506765-05 and the Prodigy 2.0 (M3 Unit Controller) Setup Guide 507241-07. Variable air volume, multi-staged air volume and hot gas reheat start-up sections are left out. Where a value depends on the model or option, verify it on the unit nameplate / manual.",
  source: {
    name: "Lennox Installation Instructions, LGH/LCH242H (20 Ton), LGH/LCH300H (25 Ton), LGH/LCH360H (30 Ton) Gas and Cooling Packaged Units, 506765-05 (4/2022), and Lennox Prodigy 2.0 (M3 Unit Controller) Setup Guide, 507241-07 (5/2022)",
    url: "https://www.lennox.com/dA/aa94154487/506765-05a.pdf",
    note: "Official Lennox PDFs. The Setup Guide is at https://www.lennox.com/dA/2b19b90e67/507241-07b.pdf. Each step names its document and printed page."
  },
  refrigerant: true,
  sections: [
    { title: "Checks Before Power", items: [
      ii("Check unit for shipping damage. Receiving party should contact last carrier immediately if shipping damage is found.", 2),
      ii("These instructions are intended as a general guide and do not supersede local codes in any way. Authorities having jurisdiction should be consulted before installation.", 2),
      ii("IMPORTANT - The crankcase heater must be energized for 24 hours before attempting to start compressor. Set thermostat so there is no demand to prevent compressors from cycling.", 17),
      ii("Do not apply power or close disconnect switch until installation is complete. Refer to start-up directions. Refer closely to unit wiring diagram.", 8),
      ii("A-Preliminary Checks", 17, { k: "info" }),
      ii("1- Make sure that unit is installed in accordance with the installation instructions and applicable codes.", 17),
      ii("2- Inspect all electrical wiring, both field- and factory-installed, for loose connections. Tighten as required.", 17),
      ii("3- Check to ensure that refrigerant lines do not rub against the cabinet or against other refrigerant lines.", 17),
      ii("4- Check voltage at disconnect switch. Voltage must be within range listed on nameplate. If not, consult power company and have voltage condition corrected before starting unit.", 17),
      ii("5- Make sure filters are in place before start-up.", 17),
      ii("Gas units: After all connections have been made, check all piping connections for gas leaks. Also check existing unit gas connections up to the gas valve; loosening may occur during installation. Use a leak detection solution or other preferred means. Do not use matches, candles or other sources of ignition to check for gas leaks.", 6),
      sg("Quick Start Guide: Check rooftop unit electrical power for proper voltage and phasing. Check gas train components.", 84)
    ] },
    { title: "Supply Voltage and Phase", items: [
      ii("Refer to unit nameplate for minimum circuit ampacity and maximum fuse size.", 8),
      ii("1- Units are factory-wired for 230/460/575 volt supply. For 208V supply, remove the insulated terminal cover from the 208V terminal on the control transformer. Move the wire from the transformer 230V terminal to the 208V terminal. Place the insulated terminal cover on the unused 230V terminal.", 8, { notes: ["Verify the unit voltage on the unit nameplate."] }),
      ii("Units Equipped With Optional VFD or Voltage or Phase Detection - The Unit Controller checks the incoming power during start-up. If the voltage or phase is incorrect, the Unit Controller will display an alarm and the unit will not start.", 12),
      ii("Three Phase Scroll Compressor Voltage Phasing. Three phase scroll compressors must be phased sequentially to ensure correct compressor and blower* rotation and operation. Compressor and blower are wired in phase at the factory. Power wires are color-coded as follows: line 1-red, line 2-yellow, line 3-blue.", 12, { list: [
        "1- Observe suction and discharge pressures and blower* rotation on unit start-up.",
        "2- Suction pressure must drop, discharge pressure must rise and blower* rotation must match rotation marking.",
        "If pressure differential is not observed or blower* rotation is not correct:",
        "3- Disconnect all remote electrical power supplies.",
        "4- Reverse any two field-installed wires connected to the line side of S48 disconnect or TB13 terminal strip. Do not reverse wires at blower contactor.",
        "5- Make sure the connections are tight.",
        "Discharge and suction pressures should operate at their normal start-up ranges.",
        "*Supply air VFD motors should rotate in the correct direction; verify scroll compressor rotation separately. Contact technical support if the VFD blower is rotating incorrectly."
      ] }),
      ii("Units Equipped With A VFD - The blower rotation will always be correct. Checking blower rotation is not a valid method of determining voltage phasing for incoming power.", 12),
      sg("The M3 unit controller has the ability to detect that the rooftop unit power source has the correct frequency, phasing and voltage levels. When this feature is enabled, the detection of frequency and phasing is determined at power-on and the voltage level is continuously monitored. If any of these is out of range, then an alarm is logged and the rooftop unit operation is locked out.", 37, { list: [
        "Alarms detected at power-on start up: 121 - LINE FREQ DOES NOT MATCH UNIT CONFIG; 126 - LINE PHASING DOES NOT MATCH UNIT CONFIG.",
        "Alarms 121 and 126 require removing the power and correcting the issue before restoring the rooftop operation."
      ] })
    ] },
    { title: "Blower Rotation and Belt", items: [
      ii("A-Blower Operation. Initiate blower only (G) demand at thermostat according to instructions provided with thermostat.", 12),
      ii("Three phase scroll compressors: suction pressure must drop, discharge pressure must rise and blower* rotation must match rotation marking.", 12, { notes: ["*Supply air VFD motors should rotate in the correct direction; verify scroll compressor rotation separately."] }),
      ii("C-Determining Unit CFM", 12, { k: "info", notes: ["Variable Air Volume Units: refer to the Variable Air Volume Start-Up section. Multi-Staged Air Volume Units: refer to Multi-Stage Air Volume Start-Up section to set additional blower speeds."] }),
      ii("1- The following measurements must be made with a dry indoor coil. Run blower at full speed without a cooling demand. Measure the indoor blower shaft RPM. Air filters must be in place when measurements are taken.", 12, { notes: ["Record: blower shaft RPM ____."] }),
      ii("2- With all access panels in place, measure static pressure external to unit (from supply to return). Blower performance data is based on static pressure readings taken in locations shown in figure 19.", 12, { notes: ["Note - Static pressure readings can vary if not taken where shown.", "Record: external static pressure ____ in. w.c."] }),
      ii("3- Referring to Page 15, use static pressure and RPM readings to determine unit CFM. Use Page 16 when installing units with any of the optional accessories listed.", 12, { notes: ["Record: unit CFM ____."] }),
      ii("4- The blower RPM can be adjusted at the motor pulley. Loosen Allen screw and turn adjustable pulley clockwise to increase CFM. Turn counterclockwise to decrease CFM. See figure 18. Do not exceed minimum and maximum number of pulley turns as shown in table 4.", 12, { notes: ["Table 4: A section belt, no minimum to 5 turns open; B section belt, 1 to 6 turns open (no minimum when B belt is used on pulleys 6 in. O.D. or larger)."] }),
      ii("D-Blower Belt Adjustment. Maximum life and wear can be obtained from belts only if proper pulley alignment and belt tension are maintained. Tension new belts after a 24-48 hour period of operation. This will allow belt to stretch and seat grooves. Make sure blower and motor pulley are aligned. See figure 20 for blowers not equipped with a tensioner and figure 21 for blowers equipped with an optional tensioner.", 12)
    ] },
    { title: "M3 Controller Setup and Test Mode", items: [
      sg("2. Start-Up Procedure", 3, { k: "info" }),
      sg("a. Turn on unit and dismiss alarm messages as necessary by pressing the BACK button.", 3),
      sg("b. Press the SCROLL button down arrow repeatedly to navigate to the SETUP option and press the SELECT button. Press the SELECT button again for the INSTALL option. This will start the configuration process.", 3, { notes: ["NOTE: The system needs to be in a normal operating mode as seen on display (NO DEMAND, COOLING, HEATING, IDLE, etc)."] }),
      sg("SETUP > INSTALL wizard: LANGUAGE; DATE/TIME; DISPLAY UNITS F/C; MODEL NUMBER (located on unit nameplate); CONFIGURATION ID 1 and CONFIGURATION ID 2 (see white sticker titled ORIGINAL FACTORY UNIT CONFIGURATION located on the right side of the control box near the M3 controller); CATALOG NUMBER and SERIAL NUMBER (located on unit nameplate); RTU DESCRIPTION.", 15),
      sg("Running the SETUP / INSTALL wizard allows the installer to verify that all fields have been completed as required.", 8, { notes: ["Model number, configuration ID 1 and 2, catalog number, serial number and RTU description are all key items required to be completed for the system to operate correctly."] }),
      sg("c. To verify operation navigate to SERVICE > TEST menu.", 3),
      sg("Quick Start Guide: a. Turn on unit and dismiss alarm messages as necessary. b. Follow SETUP > INSTALL menu to properly configure unit. c. Be sure unit is in normal operating mode as seen in display (COOLING, HEATING, IDLE, etc). d. To verify operation use SERVICE > TEST menu.", 84),
      sg("SERVICE > TEST options: COOL (COOL 1 to COOL 4), HEAT (HEAT 1 to HEAT 4), BLOWER (BLOWER HI, BLOWER LOW, PROVING SWITCH), DAMPER POSITION, FANS, DEHUMIDIFIER, OUTPUTS SERVICE RELAY.", 20, { notes: ["Available menu options are dependent on hardware configuration.", "Heartbeat LED steady on green: unit in configuration / test mode (not in normal mode) (page 4)."] }),
      ii("The Unit Controller will operate the unit from a thermostat or zone sensor based on the System Mode. The default System Mode is the thermostat mode. Refer to the Unit Controller Setup Guide to change the System Mode.", 9, { notes: ["Network types: SETUP > NETWORK INTEGRATION (Setup Guide page 84)."] })
    ] },
    { title: "Cooling Start-Up and Charge Check", items: [
      ii("B-Start-Up", 17, { k: "info", notes: ["VFD Units: refer to the Optional VFD Start-Up section."] }),
      ii("1- Initiate first and second stage cooling demands according to instructions provided with thermostat.", 17),
      ii("2- First-stage thermostat demand will energize compressors 1 and 2. Second-stage thermostat demand will energize compressors 3 and 4. On units with an economizer, when outdoor air is acceptable, a first-stage demand will energize the economizer; a second-stage demand will energize compressors 1 and 2.", 17),
      ii("3- Units contain four refrigerant circuits or systems. Evaporator and condenser coil refrigerant circuits 1 and 2 make up stage 1 cooling. Evaporator and condenser refrigerant circuits 3 and 4 make up stage 2 cooling. See figure 24 or 25.", 17),
      ii("4- Each refrigerant circuit is separately charged with R410A refrigerant. See unit rating plate for correct amount of charge.", 18),
      ii("5- Refer to Cooling Operation and Adjustment section for proper method to check refrigerant charge.", 18),
      ii("Manifold gauge sets used with systems charged with R410A refrigerant must be capable of handling the higher system operating pressures. The gauges should be rated for use with pressures of 0-800 on the high side and a low side of 30 in. vacuum to 250 psi with dampened speed to 500 psi. Gauge hoses must be rated for use at up to 800 psi of pressure with a 4000 psi burst rating.", 19),
      ii("D-Refrigerant Charge and Check. WARNING - Do not exceed nameplate charge under any condition.", 19),
      ii("This unit is factory charged and should require no further adjustment. If the system requires additional refrigerant, reclaim the charge, evacuate the system, and add required nameplate charge.", 19, { notes: ["Note - System charging is not recommended below 60 F (15 C). In temperatures below 60 F (15 C), the charge must be weighed into the system."] }),
      ii("If weighing facilities are not available, or to check the charge, use the following procedure:", 19, { k: "info", notes: ["IMPORTANT - Charge unit in standard cooling mode."] }),
      ii("1- Make sure outdoor coil is clean. Attach gauge manifolds and operate unit at full CFM in cooling mode with economizer disabled until system stabilizes (approximately five minutes). Make sure all outdoor air dampers are closed.", 19),
      ii("2- Check each system separately with all stages operating. Compare the normal operating pressures (see tables 6 - 10) to the pressures obtained from the gauges. Check unit components if there are significant differences.", 19, { notes: ["Note - Pressures are listed for sea level applications.", "Record each circuit: suction ____ psig, discharge ____ psig."] }),
      ii("3- Measure the outdoor ambient temperature and the suction pressure. Refer to the appropriate circuit charging curve to determine a target liquid temperature.", 19, { notes: ["Record: outdoor ambient ____ F, suction ____ psig, target liquid temperature ____ F."] }),
      ii("4- Use the same thermometer to accurately measure the liquid temperature (near the liquid service tap).", 19, { list: [
        "If measured liquid temperature is higher than the target liquid temperature, add refrigerant to the system.",
        "If measured liquid temperature is lower than the target liquid temperature, recover some refrigerant from the system."
      ], notes: ["Record: measured liquid temperature ____ F."] }),
      ii("5- Add or remove charge in increments. Allow the system to stabilize each time refrigerant is added or removed.", 19),
      ii("6- Continue the process until measured liquid temperature agrees with the target liquid temperature. Do not go below the target liquid temperature when adjusting charge. Note that suction pressure can change as charge is adjusted.", 19),
      ii("7- Example LGH/LCH242H Circuit 1: At 95 F outdoor ambient and a measured suction pressure of 130 psig, the target liquid temperature is 98 F. For a measured liquid temperature of 106 F, add charge in increments until measured liquid temperature agrees with the target liquid temperature.", 19, { k: "info" })
    ] },
    { title: "Gas Heat Start-Up (LGH Gas Units)", items: [
      ii("FOR YOUR SAFETY READ BEFORE LIGHTING. BEFORE LIGHTING smell all around the appliance area for gas. Be sure to smell next to the floor because some gas is heavier than air and will settle on the floor.", 33),
      ii("Use only your hand to push in or turn the gas control knob. Never use tools. If the knob will not push in or turn by hand, do not try to repair it, call a qualified service technician. Force or attempted repair may result in a fire or explosion.", 33),
      ii("This unit is equipped with an automatic spark ignition system. There is no pilot. In case of a safety shutdown, move thermostat switch to OFF and return the thermostat switch to HEAT to reset ignition control.", 33, { notes: ["WARNING: Danger of explosion. Can cause injury or death. Do not attempt to light manually. Unit has a direct spark ignition system."] }),
      ii("For natural gas units, operating pressure at the unit gas connection must be a minimum of 4.7 in. w.c. (1.17 kPa) and a maximum of 10.5 in. w.c. (2.60 kPa). For LP/propane gas units, operating pressure at the unit gas connection must be a minimum of 11 in. w.c. (2.74 kPa) and a maximum of 13.5 in. w.c. (3.36 kPa).", 5, { notes: ["From Connect Gas Piping (Gas Units).", "A 1/8 in. N.P.T. plugged tap is located on gas valve for test gauge connection.", "Record: inlet pressure ____ in. w.c."] }),
      ii("A-Placing Unit In Operation. Gas Valve Operation for Honeywell VR8305Q (Figure 27) Series Gas Valve", 34, { k: "info", notes: ["WARNING: Danger of explosion and fire. Can cause injury or product or property damage. You must follow these instructions exactly."] }),
      ii("1- Set thermostat to lowest setting.", 34),
      ii("2- Turn off all electrical power to appliance.", 34),
      ii("3- This appliance is equipped with an ignition device which automatically lights the burner. Do not try to light the burner by hand.", 34),
      ii("4- Open or remove the heat section access panel.", 34),
      ii("5- Turn the knob on the gas valve clockwise to OFF. Do not force.", 34),
      ii("6- Wait five minutes to clear out any gas. If you then smell gas, STOP! Immediately call your gas supplier from a neighbor's phone. Follow the gas supplier's instructions. If you do not smell gas, go to the next step.", 34),
      ii("7- Turn the knob on the gas valve counterclockwise to ON. Do not force.", 34),
      ii("8- Close or replace the heat section access panel.", 34),
      ii("9- Turn on all electrical power to unit.", 34),
      ii("10- Set thermostat to desired setting.", 34),
      ii("11- The ignition sequence will start.", 34),
      ii("12- If the appliance does not light the first time (gas line not fully purged), it will attempt up to two more ignitions before locking out.", 34),
      ii("13- If lockout occurs, repeat steps 1 through 10.", 34),
      ii("14- If the appliance will not operate, follow the instructions Turning Off Gas to Appliance and call your service technician or gas supplier.", 34),
      ii("Heating sequence: 1- On a heating demand the combustion air inducer starts immediately. 2- Combustion air pressure switch proves inducer operation. After a 30-second pre-purge, power is allowed to ignition control. 3- Spark ignitor energizes and gas valve solenoid opens. 4- Spark ignites gas, ignition sensor proves the flame and combustion continues.", 35, { k: "info" }),
      ii("C-Heating Adjustment. Main burners are factory-set and do not require adjustment. Gas manifold pressures should match pressures shown in table 11.", 35, { list: [
        "Natural gas: 1st stage 1.6 (+/- 0.2), 2nd stage 3.7 (+/- 0.3).",
        "Propane (LP) gas: 1st stage 5.5 (+/- 0.2), 2nd stage 10.5 (+/- 0.3)."
      ], notes: ["Table 11 does not print units; verify on the unit nameplate / manual.", "Record: GV1 low fire ____, high fire ____; GV2 low fire ____, high fire ____."] }),
      ii("High Altitude Derate. Refer to table 2 for high altitude adjustments. 2000-4500 ft: see unit nameplate. 4500 and above: derate 2% / 1000 ft above sea level. Units installed at 0-2000 feet do not need to be modified.", 7, { notes: ["Record: altitude ____."] }),
      ii("The input rate and temperature rise must be set per the unit rating plate.", 3, { notes: ["Record: return air temp ____, supply air temp ____, temperature rise ____ F."] }),
      ii("B-Limit Controls. Limit controls are factory-set and are not adjustable. Two limits are located on the drip shield in the blower compartment. See figure 28.", 35, { notes: ["Check: primary limits operate (start-up report, page 52)."] })
    ] },
    { title: "Electric Heat Start-Up (LCH Units)", items: [
      ii("Electric heat will stage on and cycle with thermostat demand. Number of stages of electric heat will vary depending on electric heat assembly. See electric heat wiring diagram on unit for sequence of operation.", 35, { notes: ["Start-up report: return air temp ____, supply air temp ____, limits operate, electric heat amps (page 52)."] })
    ] },
    { title: "Optional Economizer Settings", items: [
      ii("On a cooling demand, outdoor air is used for free cooling instead of first-stage compressor(s) when outdoor air is suitable.", 42),
      ii("To enable the economizer, if installed, go to SETUP > INSTALL and go through the wizard. When reaching Configuration ID 1, position 2 will need to be set to the applicable type of economizer.", 42, { list: [
        "M = Motorized Outdoor Air Damper Only",
        "T = Economizer - Temperature (Note: Used for both set point and offset temperature control.)",
        "G = Economizer - Global",
        "S = Economizer - Single Enthalpy",
        "D = Economizer - Dual Enthalpy"
      ] }),
      ii("B-Damper Minimum Position Setting. Use the following menu path to modified the minimum damper positions for both high and low operations.", 42, { list: [
        "SETUP > TEST & BALANCE > DAMPER > MIN DAMPER POSITION BLOWER ON HIGH = .%",
        "SETUP > TEST & BALANCE > DAMPER > MIN DAMPER POSITION BLOWER ON LOW = .%"
      ], notes: ["Record: min damper position blower on high ____%, blower on low ____%."] }),
      sg("Economizer Checkout. The following checkout procedures are completed with unit energized. Confirm proper operation of the heartbeat LED.", 30, { notes: ["CAUTION: Power exhaust fans will be functional. To prevent operation of power exhaust fans, disconnect power to unit and then PED jack/plug P/J18."] }),
      sg("Step 1. Go to SERVICE > TEST > DAMPER > POSITION > DAMPER POSITION ACTUAL: 0.0%. a. The motor will slowly modulate to the closed position. b. Change DAMPER POSITION ACTUAL to 100.0%. The motor will slowly modulate to the fully opened position. c. If the motor does not respond, go to step 2. If the motor does respond properly, go to the appropriate mode of operation checkout.", 30),
      sg("Step 2. Output voltage check. a. Adjust the DAMPER POSITION ACTUAL to 0.0% position. b. Measure the voltage on P262 between pin 3 (VOT damper control) and pin 2 (GND) using pin 1 as common. Voltage should read approximately 2 VDC. c. Adjust the DAMPER POSITION ACTUAL to 100.0% position. d. Measure the voltage on P262 between pin 3 (VOT damper control) and pin 2 (GND) using pin 1 as common. Voltage should read approximately 10 volts DC. If not, check wiring and trouble shoot system.", 30, { notes: ["NOTE: Allow approximately 90 seconds for actuator to react.", "Record: damper output ____ VDC at 0%, ____ VDC at 100%."] })
    ] },
    { title: "Final Checks: Start-Up Report", items: [
      ii("Inspections and Checks: Damage? If yes, reported to. Verify factory and field-installed accessories. Check electrical connections. Tighten if necessary.", 52),
      ii("Supply voltage: L1-L2 ______ L1-L3 ______ L2-L3 ______. If unit contains a 208-230/240 volt transformer: check primary transformer tap; transformer secondary voltage ______.", 52),
      ii("Cooling Checks: Compressor Rotation. Ambient Temp. ______ Return Air Temp. ______ Supply Air Temp. ______ Compressor Amps and Volts, Discharge and Suction Pressures, Condenser Fan Amps, CC Heater Amps for compressors 1 to 4.", 52),
      ii("Blower Checks: Pulley/Belt Alignment, Blower Rotation, Set Screws Tight, Belt Tension. Nameplate Amps ______ Volts ______. Motor Amps L1 ______ L2 ______ L3 ______; Volts L1-L2 ______ L1-L3 ______ L2-L3 ______.", 52),
      ii("Heating Checks - Gas: Fuel type Nat. or LP. Inlet Pressure ______ in. w.c. Return Air Temp. ______ Supply Air Temp. ______ Altitude ______. Primary Limits Operate. CO2 %. Manifold Pressure GV1 and GV2, Low Fire and High Fire.", 52),
      ii("Heating Checks - Electric: Return Air Temp. ______ Supply Air Temp. ______ Limits Operate. Amps.", 52),
      ii("Accessory Checks: Power Exhaust Amps 1 ______ 2 ______. Economizer Operation: Min. Pos., Motor travel full open/close. Control Type.", 52),
      ii("The unit operating conditions (including airflow, cooling operation, ignition, input rate, temperature rise and venting) must be verified according to these installation instructions.", 3)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
