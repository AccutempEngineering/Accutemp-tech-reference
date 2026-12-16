/* Honeywell S8600/S8610/S8670 continuous retry LED codes. Transcribed from the document named in source. */
(function (root) {
  var fam = {
   "id": "honeywell-s8600",
   "brand": "Honeywell",
   "family": "S8600 / S8610 / S8670 intermittent pilot, continuous retry models (C, M, E, K)",
   "label": "Honeywell S8600/S8610/S8670 continuous retry (C, M, E, K)",
   "modelPrefixes": [
    "S8600C",
    "S8600M",
    "S8610C",
    "S8610M",
    "S8670E",
    "S8670K"
   ],
   "modelNote": "Table 6 applies to continuous retry models C, M, E and K only. S8610U is a separate family.",
   "source": {
    "name": "Honeywell S8600B,C,H,M; S8610B,C,H,M; S8670D,E,J,K Intermittent Pilot Gas Ignition Control Installation Instructions, 69-1954-07, Table 6",
    "url": "https://customer.resideo.com/resources/Techlit/TechLitDocuments/69-0000s/69-1954.pdf"
   },
   "codeNote": "One green LED. Codes below are for continuous retry models C, M, E and K only, as the table title says.",
   "entries": [
    {
     "code": "OFF",
     "codes": [
      "OFF"
     ],
     "kind": "Status",
     "name": "No \"Call for Heat\"",
     "meaning": "No call for heat.",
     "checks": [],
     "page": 11
    },
    {
     "code": "Flash Fast",
     "codes": [
      "FLASHFAST",
      "FAST"
     ],
     "kind": "Status",
     "name": "Power up - internal check",
     "meaning": "Power up, internal check.",
     "checks": [],
     "page": 11
    },
    {
     "code": "Heartbeat",
     "codes": [
      "HEARTBEAT"
     ],
     "kind": "Status",
     "name": "Normal startup - ignition sequence started (including prepurge)",
     "meaning": "Normal startup, ignition sequence started (including prepurge).",
     "checks": [],
     "page": 11
    },
    {
     "code": "4 Seconds ON then \"x\" flashes",
     "codes": [
      "FLAMECURRENT"
     ],
     "kind": "Status",
     "name": "Device in run mode. \"x\" = flame current to the nearest uA.",
     "meaning": "Run mode. The number of 1-second flashes after the 4-second solid on pulse is the flame current to the nearest uA. Only available in run mode.",
     "checks": [],
     "page": 11
    },
    {
     "code": "2",
     "codes": [
      "2"
     ],
     "kind": "Flash code",
     "name": "5 minute Retry Delay - Pilot flame not detected during trial for ignition",
     "meaning": "Pilot flame not detected during trial for ignition. Next system action: initiate new trial for ignition after retry delay completed.",
     "checks": [
      "If system fails to light on next trial for ignition check gas supply, pilot burner, spark and flame sense wiring, flame rod contaminated or out of position, burner ground connection."
     ],
     "page": 12
    },
    {
     "code": "3",
     "codes": [
      "3"
     ],
     "kind": "Flash code",
     "name": "Recycle - Flame failed during run",
     "meaning": "Flame failed during run. Next system action: initiate new trial for ignition. Flash code will remain through the ignition trial until flame is proved.",
     "checks": [
      "If system fails to light on next trial for ignition, check gas supply, pilot burner, flame sense wiring, contamination of flame rod, burner ground connection."
     ],
     "page": 12
    },
    {
     "code": "4",
     "codes": [
      "4"
     ],
     "kind": "Flash code",
     "name": "Flame sensed out of sequence",
     "meaning": "Flame sensed out of sequence. Next system action: if situation self corrects within 10 seconds, control returns to normal sequence. If flame out of sequence remains longer than 10 seconds, control will resume normal operation 1 hour after error is corrected.",
     "checks": [
      "Check for pilot flame.",
      "Replace gas valve if pilot flame present.",
      "If no pilot flame, cycle \"Call for Heat.\" If error repeats, replace control."
     ],
     "page": 12
    },
    {
     "code": "6",
     "codes": [
      "6"
     ],
     "kind": "Flash code",
     "name": "Control Internal Error",
     "meaning": "Control internal error. Next system action: control remains in wait mode. When the fault corrects, control resumes normal operation.",
     "checks": [
      "Cycle \"Call for Heat\". If error repeats, replace control."
     ],
     "page": 12
    },
    {
     "code": "7",
     "codes": [
      "7"
     ],
     "kind": "Flash code",
     "name": "Flame rod shorted to ground",
     "meaning": "Flame rod shorted to ground. Next system action: control remains in wait mode. When the fault corrects, control resumes normal operation.",
     "checks": [
      "Check flame sense lead wire for damage or shorting.",
      "Check that flame rod is in proper position.",
      "Check flame rod ceramic for cracks, damage or tracking."
     ],
     "page": 12
    },
    {
     "code": "8",
     "codes": [
      "8"
     ],
     "kind": "Flash code",
     "name": "Low secondary voltage supply",
     "meaning": "Low secondary voltage supply. Next system action: control remains in wait mode. When the fault corrects, control resumes normal operation.",
     "checks": [
      "Check transformer and AC line for proper input voltage to the control.",
      "Check with full system load on the transformer."
     ],
     "page": 12
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
