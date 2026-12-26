// Edit projects here. Each object becomes one project on the page.
// TODO: add the 1st missing GitHub project (verified title, summary, url)
// TODO: add the 2nd missing GitHub project (verified title, summary, url)
// Template: { title:"", status:"", summary:"", points:[], note:"", url:"" }
const PROJECTS = [{
  title: "Bluetooth-Based Lab/Home Automation System Using ESP32",
  status: "Academic prototype, implementation stage",
  summary: "Team microproject for Exploration Lab (CMLOR1VS102), Semester I, 2026–2027. Designed for a smartphone to control four independent relay outputs through an ESP32 over local Bluetooth, with no internet needed in this scope.",
  points: [
    "Four independently controlled outputs, plus master ON/OFF",
    "Arduino C++ using the BluetoothSerial library",
    "ESP32 output pins: GPIO 14, 13, 27 and 26",
    "Design includes BC547 transistor drivers, relays, protection diodes and indicator LEDs"
  ],
  note: "The presentation shows a bare custom PCB; assembly, programming and functional verification are described as planned. The LAB_AUTOMATION Android app was instructor-provided and designed by Santosh Kamble. Proposed future scope: Wi-Fi control, scheduling, energy monitoring, better authentication and sensor automation.",
  url: ""
}];
