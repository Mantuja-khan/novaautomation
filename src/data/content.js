// Website ka saara text yahan hai. Yahin badlo, poori site update ho jayegi.
import manufacturing from '../assets/c0.jpg'
import electronics from '../assets/c1.jpg'
import logistics from '../assets/c2.jpg'
import lifeSciences from '../assets/c3.jpg'

import safetyLightCurtainImg from '../assets/products/safety-light-curtain.png'
import hmiImg from '../assets/products/hmi.png'
import plcImg from '../assets/products/plc.png'
import pidImg from '../assets/products/pid.png'
import vfdImg from '../assets/products/vfd.png'
import servoMotorDriveImg from '../assets/products/servo-motor-drive.png'
import encoderImg from '../assets/products/encoder.png'
import tempControllerImg from '../assets/products/temperature-controller.png'
import industrialRobotImg from '../assets/products/industrial-robot.png'
import lvdtImg from '../assets/products/lvdt.png'
import industrialCamerasImg from '../assets/products/industrial-cameras.png'
import barcodeScannersImg from '../assets/products/barcode-scanners.png'
import panelMountSmpsImg from '../assets/products/panel-mount-smps.png'

import deltaLogo from '../assets/dealership/delta.png'
import baumerLogo from '../assets/dealership/baumer.png'
import sickLogo from '../assets/dealership/sick.png'
import leuzeLogo from '../assets/dealership/leuze.png'
import autonicsLogo from '../assets/dealership/autonics.png'
import yaskawaLogo from '../assets/dealership/yaskawa.png'
import siemensLogo from '../assets/dealership/siemens.jpg'
import pilzLogo from '../assets/dealership/pilz.png'
import flukeLogo from '../assets/dealership/fluke.png'
import honeywellLogo from '../assets/dealership/honeywell.png'
import phoenixLogo from '../assets/dealership/phoenix-contact.png'
import schneiderLogo from '../assets/dealership/schneider.png'
import invtLogo from '../assets/dealership/invt.png'
import gefranLogo from '../assets/dealership/gefran.png'

import brandAbb from '../assets/brands/abb.png'
import brandAutonics from '../assets/brands/autonics.jpg'
import brandBaumer from '../assets/brands/baumer.jpg'
import brandDelta from '../assets/brands/delta.jpg'
import brandGefran from '../assets/brands/gefren.jpg'
import brandHoneywell from '../assets/brands/honeywell.jpg'
import brandInvt from '../assets/brands/invt.jpg'
import brandLeuze from '../assets/brands/leuze.png'
import brandMitsubishi from '../assets/brands/mitsubhisi.jpg'
import brandOmron from '../assets/brands/omron.jpg'
import brandOrbital from '../assets/brands/orbical.webp'
import brandPhoenix from '../assets/brands/pheonix.jpg'
import brandPilz from '../assets/brands/pilz.png'
import brandSchneider from '../assets/brands/scheinder.png'
import brandSick from '../assets/brands/sick.jpg'
import brandSiemens from '../assets/brands/siemens.jpg'
import brandTurck from '../assets/brands/truck.png'
import brandYaskawa from '../assets/brands/yaskawa.webp'
import brandDanfoss from '../assets/brands/danfoss.png'
import brandFujiElectric from '../assets/brands/fuji-electric.png'
import brandAllenBradley from '../assets/brands/allen-bradley.jpg'
import brandPepperlFuchs from '../assets/brands/pepperl-fuchs.png'
import brandMabi from '../assets/brands/mabi.png'
import brandFanuc from '../assets/brands/fanuc.png'
import brandKuka from '../assets/brands/kuka.png'
import brandRedInfra from '../assets/brands/red-infra.png'
import brandCognex from '../assets/brands/cognex.png'
import brandDatalogic from '../assets/brands/datalogic.png'
import brandKeyence from '../assets/brands/keyence.png'

