(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// Daikin Rebel Applied packaged rooftop, IM 1384-3 (May 2026): Preparing Unit for Operation, Start-Up Checks and Tests, Tubular Gas Heater operations and burner adjustment.
// Controls: MicroTech Unit Controller for Rebel Applied Rooftop Systems, OM 1373-2 (April 2026).
root.STARTUP_LISTS.push({
 "id": "daikin-rebel-applied",
 "faultList": "daikin-rebel-applied",
 "brand": "Daikin",
 "family": "Rebel Applied packaged rooftop (DPSA, DHSA, DAHA, 20 to 160 tons), MicroTech unit controller",
 "label": "Daikin Rebel Applied",
 "modelPrefixes": [
  "DPSA",
  "DHSA",
  "DAHA"
 ],
 "modelNote": "Daikin Applied Rebel Applied packaged rooftop systems, heating and cooling, models DPSA, DAHA, DHSA, 20 to 160 tons, R-32. Written from the unit Installation, Operation, & Maintenance manual (Preparing Unit for Operation, Start-Up Checks and Tests, Tubular Gas Heater) and the MicroTech unit controller Operation Manual OM 1373-2. Rebel DPS uses a different manual and is listed separately.",
 "source": {
  "name": "Daikin Applied Rebel Applied Packaged Rooftop, Heating and Cooling, R-32, Models DPSA, DAHA, DHSA, 20 to 160 Tons, Installation, Operation, & Maintenance, IM 1384-3, May 2026",
  "url": "https://tahoeweb.daikinapplied.com/api/general/DownloadDocumentByName/media/IM%201384-3.pdf/",
  "note": "Official Daikin Applied IOM manuals page PDF (listed as Rebel Applied 20-160 Tons (R32) - IM 1384-3). Controls reference: MicroTech Unit Controller for Rebel Applied Rooftop Systems, Operation Manual OM 1373-2, April 2026. Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "sections": [
  {
   "title": "Preparing Unit for Operation",
   "items": [
    {
     "t": "Supply and Exhaust Fan Shipping Bracket Removal: Supply and exhaust fans are shipped with brackets that must be removed prior to start up. See Figure 160.",
     "page": 76,
     "pageLabel": "76"
    },
    {
     "t": "Compressor Start: Unit is shipped with stiffening brackets attached to all compressor feet to avoid unwanted vibration during transit. These must be removed after unit is set in final position and prior to start up.",
     "page": 76,
     "pageLabel": "76",
     "notes": [
      "NOTICE: This unit’s compressors are pre-charged with oil from the factory. If compressor oil is seen leaking from any components, contact Daikin Applied’s Technical Response Center."
     ]
    },
    {
     "t": "Fan Prestarting Checks: Check all fasteners and set screws for tightness. This is especially important for bearing set screws.",
     "page": 85,
     "pageLabel": "85"
    },
    {
     "t": "The propeller should rotate freely and not rub on the fan panel venturi. Rotation direction of the propeller should be checked by momentarily turning the unit on. Rotation should be in the same direction as the rotation decal affixed to the unit or as shown in Figure 167 on page 84. For three-phase installations, fan rotation can be reversed by simply interchanging any two of the three electrical leads.",
     "page": 85,
     "pageLabel": "85"
    }
   ]
  },
  {
   "title": "Start-Up, Checks, and Tests: Before Start-up",
   "items": [
    {
     "t": "All units complete an end-of-line operation test at the factory to promote proper operation in the field. Nevertheless, the following check, test, and start procedures must be performed to properly start the unit. To obtain full warranty coverage, complete and sign the check, test, and start form supplied with the unit, or complete the “Warranty” on page 193 and return it to Daikin Applied.",
     "page": 87,
     "pageLabel": "87",
     "k": "info"
    },
    {
     "t": "A representative of the owner or the operator of the equipment should be present during start-up to receive instructions in the operation, care, and maintenance of the unit.",
     "page": 87,
     "pageLabel": "87",
     "k": "info"
    },
    {
     "t": "1. Verify that the unit is completely and properly installed with ductwork connected.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "2. Verify sensors have been installed as required, such as DAT, duct, and building static pressure tubing.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "3. Verify that all construction debris is removed, and that the filters are clean.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "4. Verify that all electrical work is complete and properly terminated.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "5. Verify that all electrical connections in the unit control panel and compressor terminal box are tight, and that the proper voltage is connected.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "6. Verify all nameplate electrical data is compatible with the power supply.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "7. Verify the phase voltage imbalance is no greater than +/- 4%.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "8. Manually rotate all fans and verify that they rotate freely.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "9. Verify all fasteners on the fan assemblies are still tight.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "10. Verify that the evaporator condensate drain trap is installed and that the drain pan is level.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "11. If unit is curb mounted, verify that the curb is properly flashed to prevent water leakage.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "12. Before attempting to operate the unit, review the control layout description to become familiar with the control locations.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "13. Review the equipment and service literature, the sequences of operation, and the wiring diagrams to become familiar with the functions and purposes of the controls and devices.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "14. Verify that the crankcase heaters are operating. These should operate for at least 24 hours before starting the compressors.",
     "page": 87,
     "pageLabel": "87"
    },
    {
     "t": "15. Determine which optional controls are included with the unit.",
     "page": 87,
     "pageLabel": "87"
    }
   ]
  },
  {
   "title": "Initial Manual Mode Start-Up",
   "items": [
    {
     "t": "Initial Start-up should be performed in manual control mode before proceeding to the cooling/heating start up.",
     "page": 89,
     "pageLabel": "89",
     "k": "info"
    },
    {
     "t": "NOTE: If desired, you can significantly reduce all MicroTech internal control timers by the changing the entry under keypad menu Main Menu\\Commission Unit\\ Timer Settings\\Startup,Recirculate = (from 180s to 60s min where 60s is the number of seconds you want the unit to operate with fast timers).",
     "page": 89,
     "pageLabel": "89",
     "k": "info"
    },
    {
     "t": "Power Up",
     "page": 89,
     "pageLabel": "89",
     "k": "info"
    },
    {
     "t": "1. Close the unit disconnect switch. With the control system switch in the OFF position, power should be available only to the control circuit transformer (T1) and the compressor crankcase heaters.",
     "page": 89,
     "pageLabel": "89"
    },
    {
     "t": "2. Turn the Switch to ON. Power should now be supplied to the control panel, and the LEDs on MCB1 should follow the normal start-up sequence.",
     "page": 89,
     "pageLabel": "89"
    },
    {
     "t": "Supply Fan Start-up",
     "page": 90,
     "pageLabel": "90",
     "k": "info"
    },
    {
     "t": "1. Verify all duct and unit mounted isolation dampers are open.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "2. Place the unit into Manual Control Mode through the keypad menu Main Menu\\Manual Control\\Manual Ctrl = Manual.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "3. Activate the Fan through the keypad menu Main Menu\\Manual Control\\Supply Fan = On; Set SAF Cap Cmd = 40%.",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. Check Fan rotation for proper rotational direction."
     ]
    },
    {
     "t": "4. Speed the fan Up through the keypad menu Main Menu\\Manual Control\\SAF Cap Cmd = 100%.",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. Check the manual motor protectors or that the circuit breakers have not tripped.",
      "b. Check the phase monitor."
     ]
    },
    {
     "t": "5. Verify the DHL safety, if included, is opening at a pressure compatible with duct working pressure limits.",
     "page": 90,
     "pageLabel": "90",
     "notes": [
      "NOTE: Supply and return or exhaust fans should be adjusted for proper airflow during air balancing."
     ]
    },
    {
     "t": "OA Damper Start-up",
     "page": 90,
     "pageLabel": "90",
     "k": "info"
    },
    {
     "t": "1. Check whether the outdoor air is suitable for free cooling by displaying the keypad menu Main Menu\\Manual Control\\OA Damper Position=30%.",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. Verify that the OA damper position moved and the Return air damper (if present) also moved.",
      "b. Leave OA damper Open for next step."
     ]
    },
    {
     "t": "Return/Exhaust Fan Start-up",
     "page": 90,
     "pageLabel": "90",
     "k": "info"
    },
    {
     "t": "1. Verify all duct and unit mounted isolation dampers are open.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "2. Activate the Fan through the keypad menu Main Menu\\Manual Control\\Ret/Exh Fan = On;Set Ret/Exh Fan Cmd = 40%.",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. Check Fan rotation for proper rotational direction."
     ]
    },
    {
     "t": "3. Speed the fan Up through the keypad menu Main Menu\\Manual Control\\Set Ret/Exh Fan Cap Cmd = 100%.",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. Check the manual motor protectors or that the circuit breakers have not tripped.",
      "b. Check the phase monitor."
     ]
    },
    {
     "t": "4. Verify the DHL safety, if included, is opening at a pressure compatible with duct working pressure limits.",
     "page": 90,
     "pageLabel": "90",
     "notes": [
      "NOTE: Supply and return or exhaust fans should be adjusted for proper airflow during air balancing."
     ]
    },
    {
     "t": "Leaving Manual Control when complete through the keypad menu Main Menu\\Manual Control\\Manual Ctrl = Normal.",
     "page": 90,
     "pageLabel": "90"
    }
   ]
  },
  {
   "title": "Cooling/Heating Start up: Supply Fan and Economizer/OA Damper Start-up",
   "items": [
    {
     "t": "Supply Fan Start-up",
     "page": 90,
     "pageLabel": "90",
     "k": "info"
    },
    {
     "t": "1. Verify all duct and unit mounted isolation dampers are open.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "2. Place the unit into Fan Only through the keypad menu. Main Menu\\Quick Menu\\Ctrl Mode= FanOnly.",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. The fan will activate.",
      "b. Check the manual motor protectors or that the circuit breakers have not tripped.",
      "c. Check the phase monitor."
     ]
    },
    {
     "t": "3. Verify the DHL safety, if included, is opening at a pressure compatible with duct working pressure limits.",
     "page": 90,
     "pageLabel": "90",
     "notes": [
      "NOTE: Supply and return or exhaust fans should be adjusted for proper airflow during air balancing."
     ]
    },
    {
     "t": "Economizer/OA Damper Start-up",
     "page": 90,
     "pageLabel": "90",
     "k": "info"
    },
    {
     "t": "1. Check whether the outdoor air is suitable for free cooling by displaying the keypad menu Main Menu\\ViewStatus\\Economizer\\FreeClgStatus=Avai or Unavail verify that the enthalpy changeover control is working properly. You may want to take temperature and humidity measurements.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "2. At the keypad, set the cooling setpoint low enough so that the controller will call for cooling. Adjust the value in Commission Unit\\CoolingSet-Up\\Occ Clg Spt below the temperature shown as Control Temp in the same menu. In addition, on DAC units, adjust the value in Commission Unit\\CoolingSet-Up\\DAT Clg Spt below the temperature shown in Disch Air in the same menu.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "3. Place the unit into cooling mode through the keypad menu Quick Menu\\Ctrl Mode = Cool Only.",
     "page": 90,
     "pageLabel": "90"
    },
    {
     "t": "4. Observe the outdoor air dampers:",
     "page": 90,
     "pageLabel": "90",
     "list": [
      "a. If the outdoor enthalpy is low, the control algorithm should start to modulate the dampers open to maintain the discharge air setpoint.",
      "b. If the outdoor enthalpy is high, the dampers should maintain their minimum position. Look at menu ViewStatus\\Economizer\\Min OA Pos. Change this entry to another value. Verify that the dampers move to the new minimum position setpoint."
     ]
    },
    {
     "t": "5. If the unit is equipped with comparative enthalpy sensors, no adjustment is necessary. MicroTech compares the energy required to cool and dehumidify the outside air vs the return air and decides which is less.",
     "page": 90,
     "pageLabel": "90",
     "notes": [
      "NOTE: It may not be possible to check the economizer operation in both low and high enthalpy states on the same day. If this is the case, repeat this procedure on another day when the opposite outdoor air enthalpy conditions exist."
     ]
    }
   ]
  },
  {
   "title": "Fixed Speed Compressor Start-up",
   "items": [
    {
     "t": "CAUTION: Low ambient temperature can cause compressor damage. Do not attempt to start up and check the refrigeration system when the outdoor air temperature is below 50°F (10°C) unless the unit is specially equipped for low ambient operation.",
     "page": 91,
     "pageLabel": "91",
     "k": "info"
    },
    {
     "t": "Make certain the supply and return fans are operational and prepare for compressor operation.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "If the unit contains optional compressor isolation valves, Verify that valves are open. These are ball valves that can be opened with a quarter turn.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "Verify that the unit has not lost its refrigerant charge. Check the compressor oil level before start-up. The oil level should be at or slightly above the center of the sight glass.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "Verify that the crankcase heaters are energized. These should operate for at least 24 hours before starting the compressors.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "Verify that the condenser fan blades are positioned properly and that the screws are tight (Figure 174). The fan blade must be correctly positioned within its orifice for proper airflow across the condenser coils.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "Scroll Compressor Rotational Direction: Scroll compressors only compress in one rotational direction. Three-phase compressors can rotate in either direction depending upon phasing of the power to L1, L2, and L3. Use a phase rotation meter to confirm phasing is clockwise. If the compressor is rotating properly when energized, the suction pressure will decrease and the discharge pressure will increase. If the compressor is rotating in reverse, the sound level is louder and current draw is reduced substantially. After several minutes of operation rotating in the incorrect direction, the compressor’s motor protector may trip. Tripping will not damage the compressor as long as it does not continue to repeat this cycle.",
     "page": 91,
     "pageLabel": "91",
     "k": "info"
    },
    {
     "t": "Perform the following procedure on all units:",
     "page": 91,
     "pageLabel": "91",
     "k": "info"
    },
    {
     "t": "1. At the keypad, The cooling set point value in Commission Unit\\Cooling Set-Up\\Occ Clg Spt will need to be adjusted below the Control Temp shown in the same menu. In addition, on DAC units, adjust the value in Commission Unit\\CoolingSet-Up\\DAT Clg Spt below the temperature shown in Disch Air in the same menu.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "2. Place the unit into cooling mode through the keypad menu Quick Menu\\Ctrl Mode = Cool Only.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "3. Verify that the low ambient compressor lockout temperature setpoint, Main Menu\\Commission Unit\\ Cooling Setup\\Clg Lo OAT Lk is set below the current outside air temperature (OA Temp) is shown in the same menu.",
     "page": 91,
     "pageLabel": "91",
     "notes": [
      "NOTE: Do not attempt to operate the compressors if the outdoor air is below 50°F (10°C). See the caution statement under “Fixed Speed Compressor Start-up”."
     ]
    },
    {
     "t": "4. Note that if the unit has an economizer and the outdoor air enthalpy is low, the economizer must fully open before the controller will energize mechanical cooling.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "5. When the outdoor air damper has fully opened and the time delay has expired, the liquid line solenoid and the compressor should start.",
     "page": 91,
     "pageLabel": "91",
     "list": [
      "a. Verify that there is a call for cooling by checking the keypad menu Quick Menu\\Unit State =. This should be in Cooling.",
      "b. Check the keypad to ensure the compressors have been enabled. Main Menu\\ViewStatus\\Unit Status/Settings\\Clg Status =. The compressors will only run if this reads (Enabled)."
     ]
    },
    {
     "t": "6. Verify that compressor #1 starts. If the compressor motor hums but does not run, verify that it is getting three- phase power.",
     "page": 91,
     "pageLabel": "91"
    },
    {
     "t": "7. The compressor should operate continuously while there is a call for cooling. If the compressor cycles on its low pressure switch, due the following:",
     "page": 92,
     "pageLabel": "92",
     "list": [
      "a. Verify that the circuit is not low on refrigerant.",
      "b. Check for low supply airflow.",
      "c. Check for clogged filters.",
      "d. Check for restricted ductwork.",
      "e. Check for very low temperature return air entering the unit.",
      "f. Verify that the liquid line components, expansion valve, and distributor tubes are feeding the evaporator coil.",
      "g. Verify that all air handling section panels are closed.",
      "h. Verify that the liquid line solenoid valves are completely open (energized)."
     ]
    },
    {
     "t": "8. If the refrigeration circuit has multiple compressors, verify that the compressors stage properly. As the circuit load increases the second compressor (if available) will be energized.",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "9. Verify that the condenser fans are cycling (ON/OFF) and rotating properly (blowing air upward). When a compressor starts, at least one condenser fan should also start. MT4 should control the remaining condenser fans based on ambient air conditions. Refer to the unit wiring diagrams for control wiring.",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "10. After 15 minutes of run time, check the oil level in the compressor sightglass (if available). If low oil or heavy foaming is observed, it is possible that liquid refrigerant is returning to the compressor. Check the suction superheat It should be between 10°F (5.6°C) and 14°F (7.8°C).",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "11. Place the unit into the “Fan Only” mode through the keypad menu Main Menu\\Quick Menu\\Ctrl Mode = fan only.",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "12. Check refrigerant circuit #2 by repeating steps 2 through 9.",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "13. Check the compressor oil level again. If oil level is low, consult Technical Support before adding oil.",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "14. Verify that the condenser refrigerant subcooling for each refrigeration circuit at full capacity is between as shown in Table 27.",
     "page": 92,
     "pageLabel": "92",
     "list": [
      "Table 27: Expected Subcooling for Compressor Start-up (Cooling Only Models), Outdoor Air Temp. (°F) / Subcooling (°F):",
      "75-80 / 7-10",
      "81-90 / 10-12",
      "91-95 / 12-15",
      "95-105 / 15-20",
      "Table 28: Expected Subcooling for Compressor Start-up (Air-Source Heat Pump Models), Outdoor Air Temp. (°F)* / Subcooling (°F):",
      "-5-15 / 21-23",
      "16-45 / 23-25",
      "46-61 / 25-28",
      "62-80 / 6-8",
      "81-90 / 8-10",
      "91-95 / 10-12",
      "96-105 / 12-15",
      "*When OAT is below 62°F, it is recommended to charge the unit in heating mode."
     ]
    },
    {
     "t": "Electronic Expansion Valve: The electronic expansion valve (EEV) superheat setting is preset from the factory and does not require any field adjustment.",
     "page": 92,
     "pageLabel": "92",
     "k": "info"
    },
    {
     "t": "Checking Superheat: Following are recommendations for checking superheat:",
     "page": 92,
     "pageLabel": "92",
     "k": "info"
    },
    {
     "t": "1. Close the unit section doors. Operating the unit with its doors open will affect the expansion valve and system operation considerably.",
     "page": 92,
     "pageLabel": "92"
    },
    {
     "t": "2. For units with one expansion valve per circuit, check the pressure and temperature at the compressor suction valve.",
     "page": 92,
     "pageLabel": "92",
     "notes": [
      "NOTE: If low oil level is accompanied by heavy foaming visible in the oil sight glass, it is possible that excess liquid refrigerant is returning to the compressor. Check the suction superheat and adjust the expansion valve for 10°F (5.6°C) and 14°F (7.8°C) of superheat. If proper superheat is obtained, sight glass foaming is not a concern."
     ]
    }
   ]
  },
  {
   "title": "Heating System Start-up",
   "items": [
    {
     "t": "General",
     "page": 93,
     "pageLabel": "93",
     "k": "info"
    },
    {
     "t": "1. At the keypad, set the heating setpoints high enough so that the controller calls for heating. Adjust the value in Main Menu\\ Commission Unit\\Heating Set-Up\\Occ Htg Spt = above the Control Temp shown in the same menu. In addition, on DAC units, adjust the DAT heating value in Main Menu\\Commission Unit\\Heating Set-Up\\ DAT Htg Spt above the discharge temperature shown as Disch Temp in the same menu.",
     "page": 93,
     "pageLabel": "93"
    },
    {
     "t": "2. Place the unit into heating mode through the keypad menu Main Menu\\quick Menu\\Ctrl Mode = Heat Only.",
     "page": 93,
     "pageLabel": "93"
    },
    {
     "t": "3. Verify that the high ambient heat lockout temperature setpoint, Main Menu\\Commission Unit\\Heating Setup\\ Htg Hi OAT Lk is set above the current outside air temperature (OA Temp) is shown in the same menu.",
     "page": 93,
     "pageLabel": "93"
    },
    {
     "t": "Hot Water and Steam Heat",
     "page": 93,
     "pageLabel": "93",
     "k": "info"
    },
    {
     "t": "The Hot Water or Steam valve actuator should open the valve. The hot water or steam valve is open when the valve stem is up. If the unit loses power, the spring in the actuator should drive the valve wide open.",
     "page": 93,
     "pageLabel": "93"
    }
   ]
  },
  {
   "title": "Air Balancing and Normal Operation Settings",
   "items": [
    {
     "t": "Air balancing should be performed by a qualified air balancing technician. The following should be performed as part of the air balancing procedure:",
     "page": 94,
     "pageLabel": "94",
     "k": "info"
    },
    {
     "t": "1. Check the operating balance with the economizer dampers positioned for both full outdoor air and minimum outdoor air.",
     "page": 94,
     "pageLabel": "94"
    },
    {
     "t": "2. Verify that the total airflow will never be less than that required for operation of the electric heaters.",
     "page": 94,
     "pageLabel": "94"
    },
    {
     "t": "3. For VAV units that have fan tracking control, adjust the supply/return fan balance by using the MicroTech controller’s built-in, automatic capability.",
     "page": 94,
     "pageLabel": "94"
    },
    {
     "t": "When all start-up procedures are completed, set the controls and program the MicroTech controller for normal operation. Use the following list as a guide; some items may not apply to your unit.",
     "page": 94,
     "pageLabel": "94",
     "k": "info"
    },
    {
     "t": "1. Set the heating and cooling parameters as required for normal unit operation.",
     "page": 94,
     "pageLabel": "94",
     "list": [
      "a. Main Menu\\Commission Unit\\HtgClgChgovr Set-Up\\Ctrl Temp Scr = RAT, Space, OAT, None based on application needs. Refer to the unit controller manual for recommendations.",
      "b. Main Menu\\Commission Unit\\CoolingSet-Up\\Occ Clg Spt & DAT Clg Spt.",
      "c. Main Menu\\Commissioning Unit\\Heating Set-Up\\Occ Htg Spt & DAT Htg Spt."
     ]
    },
    {
     "t": "2. Set the low ambient compressor lockout setpoint as required in menu, Main Menu\\Commission Unit\\Cooling Setup\\Clg Lo Oat Lk =. Do not set it below 50°F (10°C) unless the unit is equipped for low ambient operation.",
     "page": 94,
     "pageLabel": "94"
    },
    {
     "t": "3. Set the high ambient heat lockout temperature setpoint, Main Menu\\Commission Unit\\Heating Setup\\Htg Hi OAT Lk as required.",
     "page": 94,
     "pageLabel": "94"
    },
    {
     "t": "4. Set the alarm limits as required in Main Menu\\Commission Unit\\Alarm Configurations\\Alarm Limits.",
     "page": 94,
     "pageLabel": "94"
    },
    {
     "t": "5. Set the compressor lead/lag function as desired using keypad menu Main Menu\\Advanced Menus\\Cooling Setup\\Lead Circuit and Main Menu\\Advanced Menus\\Cooling Setup\\Load Method = Lead Load or Cross Load.",
     "page": 94,
     "pageLabel": "94",
     "notes": [
      "CAUTION (page 95): If the unit has hot gas bypass on circuit #1 only, lead circuit must always be circuit #1 and Load method set to Lead Load."
     ]
    },
    {
     "t": "6. Set the duct static pressure control parameters as required in keypad menu Main Menu\\Quick Menu\\ SAF DSP Spt =___ in.; RAF DSP Spt=___ in.; BldgSP Spt=___ in. based on application and unit configuration.",
     "page": 95,
     "pageLabel": "95"
    },
    {
     "t": "7. Set the RF/EF Control Parameters based on the application.",
     "page": 95,
     "pageLabel": "95",
     "list": [
      "a. If RF/EF Control = Tracking, then set the fan tracking parameters as required in keypad menu. Main Menu\\Commission Unit\\RF/EF Setup\\ Sup Fan Max, RF @ SF Max, Sup Fan Min, RF @ SF Min.",
      "b. If Main Menu\\ Commission Unit\\RF/EF Setup\\ RF/EF Ctrl = BSP, Set the building static pressure control parameters as required in keypad menu location Main Menu\\Quick Menu\\BldgSP Spt=___ in. based application and unit configuration.",
      "c. If Main Menu\\ Commission Unit\\RF/EF Setup RF/EF Ctrl = DSP, Set the building static pressure control parameters as required in keypad menu Main Menu\\Commission Unit\\RF/EF Setup \\RAF DSP Spt=. Based application and unit configuration. NOTE: This configuration is only available with a modulating exhaust air damper.",
      "d. Main Menu\\ Commission Unit\\RF/EF Setup\\ RF/EF Ctrl = OAD, then set the fan tracking parameters as required in keypad menu. Main Menu\\ Commission Unit\\RF/EF Setup\\ ExhOn OA Pos=%, ExhMax OAPos =%.",
      "e. For details on commissioning RFEF Ctrl = CAV, Flow, Sped/Net, or Flow Diff, refer to the unit controller manual."
     ]
    },
    {
     "t": "8. Set the outside air damper and economizer control parameters as required in keypad menu Main Menu\\Commission Unit\\OA Damper Set-Up.",
     "page": 95,
     "pageLabel": "95",
     "list": [
      "a. Set the Vent Limit = % open required at 100% SAF full ventilation.",
      "b. Set the loFlo Vent Limit OAD % at minimum SAF speed, full ventilation.",
      "c. If the unit is performance DCV (Demand Control Ventilation), Set the DCV limit for the minimum OAD position during DCV at 100% SAF Flow. Set CO2 Reset = PPM@DCVLmt = lower threshold of CO2 ppm allowed and PPM@VentLmt = Upper threshold of CO2 ppm allowed."
     ]
    },
    {
     "t": "9. Set the control timers as required in keypad menu Main Menu\\Commission Unit\\Timer Settings.",
     "page": 95,
     "pageLabel": "95",
     "list": [
      "a. Set the date and time in keypad menu Setup/ Service\\Time/Date\\.",
      "b. Set the operating schedule as required using keypad menus. Main Menu\\ViewStatus\\Date/ Time and Date/Time/Schedules."
     ],
     "notes": [
      "NOTE: When used with a Building Automation System, these settings may need to be kept at the default of no schedule."
     ]
    },
    {
     "t": "Maintaining Control Parameter Records: Daikin Applied recommends that the MicroTech controller’s setpoints and parameters be recorded and saved for future reference. If the Microprocessor Control Board (MCB) requires replacement, this record facilitates entering the unit’s proper data. NOTE: Keep a record of any changes made to any of these items.",
     "page": 95,
     "pageLabel": "95",
     "k": "info"
    }
   ]
  },
  {
   "title": "Tubular Gas Heater: Operations",
   "items": [
    {
     "t": "Start-Up Responsibility: The start-up organization is responsible for determining that the furnace, as installed and applied, will operate within the limits specified on the furnace rating plate.",
     "page": 173,
     "pageLabel": "173",
     "k": "info"
    },
    {
     "t": "1. The furnace must not operate at insufficient airflow or temperature rise greater than specified (refer to Table 61 on page 172 and Table 62). On variable air volume systems it must be determined that the furnace will not be operated if or when system airflow is reduced below the specified minimum airflow.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "2. It must be established that the gas supply is within the proper pressure range (refer to Table 61 on page 172 and Table 62).",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "Start-up and service of this equipment must be performed by trained and qualified technicians. It is highly recommended that the initial start-up and future service be performed by Daikin Applied trained technicians who are familiar with working on live equipment. A representative of the owner or the operator of the equipment should be present during start-up to receive instructions in the operation, care, and adjustment of the unit.",
     "page": 173,
     "pageLabel": "173",
     "k": "info"
    },
    {
     "t": "Before Start-Up",
     "page": 173,
     "pageLabel": "173",
     "k": "info"
    },
    {
     "t": "1. Notify inspectors or representatives who may be required to be present during start-up of gas fuel equipment. These could include the gas utility company, city gas inspectors, heating inspectors, etc.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "2. Review the equipment and service literature and become familiar with the location and purpose of the furnace controls. Determine where the gas and power can be turned OFF at the unit and before the unit.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "3. Determine that power is connected to the unit and available.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "4. Determine that the gas piping, meter, and service regulator have been installed, tested, and meet the equipment requirements.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "5. Ensure that all required equipment and instruments are available for startup.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "Preliminary Start-Up",
     "page": 173,
     "pageLabel": "173",
     "k": "info"
    },
    {
     "t": "1. Close gas main.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "2. Check the combustion inducer fan wheel for binding, rubbing, or loose setscrews.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "3. Confirm supply voltage.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "4. Purge the gas lines.",
     "page": 173,
     "pageLabel": "173"
    },
    {
     "t": "5. Leak check. Using a rich soap-water mixture and a brush, check the gas lines for leaks. Correct all leaks before starting furnace.",
     "page": 173,
     "pageLabel": "173"
    }
   ]
  },
  {
   "title": "Tubular Gas Heater: Burner and Gas Manifold Pressure Adjustment Instructions",
   "items": [
    {
     "t": "For correct gas pressures referenced in these instructions, refer to Table 45 on page 158 (Natural Gas) and Table 46 on page 159 (Propane). For definition of pressure measurement locations, refer to Figure 236 on page 156. For identification of valve components, refer to the figures beginning on page 157.",
     "page": 160,
     "pageLabel": "160",
     "k": "info"
    },
    {
     "t": "2-Stage Furnaces",
     "page": 160,
     "pageLabel": "160",
     "k": "info"
    },
    {
     "t": "1. Read gas pressure at the Inlet Pressure Tap of the staged valve(s) and confirm pressure matches the value specified for your unit’s capacity and modulation configuration. Adjust upstream pressure reducing gas regulator as required to obtain inlet pressure specified.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "2. In main cabinet control panel, set Microtech 4 controller to manual mode. Specify high fire operation by setting “Htg Stage 2” menu item to ON. Back at the furnace, read gas pressure(s) on the burner manifold pressure tap. Confirm pressure matches the HIGH value specified for your unit’s capacity and modulation configuration. If adjustment is required, adjust the HI regulator on the staged gas valve(s).",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "3. Only follow this step if your furnace uses a 2-stage gas valve. In main cabinet control panel, set MicroTech 4 controller to manual mode. If “Htg Stage 2” menu item is set to ON, turn it OFF. Specify low fire operation by setting “Htg Stage 1” menu item to ON. Back at the furnace, read gas pressure on the burner manifold pressure tap. Confirm pressure matches the LOW value specified for your unit’s capacity and modulation configuration. If adjustment is required, adjust the Lo/Med regulator on the two stage gas valve.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "4-Stage Furnaces",
     "page": 160,
     "pageLabel": "160",
     "k": "info"
    },
    {
     "t": "1. Read gas pressure at the Inlet Pressure Tap of the two stage valves and confirm pressure matches the value specified for your unit’s capacity and modulation configuration. Adjust upstream pressure reducing gas regulator as required to obtain inlet pressure specified in.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "2. In main cabinet control panel, set MicroTech 4 controller to manual mode. Specify high fire operation by setting all “Htg Stage” menu items to ON. Back at the furnace, read gas pressures on the burner manifold pressure taps. Confirm both pressures match the HIGH value specified for your unit’s capacity and modulation configuration. If adjustment is required, adjust the HI regulator on the relevant two stage gas valve.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "3. In main cabinet control panel, set MicroTech 4 controller to manual mode. If any “Htg Stage” menu items are ON, turn them OFF. Specify low fire operation by turning “Htg Stage 1” ON. Back at the furnace, read gas pressures on the burner manifold pressure taps. Confirm both pressures match the LOW value specified for your unit’s capacity and modulation configuration. If adjustment is required, adjust the Lo/Med regulator on the relevant two stage gas valve.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "Modulating Furnaces",
     "page": 160,
     "pageLabel": "160",
     "k": "info"
    },
    {
     "t": "1. Read gas pressure at the Inlet Pressure Tap of the staged valve(s) and confirm pressure matches the value specified for your unit’s capacity and modulation configuration. Adjust upstream pressure reducing gas regulator as required to obtain inlet pressure specified.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "2. In main cabinet control panel, set MicroTech 4 controller to manual mode. Specify high fire operation by “Htg Valve” menu item to 100%. Continue to specify high fire operation by setting all available “Htg Stage” menu items to ON. Back at the furnace, read the gas pressures specified for your configuration on the burner manifold pressure taps. Confirm each pressure matches the HIGH value specified for each manifold for your unit’s capacity and modulation configuration. If adjustment is required, adjust the HI regulator on the relevant staged gas valve. If the correct modulating manifold pressure cannot be achieved by adjusting the upstream staged safety valve, refer to “Maxitrol EXA Star Controller” on page 161.",
     "page": 160,
     "pageLabel": "160"
    },
    {
     "t": "3. In main cabinet control panel, set MicroTech 4 controller to manual mode. Specify low fire operation by setting all available “Htg Stage” menu items to OFF. Continue to set low fire operation by setting the “Htg Valve” menu item to the applicable value shown in Table 47.",
     "page": 160,
     "pageLabel": "160",
     "list": [
      "Table 47: Modulating Furnace Low Fire “Htg Valve” Value. Furnace Capacity / Modulation / Low Fire “Htg Valve” Setting, Natural Gas (NG) then Liquefied Petroleum (LP):",
      "200 MBH (58.6 kW): NG 5:1 / 20%; LP 5:1 / 20%",
      "400 MBH (117.2 kW): NG 5:1 / 20%, 10:1 / 20%; LP 5:1 / 20%, 10:1 / 20%",
      "600 MBH (175.8 kW): NG 5:1 / 40%, 10:1 / 20%, 20:1 / 20%; LP 5:1 / 40%, 10:1 / 20%, 20:1 / 20%",
      "800 MBH (234.5 kW): NG 10:1 / 20%, 20:1 / 20%; LP 6:1 / 33%, 12:1 / 33%",
      "1125 MBH (309.1 kW): NG 10:1 / 40%, 20:1 / 20%; LP 6:1 / 63%, 12:1 / 31%",
      "1500 MBH (439.6 kW): NG 10:1 / 40%, 20:1 / 20%; LP 6:1 / 67%, 12:1 / 33%"
     ]
    },
    {
     "t": "4. At the furnace, read gas pressure on the burner manifold pressure tap. Confirm pressure matches the LOW value specified for your unit’s capacity and modulation configuration. If adjustment is required, refer to “Maxitrol EXA Star Controller” on page 161.",
     "page": 160,
     "pageLabel": "160"
    }
   ]
  }
 ]
});
})(typeof window !== "undefined" ? window : globalThis);
