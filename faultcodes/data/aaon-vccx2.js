/* AAON VCCX2 controller alarm screens. Transcribed from the manual named in source. */
(function (root) {
  var fam = {
 "id": "aaon-vccx2",
 "startupList": "aaon-rn-series",
 "brand": "AAON",
 "family": "VCCX2 controller, RTU controls alarm screens",
 "label": "AAON VCCX2 (RTU controls)",
 "modelPrefixes": [],
 "modelNote": "AAON rooftop units with the VCCX2 controller. Pick this list from the Product menu. Type the alarm screen text shown on the controller LCD, like FAN POF FAILURE. Alarms can also be viewed in Prism 2.",
 "source": {
  "name": "AAON VCCX2 Controller Technical Guide, ASM01698, Software SS1088, Rev. AA, January 2025",
  "url": "https://www.aaon.com/hubfs/Controls%20Literature/G039840-VCCX2-T.pdf",
  "note": "Official AAON controls technical support page PDF. Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "codeNote": "If an alarm is present, the ALARM LED above the LCD display lights up red and blinks. The alarms display and scroll automatically from the ALARMS screen when alarms are present.",
 "entries": [
  {
   "code": "SAT SENSOR",
   "codes": [
    "SAT SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Supply Air Temperature Sensor failure alarm",
   "meaning": "Supply Air Temperature Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "RAT SENSOR",
   "codes": [
    "RAT SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Return Air Temperature Sensor failure alarm",
   "meaning": "Return Air Temperature Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "OAT SENSOR",
   "codes": [
    "OAT SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Outdoor Air Temperature Sensor failure alarm",
   "meaning": "Outdoor Air Temperature Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "SPC SENSOR",
   "codes": [
    "SPC SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Space Temperature Sensor failure alarm",
   "meaning": "Space Temperature Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "CO2 SENSOR",
   "codes": [
    "CO2 SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "CO2 Sensor failure alarm",
   "meaning": "CO2 Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "BLDG PR. ALARM",
   "codes": [
    "BLDG PR. ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Building Pressure Sensor failure alarm",
   "meaning": "Building Pressure Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "OA CFM SENSOR",
   "codes": [
    "OA CFM SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Outdoor air airflow alarm",
   "meaning": "Outdoor air airflow alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "EX CFM SENSOR",
   "codes": [
    "EX CFM SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Exhaust air airflow alarm",
   "meaning": "Exhaust air airflow alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "SA CFM SENSOR",
   "codes": [
    "SA CFM SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Supply air airflow alarm",
   "meaning": "Supply air airflow alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "RA CFM SENSOR",
   "codes": [
    "RA CFM SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Return air airflow alarm",
   "meaning": "Return air airflow alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "MAT SENSOR",
   "codes": [
    "MAT SENSOR"
   ],
   "kind": "LCD alarm screen",
   "name": "Mixed Air Temperature Sensor failure alarm",
   "meaning": "Mixed Air Temperature Sensor failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "COOLING FAILURE",
   "codes": [
    "COOLING FAILURE"
   ],
   "kind": "LCD alarm screen",
   "name": "Mechanical cooling failure alarm",
   "meaning": "Mechanical cooling failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "HEATING FAILURE",
   "codes": [
    "HEATING FAILURE"
   ],
   "kind": "LCD alarm screen",
   "name": "Mechanical heating failure alarm",
   "meaning": "Mechanical heating failure alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "FAN POF FAILURE",
   "codes": [
    "FAN POF FAILURE"
   ],
   "kind": "LCD alarm screen",
   "name": "Proof of flow interlock alarm",
   "meaning": "Proof of flow interlock alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "DIRTY FILTER",
   "codes": [
    "DIRTY FILTER"
   ],
   "kind": "LCD alarm screen",
   "name": "Dirty filter alarm",
   "meaning": "Dirty filter alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "EMERG SHUTDOWN",
   "codes": [
    "EMERG SHUTDOWN"
   ],
   "kind": "LCD alarm screen",
   "name": "Emergency shutdown alarm",
   "meaning": "Emergency shutdown alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "RELAY RUNTIME",
   "codes": [
    "RELAY RUNTIME"
   ],
   "kind": "LCD alarm screen",
   "name": "Relay run time exceeded alarm",
   "meaning": "Relay run time exceeded alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "ECONO FAILURE",
   "codes": [
    "ECONO FAILURE"
   ],
   "kind": "LCD alarm screen",
   "name": "Title 24 Economizer alarms",
   "meaning": "Title 24 Economizer alarms.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "RET FAN FAILURE",
   "codes": [
    "RET FAN FAILURE"
   ],
   "kind": "LCD alarm screen",
   "name": "Return/Exhaust fan proving alarm",
   "meaning": "Return/Exhaust fan proving alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "DIR FIRE ALARM",
   "codes": [
    "DIR FIRE ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Direct fire heat alarm",
   "meaning": "Direct fire heat alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "FAC ALARM",
   "codes": [
    "FAC ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Fan Array Controller alarm",
   "meaning": "Fan Array Controller alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "HI SAT ALARM",
   "codes": [
    "HI SAT ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "High supply temperature cutoff alarm",
   "meaning": "High supply temperature cutoff alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "LO SAT ALARM",
   "codes": [
    "LO SAT ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Low supply temperature cutoff alarm",
   "meaning": "Low supply temperature cutoff alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "CONTROL TEMP HI",
   "codes": [
    "CONTROL TEMP HI"
   ],
   "kind": "LCD alarm screen",
   "name": "High control temperature failure",
   "meaning": "High control temperature failure.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "CONTROL TEMP LO",
   "codes": [
    "CONTROL TEMP LO"
   ],
   "kind": "LCD alarm screen",
   "name": "Low control temperature failure",
   "meaning": "Low control temperature failure.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "PRE_HEAT ALARM",
   "codes": [
    "PRE_HEAT ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Preheat-X module alarm",
   "meaning": "Preheat-X module alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "SUMP ALARM",
   "codes": [
    "SUMP ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Sump drain alarm",
   "meaning": "Sump drain alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "REFRIG # MISSING",
   "codes": [
    "REFRIG # MISSING",
    "REFRIG 1 MISSING",
    "REFRIG 2 MISSING",
    "REFRIG 3 MISSING",
    "REFRIG 4 MISSING",
    "REFRIG 5 MISSING",
    "REFRIG 6 MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "The indicated refrigeration module is missing where # can indicate 1-6",
   "meaning": "The indicated refrigeration module is missing where # can indicate 1-6.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)",
   "note": "# is the module number, 1 to 6."
  },
  {
   "code": "PRE-HEAT MISSING",
   "codes": [
    "PRE-HEAT MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "PREHEAT board missing alarm",
   "meaning": "PREHEAT board missing alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "REHEAT MISSING",
   "codes": [
    "REHEAT MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Reheat board missing alarm",
   "meaning": "Reheat board missing alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "MODGAS MISSING",
   "codes": [
    "MODGAS MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "MODGAS board missing alarm",
   "meaning": "MODGAS board missing alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "EM1 MISSING",
   "codes": [
    "EM1 MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Missing Expansion Module alarm",
   "meaning": "Missing Expansion Module alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "12 RELAY MISSING",
   "codes": [
    "12 RELAY MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Missing E-BUS 12 Relay Module alarm",
   "meaning": "Missing E-BUS 12 Relay Module alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "SUBCOOL1 MISSING",
   "codes": [
    "SUBCOOL1 MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Missing Subcool module #1 alarm",
   "meaning": "Missing Subcool module #1 alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "SUBCOOL2 MISSING",
   "codes": [
    "SUBCOOL2 MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Missing Subcool module #2 alarm",
   "meaning": "Missing Subcool module #2 alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "FAC1 MISSING",
   "codes": [
    "FAC1 MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Missing Fan Array Controller #1 alarm",
   "meaning": "Missing Fan Array Controller #1 alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "FAC2 MISSING",
   "codes": [
    "FAC2 MISSING"
   ],
   "kind": "LCD alarm screen",
   "name": "Missing Fan Array Controller #2 alarm",
   "meaning": "Missing Fan Array Controller #2 alarm.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  },
  {
   "code": "MODULE # ALARM",
   "codes": [
    "MODULE # ALARM",
    "MODULE 1 ALARM",
    "MODULE 2 ALARM",
    "MODULE 3 ALARM",
    "MODULE 4 ALARM",
    "MODULE 5 ALARM",
    "MODULE 6 ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "Refrigerant Module # operating alarm where # can indicate 1-6",
   "meaning": "Refrigerant Module # operating alarm where # can indicate 1-6.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)",
   "note": "# is the module number, 1 to 6."
  },
  {
   "code": "UNKNOWN ALARM",
   "codes": [
    "UNKNOWN ALARM"
   ],
   "kind": "LCD alarm screen",
   "name": "This screen should never display. But if it does, it means the controller doesn’t know what the alarm is",
   "meaning": "This screen should never display. But if it does, it means the controller doesn’t know what the alarm is.",
   "checks": [],
   "page": 70,
   "pageLabel": "70",
   "section": "Table 30, Alarms Screens (LCD screen text)"
  }
 ]
};
  if (typeof module === "object" && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== "undefined" ? window : globalThis);