export const brandLogos = {
  ABB: brandAbb,
  'Allen-Bradley': brandAllenBradley,
  Autonics: brandAutonics,
  Baumer: brandBaumer,
  Cognex: brandCognex,
  Danfoss: brandDanfoss,
  Datalogic: brandDatalogic,
  Delta: brandDelta,
  Fanuc: brandFanuc,
  'Fuji Electric': brandFujiElectric,
  Gefran: brandGefran,
  Honeywell: brandHoneywell,
  INVT: brandInvt,
  Keyence: brandKeyence,
  KUKA: brandKuka,
  Leuze: brandLeuze,
  MABI: brandMabi,
  Mitsubishi: brandMitsubishi,
  'Mitsubishi Electric': brandMitsubishi,
  Omron: brandOmron,
  ORBITAL: brandOrbital,
  'Pepperl+Fuchs': brandPepperlFuchs,
  'Phoenix Contact': brandPhoenix,
  Pilz: brandPilz,
  'Red Infra': brandRedInfra,
  Schneider: brandSchneider,
  'Schneider Electric': brandSchneider,
  SICK: brandSick,
  Siemens: brandSiemens,
  Turck: brandTurck,
  Yaskawa: brandYaskawa,
}

export const company = {
  name: 'NOVA',
  suffix: 'AUTOMATION',
  product: 'NOVA',
  model: 'X9',
}
const product = `${company.product} ${company.model}`

export const contact = {
  phone: '+918570958599',
  displayPhone: '+91 85709 58599',
  email: 'hello@nova-automation.com',
  address: 'Industrial Automation Park, Sector 18, Gurugram, India',
  hours: 'Mon – Sat, 9:00 AM – 6:30 PM IST',
  whatsappMessage: 'Hello Nova Automation, I would like to know more about your products.',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'dealership', label: 'Dealership' },
  { id: 'contact', label: 'Contact us' },
]

export const hero = {
  eyebrow: 'INDUSTRIAL ROBOTICS & AUTOMATION',
  tagline: 'PRECISION MEETS POSSIBILITY.',
  description: [
    'Nova Automation delivers next-generation robotic manipulators,',
    'adaptive grippers, and turnkey industrial automation solutions',
    'engineered for higher throughput, safety, and round-the-clock reliability.',
  ],
  motto: ['SMARTER FACTORIES.', 'RELIABLE AUTOMATION.'],
  motionTitle: ['360°', 'MOTION'],
  motionText: ['End-to-end', 'automation for', 'modern industry.'],
}

export const homeAbout = {
  eyebrow: 'ABOUT US',
  title: 'Engineering Smarter Industrial Automation.',
  paragraphs: [
    'Nova Automation specializes in high-precision 6-axis robotic arms, smart grippers, and custom factory automation systems designed for modern production lines.',
    'From concept and simulation to installation and 24/7 after-sales support, our engineering team helps manufacturers boost productivity, reduce downtime, and achieve consistent micron-level quality.',
  ],
}

