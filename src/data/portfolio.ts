export type Project = {
  slug: string
  title: string
  /** One-line hook shown on the card; full detail lives in what/how/result. */
  tagline: string
  image: string
  /** Optional second image (layout view or bench photo) shown in the detail dialog. */
  imageAlt?: string
  imageAltCaption?: string
  what: string
  how: string
  result: string
  tags: string[]
}

const base = import.meta.env.BASE_URL

export const profile = {
  name: "Syed Qamar Abbas",
  role: "PCB Designer & Embedded Systems Engineer",
  intro:
    "Embedded Systems & PCB Design Engineer with hands-on experience in ESP32, STM32, Arduino-based systems and multi-layer PCB development. Strong background in power electronics, embedded firmware architecture, hardware debugging, and production-ready design practices. Experienced in cost-optimized hardware solutions, signal integrity considerations, and system-level troubleshooting.",
  phones: [
    { label: "WhatsApp", number: "+92 316 5069919", href: "https://wa.me/923165069919" },
    { label: "Phone", number: "+92 347 5470127", href: "tel:+923475470127" },
  ],
}

export const stats = [
  { value: "11", label: "Shipped board designs" },
  { value: "8", label: "Max layer count" },
  { value: "<40 ms", label: "Sensor-to-phone latency" },
  { value: "50", label: "Slots on one hub PCB" },
]

export const skillGroups = [
  {
    title: "PCB Design Tools",
    items: ["EasyEDA", "Altium Designer", "KiCad"],
  },
  {
    title: "Microcontrollers",
    items: ["ARM Cortex", "ESP32", "NXP", "TI", "Microchip", "Raspberry Pi Series"],
  },
  {
    title: "Communication Protocols",
    items: ["I2C", "SPI", "UART", "CAN Bus", "ESP-NOW", "LoRa", "USB", "Ethernet", "Wi-Fi"],
  },
  {
    title: "Firmware",
    items: ["C++", "Python", "Arduino IDE", "ESP-IDF"],
  },
  {
    title: "PCB Capabilities",
    items: [
      "High Speed",
      "Controlled Impedance",
      "Power Designs",
      "Multi-Layer (up to 8 layers)",
    ],
  },
]

