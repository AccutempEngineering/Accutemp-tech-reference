/* Trane IntelliPak with Symbio 800 diagnostics. Transcribed from the Trane Help Center article named in source. */
(function (root) {
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push({
 "id": "trane-symbio-800-intellipak",
 "brand": "Trane",
 "family": "IntelliPak rooftop with Symbio 800 controls, controller diagnostics",
 "label": "Trane Symbio 800 (IntelliPak)",
 "modelPrefixes": [],
 "modelNote": "Trane IntelliPak commercial packaged rooftop units with Symbio 800 controls. Pick this list from the Product menu. Type the diagnostic text shown under Active Alarms or Historic Alarms on the Front Panel, like Compressor Contactor Failure or Low Air Temperature Freezestat. Letters and numbers in the text, like CprsrXY or Manf X, stand for the circuit, compressor, manifold or burner number.",
 "source": {
  "name": "Trane Commercial HVAC Help Center, IntelliPak Symbio 800 Troubleshooting (diagnostics table from the Programming Guide for IntelliPak with Symbio 800, RT-SVP011), updated November 25, 2026",
  "url": "https://support.trane.com/hc/en-us/articles/36092328897293-IntelliPak-Symbio-800-Troubleshooting",
  "note": "Trane-hosted Help Center article. The article is a web page with no page numbers, so each entry cites the article."
 },
 "startupList": "trane-symbio-800-intellipak",
 "refrigerant": true,
 "codeNote": "Diagnostics are the text displayed on the Front Panel under Active Alarms and Historic Alarms. Warning: may or may not affect unit operation. Normal Shutdown: orderly termination of component control. Immediate Shutdown: overrides all normal timers and component control and all outputs are turned off. Latching diagnostics require manual entry at the user interface to clear. Non-latching diagnostics are typically cleared by normal unit operation. Reset Level Local requires manual entry at the Front Panel; Remote can be cleared from other user interfaces or from the Front Panel. The Condition / Response column describes the conditions at the time of the alarm and what the unit does during the alarm.",
 "entries": [
  {
   "code": "Airflow Assembly Failure X",
   "codes": [
    "Airflow Assembly Failure X",
    "Airflow Assembly Failure X where X is \"1\" or \"2\"",
    "Airflow Assembly Failure"
   ],
   "kind": "Warning",
   "name": "Airflow Assembly Failure X",
   "meaning": "Displayed as: Airflow Assembly Failure X where X is \"1\" or \"2\". Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The unit is configured with Traq and the OA Damper > 50% and the Outdoor Airflow Local <= 0.02 * Design Air Flow for 10 consecutive seconds the diagnostic will be generated. The diagnostic will be cleared when Outdoor Airflow > 0.02 * Design Air Flow for 20 consecutive seconds. Possible causes: Tubing failure, wiring, and calibration solenoid failure. Approximately 0.25vdc at 0.0 iwc. Increasing voltage with increasing pressure. Traq air flow control is inhibited and the unit will fall back to alternate minimum ventilation control."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Airflow Press X Measurement Failure",
   "codes": [
    "Airflow Press X Measurement Failure",
    "Airflow Press X Measurement Failure where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "Airflow Press X Measurement Failure",
   "meaning": "Displayed as: Airflow Press X Measurement Failure where X is \"1\" or \"2\". Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Diagnostic triggers if the null voltage delta reported from the sensor while performing zero calibration is greater than the \"Max Air Flow Press Calibration Limit\" Ventilation behavior: This diagnostic inhibits Traq air flow control and the unit will fall back to alternate minimum ventilation control."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Air Handler Phase Monitor",
   "codes": [
    "Air Handler Phase Monitor"
   ],
   "kind": "Warning",
   "name": "Air Handler Phase Monitor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching With Firmware Versions 4.10.002 or >. Reset level: Remote.",
   "causes": [
    "If the three phased wiring is detected out of sequence by the phase monitor, the on-board relay will open causing the binary input to open. The unit will communicate the phase monitor diagnostic. The unit will continue to operate. The phase monitor will also open its on board relay when there is a loss of a phase or a 20% voltage imbalance between phases."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Compressor Contactor Failure CprsrXY",
   "codes": [
    "Compressor Contactor Failure CprsrXY",
    "Compressor Contactor Failure CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\"",
    "Compressor Contactor Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Compressor Contactor Failure CprsrXY",
   "meaning": "Displayed as: Compressor Contactor Failure CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching.",
   "causes": [
    "The compressor failed to prove off when commanded to shut down. If a compressor proving input is reporting that the compressor is still running 6 seconds after the Symbio 800 has Commanded it Off; then, this diagnostic shall be active, and the circuit will be shut down. Circuit X compressors will be commanded Off. Condenser fan operation and EXV valve control will continue in case the compressor is physically On."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Compressor Failed to Start CprsrXY",
   "codes": [
    "Compressor Failed to Start CprsrXY",
    "Compressor Failed to Start CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\"",
    "Compressor Failed to Start"
   ],
   "kind": "Normal Shutdown",
   "name": "Compressor Failed to Start CprsrXY",
   "meaning": "Displayed as: Compressor Failed to Start CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\". Target: Circuit. Severity: Normal Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "The compressor failed to start when commanded. The controller detected that the input was not proven. This could be the result of a compressor protection module fault. Circuit X operation will be inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Compressor Unexpected Proving CprsrXY",
   "codes": [
    "Compressor Unexpected Proving CprsrXY",
    "Compressor Unexpected Proving CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\"",
    "Compressor Unexpected Proving"
   ],
   "kind": "Immediate Shutdown",
   "name": "Compressor Unexpected Proving CprsrXY",
   "meaning": "Displayed as: Compressor Unexpected Proving CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Generated if the compressor proving contact has been open for 6 continuous seconds and the compressor is commanded off; then, subsequently closes for 6 continuous seconds indicating a compressor has started un-commanded. Circuit X operation will be inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condensate Overflow",
   "codes": [
    "Condensate Overflow"
   ],
   "kind": "Immediate",
   "name": "Condensate Overflow",
   "meaning": "Target: Unit. Severity: Immediate. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "A High condensate level was detected. This diagnostic will be generated, and the unit will shut down, if a high condensate level is detected for the first two times within a 72 hour period. The diagnostic will reset and the unit will be allowed to start if the condensate level drops below the trip point. This diagnostic indicates a problem with the mechanical float valve or the water drain piping. However it is assumed that this is a temporary problem and does not require service. If a third high condensate level is detected within 72 a period a Condensate Overflow Lockout diagnostic is generated. Note: VOM/EOM Behavior - During these modes this diagnostic changes behavior to a warning diagnostic and the active mode will be honored."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condensate Overflow Lockout",
   "codes": [
    "Condensate Overflow Lockout"
   ],
   "kind": "Immediate",
   "name": "Condensate Overflow Lockout",
   "meaning": "Target: Unit. Severity: Immediate. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "A High condensate level was detected. The lockout Will be generated if a high condensate level is detected a third time within a 72 hour period. This is indicating a recurring problem with the mechanical float valve or the water drain and may require service. Note: VOM/EOM Behavior - During these modes this diagnostic changes behavior to a warning diagnostic and the active mode will be honored."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condenser Fan Fault XY",
   "codes": [
    "Condenser Fan Fault XY",
    "Condenser Fan Fault XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\", or \"D\"",
    "Condenser Fan Fault"
   ],
   "kind": "Warning",
   "name": "Condenser Fan Fault XY",
   "meaning": "Displayed as: Condenser Fan Fault XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\", or \"D\". Target: Circuit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "One or more EC motor faults can cause this general fault. Call Service Support for assistance. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching.",
    "Warning, Latching*: Condenser Fan X failure with other fans available: No action.",
    "Immediate Shutdown, Latching*: Condenser Fan X failure with other fans not available: Circuit is locked out."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condenser Fan Motor Locked XY",
   "codes": [
    "Condenser Fan Motor Locked XY",
    "Condenser Fan Motor Locked XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\" or \"D\"",
    "Condenser Fan Motor Locked"
   ],
   "kind": "Warning",
   "name": "Condenser Fan Motor Locked XY",
   "meaning": "Displayed as: Condenser Fan Motor Locked XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\" or \"D\". Target: Circuit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Motor shaft is prevented from rotating. * The Latching behavior for this diagnostic is latched in the drive. When the motor diagnostics are reset, this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching.",
    "Warning, Latching*: Condenser Fan X failure with other fans available: No action.",
    "Immediate Shutdown, Latching*: Condenser Fan X failure with other fans not available: Circuit is locked out."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condenser Fan Motor Phase Loss XY",
   "codes": [
    "Condenser Fan Motor Phase Loss XY",
    "Condenser Fan Motor Phase Loss XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\" or \"D\"",
    "Condenser Fan Motor Phase Loss"
   ],
   "kind": "Warning",
   "name": "Condenser Fan Motor Phase Loss XY",
   "meaning": "Displayed as: Condenser Fan Motor Phase Loss XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\" or \"D\". Target: Circuit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Loss of at least one phase on input voltage source. * The Latching behavior for this diagnostic is latched in the drive. When the motor diagnostics are reset, this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching.",
    "Warning, Latching*: Condenser Fan X failure with other fans available: No action.",
    "Immediate Shutdown, Latching*: Condenser Fan X failure with other fans not available: Circuit is locked out."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condenser Fan Motor Overheated XY",
   "codes": [
    "Condenser Fan Motor Overheated XY",
    "Condenser Fan Motor Overheated XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\" or \"D\"",
    "Condenser Fan Motor Overheated"
   ],
   "kind": "Warning",
   "name": "Condenser Fan Motor Overheated XY",
   "meaning": "Displayed as: Condenser Fan Motor Overheated XY Where X is \"1\" or \"2\" Where Y is \"A\", \"B\", \"C\" or \"D\". Target: Circuit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Motor operating temperature is elevated. * The Latching behavior for this diagnostic is latched in the drive. When the motor diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching.",
    "Warning, Latching*: Condenser Fan X failure with other fans available: No action",
    "Immediate Shutdown, Latching*: Condenser Fan X failure with other fans not available: Circuit is locked out."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Condenser Phase Monitor",
   "codes": [
    "Condenser Phase Monitor"
   ],
   "kind": "Immediate Shutdown",
   "name": "Condenser Phase Monitor",
   "meaning": "Target: DX Cooling. Severity: Immediate Shutdown. Persistence: Non-Latching With Firmware Versions 4.10.002 or >. Reset level: Remote.",
   "causes": [
    "If the three phased wiring is detected out of sequence by the phase monitor, the on-board relay will open causing the binary input to open. The unit will shut down mechanical cooling. The phase monitor will also open its on board relay when there is a loss of a phase or a 20% voltage imbalance between phases."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air High Temperature Detected",
   "codes": [
    "Discharge Air High Temperature Detected"
   ],
   "kind": "Immediate Shutdown",
   "name": "Discharge Air High Temperature Detected",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "If the Discharge Air Temperature exceeds 200F then an Immediate Stop will be generated. This must be from the Local Discharge Air Temperature sensor (not an arbitrated value). Check unit airflow, supply fan operation, sensor reading. Unit operation is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Iso Damper Closed",
   "codes": [
    "Discharge Air Iso Damper Closed"
   ],
   "kind": "Immediate Shutdown",
   "name": "Discharge Air Iso Damper Closed",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "During unit operation with supply fan on, the Discharge Air Isolation Damper position (voltage) indicates the damper is below the Isolation Damper Position Prove Setpt - 10%."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Iso Damper Failed to Open",
   "codes": [
    "Discharge Air Iso Damper Failed to Open"
   ],
   "kind": "Immediate Shutdown",
   "name": "Discharge Air Iso Damper Failed to Open",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "When commanded to open, the Discharge Air Isolation Damper position (voltage) has remained below the Isolation Damper Position Prove Setpt for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Iso Damper Failed to Close",
   "codes": [
    "Discharge Air Iso Damper Failed to Close"
   ],
   "kind": "Warning",
   "name": "Discharge Air Iso Damper Failed to Close",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "When commanded to close, the Discharge Air Isolation Damper position (voltage) has remained more than 10% open for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Iso Damper Input",
   "codes": [
    "Discharge Air Iso Damper Input"
   ],
   "kind": "Immediate Shutdown",
   "name": "Discharge Air Iso Damper Input",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Discharge Air Isolation Damper Voltage Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Static Pressure Limit Auto",
   "codes": [
    "Discharge Air Static Pressure Limit Auto"
   ],
   "kind": "Immediate",
   "name": "Discharge Air Static Pressure Limit Auto",
   "meaning": "Target: Unit. Severity: Immediate. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The supply air static pressure exceeded the Duct Static Pressure High Limit Setpoint for at least one second continuously. The unit will shut down but will be allowed to restart once the pressure falls below the high limit setpoint. Note: VOM/EOM Behavior - During these modes this diagnostic changes behavior to a warning diagnostic and the active mode will be honored. If the mode has the supply fan On its speed will be reduced to minimum."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Static Pressure Limit Manual",
   "codes": [
    "Discharge Air Static Pressure Limit Manual"
   ],
   "kind": "Immediate",
   "name": "Discharge Air Static Pressure Limit Manual",
   "meaning": "Target: Unit. Severity: Immediate. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The supply air pressure has exceeded the Duct Static Pressure High Limit Setpoint for the 3rd consecutive time without the supply fan running for 3 continuous minutes. (If the fan runs for 3 continuous minutes the counter will be reset.) The unit will shut down but will not be allowed to restart even if the pressure falls below the high limit setpoint. Note: VOM/EOM Behavior - During these modes this diagnostic changes behavior to a warning diagnostic and the active mode will be honored. If the mode has the supply fan On its speed will be reduced to minimum."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Air Temperature Sensor Failure",
   "codes": [
    "Discharge Air Temperature Sensor Failure"
   ],
   "kind": "Warning",
   "name": "Discharge Air Temperature Sensor Failure",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Supply Air Temperature sensor has failed. If no other source for Discharge Air Temperature all heating, cooling, and economizer capacity control is terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Discharge Pressure Sensor CktX",
   "codes": [
    "Discharge Pressure Sensor CktX",
    "Discharge Pressure Sensor CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Discharge Pressure Sensor CktX",
   "meaning": "Displayed as: Discharge Pressure Sensor CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The discharge pressure sensor for circuit X has failed out of range. Circuit X operation will be inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Duct Static Pressure Active is Invalid",
   "codes": [
    "Duct Static Pressure Active is Invalid"
   ],
   "kind": "Warning",
   "name": "Duct Static Pressure Active is Invalid",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "There is no valid source for Discharge Pressure Sensor Active. All sources are unavailable. VVDA units only. See 'Duct Static Pressure Local is Invalid' below for VVDA units."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Duct Static Pressure Local is Invalid",
   "codes": [
    "Duct Static Pressure Local is Invalid"
   ],
   "kind": "Warning",
   "name": "Duct Static Pressure Local is Invalid",
   "meaning": "Target: Unit. Severity: Warning*. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "There is no valid source for Discharge Pressure Sensor Local. Both the local wireless and wired sensors are unavailable. For all units except when in Supply Fan Bypass. For VVDA units: The supply fan speed is overridden to minimum speed. DX Cooling is allowed All heating is disabled Return Fan, if installed, remains in-control For CVDA, CVZT and VVZT units: The supply fan operation is normal High Duct Static Limit Protection, High Duct Static Limit Trip, and Full Airflow Limit Control is disabled. Return Fan, if installed, remains in-control Note: Failure during active Manual Override, VOM or EOM operation: The active mode will be honored. If the mode has the supply fan On, its speed will be reduced to minimum and electric and gas heating will be disabled. *Failure during Supply Fan Bypass operation: The supply fan will be commanded Off and all other components turned Off or Closed. The diagnostic changes behavior to an Immediate Shutdown."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Duct Static Pressure Measurement Failure",
   "codes": [
    "Duct Static Pressure Measurement Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Duct Static Pressure Measurement Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Diagnostic triggers if the null voltage delta reported from the sensor while performing zero calibration is greater than the \"Max Duct Static Press Calibration Limit\""
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Emergency Override Mode Pressurize",
   "codes": [
    "Emergency Override Mode Pressurize"
   ],
   "kind": "Warning",
   "name": "Emergency Override Mode Pressurize",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is following Emergency Override Pressurize."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Emergency Override Mode Depressurize",
   "codes": [
    "Emergency Override Mode Depressurize"
   ],
   "kind": "Warning",
   "name": "Emergency Override Mode Depressurize",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is following Emergency Override Depressurize."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Emergency Override Mode Purge",
   "codes": [
    "Emergency Override Mode Purge"
   ],
   "kind": "Warning",
   "name": "Emergency Override Mode Purge",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is following Emergency Override Purge."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Emergency Override Mode Shutdown",
   "codes": [
    "Emergency Override Mode Shutdown"
   ],
   "kind": "Warning",
   "name": "Emergency Override Mode Shutdown",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is following Emergency Override Shutdown."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Emergency Override Mode Fire",
   "codes": [
    "Emergency Override Mode Fire"
   ],
   "kind": "Warning",
   "name": "Emergency Override Mode Fire",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is following Emergency Override Fire."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Emergency Stop",
   "codes": [
    "Emergency Stop"
   ],
   "kind": "Immediate Shutdown",
   "name": "Emergency Stop",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Emergency stop feedback input has Opened. Time to trip from input opening to unit stop shall be 0.1 to 1.0 seconds. Unit operation is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Energy Recovery Preheat",
   "codes": [
    "Energy Recovery Preheat"
   ],
   "kind": "Immediate Shutdown",
   "name": "Energy Recovery Preheat",
   "meaning": "Target: Energy Wheel. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Energy Recovery Frost Inhibit mode occurs three times in a 24 hour period [Energy Wheel is disabled.]"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Energy Wheel Filter Pressure Sensor",
   "codes": [
    "Energy Wheel Filter Pressure Sensor"
   ],
   "kind": "Warning",
   "name": "Energy Wheel Filter Pressure Sensor",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Hex IO module fault code for Pbits or Flowbits 21-bit signed result (0x0F_FFFF) Note: The Hex IO cannot detect when the ground wire for the sensor goes open circuit. No unit response."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Energy Wheel Filter Diff Press Setpoint Exceeded",
   "codes": [
    "Energy Wheel Filter Diff Press Setpoint Exceeded"
   ],
   "kind": "Warning",
   "name": "Energy Wheel Filter Diff Press Setpoint Exceeded",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "When feedback value is greater than the setpoint."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Energy Wheel Leaving Temperature Sensor",
   "codes": [
    "Energy Wheel Leaving Temperature Sensor"
   ],
   "kind": "Warning",
   "name": "Energy Wheel Leaving Temperature Sensor",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Energy Wheel Leaving Temperature sensor has failed out of range. [This drives a 'fall back' response for Energy Wheel. Heating disabled, Cooling continues]"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Energy Wheel Proving Failure",
   "codes": [
    "Energy Wheel Proving Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Energy Wheel Proving Failure",
   "meaning": "Target: Energy Wheel. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The energy wheel must be operational for 5 minutes to stabilize airflow temperatures before this diagnostic will be allowed. Once this condition has been met, this diagnostic will be generated when both of the following conditions have existed for 5 continuous minutes: The absolute difference between Outdoor Air Temperature and Return Air Temperature is ≥13°F. the absolute difference between Return Air Temperature and Energy Wheel Leaving Temperature is ≤ 3°F. Energy Wheel output is deenergized and both bypass dampers are opened. An active preheat event will be terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Evaporator Leaving Air Temp Sensor",
   "codes": [
    "Evaporator Leaving Air Temp Sensor",
    "Evaporator Leaving Air Temp Sensor Evap A [Single Evaporator] Evaporator Leaving Air Temperature EvapX [Split Evaporator] where X is \"A\" or \"B\""
   ],
   "kind": "Warning",
   "name": "Evaporator Leaving Air Temp Sensor",
   "meaning": "Displayed as: Evaporator Leaving Air Temp Sensor Evap A [Single Evaporator] Evaporator Leaving Air Temperature EvapX [Split Evaporator] where X is \"A\" or \"B\". Target: Unit. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Evaporator Leaving Air Temperature sensor on the circuit has failed out of range. The DX cooling continues to run but reheat for dehumidification is stopped."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Excessive Outdoor Air",
   "codes": [
    "Excessive Outdoor Air"
   ],
   "kind": "Warning",
   "name": "Excessive Outdoor Air",
   "meaning": "Target: Unit. Severity: Warning*. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The unit is in any mode that is not active economizer cooling. The OAD position has been greater than the minimum ventilation command by 10% for 5 continuous minutes. *Units configured for ERW or Ultra Low Leak Dampers: Same criteria as above OR the the OAD position is > 70% while the RAD position is < 30%. (In this case the damper command is at a value < to the RAD position.). The diagnostic changes behavior to a Latching, Immediate Shutdown. *Units Configured for 100% OA with no return air: The OAD position has been greater than the minimum ventilation command by 10% for 5 continuous minutes. Diagnostic will inhibit manual control of supply fan. The diagnostic changes behavior to a Latching, Immediate Shutdown."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Final Filter Diff Press Setpoint Exceeded",
   "codes": [
    "Final Filter Diff Press Setpoint Exceeded"
   ],
   "kind": "Warning",
   "name": "Final Filter Diff Press Setpoint Exceeded",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "When feedback value is greater than the setpoint."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Final Filter Pressure Sensor",
   "codes": [
    "Final Filter Pressure Sensor"
   ],
   "kind": "Warning",
   "name": "Final Filter Pressure Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The filter pressure sensor has failed. No unit response."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Freeze Avoidance",
   "codes": [
    "Freeze Avoidance"
   ],
   "kind": "Warning",
   "name": "Freeze Avoidance",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Fan off modes: [Equipment stop or Emergency Override or VOM] OA Temp < 45°F and Fan is Off and Freeze Avoidance Setpoint does not equal 0. Command Valve to Freeze Avoidance Setpoint"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Gas Heat Fail",
   "codes": [
    "Gas Heat Fail"
   ],
   "kind": "Normal Shutdown",
   "name": "Gas Heat Fail",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. Gas heat controller has Reported an alarm. Error code from Heat controller can be used to get more detail if Symbio is not reporting a more specific Heat related diagnostic."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Control Board Failure Manf X",
   "codes": [
    "Heat Control Board Failure Manf X",
    "Heat Control Board Failure Manf X where X is \"1\" or \"2\"",
    "Heat Control Board Failure"
   ],
   "kind": "Warning",
   "name": "Heat Control Board Failure Manf X",
   "meaning": "Displayed as: Heat Control Board Failure Manf X where X is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Gas heat control detects an internal failure. All burners on the manifold are unavailable until the condition is corrected. Modulating Gas Heat control boards:Verify 24 VAC signal input. Will allow another retry 10- 30 seconds after the error condition is created, and the error condition is cleared. Staged Gas Heat control boards: Verify gas valve relays, safety relays, etc. Will allow another retry 10 minutes after the error condition is created, and the error condition is cleared. A control board failure has occurred on the secondary 1287 on the first manifold. Does not lock out any burners associated with the first heat control board on the manifold."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Discharge Air Flow Proving Manf X",
   "codes": [
    "Heat Discharge Air Flow Proving Manf X",
    "Heat Discharge Air Flow Proving Manf X Where X is \"1\" or \"2\"",
    "Heat Discharge Air Flow Proving"
   ],
   "kind": "Warning",
   "name": "Heat Discharge Air Flow Proving Manf X",
   "meaning": "Displayed as: Heat Discharge Air Flow Proving Manf X Where X is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "For the first or second consecutive occurrence, the Air Flow Proving switch is open while a Firing Rate Demand is requested. For modulating gas, this corresponds to the R/W enable switch. For staged gas, this corresponds to the W1 switch. All burners on the manifold are unavailable. This could be open on the board connector. Will allow another call for heat once the proving switch is closed."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Fail - Auto",
   "codes": [
    "Heat Fail - Auto"
   ],
   "kind": "Immediate Shutdown",
   "name": "Heat Fail - Auto",
   "meaning": "Target: Heat. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Heat Fail - Auto input is used with electric heat. There are multiple thermal limit switches wired in series. If any of the thermal limit switches open, Heat Fail - Auto diagnostic is set. Heat is immediately stopped. When the thermal limit switch closes, heat will be allowed to re-start and diagnostic will be cleared."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Fail - Manual",
   "codes": [
    "Heat Fail - Manual"
   ],
   "kind": "Immediate Shutdown",
   "name": "Heat Fail - Manual",
   "meaning": "Target: Heat. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Heat Fail - Manual is also used with electric heat. There is a thermal limit switch that has a higher temperature open point then the auto reset switches. When the Manual thermal limit switch opens, Heat is stopped and Heat Fail - Manual diagnostic is set. The manual switch will require a service technician to physically reset the limit switch. When the limit switch is closed or power is restored after resetting the limit, the diagnostic will be cleared, and heat will be allowed."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Failed Ignition Lockout Manf X",
   "codes": [
    "Heat Failed Ignition Lockout Manf X",
    "Heat Failed Ignition Lockout Manf X Where X is \"1\" or \"2\"",
    "Heat Failed Ignition Lockout"
   ],
   "kind": "Warning",
   "name": "Heat Failed Ignition Lockout Manf X",
   "meaning": "Displayed as: Heat Failed Ignition Lockout Manf X Where X is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Manifold 1 or 2 has tried unsuccessfully to start 12 times in a row with no ignition. The Heat Failed Ignition Delay Manf X Burner Y diagnostic has occurred 3 times in a row with no ignition. All burners on the manifold are unavailable. If this diagnostic occurred on manifold 2, it will not inhibit manifold 1 from running. A manual reset is required."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Gas Valve Failure Manf X Burner Y",
   "codes": [
    "Heat Gas Valve Failure Manf X Burner Y",
    "Heat Gas Valve Failure Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\", \"2\" or \"3\"",
    "Heat Gas Valve Failure"
   ],
   "kind": "Warning",
   "name": "Heat Gas Valve Failure Manf X Burner Y",
   "meaning": "Displayed as: Heat Gas Valve Failure Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\", \"2\" or \"3\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Possible causes: Faulty wiring. Faulty control. Modulating Gas Heat control boards: The Valve Actuator did not reach a Park or Full On position. All burners on the manifold are unavailable until the condition is corrected. Will allow another retry 10-30 seconds after the error condition is created, and the error condition is cleared. Staged Gas Heat Control Boards: The gas valve state is lo when it must be hi, or hi when it must be lo. All burners on the manifold are unavailable until the condition is corrected. Will allow another retry 10 minutes after the error condition is created, and the error condition is cleared."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Gas Valve Short Manf X Burner Y",
   "codes": [
    "Heat Gas Valve Short Manf X Burner Y",
    "Heat Gas Valve Short Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\" or \"2\"",
    "Heat Gas Valve Short"
   ],
   "kind": "Warning",
   "name": "Heat Gas Valve Short Manf X Burner Y",
   "meaning": "Displayed as: Heat Gas Valve Short Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The burner gas valve is shorted to 24VAC. All burners on the manifold are unavailable until the condition is corrected. Will allow another retry 10 minutes after the error condition is created, and the error condition is cleared. Staged Gas Heat control boards only. Possible causes: Control needs to be replaced. Faulty wiring."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Inducer High Press Manf X",
   "codes": [
    "Heat Inducer High Press Manf X",
    "Heat Inducer High Press Manf X where X is \"1\"",
    "Heat Inducer High Press"
   ],
   "kind": "Warning",
   "name": "Heat Inducer High Press Manf X",
   "meaning": "Displayed as: Heat Inducer High Press Manf X where X is \"1\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "High air pressure switch is closed when inducer is off, or high air pressure switch is open when it is expected to be closed. All burners on the manifold are unavailable until the condition is corrected. Will allow another retry 10 minutes after the error condition is created, and the error condition is cleared. Staged Gas Heat control boards only. Note: This diagnostic will also trigger when getting a diagnostic from the second board in the heat section by way of the first board on circuit 1."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Inducer Low Press Manf X",
   "codes": [
    "Heat Inducer Low Press Manf X",
    "Heat Inducer Low Press Manf X where X is \"1\"",
    "Heat Inducer Low Press"
   ],
   "kind": "Warning",
   "name": "Heat Inducer Low Press Manf X",
   "meaning": "Displayed as: Heat Inducer Low Press Manf X where X is \"1\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Low air pressure switch is closed when inducer is off, or low air pressure switch is open when it is expected to be closed.All burners on the manifold are unavailable until the condition is corrected. Will allow another retry 10 minutes after the error condition is created, and the error condition is cleared. Staged Gas Heat control boards only. Note: This diagnostic will also trigger when getting a diagnostic from the second board in the heat section by way of the first board on circuit 1."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Invalid ID Chip Manf 1",
   "codes": [
    "Heat Invalid ID Chip Manf 1"
   ],
   "kind": "Warning",
   "name": "Heat Invalid ID Chip Manf 1",
   "meaning": "Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "An invalid id chip condition has condition has occurred on the 1285's own MODBUS server control board on the first manifold. Does not lock out any burners associated with the first heat control board on the manifold. Staged Gas Heat control boards only. Note: If the incorrect ID chip is inserted into the board simply based off of the current configuration, the first heat control board will display this as a comm loss coming from its slave board."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Invalid ID Chip Manf X",
   "codes": [
    "Heat Invalid ID Chip Manf X",
    "Heat Invalid ID Chip Manf X Where X is \"1\" or \"2\"",
    "Heat Invalid ID Chip"
   ],
   "kind": "Warning",
   "name": "Heat Invalid ID Chip Manf X",
   "meaning": "Displayed as: Heat Invalid ID Chip Manf X Where X is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "ID chip contains invalid data or contains a different heating configuration than what is installed on the Trane controller. All burners on the manifold are unavailable until the condition is corrected."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Open Fuse Manf X",
   "codes": [
    "Heat Open Fuse Manf X",
    "Heat Open Fuse Manf X where X is \"1\" or \"2\"",
    "Heat Open Fuse"
   ],
   "kind": "Warning",
   "name": "Heat Open Fuse Manf X",
   "meaning": "Displayed as: Heat Open Fuse Manf X where X is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "An open fuse condition has occurred. All burners on the manifold are unavailable until the condition is corrected. Modulating manifolds will allow another retry 10-30 seconds after the error condition is created, and the error condition is cleared. Fixed capacity manifolds will allow another retry 10 minutes after the error condition is created, and the error condition is cleared. Staged Gas Heat control boards only: Does not lock out any burners associated with the first heat control board on the manifold."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Primary Limit Open Manf X",
   "codes": [
    "Heat Primary Limit Open Manf X",
    "Heat Primary Limit Open Manf X Where X is \"1\" or \"2\"",
    "Heat Primary Limit Open"
   ],
   "kind": "Warning",
   "name": "Heat Primary Limit Open Manf X",
   "meaning": "Displayed as: Heat Primary Limit Open Manf X Where X is \"1\" or \"2\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Diagnostic triggered when the cool down timer has expired, therefore indicates longer term failures, likely the roll out switch. Verify Primary Limit input. All burners on the manifold are temporarily unavailable. Staged Gas Heat control boards only: A primary limit condition has condition has occurred for an extended duration on the 1285's own MODBUS server control board on the first manifold. Does not lock out any burners associated with the first heat control board on the manifold."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Discharge Air Flow Proving Lockout Manuf X",
   "codes": [
    "Heat Discharge Air Flow Proving Lockout Manuf X",
    "Heat Discharge Air Flow Proving Lockout Manuf X where X is \"1\" or \"2",
    "Heat Discharge Air Flow Proving Lockout Manuf"
   ],
   "kind": "Warning",
   "name": "Heat Discharge Air Flow Proving Lockout Manuf X",
   "meaning": "Displayed as: Heat Discharge Air Flow Proving Lockout Manuf X where X is \"1\" or \"2. Target: Heat. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The airflow Proving circuit is open, while a Firing Rate Demand is requested. This could be open on the board connector. Once the diagnostic has been manually reset, control will allow another call for heat. For Modulating Gas Heat, this corresponds to the R/W enable switch. For Staged Gas Heat , this corresponds to the W1 switch. All burners on the manifold are unavailable."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Unexpected Flame Manf X Burner Y",
   "codes": [
    "Heat Unexpected Flame Manf X Burner Y",
    "Heat Unexpected Flame Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\", \"2\" or \"3\"",
    "Heat Unexpected Flame"
   ],
   "kind": "Warning",
   "name": "Heat Unexpected Flame Manf X Burner Y",
   "meaning": "Displayed as: Heat Unexpected Flame Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\", \"2\" or \"3\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Flame is detected outside of normal operations by the flame rod. All burners on the manifold are unavailable. Modulating manifolds will allow another retry 10-300 seconds after the error condition is created (depends on the duration of the flame), and the error condition is cleared. Fixed capacity manifolds will allow another retry 10 minutes after the error condition is created, and the error condition is cleared."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heat Weak Flame Signal Manf X Burner Y",
   "codes": [
    "Heat Weak Flame Signal Manf X Burner Y",
    "Heat Weak Flame Signal Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\", \"2\" or \"3\"",
    "Heat Weak Flame Signal"
   ],
   "kind": "Warning",
   "name": "Heat Weak Flame Signal Manf X Burner Y",
   "meaning": "Displayed as: Heat Weak Flame Signal Manf X Burner Y where X is \"1\" or \"2\" where Y is \"1\", \"2\" or \"3\". Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "A low current flame rod measurement indicates an aged flame rod. This diagnostic may be an indication that flame detect sensor is weak."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Air Pressure Switch Fail - Closed",
   "codes": [
    "Heater Air Pressure Switch Fail - Closed"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Air Pressure Switch Fail - Closed",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater detected the Air Pressure switch input is closed during period it should be open and is reporting the error code."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Air Pressure Switch Fail - Open",
   "codes": [
    "Heater Air Pressure Switch Fail - Open"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Air Pressure Switch Fail - Open",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater detected the Air Pressure switch input is open during period it should be closed. And is reporting the error code. Supply fan proving switch."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Failed to Stage Manf X Burner Y",
   "codes": [
    "Heater Failed to Stage Manf X Burner Y",
    "Heater Failed to Stage Manf X Burner Y where X is \"1\" or \"2\" where Y is \"2\" or \"3\"",
    "Heater Failed to Stage"
   ],
   "kind": "Immediate Shutdown",
   "name": "Heater Failed to Stage Manf X Burner Y",
   "meaning": "Displayed as: Heater Failed to Stage Manf X Burner Y where X is \"1\" or \"2\" where Y is \"2\" or \"3\". Target: Heat. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "A stage of heat failed to start that is not the first stage on a manifold. The diagnostic is set when a request for a stage of heat has not been successful after 60 seconds. The call for heat to all burners will be removed and allowed to start after the diagnostic is cleared. Auto clears after 60 seconds."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Failed to Start",
   "codes": [
    "Heater Failed to Start"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Failed to Start",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater failed to report progress in the starting phase after the Enable Relay was commanded closed."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Gas Pressure Switch Fault",
   "codes": [
    "Heater Gas Pressure Switch Fault"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Gas Pressure Switch Fault",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater is detecting a Fault with the Gas Pressure Switch and is reporting error code. Applies to heaters using PME71.111"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Gas Pressure Switch Open",
   "codes": [
    "Heater Gas Pressure Switch Open"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Gas Pressure Switch Open",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater is detecting the Gas Pressure Switch circuit is open when it should be closed. Applies to heaters using PME71.901"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Loss of Flame",
   "codes": [
    "Heater Loss of Flame"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Loss of Flame",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater detected the loss of flame after flame was proven and is reporting the error code. Diagnostic will auto clear in 90s and another attempt to start will be allowed. It is expected that if there is a true gas/ignition sense issue that the No Flame at End of Ignition Diagnostics will eventually end in the Manual reset latching diagnostic."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater No Flame End of Ignition - Auto",
   "codes": [
    "Heater No Flame End of Ignition - Auto"
   ],
   "kind": "Warning",
   "name": "Heater No Flame End of Ignition - Auto",
   "meaning": "Target: Heat. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater was unable to prove flame during ignition period and is reporting error code. The diagnostic will be reset in 90s and another start attempt will be allowed."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater No Flame End of Ignition - Manual",
   "codes": [
    "Heater No Flame End of Ignition - Manual"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater No Flame End of Ignition - Manual",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater was unable to prove flame during ignition period and is reporting error code. This occurs on the 3rd failed ignition attempt in a row. Requires a manual reset."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Running Unexpected",
   "codes": [
    "Heater Running Unexpected"
   ],
   "kind": "Immediate Shutdown",
   "name": "Heater Running Unexpected",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Ipak 1 and Ipak 2 Gas Heat Installed Gas heater is reporting a status of ON (phase 60 or phase 30), while the controller is requesting it OFF, for 15 seconds. This could happen due to incorrect wiring or failure of the Enable relay circuit. Unit will shutdown and allow the Supply Air Switch or High Temp to trip the heater."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Safety Limit Open",
   "codes": [
    "Heater Safety Limit Open"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Safety Limit Open",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater is detecting the Safety Limit circuit is open and is reporting error code."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Heater Unexpected Shutdown",
   "codes": [
    "Heater Unexpected Shutdown"
   ],
   "kind": "Normal Shutdown",
   "name": "Heater Unexpected Shutdown",
   "meaning": "Target: Heat. Severity: Normal Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 only. The gas heater reported it is no longer running after a confirmed start, without enable relay being commanded open."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "High Compressor Press Diff Lockout CktX",
   "codes": [
    "High Compressor Press Diff Lockout CktX",
    "High Compressor Press Diff Lockout CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "High Compressor Press Diff Lockout CktX",
   "meaning": "Displayed as: High Compressor Press Diff Lockout CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Compressor involute pressure differential exceeded allowable limits. Circuit X is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "High Compressor Press Differential CktX",
   "codes": [
    "High Compressor Press Differential CktX",
    "High Compressor Press Differential CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "High Compressor Press Differential CktX",
   "meaning": "Displayed as: High Compressor Press Differential CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Non - Latching. Reset level: Remote.",
   "causes": [
    "Compressor involute pressure differential exceeded allowable limits. Circuit X is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Invalid Active Discharge Air Temperature",
   "codes": [
    "Invalid Active Discharge Air Temperature"
   ],
   "kind": "Warning",
   "name": "Invalid Active Discharge Air Temperature",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "No Valid Input from BAS or Unit. The mechanical cooling, heating and economizer control will be disabled; however, the supply fan will continue to run."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Invalid Active Occupancy Input",
   "codes": [
    "Invalid Active Occupancy Input"
   ],
   "kind": "Warning",
   "name": "Invalid Active Occupancy Input",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The input to the Hex IO module has failed. The unit will fall back to the \"Occupancy Input Default\" setting on the front panel."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Invalid Active Outdoor Airflow",
   "codes": [
    "Invalid Active Outdoor Airflow"
   ],
   "kind": "Warning",
   "name": "Invalid Active Outdoor Airflow",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "No Valid Input from BAS or Unit. Disables Traq airflow control."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Invalid Active Space CO2",
   "codes": [
    "Invalid Active Space CO2"
   ],
   "kind": "Warning",
   "name": "Invalid Active Space CO2",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "No Valid Input from BAS or Unit. Disables DCV control."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Invalid Active Space Pressure",
   "codes": [
    "Invalid Active Space Pressure"
   ],
   "kind": "Warning",
   "name": "Invalid Active Space Pressure",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "No Valid Input from BAS or Unit. Statitrac control will be terminated and the Relief Fan Speed and Relief Damper command will fall back to OA Damper Tracking."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Loss of Charge Detected CktX",
   "codes": [
    "Loss of Charge Detected CktX",
    "Loss of Charge Detected CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "Loss of Charge Detected CktX",
   "meaning": "Displayed as: Loss of Charge Detected CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Loss of Charge is detected on circuit X, severe enough to warn a technician, but not severe enough to shut down the circuit. No unit response."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Loss of Charge Lockout CktX",
   "codes": [
    "Loss of Charge Lockout CktX",
    "Loss of Charge Lockout CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Loss of Charge Lockout CktX",
   "meaning": "Displayed as: Loss of Charge Lockout CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Loss of Charge is detected on circuit X severe enough to shut down the circuit. Circuit X is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Low Air Temperature Freezestat - Manual",
   "codes": [
    "Low Air Temperature Freezestat - Manual"
   ],
   "kind": "Immediate Shutdown",
   "name": "Low Air Temperature Freezestat - Manual",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Freezestat input is closed and (OA Temp <= 50f || OA Temp Invalid) Command Valve to 100% Freezestat default setpoint is 40F Hydronic Heat only."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Low Air Temperature Freezestat - Auto",
   "codes": [
    "Low Air Temperature Freezestat - Auto"
   ],
   "kind": "Warning",
   "name": "Low Air Temperature Freezestat - Auto",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Freezestat input is closed and OA Temp > 50°F Freezestat default setpoint is 40F Hydronic Heat only."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Low Suction Pressure CktX",
   "codes": [
    "Low Suction Pressure CktX",
    "Low Suction Pressure CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Low Suction Pressure CktX",
   "meaning": "Displayed as: Low Suction Pressure CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "The suction pressure dropped below a pressure threshold as described below: 1) When the circuit is not running, or for Reduced Threshold Time seconds immediately after the circuit starts running, the trip point will be the configured Low Compressor Suction Pressure Cutout Startup setting. 2) While running, beyond the Reduced Threshold Time, the trip point will be the configured Low Compressor Suction Pressure Cutout Normal setting. Contact Trane Technical Support for further information. Circuit X is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Mixed Air Temperature Sensor",
   "codes": [
    "Mixed Air Temperature Sensor",
    "Multiple circuit units will display: Mixed Air Temperature Sensor EvapX where X is \"A\" or \"B\" Single circuit units will display: Mixed Air Temperature Sensor EvapA"
   ],
   "kind": "Normal Shutdown",
   "name": "Mixed Air Temperature Sensor",
   "meaning": "Displayed as: Multiple circuit units will display: Mixed Air Temperature Sensor EvapX where X is \"A\" or \"B\" Single circuit units will display: Mixed Air Temperature Sensor EvapA. Target: DX Cooling. Severity: Normal Shutdown*. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Mixed Air Temperature sensor has failed out of range. Failure of sensor X with the other sensor available: Generate \"Mixed Air Temperature Sensor EvapX\" diagnostic and DX operation is inhibited *Energy Wheel diagnostic behavior will change to a warning. Failure of sensor X with the other sensor not available: All compressors on all available circuits are inhibited. Units with Energy Wheel will use discharge air temperature. Units with Rapid Restart installed, Economizer Mixed Air Low Limit is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Morning Warmup Mode Exceeded 120 Minutes",
   "codes": [
    "Morning Warmup Mode Exceeded 120 Minutes"
   ],
   "kind": "Warning",
   "name": "Morning Warmup Mode Exceeded 120 Minutes",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The unit has been operating in \"Morning Warmup\" for 120 minutes. This is an occupied mode that stops ventilation. If Morning Warmup command is removed after the diagnostic has been activated it will be cleared."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "MP: Invalid Configuration",
   "codes": [
    "MP: Invalid Configuration"
   ],
   "kind": "N/A",
   "name": "MP: Invalid Configuration",
   "meaning": "Target: N/A. Severity: N/A. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Symbio800 controller has an invalid configuration based on the current software installed. The Symbio800 controller is invalid, contact service support."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "MP: Reset Has Occurred",
   "codes": [
    "MP: Reset Has Occurred"
   ],
   "kind": "Warning",
   "name": "MP: Reset Has Occurred",
   "meaning": "Target: Platform. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Symbio800 controller has successfully recovered from a reset and built its application. A reset may have been due to a power up, installing new software or configuration. This diagnostic is immediately and automatically cleared and thus can only be seen in the Historic Diagnostic List in Tracer TU. Normal operation after re-boot. Access Historic Alarms page on the Front Panel for date and time stamp."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Bypass Damper Input",
   "codes": [
    "Outdoor Air Bypass Damper Input"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Bypass Damper Input",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Outdoor Air Bypass Damper Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Bypass Dmpr Failed Closed",
   "codes": [
    "Outdoor Air Bypass Dmpr Failed Closed"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Bypass Dmpr Failed Closed",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The outdoor air bypass damper position has been lower than the damper command by 10% for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Bypass Dmpr Failed Open",
   "codes": [
    "Outdoor Air Bypass Dmpr Failed Open"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Bypass Dmpr Failed Open",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The outdoor air bypass damper position has been greater than the damper command by 10% for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Damper Closed",
   "codes": [
    "Outdoor Air Damper Closed"
   ],
   "kind": "Immediate Shutdown",
   "name": "Outdoor Air Damper Closed",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Units configured for 100% OA with no return air. OA Damper reports less than 35% open and the supply fan is proven on. Or The supply fan is energized but not proven on and the OA Damper reports less than 34%. Diagnostic will inhibit manual control of supply fan."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Damper Input",
   "codes": [
    "Outdoor Air Damper Input"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Damper Input",
   "meaning": "Target: Unit. Severity: Warning; Immediate Shutdown. Persistence: Non-Latching; Latching. Reset level: Remote, Local.",
   "causes": [
    "The Outdoor Air Damper Voltage Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position.",
    "Warning, Non-Latching: Units not configured for ERW or Ultra Low Leak Dampers (Title 24) [Economizer cooling is terminated and the Outdoor Air Damper is commanded closed.]",
    "Immediate Shutdown, Latching: Units configured for ERW or Ultra Low Leak Dampers (Title 24), or Units configured for 100% OA with no return air. [Diagnostic will inhibit manual control of supply fan]"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Damper Not Modulating",
   "codes": [
    "Outdoor Air Damper Not Modulating"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Damper Not Modulating",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote, Local.",
   "causes": [
    "Units NOT configured for Energy Recovery Wheel or Ultra Low Leak Dampers. The unit is in any mode that is not active economizer cooling and the OAD position has been lower than the minimum ventilation command by 10% for 5 continuous minutes. Cooling without Economizer Enabled.",
    "Immediate Shutdown, Latching: Units configured for Energy Recovery Wheel or Ultra Low Leak Dampers. The unit is in any mode that is not active economizer cooling, and the Outdoor Air Damper position has been lower than the minimum ventilation command by 10% for 5 continuous minutes. Or The Outdoor Air Damper position is < 30% while the Return Air Damper position is > 70%. (In this case the damper command is at a value > to the Return Air Damper position.)",
    "Immediate Shutdown, Latching: Units Configured for 100% OA with no return air. The Outdoor Air Damper position has been lower than the minimum ventilation command by 10% for 5 continuous minutes. Diagnostic will inhibit manual control of supply fan."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Enthalpy Active is Invalid",
   "codes": [
    "Outdoor Air Enthalpy Active is Invalid"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Enthalpy Active is Invalid",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Loss of outdoor air enthalpy implies either Outdoor Air Temperature or Outdoor Air Humidity is invalid. This drives a 'fall back' response to Dry Bulb Economizer and Energy Wheel decisions if Outdoor Air Temperature Active is available, otherwise Economizer cooling and Energy Wheel are disabled."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Humidity Sensor",
   "codes": [
    "Outdoor Air Humidity Sensor"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Humidity Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Outdoor Air Humidity sensor has failed out of range. No action is taken for this sensor failure only the Outdoor Air Humidity Sensor Active has special action."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Humidity Sensor Active",
   "codes": [
    "Outdoor Air Humidity Sensor Active"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Humidity Sensor Active",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The Active Outdoor Air Humidity sensor has failed out of range. This drives a 'fall back' response to Dry Bulb Economizer and Energy Wheel decisions if Outdoor Air Temperature is available, otherwise Economizer cooling is disabled. Dehumidification will be disabled."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Temperature Sensor",
   "codes": [
    "Outdoor Air Temperature Sensor"
   ],
   "kind": "Warning",
   "name": "Outdoor Air Temperature Sensor",
   "meaning": "Target: DX Cooling. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Outdoor Temperature sensor has failed out of range. No action is taken for this sensor failure only the Outdoor Air Temp Active is Invalid has special action."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Air Temp Active is Invalid",
   "codes": [
    "Outdoor Air Temp Active is Invalid"
   ],
   "kind": "Normal Shutdown",
   "name": "Outdoor Air Temp Active is Invalid",
   "meaning": "Target: DX Cooling. Severity: Normal Shutdown. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "All sources for Outdoor Air Temperature are invalid. Economizer cooling is terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Airflow Pressure Sensor",
   "codes": [
    "Outdoor Airflow Pressure Sensor"
   ],
   "kind": "Warning",
   "name": "Outdoor Airflow Pressure Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Outdoor Airflow Pressure sensor has failed out of range. Traq function is disabled. Ventilation falls back to Outdoor Airflow Compensation or Minimum Ventilation Setpoint."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Outdoor Airflow Pressure Sensor 2",
   "codes": [
    "Outdoor Airflow Pressure Sensor 2"
   ],
   "kind": "Warning",
   "name": "Outdoor Airflow Pressure Sensor 2",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Outdoor Airflow Pressure sensor has failed out of range."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Pre Evap Filter Diff Press Setpoint Exceeded",
   "codes": [
    "Pre Evap Filter Diff Press Setpoint Exceeded"
   ],
   "kind": "Warning",
   "name": "Pre Evap Filter Diff Press Setpoint Exceeded",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "When feedback value is greater than the setpoint."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Pre Evaporator Filter Pressure Sensor",
   "codes": [
    "Pre Evaporator Filter Pressure Sensor"
   ],
   "kind": "Warning",
   "name": "Pre Evaporator Filter Pressure Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Pre Evaporator Filter Pressure sensor has failed out of range. Note: The Hex IO cannot detect when the ground wire for the sensor goes open circuit. No unit response."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Precool Mode Exceeded 120 Minutes",
   "codes": [
    "Precool Mode Exceeded 120 Minutes"
   ],
   "kind": "Warning",
   "name": "Precool Mode Exceeded 120 Minutes",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The unit has been operating in \"Pre Cool\" for 120 minutes. This is an occupied mode that stops ventilation. If Pre Cool command is removed after the diagnostic has been activated it will be cleared."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Refrigerant Concentration Sensor X",
   "codes": [
    "Refrigerant Concentration Sensor X",
    "Refrigerant Concentration Sensor X Where X is \"A\", \"B\", \"C\" or \"D\"",
    "Refrigerant Concentration"
   ],
   "kind": "Immediate Shutdown",
   "name": "Refrigerant Concentration Sensor X",
   "meaning": "Displayed as: Refrigerant Concentration Sensor X Where X is \"A\", \"B\", \"C\" or \"D\". Target: DX System. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Refrigerant concentration detected above the lower flammability limit default setpoint defined in the leak detection device. Note: Heating is allowed, and the supply fan must be proven on."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Refrigerant Leak Sensor Failure Sensor X",
   "codes": [
    "Refrigerant Leak Sensor Failure Sensor X",
    "Refrigerant Leak Sensor Failure Sensor X Where X is \"A\", \"B\", \"C\" or \"D\"",
    "Refrigerant Leak Sensor Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Refrigerant Leak Sensor Failure Sensor X",
   "meaning": "Displayed as: Refrigerant Leak Sensor Failure Sensor X Where X is \"A\", \"B\", \"C\" or \"D\". Target: DX System. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Refrigerant sensor reports a fault (Fault Status is active): Self Test Failed (end of life) Temperature Out of Range Humidity Out of Range Refrigerant Measurement Out of Range Sensor Open Sensor Short"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Refrigerant Mitigation Action",
   "codes": [
    "Refrigerant Mitigation Action"
   ],
   "kind": "Immediate Shutdown",
   "name": "Refrigerant Mitigation Action",
   "meaning": "Target: DX System. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Mitigation becomes active when the refrigerant concentration alarm threshold is at or above the % LFL defined in the leak detection device and stays active when Symbio 800 is in a mitigation state for any reason. The alarm remains active for 5 minutes after the Leak Detection System input has reset."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Air Bypass Damper Input",
   "codes": [
    "Relief Air Bypass Damper Input"
   ],
   "kind": "Warning",
   "name": "Relief Air Bypass Damper Input",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Relief Air Bypass Damper Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Air Bypass Dmpr Failed Closed",
   "codes": [
    "Relief Air Bypass Dmpr Failed Closed"
   ],
   "kind": "Warning",
   "name": "Relief Air Bypass Dmpr Failed Closed",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The relief air bypass damper position has been lower than the damper command by 10% for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Air Bypass Dmpr Failed Open",
   "codes": [
    "Relief Air Bypass Dmpr Failed Open"
   ],
   "kind": "Warning",
   "name": "Relief Air Bypass Dmpr Failed Open",
   "meaning": "Target: Energy Wheel. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The relief air bypass damper position has been greater than the damper command by 10% for 5 continuous minutes. [Energy Wheel Preheat is disabled.]"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Air Damper Failed Closed",
   "codes": [
    "Relief Air Damper Failed Closed"
   ],
   "kind": "Warning",
   "name": "Relief Air Damper Failed Closed",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The relief air damper position has been lower than the damper command by 10% for 5 continuous minutes. The relief fan remains on but its speed is limited to the value of the relief damper voltage input."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Air Damper Failed Open",
   "codes": [
    "Relief Air Damper Failed Open"
   ],
   "kind": "Warning",
   "name": "Relief Air Damper Failed Open",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The relief air damper position has been greater than the damper command by 10% for 5 continuous minutes. The relief fan remains on but its speed follows the lower commanded value, or if the command increases the speed is limited to no greater than the value of the relief damper voltage input."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Air Damper Input",
   "codes": [
    "Relief Air Damper Input"
   ],
   "kind": "Warning",
   "name": "Relief Air Damper Input",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Relief Air Damper Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position. Relief damper is closed and the relief fan is commanded off. Economizer cooling is terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Fan X Proving Failure",
   "codes": [
    "Relief Fan X Proving Failure",
    "Relief Fan X Proving Failure where X is \"1\", \"2\" or \"3\""
   ],
   "kind": "Warning",
   "name": "Relief Fan X Proving Failure",
   "meaning": "Displayed as: Relief Fan X Proving Failure where X is \"1\", \"2\" or \"3\". Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Relief Fan X is expected to be running, this diagnostic will be generated when a No Flow condition exists for 40 continuous seconds. Failure of fan X with other relief fans available: Generate \"Relief Fan X Proving Failure\" diagnostic and take no other action. Failure of fan X with other relief fans not-available: The relief damper will be closed, the relief fan will be commanded off, economizing will be disabled and the outside air damper will be driven to the active minimum position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Fan Bypass Enabled",
   "codes": [
    "Relief Fan Bypass Enabled"
   ],
   "kind": "Warning",
   "name": "Relief Fan Bypass Enabled",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Ipak 1 and Ipak 2 units. This diagnostic is generated to notify BAS integrators as to the presence of Relief Fan VFD Bypass mode."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Fan Bypass Interrupt Failure",
   "codes": [
    "Relief Fan Bypass Interrupt Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Relief Fan Bypass Interrupt Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Ipak 1 and Ipak 2 units. Any time the Relief Fan is not running in Bypass Mode, this diagnostic will be generated when a Flow condition exists for 40 continuous seconds. [Relief damper tracks Outdoor damper.]"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Relief Fan Bypass Proving Failure",
   "codes": [
    "Relief Fan Bypass Proving Failure"
   ],
   "kind": "Warning",
   "name": "Relief Fan Bypass Proving Failure",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Ipak 1 and Ipak 2 units. Any time the Relief Fan is expected to be running in Bypass Mode, this diagnostic will be generated when a No Flow condition exists for 40 continuous seconds. Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Damper Failed Closed",
   "codes": [
    "Return Air Damper Failed Closed"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air Damper Failed Closed",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Units configured for ERW or Ultra Low Leak Dampers (Title 24) The unit is active with the supply fan off and the Return Air Damper position has been greater than the command by 10% for 5 continuous minutes. Or The RAD position is > 70% while the OAD position is < 30%. (In this case the damper command is at a value < to the OAD position.)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Damper Failed Open",
   "codes": [
    "Return Air Damper Failed Open"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air Damper Failed Open",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Units configured for ERW or Ultra Low Leak Dampers (Title 24) The unit is active with the supply fan off. and the Return Air Damper position has been less than the command by 10% for 5 continuous minutes. Or The RAD position is < 30% while the OAD position is > 70%. (In this case the damper command is at a value > to the OAD position.)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Damper Input",
   "codes": [
    "Return Air Damper Input"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air Damper Input",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "Units configured for ERW or Ultra Low Leak Dampers (Title 24). The Return Air Damper Voltage Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air High Temperature Detected",
   "codes": [
    "Return Air High Temperature Detected"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air High Temperature Detected",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "If the Return air temperature exceeds 135F then an Immediate Stop will be generated. This is intended to shut the unit down the unit if high duct temperatures exist. This Diagnostic is only available if the Return Air Temperature is operating normally."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Humidity Sensor",
   "codes": [
    "Return Air Humidity Sensor"
   ],
   "kind": "Warning",
   "name": "Return Air Humidity Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Return Air Humidity sensor has failed out of range. This drives a 'fall back' response to Economizer enthalpy and Energy Wheel decision."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Iso Damper Input",
   "codes": [
    "Return Air Iso Damper Input"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air Iso Damper Input",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Return Air Isolation Damper Voltage Input has failed out of range for 5 continuous seconds. This voltage is an indication of actual damper position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Iso Damper Closed",
   "codes": [
    "Return Air Iso Damper Closed"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air Iso Damper Closed",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "During unit operation with supply fan on, the Return Air Isolation Damper position (voltage) indicates the damper is below the Isolation Damper Position Prove Setpt - 10%."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Iso Damper Failed to Open",
   "codes": [
    "Return Air Iso Damper Failed to Open"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Air Iso Damper Failed to Open",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "When commanded to open, the Return Air Isolation Damper position (voltage) has remained below the Isolation Damper Position Prove Setpt for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Iso Damper Failed to Close",
   "codes": [
    "Return Air Iso Damper Failed to Close"
   ],
   "kind": "Warning",
   "name": "Return Air Iso Damper Failed to Close",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "When commanded to close, the Return Air Isolation Damper position (voltage) has remained more than 10% open for 5 continuous minutes."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Air Temperature Sensor",
   "codes": [
    "Return Air Temperature Sensor"
   ],
   "kind": "Warning",
   "name": "Return Air Temperature Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Return Air Temperature sensor has failed out of range. Rapid Restart: Affects DX capacity operation and target capacity. Economizer capacity terminates on rapid start time (rather than return air temperature).This drives a 'fall back' response to Economizer enthalpy decision. Energy Wheel is disabled."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Fan Bypass Enabled",
   "codes": [
    "Return Fan Bypass Enabled"
   ],
   "kind": "Warning",
   "name": "Return Fan Bypass Enabled",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "This diagnostic is generated to notify BAS integrators as to the presence of Return Fan VFD Bypass mode."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Fan Bypass Interrupt Failure",
   "codes": [
    "Return Fan Bypass Interrupt Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Fan Bypass Interrupt Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Any time the Return Fan is not running in Bypass Mode, this diagnostic will be generated when a Flow condition exists for 40 continuous seconds."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Fan Bypass Proving Failure",
   "codes": [
    "Return Fan Bypass Proving Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Fan Bypass Proving Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Any time the Return Fan is expected to be running in Bypass Mode, this diagnostic will be generated when a No Flow condition exists for 40 continuous seconds."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Fan Proving Failure",
   "codes": [
    "Return Fan Proving Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Fan Proving Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Any time the Return Fan is expected to be running in Non Bypass Mode, this diagnostic will be generated when a No Flow condition exists for 40 continuous seconds."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Plenum Pressure Assembly Failure",
   "codes": [
    "Return Plenum Pressure Assembly Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Plenum Pressure Assembly Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "The supply fan is On and the return pressure has not changed by more than +/- 0.03 IWC, from the pressure sampled at supply fan start, for a period of 3 minutes. or The supply fan is On and the return pressure reports a value <-0.7iwc. with the return fan speed at 100% for 20 seconds or The supply fan is Off and the return pressure, reports a value <-0.7iwc. for 20 seconds Failure during active Manual Override, VOM or EOM operation: The active mode will be honored. The return fan speed, if On, will be reduced to minimum and electric and gas heating will be disabled."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Plenum Static Press Limit Auto",
   "codes": [
    "Return Plenum Static Press Limit Auto"
   ],
   "kind": "Warning",
   "name": "Return Plenum Static Press Limit Auto",
   "meaning": "Target: Unit. Severity: Warning*. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The return plenum static pressure has exceeded 3.5iwc for more than 1 second for the 1st and 2nd occurrence. The shutdown counter will reset to zero if: The return fan runs for 3 continuous minutes. Unit transitions from Stop to Auto mode. Unit transitions into or out of Occupied mode. Failure during active Manual Override, VOM or EOM: The active mode will be honored. The return fan speed, if On, will be reduced to minimum and electric and gas heating will be disabled. *Failure during active Normal Mode (Not Manual Override, VOM or EOM): Diagnostic behavior changes to Immediate Shutdown. The unit will shut down but will be allowed to restart once the pressure falls below 3.5iwc."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Plenum Static Press Limit Manual",
   "codes": [
    "Return Plenum Static Press Limit Manual"
   ],
   "kind": "Warning",
   "name": "Return Plenum Static Press Limit Manual",
   "meaning": "Target: Unit. Severity: Warning*. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The return plenum static pressure has exceeded 3.5iwc for more than 1 second for the 3rd consecutive time without the return fan running for 3 continuous minutes. (If the fan runs for 3 continuous minutes the counter will be reset.) Failure during active Manual Override, VOM or EOM: The active mode will be honored. The return fan speed, if On, will be reduced to minimum and electric and gas heating will be disabled. *Failure during Normal Mode (Not Manual Override, VOM or EOM): Diagnostic behavior changes to Immediate Shutdown. Unit is shutdown."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Plenum Static Pressure Sensor",
   "codes": [
    "Return Plenum Static Pressure Sensor"
   ],
   "kind": "Warning",
   "name": "Return Plenum Static Pressure Sensor",
   "meaning": "Target: Unit. Severity: Warning*. Persistence: Non-Latching. Reset level: Bitmap Remote.",
   "causes": [
    "The Return Pressure Sensor is out of range. For all units, except Return Fan Bypass. The return fan is overridden to minimum speed. The supply fan remains in control DX Cooling is allowed Economizing is disabled All Electric and Gas Heat is disabled Failure during active Manual Override, VOM or EOM operation: The active mode will be honored. The return fan speed, if On, will be reduced to minimum and electric and gas heating will be disabled. *Failure during Return Fan Bypass operation: Diagnostic behavior changes to Immediate Shutdown. The return fan will be commanded Off and all other components turned Off or Closed."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Return Static Press Measurement Failure",
   "codes": [
    "Return Static Press Measurement Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Return Static Press Measurement Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Diagnostic triggers if the null voltage delta reported from the sensor while performing zero calibration is greater than the \"Max Duct Static Press Calibration Limit\""
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Software High Pressure Detection CktX",
   "codes": [
    "Software High Pressure Detection CktX",
    "Software High Pressure Detection CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "Software High Pressure Detection CktX",
   "meaning": "Displayed as: Software High Pressure Detection CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The discharge pressure, as measured discharge pressure sensor, has exceeded a percentage of the pressure limit in psia. This warning is generated to give additional information that could be used to determine why all compressors on the circuit shut down due to an Unexpected Compressor Shutdown diagnostic or why a Compressor Failed to Start diagnostic is generated. Even if the pressure has dropped below the percent of pressure limit, the historic diagnostics will still indicate that a high pressure was detected."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space CO<sub>2</sub> Sensor",
   "codes": [
    "Space CO<sub>2</sub> Sensor"
   ],
   "kind": "Warning",
   "name": "Space CO<sub>2</sub> Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Space CO<sub>2</sub> sensor has failed out of range. DCV control will be inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Humidity Sensor",
   "codes": [
    "Space Humidity Sensor"
   ],
   "kind": "Warning",
   "name": "Space Humidity Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Space Humidity sensor has failed out of range. No action is taken for this sensor failure only the Outdoor Air Humidity Sensor Active has special action."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Humidity Sensor Active",
   "codes": [
    "Space Humidity Sensor Active"
   ],
   "kind": "Warning",
   "name": "Space Humidity Sensor Active",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Space Humidity sensor value not available. Dehumidification and humidification will be disabled."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Pressure Sensor",
   "codes": [
    "Space Pressure Sensor"
   ],
   "kind": "Warning",
   "name": "Space Pressure Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Space Pressure sensor has failed out of range. Statitrac control will be terminated and the Relief Fan Speed and Relief Damper command will fall back to OA Damper Tracking."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Static Press Measurement Failure",
   "codes": [
    "Space Static Press Measurement Failure"
   ],
   "kind": "Warning",
   "name": "Space Static Press Measurement Failure",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "Diagnostic triggers if the null voltage delta reported from the sensor while performing zero calibration is greater than the \"Max Space Static Press Calibration Limit\" Statitrac control will be terminated and the Relief Fan Speed and Relief Damper command will fall back to OA Damper Tracking."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Temp Cooling Setpoint Input",
   "codes": [
    "Space Temp Cooling Setpoint Input"
   ],
   "kind": "Warning",
   "name": "Space Temp Cooling Setpoint Input",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The input to the Hex IO module has failed. Cool Setpoint Wired failed with Heat Setpoint Wired available: The unit will calculate the cooling setpoint based on the heating setpoint and offset. Cool Setpoint Wired failed with Heat Setpoint Wired not available: The unit will fall back to the \"Space Temp Cooling Setpoint Default\" setting on the front panel."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Temp Heating Setpoint Input",
   "codes": [
    "Space Temp Heating Setpoint Input"
   ],
   "kind": "Warning",
   "name": "Space Temp Heating Setpoint Input",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The input to the Hex IO module has failed. Heat Setpoint Wired failed with Cool Setpoint Wired available: The unit will calculate the heating setpoint based on the cooling setpoint and offset. Heat Setpoint Wired failed with Cool Setpoint Wired not available: The unit will fall back to the \"Space Temp Heating Setpoint Default\" setting on the front panel."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Temperature Invalid Active",
   "codes": [
    "Space Temperature Invalid Active"
   ],
   "kind": "VVZT/CVZT: Normal Shutdown VVDA/CVDA: Warning",
   "name": "Space Temperature Invalid Active",
   "meaning": "Target: Unit. Severity: VVZT/CVZT: Normal Shutdown VVDA/CVDA: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "There is no valid source for Space Temperature Sensor Active. All sources are unavailable. VVZT/CVZT: Unit Shutdown VVDA/CVDA: Unit continues to operate and disables the following functions: All Unoccupied modes (heat, cool, DH), Daytime Warmup, Morning Warmup Pre Cool Dehumidification"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Space Temperature Sensor",
   "codes": [
    "Space Temperature Sensor"
   ],
   "kind": "Warning",
   "name": "Space Temperature Sensor",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The Space Temperature sensor input is out of range. Multi-zone: If Space Temperature Active is invalid, all functions requiring space temperature will be inhibited. Single-zone: Unit operation will be inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Starts/Hours Modified - CprsrXY",
   "codes": [
    "Starts/Hours Modified - CprsrXY",
    "Starts/Hours Modified - CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\"",
    "Starts/Hours Modified"
   ],
   "kind": "Warning",
   "name": "Starts/Hours Modified - CprsrXY",
   "meaning": "Displayed as: Starts/Hours Modified - CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\". Target: Cprsr. Severity: Warning. Persistence: Non-Latching. Reset level: Remote.",
   "causes": [
    "The circuit X compressor Y cumulative value of starts and or hours have been modified by a write override from TU. No unit response."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Suction Pressure Sensor CktX",
   "codes": [
    "Suction Pressure Sensor CktX",
    "Suction Pressure Sensor CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Suction Pressure Sensor CktX",
   "meaning": "Displayed as: Suction Pressure Sensor CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Circuit X Suction Pressure sensor has failed out of range. Circuit X operation is terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Suction Temperature 1 CktX",
   "codes": [
    "Suction Temperature 1 CktX",
    "Suction Temperature 1 CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Suction Temperature 1 CktX",
   "meaning": "Displayed as: Suction Temperature 1 CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Suction Temperature sensor has failed out of range for circuit X. Circuit X operation is terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Suction Temperature 2 CktX",
   "codes": [
    "Suction Temperature 2 CktX",
    "Suction Temperature 2 CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Suction Temperature 2 CktX",
   "meaning": "Displayed as: Suction Temperature 2 CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "The Suction Temperature 2 sensor has failed out of range for circuit X. Circuit X operation is terminated."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Superheat High Limit Lockout CktX",
   "codes": [
    "Superheat High Limit Lockout CktX",
    "Superheat High Limit Lockout CktX where X is \"1\" or \"2\""
   ],
   "kind": "Immediate Shutdown",
   "name": "Superheat High Limit Lockout CktX",
   "meaning": "Displayed as: Superheat High Limit Lockout CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "High superheat is detected and severe enough to shut down the circuit. Circuit X operation is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Supply Fan Bypass Enabled",
   "codes": [
    "Supply Fan Bypass Enabled"
   ],
   "kind": "Warning",
   "name": "Supply Fan Bypass Enabled",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "This diagnostic is generated to notify system control integrators that the unit is operating in Supply Fan VFD Bypass mode."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Supply Fan Bypass Interrupt Failure",
   "codes": [
    "Supply Fan Bypass Interrupt Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Supply Fan Bypass Interrupt Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Any time the Supply Fans are not being commanded On in Bypass Mode and a Flow Proving condition from the Discharge Air Pressure sensor exists for 40 continuous seconds. Unit operation is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Supply Fan Bypass Proving Failure",
   "codes": [
    "Supply Fan Bypass Proving Failure"
   ],
   "kind": "Immediate Shutdown",
   "name": "Supply Fan Bypass Proving Failure",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Any time the Supply Fans are being commanded On in Bypass Mode and a No-Flow Proving condition from the Discharge Air Pressure sensor exists for 40 continuous seconds. Unit operation is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Supply Fan X Proving Failure",
   "codes": [
    "Supply Fan X Proving Failure",
    "Supply Fan X Proving Failure where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "Supply Fan X Proving Failure",
   "meaning": "Displayed as: Supply Fan X Proving Failure where X is \"1\" or \"2\". Target: Unit. Severity: Warning*. Persistence: Latching. Reset level: Remote.",
   "causes": [
    "Any time Supply Fan X is being commanded On in Bypass Mode and a No-Flow Proving indication from the fans VFD exists for 40 continuous seconds. Failure of fan X with other fan available: Generate \"Supply Fan X Proving Failure\" diagnostic and lockout all heating operation. *Failure of fan X with other fan not-available: Generate \"Supply Fan X Proving Failure\" and inhibit unit operation. Diagnostic behavior changes to Immediate Shutdown."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Unexpected Compressor Shutdown CprsrXY",
   "codes": [
    "Unexpected Compressor Shutdown CprsrXY",
    "Unexpected Compressor Shutdown CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\"",
    "Unexpected Compressor Shutdown"
   ],
   "kind": "Immediate Shutdown",
   "name": "Unexpected Compressor Shutdown CprsrXY",
   "meaning": "Displayed as: Unexpected Compressor Shutdown CprsrXY where X is \"1\" or \"2\" where Y is \"A\", \"B\" or \"C\". Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "A non-command shutdown of the compressor occurred. The controller detected that the input was not proven. Sources for this condition are High Pressure Cutout switch opening, a fault from the compressor protection module, contactor failure or wiring. Circuit X operation is inhibited."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Unit Economizing When It Should Not",
   "codes": [
    "Unit Economizing When It Should Not"
   ],
   "kind": "Warning",
   "name": "Unit Economizing When It Should Not",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote, Local.",
   "causes": [
    "Units NOT configured for Energy Recovery Wheel or Ultra Low Leak Dampers (Title 24). The unit is in active economizer cooling. The economizer (OAD) command has been lower than the economizer position by 10% for 5 continuous minutes. Cooling with Economizer Enabled",
    "Immediate Shutdown, Latching: Units configured for Energy Recovery Wheel or Ultra Low Leak Dampers (Title 24). The unit is in active economizer cooling. The economizer (OAD) command has been lower than the economizer position by 10% for 5 continuous minutes. Cooling with Economizer EnabledOr The Outdoor Air Damper position is > 70% while the Return Air Damer position is < 30%. (In this case the difference between the damper command and the Return Air Damper position is < the difference between the damper command and the Outdoor Air Damper position.)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Unit Not Economizing When It Should",
   "codes": [
    "Unit Not Economizing When It Should"
   ],
   "kind": "Warning",
   "name": "Unit Not Economizing When It Should",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Remote, Local.",
   "causes": [
    "Units NOT configured for Energy Recovery Wheel or Ultra Low Leak Dampers (Title 24). The unit is in active economizer cooling. The economizer (OAD) command has been greater than the economizer position by 10% for 5 continuous minutes. Cooling with Economizer Enabled.",
    "Immediate Shutdown, Latching: Units configured for Energy Recovery Wheel or Ultra Low Leak Dampers (Title 24). The unit is in active economizer cooling. The economizer (OAD) command has been greater than the economizer position by 10% for 5 continuous minutes. Cooling with Economizer Enabled. Or The Outdoor Air Damper position is < 30% while the Return Air Damper position is > 70%. (In this case the difference between the damper command and the Return Air Damper position is < the difference between the damper command and the Outdoor Air Damper position.)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Ventilation Override Mode A",
   "codes": [
    "Ventilation Override Mode A"
   ],
   "kind": "Warning",
   "name": "Ventilation Override Mode A",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is actively in a VOM A event with outputs commanded per the settings entered at the Front Panel. (Default setting: Unit Off)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Ventilation Override Mode B",
   "codes": [
    "Ventilation Override Mode B"
   ],
   "kind": "Warning",
   "name": "Ventilation Override Mode B",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is actively in a VOM B event with outputs commanded per the settings entered at the Front Panel. (Default setting: Pressurize)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Ventilation Override Mode C",
   "codes": [
    "Ventilation Override Mode C"
   ],
   "kind": "Warning",
   "name": "Ventilation Override Mode C",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is actively in a VOM C event with outputs commanded per the settings entered at the Front Panel. (Default setting: Relief)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Ventilation Override Mode D",
   "codes": [
    "Ventilation Override Mode D"
   ],
   "kind": "Warning",
   "name": "Ventilation Override Mode D",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is actively in a VOM D event with outputs commanded per the settings entered at the Front Panel. (Default setting: Purge)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "Ventilation Override Mode E",
   "codes": [
    "Ventilation Override Mode E"
   ],
   "kind": "Warning",
   "name": "Ventilation Override Mode E",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The unit is actively in a VOM E event with outputs commanded per the settings entered at the Front Panel. (Default setting: Purge w/ Duct Static Pressure Cntl)"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Compressor Earth/Ground Fault- Cprsr1A",
   "codes": [
    "VFD Compressor Earth/Ground Fault- Cprsr1A"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Compressor Earth/Ground Fault- Cprsr1A",
   "meaning": "Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "An earth ground fault has resulted in a discharge from the output phases to ground, either in the cable between the adjustable frequency drive and the motor or in the motor itself. Further compressor operation is not recommended until measurements to ground can be taken from the motor leads and the ground fault removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR200 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Compressor High Pressure Trip - Cprsr1A",
   "codes": [
    "VFD Compressor High Pressure Trip - Cprsr1A",
    "VFD Compressor High Pressure Trip"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Compressor High Pressure Trip - Cprsr1A",
   "meaning": "Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "The drive safe stop input was activated. This trip is the result of a high pressure cutout. The high pressure switch must reset once the pressure has dropped and a manual reset must be commanded at the user interface before the circuit will be allowed to restart. This diagnostic may require a power cycle to reset the TR200 drive (Safe Stop) alarm. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This diagnostic may require a power cycle to reset the TR200 drive (Safe Stop) alarm."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Compressor In Hand Mode - Cprsr1A",
   "codes": [
    "VFD Compressor In Hand Mode - Cprsr1A",
    "VFD Compressor In Hand Mode"
   ],
   "kind": "Warning",
   "name": "VFD Compressor In Hand Mode - Cprsr1A",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The drive has been put into hand mode at the drive interface. This will cause issues for normal sequences and operation"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Compressor Short Circuit- Cprsr1A",
   "codes": [
    "VFD Compressor Short Circuit- Cprsr1A"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Compressor Short Circuit- Cprsr1A",
   "meaning": "Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "A short circuit in the motor windings or the motor terminals was detected. Compressor operation is not recommended until the short circuit is removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR200 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Condenser Fan Ground Fault - CktX",
   "codes": [
    "VFD Condenser Fan Ground Fault - CktX",
    "VFD Condenser Fan Ground Fault - CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "VFD Condenser Fan Ground Fault - CktX",
   "meaning": "Displayed as: VFD Condenser Fan Ground Fault - CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "The condenser fan VFD on circuitX indicates an earth ground fault has resulted in a discharge from the output phases to ground, either in the cable between the adjustable frequency drive and the motor or in the motor itself. Condenser fan control will revert to fixed-speed fan algorithm using remaining fans. Further operation of the failed fan is not recommended until measurements to ground can be taken from the motor leads and the ground fault removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR170 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Condenser Fan In Hand Mode - CktX",
   "codes": [
    "VFD Condenser Fan In Hand Mode - CktX",
    "VFD Condenser Fan In Hand Mode - CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "VFD Condenser Fan In Hand Mode - CktX",
   "meaning": "Displayed as: VFD Condenser Fan In Hand Mode - CktX where X is \"1\" or \"2\". Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The condenser fan VFD on circuitX has been put into hand mode at the drive interface. Should be for testing only as this will cause issues for normal sequences and operation."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Condenser Fan Motor Current Overload - CktX",
   "codes": [
    "VFD Condenser Fan Motor Current Overload - CktX",
    "VFD Condenser Fan Motor Current Overload - CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "VFD Condenser Fan Motor Current Overload - CktX",
   "meaning": "Displayed as: VFD Condenser Fan Motor Current Overload - CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "The condenser fan VFD on circuitX indicates a peak current of approximately 200% of rated current was exceeded for 1.5 seconds. The remaining condenser fans on circuitX will revert to fixed-speed fan algorithm control. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR170 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Condenser Fan Short Circuit - CktX",
   "codes": [
    "VFD Condenser Fan Short Circuit - CktX",
    "VFD Condenser Fan Short Circuit - CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "VFD Condenser Fan Short Circuit - CktX",
   "meaning": "Displayed as: VFD Condenser Fan Short Circuit - CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "The condenser fan VFD on circuitX indicates a short circuit in the motor windings or the motor terminals was detected. The remaining condenser fans on circuitX will revert to fixed-speed fan algorithm control. Note: Further operation of the failed fan is not recommended until the short circuit is removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR170 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Cprsr Current Overload - Cprsr1A",
   "codes": [
    "VFD Cprsr Current Overload - Cprsr1A",
    "VFD Cprsr Current Overload"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Cprsr Current Overload - Cprsr1A",
   "meaning": "Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "The inverter peak current of approximately 200% of rated current was exceeded for 1.5 seconds. This is a drive enforced lockout. Note: There is Drive behavior that results from a Drive Overcurrent where the drive continues to operate at reduced RPM. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR200 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Fault Compressor - Cprsr1A",
   "codes": [
    "VFD Fault Compressor - Cprsr1A",
    "VFD Fault Compressor"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Fault Compressor - Cprsr1A",
   "meaning": "Target: Circuit. Severity: Immediate Shutdown. Persistence: Non-Latching. Reset level: Local. Also listed: Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "VFD Fault. Numerous vfd faults can cause this general fault/vfd alarm. When the vfd trips on a general alarm, the alarm may be latching or non-latching depending on the vfd settings. This Symbio 800 diagnostic is auto-reset and will persist until the vfd clears the general alarm. Specific Diagnostic will need to be confirmed at VFD's Diagnostic Log (15-30)",
    "A VFD Fault has occurred four times before the compressor starts and runs for its minimum on-time. Numerous vfd faults can cause this general fault/vfd alarm. Specific Diagnostic will need to be confirmed at VFD's Diagnostic Log (15-30) A volatile fault count variable stores the count status. The count is cleared for any of the following three conditions: Variable speed compressor starts and runs for its minimum on-time. Diagnostic manual reset. Controller power cycle."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Fault Condenser Fan - CktX",
   "codes": [
    "VFD Fault Condenser Fan - CktX",
    "VFD Fault Condenser Fan - CktX where X is \"1\" or \"2\""
   ],
   "kind": "Warning",
   "name": "VFD Fault Condenser Fan - CktX",
   "meaning": "Displayed as: VFD Fault Condenser Fan - CktX where X is \"1\" or \"2\". Target: Circuit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "The condenser fan VFD on circuitX indicates a general VFD Fault. Numerous drive faults can cause this general fault. Reference the TR170 Installation and Operating manual for a list of fault codes and descriptions. Condenser fan control will revert to fixed-speed fan algorithm using remaining fans. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Fault Relief Fan - X",
   "codes": [
    "VFD Fault Relief Fan - X",
    "VFD Fault Relief Fan - X where X is \"1\", \"2\" or \"3\"",
    "VFD Fault Relief Fan"
   ],
   "kind": "Warning",
   "name": "VFD Fault Relief Fan - X",
   "meaning": "Displayed as: VFD Fault Relief Fan - X where X is \"1\", \"2\" or \"3\". Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Relief fan X indicates a general Fault. Numerous drive faults can cause this general fault. Reference the EBM-PAPST Installation and Operating manual for a list of fault codes and descriptions. (Clears on Reset) Failure of fan X with other fans available: No action. Failure of fan X with other fans not-available: Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Fault Return Fan",
   "codes": [
    "VFD Fault Return Fan"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Fault Return Fan",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Numerous drive faults can cause this general fault. Reference the TR150 Installation and Operating manual for a list of fault codes and descriptions. *The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Fault Supply Fan - X",
   "codes": [
    "VFD Fault Supply Fan - X",
    "VFD Fault Supply Fan - X where X is \"1\" or \"2\"",
    "VFD Fault Supply Fan"
   ],
   "kind": "Warning",
   "name": "VFD Fault Supply Fan - X",
   "meaning": "Displayed as: VFD Fault Supply Fan - X where X is \"1\" or \"2\". Target: Unit. Severity: Warning*. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Supply fan X VFD indicates a general Fault. Numerous drive faults can cause this general fault. Reference the TR150 Installation and Operating manual for a list of fault codes and descriptions. Failure of fan X with the other fan available: Generate a \"Supply Fan X Proving Failure\" on the failed fan, allow the working fan to continue and lock-out all heating operation. *Failure of fan X with the other fan not-available: Generate a \"Supply Fan X Proving Failure\" on the failed fan and shutdown the unit. Diagnostic changes behavior to Immediate Shutdown. *The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Ground Fault",
   "codes": [
    "VFD Relief Fan Ground Fault"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Ground Fault",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 1 or Ipak 2 units. VFD earth ground fault has resulted in a discharge from the output phases to ground, either in the cable between the adjustable frequency drive and the motor or in the motor itself. Further fan operation is not recommended until measurements to ground can be taken from the motor leads and the ground fault removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset, this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power. Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan In Hand Mode",
   "codes": [
    "VFD Relief Fan In Hand Mode"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan In Hand Mode",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Ipak 1 or Ipak 2 units. VFD drive has been put into hand mode at the drive interface. This will cause issues for normal startup and running. Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Locked Motor - X",
   "codes": [
    "VFD Relief Fan Locked Motor - X",
    "VFD Relief Fan Locked Motor - X where X is \"1\", \"2\" or \"3\"",
    "VFD Relief Fan Locked Motor"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Locked Motor - X",
   "meaning": "Displayed as: VFD Relief Fan Locked Motor - X where X is \"1\", \"2\" or \"3\". Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 3 only. Relief fan X indicates something has blocked the rotor from turning. Ice is a common one in some applications. (Motor Auto Reset) Failure of fan X with other fans available: No action. Failure of fan X with the other fans not-available: Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Motor Current Overload",
   "codes": [
    "VFD Relief Fan Motor Current Overload"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Motor Current Overload",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 1 or Ipak 2 units. VFD inverter peak current of approximately 200% of rated current was exceeded for 1.5 seconds. This is a drive enforced lockout. *The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset, this diagnostic will be cleared in the Symbio 800 controller be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage the drive protects itself by generating a Trip Lock that can only be cleared by cycling power. Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Motor Overheated - X",
   "codes": [
    "VFD Relief Fan Motor Overheated - X",
    "VFD Relief Fan Motor Overheated - X where X is \"1\", \"2\" or \"3\"",
    "VFD Relief Fan Motor Overheated"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Motor Overheated - X",
   "meaning": "Displayed as: VFD Relief Fan Motor Overheated - X where X is \"1\", \"2\" or \"3\". Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 3 only. Relief fan X indicates motor thermocouples have reached a too-high temperature. Typically caused by excessively high ambient temp. (Motor Manual Reset) Failure of fan X with other fans available: No action. Failure of fan X with the other fans not-available: Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Power Mod Overheated - X",
   "codes": [
    "VFD Relief Fan Power Mod Overheated - X",
    "VFD Relief Fan Power Mod Overheated - X where X is \"1\", \"2\" or \"3\"",
    "VFD Relief Fan Power Mod Overheated"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Power Mod Overheated - X",
   "meaning": "Displayed as: VFD Relief Fan Power Mod Overheated - X where X is \"1\", \"2\" or \"3\". Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 3 only. Relief fan X indicates rectifier thermocouple has reached a too-high temperature. Typically caused by excessively high ambient temp. (Motor Manual Reset) Failure of fan X with other fans available: No action. Failure of fan X with the other fans not-available: Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Short Circuit",
   "codes": [
    "VFD Relief Fan Short Circuit"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Short Circuit",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 1 or Ipak 2 units. VFD short circuit in the motor windings or the motor terminals was detected. Fan operation is not recommended until the short circuit is removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset, this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power. Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Relief Fan Speed Parameter Failure - X",
   "codes": [
    "VFD Relief Fan Speed Parameter Failure - X",
    "VFD Relief Fan Speed Parameter Failure - X where X is \"1\", \"2\" or \"3\"",
    "VFD Relief Fan Speed Parameter Failure"
   ],
   "kind": "Warning",
   "name": "VFD Relief Fan Speed Parameter Failure - X",
   "meaning": "Displayed as: VFD Relief Fan Speed Parameter Failure - X where X is \"1\", \"2\" or \"3\". Target: Unit. Severity: Warning. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Ipak 3 only. Relief fan X indicates its Maximum Speed parameter does not match the Maximum Permissible Speed parameter. (EC-Clone Required) Failure of fan X with other fans available: No action. Failure of fan X with the other fans not-available: Relief damper is closed, relief fan commanded off and the Economizing will be disable and the outside air damper will be driven to the active minimum position. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Return Fan Ground Fault",
   "codes": [
    "VFD Return Fan Ground Fault"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Return Fan Ground Fault",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "An earth ground fault has resulted in a discharge from the output phases to ground, either in the cable between the adjustable frequency drive and the motor or in the motor itself. Further fan operation is not recommended until measurements to ground can be taken from the motor leads and the ground fault removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Return Fan In Hand Mode",
   "codes": [
    "VFD Return Fan In Hand Mode"
   ],
   "kind": "Warning",
   "name": "VFD Return Fan In Hand Mode",
   "meaning": "Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "The drive has been put into hand mode at the drive interface. This will cause issues for normal startup and running."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Return Fan Motor Current Overload",
   "codes": [
    "VFD Return Fan Motor Current Overload"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Return Fan Motor Current Overload",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "VFD indicates peak current of approximately 200% of rated current was exceeded for 1.5 seconds. This is a drive enforced lockout. Generate the diagnostic on the failed fan and shutdown the unit. *The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Return Fan Short Circuit",
   "codes": [
    "VFD Return Fan Short Circuit"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Return Fan Short Circuit",
   "meaning": "Target: Unit. Severity: Immediate Shutdown. Persistence: Latching. Reset level: Local.",
   "causes": [
    "A short circuit in the motor windings or the motor terminals was detected. Fan operation is not recommended until the short circuit is removed. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Supply Fan Ground Fault - X",
   "codes": [
    "VFD Supply Fan Ground Fault - X",
    "VFD Supply Fan Ground Fault - X where X is \"1\" or \"2\"",
    "VFD Supply Fan Ground Fault"
   ],
   "kind": "Warning",
   "name": "VFD Supply Fan Ground Fault - X",
   "meaning": "Displayed as: VFD Supply Fan Ground Fault - X where X is \"1\" or \"2\". Target: Unit. Severity: Warning*. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Supply fan X VFD indicates an earth ground fault has resulted in a discharge from the output phases to ground, either in the cable between the adjustable frequency drive and the motor or in the motor itself. Further fan operation is not recommended until measurements to ground can be taken from the motor leads and the ground fault removed. Failure of fan X with the other fan available: Generate a \"Supply Fan X Proving Failure\" diagnostic on the failed fan, allow the working fan to continue and lock-out all heating operation. *Failure of fan X with the other fan not-available: Generate a \"Supply Fan X Proving Failure\" diagnostic on the failed fan and shutdown the unit. Diagnostic behavior changes to Immediate Shutdown. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Supply Fan In Hand Mode - X",
   "codes": [
    "VFD Supply Fan In Hand Mode - X",
    "VFD Supply Fan In Hand Mode - X where X is \"1\" or \"2\"",
    "VFD Supply Fan In Hand Mode"
   ],
   "kind": "Warning",
   "name": "VFD Supply Fan In Hand Mode - X",
   "meaning": "Displayed as: VFD Supply Fan In Hand Mode - X where X is \"1\" or \"2\". Target: Unit. Severity: Warning. Persistence: Non-Latching. Reset level: Local.",
   "causes": [
    "Supply fan X VFD has been put into hand mode at the drive interface. This should be for testing only as this will cause issues for normal startup and running"
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Supply Fan Motor Current Overload - X",
   "codes": [
    "VFD Supply Fan Motor Current Overload - X",
    "VFD Supply Fan Motor Current Overload - X where X is \"1\" or \"2\"",
    "VFD Supply Fan Motor Current Overload"
   ],
   "kind": "Warning",
   "name": "VFD Supply Fan Motor Current Overload - X",
   "meaning": "Displayed as: VFD Supply Fan Motor Current Overload - X where X is \"1\" or \"2\". Target: Unit. Severity: Warning*. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Supply fan X VFD indicates peak current of approximately 200% of rated current was exceeded for 1.5 seconds. This is a drive enforced lockout. Failure of fan X with the other fan available: Generate a \"Supply Fan X Proving Failure\" diagnostic on the failed fan, allow the working fan to continue and lock-out all heating operation. *Failure of fan X with the other fan not-available: Generate a \"Supply Fan X Proving Failure\" diagnostic on the failed fan and shutdown the unit. Diagnostic behavior changes to Immediate Shutdown. *The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Supply Fan Short Circuit - X",
   "codes": [
    "VFD Supply Fan Short Circuit - X",
    "VFD Supply Fan Short Circuit - X where X is \"1\" or \"2\"",
    "VFD Supply Fan Short Circuit"
   ],
   "kind": "Warning",
   "name": "VFD Supply Fan Short Circuit - X",
   "meaning": "Displayed as: VFD Supply Fan Short Circuit - X where X is \"1\" or \"2\". Target: Unit. Severity: Warning*. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Supply fan X VFD indicates a short circuit in the motor windings or the motor terminals was detected. Fan operation is not recommended until the short circuit is removed. Failure of fan X with the other fan available: Generate a \"Supply Fan X Proving Failure\" diagnostic on the failed fan, allow the working fan to continue and lock-out all heating operation. *Failure of fan X with the other fan not-available: Generate a \"Supply Fan X Proving Failure\" diagnostic on the failed fan and shutdown the unit. Diagnostic behavior changes to Immediate Shutdown.* The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. This drive alarm may be Trip Locked at the TR150 drive. If the drive determines that the condition could cause damage to the drive, the drive protects itself by generating a Trip Lock that can only be cleared by cycling power."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  },
  {
   "code": "VFD Supply Fan Torque Limit Exceeded- Cprsr1A",
   "codes": [
    "VFD Supply Fan Torque Limit Exceeded- Cprsr1A"
   ],
   "kind": "Immediate Shutdown",
   "name": "VFD Supply Fan Torque Limit Exceeded- Cprsr1A",
   "meaning": "Target: Circuit. Severity: Immediate Shutdown. Persistence: Latching*. Reset level: Local.",
   "causes": [
    "Supply fan X VFD indicates motor torque is higher than expected. * The Latching behavior for this diagnostic is latched in the drive. When the drive diagnostics are reset this diagnostic will be cleared in the Symbio 800 controller by setting its persistence to Non-Latching. The behavior for this diagnostic is set to non-latching in the drive and will be cleared when the condition is no longer active."
   ],
   "checks": [],
   "page": 1,
   "pageLabel": "Trane Help Center article",
   "section": "IntelliPak Symbio 800 Troubleshooting, diagnostics table (Programming Guide for IntelliPak with Symbio 800)"
  }
 ]
});
})(typeof window !== "undefined" ? window : globalThis);
