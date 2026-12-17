/* ICP RGV036-072 rooftop unit diagnostics. Transcribed from the manual named in source. */
(function (root) {
  function e(code, codes, kind, name, meaning, causes, checks, page, section, extra) {
    var o = { code: code, codes: codes, kind: kind, name: name, meaning: meaning, causes: causes, checks: checks, page: page, pageLabel: String(page), section: section };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var T11 = "Table 11 - LED Error Code Descriptions";
  var T13 = "Table 13 - IGC Board LED Alarm Codes";
  var T3 = "Table 3 - Fault Condition/Reset Trigger";
  var T4 = "Table 4 - Troubleshooting";
  var T12 = "Table 12 - Heating Service Troubleshooting";
  var NOTES = { note: "A 3 second pause exists between LED error code flashes. If more than one error code exists, all applicable codes will be displayed in numerical sequence. If pressure switch is stuck closed on a W1 call, then unit will sit idle, with no fault on the IGC. If lockout occurs, unit may be reset by interrupting power supply to unit for at least 5 seconds." };
  var fam = {
    id: "icp-rgv072",
    startupList: "icp-rgv072",
    brand: "ICP",
    family: "RGV072 6 ton single package rooftop gas heat/electric cooling, IGC LED codes and troubleshooting",
    label: "ICP RGV072 Rooftop Unit",
    modelPrefixes: ["RGV072"],
    modelNote: "ICP RGV072HFFA0AAAA rooftop unit. The Integrated Gas Unit Controller (IGC) has a self-diagnostic LED, seen through the view port. Type the number of LED flashes, like 5. The X-Vane supply fan motor fault conditions and the cooling and heating troubleshooting chart problems are also listed. Source: RGV036-072 service and maintenance instructions RGV-036-072-01SM.",
    source: {
      name: "RGV036-072 Service and Maintenance Instructions, Single Package Rooftop Gas Heat/Electric Cooling Unit with R-410A Refrigerant, 3 to 6 Nominal Tons, RGV-036-072-01SM (6-23)",
      url: "https://www.shareddocs.com/hvac/docs/1011/Public/03/RGV-036-072-01SM.pdf",
      note: "Official Carrier literature library (shareddocs.com) PDF. Page numbers are the printed manual pages."
    },
    refrigerant: true,
    codeNote: "The IGC contains a self-diagnostic LED (light-emitting diode). A single LED on the IGC provides a visual display of operational or sequential problems when the power supply is uninterrupted. When a break in power occurs, the IGC will be reset (resulting in a loss of fault history) and the indoor (evaporator) fan ON/OFF times will be reset. The LED error code can be observed through the view port.",
    entries: [
      e("ON", ["ON", "Normal"], "IGC LED", "Normal Operation", "LED indication ON: Normal Operation.", [], [], 34, T11),
      e("OFF", ["OFF"], "IGC LED", "Hardware Failure", "LED indication OFF: Hardware Failure. Action taken by control: No gas heating.", [], [
        "Probable cause: Loss of power to the IGC. Check 5 amp fuse on IGC, power to unit, 24V circuit breaker, transformer, and wiring to the IGC."
      ], 37, T13),
      e("1 Flash", ["1"], "IGC LED", "Evaporator Fan On/Off Delay Modified", "Indicates a code that is not an error. The unit will continue to operate when this code is displayed. On call for heat, fan starts up in less than 45 seconds.", [], [
        "Reset not recommended.",
        "Probable cause: High return air temperatures, slight back draft in OFF mode."
      ], 34, T11, NOTES),
      e("2 Flashes", ["2"], "IGC LED", "Limit Switch Fault", "LED indication 2 Flashes: Limit Switch Fault.", [], [
        "Refer to Tables 12 and 13 for additional troubleshooting information."
      ], 34, T11, { note: "Table 13 (IGC Board LED Alarm Codes) does not list 2 flashes. " + NOTES.note }),
      e("3 Flashes", ["3"], "IGC LED", "Flame Sense Fault", "LED indication 3 Flashes: Flame Sense Fault. Action taken by control: Indoor fan and inducer On.", [], [
        "Reset method: Flame sense normal. Power reset for LED reset.",
        "Probable cause: The IGC sensed a flame when the gas valve should be closed. Check wiring, flame sensor, and gas valve operation."
      ], 34, T11, NOTES),
      e("4 Flashes", ["4"], "IGC LED", "4 Consecutive Limit Switch Faults", "LED indication 4 Flashes: 4 Consecutive Limit Switch Faults. Action taken by control: No gas heating.", [], [
        "Reset method: Heat call (W) Off. Power reset for LED reset.",
        "Probable cause: 4 consecutive limit switch faults within a single call for heat. See Limit Switch Fault."
      ], 34, T11, NOTES),
      e("5 Flashes", ["5"], "IGC LED", "Ignition Lockout Fault", "LED indication 5 Flashes: Ignition Lockout Fault. Table 13 lists it as Ignition Fault. Action taken by control: No gas heating.", [], [
        "Reset method: Heat call (W) Off. Power reset for LED reset.",
        "Probable cause: Unit unsuccessfully attempted ignition for 15 minutes. Check igniter and flame sensor electrode spacing, gaps, etc. Check flame sense and igniter wiring. Check gas valve operation and gas supply. Check gas valve connections to IGC terminals. BRN lead must be on Pin 11."
      ], 34, T11, NOTES),
      e("6 Flashes", ["6"], "IGC LED", "Induced-Draft Motor Fault", "LED indication 6 Flashes: Induced-Draft Motor Fault. Action taken by control: If heat off: no gas heating. If heat on: gas valve Off and inducer On.", [], [
        "Reset method: Inducer sense normal, or heat call (W) Off.",
        "Probable cause: Inducer sense On when heat call Off, or inducer sense Off when heat call On. Check wiring, voltage, and operation of IGC motor. Check speed sensor wiring to IGC."
      ], 34, T11, NOTES),
      e("7 Flashes", ["7"], "IGC LED", "Rollout Switch Fault", "LED indication 7 Flashes: Rollout Switch Fault. Table 13 lists it as Rollout Switch Lockout. Action taken by control: Gas valve and igniter Off. Indoor fan and inducer On.", [], [
        "Reset method: Power reset.",
        "Probable cause: Rollout switch has opened. Check gas valve operation. Check induced-draft blower wheel is properly secured to motor shaft."
      ], 34, T11, NOTES),
      e("8 Flashes", ["8"], "IGC LED", "Internal Control Fault", "LED indication 8 Flashes: Internal Control Fault. Table 13 lists it as Internal Control Lockout. Action taken by control: No gas heating.", [], [
        "Reset method: Power reset.",
        "Probable cause: IGC has sensed internal hardware or software error. If fault is not cleared by resetting 24 v power, replace the IGC."
      ], 34, T11, NOTES),
      e("9 Flashes", ["9"], "IGC LED", "Software Lockout", "LED indication 9 Flashes: Software Lockout. Table 13 lists it as Temporary Software Lockout. Action taken by control: No gas heating.", [], [
        "Reset method: 1 hour auto reset, or power reset.",
        "Probable cause: Electrical interference is disrupting the IGC software."
      ], 34, T11, NOTES),

      e("Phase Failure", ["Phase Failure"], "Supply fan motor fault", "Phase Failure", "X-Vane fan motor fault condition. Reset trigger: Automatic.", [
        "One phase is missing or imbalanced. In this case the motor will come to a stop and then automatically restart when all phases are present."
      ], ["Troubleshooting the motor requires a voltmeter.", "1. Disconnect main power to the unit.", "2. Disconnect motor plug in supply section of the unit.", "3. Restore main unit power.", "4. Check for proper line voltage at motor power leads Black (PL1-1), Yellow (PL1-2), and Blue (PL1-3). Blue is only present on 3-phase motors."], 8, T3),
      e("Locked/Blocked Rotor", ["Locked Rotor", "Blocked Rotor"], "Supply fan motor fault", "Locked/Blocked Rotor", "X-Vane fan motor fault condition. Reset trigger: Automatic.", [
        "The rotor is blocked. Once the locking mechanism has been removed, the motor will automatically restart."
      ], [], 8, T3),
      e("Motor Over Heated", ["Motor Over Heated"], "Supply fan motor fault", "Motor Over Heated", "X-Vane fan motor fault condition. Reset trigger: Manual.", [
        "The motor will stop in the event the motor over heats. In this case there has to be a manual restart."
      ], [], 8, T3),
      e("Power Module Over Heated", ["Power Module Over Heated"], "Supply fan motor fault", "Power Module Over Heated", "X-Vane fan motor fault condition. Reset trigger: Manual.", [
        "The motor will stop in the event the electronics over heat. In this case there has to be a manual restart."
      ], [], 8, T3),
      e("Line under-voltage", ["Line under-voltage", "Under-voltage"], "Supply fan motor fault", "Line under-voltage", "X-Vane fan motor fault condition. Reset trigger: Automatic.", [
        "Once the line voltage returns within permitted operating range, the fan will automatically restart."
      ], [], 8, T3),
      e("Communication Error", ["Communication Error"], "Supply fan motor fault", "Communication Error", "X-Vane fan motor fault condition. Reset trigger: Automatic.", [
        "Internal communication error of the fan's electronics. The fan will restart automatically, if error is cleared."
      ], [], 8, T3),

      e("Compressor and Outdoor Fan Will Not Start", ["Compressor and Outdoor Fan Will Not Start"], "Cooling troubleshooting symptom", "Compressor and Outdoor Fan Will Not Start", "Symptom from Table 4 - Troubleshooting.", [
        "Power failure.",
        "Fuse blown or circuit breaker tripped.",
        "Defective thermostat, contactor, transformer, control relay, or capacitor.",
        "Insufficient line voltage.",
        "Incorrect or faulty wiring.",
        "Thermostat setting too high.",
        "High pressure switch tripped.",
        "Low pressure switch tripped.",
        "Freeze-up protection thermostat tripped."
      ], [
        "Call power company.",
        "Replace fuse or reset circuit breaker. Determine root cause.",
        "Replacement component.",
        "Determine cause and correct.",
        "Check wiring diagram and rewire correctly.",
        "Lower thermostat setting below room temperature.",
        "See problem 'Excessive head pressure.'",
        "Check system for leaks. Repair as necessary.",
        "See problem 'Suction pressure too low.'"
      ], 20, T4),
      e("Compressor Will Not Start but Outdoor Fan Runs", ["Compressor Will Not Start but Outdoor Fan Runs"], "Cooling troubleshooting symptom", "Compressor Will Not Start but Outdoor Fan Runs", "Symptom from Table 4 - Troubleshooting.", [
        "Faulty wiring or loose connections in compressor circuit.",
        "Compressor motor burned out, seized, or internal overload open.",
        "Defective run/start capacitor, overload, start relay.",
        "One leg of 3-phase power dead."
      ], [
        "Check wiring and repair or replace.",
        "Determine cause. Replace compressor or allow enough time for internal overload to cool and reset.",
        "Determine cause. Replace compressor or allow enough time for internal overload to cool and reset.",
        "Replace fuse or reset circuit breaker. Determine cause."
      ], 20, T4),
      e("Compressor Cycles (Other Than Normally Satisfying Thermostat)", ["Compressor Cycles"], "Cooling troubleshooting symptom", "Compressor Cycles (Other Than Normally Satisfying Thermostat)", "Symptom from Table 4 - Troubleshooting.", [
        "Refrigerant overcharge or undercharge.",
        "Defective compressor.",
        "Insufficient line voltage.",
        "Blocked outdoor coil or dirty air filter.",
        "Defective Run/Start capacitor, overload, start relay.",
        "Defective thermostat.",
        "Faulty outdoor-fan (cooling) or indoor-fan (heating) motor or capacitor.",
        "Restriction in refrigerant system.",
        "Defective loader plug."
      ], [
        "Recover refrigerant, evacuate system, and recharge to nameplate.",
        "Replace and determine cause.",
        "Determine cause and correct.",
        "Determine cause and correct.",
        "Determine cause and correct.",
        "Replace thermostat.",
        "Replace faulty part.",
        "Locate restriction and remove.",
        "Determine cause and replace."
      ], 20, T4),
      e("Compressor Operates Continuously", ["Compressor Operates Continuously"], "Cooling troubleshooting symptom", "Compressor Operates Continuously", "Symptom from Table 4 - Troubleshooting.", [
        "Dirty air filter.",
        "Unit undersized for load.",
        "Thermostat set too low (cooling).",
        "Low refrigerant charge.",
        "Air in system."
      ], [
        "Replaced filter.",
        "Decrease load or increase unit size.",
        "Reset thermostat.",
        "Locate leak; repair and recharge.",
        "Recover refrigerant, evacuate system, and recharge."
      ], 20, T4),
      e("Compressor Makes Excessive Noise", ["Compressor Makes Excessive Noise"], "Cooling troubleshooting symptom", "Compressor Makes Excessive Noise", "Symptom from Table 4 - Troubleshooting.", [
        "Outdoor coil dirty or restricted.",
        "Compressor rotating in the wrong direction."
      ], [
        "Clean coil or remove restriction.",
        "Reverse the 3-phase power leads as described in Start-Up."
      ], 20, T4),
      e("Excessive Head Pressure", ["Excessive Head Pressure"], "Cooling troubleshooting symptom", "Excessive Head Pressure", "Symptom from Table 4 - Troubleshooting.", [
        "Dirty outside.",
        "Dirty outdoor coil (cooling).",
        "Refrigerant overcharged.",
        "Air in system.",
        "Condensing air restricted or air short-cycling."
      ], [
        "Replace filter.",
        "Clean coil.",
        "Recover excess refrigerant.",
        "Recover refrigerant, evacuate system, and recharge.",
        "Determine cause and correct."
      ], 20, T4),
      e("Head Pressure Too Low", ["Head Pressure Too Low"], "Cooling troubleshooting symptom", "Head Pressure Too Low", "Symptom from Table 4 - Troubleshooting.", [
        "Low refrigerant charge.",
        "Compressor scroll plates defective.",
        "Restriction in liquid tube."
      ], [
        "Check for leaks; repair and recharge",
        "Replace compressor",
        "Remove restriction."
      ], 20, T4),
      e("Excessive Suction Pressure", ["Excessive Suction Pressure"], "Cooling troubleshooting symptom", "Excessive Suction Pressure", "Symptom from Table 4 - Troubleshooting.", [
        "High heat load.",
        "Compressor scroll plates defective.",
        "Refrigerant overcharge."
      ], [
        "Check for source and eliminate.",
        "Replace compressor.",
        "Recover excess refrigerant."
      ], 20, T4),
      e("Suction Pressure Too Low", ["Suction Pressure Too Low"], "Cooling troubleshooting symptom", "Suction Pressure Too Low", "Symptom from Table 4 - Troubleshooting.", [
        "Dirty air filter (cooling).",
        "Dirt or heavily iced outdoor coil (heating).",
        "Low refrigerant charge.",
        "Metering device or low side restricted",
        "Insufficient indoor airflow (cooling mode).",
        "Temperature too low in conditioned area.",
        "Field-installed filter drier restricted.",
        "Outdoor ambient temperature below 40F (cooling).",
        "Outdoor fan motor(s) not operating (heating)."
      ], [
        "Replace filter.",
        "Clean outdoor coil. Check defrost cycle operation.",
        "Check for leaks; repair and recharge.",
        "Remove source of restriction.",
        "Increase air quantity. Check filter and replace if necessary.",
        "Reset thermostat.",
        "Replace.",
        "Install low-ambient kit.",
        "Check fan motor operation."
      ], 20, T4),

      e("Burners Will Not Ignite", ["Burners Will Not Ignite"], "Heating troubleshooting problem", "Burners Will Not Ignite", "Problem from Table 12 - Heating Service Troubleshooting.", [
        "Misaligned spark electrodes.",
        "No gas at main burners.",
        "Water in gas line.",
        "No power to furnace.",
        "No 24-v power supply to control circuit.",
        "Miswired or loose connections.",
        "Burned-out heat anticipator in thermostat.",
        "Broken thermostat wires."
      ], [
        "Check flame ignition and sensor electrode positioning. Adjust as needed.",
        "Check gas line for air, purge as necessary. After purging gas line of air, allow gas to dissipate for at least 5 minutes before attempting to relight unit. Check gas valve.",
        "Drain water and install drip leg to trap water.",
        "Check power supply, fuses, wiring, and circuit breaker.",
        "Check transformer. Transformers with internal overcurrent protection require a cool down period before resetting.",
        "Check all wiring and wire nut connections.",
        "Replace thermostat.",
        "Run continuity check. Replace wires, if necessary."
      ], 36, T12),
      e("Inadequate Heating", ["Inadequate Heating"], "Heating troubleshooting problem", "Inadequate Heating", "Problem from Table 12 - Heating Service Troubleshooting.", [
        "Dirty air filter.",
        "Gas input to unit too low.",
        "Unit undersized for application.",
        "Restricted airflow.",
        "Blower speed too low.",
        "Limit switch cycles main burners.",
        "Too much outdoor air."
      ], [
        "Clean or replace filter as necessary.",
        "Check gas pressure at manifold. Clock gas meter for input. If too low, increase manifold pressure, or replace with correct orifices.",
        "Replace with proper unit or add additional unit.",
        "Clean filter, replace filter, or remove any restrictions.",
        "Use high speed tap, increase fan speed, or install optional blower, as suitable for individual units.",
        "Check thermostat heat anticipator settings, and temperature rise of unit. Adjust as needed.",
        "Adjust minimum position. Check economizer operation."
      ], 36, T12),
      e("Poor Flame Characteristics", ["Poor Flame Characteristics"], "Heating troubleshooting problem", "Poor Flame Characteristics", "Problem from Table 12 - Heating Service Troubleshooting.", [
        "Incomplete combustion (lack of combustion air) results in: Aldehyde odors, CO, sooting flame, or floating flame."
      ], [
        "Check all screws around flue outlets and burner compartment. Tighten as necessary.",
        "Cracked heat exchanger.",
        "Overfired unit - reduce input, change orifices, or adjust gas line or manifold pressure.",
        "Check vent for restriction. Clean as necessary.",
        "Check orifice to burner alignment."
      ], 36, T12),
      e("Burners Will Not Turn Off", ["Burners Will Not Turn Off"], "Heating troubleshooting problem", "Burners Will Not Turn Off", "Problem from Table 12 - Heating Service Troubleshooting.", [
        "Unit is locked into Heating mode for a one minute minimum."
      ], [
        "Wait until mandatory one minute time period has elapsed or reset power to unit."
      ], 36, T12)
    ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