export const homeProducts = [
  {
    id: 'safety-light-curtain',
    name: 'Safety Light Curtain',
    fullName: 'Safety Sensor / Safety Light Curtain Sensor',
    image: safetyLightCurtainImg,
    description: 'High-speed optical safety barrier protecting operators around hazardous machinery and automated cells.',
    details: 'Industrial safety light curtains and optical safety sensors designed to safeguard press machines, robotic workcells, and automated assembly lines with instant beam interruption detection.',
    brands: ['Delta', 'SICK', 'ORBITAL', 'Omron', 'Red Infra'],
    highlights: ['Type 4 / Type 2 safety compliance', 'Fast response time & high immunity to ambient light', 'Finger, hand, and body protection ranges'],
  },
  {
    id: 'hmi',
    name: 'HMI',
    fullName: 'HMI (Human Machine Interface)',
    image: hmiImg,
    description: 'Industrial touch-screen operator panels for real-time machine monitoring, alarms, and process control.',
    details: 'High-resolution industrial Human Machine Interface panels offering intuitive visualization, recipe management, alarm logging, and seamless multi-protocol PLC connectivity.',
    brands: ['Delta', 'Siemens', 'Mitsubishi Electric', 'Schneider Electric', 'Omron', 'ABB', 'Allen-Bradley', 'Phoenix Contact'],
    highlights: ['4.3" to 15" widescreen TFT touch displays', 'Ethernet, RS-232/485, and Modbus/Profinet support', 'IP65 rugged front bezel for factory floors'],
  },
  {
    id: 'plc',
    name: 'PLC',
    fullName: 'PLC (Programmable Logic Controller)',
    image: plcImg,
    description: 'Reliable programmable logic controllers for fast, deterministic factory and sequential automation.',
    details: 'Modular and compact Programmable Logic Controllers engineered for high-speed discrete, motion, and process control across manufacturing, packaging, and material handling.',
    brands: ['Delta', 'Siemens', 'Mitsubishi Electric', 'Schneider Electric', 'Omron', 'INVT', 'ABB'],
    highlights: ['High-speed I/O, pulse output & analog expansion', 'Built-in Ethernet, CANopen & Modbus communication', 'Scalable from micro PLCs to redundant racks'],
  },
  {
    id: 'pid',
    name: 'PID',
    fullName: 'PID (Proportional Integral Derivative Controller)',
    image: pidImg,
    description: 'Precision digital PID controllers engineered for accurate temperature, pressure, and process regulation.',
    details: 'Microprocessor-based PID temperature and process controllers featuring auto-tuning, dual PV/SV displays, and universal sensor inputs for tight thermal and process stability.',
    brands: ['Delta', 'Autonics', 'Omron', 'Selec', 'Siemens', 'Fuji Electric'],
    highlights: ['Universal thermocouple & RTD inputs', 'Relay, SSR, and 4–20 mA / 0–10 V control outputs', 'Fast auto-tuning with dual LED display'],
  },
  {
    id: 'vfd',
    name: 'VFD',
    fullName: 'VFD (Variable Frequency Drive)',
    image: vfdImg,
    description: 'Energy-efficient variable frequency drives delivering smooth motor speed, torque, and soft-start control.',
    details: 'Heavy-duty AC Variable Frequency Drives providing precise motor speed and torque regulation, reduced energy consumption, and built-in overload and phase protection.',
    brands: ['Delta', 'INVT', 'Siemens', 'Schneider', 'Mitsubishi', 'ABB', 'Fuji Electric', 'Danfoss'],
    highlights: ['Sensorless vector & V/f control modes', 'Single-phase and three-phase power ratings', 'Built-in PID, braking chopper & RS-485 Modbus'],
  },
  {
    id: 'servo-motor-drive',
    name: 'Servo Motor & Drive',
    fullName: 'Servo System (Servo Drive and Servo Motor System)',
    image: servoMotorDriveImg,
    description: 'High-response servo motors and drives built for accurate positioning and synchronized motion.',
    details: 'Closed-loop AC Servo Motor and Drive systems delivering ultra-fast dynamic response, high-resolution encoder feedback, and electronic cam/gear synchronization.',
    brands: ['Delta', 'INVT', 'Mitsubishi Electric', 'Siemens', 'Schneider Electric', 'Omron', 'Yaskawa', 'ABB'],
    highlights: ['High-resolution absolute & incremental encoders', 'EtherCAT, CANopen & pulse/direction control', 'Low-inertia to high-torque motor frames'],
  },
  {
    id: 'encoder',
    name: 'Encoder',
    fullName: 'Industrial Encoders',
    image: encoderImg,
    description: 'Heavy-duty rotary encoders providing exact speed, angle, and position feedback in harsh environments.',
    details: 'Incremental and absolute rotary encoders built to deliver accurate speed, length, and angular position feedback for motors, conveyors, CNC axes, and packaging machines.',
    brands: ['Baumer', 'SICK', 'Omron', 'Autonics', 'Pepperl+Fuchs', 'Turck', 'IFM'],
    highlights: ['Solid shaft and hollow shaft mounting options', 'TTL, HTL, SSI, and PROFINET/EtherNet interfaces', 'IP65/IP67 shock and vibration resistant housing'],
  },
  {
    id: 'channel-mount-temp-controller',
    name: 'Channel Mount Temperature Controller',
    fullName: 'Channel Mount Temperature & Thyristor Power Controller',
    image: tempControllerImg,
    description: 'Compact multi-channel digital controllers for precise thermal and tension regulation on production lines.',
    details: 'High-precision Thyristor Power Controllers and DIN-rail / channel-mount temperature controllers engineered for furnaces, extruders, heaters, and web tension lines.',
    brands: ['Autonics', 'BTH', 'Gefran'],
    highlights: ['Phase-angle and zero-crossing firing control', 'Soft-start and current-limit heater protection', 'Compact panel & DIN-rail mounting'],
  },
  {
    id: 'industrial-robot',
    name: 'Industrial Robot',
    fullName: 'Industrial Robot (6-Axis Manipulator)',
    image: industrialRobotImg,
    description: 'Six-axis industrial robotic arms engineered for high-speed assembly, welding, and material handling.',
    details: 'High-speed, high-repeatability 6-axis industrial robots designed for welding, pick-and-place, palletizing, machine tending, and automated assembly cells.',
    brands: ['Yaskawa', 'ABB', 'MABI', 'Fanuc', 'KUKA'],
    highlights: ['High repeatability down to ±0.02 mm', 'Flexible payload and reach configurations', 'Turnkey cell integration and safety fencing'],
  },
  {
    id: 'lvdt',
    name: 'LVDT',
    fullName: 'LVDT (Linear Variable Differential Transformer)',
    image: lvdtImg,
    description: 'High-accuracy linear displacement transducers for repeatable position measurement in industrial automation.',
    details: 'Precision linear displacement transducers and potentiometric position sensors built for hydraulic cylinders, injection molding, testing rigs, and press stroke monitoring.',
    brands: ['Gefran', 'Novotechnik', 'Balluff'],
    highlights: ['High linearity and infinite resolution', 'Analog 0–10 V, 4–20 mA & digital outputs', 'IP67 sealed rugged aluminum housing'],
  },
  {
    id: 'industrial-cameras',
    name: 'Industrial Cameras',
    fullName: 'Industrial Machine Vision Cameras & Optics',
    image: industrialCamerasImg,
    description: 'High-resolution machine vision cameras and optics for automated inspection, guidance, and quality checks.',
    details: 'Area-scan and line-scan industrial vision cameras with precision C-mount lenses for defect detection, dimensional gauging, OCR verification, and robot vision guidance.',
    brands: ['Basler', 'Cognex', 'SICK', 'Omron', 'Keyence'],
    highlights: ['GigE Vision & USB3 Vision high-speed interfaces', 'Global shutter CMOS sensors for moving lines', 'Compatible with precision telecentric & C-mount lenses'],
  },
  {
    id: 'barcode-scanners',
    name: 'Barcode Scanners',
    fullName: 'Industrial Fixed & Handheld Barcode Scanners',
    image: barcodeScannersImg,
    description: 'Fast industrial 1D/2D barcode readers for reliable traceability and high-speed packaging line scanning.',
    details: 'Rugged image-based 1D/2D barcode and DataMatrix readers engineered to decode damaged, low-contrast, or DPM codes on high-speed conveyor and packaging lines.',
    brands: ['SICK', 'Cognex', 'Datalogic', 'Keyence', 'Honeywell'],
    highlights: ['Reads 1D, 2D QR, and DataMatrix / DPM codes', 'Integrated LED illumination and autofocus optics', 'Ethernet/IP, Profinet & RS-232 connectivity'],
  },
  {
    id: 'panel-mount-smps',
    name: 'Panel Mount SMPS',
    fullName: 'Panel Mount SMPS (Switched Mode Power Supply)',
    image: panelMountSmpsImg,
    description: 'Industrial panel-mount switched mode power supply delivering stable 12V/24V DC output with overload protection.',
    details: 'High-efficiency Panel Mount Switched Mode Power Supplies (SMPS) engineered for industrial control panels, PLCs, HMIs, and automation cabinets with universal AC input and built-in short-circuit, over-voltage, and thermal protection.',
    brands: ['Delta', 'Mean Well', 'Siemens', 'Phoenix Contact', 'Omron'],
    highlights: ['Universal AC input (100–240V AC, 50/60Hz)', 'Regulated 12V / 24V DC output with fine voltage adjustment', 'Over-voltage, overload & short-circuit protection'],
  },
]

