/* Honeywell 7800 Series burner control diagnostics. Transcribed from the Honeywell documents named in source and entry sources. */
(function (root) {
  var fam = {
 "id": "honeywell-7800",
 "brand": "Honeywell",
 "family": "7800 Series burner control diagnostics",
 "label": "Honeywell 7800 Series Burner Control",
 "modelPrefixes": [
  "RM7800",
  "RM7840",
  "RM7838",
  "RM7830",
  "RM7850",
  "RM7890",
  "RM7895",
  "RM7896",
  "RM7897",
  "EC7810",
  "EC7820",
  "EC7830",
  "EC7850",
  "EC7890",
  "EC7895",
  "S7800",
  "ST7800"
 ],
 "modelNote": "Honeywell 7800 Series burner controls: RM7800/RM7840, relay modules with Valve Proving, RM7838B,C, EC/RM7830A and EC/RM7850A, RM7890, RM7895/RM7896, RM7897, and EC7810A/EC7820A. Includes the S7800 Keyboard Display Module hold messages and lockout fault codes, diagnostics, ST7800 purge cards and flame amplifiers. Type the fault number on the KDM, like 28, or a hold message, like PURGE HOLD.",
 "source": {
  "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
  "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
 },
 "refrigerant": false,
 "relatedList": "cleaver-brooks-cb-le",
 "relatedLabel": "Open the Cleaver-Brooks CB / CB-LE boiler card",
 "codeNote": "Lockout faults and hold messages are from the S7800A Keyboard Display Module Product Data, 65-0090-6 (covers the S7800A1001). Model, purge card and amplifier entries name their own Honeywell document on the Source line. Faults the manual marks for other models, such as EC/RM7850 only or Fulton pulse only, say so in the note.",
 "entries": [
  {
   "code": "RM7800 / RM7840",
   "codes": [
    "RM7800 / RM7840",
    "RM7800",
    "RM7840",
    "RM7800L",
    "RM7800L1012",
    "RM7800E",
    "RM7800G",
    "RM7800M",
    "RM7840E",
    "RM7840G",
    "RM7840L",
    "RM7840M"
   ],
   "kind": "Relay module model",
   "name": "RM7800E,G,L,M; RM7840E,G,L,M relay modules",
   "meaning": "Microprocessor-based integrated burner controls for automatically fired gas, oil, or combination fuel single burner applications, used for UL/CSA On/Off, UL/CSA Modulating, and FM/IRI Modulating burner applications. The system consists of a Relay Module, Keyboard Display Modules (standard with RM7800), Dust Cover (standard with RM7840), Subbase, Amplifier, and Purge Card.",
   "causes": [],
   "checks": [
    "Voltage and Frequency: 120 Vac (+10/-15%), 50 or 60 Hz (+/-10%).",
    "Sequence timing (Table 6): Initiate 10 sec. Purge determined by which ST7800A purge card is selected. Pilot flame establishing period 4 or 10 sec.",
    "Main flame establishing period: RM7800E/RM7840E 10 or 15 sec.; RM7800G/RM7840G 10, 15 sec. or intermittent; RM7800L/RM7840L 10 or 15 sec. (RM7800L1053, RM7840L1026: 10 second or intermittent); RM7800M/RM7840M 10 sec. or intermittent. Postpurge 15 sec.",
    "Jumper JR1 Pilot Flame Establishing Period (PFEP): intact 10 seconds, clipped 4 seconds, all models. JR2 Pilot Valve/Main Flame Establishing Period (MFEP): intact 10 seconds intermittent, clipped 15 or 30 seconds interrupted, RM7800G/RM7840G. JR3 Start-up Interlock Check: intact disabled, clipped enabled, all models."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application; Specifications",
   "note": "Sequence timing is on page 14 (Table 6). Jumper options are on page 15 (Table 7). The Cleaver-Brooks CB / CB-LE boiler uses an RM7800L1012.",
   "source": {
    "name": "Honeywell RM7800E,G,L,M; RM7840E,G,L,M 7800 Series Relay Modules Installation Instructions, 32-00143-01",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00143.pdf"
   }
  },
  {
   "code": "RM7800L / RM7840 with Valve Proving",
   "codes": [
    "RM7800L / RM7840 with Valve Proving",
    "RM7800L1087",
    "RM7840G1022",
    "RM7840L1075",
    "EC7840L1014",
    "Valve Proving"
   ],
   "kind": "Relay module model",
   "name": "Relay modules with Valve Proving",
   "meaning": "The Honeywell RM7800L/40G,L and EC7840L Relay Modules are microprocessor-based integrated burner controls for automatically fired gas, oil, or combination fuel single burner applications, used for UL/CSA Modulating and FM/IRI Modulating burner applications. Valve proving options: Both (valve proving occurs at both times Before and After) and Split (the MV2 high pressure seat test is performed at the Before time and the MV1 low pressure seat test during the After time).",
   "causes": [],
   "checks": [
    "Voltage and Frequency: RM78xx 120 Vac (+10/-15%), 50 or 60 Hz (+/-10%). EC78xx 220-240 Vac (+10/-15%), 50 or 60 Hz.",
    "Sequence timing (Table 7): Initiate 10 sec. Purge determined by which ST7800A purge card is selected. Pilot 4 or 10 sec. Postpurge default is 15 seconds, can be programmed as long as 66 minutes."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application",
   "note": "Voltage is on page 2. Sequence timing is on page 20 (Table 7).",
   "source": {
    "name": "Honeywell RM7800L, RM7840G,L, EC7840L Relay Modules with Valve Proving Installation Instructions, 32-00142-01",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00142.pdf"
   }
  },
  {
   "code": "RM7838B,C",
   "codes": [
    "RM7838B,C",
    "RM7838",
    "RM7838B",
    "RM7838C"
   ],
   "kind": "Relay module model",
   "name": "RM7838B,C relay module",
   "meaning": "Microprocessor based integrated burner control for industrial process modulating semiautomatically fired gas, oil, coal or combination fuel single burner applications. The RM7838B,C System consists of a relay module, wiring subbase, keyboard display module (KDM), amplifier, and purge card. Functions include automatic modulated High Fire and Low Fire proven Purge, burner pilot startup with pilot valve hold, a special pilot valve hold from the Run condition, flame supervision, system status indication, system or self-diagnostics and troubleshooting.",
   "causes": [],
   "checks": [
    "Voltage and Frequency: 120 Vac (+10/-15%), 50/60 Hz (+/-10%).",
    "The RM7838C differs from the RM7838B as follows: 1. Alarms only on Safety Shutdown. 2. Requires ST7800C Purge Timer. 3. C1004 has 15 second MFEP. C1020 has 5 second MFEP.",
    "Jumper JR1 Pilot Flame Establishing Period (PFEP): intact 10 seconds, clipped 4 seconds. JR2 Pilot Valve: intermittent or interrupted. JR3 Deferred or immediate Main Flame."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application; Specifications",
   "note": "Jumper options are on page 24 (Table 8).",
   "source": {
    "name": "Honeywell RM7838B,C 7800 Series Relay Module Installation Instructions, 32-00199-01",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00199.pdf"
   }
  },
  {
   "code": "EC/RM7830A, EC/RM7850A",
   "codes": [
    "EC/RM7830A, EC/RM7850A",
    "RM7830",
    "RM7850",
    "EC7830",
    "EC7850",
    "EC7830A",
    "EC7850A",
    "RM7830A",
    "RM7850A"
   ],
   "kind": "Relay module model",
   "name": "EC7830A, RM7830A, EC7850A, RM7850A relay modules",
   "meaning": "Microprocessor-based integrated burner controls for applications that meet European safety standards (CE) for automatically fired gas, oil, or combination fuel single burner full modulation (EC/RM7850A) or on/off (EC/RM7830A) applications. The system consists of a relay module, subbase, amplifier, and purge card.",
   "causes": [],
   "checks": [
    "RM7830A and RM7850A: 120 Vac (+10/-15%), 50/60 Hz (+/-10%). EC7830A and EC7850A: 220-240 Vac (+10%/-15%), 50/60 Hz (+/-10%).",
    "Jumper JR1 First Safety Time: intact 5 seconds, clipped 3 seconds. JR2 Main Trial Time: intact 5 seconds, clipped 3 seconds. Prepurge is selected with the ST7800A purge timer card."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application",
   "note": "Voltage is on page 2. Jumper options are on page 18 (Table 7).",
   "source": {
    "name": "Honeywell EC7830A, RM7830A, EC7850A, RM7850A 7800 Series Relay Modules Installation Instructions, 32-00198-03",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00198.pdf"
   }
  },
  {
   "code": "RM7890A,B / EC7890A,B",
   "codes": [
    "RM7890A,B / EC7890A,B",
    "RM7890",
    "EC7890",
    "RM7890A",
    "RM7890B",
    "EC7890A",
    "EC7890B"
   ],
   "kind": "Relay module model",
   "name": "RM7890A,B/EC7890A,B relay modules",
   "meaning": "Microprocessor based integrated burner controls for on/off automatically fired gas, oil, or combination fuel single burner applications. Intended to replace the RA890F,G,H Protectorelay Primary Control. The RM/EC7890 System consists of a relay module, subbase, and amplifier.",
   "causes": [],
   "checks": [
    "RM7890: 120 Vac (+10/-15%), 50/60 Hz (+/-10%). EC7890: 220-240 Vac (+10%/-15%), 50/60 Hz (+/-10%).",
    "Jumper JR1 Pilot Flame Establishing Period (PFEP): intact 10 seconds, clipped 4 seconds. JR2 Flame Failure Action: intact Lockout Relight, clipped Lockout. The Relight feature (JR2 intact) requires a 0.8 second FFRT Flame Amplifier.",
    "RM7890A1031/A2031 has a fixed 30 second PFEP."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application; Specifications",
   "note": "Jumper options are on page 11 (Table 6).",
   "source": {
    "name": "Honeywell RM7890A,B/EC7890A,B 7800 Series Relay Modules Installation Instructions, 32-00157-03",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00157.pdf"
   }
  },
  {
   "code": "RM7890D / RM7895E",
   "codes": [
    "RM7890D / RM7895E",
    "RM7890D",
    "RM7895E"
   ],
   "kind": "Relay module model",
   "name": "RM7890D, RM7895E relay modules",
   "meaning": "The RM7890D; RM7895E provides automatic burner sequencing, flame supervision, system status indication.",
   "causes": [],
   "checks": [
    "Voltage and Frequency: 120 Vac (+10/-15%), 50/60 Hz (+/- 10%).",
    "Sequence timing (Table 5): RM7890D Initiate 10 sec., Purge N/A, Pilot Flame Establishing Period 15 or 30 sec., AFSC N/A. RM7895E Initiate 10 sec., Pilot Flame Establishing Period 15 or 30 sec., AFSC No. Purge is determined by the ST7800 Purge Timing Card selected (RM7895 only)."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application",
   "note": "Voltage is on page 2. Sequence timing is on page 5 (Table 5).",
   "source": {
    "name": "Honeywell RM7890D, RM7895E 7800 Series Relay Modules Installation Instructions, 32-00206-01",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00206.pdf"
   }
  },
  {
   "code": "RM7895 / EC7895 / RM7896",
   "codes": [
    "RM7895 / EC7895 / RM7896",
    "RM7895",
    "EC7895",
    "RM7896",
    "RM7895A",
    "RM7895B",
    "RM7895C",
    "RM7895D",
    "RM7896A",
    "RM7896C",
    "RM7896D"
   ],
   "kind": "Relay module model",
   "name": "RM7895A,B,C,D/EC7895A,C; RM7896A,C,D relay modules",
   "meaning": "Microprocessor-based integrated burner controls for automatically fired gas, oil, or combination fuel single burner applications. Intended to replace the R4795 and R7795 Primary Controls. The systems consist of a relay module, subbase, amplifier, and purge card. The RM7896 provides a postpurge function.",
   "causes": [],
   "checks": [
    "RM7895/RM7896: 120 Vac (+10/-15%), 50/60 Hz (+/- 10%). EC7895A,C: 220-240 Vac (+10%/-15%), 50/60 Hz.",
    "The EC7895A, RM7895A,B, and RM7896A,B have an intermittent pilot valve, terminal 8. The EC7895C, RM7895C,D, and RM7896C,D have an interrupted pilot valve, terminal 8.",
    "RM7895C1020/2020, RM7896C1036/2036 PFEP 10 seconds only; RM7895C1053/2053 PFEP 4 seconds only."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application; Specifications",
   "note": "Pilot type is on page 12. PFEP notes are on page 6.",
   "source": {
    "name": "Honeywell RM7895A,B,C,D/EC7895A,C; RM7896A,C,D 7800 Series Relay Modules Installation Instructions, 32-00156-03",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00156.pdf"
   }
  },
  {
   "code": "RM7897A,C",
   "codes": [
    "RM7897A,C",
    "RM7897",
    "RM7897A",
    "RM7897C"
   ],
   "kind": "Relay module model",
   "name": "RM7897A,C relay modules",
   "meaning": "Microprocessor-based integrated burner controls for automatically fired gas, oil, or combination fuel single burner applications. The system consists of a relay module, subbase, amplifier, and purge card. The RM7897 adds a proof of closure input to the standard primary control function of the RM7895/RM7896 product. It adds a blinking fault code function to the POWER LED on Alarm shutdown. It also adds programmable postpurge using the S7800A1142 Keyboard Display Module (KDM).",
   "causes": [],
   "checks": [
    "RM7897A,C: 120 Vac (+10/-15%), 50/60 Hz (+/- 10%).",
    "The RM7897A1002 offers selectable pilot operation, intermittent on terminal 8 or interrupted on terminal 21. The RM7897C1000 offers interrupted pilot and delayed main valve for 2-step firing (Low-High-Low) applications. The RM7897C1018 has 4 second MFEP (main flame establishing period).",
    "NOTE: Blink codes do not match fault codes viewed by an S7800 KDM."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application",
   "note": "Voltage is on page 2. The blink code note is on page 15.",
   "source": {
    "name": "Honeywell RM7897A,C 7800 Series Relay Modules Installation Instructions, 32-00158-03",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00158.pdf"
   }
  },
  {
   "code": "EC7810A / EC7820A",
   "codes": [
    "EC7810A / EC7820A",
    "EC7810",
    "EC7820",
    "EC7810A",
    "EC7820A",
    "EC7800"
   ],
   "kind": "Relay module model",
   "name": "EC7810A, EC7820A relay modules",
   "meaning": "The Honeywell EC7810A or EC7820A Relay Module is for atmospheric (EC7810A) or atmospheric with fan (EC7820A) applications. The EC7810A or EC7820A consists of a Relay Module. Subbase, Amplifier, and Purge Card are required.",
   "causes": [],
   "checks": [
    "Voltage and Frequency: 220-240 Vac (+10/-15%), 50 Hz.",
    "Sequence timing (Table 3): Initiate 2 sec. Waiting Time will be determined by which ST7800A purge card is selected. Preignition 3 sec. First safety time 5 or 10 sec. Main trial time 5 or 8 sec.",
    "The EC7820A installation instructions (32-00197-01, page 1) give Voltage and Frequency: 220-240 Vac (+10/-15%), 50/60 Hz (+/-10%)."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application",
   "note": "Voltage is on page 2. Sequence timing is on page 5 (Table 3). No document titled EC7800 was found; EC7810A and EC7820A are the EC models covered here.",
   "source": {
    "name": "Honeywell 7800 Series EC7810A, EC7820A Relay Module Product Data, 65-0199-1",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0199.pdf"
   }
  },
  {
   "code": "Lockout message",
   "codes": [
    "Lockout message",
    "LOCKOUT",
    "LOCKOUT MESSAGE"
   ],
   "kind": "Diagnostics",
   "name": "Reading the lockout message on the KDM",
   "meaning": "When the 7800 SERIES is locked out, it displays a repeating cycle of messages unless the Call Service Feature is Active. Then the Fault message is displayed followed by the Customer Service message. The Fault History is NOT available if the Call Service is Active. See Table 7.",
   "causes": [],
   "checks": [
    "State 1: A first state message display lasts six seconds. First line displays the word LOCKOUT followed by the fault code number and possibly a lower case letter if an Expanded Annunciator is connected. The lockout reason corresponding to the fault code number is displayed on the second line, highlighted by asterisks on each side.",
    "State 2: Display of the second state message lasts two seconds.",
    "State 3: Display of the third state message lasts three seconds. It is a replica of the burner status as it existed at the time of the lockout.",
    "State 4: In the fourth state, both lines are blanked for one-half second, then the display sequences to the first state."
   ],
   "page": 15,
   "pageLabel": "15",
   "section": "Lockout Messages",
   "note": "State 4 is on page 16.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault history",
   "codes": [
    "Fault history",
    "HISTORY",
    "FAULT HISTORY",
    "DIAGNOSTIC",
    "DIAGNOSTICS",
    "DIAGNOSTIC INFORMATION"
   ],
   "kind": "Diagnostics",
   "name": "Fault history and diagnostic information",
   "meaning": "The S7800 displays historical information for the six most recent lockouts. Each of the six lockout records retains the cycle when the fault occurred, a fault code, a fault message, and burner status when the fault occurred. See Table 6. The Fault History is NOT available if the Service Call Feature is active. Diagnostic Information includes Device Type, Device Suffix, Software Revision, Manufacturing Code, Flame Amplifier Type, Flame Failure Response Time (FFRT), Selectable Jumper Configuration Status, Run/Test Switch Status and Terminal Status.",
   "causes": [],
   "checks": [
    "Press keys to access Diagnostic Information. Use the Down/Up SCROLL keys to access the selectable message. The second line will display Diagnostic Information.",
    "Press key to Access Diagnostic Information. Use the Change Level key to access the Diagnostic Information.",
    "Continue display of Diagnostic Information. Push the SCROLL key to scroll to the next Diagnostic Message."
   ],
   "page": 14,
   "pageLabel": "14",
   "section": "Historical Information Index; Table 6 Accessing Historical and Diagnostic Selectable Messages",
   "note": "Table 6 steps are on page 15.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Reset",
   "codes": [
    "Reset",
    "RESET"
   ],
   "kind": "Diagnostics",
   "name": "Resetting the relay module",
   "meaning": "SERVICE NOTE: Reset the 7800 SERIES Relay Module by pressing the reset push button on the relay module or pressing a remote reset push button wired through the Keyboard Display Module, Data ControlBus Module or Remote Reset Module. A power-up reset will cause an electrical reset of the 7800 SERIES Relay Module but will not reset a lockout condition.",
   "causes": [],
   "checks": [
    "SERVICE NOTE: If the Keyboard Display Module screen is scrambled, remove and reinstall the Keyboard Display Module and reset the 7800 SERIES Relay Module."
   ],
   "page": 15,
   "pageLabel": "15",
   "section": "Service Note",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "INITIATE HOLD (AC Frequency/Noise)",
   "codes": [
    "INITIATE HOLD (AC Frequency/Noise)",
    "INITIATE HOLD",
    "AC Frequency/Noise"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "AC Frequency/Noise",
   "meaning": "The KDM indicates the burner status and that it is waiting for excess line noise to clear up, which prevents sufficient reading of the line voltage inputs. The burner sequence does not advance into STANDBY until the excess line noise ceases or a line frequency error occurs; this is caused by using a 60 Hz device on a 50 Hz line, or vice versa on devices with a date code earlier than 9804, is corrected.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "INITIATE HOLD (AC Line Dropout)",
   "codes": [
    "INITIATE HOLD (AC Line Dropout)",
    "INITIATE HOLD",
    "AC Line Dropout"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "AC Line Dropout",
   "meaning": "The KDM indicates the burner status and that ac line power has momentarily dropped out. The burner sequence does not advance into STANDBY until the ac line voltage has stabilized throughout the INITIATE sequence.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "INITIATE HOLD (AC Frequency)",
   "codes": [
    "INITIATE HOLD (AC Frequency)",
    "INITIATE HOLD",
    "AC Frequency"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "AC Frequency",
   "meaning": "The KDM indicates the burner status and that line frequency is faster than the expected value. The burner sequence does not advance into STANDBY until the line frequency returns to the proper value; this is perhaps caused by using a 60 Hz device on a 50 Hz line for devices with a date code earlier than 9804.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "INITIATE HOLD (Low Line Voltage)",
   "codes": [
    "INITIATE HOLD (Low Line Voltage)",
    "INITIATE HOLD",
    "Low Line Voltage"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Low Line Voltage",
   "meaning": "The KDM indicates the burner status and that low line voltage (10% lower than rated voltage) has occurred. The burner sequence does not advance into STANDBY until the line voltage is at a sufficient level for proper operating parameters.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "STANDBY HOLD: F/G (Flame Detected)",
   "codes": [
    "STANDBY HOLD: F/G (Flame Detected)",
    "STANDBY HOLD",
    "STANDBY HOLD F/G"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Flame Detected",
   "meaning": "The KDM indicates the burner status and that a flame is detected. A demand is present for burner operation. The sequence does not advance to PREPURGE until the flame signal clears. If the flame signal does not clear within 40 seconds, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "STANDBY HOLD: T20 (Pre-Ignition Interlock)",
   "codes": [
    "STANDBY HOLD: T20 (Pre-Ignition Interlock)",
    "STANDBY HOLD",
    "STANDBY HOLD T20"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Pre-Ignition Interlock",
   "meaning": "The KDM indicates the burner status and that the Pre-Ignition Interlock is not closed. A demand is present for burner operation, but the burner sequence does not advance to PREPURGE until the Pre-Ignition Interlock proves closed. If this time exceeds a 30 second hold, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "STANDBY HOLD: T7 (Lockout Interlock)",
   "codes": [
    "STANDBY HOLD: T7 (Lockout Interlock)",
    "STANDBY HOLD",
    "STANDBY HOLD T7"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Lockout Interlock",
   "meaning": "The KDM indicates the burner status and that the Lockout Interlock is closed. A demand is present for burner operation, but the burner sequence does not advance to PREPURGE until the Lockout Interlock proves open. If this time exceeds the 120 second hold, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "STANDBY HOLD: T7 (Running Interlock EC/RM7850)",
   "codes": [
    "STANDBY HOLD: T7 (Running Interlock EC/RM7850)",
    "STANDBY HOLD",
    "STANDBY HOLD T7"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Running Interlock EC/RM7850",
   "meaning": "The KDM indicates the burner status and that the Running Interlock is closed. A demand is present for burner operation, but the burner sequence does not advance to PREPURGE until the Running Interlock proves open. If this time exceeds the 120 second hold, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "note": "The manual lists this hold for EC/RM7850.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE HOLD: T19 (High Fire Switch)",
   "codes": [
    "PURGE HOLD: T19 (High Fire Switch)",
    "PURGE HOLD",
    "PURGE HOLD T19"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "High Fire Switch",
   "meaning": "The KDM indicates the burner status and that the High Fire Switch is not closed. The firing rate motor is driving to its PURGE rate position. If this time exceeds four minutes and fifteen seconds, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE DELAY: T19 (High Fire Switch Jumpered)",
   "codes": [
    "PURGE DELAY: T19 (High Fire Switch Jumpered)",
    "PURGE DELAY",
    "PURGE DELAY T19"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "High Fire Switch Jumpered",
   "meaning": "The KDM indicates the burner status and that the High Fire Switch is jumpered. The High Fire Switch is bypassed, welded or otherwise prematurely closed. The system automatically adds 30 seconds to allow the firing rate motor additional drive time to reach or near the open damper position before starting the PURGE sequence.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE HOLD: TEST (Run/Test Switch)",
   "codes": [
    "PURGE HOLD: TEST (Run/Test Switch)",
    "PURGE HOLD",
    "PURGE HOLD TEST"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Run/Test Switch",
   "meaning": "The KDM indicates the burner status and that the Run/Test Switch is in the TEST position. The sequence does not continue until the Run/Test Switch is placed in the RUN position.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE HOLD: T18 (Low Fire Switch Jumpered)",
   "codes": [
    "PURGE HOLD: T18 (Low Fire Switch Jumpered)",
    "PURGE HOLD",
    "PURGE HOLD T18"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Low Fire Switch Jumpered",
   "meaning": "The KDM indicates the burner status and that the Low Fire Switch is jumpered. The Low Fire Switch is bypassed, welded or otherwise prematurely closed. The system automatically adds 30 seconds to allow the firing rate motor additional drive time to reach or near the closed damper position before starting the ignition sequence.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE HOLD: F/G (Flame Detected)",
   "codes": [
    "PURGE HOLD: F/G (Flame Detected)",
    "PURGE HOLD",
    "PURGE HOLD F/G"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Flame Detected",
   "meaning": "The KDM indicates the burner status and that a flame is detected. The burner sequence does not advance through PREPURGE because a flame is detected as being present. The sequence holds waiting for the flame signal to clear. If the time exceeds 30 seconds, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 13,
   "pageLabel": "13",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE HOLD: T18 (Low Fire Switch)",
   "codes": [
    "PURGE HOLD: T18 (Low Fire Switch)",
    "PURGE HOLD",
    "PURGE HOLD T18"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Low Fire Switch",
   "meaning": "The KDM indicates the burner status and that the Low Fire Switch is not closed. The firing rate motor is driving to its Low Fire position in preparation for Ignition Trials. If this time exceeds four minutes and fifteen seconds, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PURGE HOLD: T7 (Running Interlock)",
   "codes": [
    "PURGE HOLD: T7 (Running Interlock)",
    "PURGE HOLD",
    "PURGE HOLD T7"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Running Interlock",
   "meaning": "The KDM indicates the burner status and that the Running Interlock is not closed. The sequence does not advance to ignition until the Running Interlock proves closed. If this time exceeds 30 seconds, the relay module locks out.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "PILOT HOLD: TEST (Run/Test Switch)",
   "codes": [
    "PILOT HOLD: TEST (Run/Test Switch)",
    "PILOT HOLD",
    "PILOT HOLD TEST"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Run/Test Switch",
   "meaning": "The KDM indicates the burner status, PILOT IGN, and that the Run/Test Switch is in the TEST position. The sequence does not continue until the Run/Test Switch is placed in the RUN position.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "RUN LOWFIRE: TEST (Run/Test Switch)",
   "codes": [
    "RUN LOWFIRE: TEST (Run/Test Switch)",
    "RUN LOWFIRE",
    "RUN LOWFIRE TEST",
    "RUN HOLD"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Run/Test Switch",
   "meaning": "The KDM indicates the burner status and that the Run/Test Switch is in the TEST position. Normal modulation or operation does not continue until the Run/Test Switch is placed in the RUN position.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Waiting for connection...",
   "codes": [
    "Waiting for connection...",
    "Waiting for connection"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Waiting for connection...",
   "meaning": "The KDM has power but is waiting to receive a signal from the relay module to continue operation.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "RESET/ALARM TEST",
   "codes": [
    "RESET/ALARM TEST",
    "RESET/ALARM TEST"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "RESET/ALARM TEST",
   "meaning": "The KDM indicates the burner status, RESET/ALARM TEST. This condition indicates that the reset button is pressed. If it is held for more than four seconds, the alarm output is energized. The alarm output is de-energized when the reset button is released.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "BURNER OFF: T6 (Burner Switch)",
   "codes": [
    "BURNER OFF: T6 (Burner Switch)",
    "BURNER OFF",
    "BURNER OFF T6"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Burner Switch",
   "meaning": "The KDM indicates the Burner Switch is not closed. The burner sequence does not advance to PREPURGE until the Burner Switch closes.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "note": "Listed under: Additional Sequence Status Information When An Expanded Annunciator is Connected to the Relay Module.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "STANDBY HOLD: T6 (EA Hold Message)",
   "codes": [
    "STANDBY HOLD: T6 (EA Hold Message)",
    "STANDBY HOLD",
    "STANDBY HOLD T6"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "EA Hold Message",
   "meaning": "The KDM indicates the burner status, STANDBY, and that a limit is not closed. The burner sequence does not advance to PREPURGE until one or all limits close downstream from the Operating Control.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "note": "Listed under: Additional Sequence Status Information When An Expanded Annunciator is Connected to the Relay Module.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "STANDBY HOLD: T6 (Circuit Fault)",
   "codes": [
    "STANDBY HOLD: T6 (Circuit Fault)",
    "STANDBY HOLD",
    "STANDBY HOLD T6"
   ],
   "kind": "Hold or status message (S7800 KDM)",
   "name": "Circuit Fault",
   "meaning": "The KDM indicates the burner status, STANDBY, and that the control input is not closed. The burner sequence does not advance to PREPURGE until the control input closes.",
   "causes": [],
   "checks": [],
   "page": 14,
   "pageLabel": "14",
   "section": "Keyboard Display Module Sequence and Status Hold Messages, Table 5",
   "note": "Listed under: Additional Sequence Status Information When An Expanded Annunciator is Connected to the Relay Module.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "ST7800 purge card",
   "codes": [
    "ST7800 purge card",
    "ST7800",
    "ST7800A",
    "ST7800C",
    "PURGE CARD",
    "PURGE TIMER"
   ],
   "kind": "Purge card",
   "name": "ST7800A,C plug-in purge timer",
   "meaning": "The ST7800A,C Plug-in Purge Timers provide the prepurge timing for the 7800 SERIES Relay Modules. See Table 1. Make sure the new ST7800A,C selected has the desired timing period. The timing is listed on the device label.",
   "causes": [],
   "checks": [
    "ST7800A1005: 2 seconds. ST7800A1013 / ST7800C1003: 7 seconds. ST7800A1021: 10 seconds. ST7800C1011: 20 seconds.",
    "ST7800A1039: 30 seconds. ST7800A1047: 40 seconds. ST7800A1054: 60 seconds. ST7800A1062: 90 seconds. ST7800A1070: 2.5 minutes.",
    "ST7800A1088 / ST7800C1029: 4 minutes. ST7800A1096 / ST7800C1037: 6 minutes. ST7800C1045: 8 minutes. ST7800A1104: 9 minutes. ST7800C1052: 10 minutes.",
    "ST7800A1112 / ST7800C1060: 12 minutes. ST7800C1078: 14 minutes. ST7800A1120: 15 minutes. ST7800C1086: 16 minutes. ST7800C1094: 18 minutes. ST7800C1102: 20 minutes.",
    "ST7800A1138 / ST7800C1110: 22 minutes. ST7800C1128: 24 minutes. ST7800A1146 / ST7800C1136: 30 minutes. ST7800C1144: 45 minutes.",
    "ST7800C for RM7838C only. A mechanical interlock prevents ST7800A from being installed."
   ],
   "page": 1,
   "pageLabel": "1",
   "section": "Application; Table 1 ST7800 Purge Timer Prepurge Timing",
   "note": "Table 1 is on page 2. The Cleaver-Brooks CB / CB-LE boiler has an ST7800A1039, 30 seconds.",
   "source": {
    "name": "Honeywell 7800 Series ST7800A,C Plug-In Purge Timer Installation Instructions, 65-0089-2",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/65-0089.pdf"
   }
  },
  {
   "code": "ST7800A1039",
   "codes": [
    "ST7800A1039"
   ],
   "kind": "Purge card",
   "name": "ST7800A1039 purge timer, 30 seconds",
   "meaning": "Table 1. ST7800 Purge Timer Prepurge Timing: ST7800A1039, Prepurge Timing 30 seconds.",
   "causes": [],
   "checks": [],
   "page": 2,
   "pageLabel": "2",
   "section": "Table 1 ST7800 Purge Timer Prepurge Timing",
   "source": {
    "name": "Honeywell 7800 Series ST7800A,C Plug-In Purge Timer Installation Instructions, 65-0089-2",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/65-0089.pdf"
   }
  },
  {
   "code": "Flame amplifier",
   "codes": [
    "Flame amplifier",
    "AMPLIFIER",
    "FLAME AMPLIFIER",
    "R7847",
    "R7849",
    "R7851",
    "R7852",
    "R7861",
    "R7886"
   ],
   "kind": "Flame amplifier",
   "name": "Plug-in flame amplifiers for the 7800 Series",
   "meaning": "Flame failure response time of 0.8 or 1 second; or 2.0 or 3.0 seconds, depending on the amplifier and relay module selected. See Table 1. Flame signal test jacks measure amplifier flame signal voltage. 0.0 to 5.0 Vdc flame signal strength reading range.",
   "causes": [],
   "checks": [
    "Rectification: R7847A,B for use with flame rods or C7012A,C Solid State Ultraviolet Detectors. R7847C for use with C7012E,F Solid State Ultraviolet Detectors.",
    "Infrared: R7852A,B for use with C7915 Infrared (lead sulfide) Detector.",
    "Ultraviolet: R7849A,B for use with C7027/C7035 Minipeeper Ultraviolet Detectors. R7861A for use with C7061A Ultraviolet Detector. R7886A for use with C7076A,D Ultraviolet Detectors with adjustable sensitivity.",
    "Optical: R7851A,B for use with C7927 Flame Detectors. R7851C for use with C7961E,F Flame Detectors.",
    "Flame Signal (Volts dc): Minimum Acceptable: 1.25 Vdc."
   ],
   "page": 2,
   "pageLabel": "2",
   "section": "Features; Specifications",
   "source": {
    "name": "Honeywell R7847, R7849, R7851, R7852, R7861, R7886 Amplifiers for 7800 Series Installation Instructions, 32-00235-05",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00235.pdf"
   }
  },
  {
   "code": "FFRT",
   "codes": [
    "FFRT",
    "FLAME FAILURE RESPONSE TIME"
   ],
   "kind": "Flame amplifier",
   "name": "Flame failure response time by relay module",
   "meaning": "Table 1. Relay Module Flame Failure Response Time (FFRT).",
   "causes": [],
   "checks": [
    "EC7820, EC/RM7830, EC/RM7850, EC7890B1028/2028, RM7890A1064/2064, RM7890B1055/2055, EC/RM7823: 1.0 sec or 2.0 sec.",
    "EC/RM7895, EC7890A1011, EC7890B1010, EC7895A1010, RM7800, RM7838, RM7840, RM7885, RM7888, RM7890, RM7896, RM7897, RM7898: 0.8 sec or 3.0 sec.",
    "RM7824: N/A or 3.0 sec. RM7824 only works with low voltage Flame Amplifier models R7851A,B and R7852A,B."
   ],
   "page": 3,
   "pageLabel": "3",
   "section": "Table 1 Relay Module Flame Failure Response Time (FFRT)",
   "source": {
    "name": "Honeywell R7847, R7849, R7851, R7852, R7861, R7886 Amplifiers for 7800 Series Installation Instructions, 32-00235-05",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/manuals-and-guides/installation-guides/32-00235.pdf"
   }
  },
  {
   "code": "Fault 1",
   "codes": [
    "Fault 1",
    "1",
    "FAULT1"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "No Purge Card",
   "meaning": "*No Purge Card* No card is plugged into the purge card slot.",
   "causes": [],
   "checks": [
    "1. Make sure the purge card is seated properly.",
    "2. Inspect the purge card and connector on the relay module for damage or contaminants.",
    "3. Reset and sequence the relay module.",
    "4. If the fault code reappears, replace the purge card.",
    "5. Reset and sequence the relay module.",
    "6. If the fault persists, replace the relay module."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 2",
   "codes": [
    "Fault 2",
    "2",
    "FAULT2"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "AC Frequen/Noise",
   "meaning": "*AC Frequen/Noise* Excess noise or device running on slow ac.",
   "causes": [],
   "checks": [
    "1. Check the relay module and display module connections.",
    "2. Reset and sequence the relay module.",
    "3. Check the relay module power supply and make sure that both frequency and voltage meed the specifications.",
    "4. Check the backup power supply, as appropriate."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 3",
   "codes": [
    "Fault 3",
    "3",
    "FAULT3"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "AC Line Dropout",
   "meaning": "*AC Line Dropout* Ac line dropout detected.",
   "causes": [],
   "checks": [
    "1. Check the relay module and display module connections.",
    "2. Reset and sequence the relay module.",
    "3. Check the relay module power supply and make sure that both frequency and voltage meed the specifications.",
    "4. Check the backup power supply, as appropriate."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 4",
   "codes": [
    "Fault 4",
    "4",
    "FAULT4"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "AC Frequency",
   "meaning": "*AC Frequency* Device running on fast ac.",
   "causes": [],
   "checks": [
    "1. Check the relay module and display module connections.",
    "2. Reset and sequence the relay module.",
    "3. Check the relay module power supply and make sure that both frequency and voltage meed the specifications.",
    "4. Check the backup power supply, as appropriate."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 5",
   "codes": [
    "Fault 5",
    "5",
    "FAULT5"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Low Line Voltage",
   "meaning": "*Low Line Voltage* Low ac line detected.",
   "causes": [],
   "checks": [
    "1. Check the relay module and display module connections.",
    "2. Reset and sequence the relay module.",
    "3. Check the relay module power supply and make sure that both frequency and voltage meed the specifications.",
    "4. Check the backup power supply, as appropriate."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 6",
   "codes": [
    "Fault 6",
    "6",
    "FAULT6"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Purge Card Error",
   "meaning": "*Purge Card Error* Purge card timing changed since card was initially read.",
   "causes": [],
   "checks": [
    "1. Make sure the purge card is seated properly.",
    "2. Inspect the purge card and connector on the relay module for damage or contaminants.",
    "3. Reset and sequence the relay module.",
    "4. If the fault code reappears, replace the purge card.",
    "5. Reset and sequence the relay module.",
    "6. If the fault persists, replace the relay module."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 7",
   "codes": [
    "Fault 7",
    "7",
    "FAULT7"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Amplifier",
   "meaning": "*Flame Amplifier* Flame sensed when flame not present.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors. Make sure that the flame sensor wires are in separate conduits. Check for noise coupling into the flame detector leadwires.",
    "2. Make sure that flame detector and flame amplifier are compatible.",
    "3. Remove the flame amplifier and inspect connections. Reset the flame amplifier.",
    "4. Reset and sequence the relay module.",
    "5. If the code reappears, replace the amplifier.",
    "6. If the fault persists, replace the flame detector.",
    "7. If the fault persists, replace the relay module."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 8",
   "codes": [
    "Fault 8",
    "8",
    "FAULT8"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Amp/Shutr",
   "meaning": "*Flame Amp/Shutr* Flame sensed when no signal expected during shutter-check or Ampli-Check versions.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors. Make sure that the flame sensor wires are in separate conduits. Check for noise coupling into the flame detector leadwires.",
    "2. Make sure that flame detector and flame amplifier are compatible.",
    "3. Remove the flame amplifier and inspect connections. Reset the flame amplifier.",
    "4. Reset and sequence the relay module.",
    "5. If the code reappears, replace the amplifier.",
    "6. If the fault persists, replace the flame detector.",
    "7. If the fault persists, replace the relay module."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 9",
   "codes": [
    "Fault 9",
    "9",
    "FAULT9"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Detected",
   "meaning": "*Flame Detected* Flame sensed when no flame is expected during STANDBY.",
   "causes": [],
   "checks": [
    "1. Check that flame is not present in the combustion chamber; correct any errors.",
    "2. Check wiring and correct any errors. Make sure that flame sensor wires are in separate conduits. Check for noise coupling into flame detector leadwires.",
    "3. Remove the flame amplifier and inspect its connections. Reset the amplifier.",
    "4. Reset and sequence the relay module.",
    "5. If the code reappears, replace the amplifier and/or the flame detector.",
    "6. If the fault persists, replace the flame detector.",
    "7. If the fault persists, replace the relay module."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 10",
   "codes": [
    "Fault 10",
    "10",
    "FAULT10"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Pre-Ignition ILK",
   "meaning": "*Pre-Ignition ILK* Pre-Ignition Interlock fault during STANDBY",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Check Pre-Ignition Interlock switches to assure proper functioning.",
    "3. Check fuel valve operation.",
    "4. Reset and sequence the relay module; monitor the Pre-Ignition Interlock status.",
    "5. If the code persists, replace the relay module."
   ],
   "page": 16,
   "pageLabel": "16",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 11",
   "codes": [
    "Fault 11",
    "11",
    "FAULT11"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Running ILK On",
   "meaning": "*Running ILK On* Running Interlock powered at improper sequence point.",
   "causes": [],
   "checks": [
    "1. Check wiring to make sure that interlocks are connected properly between terminals 6 and 7. Correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, measure the voltage between terminals 6 and L2(N) (ground), then terminals 7 and L2(N). If there is line supply voltage present at terminal 6 when the controller is off, the controller switch may be bad or jumpered.",
    "4. If steps 1 through 3 are correct and there is line supply voltage present at terminal 7 when the controller is closed and the fault persists, check for a welded or jumpered Running Interlock, Lockout Interlock, or Airflow Switch. Correct any errors.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 12",
   "codes": [
    "Fault 12",
    "12",
    "FAULT12"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Lockout ILK On",
   "meaning": "*Lockout ILK On* Lockout Interlock powered at improper sequence point.",
   "causes": [],
   "checks": [
    "1. Check wiring to make sure that interlocks are connected properly between terminals 6 and 7. Correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, measure the voltage between terminals 6 and L2(N) (ground), then terminals 7 and L2(N). If there is line supply voltage present at terminal 6 when the controller is off, the controller switch may be bad or jumpered.",
    "4. If steps 1 through 3 are correct and there is line supply voltage present at terminal 7 when the controller is closed and the fault persists, check for a welded or jumpered Running Interlock, Lockout Interlock, or Airflow Switch. Correct any errors.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 13",
   "codes": [
    "Fault 13",
    "13",
    "FAULT13"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Airflow Sw. On",
   "meaning": "*Airflow Sw. On* Combustion airflow interlock fault during STANDBY.",
   "causes": [],
   "checks": [
    "1. Check wiring to make sure that interlocks are connected properly between terminals 6 and 7. Correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, measure the voltage between terminals 6 and L2(N) (ground), then terminals 7 and L2(N). If there is line supply voltage present at terminal 6 when the controller is off, the controller switch may be bad or jumpered.",
    "4. If steps 1 through 3 are correct and there is line supply voltage present at terminal 7 when the controller is closed and the fault persists, check for a welded or jumpered Running Interlock, Lockout Interlock, or Airflow Switch. Correct any errors.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 14",
   "codes": [
    "Fault 14",
    "14",
    "FAULT14"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "High Fire Sw.",
   "meaning": "*High Fire Sw.* High Fire Interlock Switch failure to close during PREPURGE.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. Use either the manual motor potentiometer to drive the motor to the High Fire position or use the Run/Test Switch option, if available. Sequence to Prepurge drive to High Fire and place in the Test position. Adjust the High Fire Switch while in this state to make sure that it closes properly.",
    "4. Measure the voltage between terminal 19 and L2(N) while in the Prepurge drive to High Fire state. Line supply voltage should be present. If not, the switch adjustment is incorrect and/or the switch is defective and needs replacing.",
    "5. Reset and sequence the relay module. If the line supply voltage was present between the High Fire Switch and terminal 19, and the fault still persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 15",
   "codes": [
    "Fault 15",
    "15",
    "FAULT15"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Detected",
   "meaning": "*Flame Detected* Flame sensed when no flame is expected during STANDBY.",
   "causes": [],
   "checks": [
    "1. Check that the flame is not present in the combustion chamber; correct any errors.",
    "2. Make sure that the flame amplifier and flame detector are compatible.",
    "3. Check wiring and correct any errors.",
    "4. Remove the flame amplifier and inspect the connections. Reset the flame amplifier.",
    "5. Reset and sequence the relay module.",
    "6. If the code reappears, replace the amplifier and/or the flame detector.",
    "7. If the fault persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 16",
   "codes": [
    "Fault 16",
    "16",
    "FAULT16"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame-Out Timer",
   "meaning": "*Flame-Out Timer* No-flame detected during Pilot Flame Establishing Period.",
   "causes": [],
   "checks": [
    "1. Measure the flame signal. If one exists, make sure it meets specifications. Make any necessary burner adjustments using manufacturer instructions.",
    "2. Make sure that the flame amplifier and flame detector are compatible.",
    "3. If the code reappears, replace the amplifier and/or the flame detector.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 17",
   "codes": [
    "Fault 17",
    "17",
    "FAULT17"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Main Flame Fail",
   "meaning": "*Main Flame Fail* Main flame failure during RUN after flame is established an on for at least 10 seconds.",
   "causes": [],
   "checks": [
    "1. Inspect the main fuel valve(s) and connection(s).",
    "2. Make sure that the fuel pressure is high enough to supply fuel to the combustion chamber.",
    "3. Check the flame detector sighting for adequate flame signal throughout the burner firing rate."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 18",
   "codes": [
    "Fault 18",
    "18",
    "FAULT18"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Detected",
   "meaning": "*Flame Detected* Flame sensed when the shutter is open and no flame is expected during PREPURGE.",
   "causes": [],
   "checks": [
    "1. Check that flame is not present in the combustion chamber. Correct any errors.",
    "2. Make sure that the flame amplifier and flame detector are compatible.",
    "3. Check the wiring and correct any errors. Make sure F and G wires are in individual conduits and protected from stray noise pickup.",
    "4. Remove the flame amplifier and inspect the connectors. Reset the flame amplifier.",
    "5. Reset and sequence the relay module.",
    "6. If the code reappears, replace the flame amplifier and/or the flame detector.",
    "7. If the fault persists, replace the relay module."
   ],
   "page": 17,
   "pageLabel": "17",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 19",
   "codes": [
    "Fault 19",
    "19",
    "FAULT19"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Main Flame Ign.",
   "meaning": "*Main Flame Ign.* Flame was lost during MFEP or the first 10 seconds of the RUN state.",
   "causes": [],
   "checks": [
    "1. Inspect the main fuel valve(s) and connection(s).",
    "2. Make sure the fuel pressure is high enough to supply fuel to the combustion chamber.",
    "3. Make sure the flame detector is positioned to obtain the required flame signal strength; reset and recycle."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 20",
   "codes": [
    "Fault 20",
    "20",
    "FAULT20"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Low Fire Sw. Off",
   "meaning": "*Low Fire Sw. Off* Low Fire Interlock switch failure to close during PREPURGE.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. Use either the manual motor potentiometer to drive the motor to the Low Fire position or use the Run/Test Switch option, if available. Sequence to Prepurge drive to Low Fire and place in the Test Position. Adjust the Low Fire Switch to make sure it closed properly.",
    "4. Measure the voltage between terminal 18 and L2(N) while in the Prepurge drive to Low Fire state. Line supply voltage should be present. If not, the switch adjustment is incorrect and/or the switch is defective and needs replacing.",
    "5. Reset and sequence the relay module. If line supply voltage was present between the Low Fire Switch and terminal 18, and the fault still persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 21",
   "codes": [
    "Fault 21",
    "21",
    "FAULT21"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Running ILK",
   "meaning": "*Running ILK* Running Interlock fault during PREPURGE.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the fan; make sure there is no blockage of the air intake and that it is supplying air.",
    "3. Make sure the Interlock Switches are working properly and that all switch contacts are free of contaminants.",
    "4. Reset and sequence the relay module to PREPURGE (place the Run/Test Switch in the Test position, if available). Measure the voltage between terminals 7 and L2(N). Line voltage should be present.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 22",
   "codes": [
    "Fault 22",
    "22",
    "FAULT22"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Lockout ILK",
   "meaning": "*Lockout ILK* Lockout Interlock fault during PREPURGE.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the fan; make sure there is no blockage of the air intake and that it is supplying air.",
    "3. Make sure the Interlock Switches are working properly and that all switch contacts are free of contaminants.",
    "4. Reset and sequence the relay module to PREPURGE (place the Run/Test Switch in the Test position, if available). Measure the voltage between terminals 7 and L2(N). Line voltage should be present.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 23",
   "codes": [
    "Fault 23",
    "23",
    "FAULT23"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Airflow Switch",
   "meaning": "*Airflow Switch* Combustion airflow interlock fault during PREPURGE.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the fan; make sure there is no blockage of the air intake and that it is supplying air.",
    "3. Make sure the Interlock Switches are working properly and that all switch contacts are free of contaminants.",
    "4. Reset and sequence the relay module to PREPURGE (place the Run/Test Switch in the Test position, if available). Measure the voltage between terminals 7 and L2(N). Line voltage should be present.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 24",
   "codes": [
    "Fault 24",
    "24",
    "FAULT24"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* The flame interlock (relay module) was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Check for F leadwire routing. Make sure routing is in its conduit and isolated from noise-producing circuits."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 25",
   "codes": [
    "Fault 25",
    "25",
    "FAULT25"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* The flame interlock (relay module) was off when it should be on.",
   "causes": [],
   "checks": [
    "1. Check for F leadwire routing. Make sure routing is in its conduit and isolated from noise-producing circuits."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 26",
   "codes": [
    "Fault 26",
    "26",
    "FAULT26"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Man-Open Sw. Off",
   "meaning": "*Man-Open Sw. Off* The Manual Open Valve Switch was off when it should be on (Device specific).",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Make sure that the Manual Open Valve Switch is fully open.",
    "3. Make sure that the Manual Open Valve Switch is functioning properly and that the switch contacts are free from contaminants.",
    "4. Reset and sequence the relay module.",
    "5. Make sure that the Manual Open Valve Switch provides an electrical path when closed. Verify that the relay module is receiving power at terminal 17.",
    "6. If steps 1 through 5 are correct and the fault persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 27",
   "codes": [
    "Fault 27",
    "27",
    "FAULT27"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Start Switch On",
   "meaning": "*Start Switch On* Start Switch was on during PREPURGE (Device specific).",
   "causes": [],
   "checks": [
    "1. Start Switch held on too long.",
    "2. Check wiring; verify that Start Switch is correctly connected.",
    "3. Make sure that the Start Switch is functioning properly and that the switch contacts are free of contaminants.",
    "4. Reset and sequence the relay module to PREPURGE; set the Run/Test Switch to Test. Make sure there is no power at terminal 6 during PREPURGE.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 28",
   "codes": [
    "Fault 28",
    "28",
    "FAULT28"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Pilot Flame Fail",
   "meaning": "*Pilot Flame Fail* Pilot flame failure.",
   "causes": [],
   "checks": [
    "1. Check pilot valve wiring and operation. Correct any errors.",
    "2. Check fuel supply.",
    "3. Check pilot pressure and repeat pilot turndown test.",
    "4. Check ignition transformer electrode, flame detector, flame detector sighting and flame amplifier.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 18,
   "pageLabel": "18",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 29",
   "codes": [
    "Fault 29",
    "29",
    "FAULT29"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Lockout ILK",
   "meaning": "*Lockout ILK* Lockout Interlock fault.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the fan; make sure that there is no blockage of the air intake and that it is supplying air.",
    "3. Make sure that the Lockout Interlock Switches are working properly and that all switch contacts are free from contaminants.",
    "4. Reset and sequence the relay module to PREPURGE (place the Run/Test Switch in the Test position, if available). Measure the voltage between terminals 7 and L2(N). Line voltage should be present.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 19,
   "pageLabel": "19",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 30",
   "codes": [
    "Fault 30",
    "30",
    "FAULT30"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Running ILK",
   "meaning": "*Running ILK* Running Interlock fault.",
   "causes": [],
   "checks": [
    "1. Inspect the Running Interlocks, including the Airflow Switch, and the connections.",
    "2. Make sure that the Running Interlocks, including the Airflow Switch, are functioning properly and that switch contacts are free from contaminants.",
    "3. Reset and sequence the relay module to PREPURGE. Set the Run/Test Switch, if available, to Test. Measure the voltage between terminal 7 and L2(N). Line voltage should be present.",
    "4. If steps 1 through 3 are correct and the fault persists, replace the relay module."
   ],
   "page": 19,
   "pageLabel": "19",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 31",
   "codes": [
    "Fault 31",
    "31",
    "FAULT31"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Low Fire Sw. Off",
   "meaning": "*Low Fire Sw. Off* Low Fire Interlock Switch failure to close during RUN (Device specific).",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. Use either the manual motor position to drive the motor to the Low Fire position, or use the Run/Test Switch option, if available. Sequence to Run drive to Low Fire and place the switch in the Test position. Adjust the Low Fire Switch while in this state to make sure it is closing properly.",
    "4. While in Run, drive to Low Fire state, measure the voltage between terminal 18 and L2(N). Line voltage should be present. If not, the switch adjustment is incorrect and/or the switch is defective and needs replacement.",
    "5. Reset and sequence the relay module. If line voltage was present between the Low Fire Switch and terminal 18, and the fault persists, replace the relay module."
   ],
   "page": 19,
   "pageLabel": "19",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 32",
   "codes": [
    "Fault 32",
    "32",
    "FAULT32"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Airflow Switch",
   "meaning": "*Airflow Switch* Combustion Airflow Interlock fault.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the fan; make sure there is no blockage of the air intake and it is supplying air.",
    "3. Make sure the Airflow Interlock Switches are working properly and all switch contacts are free from contaminants.",
    "4. Reset and sequence the relay module to PREPURGE. Place the Run/Test Switch in the Test position, if available. Measure the voltage between terminals 7 and L2(N). Line voltage should be present.",
    "5. If steps 1 through 4 are correct and the fault persists, replace the relay module."
   ],
   "page": 19,
   "pageLabel": "19",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 33",
   "codes": [
    "Fault 33",
    "33",
    "FAULT33"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Pre-Ignition ILK",
   "meaning": "*Pre-Ignition ILK* Pre-Ignition Interlock fault.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the Pre-Ignition Interlock switches and make sure they function properly.",
    "3. Check fuel valve operation. Valve must close within five seconds.",
    "4. Reset and sequence the relay module.",
    "5. During STANDBY or PREPURGE, measure the voltage between terminal 20 and L2(N). Line voltage should be present. If not, the Pre-Ignition Interlock switches can be defective and need replacing.",
    "6. If the fault persists, replace the relay module."
   ],
   "page": 19,
   "pageLabel": "19",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 34",
   "codes": [
    "Fault 34",
    "34",
    "FAULT34"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Control On",
   "meaning": "*Control On* CTL input was energized at the wrong time for the relay module. This fault implies a field wiring error.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. If fault persists, replace the relay module."
   ],
   "page": 19,
   "pageLabel": "19",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 35",
   "codes": [
    "Fault 35",
    "35",
    "FAULT35"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Safety relay was off when it should be on or the internal fuse has blown.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module. If fault repeats, replace relay module, but be sure to test for excessive loads on appropriate terminals described by fault code.",
    "2. If fault does not repeat on next cycle, check for electrical noise being coupled into the relay module through the loads on appropriate terminals described by the fault code.",
    "3. Possibly check for bouncing running on Lockout Interlock.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 36",
   "codes": [
    "Fault 36",
    "36",
    "FAULT36"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Main valve terminal was off when it should be on, or the internal fuse has blown.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module. If fault repeats, replace relay module, but be sure to test for excessive loads on appropriate terminals described by fault code.",
    "2. If fault does not repeat on next cycle, check for electrical noise being coupled into the relay module through the loads on appropriate terminals described by the fault code.",
    "3. Possibly check for bouncing running on Lockout Interlock.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 37",
   "codes": [
    "Fault 37",
    "37",
    "FAULT37"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Pilot (ignition) valve terminal was off when it should be on, or the internal fuse has blown.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module. If fault repeats, replace relay module, but be sure to test for excessive loads on appropriate terminals described by fault code.",
    "2. If fault does not repeat on next cycle, check for electrical noise being coupled into the relay module through the loads on appropriate terminals described by the fault code.",
    "3. Possibly check for bouncing running on Lockout Interlock.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 38",
   "codes": [
    "Fault 38",
    "38",
    "FAULT38"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Ignition terminal was off when it should be on, or the internal fuse has blown.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module. If fault repeats, replace relay module, but be sure to test for excessive loads on appropriate terminals described by fault code.",
    "2. If fault does not repeat on next cycle, check for electrical noise being coupled into the relay module through the loads on appropriate terminals described by the fault code.",
    "3. Possibly check for bouncing running on Lockout Interlock.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 39",
   "codes": [
    "Fault 39",
    "39",
    "FAULT39"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* V2S valve terminal (usually terminal 21) was off when it should be on, or the internal fuse has blown.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module. If fault repeats, replace relay module, but be sure to test for excessive loads on appropriate terminals described by fault code.",
    "2. If fault does not repeat on next cycle, check for electrical noise being coupled into the relay module through the loads on appropriate terminals described by the fault code.",
    "3. Possibly check for bouncing running on Lockout Interlock.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 40",
   "codes": [
    "Fault 40",
    "40",
    "FAULT40"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Safety relay was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module. If fault repeats, replace relay module, but be sure to test for excessive loads on appropriate terminals described by fault code.",
    "2. If fault does not repeat on next cycle, check for electrical noise being coupled into the relay module through the loads on appropriate terminals described by the fault code.",
    "3. Possibly check for bouncing running on Lockout Interlock.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 41",
   "codes": [
    "Fault 41",
    "41",
    "FAULT41"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Main Valve On",
   "meaning": "*Main Valve On* Main valve terminal was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Remove system power, turn off fuel supply.",
    "2. Check for wiring errors that could provide power to terminals described by the fault. Correct any errors.",
    "3. Re-power system; reset and sequence the relay module.",
    "4. If fault persists, replace the relay module.",
    "5. When fault is corrected, turn on fuel supply."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "WARNING: Explosion Hazard. Can cause severe injury, death or property damage.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 42",
   "codes": [
    "Fault 42",
    "42",
    "FAULT42"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Pilot Valve On",
   "meaning": "*Pilot Valve On* Pilot (ignition) valve terminal was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Remove system power, turn off fuel supply.",
    "2. Check for wiring errors that could provide power to terminals described by the fault. Correct any errors.",
    "3. Re-power system; reset and sequence the relay module.",
    "4. If fault persists, replace the relay module.",
    "5. When fault is corrected, turn on fuel supply."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "WARNING: Explosion Hazard. Can cause severe injury, death or property damage.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 43",
   "codes": [
    "Fault 43",
    "43",
    "FAULT43"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Ignition On",
   "meaning": "*Ignition On* Ignition terminal was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Remove system power, turn off fuel supply.",
    "2. Check for wiring errors that could provide power to terminals described by the fault. Correct any errors.",
    "3. Re-power system; reset and sequence the relay module.",
    "4. If fault persists, replace the relay module.",
    "5. When fault is corrected, turn on fuel supply."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "WARNING: Explosion Hazard. Can cause severe injury, death or property damage.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 44",
   "codes": [
    "Fault 44",
    "44",
    "FAULT44"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Pilot Valve 2 On",
   "meaning": "*Pilot Valve 2 On* V2S valve terminal, used as a pilot, is on when it should be off.",
   "causes": [],
   "checks": [
    "1. Remove system power, turn off fuel supply.",
    "2. Check for wiring errors that could provide power to terminals described by the fault. Correct any errors.",
    "3. Re-power system; reset and sequence the relay module.",
    "4. If fault persists, replace the relay module.",
    "5. When fault is corrected, turn on fuel supply."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "WARNING: Explosion Hazard. Can cause severe injury, death or property damage.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 45",
   "codes": [
    "Fault 45",
    "45",
    "FAULT45"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Low Fire Sw. Off",
   "meaning": "*Low Fire Sw. Off* Low Fire Interlock switch failure to close or stay closed.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the relay module.",
    "3. Use either the manual motor position to drive the motor to the Low Fire position, or use the Run/Test Switch option, if available. Sequence to Run, drive to Low Fire and place in the Test position. Adjust the Low Fire Switch while in this state to make sure it is closing properly.",
    "4. While in Run, drive to Low Fire state, measure the voltage between terminal 18 and L2(N). Line voltage should be present. If not, the switch adjustment is incorrect and/or the switch is defective and needs replacement.",
    "5. If steps 1 through 4 are correct and the fault still persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 46",
   "codes": [
    "Fault 46",
    "46",
    "FAULT46"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Amp Type",
   "meaning": "*Flame Amp Type* Device specific.",
   "causes": [],
   "checks": [
    "1. Remove power to the device.",
    "2. Reset the flame amplifier and reset and sequence the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 47",
   "codes": [
    "Fault 47",
    "47",
    "FAULT47"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Jumpers Changed",
   "meaning": "*Jumpers Changed* The configuration jumpers differ from the sample taken at startup.",
   "causes": [],
   "checks": [
    "1. Inspect the jumper connections. Make sure that clipped jumpers are completely removed.",
    "2. Reset and sequence the relay module.",
    "3. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 48",
   "codes": [
    "Fault 48",
    "48",
    "FAULT48"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Delayed MV On (2nd Stage Valve)",
   "meaning": "*Delayed MV On* (2nd Stage Valve) V2S valve terminal, used as a delayed main valve, was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Remove system power, turn off fuel supply.",
    "2. Check wiring; correct any errors.",
    "3. Inspect the V2S Fuel Valve and its connections. Make sure the switch is working correctly and is not jumpered or welded.",
    "4. Reset and sequence the relay module.",
    "5. If fault persists, replace the relay module."
   ],
   "page": 20,
   "pageLabel": "20",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "WARNING: Explosion Hazard. Can cause severe injury, death or property damage.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 49",
   "codes": [
    "Fault 49",
    "49",
    "FAULT49"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Man-Open Sw. On",
   "meaning": "*Man-Open Sw. On* The manual open switch was on when it should be off.",
   "causes": [],
   "checks": [
    "1. Remove system power, turn off fuel supply.",
    "2. Check wiring; correct any errors.",
    "3. Inspect the Manual-Open Switch and its connections. Make sure the switch is working correctly and is not jumpered or welded.",
    "4. Reset and sequence the relay module.",
    "5. If fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "WARNING: Explosion Hazard. Can cause severe injury, death or property damage.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 50",
   "codes": [
    "Fault 50",
    "50",
    "FAULT50"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Jumpers Wrong",
   "meaning": "*Jumpers Wrong* The sequence logic detected a combination of jumpers that is illegal for the sequence, e.g., if it is correct to clip jumper JR1 or Jumper JR2, but not both, this fault would be used when both are clipped (Device specific).",
   "causes": [],
   "checks": [
    "1. Inspect the jumpers and refer to the installation instructions for compatible jumper configurations.",
    "2. Make sure that clipped jumpers are completely removed.",
    "3. Reset and sequence the relay module.",
    "4. If fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 51",
   "codes": [
    "Fault 51",
    "51",
    "FAULT51"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Too Strong",
   "meaning": "*Flame Too Strong* Flame signal value is too high to be valid.",
   "causes": [],
   "checks": [
    "1. Make sure that flame detector and flame amplifier are compatible.",
    "2. Remove the flame amplifier and inspect the connections. Reset the flame amplifier.",
    "3. Reset and sequence the relay module.",
    "4. Check the flame detector sighting position, reset and cycle.",
    "5. Verify that no ignition noise is present in the F lead due to wire routing.",
    "6. Measure the flame strength. Verify it meets specifications. If not, refer the flame amplifier and/or flame detector checkout procedures.",
    "7. If the code reappears, replace the flame amplifier.",
    "8. If the code reappears, replace the flame detector.",
    "9. If the fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 52",
   "codes": [
    "Fault 52",
    "52",
    "FAULT52"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Pilot Valve 2 (terminal 21) was off when it should be on.",
   "causes": [],
   "checks": [
    "1. Inspect terminal 21 and connections. Make sure that the valve is operating properly.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 53",
   "codes": [
    "Fault 53",
    "53",
    "FAULT53"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Lockout Switch",
   "meaning": "*Lockout Switch* Lockout Input fault (EC/RM7850 only).",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the Lockout Switch to make sure it is working properly.",
    "3. Reset and sequence the relay module. During STANDBY or PREPURGE, measure the voltage between terminal 20 and L2(N). Supply voltage should be present. If not, the lockout switch is defective and needs replacing.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (EC/RM7850 only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 54",
   "codes": [
    "Fault 54",
    "54",
    "FAULT54"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Comb. Pressure",
   "meaning": "*Comb. Pressure* Combustion pressure switch fault (Fulton pulse only).",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the Combustion Pressure Switch to make sure it is working correctly.",
    "3. Reset and sequence the relay module.",
    "4. During STANDBY and PREPURGE, measure the voltage between terminal 20 and L2(N). Supply voltage should be present. If not, the Combustion Pressure Switch is defective and needs replacing.",
    "5. If the fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Fulton pulse only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 55",
   "codes": [
    "Fault 55",
    "55",
    "FAULT55"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Purge Fan Sw. On",
   "meaning": "*Purge Fan Sw. On* Purge fan switch is on when it should be off (Fulton pulse only).",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the Purge Fan Switch terminal 18 and its connections. Make sure the switch is working correctly and is not jumpered or welded.",
    "3. Reset and sequence the relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 21,
   "pageLabel": "21",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Fulton pulse only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 56",
   "codes": [
    "Fault 56",
    "56",
    "FAULT56"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Block Intake",
   "meaning": "*Block Intake* Block intake fault (Fulton pulse only).",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the Block Intake Switch and make sure it is working properly.",
    "3. Reset and sequence the relay module.",
    "4. During PREPURGE, measure the voltage between terminal 7 and L2(N). Supply voltage should be present. If not, the Block Intake Switch is defective and needs replacing.",
    "5. If the fault persists, replace the relay module."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Fulton pulse only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 57",
   "codes": [
    "Fault 57",
    "57",
    "FAULT57"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Purge Fan Sw. Off",
   "meaning": "*Purge Fan Sw. Off* Purge Fan Switch is off when it should be on (Fulton pulse only).",
   "causes": [],
   "checks": [
    "1. Inspect the Prepurge Fan Switch terminal 18 and the connections. Make sure the fan is working properly.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, replace the relay module."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Fulton pulse only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 58",
   "codes": [
    "Fault 58",
    "58",
    "FAULT58"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Comb. Press/Flame",
   "meaning": "*Comb. Press/Flame* Combustion Pressure Switch or Flame Sense Fault (Fulton Pulse Only)",
   "causes": [],
   "checks": [
    "1. If Combustion Pressure Switch is used - Terminal 20 was On when it should be Off.",
    "2. If Flame Amplifier is used - Flame sensed when it was not expected.",
    "3. Check wiring and correct any errors. Make sure flame sensor wires are run in separate conduits. Check for noise coupling into flame detector leadwires.",
    "4. Remove and reinstall amplifier.",
    "5. Reset and sequence the relay module.",
    "6. If fault persists, remove Pressure switch connection to terminal 20 or Flame detector wire to F terminal.",
    "7. Reset and sequence the relay module.",
    "8. If fault persists, replace the relay module and reconnect any removed wires."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Fulton Pulse Only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 59-60",
   "codes": [
    "Fault 59-60",
    "59",
    "60",
    "FAULT59",
    "FAULT60"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Unused faults.",
   "causes": [],
   "checks": [],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 61",
   "codes": [
    "Fault 61",
    "61",
    "FAULT61"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "MV1 Off (Terminal 9); should be ON.",
   "meaning": "MV1 Off (Terminal 9); should be ON.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the control.",
    "3. If fault persists, replace relay module (Before installing the new relay module, verify current draw of terminal 9)."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "Valve proving (MV1/MV2) fault. It applies to 7800 Series relay modules with the Valve Proving feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 62",
   "codes": [
    "Fault 62",
    "62",
    "FAULT62"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "MV2 Off (Terminal 17); should be ON.",
   "meaning": "MV2 Off (Terminal 17); should be ON.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the control.",
    "3. If fault persists, replace relay module (Before installing the new relay module, verify current draw of terminal 17)."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "Valve proving (MV1/MV2) fault. It applies to 7800 Series relay modules with the Valve Proving feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 63",
   "codes": [
    "Fault 63",
    "63",
    "FAULT63"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "MV1 ON (Terminal 9); should be OFF.",
   "meaning": "MV1 ON (Terminal 9); should be OFF.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the control.",
    "3. If fault persists, replace relay module (Before installing the new relay module, verify current draw of terminal 9)."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "Valve proving (MV1/MV2) fault. It applies to 7800 Series relay modules with the Valve Proving feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 64",
   "codes": [
    "Fault 64",
    "64",
    "FAULT64"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "MV2 ON (Terminal 17); should be OFF.",
   "meaning": "MV2 ON (Terminal 17); should be OFF.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Reset and sequence the control.",
    "3. If fault persists, replace relay module (Before installing the new relay module, verify current draw of terminal 17)."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "Valve proving (MV1/MV2) fault. It applies to 7800 Series relay modules with the Valve Proving feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 65",
   "codes": [
    "Fault 65",
    "65",
    "FAULT65"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "VPS Off",
   "meaning": "*VPS Off* Valve Proving Switch (Terminal 16) OFF; should be ON. (VPS High Test)",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Check MV2 for leaking valve seat.",
    "3. Reset and sequence control."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "Valve Proving System fault. It applies to 7800 Series relay modules with the Valve Proving feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 66",
   "codes": [
    "Fault 66",
    "66",
    "FAULT66"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "VPS On",
   "meaning": "*VPS On* Valve Proving Switch (Terminal 16) ON; should be OFF. (VPS Low Test)",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Check MV1 for leaking valve seat.",
    "3. Reset and sequence control."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "Valve Proving System fault. It applies to 7800 Series relay modules with the Valve Proving feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 67",
   "codes": [
    "Fault 67",
    "67",
    "FAULT67"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "AC Phase",
   "meaning": "*AC Phase* L1 and L2 miswired/exchanged (EC/RM7850 only).",
   "causes": [],
   "checks": [
    "1. Check L1 and L2 for proper line phasing."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (EC/RM7850 only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 68",
   "codes": [
    "Fault 68",
    "68",
    "FAULT68"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Pre-Ignition ILK",
   "meaning": "*Pre-Ignition ILK* Pre-Ignition Interlock fault.",
   "causes": [],
   "checks": [
    "1. Check wiring and correct any errors.",
    "2. Inspect the Pre-Ignition Interlock switches and make sure they work properly.",
    "3. Check fuel valve operation. Valve must close within five seconds.",
    "4. Reset and sequence the relay module.",
    "5. During STANDBY or PREPURGE, measure the voltage between terminal 17 and L2(N). Supply voltage should be present. If not, the Pre-Ignition Interlock switches are defective and need replacing.",
    "6. If the fault persists, replace the relay module."
   ],
   "page": 22,
   "pageLabel": "22",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 69-70",
   "codes": [
    "Fault 69-70",
    "69",
    "70",
    "FAULT69",
    "FAULT70"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Unused faults.",
   "causes": [],
   "checks": [],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 71 (Dynamic LFS)",
   "codes": [
    "Fault 71",
    "71",
    "FAULT71"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Dynamic LFS",
   "meaning": "*Dynamic LFS* Low Fire Switch closed, High Fire Switch must be open (EC/RM 7850 only).",
   "causes": [],
   "checks": [
    "1. Check firing rate position switches (usually in Modutrol Motor) for proper operation.",
    "2. Check wiring and correct any errors.",
    "3. Reset and sequence the relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (EC/RM 7850 only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 71 (Limits Complete)",
   "codes": [
    "Fault 71",
    "71",
    "FAULT71"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Limits Complete",
   "meaning": "*Limits Complete* Limit Input (terminal 7) is off when it should be on (RM7888 only).",
   "causes": [],
   "checks": [
    "1. Check limits to make sure they are satisfied after resetting.",
    "2. Check electrical connections to terminal 7 of wiring subbase.",
    "3. Reset relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (RM7888 only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 72 (Dynamic HFS)",
   "codes": [
    "Fault 72",
    "72",
    "FAULT72"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Dynamic HFS",
   "meaning": "*Dynamic HFS* High Fire Switch closed; Low Fire Switch must be open (EC/RM7850 only).",
   "causes": [],
   "checks": [
    "1. Check firing rate position switches (usually in Modutrol Motor) for proper operation.",
    "2. Check wiring and correct any errors.",
    "3. Reset and sequence the relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (EC/RM7850 only). It does not apply to the RM7800L.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 72 (Spec.Func.2)",
   "codes": [
    "Fault 72",
    "72",
    "FAULT72"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Spec.Func.2",
   "meaning": "*Spec.Func.2* Special Function 2 Input (terminal 17) is off when it should be on (Device specific).",
   "causes": [],
   "checks": [
    "1. Check operation of Special Function 2 of PLC.",
    "2. Check electrical connection to terminal 17 of wiring subbase and confirm presence of supply power when Special Function 2 is activated.",
    "3. Reset relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 73",
   "codes": [
    "Fault 73",
    "73",
    "FAULT73"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Spec.Func.3",
   "meaning": "*Spec.Func.3* Special Function 3 Input (terminal 19) is off when it should be on (Device specific).",
   "causes": [],
   "checks": [
    "1. Check operation of Special Function 3 of PLC.",
    "2. Check electrical connection to terminal 19 of wiring subbase and confirm presence of supply power when Special Function 2 is activated.",
    "3. Reset relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 75",
   "codes": [
    "Fault 75",
    "75",
    "FAULT75"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Flame Proven Feedback",
   "meaning": "*Flame Proven Feedback* Flame Indication Feedback (terminal 21) either on when it should be off or off when it should be on (Device specific).",
   "causes": [],
   "checks": [
    "1. Remove wire to terminal 21 and reset relay module.",
    "2. If the fault persists, replace relay module.",
    "3. Reconnect wire to terminal 21. If the fault returns, verify wiring."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual marks this fault (Device specific).",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 76-87",
   "codes": [
    "Fault 76-87",
    "76",
    "77",
    "78",
    "79",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "FAULT76",
    "FAULT77",
    "FAULT78",
    "FAULT79",
    "FAULT80",
    "FAULT81",
    "FAULT82",
    "FAULT83",
    "FAULT84",
    "FAULT85",
    "FAULT86",
    "FAULT87"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Accessory Fault",
   "meaning": "*Accessory Fault*",
   "causes": [],
   "checks": [],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 88",
   "codes": [
    "Fault 88",
    "88",
    "FAULT88"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Accessory Fault",
   "meaning": "*Accessory Fault* T17 powered without RM programmed.",
   "causes": [],
   "checks": [
    "1. Program RM Valve Proving feature"
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 89",
   "codes": [
    "Fault 89",
    "89",
    "FAULT89"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Accessory Fault",
   "meaning": "*Accessory Fault* T6 and T17 powered.",
   "causes": [],
   "checks": [
    "1. Check wiring; only T6 or T17 should be powered."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 90",
   "codes": [
    "Fault 90",
    "90",
    "FAULT90"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Accessory Fault",
   "meaning": "*Accessory Fault* T7 opens on RM7890 with VPS Feature",
   "causes": [],
   "checks": [
    "1. Determine what interrupted terminal 7.",
    "2. Correct any wiring issues.",
    "3. Reset Relay Module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "note": "The manual lists this for the RM7890 with VPS Feature.",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 91-93",
   "codes": [
    "Fault 91-93",
    "91",
    "92",
    "93",
    "FAULT91",
    "FAULT92",
    "FAULT93"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Accessory Fault",
   "meaning": "*Accessory Fault*",
   "causes": [],
   "checks": [],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 94-104",
   "codes": [
    "Fault 94-104",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "100",
    "101",
    "102",
    "103",
    "104",
    "FAULT94",
    "FAULT95",
    "FAULT96",
    "FAULT97",
    "FAULT98",
    "FAULT99",
    "FAULT100",
    "FAULT101",
    "FAULT102",
    "FAULT103",
    "FAULT104"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service*",
   "causes": [],
   "checks": [],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 105",
   "codes": [
    "Fault 105",
    "105",
    "FAULT105"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Relay Module self-test failure.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module.",
    "2. If the fault reappears, remove power from the relay module and reapply the power; reset and sequence the relay module.",
    "3. If the fault persists, replace the relay module."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 106",
   "codes": [
    "Fault 106",
    "106",
    "FAULT106"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Relay Module self-test failure.",
   "causes": [],
   "checks": [],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 107",
   "codes": [
    "Fault 107",
    "107",
    "FAULT107"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Relay Module flame signal crosscheck failure.",
   "causes": [],
   "checks": [],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 108",
   "codes": [
    "Fault 108",
    "108",
    "FAULT108"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Lost E2 or device shipped unprogrammed.",
   "causes": [],
   "checks": [
    "1. Reset control; if fault persists, replace control.",
    "2. If device resets and operates, verify earth grounding practices."
   ],
   "page": 23,
   "pageLabel": "23",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 109",
   "codes": [
    "Fault 109",
    "109",
    "FAULT109"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Negative cycle test failed, earth ground absent or line voltage phasing improper.",
   "causes": [],
   "checks": [
    "1. Make sure a good earth ground connection exists at the installation site and all earth ground connections are complete and correct.",
    "2. Make sure the relay module and all loads operate at the same line voltage phase.",
    "3. Reset and sequence the relay module.",
    "4. If the fault persists, replace the relay module."
   ],
   "page": 24,
   "pageLabel": "24",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 110",
   "codes": [
    "Fault 110",
    "110",
    "FAULT110"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* The configuration jumpers differ from stored values.",
   "causes": [],
   "checks": [
    "1. Inspect the jumper connections. Make sure they match the original selection and clipped jumpers are completely removed.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, replace the relay module.",
    "4. Configuration jumpers must be selected prior to 200 hours of operation. If configuration jumpers are changed after 200 hours of operation, lockout 110 occurs. Relay module cannot be reset and must be replaced."
   ],
   "page": 24,
   "pageLabel": "24",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 111",
   "codes": [
    "Fault 111",
    "111",
    "FAULT111"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Relay Module configuration jumper test failure.",
   "causes": [],
   "checks": [
    "1. Inspect the jumper connections. Make sure they match the original selection and clipped jumpers are completely removed.",
    "2. Reset and sequence the relay module.",
    "3. If the fault persists, replace the relay module."
   ],
   "page": 24,
   "pageLabel": "24",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 112-126",
   "codes": [
    "Fault 112-126",
    "112",
    "113",
    "114",
    "115",
    "116",
    "117",
    "118",
    "119",
    "120",
    "121",
    "122",
    "123",
    "124",
    "125",
    "126",
    "FAULT112",
    "FAULT113",
    "FAULT114",
    "FAULT115",
    "FAULT116",
    "FAULT117",
    "FAULT118",
    "FAULT119",
    "FAULT120",
    "FAULT121",
    "FAULT122",
    "FAULT123",
    "FAULT124",
    "FAULT125",
    "FAULT126"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Relay Module self-test failure.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module.",
    "2. If the fault persists, replace the relay module."
   ],
   "page": 24,
   "pageLabel": "24",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  },
  {
   "code": "Fault 127",
   "codes": [
    "Fault 127",
    "127",
    "FAULT127"
   ],
   "kind": "Lockout fault (S7800 KDM)",
   "name": "Call Service",
   "meaning": "*Call Service* Safety relay feedback circuit was in an improper state.",
   "causes": [],
   "checks": [
    "1. Reset and sequence the relay module.",
    "2. If the fault persists, replace the relay module."
   ],
   "page": 24,
   "pageLabel": "24",
   "section": "Hold and Fault Message Summary, Table 7",
   "source": {
    "name": "Honeywell 7800 Series S7800A Keyboard Display Module Product Data, 65-0090-6",
    "url": "https://prod-edam.honeywell.com/content/dam/honeywell-edam/hbt/en-us/documents/literature-and-specs/datasheets/65-0090.pdf"
   }
  }
 ]
};
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push(fam);
})(typeof window !== "undefined" ? window : globalThis);
