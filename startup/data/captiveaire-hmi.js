(function (root) {
root.STARTUP_LISTS = root.STARTUP_LISTS || [];
// CaptiveAire Electrical Controls (HMI, ECPM03 board, optional CORE fire protection), A0023032 August 2015 Rev. 8: OPERATION, Start-Up Procedure
function ca(t, page, extra) { var s = { t: t, page: page, pageLabel: String(page) }; for (var k in (extra || {})) s[k] = extra[k]; return s; }
root.STARTUP_LISTS.push({
  id: "captiveaire-hmi",
  faultList: "captiveaire-hmi",
  brand: "CaptiveAire",
  family: "HMI controls (Electrical Controls panel, ECPM03 board)",
  label: "CaptiveAire HMI (Electrical Controls)",
  modelPrefixes: [],
  modelNote: "CaptiveAire kitchen hood Electrical Controls panel with the HMI and ECPM03 board, including the optional CORE fire protection and Self Cleaning options. Written from the Electrical Controls Installation, Operation, and Maintenance Manual, Start-Up Procedure.",
  source: { name: "CaptiveAire Electrical Controls, Installation, Operation, and Maintenance Manual, A0023032, August 2015 Rev. 8", url: "https://www.captiveaire.com/MANUALS/ELECTRICAL/ELECTRICAL%20CONTROL%20OIM.PDF", note: "Official CaptiveAire manuals page PDF. Page numbers are PDF pages; the printed page number is the same." },
  refrigerant: false,
  sections: [
    { title: "Start-Up Procedure", items: [
      ca("NOTE: FIRE system must be in ARMED state before proceeding.", 10, { k: "info" }),
      ca("1. Once all required connections have been completed as indicated on the installation schematic, startup can begin. Apply power to the panel. The ECPM03 board and the HMI will power up and beep. If that is not the case, check all power connections. Verify that there is no alarm message displayed on any HMI screen. If there are alarms present, you can press the MUTE button to silence the alarm and then work to resolve them.", 10, { notes: [
        "A HMI has 4 buttons; function is displayed adjacent to them on the screen. These functions will change depending on the status of the panel. If no text is adjacent to the button, it does not have a function.",
        "Typically LIGHTS and FANS functions are shown on the bottom 2 buttons. The status of those elements is shown by the shading used inside the box associated with the function. An empty box around the FAN function means that the FANS are turned OFF. A dark box around the FAN function means that the FANS are turned ON. The same applies to LIGHTS.",
        "Note: For the rest of the document, the term button will be used to refer to either the actual button or the function associated with it.",
        "The center two lines of the HMI are reserved for displaying informational or fault messages",
        "When a fault occurs, an audible alarm is triggered and a message is displayed on the HMI(s). The Audible Alarm can be silenced by pushing the Mute button that appears on the top right corner."
      ] }),
      ca("2. Press the Lights button on the HMI to energize the hood lights. If the lights do not come on, make sure the light bulbs are installed and/or check the lighting circuit.", 10),
      ca("3. Press the Fans button on the HMI to energize the fans.", 10, { notes: [
        "If there are multiple fan zones, pressing the Fans button on the first HMI will only energize the fans in zone #1. Pressing the Fans button on the second HMI will energize the fans in zone #2.",
        "If the supply fan does not come ON, verify that there is not a Fire Condition Alarm on the screen. If that is the case, the fire system might be tripped or not properly wired."
      ] }),
      ca("4. If cooking appliances are connected to an Electric gas valve controlled by the control panel, the gas valve can be turned ON by pressing the Gas Reset button on the top right corner of the HMI. The icon will only show if the Gas Valve Option is turned ON under the ECPM03 menu: Configuration / Misc. Options / Set Gas Valve, or if a CORE fire protection system is enabled.", 10),
      ca("5. Turn the Fans off. Turn on the cooking appliance(s) and allow them to reach idle temperature. The fans should automatically activate as the cooking appliance(s) heats up. The factory set activation point for duct temperature override of the fan switch is 15 degrees above kitchen room temperature. Each duct temperature sensor has its own temperature offset setting. These values should be adjusted based on the cooking appliances and cooking load. Refer to paragraph (e) under the Configuration section for further details.", 11),
      ca("6. If the controls include the Self Cleaning or Hood CORE Protection Fire System option, a Wash button will be displayed on the HMI screen. Push the button to start the wash cycle. Water will be sprayed in the plenum and duct of the hood and surfactant will be injected at a predetermined frequency. The wash cycle will stop when the wash timer expires or when the Stop Wash button is pressed. Make sure Hood filters remain in place during the wash cycle.", 11),
      ca("7. If the controls include the Proving Interlock Option, as indicated on the installation schematic with current sensors included inside the package, a calibration step is required at startup. Please refer to the Fan Proving Interlock section below under Functionality for further details about this function. To perform the calibration, refer to paragraph (i) under the Configuration section.", 11)
    ] }
  ]
});
})(typeof window !== "undefined" ? window : globalThis);