export const extraStockProducts = [
  {
    id: 'smps',
    name: 'SMPS (Switched Mode Power Supply)',
    description: 'Industrial DIN-rail and panel-mount DC power supplies with high efficiency, overload protection, and stable 24V DC output.',
    brands: ['Delta', 'Mean Well', 'Siemens', 'Phoenix Contact', 'Omron'],
  },
  {
    id: 'relays-modules',
    name: 'Industrial Relays & Interface Modules',
    description: 'DIN-rail electromechanical & solid-state relays, terminal blocks, and interface modules for reliable panel wiring and signal isolation.',
    brands: ['Omron', 'Schneider Electric', 'Siemens', 'Phoenix Contact', 'Finder', 'Weidmüller', 'ABB'],
  },
]

export const dealershipImages = [
  { src: deltaLogo, alt: 'Delta' },
  { src: baumerLogo, alt: 'Baumer' },
  { src: sickLogo, alt: 'SICK' },
  { src: leuzeLogo, alt: 'Leuze' },
  { src: autonicsLogo, alt: 'Autonics' },
  { src: yaskawaLogo, alt: 'Yaskawa' },
  { src: siemensLogo, alt: 'Siemens' },
  { src: pilzLogo, alt: 'Pilz' },
  { src: flukeLogo, alt: 'Fluke' },
  { src: honeywellLogo, alt: 'Honeywell' },
  { src: phoenixLogo, alt: 'Phoenix Contact' },
  { src: schneiderLogo, alt: 'Schneider Electric' },
  { src: invtLogo, alt: 'INVT' },
  { src: gefranLogo, alt: 'Gefran' },
]

