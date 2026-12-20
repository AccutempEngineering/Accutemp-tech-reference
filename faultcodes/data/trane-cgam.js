/* Trane CGAM air-cooled scroll chiller diagnostics (CH530 controls, DynaView display). Transcribed from the manual named in source. */
(function (root) {
  root.FAULT_FAMILIES = root.FAULT_FAMILIES || [];
  root.FAULT_FAMILIES.push({
 "id": "trane-cgam",
 "brand": "Trane",
 "family": "CGAM air-cooled scroll chiller, 20 to 130 tons, CH530 controls with DynaView display",
 "label": "Trane CGAM Air-Cooled Scroll Chiller",
 "modelPrefixes": [
  "CGAM",
  "CGAM130"
 ],
 "modelNote": "Trane CGAM air-cooled scroll chillers, 20 to 130 tons, with CH530 controls and the DynaView operator display, as covered by CG-SVX17F-EN (October 2012). Later CGAM units with Symbio 800 controls use a different manual (CG-SVX063) and are not covered by this list. Type the diagnostic text shown on the DynaView Alarms screen, for example Emergency Stop or Evaporator Water Flow Lost. The TechView and LCI-C versions of the text also match.",
 "source": {
  "name": "Trane Installation, Operation, and Maintenance, Air-Cooled Scroll Chillers, Model CGAM, 20 to 130 Tons, Made in USA, CG-SVX17F-EN, October 2012",
  "url": "https://www.trane.com/getyourliterature/downLoad.aspx?OID=1669994&LON=CG-SVX17F-EN&creditjobNbr=F395026",
  "note": "Page numbers are the printed manual pages. Diagnostics chapter, pages 139 to 150."
 },
 "refrigerant": true,
 "codeNote": "Viewing diagnostics: when an active diagnostic is present, an Alarms key is added to the persistent display area of the DynaView. Pressing the ALARMS button takes you to the corresponding tab for additional information (pages 102 and 103). The diagnostic screen shows Reset Diags (page 103). Historic Diagnostics are included in the Reports menu (page 109). Diagnostic names are listed three ways in the manual: black text for TechView, blue italic text for DynaView, and orange underlined text for LCI-C. Persistence: Latching means the diagnostic must be manually reset; Nonlatching means it clears automatically. Reset Level: Local can only be reset by a local diagnostic reset; Remote can be reset by either a local or a remote reset (page 139). Immediate means immediate shutdown of the affected portion, Normal means normal shutdown, Special Mode is a limp-along mode without shutdown, and Warning is an informational note or warning (page 139).",
 "entries": [
  {
   "code": "BAS Communication Lost",
   "codes": [
    "BAS Communication Lost"
   ],
   "kind": "Special, NonLatch",
   "name": "BAS Communication Lost",
   "meaning": "Displayed on DynaView as: BAS Communication Lost. TechView text: BAS Communication Lost. LCI-C text: BAS Communication Lost.",
   "causes": [
    "Refer to the LCI-C interface for details on the LonTalk interface. The BCI-C interface contains details on the BACnet interface. Refer to setpoint arbitration to determine how setpoints and operating modes may be affected by the comm loss."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Special. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "BAS Failed to Establish Communication",
   "codes": [
    "BAS Failed to Establish Communication",
    "BAS Failed to Establish Comm"
   ],
   "kind": "Special, NonLatch",
   "name": "BAS Failed to Establish Communication",
   "meaning": "Displayed on DynaView as: BAS Failed to Establish Communication. TechView text: BAS Failed to Establish Communication. LCI-C text: BAS Failed to Establish Comm.",
   "causes": [
    "Refer to the LCI-C interface for details on the LonTalk interface. The BCI-C interface contains details on the BACnet interface. Refer to setpoint arbitration to determine how setpoints and operating modes may be affected."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Special. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: At power-up. Reset level: Remote."
  },
  {
   "code": "Check Clock",
   "codes": [
    "Check Clock"
   ],
   "kind": "Warning, Latch",
   "name": "Check Clock",
   "meaning": "Displayed on DynaView as: Check Clock. TechView text: Check Clock. LCI-C text: Check Clock.",
   "causes": [
    "The real time clock had detected loss of its oscillator at some time in the past. Check / replace battery? This diagnostic can be effectively cleared only by writing a new value to the chiller’s time clock using the TechView or DynaView’s “set chiller time” functions."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Platform. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Chilled Water Flow (Entering Water Temp)",
   "codes": [
    "Chilled Water Flow (Entering Water Temp)",
    "Chilled Wtr Flow (Ent Temp)"
   ],
   "kind": "Immediate, Latching",
   "name": "Chilled Water Flow (Entering Water Temp)",
   "meaning": "Displayed on DynaView as: Chilled Water Flow (Entering Water Temp). TechView text: Chilled Water Flow (Entering Water Temp). LCI-C text: Chilled Wtr Flow (Ent Temp).",
   "causes": [
    "The entering evaporator water temp fell below the leaving evaporator water temperature by more than 3°F for 100°F-sec while at least one compressor was running."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Any Ckt(s) Energized [No Ckt(s) Energized]. Reset level: Remote."
  },
  {
   "code": "Circuit Pumpdown Terminated",
   "codes": [
    "Circuit Pumpdown Terminated"
   ],
   "kind": "Warning, Latching",
   "name": "Circuit Pumpdown Terminated",
   "meaning": "Displayed on DynaView as: Circuit Pumpdown Terminated. TechView text: Circuit Pumpdown Terminated. LCI-C text: Circuit Pumpdown Terminated.",
   "causes": [
    "Operational Pumpdown or Service Pumpdown procedure did not terminate normally by reaching the termination pressure within the allotted time."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: Operational/ Service Pumpdown [All Except Operational and Service Pumpdown]. Reset level: Remote."
  },
  {
   "code": "Compressor Fault",
   "codes": [
    "Compressor Fault"
   ],
   "kind": "Immediate, NonLatch",
   "name": "Compressor Fault",
   "meaning": "Displayed on DynaView as: Compressor Fault. TechView text: Compressor Fault. LCI-C text: Compressor Fault.",
   "causes": [
    "The compressor fault switch input is open."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Cprsr. Severity: Immediate. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Compressor Fault Lockout",
   "codes": [
    "Compressor Fault Lockout"
   ],
   "kind": "Immediate, Latch",
   "name": "Compressor Fault Lockout",
   "meaning": "Displayed on DynaView as: Compressor Fault Lockout. TechView text: Compressor Fault Lockout. LCI-C text: Compressor Fault Lockout.",
   "causes": [
    "The compressor fault switch input remained open for more than 35 minutes. Five compressor fault diagnostics have occurred within the last 210 minutes."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Cprsr. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Emergency Stop",
   "codes": [
    "Emergency Stop"
   ],
   "kind": "Immediate, Latch",
   "name": "Emergency Stop",
   "meaning": "Displayed on DynaView as: Emergency Stop. TechView text: Emergency Stop. LCI-C text: Emergency Stop.",
   "causes": [
    "Emergency Stop input is open."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Evaporator Pump 1 Starts/Hours Modified",
   "codes": [
    "Evaporator Pump 1 Starts/Hours Modified",
    "Evap Pmp Starts/Hrs Modified"
   ],
   "kind": "Warning, NonLatch",
   "name": "Evaporator Pump 1 Starts/Hours Modified",
   "meaning": "Displayed on DynaView as: Evaporator Pump 1 Starts/Hours Modified. TechView text: Evaporator Pump 1 Starts/Hours Modified. LCI-C text: Evap Pmp Starts/Hrs Modified.",
   "causes": [
    "A counter for evaporator pump 1 starts or hours has been modified by TechView. This diagnostic is immediately and automatically cleared and thus can only be seen in the historic diagnostic list."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: NA."
  },
  {
   "code": "Evaporator Pump 2 Starts/Hours Modified",
   "codes": [
    "Evaporator Pump 2 Starts/Hours Modified",
    "Evap Pmp Starts/Hrs Modified"
   ],
   "kind": "Warning, NonLatch",
   "name": "Evaporator Pump 2 Starts/Hours Modified",
   "meaning": "Displayed on DynaView as: Evaporator Pump 2 Starts/Hours Modified. TechView text: Evaporator Pump 2 Starts/Hours Modified. LCI-C text: Evap Pmp Starts/Hrs Modified.",
   "causes": [
    "A counter for evaporator pump 2 starts or hours has been modified by TechView. This diagnostic is immediately and automatically cleared and thus can only be seen in the historic diagnostic list."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: NA."
  },
  {
   "code": "Evaporator Water Flow Lost",
   "codes": [
    "Evaporator Water Flow Lost",
    "Evap Water Flow Lost"
   ],
   "kind": "Immediate and Special Action, NonLatch",
   "name": "Evaporator Water Flow Lost",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Lost. TechView text: Evaporator Water Flow Lost. LCI-C text: Evap Water Flow Lost.",
   "causes": [
    "After the pump request was activated, water flow was established and then lost. Special action is to keep the evap pump request active in a diagnostic override mode."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Water Flow Lost – Pump 1",
   "codes": [
    "Evaporator Water Flow Lost – Pump 1",
    "Evap Water Flow Lost"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Evaporator Water Flow Lost – Pump 1",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Lost – Pump 1. TechView text: Evaporator Water Flow Lost – Pump 1. LCI-C text: Evap Water Flow Lost.",
   "causes": [
    "For dual evaporator pump configurations only. Evaporator Water Flow Lost diagnostic occurred while Pump 1 was the selected pump."
   ],
   "checks": [],
   "page": 140,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Water Flow Lost – Pump 2",
   "codes": [
    "Evaporator Water Flow Lost – Pump 2",
    "Evap Water Flow Lost"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Evaporator Water Flow Lost – Pump 2",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Lost – Pump 2. TechView text: Evaporator Water Flow Lost – Pump 2. LCI-C text: Evap Water Flow Lost.",
   "causes": [
    "For dual evaporator pump configurations only. Evaporator Water Flow Lost diagnostic occurred while Pump 2 was the selected pump."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Water Flow Lost Lockout",
   "codes": [
    "Evaporator Water Flow Lost Lockout",
    "Evap Water Flow Lost Lockout"
   ],
   "kind": "Immediate, Latch",
   "name": "Evaporator Water Flow Lost Lockout",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Lost Lockout. TechView text: Evaporator Water Flow Lost Lockout. LCI-C text: Evap Water Flow Lost Lockout.",
   "causes": [
    "Four (4) water flow loss events occurred in a moving 4 day time window. Corrective action is needed to identify and eliminate the cause."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Evaporator Water Flow Overdue",
   "codes": [
    "Evaporator Water Flow Overdue",
    "Evap Water Flow Overdue"
   ],
   "kind": "Immediate and Special Action, NonLatch",
   "name": "Evaporator Water Flow Overdue",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Overdue. TechView text: Evaporator Water Flow Overdue. LCI-C text: Evap Water Flow Overdue.",
   "causes": [
    "After the pump request was activated, the evaporator water flow overdue wait time elapsed before water flow was established. Special action is to keep the evap pump request active in a diagnostic override mode."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Water Flow Overdue – Pump 1",
   "codes": [
    "Evaporator Water Flow Overdue – Pump 1",
    "Evap Water Flow Overdue"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Evaporator Water Flow Overdue – Pump 1",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Overdue – Pump 1. TechView text: Evaporator Water Flow Overdue – Pump 1. LCI-C text: Evap Water Flow Overdue.",
   "causes": [
    "For dual evaporator pump configurations only. Evaporator Water Flow Overdue diagnostic occurred while Pump 1 was the selected pump."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Water Flow Overdue – Pump 2",
   "codes": [
    "Evaporator Water Flow Overdue – Pump 2",
    "Evap Water Flow Overdue"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Evaporator Water Flow Overdue – Pump 2",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Overdue – Pump 2. TechView text: Evaporator Water Flow Overdue – Pump 2. LCI-C text: Evap Water Flow Overdue.",
   "causes": [
    "For dual evaporator pump configurations only. Evaporator Water Flow Overdue diagnostic occurred while Pump 2 was the selected pump."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Water Flow Too Low",
   "codes": [
    "Evaporator Water Flow Too Low",
    "Evap Water Flow Too Low"
   ],
   "kind": "Immediate, Latch",
   "name": "Evaporator Water Flow Too Low",
   "meaning": "Displayed on DynaView as: Evaporator Water Flow Too Low. TechView text: Evaporator Water Flow Too Low. LCI-C text: Evap Water Flow Too Low.",
   "causes": [
    "Refrigerant side to water side heat balance indicates that water flow has dropped below allowable manufacturer limits."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Cooling Mode [Not Cooling Mode]. Reset level: Local."
  },
  {
   "code": "External Chilled/Hot Water Setpoint",
   "codes": [
    "External Chilled/Hot Water Setpoint",
    "Ext Chilled/Hot Water Setpt"
   ],
   "kind": "Warning, NonLatch",
   "name": "External Chilled/Hot Water Setpoint",
   "meaning": "Displayed on DynaView as: External Chilled/Hot Water Setpoint. TechView text: External Chilled/Hot Water Setpoint. LCI-C text: Ext Chilled/Hot Water Setpt.",
   "causes": [
    "a. Function Not “Enabled”: no diagnostics. B. “Enabled “: Out-Of-Range Low or Hi or bad LLID, set diagnostic, default CWS/HWS to next level of priority (e.g. Front Panel SetPoint). This Warning diagnostic will automatically reset if the input returns to the normal range."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "External Demand Limit Setpoint",
   "codes": [
    "External Demand Limit Setpoint",
    "External Demand Limit Setpt"
   ],
   "kind": "Warning, NonLatch",
   "name": "External Demand Limit Setpoint",
   "meaning": "Displayed on DynaView as: External Demand Limit Setpoint. TechView text: External Demand Limit Setpoint. LCI-C text: External Demand Limit Setpt.",
   "causes": [
    "a. Function Not “Enabled”: no diagnostics. B. “Enabled “: Out-Of-Range Low or Hi or bad LLID, set diagnostic, default DLS to next level of priority (e.g. Front Panel SetPoint). This Warning diagnostic will automatically reset if the input returns to the normal range."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Fan Fault",
   "codes": [
    "Fan Fault"
   ],
   "kind": "Warning, Latch",
   "name": "Fan Fault",
   "meaning": "Displayed on DynaView as: Fan Fault. TechView text: Fan Fault. LCI-C text: Fan Fault.",
   "causes": [
    "The fan deck is indicating a fault."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Fan Inverter Fault",
   "codes": [
    "Fan Inverter Fault"
   ],
   "kind": "Warning, NonLatch",
   "name": "Fan Inverter Fault",
   "meaning": "Displayed on DynaView as: Fan Inverter Fault. TechView text: Fan Inverter Fault. LCI-C text: Fan Inverter Fault.",
   "causes": [
    "The fan inverter fault input is ignored for the first 5 seconds of start up to allow variable speed drives to power up."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]All. Reset level: Local."
  },
  {
   "code": "Fault Detected: Evaporator Water Pump 1",
   "codes": [
    "Fault Detected: Evaporator Water Pump 1",
    "Fault: Evap Water Pump"
   ],
   "kind": "Normal Immediate or Warning and Special Action, NonLatch",
   "name": "Fault Detected: Evaporator Water Pump 1",
   "meaning": "Displayed on DynaView as: Fault Detected: Evaporator Water Pump 1. TechView text: Fault Detected: Evaporator Water Pump 1. LCI-C text: Fault: Evap Water Pump.",
   "causes": [
    "For systems with no evaporator pump, a single evaporator pump, or a single inverter driving dual evaporator pumps, an immediate shutdown shall be performed. For multiple pump systems, detection of a pump fault will generally cause pump control to switch to the redundant pump. For single inverter, dual pump configuration, switching to the redundant pump can only happen after the fault is cleared. For systems with no evaporator pump or a single evaporator pump, a normal shutdown shall be performed. For multiple pump systems, detection of a pump fault will generally cause pump control to switch to the redundant pump."
   ],
   "checks": [],
   "page": 141,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Normal Immediate or Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Fault Detected: Evaporator Water Pump 2",
   "codes": [
    "Fault Detected: Evaporator Water Pump 2",
    "Fault: Evap Water Pump"
   ],
   "kind": "Normal Immediate or Warning and Special Action, NonLatch",
   "name": "Fault Detected: Evaporator Water Pump 2",
   "meaning": "Displayed on DynaView as: Fault Detected: Evaporator Water Pump 2. TechView text: Fault Detected: Evaporator Water Pump 2. LCI-C text: Fault: Evap Water Pump.",
   "causes": [
    "For systems with no evaporator pump, a single evaporator pump, or a single inverter driving dual evaporator pumps, an immediate shutdown shall be performed. For multiple pump systems, detection of a pump fault will generally cause pump control to switch to the redundant pump. For single inverter, dual pump configuration, switching to the redundant pump can only happen after the fault is cleared. For systems with no evaporator pump or a single evaporator pump, a normal shutdown shall be performed. For multiple pump systems, detection of a pump fault will generally cause pump control to switch to the redundant pump."
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Normal Immediate or Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "High Compressor Pressure Differential",
   "codes": [
    "High Compressor Pressure Differential",
    "High Cprsr Press Diff"
   ],
   "kind": "Immediate, Latch",
   "name": "High Compressor Pressure Differential",
   "meaning": "Displayed on DynaView as: High Compressor Pressure Differential. TechView text: High Compressor Pressure Differential. LCI-C text: High Cprsr Press Diff.",
   "causes": [
    "Compressor involute pressure differential exceeded allowable limits."
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized or Operational Pumpdown]. Reset level: Local."
  },
  {
   "code": "High Discharge Refrigerant Pressure",
   "codes": [
    "High Discharge Refrigerant Pressure",
    "High Discharge Rfgt Press"
   ],
   "kind": "Immediate, Latch",
   "name": "High Discharge Refrigerant Pressure",
   "meaning": "Displayed on DynaView as: High Discharge Refrigerant Pressure. TechView text: High Discharge Refrigerant Pressure. LCI-C text: High Discharge Rfgt Press.",
   "causes": [
    "Discharge pressure exceeded the high pressure cutout setpoint + 100 kPa. Likely cause: failed or incorrectly set high pressure cutout switch. Prevents release of refrigerant through relief valve."
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "High Discharge Temperature",
   "codes": [
    "High Discharge Temperature"
   ],
   "kind": "Immediate, NonLatch",
   "name": "High Discharge Temperature",
   "meaning": "Displayed on DynaView as: High Discharge Temperature. TechView text: High Discharge Temperature. LCI-C text: High Discharge Temperature.",
   "causes": [
    "The discharge temperature exceeded the limits for the compressor."
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: Local."
  },
  {
   "code": "High Discharge Temperature Lockout",
   "codes": [
    "High Discharge Temperature Lockout",
    "High Discharge Temp Lockout"
   ],
   "kind": "Immediate, Latch",
   "name": "High Discharge Temperature Lockout",
   "meaning": "Displayed on DynaView as: High Discharge Temperature Lockout. TechView text: High Discharge Temperature Lockout. LCI-C text: High Discharge Temp Lockout.",
   "causes": [
    "5 high discharge temperature diagnostics occurred over 210 minutes."
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: the Reset Level cell is blank in the manual."
  },
  {
   "code": "High Evaporator Water Temperature",
   "codes": [
    "High Evaporator Water Temperature",
    "High Evap Water Temperature"
   ],
   "kind": "Info and Special Action, NonLatch",
   "name": "High Evaporator Water Temperature",
   "meaning": "Displayed on DynaView as: High Evaporator Water Temperature. TechView text: High Evaporator Water Temperature. LCI-C text: High Evap Water Temperature.",
   "causes": [
    "The leaving water temperature exceeded the high evap water temp setting (TV service menu settable – default 55.0°C (131°F)) for 15 continuous seconds. The evaporator water pump relay will be de-energized to stop the pump, but only if it is running due to one of the diagnostics listed on the left. The diagnostic will auto reset and the pump will return to normal control when the temperature falls 2.778°C (5°F) below the trip setting. The primary purpose is to stop the evaporator water pump and its associated pump heat from causing excessive water-side temperatures and water-side pressures when the unit is not running but the evap pump is on due to either Evaporator Water Flow Overdue, Evaporator Water Flow Lost, or Low Evap Water Temp – Unit Off diagnostics. This diagnostic will not auto clear solely due to the clearing of the enabling diagnostic. *at unit installation, especially reversible units, high evap water temp setting will need to be written. The value should be approximately 65.556°C (150°F) for heat pumps"
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Info and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Only effective if either 1) Evaporator Water Flow Overdue, 2) Evaporator Water Flow Lost, 3) Low Evap Water Temp: Unit Off, diagnostic is active. Reset level: Remote."
  },
  {
   "code": "High Pressure Cutout",
   "codes": [
    "High Pressure Cutout"
   ],
   "kind": "Immediate, Latch",
   "name": "High Pressure Cutout",
   "meaning": "Displayed on DynaView as: High Pressure Cutout. TechView text: High Pressure Cutout. LCI-C text: High Pressure Cutout.",
   "causes": [
    "The high pressure cutout switch recognized a high pressure."
   ],
   "checks": [],
   "page": 142,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "High Suction Refrigerant Pressure",
   "codes": [
    "High Suction Refrigerant Pressure",
    "High Suction Rfgt Press"
   ],
   "kind": "Immediate, NonLatch",
   "name": "High Suction Refrigerant Pressure",
   "meaning": "Displayed on DynaView as: High Suction Refrigerant Pressure. TechView text: High Suction Refrigerant Pressure. LCI-C text: High Suction Rfgt Press.",
   "causes": [
    "Any circuit’s suction pressure has risen above 95% of the high pressure cutout setting. The evaporator water pump relay will be de-energized to stop the pump regardless of why the pump is running. The diagnostic will auto reset and the pump will return to normal control when all circuits’ suction pressures fall below 85% of the high pressure cutout setting. The primary purpose is to stop the evaporator water pump and its associated pump heat from causing refrigerant side pressures close to the relief valve setting when the chiller is not running, such as could occur with Evaporator Water Flow Overdue, Evaporator Water Flow Lost, or Low Evap Water Temp – Unit Off diagnostics. This condition is unlikely unless a discharge isolation valve is installed and closed."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Inverted Water Temp (Heating)",
   "codes": [
    "Inverted Water Temp (Heating)",
    "Inverted Wtr Temp (Heating)"
   ],
   "kind": "Immediate, Latching",
   "name": "Inverted Water Temp (Heating)",
   "meaning": "Displayed on DynaView as: Inverted Water Temp (Heating). TechView text: Inverted Water Temp (Heating). LCI-C text: Inverted Wtr Temp (Heating).",
   "causes": [
    "The leaving evaporator water temp fell below the entering evaporator water temperature by more than 3°F for 100°F-sec. There is a 60 second ignore time after the condition to enable the diagnostic is met. During the ignore time, the temperature error is not integrated."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Unit energized and all ckts’ reversing valves in heating direction [Unit de-energized or any ckt’s reversing valve in cooling direction]. Reset level: Remote."
  },
  {
   "code": "LCI-C Software Mismatch: Use BAS Tool",
   "codes": [
    "LCI-C Software Mismatch: Use BAS Tool",
    "LCI-C Software: Use BAS Tool"
   ],
   "kind": "Warning, NonLatch",
   "name": "LCI-C Software Mismatch: Use BAS Tool",
   "meaning": "Displayed on DynaView as: LCI-C Software Mismatch: Use BAS Tool. TechView text: LCI-C Software Mismatch: Use BAS Tool. LCI-C text: LCI-C Software: Use BAS Tool.",
   "causes": [
    "LCI-C Neuron software and LCI-C IPC3 software do not match. Load new LCI-C Neuron software using LonTalk service tool."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Loss of Charge",
   "codes": [
    "Loss of Charge"
   ],
   "kind": "Immediate, Latch",
   "name": "Loss of Charge",
   "meaning": "Displayed on DynaView as: Loss of Charge. TechView text: Loss of Charge. LCI-C text: Loss of Charge.",
   "causes": [
    "This feature is active on cooling-only units, not on heat pumps (even during cooling mode). The circuit must have EXV superheat control. See algorithm specification for details."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: Local."
  },
  {
   "code": "Low Differential Refrigerant Pressure",
   "codes": [
    "Low Differential Refrigerant Pressure",
    "Low Differential Rfgt Press"
   ],
   "kind": "Normal, Latch",
   "name": "Low Differential Refrigerant Pressure",
   "meaning": "Displayed on DynaView as: Low Differential Refrigerant Pressure. TechView text: Low Differential Refrigerant Pressure. LCI-C text: Low Differential Rfgt Press.",
   "causes": [
    "The system differential pressure for the respective circuit was below 90 psid for more than 4000 psid-sec, with a 2.5 minute ignore time from the start of the circuit."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: Local."
  },
  {
   "code": "Low Discharge Saturated Temperature",
   "codes": [
    "Low Discharge Saturated Temperature",
    "Low Discharge Sat Temp"
   ],
   "kind": "Normal, Latch",
   "name": "Low Discharge Saturated Temperature",
   "meaning": "Displayed on DynaView as: Low Discharge Saturated Temperature. TechView text: Low Discharge Saturated Temperature. LCI-C text: Low Discharge Sat Temp.",
   "causes": [
    "The discharge saturated temperature for the respective circuit was below 20°C for more than 3750°C-sec, with a 10 minute ignore time from the start of the circuit. Integration starts after the ignore time is completed."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: Local."
  },
  {
   "code": "Low Evap Leaving Water Temp: Unit Off",
   "codes": [
    "Low Evap Leaving Water Temp: Unit Off",
    "Low Evap Leav Wtr Temp: Off"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Low Evap Leaving Water Temp: Unit Off",
   "meaning": "Displayed on DynaView as: Low Evap Leaving Water Temp: Unit Off. TechView text: Low Evap Leaving Water Temp: Unit Off. LCI-C text: Low Evap Leav Wtr Temp: Off.",
   "causes": [
    "The leaving chilled water temperature fell below the leaving water temp cutout setting for 30 degree F seconds while the Chiller is in the Stop mode, or in Auto mode with no compressors running. Energize Evap Water pump Relay until diagnostic auto resets, then return to normal evap pump control. Automatic reset occurs when the temp rises 2°F above the cutout setting for 30 minutes. When this diagnostic is active AND Leaving Water Temperature sensor diagnostic (loss of comm or out of range) the Evap Water pump relay shall be de-energized. If evaporator protection temperature sensors are installed, the effect is on the appropriate circuit. Else, the effect is on the chiller."
   ],
   "checks": [],
   "page": 143,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller or Circuit. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Unit in Stop Mode, or in Auto Mode and No Ckt(s) Energized [Any Ckt Energized]. Reset level: Remote."
  },
  {
   "code": "Low Evap Leaving Water Temp: Unit On",
   "codes": [
    "Low Evap Leaving Water Temp: Unit On",
    "Low Evap Leav Wtr Temp: On"
   ],
   "kind": "Immediate and Special Action, NonLatch",
   "name": "Low Evap Leaving Water Temp: Unit On",
   "meaning": "Displayed on DynaView as: Low Evap Leaving Water Temp: Unit On. TechView text: Low Evap Leaving Water Temp: Unit On. LCI-C text: Low Evap Leav Wtr Temp: On.",
   "causes": [
    "The chilled water temp. fell below the cutout setpoint for 30 degree F Seconds while a compressor was running. Automatic reset occurs when the temperature rises 2°F above the cutout setting for 2 minutes. This diagnostic shall not de-energize the Evaporator Water Pump Output. If this diagnostic is active the Low Evap Leaving Water Temp: Unit Off diagnostic shall be suppressed. If evaporator protection temperature sensors are installed, the effect is on the appropriate circuit. Else, the effect is on the chiller."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller or Circuit. Severity: Immediate and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Any Ckt[s] Energized [No Ckt(s) Energizd]. Reset level: Remote."
  },
  {
   "code": "Low Pressure Cutout",
   "codes": [
    "Low Pressure Cutout"
   ],
   "kind": "Immediate, Latch",
   "name": "Low Pressure Cutout",
   "meaning": "Displayed on DynaView as: Low Pressure Cutout. TechView text: Low Pressure Cutout. LCI-C text: Low Pressure Cutout.",
   "causes": [
    "The suction refrigerant pressure fell below the low pressure cutout trip point."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Low Refrigerant Temperature",
   "codes": [
    "Low Refrigerant Temperature"
   ],
   "kind": "Immediate, Latch",
   "name": "Low Refrigerant Temperature",
   "meaning": "Displayed on DynaView as: Low Refrigerant Temperature. TechView text: Low Refrigerant Temperature. LCI-C text: Low Refrigerant Temperature.",
   "causes": [
    "The suction saturated refrigerant temperature dropped below the Low Refrigerant Temperature Cutout Setpoint for 16.67°C-seconds (30°F-seconds)."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Circuit Energized [Service Pumpdown, Operational Pumpdown]. Reset level: Local."
  },
  {
   "code": "Low Suction Superheat",
   "codes": [
    "Low Suction Superheat"
   ],
   "kind": "Immediate, Latch",
   "name": "Low Suction Superheat",
   "meaning": "Displayed on DynaView as: Low Suction Superheat. TechView text: Low Suction Superheat. LCI-C text: Low Suction Superheat.",
   "causes": [
    "Measured suction superheat stays below 2.22°C for one continuous minute, with a 1 minute ignore time from the start of the circuit. Suction Superheat = suction temp – sat. suction temp."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: Local."
  },
  {
   "code": "MP: Could not Store Starts and Hours",
   "codes": [
    "MP: Could not Store Starts and Hours",
    "MP: Starts and Hours Failure"
   ],
   "kind": "Warning, Latch",
   "name": "MP: Could not Store Starts and Hours",
   "meaning": "Displayed on DynaView as: MP: Could not Store Starts and Hours. TechView text: MP: Could not Store Starts and Hours. LCI-C text: MP: Starts and Hours Failure.",
   "causes": [
    "MP has determined there was an error with the previous power down store. Starts and Hours may have been lost for the last 24 hours."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Platform. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "MP: Non-Volatile Block Test Error",
   "codes": [
    "MP: Non-Volatile Block Test Error",
    "MP: NV Block Test Error"
   ],
   "kind": "Warning, Latch",
   "name": "MP: Non-Volatile Block Test Error",
   "meaning": "Displayed on DynaView as: MP: Non-Volatile Block Test Error. TechView text: MP: Non-Volatile Block Test Error. LCI-C text: MP: NV Block Test Error.",
   "causes": [
    "MP has determined there was an error with a block in the Non-Volatile memory. Check settings."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Platform. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: the Reset Level cell is blank in the manual."
  },
  {
   "code": "MP: Non-Volatile Memory Reformatted",
   "codes": [
    "MP: Non-Volatile Memory Reformatted",
    "MP: NV Memory Reformatted"
   ],
   "kind": "Warning, Latch",
   "name": "MP: Non-Volatile Memory Reformatted",
   "meaning": "Displayed on DynaView as: MP: Non-Volatile Memory Reformatted. TechView text: MP: Non-Volatile Memory Reformatted. LCI-C text: MP: NV Memory Reformatted.",
   "causes": [
    "MP has determined there was an error in a sector of the Non-Volatile memory and it was reformatted. Check settings."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Platform. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "MP: Reset Has Occurred",
   "codes": [
    "MP: Reset Has Occurred"
   ],
   "kind": "Warning, NonLatch",
   "name": "MP: Reset Has Occurred",
   "meaning": "Displayed on DynaView as: MP: Reset Has Occurred. TechView text: MP: Reset Has Occurred. LCI-C text: MP: Reset Has Occurred.",
   "causes": [
    "The main processor has successfully come out of a reset and built its application. A reset may have been due to a power up, installing new software or configuration. This diagnostic is immediately and automatically cleared and thus can only be seen in the historic diagnostic list."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: NA."
  },
  {
   "code": "No Partial Heat Recovery",
   "codes": [
    "No Partial Heat Recovery"
   ],
   "kind": "Warning, NonLatch",
   "name": "No Partial Heat Recovery",
   "meaning": "Displayed on DynaView as: No Partial Heat Recovery. TechView text: No Partial Heat Recovery. LCI-C text: No Partial Heat Recovery.",
   "causes": [
    "PHR entering water temperature is greater than the discharge temperature by 1.11°C for 30 continuous minutes."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: the Reset Level cell is blank in the manual."
  },
  {
   "code": "No Total Heat Recovery",
   "codes": [
    "No Total Heat Recovery"
   ],
   "kind": "Normal Warning, NonLatch",
   "name": "No Total Heat Recovery",
   "meaning": "Displayed on DynaView as: No Total Heat Recovery. TechView text: No Total Heat Recovery. LCI-C text: No Total Heat Recovery.",
   "causes": [
    "This diagnostic is only effective if all the following requirements are met: 1) Unit is running. 2) THR Control is enabled. 3) THR entering water temperature is less than 4°C, or discharge temperature integral is greater than Discharge Temperature Integral Limit in all the energized circuits. It shall be de-activated when any one of the following requirement is met: 1) THR entering water temperature is greater than 5°C., and the discharge saturated temperature is greater than minimum discharge saturated temperature in at least one energized circuit, see Total Heat Recovery Control Algorithm specification for details. 2) THR entering water temperature is invalid (comm loss or sensor diagnostic). 3) Total Heat Recovery Control disabled. 4) No compressor energized."
   ],
   "checks": [],
   "page": 144,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Heat Recovery. Severity: Normal Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: Unit energized and THR control enabled [Unit de-energized or THR disabled]. Reset level: Remote."
  },
  {
   "code": "Phase Protection Fault",
   "codes": [
    "Phase Protection Fault"
   ],
   "kind": "Immediate, NonLatch",
   "name": "Phase Protection Fault",
   "meaning": "Displayed on DynaView as: Phase Protection Fault. TechView text: Phase Protection Fault. LCI-C text: Phase Protection Fault.",
   "causes": [
    "Phase protection module recognized a phase loss or phase reversal of the line power. Reset automatically after module recognizes good power for 30 continuous seconds."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Power Factor Correction Fault",
   "codes": [
    "Power Factor Correction Fault",
    "Pwr Factor Correction Fault"
   ],
   "kind": "Warning, Latch",
   "name": "Power Factor Correction Fault",
   "meaning": "Displayed on DynaView as: Power Factor Correction Fault. TechView text: Power Factor Correction Fault. LCI-C text: Pwr Factor Correction Fault.",
   "causes": [
    "Power Factor Correction module has signaled a fault condition."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Software Error 1001: Call Trane Service",
   "codes": [
    "Software Error 1001: Call Trane Service",
    "Software Error 1001"
   ],
   "kind": "Immediate, Latch",
   "name": "Software Error 1001: Call Trane Service",
   "meaning": "Displayed on DynaView as: Software Error 1001: Call Trane Service. TechView text: Software Error 1001: Call Trane Service. LCI-C text: Software Error 1001.",
   "causes": [
    "A software monitor has detected a condition in which there was a continuous 1 minute period of compressor operation, with no Evaporator water flow. The presence of this software error message suggests an internal software problem has been detected. The events that led up to this failure, if known, should be recorded and transmitted to Trane Controls Engineering."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): All functions. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Software Error 1002: Call Trane Service",
   "codes": [
    "Software Error 1002: Call Trane Service",
    "Software Error 1002"
   ],
   "kind": "Immediate, Latch",
   "name": "Software Error 1002: Call Trane Service",
   "meaning": "Displayed on DynaView as: Software Error 1002: Call Trane Service. TechView text: Software Error 1002: Call Trane Service. LCI-C text: Software Error 1002.",
   "causes": [
    "A software monitor has detected a condition in which there was a continuous 1 minute period of compressor operation, with a misaligned state machine. Reported if state chart misalignment occurred inferred form the Capacity Control, Circuit, or Compressor State Machines being in Stopped state or Inactive state while a compressor was operating and this condition existed for at least 1 minute. The presence of this software error message suggests an internal software problem has been detected. The events that led up to this failure, if known, should be recorded and transmitted to Trane Controls Engineering."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): All functions. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Software Error 1003: Call Trane Service",
   "codes": [
    "Software Error 1003: Call Trane Service",
    "Software Error 1003"
   ],
   "kind": "Immediate, Latch",
   "name": "Software Error 1003: Call Trane Service",
   "meaning": "Displayed on DynaView as: Software Error 1003: Call Trane Service. TechView text: Software Error 1003: Call Trane Service. LCI-C text: Software Error 1003.",
   "causes": [
    "A software monitor has detected a condition in which there was a continuous 1 minute period of compressor operation, with a misaligned state machine. Reported if state chart misalignment occurred inferred from the Capacity Control, Circuit, or Compressor State Machines remaining in the Stopping state for more than 4 minutes with operating compressors. The presence of this software error message suggests an internal software problem has been detected. The events that led up to this failure, if known, should be recorded and transmitted to Trane Controls Engineering."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): All functions. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Local."
  },
  {
   "code": "Starts/Hours Modified",
   "codes": [
    "Starts/Hours Modified"
   ],
   "kind": "Warning, NonLatch",
   "name": "Starts/Hours Modified",
   "meaning": "Displayed on DynaView as: Starts/Hours Modified. TechView text: Starts/Hours Modified. LCI-C text: Starts/Hours Modified.",
   "causes": [
    "A counter for compressor starts or hours has been modified by TechView. This diagnostic is immediately and automatically cleared and thus can only be seen in the historic diagnostic list."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Cprsr. Severity: Warning. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: NA."
  },
  {
   "code": "Suction Temperature Too High",
   "codes": [
    "Suction Temperature Too High",
    "Suction Temp Too High"
   ],
   "kind": "Immediate, Latch",
   "name": "Suction Temperature Too High",
   "meaning": "Displayed on DynaView as: Suction Temperature Too High. TechView text: Suction Temperature Too High. LCI-C text: Suction Temp Too High.",
   "causes": [
    "The suction temperature measurement is larger than the entering temperature by more than a threshold value for 5 continuous minutes. The threshold value is 3°C (5.4°F) for cooling-only units, and 5°C (9°F) for heat pumps. The entering temperature is the evaporator entering water temperature when the reversing valve is in the cooling direction, and the ambient air temperature when the reversing valve is in the heating direction. There is an ignore time of 2 minutes following circuit startup. The trip criteria is not evaluated (and time above the threshold is not counted) until the ignore time passes."
   ],
   "checks": [],
   "page": 145,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: Ckt Energized [Ckt Not Energized]. Reset level: Local."
  },
  {
   "code": "Very Low Suction Pressure – Circuit 1",
   "codes": [
    "Very Low Suction Pressure – Circuit 1",
    "Very Low Suct Press – Ckt 1"
   ],
   "kind": "Immediate, Latch",
   "name": "Very Low Suction Pressure – Circuit 1",
   "meaning": "Displayed on DynaView as: Very Low Suction Pressure – Circuit 1. TechView text: Very Low Suction Pressure – Circuit 1. LCI-C text: Very Low Suct Press – Ckt 1.",
   "causes": [
    "The circuit’s suction pressure dropped below (Low Pressure Cutout Setpoint (kPa absolute) * 0.5) regardless of whether or not compressors are running on that circuit. This diagnostic was created to prevent compressor failures due to cross-binding by forcing an entire chiller shutdown. If a given circuit is locked out, the suction pressure transducer associated with it will be excluded from causing this diagnostic."
   ],
   "checks": [],
   "page": 146,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All [circuit in manual lockout]. Reset level: Local."
  },
  {
   "code": "Very Low Suction Pressure – Circuit 2",
   "codes": [
    "Very Low Suction Pressure – Circuit 2",
    "Very Low Suct Press – Ckt 2"
   ],
   "kind": "Immediate, Latch",
   "name": "Very Low Suction Pressure – Circuit 2",
   "meaning": "Displayed on DynaView as: Very Low Suction Pressure – Circuit 2. TechView text: Very Low Suction Pressure – Circuit 2. LCI-C text: Very Low Suct Press – Ckt 2.",
   "causes": [
    "The circuit’s suction pressure dropped below (Low Pressure Cutout Setpoint (kPa absolute) * 0.5) regardless of whether or not compressors are running on that circuit. This diagnostic was created to prevent compressor failures due to crossbinding by forcing an entire chiller shutdown. If a given circuit is locked out, the suction pressure transducer associated with it will be excluded from causing this diagnostic."
   ],
   "checks": [],
   "page": 146,
   "section": "Main Processor Diagnostic, Table 79",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All [circuit in manual lockout]. Reset level: Local."
  },
  {
   "code": "Discharge Pressure Transducer",
   "codes": [
    "Discharge Pressure Transducer",
    "Discharge Pressure Xdcr"
   ],
   "kind": "Immediate, Latch",
   "name": "Discharge Pressure Transducer",
   "meaning": "Displayed on DynaView as: Discharge Pressure Transducer. TechView text: Discharge Pressure Transducer. LCI-C text: Discharge Pressure Xdcr.",
   "causes": [
    "Bad Sensor or LLID"
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Discharge Temperature Sensor",
   "codes": [
    "Discharge Temperature Sensor"
   ],
   "kind": "Immediate, Latch",
   "name": "Discharge Temperature Sensor",
   "meaning": "Displayed on DynaView as: Discharge Temperature Sensor. TechView text: Discharge Temperature Sensor. LCI-C text: Discharge Temperature Sensor.",
   "causes": [
    "Bad Sensor or LLID"
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Entering Water Temp Sensor",
   "codes": [
    "Evaporator Entering Water Temp Sensor",
    "Evap Ent Water Temp Sensor"
   ],
   "kind": "Normal, Latch",
   "name": "Evaporator Entering Water Temp Sensor",
   "meaning": "Displayed on DynaView as: Evaporator Entering Water Temp Sensor. TechView text: Evaporator Entering Water Temp Sensor. LCI-C text: Evap Ent Water Temp Sensor.",
   "causes": [
    "Bad Sensor or LLID."
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Evaporator Leaving Water Temp Sensor",
   "codes": [
    "Evaporator Leaving Water Temp Sensor",
    "Evap Leav Water Temp Sensor"
   ],
   "kind": "Normal, Latch",
   "name": "Evaporator Leaving Water Temp Sensor",
   "meaning": "Displayed on DynaView as: Evaporator Leaving Water Temp Sensor. TechView text: Evaporator Leaving Water Temp Sensor. LCI-C text: Evap Leav Water Temp Sensor.",
   "causes": [
    "Bad Sensor or LLID"
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Heat Recovery Entering Water Temp Sensor",
   "codes": [
    "Heat Recovery Entering Water Temp Sensor",
    "HR Entering Wtr Temp Sensor"
   ],
   "kind": "Warning or Normal, Latch",
   "name": "Heat Recovery Entering Water Temp Sensor",
   "meaning": "Displayed on DynaView as: Heat Recovery Entering Water Temp Sensor. TechView text: Heat Recovery Entering Water Temp Sensor. LCI-C text: HR Entering Wtr Temp Sensor.",
   "causes": [
    "Bad Sensor or LLID. Warning for Partial Heat Recovery. Normal shutdown for Total Heat Recovery."
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Heat Recovery. Severity: Warning or Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Heat Recovery Leaving Water Temp Sensor",
   "codes": [
    "Heat Recovery Leaving Water Temp Sensor",
    "HR Leaving Wtr Temp Sensor"
   ],
   "kind": "Warning, Latch",
   "name": "Heat Recovery Leaving Water Temp Sensor",
   "meaning": "Displayed on DynaView as: Heat Recovery Leaving Water Temp Sensor. TechView text: Heat Recovery Leaving Water Temp Sensor. LCI-C text: HR Leaving Wtr Temp Sensor.",
   "causes": [
    "Bad Sensor or LLID"
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Heat Recovery. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Outdoor Air Temp Sensor",
   "codes": [
    "Outdoor Air Temp Sensor"
   ],
   "kind": "Normal, Latch",
   "name": "Outdoor Air Temp Sensor",
   "meaning": "Displayed on DynaView as: Outdoor Air Temp Sensor. TechView text: Outdoor Air Temp Sensor. LCI-C text: Outdoor Air Temp Sensor.",
   "causes": [
    "Bad Sensor or LLID."
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Suction Pressure Transducer",
   "codes": [
    "Suction Pressure Transducer",
    "Suction Pressure Xdcr"
   ],
   "kind": "Immediate, Latch",
   "name": "Suction Pressure Transducer",
   "meaning": "Displayed on DynaView as: Suction Pressure Transducer. TechView text: Suction Pressure Transducer. LCI-C text: Suction Pressure Xdcr.",
   "causes": [
    "Bad Sensor or LLID"
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Suction Temperature Sensor",
   "codes": [
    "Suction Temperature Sensor"
   ],
   "kind": "Immediate, Latch",
   "name": "Suction Temperature Sensor",
   "meaning": "Displayed on DynaView as: Suction Temperature Sensor. TechView text: Suction Temperature Sensor. LCI-C text: Suction Temperature Sensor.",
   "causes": [
    "Bad Sensor or LLID"
   ],
   "checks": [],
   "page": 146,
   "section": "Sensor Failure Diagnostics, Table 80",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Anti-Freeze Heater Relay",
   "codes": [
    "Comm Loss: Anti-Freeze Heater Relay",
    "Comm: Anti-Freeze Heater Rly"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: Anti-Freeze Heater Relay",
   "meaning": "Displayed on DynaView as: Comm Loss: Anti-Freeze Heater Relay. TechView text: Comm Loss: Anti-Freeze Heater Relay. LCI-C text: Comm: Anti-Freeze Heater Rly.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Auxiliary Setpoint Command",
   "codes": [
    "Comm Loss: Auxiliary Setpoint Command",
    "Comm: Auxiliary Setpt Cmd"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: Auxiliary Setpoint Command",
   "meaning": "Displayed on DynaView as: Comm Loss: Auxiliary Setpoint Command. TechView text: Comm Loss: Auxiliary Setpoint Command. LCI-C text: Comm: Auxiliary Setpt Cmd.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Chiller shall discontinue use of the Auxiliary Setpoint and revert to the Chilled Water Setpoint based on setpoint arbitration"
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Compressor Fault Input",
   "codes": [
    "Comm Loss: Compressor Fault Input",
    "Comm: Compressor Fault Input"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Compressor Fault Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Compressor Fault Input. TechView text: Comm Loss: Compressor Fault Input. LCI-C text: Comm: Compressor Fault Input.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Cprsr. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Compressor Run Command",
   "codes": [
    "Comm Loss: Compressor Run Command",
    "Comm: Cprsr Run Command"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Compressor Run Command",
   "meaning": "Displayed on DynaView as: Comm Loss: Compressor Run Command. TechView text: Comm Loss: Compressor Run Command. LCI-C text: Comm: Cprsr Run Command.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Cprsr. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Cooling EXV",
   "codes": [
    "Comm Loss: Cooling EXV",
    "Comm: Cooling EXV"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Cooling EXV",
   "meaning": "Displayed on DynaView as: Comm Loss: Cooling EXV. TechView text: Comm Loss: Cooling EXV. LCI-C text: Comm: Cooling EXV.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Discharge Pressure Transducer",
   "codes": [
    "Comm Loss: Discharge Pressure Transducer",
    "Comm: Discharge Press Xdcr"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Discharge Pressure Transducer",
   "meaning": "Displayed on DynaView as: Comm Loss: Discharge Pressure Transducer. TechView text: Comm Loss: Discharge Pressure Transducer. LCI-C text: Comm: Discharge Press Xdcr.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Discharge Temperature Sensor",
   "codes": [
    "Comm Loss: Discharge Temperature Sensor",
    "Comm: Discharge Temp Sensor"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Discharge Temperature Sensor",
   "meaning": "Displayed on DynaView as: Comm Loss: Discharge Temperature Sensor. TechView text: Comm Loss: Discharge Temperature Sensor. LCI-C text: Comm: Discharge Temp Sensor.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Electronic Expansion Valve",
   "codes": [
    "Comm Loss: Electronic Expansion Valve",
    "Comm: EXV"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Electronic Expansion Valve",
   "meaning": "Displayed on DynaView as: Comm Loss: Electronic Expansion Valve. TechView text: Comm Loss: Electronic Expansion Valve. LCI-C text: Comm: EXV.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Emergency Stop",
   "codes": [
    "Comm Loss: Emergency Stop",
    "Comm: Emergency Stop"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Emergency Stop",
   "meaning": "Displayed on DynaView as: Comm Loss: Emergency Stop. TechView text: Comm Loss: Emergency Stop. LCI-C text: Comm: Emergency Stop.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evap Entering Water Temp",
   "codes": [
    "Comm Loss: Evap Entering Water Temp",
    "Comm: Evap Ent Water Temp"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evap Entering Water Temp",
   "meaning": "Displayed on DynaView as: Comm Loss: Evap Entering Water Temp. TechView text: Comm Loss: Evap Entering Water Temp. LCI-C text: Comm: Evap Ent Water Temp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evap Leaving Water Temp",
   "codes": [
    "Comm Loss: Evap Leaving Water Temp",
    "Comm: Evap Leav Water Temp"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evap Leaving Water Temp",
   "meaning": "Displayed on DynaView as: Comm Loss: Evap Leaving Water Temp. TechView text: Comm Loss: Evap Leaving Water Temp. LCI-C text: Comm: Evap Leav Water Temp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evap Pump Inverter 1 Fault Input",
   "codes": [
    "Comm Loss: Evap Pump Inverter 1 Fault Input",
    "Comm Loss: Evap Pump Inv 1 Fault Input",
    "Comm: Evap Pmp Inv 1 Flt Inp"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evap Pump Inverter 1 Fault Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Evap Pump Inv 1 Fault Input. TechView text: Comm Loss: Evap Pump Inverter 1 Fault Input. LCI-C text: Comm: Evap Pmp Inv 1 Flt Inp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evap Pump Inverter 1 Frequency Feedback",
   "codes": [
    "Comm Loss: Evap Pump Inverter 1 Frequency Feedback",
    "Comm Loss: Evap Pump Inv 1 Freq Feedback",
    "Comm: Evap Pmp Inv 1 Freq"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evap Pump Inverter 1 Frequency Feedback",
   "meaning": "Displayed on DynaView as: Comm Loss: Evap Pump Inv 1 Freq Feedback. TechView text: Comm Loss: Evap Pump Inverter 1 Frequency Feedback. LCI-C text: Comm: Evap Pmp Inv 1 Freq.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evap Pump Inverter 1 Run Command",
   "codes": [
    "Comm Loss: Evap Pump Inverter 1 Run Command",
    "Comm Loss: Evap Pump Inverter 1 Run Cmd",
    "Comm: Evap Pmp Inv 1 Run Cmd"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evap Pump Inverter 1 Run Command",
   "meaning": "Displayed on DynaView as: Comm Loss: Evap Pump Inverter 1 Run Cmd. TechView text: Comm Loss: Evap Pump Inverter 1 Run Command. LCI-C text: Comm: Evap Pmp Inv 1 Run Cmd.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 147,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evaporator Pump 1 Fault Input",
   "codes": [
    "Comm Loss: Evaporator Pump 1 Fault Input",
    "Comm: Evap Pump Fault Input"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evaporator Pump 1 Fault Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Evaporator Pump 1 Fault Input. TechView text: Comm Loss: Evaporator Pump 1 Fault Input. LCI-C text: Comm: Evap Pump Fault Input.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evaporator Pump 2 Fault Input",
   "codes": [
    "Comm Loss: Evaporator Pump 2 Fault Input",
    "Comm: Evap Pump Fault Input"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evaporator Pump 2 Fault Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Evaporator Pump 2 Fault Input. TechView text: Comm Loss: Evaporator Pump 2 Fault Input. LCI-C text: Comm: Evap Pump Fault Input.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evaporator Water Flow Switch",
   "codes": [
    "Comm Loss: Evaporator Water Flow Switch",
    "Comm: Evap Water Flow Sw"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Evaporator Water Flow Switch",
   "meaning": "Displayed on DynaView as: Comm Loss: Evaporator Water Flow Switch. TechView text: Comm Loss: Evaporator Water Flow Switch. LCI-C text: Comm: Evap Water Flow Sw.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evaporator Water Pump 1 Relay",
   "codes": [
    "Comm Loss: Evaporator Water Pump 1 Relay",
    "Comm: Evap Water Pump Relay"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evaporator Water Pump 1 Relay",
   "meaning": "Displayed on DynaView as: Comm Loss: Evaporator Water Pump 1 Relay. TechView text: Comm Loss: Evaporator Water Pump 1 Relay. LCI-C text: Comm: Evap Water Pump Relay.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Evaporator Water Pump 2 Relay",
   "codes": [
    "Comm Loss: Evaporator Water Pump 2 Relay",
    "Comm: Evap Water Pump Relay"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Evaporator Water Pump 2 Relay",
   "meaning": "Displayed on DynaView as: Comm Loss: Evaporator Water Pump 2 Relay. TechView text: Comm Loss: Evaporator Water Pump 2 Relay. LCI-C text: Comm: Evap Water Pump Relay.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Ext Chilled/Hot Wtr Setpoint",
   "codes": [
    "Comm Loss: Ext Chilled/Hot Wtr Setpoint",
    "Comm: Ext Chil/Hot Wtr Setpt"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: Ext Chilled/Hot Wtr Setpoint",
   "meaning": "Displayed on DynaView as: Comm Loss: Ext Chilled/Hot Wtr Setpoint. TechView text: Comm Loss: Ext Chilled/Hot Wtr Setpoint. LCI-C text: Comm: Ext Chil/Hot Wtr Setpt.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Chiller shall discontinue use of the External Chilled/Hot Water Setpoint source and revert to the next higher priority for setpoint arbitration"
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Ext Demand Limit Setpoint",
   "codes": [
    "Comm Loss: Ext Demand Limit Setpoint",
    "Comm: Ext Demand Limit Setpt"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: Ext Demand Limit Setpoint",
   "meaning": "Displayed on DynaView as: Comm Loss: Ext Demand Limit Setpoint. TechView text: Comm Loss: Ext Demand Limit Setpoint. LCI-C text: Comm: Ext Demand Limit Setpt.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Chiller shall discontinue use of the External Demand Limit Setpoint source and revert to the next higher priority for setpoint arbitration"
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: External Auto/Stop",
   "codes": [
    "Comm Loss: External Auto/Stop",
    "Comm: External Auto/Stop"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: External Auto/Stop",
   "meaning": "Displayed on DynaView as: Comm Loss: External Auto/Stop. TechView text: Comm Loss: External Auto/Stop. LCI-C text: Comm: External Auto/Stop.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: External Heat Recovery Input",
   "codes": [
    "Comm Loss: External Heat Recovery Input",
    "Comm: Ext Heat Recovery Inp"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: External Heat Recovery Input",
   "meaning": "Displayed on DynaView as: Comm Loss: External Heat Recovery Input. TechView text: Comm Loss: External Heat Recovery Input. LCI-C text: Comm: Ext Heat Recovery Inp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. External input is excluded from arbitration logic per standard arbitration rules."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Heat Recovery. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: External Ice Building Control Input",
   "codes": [
    "Comm Loss: External Ice Building Control Input",
    "Comm Loss: Ext Ice Building Ctrl Input",
    "Comm: Ext Ice Building Ctrl"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: External Ice Building Control Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Ext Ice Building Ctrl Input. TechView text: Comm Loss: External Ice Building Control Input. LCI-C text: Comm: Ext Ice Building Ctrl.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Chiller shall revert to normal (non-ice building) mode regardless of last state."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: External Night Noise Setback Input",
   "codes": [
    "Comm Loss: External Night Noise Setback Input",
    "Comm Loss: Ext Night Noise Setback Input",
    "Comm: Ext Night Noise Inp"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: External Night Noise Setback Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Ext Night Noise Setback Input. TechView text: Comm Loss: External Night Noise Setback Input. LCI-C text: Comm: Ext Night Noise Inp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. External input is excluded from arbitration logic per standard arbitration rules."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Fan Control Relays",
   "codes": [
    "Comm Loss: Fan Control Relays",
    "Comm: Fan Control Relays"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Fan Control Relays",
   "meaning": "Displayed on DynaView as: Comm Loss: Fan Control Relays. TechView text: Comm Loss: Fan Control Relays. LCI-C text: Comm: Fan Control Relays.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Fan Fault",
   "codes": [
    "Comm Loss: Fan Fault",
    "Comm: Fan Fault"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Fan Fault",
   "meaning": "Displayed on DynaView as: Comm Loss: Fan Fault. TechView text: Comm Loss: Fan Fault. LCI-C text: Comm: Fan Fault.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Fan Inverter Fault",
   "codes": [
    "Comm Loss: Fan Inverter Fault",
    "Comm: Fan Inverter Fault"
   ],
   "kind": "Warning and Special Action, Latch",
   "name": "Comm Loss: Fan Inverter Fault",
   "meaning": "Displayed on DynaView as: Comm Loss: Fan Inverter Fault. TechView text: Comm Loss: Fan Inverter Fault. LCI-C text: Comm: Fan Inverter Fault.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Revert to fixed-speed fan algorithm using remaining fans."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Warning and Special Action. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Fan Inverter Speed Command",
   "codes": [
    "Comm Loss: Fan Inverter Speed Command",
    "Comm: Fan Inverter Speed Cmd"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Comm Loss: Fan Inverter Speed Command",
   "meaning": "Displayed on DynaView as: Comm Loss: Fan Inverter Speed Command. TechView text: Comm Loss: Fan Inverter Speed Command. LCI-C text: Comm: Fan Inverter Speed Cmd.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Revert to fixed-speed fan algorithm using remaining fans."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Heat Recovery Entering Water Temperature Sensor",
   "codes": [
    "Comm Loss: Heat Recovery Entering Water Temperature Sensor",
    "Comm Loss: HR Entering Water Temperature",
    "Comm: HR Entering Water Temp"
   ],
   "kind": "Warning or Normal, Latch",
   "name": "Comm Loss: Heat Recovery Entering Water Temperature Sensor",
   "meaning": "Displayed on DynaView as: Comm Loss: HR Entering Water Temperature. TechView text: Comm Loss: Heat Recovery Entering Water Temperature Sensor. LCI-C text: Comm: HR Entering Water Temp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Warning for Partial Heat Recovery. Normal shutdown for Total Heat Recovery."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Heat Recovery. Severity: Warning or Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Heat Recovery Leaving Water Temperature Sensor",
   "codes": [
    "Comm Loss: Heat Recovery Leaving Water Temperature Sensor",
    "Comm Loss: HR Leaving Water Temperature",
    "Comm: HR Leaving Water Temp"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Heat Recovery Leaving Water Temperature Sensor",
   "meaning": "Displayed on DynaView as: Comm Loss: HR Leaving Water Temperature. TechView text: Comm Loss: Heat Recovery Leaving Water Temperature Sensor. LCI-C text: Comm: HR Leaving Water Temp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Heat Recovery. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Heat Recovery Three Way Valve",
   "codes": [
    "Comm Loss: Heat Recovery Three Way Valve",
    "Comm: HR Three Way Valve"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Heat Recovery Three Way Valve",
   "meaning": "Displayed on DynaView as: Comm Loss: Heat Recovery Three Way Valve. TechView text: Comm Loss: Heat Recovery Three Way Valve. LCI-C text: Comm: HR Three Way Valve.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Heat Recovery. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Heat/Cool Switch",
   "codes": [
    "Comm Loss: Heat/Cool Switch",
    "Comm: Heat/Cool Switch"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Heat/Cool Switch",
   "meaning": "Displayed on DynaView as: Comm Loss: Heat/Cool Switch. TechView text: Comm Loss: Heat/Cool Switch. LCI-C text: Comm: Heat/Cool Switch.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 148,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Heating EXV",
   "codes": [
    "Comm Loss: Heating EXV",
    "Comm: Heating EXV"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Heating EXV",
   "meaning": "Displayed on DynaView as: Comm Loss: Heating EXV. TechView text: Comm Loss: Heating EXV. LCI-C text: Comm: Heating EXV.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: High Pressure Cutout Switch",
   "codes": [
    "Comm Loss: High Pressure Cutout Switch",
    "Comm: High Press Cutout Sw"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: High Pressure Cutout Switch",
   "meaning": "Displayed on DynaView as: Comm Loss: High Pressure Cutout Switch. TechView text: Comm Loss: High Pressure Cutout Switch. LCI-C text: Comm: High Press Cutout Sw.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Local BAS Interface",
   "codes": [
    "Comm Loss: Local BAS Interface",
    "Comm: Local BAS Interface"
   ],
   "kind": "Warning and Special Action, NonLatch",
   "name": "Comm Loss: Local BAS Interface",
   "meaning": "Displayed on DynaView as: Comm Loss: Local BAS Interface. TechView text: Comm Loss: Local BAS Interface. LCI-C text: Comm: Local BAS Interface.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period. Use the last values sent from BAS."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning and Special Action. Persistence: Nonlatching (clears automatically or is reset automatically). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Night Noise Setback Relay",
   "codes": [
    "Comm Loss: Night Noise Setback Relay",
    "Comm: Night Noise Setbk Rly"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Night Noise Setback Relay",
   "meaning": "Displayed on DynaView as: Comm Loss: Night Noise Setback Relay. TechView text: Comm Loss: Night Noise Setback Relay. LCI-C text: Comm: Night Noise Setbk Rly.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Op Status Programmable Relays",
   "codes": [
    "Comm Loss: Op Status Programmable Relays",
    "Comm: Op Status Relays"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Op Status Programmable Relays",
   "meaning": "Displayed on DynaView as: Comm Loss: Op Status Programmable Relays. TechView text: Comm Loss: Op Status Programmable Relays. LCI-C text: Comm: Op Status Relays.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Outdoor Air Temperature",
   "codes": [
    "Comm Loss: Outdoor Air Temperature",
    "Comm: Outdoor Air Temp"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Outdoor Air Temperature",
   "meaning": "Displayed on DynaView as: Comm Loss: Outdoor Air Temperature. TechView text: Comm Loss: Outdoor Air Temperature. LCI-C text: Comm: Outdoor Air Temp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Percent Capacity Output",
   "codes": [
    "Comm Loss: Percent Capacity Output",
    "Comm: Percent Capacity Out"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Percent Capacity Output",
   "meaning": "Displayed on DynaView as: Comm Loss: Percent Capacity Output. TechView text: Comm Loss: Percent Capacity Output. LCI-C text: Comm: Percent Capacity Out.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Phase Protection Fault Input",
   "codes": [
    "Comm Loss: Phase Protection Fault Input",
    "Comm: Phase Protect Flt Inp"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Phase Protection Fault Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Phase Protection Fault Input. TechView text: Comm Loss: Phase Protection Fault Input. LCI-C text: Comm: Phase Protect Flt Inp.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Power Factor Correction Fault Input",
   "codes": [
    "Comm Loss: Power Factor Correction Fault Input",
    "Comm Loss: Power Factor Correction Fault",
    "Comm: Pwr Fac Correction Flt"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Power Factor Correction Fault Input",
   "meaning": "Displayed on DynaView as: Comm Loss: Power Factor Correction Fault. TechView text: Comm Loss: Power Factor Correction Fault Input. LCI-C text: Comm: Pwr Fac Correction Flt.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Receiver Fill Valve Relay",
   "codes": [
    "Comm Loss: Receiver Fill Valve Relay",
    "Comm: Receiver Fill Vlv Rly"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Receiver Fill Valve Relay",
   "meaning": "Displayed on DynaView as: Comm Loss: Receiver Fill Valve Relay. TechView text: Comm Loss: Receiver Fill Valve Relay. LCI-C text: Comm: Receiver Fill Vlv Rly.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Reversing Valve",
   "codes": [
    "Comm Loss: Reversing Valve",
    "Comm: Reversing Valve"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Reversing Valve",
   "meaning": "Displayed on DynaView as: Comm Loss: Reversing Valve. TechView text: Comm Loss: Reversing Valve. LCI-C text: Comm: Reversing Valve.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 sec period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Subcooler Shutoff Valve Relay",
   "codes": [
    "Comm Loss: Subcooler Shutoff Valve Relay",
    "Comm: Subcooler Shut Vlv Rly"
   ],
   "kind": "Normal, Latch",
   "name": "Comm Loss: Subcooler Shutoff Valve Relay",
   "meaning": "Displayed on DynaView as: Comm Loss: Subcooler Shutoff Valve Relay. TechView text: Comm Loss: Subcooler Shutoff Valve Relay. LCI-C text: Comm: Subcooler Shut Vlv Rly.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 sec period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Normal. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Suction Pressure Transducer",
   "codes": [
    "Comm Loss: Suction Pressure Transducer",
    "Comm: Suction Pressure Xdcr"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Suction Pressure Transducer",
   "meaning": "Displayed on DynaView as: Comm Loss: Suction Pressure Transducer. TechView text: Comm Loss: Suction Pressure Transducer. LCI-C text: Comm: Suction Pressure Xdcr.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Suction Temperature",
   "codes": [
    "Comm Loss: Suction Temperature",
    "Comm: Suction Temperature"
   ],
   "kind": "Immediate, Latch",
   "name": "Comm Loss: Suction Temperature",
   "meaning": "Displayed on DynaView as: Comm Loss: Suction Temperature. TechView text: Comm Loss: Suction Temperature. LCI-C text: Comm: Suction Temperature.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Circuit. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Supplemental Heat Relay 1",
   "codes": [
    "Comm Loss: Supplemental Heat Relay 1",
    "Comm: Supplmntl Heat Rly 1"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Supplemental Heat Relay 1",
   "meaning": "Displayed on DynaView as: Comm Loss: Supplemental Heat Relay 1. TechView text: Comm Loss: Supplemental Heat Relay 1. LCI-C text: Comm: Supplmntl Heat Rly 1.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID for relay 1 has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Supplemental Heat Relay 2",
   "codes": [
    "Comm Loss: Supplemental Heat Relay 2",
    "Comm: Supplmntl Heat Rly 2"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Supplemental Heat Relay 2",
   "meaning": "Displayed on DynaView as: Comm Loss: Supplemental Heat Relay 2. TechView text: Comm Loss: Supplemental Heat Relay 2. LCI-C text: Comm: Supplmntl Heat Rly 2.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID for relay 2 has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Supplemental Heat Relay 3",
   "codes": [
    "Comm Loss: Supplemental Heat Relay 3",
    "Comm: Supplmntl Heat Rly 3"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Supplemental Heat Relay 3",
   "meaning": "Displayed on DynaView as: Comm Loss: Supplemental Heat Relay 3. TechView text: Comm Loss: Supplemental Heat Relay 3. LCI-C text: Comm: Supplmntl Heat Rly 3.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID for relay 3 has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Comm Loss: Supplemental Heat Relay 4",
   "codes": [
    "Comm Loss: Supplemental Heat Relay 4",
    "Comm: Supplmntl Heat Rly 4"
   ],
   "kind": "Warning, Latch",
   "name": "Comm Loss: Supplemental Heat Relay 4",
   "meaning": "Displayed on DynaView as: Comm Loss: Supplemental Heat Relay 4. TechView text: Comm Loss: Supplemental Heat Relay 4. LCI-C text: Comm: Supplmntl Heat Rly 4.",
   "causes": [
    "Continual loss of communication between the MP and the Functional ID for relay 4 has occurred for a 35-40 second period."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Warning. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "Excessive Loss of Comm",
   "codes": [
    "Excessive Loss of Comm"
   ],
   "kind": "Immediate, Latch",
   "name": "Excessive Loss of Comm",
   "meaning": "Displayed on DynaView as: Excessive Loss of Comm. TechView text: Excessive Loss of Comm. LCI-C text: Excessive Loss of Comm.",
   "causes": [
    "Loss of comm with 10 or more of the LLIDs configured for the system has been detected. This diagnostic will suppress the callout of all subsequent comm loss diagnostics. Check power supply(s) and power disconnects – troubleshoot LLID bus using TechView."
   ],
   "checks": [],
   "page": 149,
   "section": "Communication Diagnostics, Table 81",
   "note": "Target (Affects): Chiller. Severity: Immediate. Persistence: Latching (manual reset). Active modes [inactive modes]: All. Reset level: Remote."
  },
  {
   "code": "A Valid Configuration is Present",
   "codes": [
    "A Valid Configuration is Present"
   ],
   "kind": "Boot message",
   "name": "A Valid Configuration is Present",
   "meaning": "DynaView display: A Valid Configuration is Present.",
   "causes": [
    "A valid configuration is present in the MP’s nonvolatile memory. The configuration is a set of variables and settings that define the physical makeup of this particular chiller. These include: number/airflow,/and type of fans, number/ and size of compressors, special features, characteristics, and control options. Temporary display of this screen is part of the normal power up sequence."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "App Present. Running",
   "codes": [
    "App Present. Running / Selftest.… / Selftest Passed",
    "App Present. Running"
   ],
   "kind": "Boot message",
   "name": "App Present. Running / Selftest.… / Selftest Passed",
   "meaning": "DynaView display: App Present. Running / Selftest.… / Selftest Passed.",
   "causes": [
    "An application has been detected in the Main Processor’s nonvolatile memory and the boot code is proceeding to run a check on its entirety. 8 seconds later, the boot code had completed and passed the (CRC) test. Temporary display of this screen is part of the normal power up sequence."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "App Present. Running Selftest",
   "codes": [
    "App Present. Running Selftest / Err3: CRC Failure",
    "App Present. Running Selftest",
    "Err3: CRC Failure"
   ],
   "kind": "Boot message",
   "name": "App Present. Running Selftest / Err3: CRC Failure",
   "meaning": "DynaView display: App Present. Running Selftest / Err3: CRC Failure.",
   "causes": [
    "An application has been detected in Main Processor’s nonvolatile memory and the boot code is proceeding to run a check on its entirety. A few seconds later, the boot code had completed but failed the (CRC) test. Connect a TechView Service Tool to the MP’s serial port, provide chiller model number (configuration information) and download the configuration if prompted by TechView. Then proceed to download the most recent RTAC application or specific version as recommended by Technical Service. Note that this error display may also occur during the programming process, if the MP never had a valid application any time prior to the download. If problem persists, replace MP."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Boot Software Part Numbers",
   "codes": [
    "Boot Software Part Numbers",
    "6200-0318",
    "6200-0319"
   ],
   "kind": "Boot message",
   "name": "Boot Software Part Numbers: / LS Flash --> 6200-0318-XX / MS Flash --> 6200-0319-XX",
   "meaning": "DynaView display: Boot Software Part Numbers: / LS Flash --> 6200-0318-XX / MS Flash --> 6200-0319-XX.",
   "causes": [
    "The “boot code” is the portion of the code that is resident in all MPs regardless of what application code (if any) is loaded. Its main function is to run power up tests and provide a means for downloading application code via the MP’s serial connection. The Part numbers for the code are displayed in the lower left hand corner of the DynaView during the early portion of the power up sequence and during special programming and converter modes. See below. For the EasyView, the extension of the boot code part number is displayed for approximately 3 immediately following power up. This is normal, but you should provide this information when contacting Technical Service about power up problems."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Converter Mode",
   "codes": [
    "Converter Mode"
   ],
   "kind": "Boot message",
   "name": "Converter Mode",
   "meaning": "DynaView display: Converter Mode.",
   "causes": [
    "A command was received from the Service Tool (Tech View) to stop the running application and run in the “converter mode”. In this mode the MP acts as a simple gateway and allows the TechView service computer to talk to all the LLIDS on the IPC3 bus."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err2: RAM Addr Test #1 Failure",
   "codes": [
    "Err2: RAM Addr Test #1 Failure"
   ],
   "kind": "Boot message",
   "name": "Err2: RAM Addr Test #1 Failure",
   "meaning": "DynaView display: Err2: RAM Addr Test #1 Failure.",
   "causes": [
    "There were RAM errors detected in RAM Address Test #1. Recycle power, if error persists, replace MP."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err2: RAM Addr Test #2 Failure",
   "codes": [
    "Err2: RAM Addr Test #2 Failure"
   ],
   "kind": "Boot message",
   "name": "Err2: RAM Addr Test #2 Failure",
   "meaning": "DynaView display: Err2: RAM Addr Test #2 Failure.",
   "causes": [
    "There were RAM errors detected in RAM Address Test #2. Recycle power, if the error persists, replace MP."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err2: RAM Pattern 1 Failure",
   "codes": [
    "Err2: RAM Pattern 1 Failure"
   ],
   "kind": "Boot message",
   "name": "Err2: RAM Pattern 1 Failure",
   "meaning": "DynaView display: Err2: RAM Pattern 1 Failure.",
   "causes": [
    "There were RAM errors detected in RAM Test Pattern #1. Recycle power, if the error persists, replace MP."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err2: RAM Pattern 2 Failure",
   "codes": [
    "Err2: RAM Pattern 2 Failure"
   ],
   "kind": "Boot message",
   "name": "Err2: RAM Pattern 2 Failure",
   "meaning": "DynaView display: Err2: RAM Pattern 2 Failure.",
   "causes": [
    "There were RAM errors detected in RAM Test Pattern #2. Recycle power, if the error persists, replace MP."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err4: UnHandled Interrupt",
   "codes": [
    "Err4: UnHandled Interrupt / Restart Timer: / [3 sec countdown timer]",
    "Err4: UnHandled Interrupt"
   ],
   "kind": "Boot message",
   "name": "Err4: UnHandled Interrupt / Restart Timer: / [3 sec countdown timer]",
   "meaning": "DynaView display: Err4: UnHandled Interrupt / Restart Timer: / [3 sec countdown timer].",
   "causes": [
    "An unhandled interrupt has occurred while running the application code. This event will normally cause a safe shutdown of the entire chiller. Once the countdown timer reaches 0, the processor will reset, clear diagnostics, and attempt to restart the application and allow a normal restart of chiller as appropriate. This condition might occur due to a severe electro-magnetic transient such as can be caused by a near lightening strike. Such events should be rare or isolated and if no damage results to the CH.530 control system, the Chiller will experience a shutdown and restart. If this occurs more persistently it may be due to an MP hardware problem. Try replacing the MP. If replacement of the MP proves ineffective, the problem may be a result of extremely high radiated or conducted EMI. Contact Technical Service. If this screen occurs immediately after a software download, attempt to reload both the configuration and the application. Failing this, contact Technical Service."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err5: Operating System Error",
   "codes": [
    "Err5: Operating System Error / Restart Timer: / [3 sec countdown timer]",
    "Err5: Operating System Error"
   ],
   "kind": "Boot message",
   "name": "Err5: Operating System Error / Restart Timer: / [3 sec countdown timer]",
   "meaning": "DynaView display: Err5: Operating System Error / Restart Timer: / [3 sec countdown timer].",
   "causes": [
    "An Operating System error has occurred while running the application code. This event will normally cause a safe shutdown of the entire chiller. Once the countdown timer reaches 0, the processor will reset, clear diagnostics, and attempt to restart the application and allow a normal restart of chiller as appropriate. See Err 4 above"
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err6: Watch Dog Timer Error",
   "codes": [
    "Err6: Watch Dog Timer Error / Restart Timer: / [3 sec countdown timer]",
    "Err6: Watch Dog Timer Error"
   ],
   "kind": "Boot message",
   "name": "Err6: Watch Dog Timer Error / Restart Timer: / [3 sec countdown timer]",
   "meaning": "DynaView display: Err6: Watch Dog Timer Error / Restart Timer: / [3 sec countdown timer].",
   "causes": [
    "A Watch Dog Timer Error has occurred while running the application code. This event will normally cause a safe shutdown of the entire chiller. Once the countdown timer reaches 0, the processor will reset, clear diagnostics, and attempt to restart the application allowing a normal restart of chiller as appropriate."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err7: Unknown Error",
   "codes": [
    "Err7: Unknown Error / Restart Timer: / [3 sec countdown timer]",
    "Err7: Unknown Error"
   ],
   "kind": "Boot message",
   "name": "Err7: Unknown Error / Restart Timer: / [3 sec countdown timer]",
   "meaning": "DynaView display: Err7: Unknown Error / Restart Timer: / [3 sec countdown timer].",
   "causes": [
    "An unknown Error has occurred while running the application code. This event will normally cause a safe shutdown of the entire chiller. Once the countdown timer reaches 0, the processor will reset, clear diagnostics, and attempt to restart the application allowing a normal restart of chiller as appropriate"
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Err8: Held in Boot by User Key",
   "codes": [
    "Err8: Held in Boot by User Key / Press / [3 sec countdown timer]",
    "Err8: Held in Boot by User Key"
   ],
   "kind": "Boot message",
   "name": "Err8: Held in Boot by User Key / Press / [3 sec countdown timer]",
   "meaning": "DynaView display: Err8: Held in Boot by User Key / Press / [3 sec countdown timer].",
   "causes": [
    "A touch was detected during boot indicating the user wanted to stay in boot mode. This mode can be used to recover from a fatal software error in the application code. Cycle power on the MP to clear this error if it was unintentional."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "MP Application Memory CRC",
   "codes": [
    "MP Application Memory CRC / Error",
    "MP Application Memory CRC"
   ],
   "kind": "Boot message",
   "name": "MP Application Memory CRC / Error",
   "meaning": "DynaView display: MP Application Memory CRC / Error.",
   "causes": [
    "App software inside the MP failed its own checksum test. Possible causes: application software in the MP is not complete – software download to the MP was not completed successfully - or MP hardware problem. Note: User should attempt to reprogram the MP if this diagnostic occurs."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "MP: Invalid Configuration",
   "codes": [
    "MP: Invalid Configuration"
   ],
   "kind": "Boot message",
   "name": "MP: Invalid Configuration",
   "meaning": "DynaView display: MP: Invalid Configuration.",
   "causes": [
    "MP has an invalid configuration based on the current software installed"
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "No Application Present",
   "codes": [
    "No Application Present / Please Load Application...",
    "No Application Present"
   ],
   "kind": "Boot message",
   "name": "No Application Present / Please Load Application...",
   "meaning": "DynaView display: No Application Present / Please Load Application....",
   "causes": [
    "No Main Processor Application is present – There are no RAM Test Errors. Connect a TechView Service Tool to the MP’s serial port, provide chiller model number (configuration information) and download the configuration if prompted by TechView. Then proceed to download the most recent application or specific version as recommended by Technical Service."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  },
  {
   "code": "Programming Mode",
   "codes": [
    "Programming Mode"
   ],
   "kind": "Boot message",
   "name": "Programming Mode",
   "meaning": "DynaView display: Programming Mode.",
   "causes": [
    "A command was received by the MP from the Tech View Service Tool and the MP is in the process of first erasing and then writing the program code to its internal Flash (nonvolatile) Memory. Note that if the MP never had a prior application already in memory, the error code “Err3”will be displayed instead of this, during the programming download process."
   ],
   "checks": [],
   "page": 150,
   "section": "Main Processor - Boot Messages and Diagnostics"
  }
 ]
});
})(typeof window !== "undefined" ? window : globalThis);
