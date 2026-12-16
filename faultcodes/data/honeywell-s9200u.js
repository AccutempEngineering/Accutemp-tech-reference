/* Honeywell S9200U1000 LED codes. Transcribed from the document named in source. */
(function (root) {
  var fam = {
   "id": "honeywell-s9200u",
   "brand": "Honeywell",
   "family": "S9200U1000 hot surface ignition integrated furnace control",
   "label": "Honeywell S9200U1000 (HSI furnace control)",
   "modelPrefixes": [
    "S9200U"
   ],
   "modelNote": "Look for S9200U1000 on the control label.",
   "source": {
    "name": "Honeywell S9200U1000 Universal Hot Surface Ignition Integrated Furnace Control Installation Instructions, 69-2075EF-09, Tables 11 and 12",
    "url": "https://customer.resideo.com/resources/Techlit/TechLitDocuments/69-0000s/69-2075EF.pdf"
   },
   "codeNote": "Three LEDs. Amber = flame, red = control status. Pick the code for the LED that is flashing. X+Y codes: X flashes, 1 second off, Y flashes, 3 seconds off, repeat.",
   "entries": [
    {
     "code": "2 (red)",
     "codes": [
      "2"
     ],
     "kind": "Red status LED",
     "name": "Pressure Switch failed Open",
     "meaning": "Pressure switch failed open.",
     "checks": [
      "Check: If inducer is running, inducer could be broken or disconnected, or inducer relay K4 may have failed.",
      "Check/Repair: Low line voltage; Pressure switch wiring loose; hose disconnected or leaking; water in hose; venting blocked or obstructed."
     ],
     "page": 21
    },
    {
     "code": "3 (red)",
     "codes": [
      "3"
     ],
     "kind": "Red status LED",
     "name": "Pressure Switch failed Closed",
     "meaning": "Pressure switch failed closed.",
     "checks": [
      "Check: If inducer is off; inducer relay (K4) could be welded.",
      "Check/Repair: Terminal wiring (shorted); pressure switch contacts (closed when should be open); pressure switch hoses have water build-up or obstruction."
     ],
     "page": 21
    },
    {
     "code": "4 (red)",
     "codes": [
      "4"
     ],
     "kind": "Red status LED",
     "name": "Pressure Switch opened during Trial For Ignition or Run Mode",
     "meaning": "Pressure switch opened during trial for ignition or run mode.",
     "checks": [
      "Check: See if inducer is running.",
      "Check/Repair: Restricted venting; low input voltage; water in horizontal vent length."
     ],
     "page": 21
    },
    {
     "code": "5 (red)",
     "codes": [
      "5"
     ],
     "kind": "Red status LED",
     "name": "Limit switch open",
     "meaning": "Limit switch open.",
     "checks": [
      "Check: Wiring; restricted airflow through heat exchanger; clogged filters; slow circulator fan speed.",
      "Repair: Remove restrictions. Increase airflow through furnace (increase motor speed, open more ducts, add more returns)."
     ],
     "page": 21
    },
    {
     "code": "6 (red)",
     "codes": [
      "6"
     ],
     "kind": "Red status LED",
     "name": "Unexpected flame - Waiting for flame to be off after the 20 second delay",
     "meaning": "Unexpected flame, waiting for flame to be off after the 20 second delay.",
     "checks": [
      "Check/Repair: Gas valve leakage."
     ],
     "page": 21
    },
    {
     "code": "2+1 (red)",
     "codes": [
      "2+1",
      "21"
     ],
     "kind": "Red status LED, soft lockout",
     "name": "Soft Lockout - Exceed maximum number of retries",
     "meaning": "Soft lockout, exceeded maximum number of retries.",
     "checks": [
      "Check/Repair: Gas supply (pressure, supply, shut-off valves, gas valve); ignition (HSI element not properly positioned and glowing); flame sensing (lead-wire broken or grounded, flame rod not properly positioned, or flame rod contamination); low line voltage."
     ],
     "page": 21
    },
    {
     "code": "2+3 (red)",
     "codes": [
      "2+3",
      "23"
     ],
     "kind": "Red status LED, soft lockout",
     "name": "Soft Lockout - Exceeded maximum number of recycles or retries where the last recycle/retry was due to the pressure switch opening",
     "meaning": "Soft lockout, exceeded maximum number of recycles or retries where the last recycle/retry was due to the pressure switch opening.",
     "checks": [
      "Check/Repair: Pressure switch wiring; slow inducer; restricted, excessive, or obstructed venting; unstable line voltage."
     ],
     "page": 21
    },
    {
     "code": "2+4 (red)",
     "codes": [
      "2+4",
      "24"
     ],
     "kind": "Red status LED, soft lockout",
     "name": "Soft Lockout - Exceeded maximum number of recycles where the last recycle was due to a flame failure",
     "meaning": "Soft lockout, exceeded maximum number of recycles where the last recycle was due to a flame failure.",
     "checks": [
      "Check/Repair: Gas supply; flame sensor wiring."
     ],
     "page": 21
    },
    {
     "code": "2+5 (red)",
     "codes": [
      "2+5",
      "25"
     ],
     "kind": "Red status LED, soft lockout",
     "name": "Soft Lockout - Exceeded maximum number of recycles where the last recycle was due to the limit circuit opening or the limit remained open longer than three minutes",
     "meaning": "Soft lockout, exceeded maximum number of recycles where the last recycle was due to the limit circuit opening or the limit remained open longer than three minutes.",
     "checks": [
      "Check: Wiring; restricted airflow through heat exchanger; clogged filters; slow circulator fan speed.",
      "Repair: Remove restrictions. Increase airflow through furnace (increase motor speed, open more ducts, add more returns)."
     ],
     "page": 21
    },
    {
     "code": "2+6 (red)",
     "codes": [
      "2+6",
      "26"
     ],
     "kind": "Red status LED, soft lockout",
     "name": "Soft Lockout - Gas Valve Failed to Make",
     "meaning": "Soft lockout, gas valve failed to make.",
     "checks": [
      "Check/Repair: Gas valve, Gas valve wiring.",
      "Replace S9200U1000 if problem persists."
     ],
     "page": 21
    },
    {
     "code": "3+1 (red)",
     "codes": [
      "3+1",
      "31"
     ],
     "kind": "Red status LED",
     "name": "Low 24V (Control restarts if the error recovers)",
     "meaning": "Low 24V. Control restarts if the error recovers.",
     "checks": [
      "Check/Repair: Low voltage transformer and circuit.",
      "Voltage should be nominally 24 Vac with 120 Vac on incoming line voltage. Verify low voltage under all thermostat request modes to insure there are no issues with other low voltage loads such as the outdoor unit 24 Vac contactor."
     ],
     "page": 21
    },
    {
     "code": "3+2 (red)",
     "codes": [
      "3+2",
      "32"
     ],
     "kind": "Red status LED",
     "name": "Bad Fuse",
     "meaning": "Bad fuse.",
     "checks": [
      "Check: Wiring (limit, rollout, pressure switch shorted to chassis; EnviraCOM bus); gas valve could be shorted.",
      "Turn off the power and replace the fuse with a fuse of the same type.",
      "Cycle power to appliance and run heating sequence."
     ],
     "page": 21,
     "note": "The manual adds: if this failure repeats, replace the control."
    },
    {
     "code": "3+4 (red)",
     "codes": [
      "3+4",
      "34"
     ],
     "kind": "Red status LED",
     "name": "Gas valve error - Miswire or welded (Control restarts if the error recovers and it has not been detected five times yet)",
     "meaning": "Gas valve error, miswire or welded. Control restarts if the error recovers and it has not been detected five times yet.",
     "checks": [
      "Check/Repair: Gas valve wiring.",
      "Cycle power to appliance and run heating sequence.",
      "If this failure repeats, replace the control."
     ],
     "page": 21
    },
    {
     "code": "3+5 (red)",
     "codes": [
      "3+5",
      "35"
     ],
     "kind": "Red status LED",
     "name": "Control failed Self Check, internal error, or failed hardware (Control restarts if the error recovers.)",
     "meaning": "Control failed self check, internal error, or failed hardware. Control restarts if the error recovers. This covers hardware errors like flame sense circuit faults, pin shorts, etc.",
     "checks": [
      "Cycle power to appliance and run heating sequence. If this failure repeats, replace the control."
     ],
     "page": 21
    },
    {
     "code": "3+6 (red)",
     "codes": [
      "3+6",
      "36"
     ],
     "kind": "Red status LED",
     "name": "Reversed Line Voltage Polarity or Poor Earth Ground (Control restarts if the error recovers within 5 minutes after the fault has cleared.)",
     "meaning": "Reversed line voltage polarity or poor earth ground. Control restarts if the error recovers within 5 minutes after the fault has cleared.",
     "checks": [
      "Check: 1. Line voltage input wiring. Assure line voltage hot lead is attached to L1.",
      "2. Ground wire from control to appliance and appliance earth ground.",
      "3. Voltage between line volt Neutral and appliance chassis. If over 10 volts, repair the wiring or move the furnace to another circuit with a good earth ground."
     ],
     "page": 21,
     "note": "The manual adds: Repair: Reverse line voltage inputs if line volt hot lead is not attached to the L1 input."
    },
    {
     "code": "4+1 (red)",
     "codes": [
      "4+1",
      "41"
     ],
     "kind": "Red status LED, hard lockout",
     "name": "Hard Lockout - Rollout circuit open or previously opened.",
     "meaning": "Hard lockout, rollout circuit open or previously opened.",
     "checks": [
      "Check/Repair: Flue restrictions; heat exchanger restricted",
      "Check burner. Check Rollout Switch including switch cables.",
      "Reset rollout if necessary."
     ],
     "page": 22,
     "note": "The manual adds: Do not operate until repairs are made. Cycle power to appliance and run heating sequence. If this failure repeats, replace the control."
    },
    {
     "code": "4+2 (red)",
     "codes": [
      "4+2",
      "42"
     ],
     "kind": "Red status LED, hard lockout",
     "name": "Hard Lockout - Gas valve welded relay detected for five times",
     "meaning": "Hard lockout, gas valve welded relay detected for five times.",
     "checks": [
      "Check/Repair: Gas valve wiring.",
      "Cycle power to appliance and run heating sequence.",
      "If this failure repeats, replace the control."
     ],
     "page": 22
    },
    {
     "code": "Pulse (red)",
     "codes": [
      "PULSE"
     ],
     "kind": "Red status LED",
     "name": "Control powered (Standby; No Call for Heat)",
     "meaning": "Control powered, standby, no call for heat.",
     "checks": [],
     "page": 21
    },
    {
     "code": "Heartbeat (red)",
     "codes": [
      "HEARTBEAT"
     ],
     "kind": "Red status LED",
     "name": "Call for Heat - Normal operation",
     "meaning": "Call for heat, normal operation.",
     "checks": [],
     "page": 21
    },
    {
     "code": "Periodic Blink (amber)",
     "codes": [
      "PERIODICBLINK",
      "BLINK"
     ],
     "kind": "Amber flame LED",
     "name": "Call for heat - Low flame current",
     "meaning": "Call for heat, low flame current.",
     "checks": [
      "Check: Flame rod for contamination or loose wiring; low gas pressure."
     ],
     "page": 20,
     "note": "During local history recall, this fault is flashed as a 1 + 2 pattern."
    },
    {
     "code": "Heartbeat (amber)",
     "codes": [
      "HEARTBEATAMBER",
    "HEARTBEAT"
     ],
     "kind": "Amber flame LED",
     "name": "Flame sense out of sequence, or flame present",
     "meaning": "Heartbeat on the amber LED means either: control powered, call for heat, flame present (normal); or call for heat, flame sense out of sequence, flame still present.",
     "checks": [
      "Check/Repair: Flame at burners, if present replace gas valve."
     ],
     "page": 20,
     "note": "The check applies to the flame sense out of sequence case. Flame present with a heartbeat is normal operation."
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
