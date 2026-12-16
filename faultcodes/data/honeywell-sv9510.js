/* Honeywell SV9510/SV9520 SmartValve LED codes. Transcribed from the document named in source. */
(function (root) {
  var fam = {
   "id": "honeywell-sv9510",
   "brand": "Honeywell",
   "family": "SV9510 / SV9520 SmartValve HSI system control",
   "label": "Honeywell SV9510/SV9520 SmartValve",
   "modelPrefixes": [
    "SV9510",
    "SV9520"
   ],
   "modelNote": "Look for SV9510 or SV9520 on the valve label.",
   "source": {
    "name": "Honeywell SV9510/SV9520 SmartValve System Controls Installation Instructions, 69-2014-01, Table 9 Troubleshooting with LED Indicator Assistance",
    "url": "https://customer.resideo.com/resources/Techlit/TechLitDocuments/69-0000s/69-2014.pdf"
   },
   "codeNote": "Use the LED only if power or the call for heat has not been cycled since the failure. Count the flashes.",
   "entries": [
    {
     "code": "OFF",
     "codes": [
      "OFF"
     ],
     "kind": "LED status",
     "name": "No power to system control.",
     "meaning": "No power to system control.",
     "checks": [
      "Line voltage input power at L1 and L2 connectors on ST9160 Electronic Fan Timer (EFT) or 208907 Terminal Board.",
      "Low voltage (24V) power at 24 VAC and COM terminals on ST9160 or Terminal Board.",
      "Fuse on ST9160 EFT, if provided."
     ],
     "page": 14,
     "note": "The manual also lists: system wiring harness in good condition and securely connected at both ends."
    },
    {
     "code": "Heartbeat",
     "codes": [
      "HEARTBEAT"
     ],
     "kind": "LED status",
     "name": "Normal Operation.",
     "meaning": "Alternating bright-dim. This indication shows whenever the system is powered, unless some abnormal event has occurred.",
     "checks": [],
     "page": 14
    },
    {
     "code": "2 Flashes",
     "codes": [
      "2"
     ],
     "kind": "LED status",
     "name": "Airflow proving switch remains closed longer than 30 seconds after a call for heat begins.",
     "meaning": "Airflow proving switch remains closed longer than 30 seconds after a call for heat begins. Combustion air blower is not energized until airflow proving switch opens.",
     "checks": [
      "Airflow proving switch stuck closed.",
      "Airflow proving switch miswired or jumpered."
     ],
     "page": 14
    },
    {
     "code": "3 Flashes",
     "codes": [
      "3"
     ],
     "kind": "LED status",
     "name": "Airflow proving switch remains open longer than 30 seconds after combustion air blower energized.",
     "meaning": "Airflow proving switch remains open longer than 30 seconds after combustion air blower energized. System goes into 5-minute delay period, with combustion blower off. At the end of the 5-minute delay, another ignition cycle will begin.",
     "checks": [
      "Ignition system control switch must be in the ON position.",
      "Airflow proving switch operation, tubing, and wiring.",
      "Obstructions or restrictions in appliance air intake or exhaust flue system that prevent proper combustion air flow."
     ],
     "page": 14
    },
    {
     "code": "4 Flashes",
     "codes": [
      "4"
     ],
     "kind": "LED status",
     "name": "Limit string open.",
     "meaning": "Limit string open. Combustion air blower is energized. If control system includes ST9160 Electronic Fan Timer, the heat speed circulating air fan will be energized until the limit string resets.",
     "checks": [
      "Open manual reset or auto reset burner rollout switch.",
      "Open high temperature or auxiliary limit switch.",
      "Limit and rollout switch wiring in good condition and securely connected."
     ],
     "page": 14
    },
    {
     "code": "5 Flashes",
     "codes": [
      "5"
     ],
     "kind": "LED status",
     "name": "Flame signal sensed out of proper sequence.",
     "meaning": "Flame signal sensed out of proper sequence. Combustion air blower is energized. If control system includes ST9160 Electronic Fan Timer, the heat speed circulation air fan will be energized after the selected heat fan on delay.",
     "checks": [
      "Flame at main burner."
     ],
     "page": 14
    },
    {
     "code": "6 Flashes",
     "codes": [
      "6"
     ],
     "kind": "LED status",
     "name": "System Lockout.",
     "meaning": "System Lockout. After one hour lockout reset delay, control will reset and initiate a new ignition sequence if the call for heat is still present.",
     "checks": [
      "Gas supply off or at too low pressure to operate appliance.",
      "Damaged or broken HSI element.",
      "Line voltage HOT leadwire not connected to L terminal on ST9160 or Terminal Board."
     ],
     "page": 14,
     "note": "The manual lists more checks: appliance not properly earth grounded; flame sense rod contaminated or in incorrect location; HSI element located in incorrect position; hot surface element or flame sense rod wiring in good condition and properly connected."
    },
    {
     "code": "6+1 Flashes",
     "codes": [
      "6+1",
      "61"
     ],
     "kind": "Soft lockout",
     "name": "Soft Lockout - Maximum retry count exceeded - 4 failed trials for ignition in this call for heat.",
     "meaning": "Soft Lockout - Maximum retry count exceeded - 4 failed trials for ignition in this call for heat.",
     "checks": [
      "Gas supply off or at too low pressure to operate appliance.",
      "Damaged or broken HSI element.",
      "Line voltage HOT leadwire not connected to L terminal on ST9160 or Terminal Board."
     ],
     "page": 14,
     "note": "The manual lists more checks: appliance not properly earth grounded; flame sense rod contaminated or in incorrect location; HSI element located in incorrect position; hot surface element or flame sense rod wiring in good condition and properly connected. 6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "6+2 Flashes",
     "codes": [
      "6+2",
      "62"
     ],
     "kind": "Soft lockout",
     "name": "Soft Lockout - Recycle count exceeds 5 on this call for heat - last failure was Flame Sense Lost During Run.",
     "meaning": "Soft Lockout - Recycle count exceeds 5 on this call for heat - last failure was Flame Sense Lost During Run.",
     "checks": [
      "Gas supply pressure inconsistent or too low to operate appliance with other gas appliances firing.",
      "Appliances and appliance power supply not properly earth grounded.",
      "Flame sense rod contaminated, grounded to appliance chassis, or in incorrect location."
     ],
     "page": 14,
     "note": "The manual also lists: HSI element and flame sense rod wiring in good condition and properly connected. 6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "6+3 Flashes",
     "codes": [
      "6+3",
      "63"
     ],
     "kind": "Soft lockout",
     "name": "Soft Lockout - Recycle count exceeds 5 on this call for heat - last failure was Air Flow Proving Circuit Opened During Run.",
     "meaning": "Soft Lockout - Recycle count exceeds 5 on this call for heat - last failure was Air Flow Proving Circuit Opened During Run.",
     "checks": [
      "Inducer and inducer wiring.",
      "Low line voltage power supply.",
      "Airflow proving switch operation, tubing, wiring."
     ],
     "page": 14,
     "note": "The manual lists more checks: obstructions or restrictions in appliance air intake or exhaust flue system; other devices (such as auxiliary limits) in the airflow proving circuits. 6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "6+4 Flashes",
     "codes": [
      "6+4",
      "64"
     ],
     "kind": "Soft lockout",
     "name": "Soft Lockout - Recycle count exceeds 5 on this call for heat - last failure was Limit Circuit Opened During Run.",
     "meaning": "Soft Lockout - Recycle count exceeds 5 on this call for heat - last failure was Limit Circuit Opened During Run.",
     "checks": [
      "Open high temperature or auxiliary limit switch.",
      "Open manual reset or auto reset burner rollout switch in the limit circuit.",
      "Limit and rollout switch wiring in good condition and securely connected."
     ],
     "page": 14,
     "note": "The manual lists more checks: circulating air fan wiring and operation; obstructions in appliance or duct work that prevent proper circulation through heat exchanger. 6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "6+5 Flashes",
     "codes": [
      "6+5",
      "65"
     ],
     "kind": "Soft lockout",
     "name": "Soft Lockout - Flame has gone away after Error Code 5 (Flame sensed out of sequence).",
     "meaning": "Soft Lockout - Flame has gone away after Error Code 5 (Flame sensed out of sequence).",
     "checks": [
      "Cycle call for heat. Check for flame at main burner after call for heat ends.",
      "If no flame visible and Flash Code 5 repeats, replace SmartValve."
     ],
     "page": 15,
     "note": "6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "6+6 Flashes",
     "codes": [
      "6+6",
      "66"
     ],
     "kind": "LED status",
     "name": "Not used.",
     "meaning": "Not used.",
     "checks": [],
     "page": 15,
     "note": "6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "6+7 Flashes",
     "codes": [
      "6+7",
      "67"
     ],
     "kind": "Soft lockout",
     "name": "Soft Lockout - Valve drive hardware self-check failure.",
     "meaning": "Soft Lockout - Valve drive hardware self-check failure.",
     "checks": [
      "Cycle call for heat. If 6+7 Flash Code repeats, replace SmartValve."
     ],
     "page": 15,
     "note": "6+X means 6 flashes (soft lockout) followed by X flashes (reason). After a 6+X code the SmartValve tries a new ignition sequence after one hour if the call for heat is still present; resetting the thermostat starts a new sequence right away."
    },
    {
     "code": "10",
     "codes": [
      "10"
     ],
     "kind": "LED status",
     "name": "Line voltage input polarity reversed at SmartValve.",
     "meaning": "Line voltage input polarity reversed at SmartValve.",
     "checks": [
      "Line voltage power supply correct and properly connected to ST9160 EFT.",
      "Appliance chassis earth grounded to Green (Earth Ground) lead of line voltage power supply.",
      "EFT to SmartValve wiring correct (see Fig. 7)."
     ],
     "page": 15,
     "note": "Footnote c: applies only to those units with line voltage polarity sensing."
    }
   ]
  };
  if (typeof module === 'object' && module.exports) module.exports = fam;
  (root.FAULT_FAMILIES = root.FAULT_FAMILIES || []).push(fam);
})(typeof window !== 'undefined' ? window : globalThis);