export const stats = [
  { icon: 'gauge', value: '±0.02 mm', label: 'REPEATABILITY' },
  { icon: 'weight', value: 'Up to 10 kg', label: 'PAYLOAD CAPACITY' },
  { icon: 'reach', value: 'Up to 1,400 mm', label: 'REACH' },
  { icon: 'cube', value: '6-Axis', label: 'FULL SPATIAL MOTION' },
]

export const intro = {
  eyebrow: 'BUILT TO PERFORM',
  title: ['Engineered', 'for a higher', 'standard.'],
  text: `${product} combines advanced engineering, intelligent control, and industrial-grade reliability to deliver exceptional performance in any environment.`,
}

export const features = [
  { icon: 'target', title: 'Precision Gripper', text: ['Adaptive handling', 'for delicate to', 'demanding tasks.'] },
  { icon: 'cube', title: 'Maximum Rigidity', text: ['Engineered for', 'long-life reliability', 'and smooth motion.'] },
  { icon: 'leaf', title: 'Compact Footprint', text: ['Maximum capability', 'in minimum space.'] },
]

export const industries = [
  { title: 'Manufacturing', image: manufacturing, text: ['Precision, speed, and', 'consistency.'] },
  { title: 'Electronics', image: electronics, text: ['Ultra-precise handling', 'for sensitive components.'] },
  { title: 'Logistics', image: logistics, text: ['Seamless automation', 'for smarter material flow.'] },
  { title: 'Life Sciences', image: lifeSciences, text: ['Reliable performance', 'in critical environments.'] },
]

export const footerColumns = [
  { title: 'PRODUCTS', links: [product, 'Accessories', 'Software', 'Documentation'] },
  { title: 'SOLUTIONS', links: ['Manufacturing', 'Logistics', 'Life Sciences', 'Custom Automation'] },
  { title: 'COMPANY', links: ['About Us', 'Careers', 'News', 'Contact'] },
]