export const projects: Project[] = [
  {
    slug: "uwb-camera",
    title: "UWB-Enhanced Low-Latency Multi-Camera Streaming System",
    tagline:
      "CM5 + OAK SOM Pro vision platform with UWB indoor positioning and on-device AI inference.",
    image: `${base}boards/uwb-camera.webp`,
    imageAlt: `${base}boards/uwb-camera-layout.webp`,
    imageAltCaption: "Layout view",
    what:
      "Designed and developed a UWB-enhanced embedded vision system integrating a Raspberry Pi CM5, OAK SOM Pro, Wi-Fi, and multi-camera RGB/depth sensing for real-time video streaming, spatial mapping, and edge AI processing.",
    how:
      "Integrated the CM5 with the OAK SOM Pro for synchronized RGB and depth capture, implemented UWB for precise indoor positioning, configured low-latency 1080p–4K video encoding and Wi-Fi streaming, performed on-device AI inference for privacy-preserving processing, and incorporated a WS2812 LED ring for system status indication.",
    result:
      "Delivered a compact, scalable platform capable of low-latency high-resolution streaming with accurate spatial localization and on-device AI processing, making it suitable for AR/VR, telepresence, robotics, and other intelligent spatial computing applications.",
    tags: ["Raspberry Pi CM5", "OAK SOM Pro", "UWB", "Edge AI", "Wi-Fi", "WS2812"],
  },
  {
    slug: "biofeedback",
    title: "Low-Latency SoC PCB for Biofeedback (EEG, EDA, Temp, IMU)",
    tagline:
      "Flexible wearable PCB with low-noise analog front ends and sensor-to-phone latency under 40 ms.",
    image: `${base}boards/biofeedback.webp`,
    imageAlt: `${base}boards/biofeedback-layout.webp`,
    imageAltCaption: "Layout view",
    what:
      "Designed a low-latency SoC-based wearable PCB for a biofeedback headband integrating EEG, EDA, skin temperature, and IMU sensors to enable real-time physiological monitoring.",
    how:
      "Developed a flexible PCB (FPCB) around a low-power SoC, integrated specialized analog front ends (AFEs) for low-noise biosignal acquisition, optimized power management for continuous operation, and designed high-integrity signal routing to achieve reliable sensing with sensor-to-phone latency below 40 ms.",
    result:
      "Delivered a compact, power-efficient wearable platform capable of reliable multi-modal biosignal acquisition with low latency, high signal quality, and user comfort for continuous biofeedback and health monitoring applications.",
    tags: ["FPCB", "EEG", "EDA", "IMU", "ADS1299", "Analog Front End", "Low Power"],
  },
  {
    slug: "rack-hub",
    title: "50-Slot Rack Hub System",
    tagline:
      "Manufacturing-ready 4-layer hub managing 50 devices for batch charging, firmware update and audit.",
    image: `${base}boards/rack-hub.webp`,
    what:
      "Designed a high-density 50-slot USB hub system for simultaneous charging, firmware updates, and auditing of proprietary headphone devices through a centralized rack-mounted architecture.",
    how:
      "Developed a scalable MCU-based architecture with multiple USB hub controllers, per-slot MOSFET power switching, RTC timestamping, and SD card support for batch update and audit operations. Designed a 4-layer PCB with high-current power distribution, optimized USB signal routing, and incorporated manufacturing, firmware validation, and hardware bring-up requirements.",
    result:
      "Delivered a manufacturing-ready, scalable hub platform capable of managing 50 devices simultaneously with reliable power distribution, automated update and audit functionality, and robust hardware architecture for production deployment.",
    tags: ["4-Layer", "USB Hub Controllers", "MOSFET Switching", "RTC", "SD Card", "DFM"],
  },
  {
    slug: "stepper-platform",
    title: "Multi-Axis Stepper Motor Control Platform",
    tagline:
      "Industrial 24 V motion controller with isolated power domains, EMI filtering and full protection.",
    image: `${base}boards/stepper-platform.webp`,
    what:
      "Designed a high-current industrial motor control PCB integrating multiple stepper drivers, isolated communication interfaces, analog and digital I/O, sensor inputs, relay control, and robust power distribution for automation and motion control applications.",
    how:
      "Developed a 4-layer PCB with isolated power domains, high-current 24 V distribution, stepper driver interfaces, SPI/I²C/CAN/UART connectivity, analog signal conditioning, and comprehensive protection including reverse polarity, surge, overcurrent, and EMI filtering. Optimized routing for signal integrity, thermal performance, manufacturability, and modular system expansion.",
    result:
      "Delivered a scalable, manufacturing-ready control platform capable of reliable multi-axis motor control, industrial I/O integration, and robust operation in electrically noisy environments with enhanced safety, isolation, and serviceability.",
    tags: ["4-Layer", "24 V", "Galvanic Isolation", "CAN", "EMI Filtering", "Stepper Drivers"],
  },
  {
    slug: "fadec-apu",
    title: "FADEC Interface & APU Control System",
    tagline:
      "Safety-critical engine interface with independent hardware overspeed, overtemp and flameout logic.",
    image: `${base}boards/fadec-apu.webp`,
    what:
      "Designed a custom control interface to adapt an RC FADEC system for full-scale APU operation, integrating engine sensors, fuel control, starter ignition, and independent safety monitoring.",
    how:
      "Designed signal conditioning circuits for thermocouple and reluctance RPM inputs, developed PWM-to-current conversion for fuel actuator control, implemented relay-based starter and ignitor sequencing, and created independent hardware safety logic for overspeed, overtemperature, and flameout protection.",
    result:
      "Created a complete foundation for a FADEC-to-APU interface system, demonstrating expertise in mixed-signal PCB design, actuator control, safety-critical electronics, and embedded system architecture.",
    tags: ["Safety-Critical", "Thermocouple", "Mixed-Signal", "PWM-to-Current", "Relay Sequencing"],
  },
  {
    slug: "ect-probe",
    title: "ESP32-S3 Resonant ECT Pipeline Inspection Probe",
    tagline:
      "Resonant eddy-current probe with H-bridge excitation, resonance tracking and envelope detection.",
    image: `${base}boards/ect-probe.webp`,
    what:
      "Designed a resonant eddy current testing (ECT) probe system for pipeline crack detection, integrating custom resonant coil designs, excitation electronics, signal conditioning, and embedded data acquisition.",
    how:
      "Simulated and optimized resonant coil topologies through Q-factor and resonance analysis, designed an ESP32-S3-controlled H-bridge inverter for variable-frequency excitation, implemented resonance tracking algorithms, and developed analog front-end circuitry with amplification, filtering, and envelope detection for ADC-based defect measurement.",
    result:
      "Developed a complete embedded ECT inspection platform capable of resonance characterization, defect signal acquisition, and coil performance evaluation, demonstrating expertise in RF/mixed-signal PCB design, embedded control, sensor interfacing, and industrial inspection systems.",
    tags: ["ESP32-S3", "RF / Mixed-Signal", "H-Bridge Inverter", "Q-Factor", "Envelope Detection"],
  },
  {
    slug: "volleyball",
    title: "AI-Based Automated Volleyball Training System",
    tagline:
      "Custom CM5 carrier board driving computer-vision jump detection and electromechanical actuation.",
    image: `${base}boards/volleyball.webp`,
    what:
      "Designed a camera-based automated training system that detects player jumping events near a volleyball net and mechanically raises a lightweight blocking target to simulate a real opponent during training drills.",
    how:
      "Developed a custom carrier PCB around the Raspberry Pi Compute Module 5 (CM5), integrating camera interfaces, power management, sensor connectivity, and actuator control electronics. Implemented computer vision-based motion analysis for jump detection, along with embedded control logic for trigger timing, motor actuation, position control, and automatic reset operation.",
    result:
      "Delivered a prototype smart training platform combining embedded vision, custom PCB hardware, and electromechanical control, demonstrating expertise in CM5-based system design, camera integration, AI-enabled sensing, and real-time automation systems.",
    tags: ["Raspberry Pi CM5", "Carrier Board", "Computer Vision", "Actuator Control", "MIPI CSI"],
  },
  {
    slug: "ph-dosing",
    title: "Automated pH Monitoring & Chemical Dosing System",
    tagline:
      "Lab fluidics automation: six reagent pumps, solenoid control, colorimetry and three NEMA 14 axes.",
    image: `${base}boards/ph-dosing.webp`,
    imageAlt: `${base}boards/ph-dosing-photo.webp`,
    imageAltCaption: "Assembled board",
    what:
      "Designed a custom PCB-based fluid automation system for precise pH testing and chemical balancing, integrating six independent reagent dosing pumps, a solenoid valve for fluid control, a colorimeter module for optical analysis, and three NEMA 14 pancake stepper motor drivers for accurate chemical dispensing.",
    how:
      "Developed the embedded control architecture around a custom PCB, integrating pump drivers, solenoid valve control, stepper motor interfaces, sensor connectivity, and power management circuits. Implemented coordinated control of fluid handling, color-based chemical analysis, and precision mechanical dispensing to automate the pH balancing process within a controlled fluidic environment.",
    result:
      "Delivered a fully integrated PCB-based automation platform capable of automated fluid handling, chemical dosing, and optical measurement, demonstrating expertise in mixed-signal PCB design, motor and actuator control, sensor integration, and development of precision laboratory automation systems.",
    tags: ["Lab Automation", "NEMA 14", "Colorimeter", "Solenoid Control", "Pump Drivers"],
  },
  {
    slug: "humidifier",
    title: "Smart IoT Humidifier with Mobile App & HMI Control",
    tagline:
      "Connected consumer device with TI buck/buck-boost power rails and a Flutter companion app.",
    image: `${base}boards/humidifier.webp`,
    what:
      "Designed a connected smart humidifier system featuring mobile app control, onboard HMI display, environmental sensing, and intelligent humidity management with integrated temperature and ambient light monitoring.",
    how:
      "Developed a custom PCB integrating the humidifier driver circuitry, temperature and light sensors, HMI display interface, wireless communication, and power management architecture. Designed robust power rails using TI buck converters and buck-boost regulators for efficient voltage regulation, and developed a Flutter-based mobile application for remote monitoring and control of device parameters.",
    result:
      "Delivered a fully integrated IoT humidifier prototype with app connectivity, local HMI control, sensor-based automation, and optimized power electronics, demonstrating expertise in embedded IoT design, power management, PCB development, and connected consumer electronics.",
    tags: ["IoT", "Flutter", "TI Buck / Buck-Boost", "HMI Display", "Power Electronics"],
  },
  {
    slug: "led-torch",
    title: "Compact USB-C Rechargeable LED Torch Module",
    tagline:
      "Fully SMD design squeezed into a 55 × 15 × 7 mm envelope, optimized for JLCPCB/PCBWay production.",
    image: `${base}boards/led-torch.webp`,
    what:
      "Designed a miniature rechargeable LED torch module for integration into a multi-tool accessory, featuring LiPo battery power, USB-C charging, tactile control, and constant-current LED drive within a compact aluminium enclosure.",
    how:
      "Developed a fully SMD PCB design optimized for a 55 × 15 × 7 mm mechanical envelope, integrating LiPo charging and protection circuitry, USB-C power input, charge indication, low-profile switching, and a constant-current LED driver while maintaining strict height and component placement constraints.",
    result:
      "Delivered a manufacturing-ready compact LED torch module optimized for JLCPCB/PCBWay production, demonstrating expertise in miniaturized PCB layout, power management, SMD integration, and mechanical-electrical product design.",
    tags: ["USB-C", "LiPo Charging", "Constant-Current Driver", "Full SMD", "DFM"],
  },
  {
    slug: "camera-ring",
    title: "Miniature Wearable Camera Ring",
    tagline:
      "ESP32-PICO-MINI-02 and HM01B0 sensor packed into a signet-style wearable enclosure.",
    image: `${base}boards/camera-ring.webp`,
    what:
      "Designed a compact wearable camera ring integrating an ESP32-PICO-MINI-02, Himax HM01B0 image sensor, LiPo battery, and onboard storage within a signet-style enclosure for portable image capture.",
    how:
      "Developed the embedded electronics around a low-power ESP32 SoC, integrated the miniature camera, battery, storage, and tactile button, and created a compact 3D enclosure to accommodate all components while maintaining a wearable form factor.",
    result:
      "Delivered a compact proof-of-concept wearable integrating embedded electronics, power management, and mechanical design, demonstrating expertise in miniaturized PCB integration, wearable product development, and rapid prototyping.",
    tags: ["ESP32-PICO-MINI-02", "Himax HM01B0", "Wearable", "LiPo", "3D Enclosure"],
  },
]
