/* Trane Symbio 700 Precedent (YZJ) gas heat diagnostics. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "trane-symbio-700-precedent",
 "brand": "Trane",
 "family": "Symbio 700 controls, Precedent gas/electric rooftop 12.5 to 25 tons (YZJ), gas heat diagnostics",
 "label": "Trane Symbio 700 (Precedent YZJ)",
 "modelPrefixes": [
  "YZJ"
 ],
 "modelNote": "Trane Precedent cooling and gas/electric ultra high efficiency rooftop units, 12.5 to 25 tons, with Symbio 700 controls (YZJ150 to YZJ300). Loaded here: the two-stage ignition module LED diagnostics (Table 13) and the modulating gas ignition control display codes. The Symbio 700 controller alarm list itself is in the Application Guide ACC-APG002*-EN, which is not loaded yet.",
 "source": {
  "name": "Trane Packaged Rooftop Air Conditioners Precedent Cooling and Gas/Electric Ultra High Efficiency 12.5 to 25 Tons, Installation, Operation, and Maintenance, RT-SVX077B-EN, August 2023",
  "url": "https://elibrary.tranetechnologies.com/public/commercial-hvac/Literature/Installation%20Operation%20and%20Maintenance/RT-SVX077B-EN_08192023.pdf",
  "note": "Official Trane eLibrary PDF. Page numbers are PDF pages; the printed page number is the same."
 },
 "startupList": "trane-symbio-700-precedent",
 "refrigerant": true,
 "codeNote": "For the Symbio 700 controller diagnostics, the unit manual refers to the Application Guide Symbio 700 Controller with Precedent Packaged Rooftop Air-Conditioners (ACC-APG002*-EN).",
 "entries": [
  {
   "code": "IGN LED Steady Off",
   "codes": [
    "IGN LED Steady Off",
    "IGN Off",
    "Steady Off",
    "Ignition LED Off"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "Steady OFF: No Power/Failure/ Internal Failure",
   "meaning": "Steady OFF: No Power/Failure/ Internal Failure",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN LED Steady On",
   "codes": [
    "IGN LED Steady On",
    "IGN On",
    "Steady On",
    "Ignition LED On"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "Steady ON: Normal - No Call for heat",
   "meaning": "Steady ON: Normal - No Call for heat",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN LED Slow Flash",
   "codes": [
    "IGN LED Slow Flash",
    "IGN Slow Flash",
    "Slow Flash"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "Slow Flash Rate: Normal, call for heat (3/4 second on, 1/4 second off)",
   "meaning": "Slow Flash Rate: Normal, call for heat (3/4 second on, 1/4 second off)",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 1 Flash",
   "codes": [
    "IGN 1 Flash",
    "IGN 1",
    "1 Flash"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "1 Flash: Loss of Communication",
   "meaning": "1 Flash: Loss of Communication",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 2 Flashes",
   "codes": [
    "IGN 2 Flashes",
    "IGN 2",
    "2 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "2 Flashes: System Lockout: Failed to detect or sustain flame. (failure to ignite, no spark, low/no gas pressure, etc.)",
   "meaning": "2 Flashes: System Lockout: Failed to detect or sustain flame. (failure to ignite, no spark, low/no gas pressure, etc.)",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 3 Flashes",
   "codes": [
    "IGN 3 Flashes",
    "IGN 3",
    "3 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "3 Flashes: Pressure switch problem detected. (no vent air flow, bad CBM, closed at initial call for heat). Auto reset.",
   "meaning": "3 Flashes: Pressure switch problem detected. (no vent air flow, bad CBM, closed at initial call for heat). Auto reset.",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 4 Flashes",
   "codes": [
    "IGN 4 Flashes",
    "IGN 4",
    "4 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "4 Flashes: High Limit switch protection device open (excessive heat in combustion chamber, low airflow). Auto reset.",
   "meaning": "4 Flashes: High Limit switch protection device open (excessive heat in combustion chamber, low airflow). Auto reset.",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 5 Flashes",
   "codes": [
    "IGN 5 Flashes",
    "IGN 5",
    "5 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "5 Flashes: Flame sensed and gas valve not energized, or flame sensed and no call for heat.",
   "meaning": "5 Flashes: Flame sensed and gas valve not energized, or flame sensed and no call for heat.",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 6 Flashes",
   "codes": [
    "IGN 6 Flashes",
    "IGN 6",
    "6 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "6 Flashes: Flame Rollout Switch open. (CBM failure, incorrect gas pressure, incorrect primary air). Requires manual reset of the switch.",
   "meaning": "6 Flashes: Flame Rollout Switch open. (CBM failure, incorrect gas pressure, incorrect primary air). Requires manual reset of the switch.",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 7 Flashes",
   "codes": [
    "IGN 7 Flashes",
    "IGN 7",
    "7 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "7 Flashes: Weak Flame",
   "meaning": "7 Flashes: Weak Flame",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 8 Flashes",
   "codes": [
    "IGN 8 Flashes",
    "IGN 8",
    "8 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "8 Flashes: Internal Error",
   "meaning": "8 Flashes: Internal Error",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "IGN 9 Flashes",
   "codes": [
    "IGN 9 Flashes",
    "IGN 9",
    "9 Flashes"
   ],
   "kind": "Ignition module LED (two-stage gas)",
   "name": "9 Flashes: Hardware Mismatch",
   "meaning": "9 Flashes: Hardware Mismatch",
   "causes": [],
   "checks": [],
   "page": 38,
   "pageLabel": "38",
   "section": "Table 13, Ignition module diagnostics"
  },
  {
   "code": "888",
   "codes": [
    "888"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "Board Failure (Up to 10 seconds at power up)",
   "meaning": "Board Failure (Up to 10 seconds at power up). Verify 24 Vac signal input at connector J6.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "OFF",
   "codes": [
    "OFF"
   ],
   "kind": "Modulating gas display, Status",
   "name": "UP Mode: Burner state = Off",
   "meaning": "UP Mode: Burner state = Off.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "Pur",
   "codes": [
    "Pur"
   ],
   "kind": "Modulating gas display, Status",
   "name": "UP Mode: Burner state = Purge",
   "meaning": "UP Mode: Burner state = Purge.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "I6n",
   "codes": [
    "I6n",
    "Ign"
   ],
   "kind": "Modulating gas display, Status",
   "name": "UP Mode: Burner state = Ignition",
   "meaning": "UP Mode: Burner state = Ignition.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)",
   "note": "Shown as I6n on the seven-segment display."
  },
  {
   "code": "HEA",
   "codes": [
    "HEA"
   ],
   "kind": "Modulating gas display, Status",
   "name": "UP Mode: Burner state = Warm up",
   "meaning": "UP Mode: Burner state = Warm up.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "run",
   "codes": [
    "run"
   ],
   "kind": "Modulating gas display, Status",
   "name": "UP Mode: Burner state = Run",
   "meaning": "UP Mode: Burner state = Run.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "rEt",
   "codes": [
    "rEt"
   ],
   "kind": "Modulating gas display, Status",
   "name": "UP Mode: Burner state = Retry (with A 0 1 or A 0 2)",
   "meaning": "UP Mode: Burner state = Retry (with A 0 1 or A 0 2). Retry delay following either a failed ignition or a flame loss.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A01",
   "codes": [
    "A01"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Failed ignition attempt",
   "meaning": "Failed ignition attempt.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A02",
   "codes": [
    "A02"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Lost Flame",
   "meaning": "Lost Flame. Ignition was successful but then flame disappeared.",
   "causes": [],
   "checks": [],
   "page": 39,
   "pageLabel": "39",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A03",
   "codes": [
    "A03"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Insufficient Combustion Air",
   "meaning": "Insufficient Combustion Air. Blocked vent with actuator position derated by >20% from FRI setting.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A04",
   "codes": [
    "A04"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Limited Low Fire (due to Lost Flame Auto-Adaptation)",
   "meaning": "Limited Low Fire (due to Lost Flame Auto-Adaptation). Flame loss at low fire results in an auto-adjustment that limits the burner turn down during the rest of the current call for heat.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A05",
   "codes": [
    "A05"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Weak Flame Signal",
   "meaning": "Weak Flame Signal. Flame presence signal of less than 1.5µA indicates an aged flame rod.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A07",
   "codes": [
    "A07"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Loss of Inducer Motor Control",
   "meaning": "Loss of Inducer Motor Control. Air pressure is not modulating down at minimum inducer drive.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A08",
   "codes": [
    "A08"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Air Sensor Null Pressure Check out-of-tolerance",
   "meaning": "Air Sensor Null Pressure Check out-of-tolerance. Air pressure sensor zero reading appears to be out-of-tolerance.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A11",
   "codes": [
    "A11"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Failed Ignition: split manifold burner",
   "meaning": "Failed Ignition: split manifold burner. Failed Ignition, Split manifold burner, retries exhausted.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "A15",
   "codes": [
    "A15"
   ],
   "kind": "Modulating gas display, Alert",
   "name": "Weak Flame Signal: split manifold",
   "meaning": "Weak Flame Signal: split manifold. Weak Flame Signal, one or more split-manifold staged burners.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E01",
   "codes": [
    "E01"
   ],
   "kind": "Modulating gas display, 1hr L/O",
   "name": "Failed Ignition",
   "meaning": "Failed Ignition. Four failed ignition attempts have occurred.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E02",
   "codes": [
    "E02"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "Primary Limit Failure",
   "meaning": "Primary Limit Failure. Verify Primary Limit input at connector J8 and fuse at F1.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E03",
   "codes": [
    "E03"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "Modulation Valve Failure",
   "meaning": "Modulation Valve Failure. Valve Actuator did not reach a Park or Full On position.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E04",
   "codes": [
    "E04"
   ],
   "kind": "Modulating gas display, 30s L/O",
   "name": "Air Sensor Failure: Pressure Reading Low",
   "meaning": "Air Sensor Failure: Pressure Reading Low. Includes insufficient air lockout due to blocked vent. Includes air switch failure to open during pre-purge switch check.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E05",
   "codes": [
    "E05"
   ],
   "kind": "Modulating gas display, 30s L/O",
   "name": "Air Sensor Failure: Pressure Reading High",
   "meaning": "Air Sensor Failure: Pressure Reading High. Includes air switch failure to close during pre-purge switch check.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E08",
   "codes": [
    "E08"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "Improper Flame",
   "meaning": "Improper Flame.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E09",
   "codes": [
    "E09"
   ],
   "kind": "Modulating gas display, 0s L/O",
   "name": "No R-W Enable",
   "meaning": "No R-W Enable. An R-W open circuit is preventing the control from operating on a non-zero Firing Rate Demand or Firing Rate Input.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E11",
   "codes": [
    "E11"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "1287 Lockout (L/O)",
   "meaning": "1287 Lockout (L/O). 1287 L/O causes a 1285 L/O. Check 1287 control board LED state per the 1287 LED key below.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)",
   "note": "The manual refers to a 1287 LED key below, but no 1287 LED key is printed in this manual."
  },
  {
   "code": "E13",
   "codes": [
    "E13"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "Open fuse",
   "meaning": "Open fuse.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "E18",
   "codes": [
    "E18"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "1287 Improper Flame",
   "meaning": "1287 Improper Flame. Unexpected flame, Split manifold burner.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  },
  {
   "code": "Eid",
   "codes": [
    "Eid"
   ],
   "kind": "Modulating gas display, 10s L/O",
   "name": "Invalid I.D. Plug Installed",
   "meaning": "Invalid I.D. Plug Installed.",
   "causes": [],
   "checks": [],
   "page": 40,
   "pageLabel": "40",
   "section": "Ignition Module - Modulating Gas, display code table (Display Code, Code Type, Description, Additional Comments and Notes)"
  }
 ]
};
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
