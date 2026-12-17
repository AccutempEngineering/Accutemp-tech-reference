(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// CaptiveAire Paragon HVAC Series, A0033507 September 2026 Rev 39:
// UNIT OPERATION, Start-Up Procedure, Start-Up Procedure Heating, High Fire Burner Adjustment, Low-Fire Burner Adjustment, Final Start-Up Procedure
root.STARTUP_LISTS.push({
 "id": "captiveaire-paragon",
 "faultList": "captiveaire-paragon",
 "brand": "CaptiveAire",
 "family": "Paragon HVAC series heating, ventilation and cooling unit, MUA Controls, indirect fired gas heat option",
 "label": "CaptiveAire Paragon (Indirect Fired)",
 "modelPrefixes": [],
 "modelNote": "CaptiveAire Heating Ventilation and Cooling Unit, Paragon HVAC Series, with MUA Controls. The heating option can be indirect fired gas. Written from the Paragon Installation, Operation, and Maintenance Manual: Unit Operation, Start-Up Procedure, Start-Up Procedure Heating, High Fire and Low-Fire Burner Adjustment, and Final Start-Up Procedure. Pick this list from the Product menu.",
 "source": {
  "name": "CaptiveAire Heating Ventilation and Cooling Unit - Paragon HVAC Series, Installation, Operation, and Maintenance Manual, A0033507, September 2026 Rev 39",
  "url": "https://www.captiveaire.com/Manuals/MakeUpAir/paragon-oim.pdf",
  "note": "Official CaptiveAire manuals page PDF (listed as Paragon - MUA Controls (Current)). Page numbers are PDF pages; the printed page number is the same."
 },
 "refrigerant": true,
 "sections": [
  {
   "title": "Unit Operation",
   "items": [
    {
     "t": "WARNING: Gloves and safety glasses must be worn when servicing refrigeration equipment.",
     "page": 104,
     "pageLabel": "104",
     "k": "info"
    },
    {
     "t": "Before starting or operating the unit, verify all fasteners are secure and tight. Check the set screw in the wheel hub. Verify power and gas are OFF to the unit. Before connecting the unit to power, turn the fan wheel by hand to verify it is not striking the inlet, or there are any obstructions. Re-center if necessary.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "Special tools required for start-up: AC Voltage Meter, Standard Hand Tools, Differential Pressure Gauge, Thermometer, Tachometer, Amperage Meter, Refrigeration Gauge Set",
     "page": 104,
     "pageLabel": "104",
     "k": "info"
    }
   ]
  },
  {
   "title": "Start-Up Procedure",
   "items": [
    {
     "t": "1. Check all electrical connections are secure and tight.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "2. Inspect the condition of the intake damper and damper linkage, if applicable.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "3. Inspect the air-stream for obstructions. Install necessary filters.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "4. Verify all drains are connected and routed in the proper positions. For high-efficiency furnaces, verify the condensate drain is connected. Refer to “Furnace Condensation Drain” on page 25.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "5. Compare supplied motor voltage with the fan’s nameplate voltage. If this does not match, correct the problem.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "6. Check the rotation of the wheel motor. Verify the wheel is moving in the direction of the directional arrow (Figure 48). Incorrect rotation will result in poor air performance, motor overloading, and possible damage to the motor. If the motor rotation is incorrect, adjust using the HMI panel. Go to: Factory Settings > Unit Options > Blower Config > Supply VFD Direction > Forward.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "7. When the fan is started, observe the operation and check for any unusual noises.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "8. If the HMI states the unit is in Construction Mode, refer to Construction Mode on page 80 for disabling the option.",
     "page": 104,
     "pageLabel": "104",
     "notes": [
      "Construction Mode, page 105: Construction mode is enabled On by default, except for certain 100% outdoor air applications. Construction mode operates with the unit in 100% outdoor air mode with discharge air control to default temperature “X” in heating and “Y” in cooling. It is used to prevent the recirculation of construction debris within the unit which can clog filters and in extreme cases, damage the indoor coil."
     ]
    },
    {
     "t": "9. Connect a refrigerant gauge set to the system. Refer to “Monitoring the A/C System” on page 126. Verify the high side and low side pressure readings are equal at the initial connection.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "10. Monitor the surface temperature with a thermometer.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "11. Start and run the unit for approximately 20 minutes.",
     "page": 104,
     "pageLabel": "104"
    },
    {
     "t": "12. Monitor the manifold gauge, surface temperature, subcool, and superheat readings:",
     "page": 104,
     "pageLabel": "104",
     "list": [
      "Refer to Table 20 on page 120 to convert the pressure gauge readings to temperature.",
      "The subcool reading should be approximately 10-20°F.",
      "The superheat reading should be approximately 20°F."
     ]
    }
   ]
  },
  {
   "title": "Start-Up Procedure Heating: Furnace Start-Up Summary",
   "items": [
    {
     "t": "1. Open the field-installed manual gas shut-off valve and ensure the On/Off gas control valve knob is set to ‘On.’",
     "page": 105,
     "pageLabel": "105"
    },
    {
     "t": "2. Check inlets to all firing tubes on the furnace and ensure that they are all clear of foreign debris. Verify that the tubes line up properly with each nozzle of the gas manifold.",
     "page": 105,
     "pageLabel": "105"
    },
    {
     "t": "3. Start the unit and check the gas supply pressure at the inlet gas gauge, this gauge is upstream of all electronic gas valves. The inlet pressure should be 7 in. - 14 in. wc on natural gas or 11 in. - 14 in. wc on propane gas. If the inlet pressure is too high, install an additional pressure regulator external to the unit.",
     "page": 105,
     "pageLabel": "105"
    },
    {
     "t": "4. Verify DIP switches are set correctly on the modulating valve (Figure 49 on page 106). Factory setting for DIP switches is Off. Refer to Table 18 for DIP switch settings.",
     "page": 105,
     "pageLabel": "105",
     "list": [
      "Table 18 - Modulating Valve Dip Switch Settings (Control Signal / SW1 Signal / SW2 Offset / SW3 Characteristic):",
      "0-10 V / OFF / OFF / OFF",
      "2-10 V / OFF / ON / OFF",
      "0-2 mA / ON / OFF / OFF",
      "4-20 mA / ON / ON / OFF"
     ]
    },
    {
     "t": "5. A final gas leak check shall be performed to verify the gas-tightness of the heater’s components and piping under normal operating conditions.",
     "page": 105,
     "pageLabel": "105"
    },
    {
     "t": "6. At any point during high/low fire burner adjustment, check the characteristics of the flames in every firing tube of the furnace. Non-existence of flame or a lazy flame can be caused by no gas pressure, low gas pressure, a dirty nozzle orifice, or clogged section of exhaust flue.",
     "page": 105,
     "pageLabel": "105"
    },
    {
     "t": "7. When testing has completed, replace all caps and covers removed during the adjustment procedure.",
     "page": 105,
     "pageLabel": "105"
    }
   ]
  },
  {
   "title": "High Fire Burner Adjustment",
   "items": [
    {
     "t": "1. Set the unit into high fire mode. This is achieved by configuring high fire by going into the HMI’s configuration, refer to “Accessing Menu Configurations” on page 70. Go to: Service > Test Heating > State > High Fire.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "2. Verify the furnace(s) are lighting off properly, the manifold gas pressure should be adjusted to jobsite conditions. The gas pressure regulator (integral to the On/Off gas control valve, refer to Figure 29) is adjusted at the factory for average gas conditions. The gas supplied to the furnace must be in accordance with the input rating on the rating plate. Once the gas pressure is verified, continue to step 3.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "3. If the unit is set up for analog control, continue with high fire using the method above or send the unit a constant 10V DC or 20mA signal. Refer to Table 18.",
     "page": 106,
     "pageLabel": "106",
     "list": [
      "Remove the cover on the modulating valve (Figure 49). Read the manifold gas pressure gauge (0-10 in. wc) located directly on the gas manifold. The pressure should read 3.5 in. wc for natural gas / 10 in. wc for propane. If the pressure is incorrect, adjust the pressure.",
      "To adjust the pressure, press button #1 until the LED lights solid green. Release the button. The valve is now in high fire setting mode.",
      "Buttons #1 and #2 are used to set high fire setting. Press once to step or hold to auto step."
     ]
    },
    {
     "t": "4. If the proper (in. wc) gas pressure cannot be achieved by adjusting the modulating gas valve, and it has been verified that the inlet gas pressure is within the acceptable range of 7 - 14 in. wc on natural gas and 11 - 14 in. wc on propane gas, adjust the regulator on the On/Off gas control valve. Use a screwdriver to turn the inner adjustment screw clockwise to increase the gas pressure, refer to “Gas Conversion Instruction” on page 38.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "5. Save the high fire setting by simultaneously holding down buttons #1 and #2 until the blinking LED turns off.",
     "page": 106,
     "pageLabel": "106",
     "notes": [
      "IMPORTANT: WHENEVER HIGH FIRE IS ADJUSTED ON THE REGULATOR OR MODULATING VALVE, LOWFIRE MUST BE ADJUSTED OR RE-VERIFIED."
     ]
    }
   ]
  },
  {
   "title": "Low-Fire Burner Adjustment",
   "items": [
    {
     "t": "1. Lock the unit into low fire mode. This is achieved by configuring low fire by going into the HMI’s configuration, go to: Service > Test Menu > Test Heating > State > Low Fire.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "2. Press and hold button #2 on the modulating valve until the LED light blinks green. Release the button. The valve is now in low fire setting mode.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "3. Press button #1 to increase flow or press button #2 to decrease flow.",
     "page": 106,
     "pageLabel": "106",
     "list": [
      "The desired pressure reading for natural gas is 0.15 in. wc If this cannot be obtained, set the low fire pressure as low as possible.",
      "The pressure reading for propane gas should be 0.75 in. wc"
     ]
    },
    {
     "t": "4. Save the low fire setting by simultaneously holding down buttons #1 and #2 until the blinking LED turns off.",
     "page": 106,
     "pageLabel": "106"
    }
   ]
  },
  {
   "title": "Final Start-Up Procedure",
   "items": [
    {
     "t": "1. With the air and burner systems in full operation and all ductwork attached, measure the system airflow.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "2. Once the proper airflow is achieved, measure and record the fan speed with a reliable tachometer. Caution - Excessive speed will result in motor overloading or bearing failure. Do not set fan RPMs higher than specified in the maximum RPM chart.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "3. Measure and record the voltage and amperage to the motor and compare with the motor nameplate to determine if the motor is operating under safe load condition.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "4. Check for any obstructions, tools, or hardware that may cause damage when unit is in full operation.",
     "page": 106,
     "pageLabel": "106"
    },
    {
     "t": "5. Make sure all access panels are in place and secure.",
     "page": 106,
     "pageLabel": "106"
    }
   ]
  }
 ]
});
})(typeof window !== "undefined" ? window : globalThis);
