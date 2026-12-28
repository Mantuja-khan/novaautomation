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

export const company = {
  name: 'NOVA',
  suffix: 'AUTOMATION',
  product: 'NOVA',
  model: 'X9',
}
const product = `${company.product} ${company.model}`

export const contact = {
  phone: '+919876543210',
  displayPhone: '+91 98765 43210',
  email: 'hello@nova-automation.com',
  address: 'Industrial Automation Park, Sector 18, Gurugram, India',
  hours: 'Mon – Sat, 9:00 AM – 6:30 PM IST',
  whatsappMessage: 'Hello Nova Automation, I would like to know more about NOVA X9.',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'solutions', label: 'Solutions' },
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
  highlights: [
    { value: '10+ Years', label: 'Automation Expertise' },
    { value: '250+', label: 'Systems Deployed' },
    { value: '24/7', label: 'Technical Support' },
  ],
}

export const homeProducts = [
  { id: 'safety-light-curtain', name: 'Safety Light Curtain', image: safetyLightCurtainImg },
  { id: 'hmi', name: 'HMI', image: hmiImg },
  { id: 'plc', name: 'PLC', image: plcImg },
  { id: 'pid', name: 'PID', image: pidImg },
  { id: 'vfd', name: 'VFD', image: vfdImg },
  { id: 'servo-motor-drive', name: 'Servo Motor & Drive', image: servoMotorDriveImg },
  { id: 'encoder', name: 'Encoder', image: encoderImg },
  { id: 'channel-mount-temp-controller', name: 'Channel Mount Temperature Controller', image: tempControllerImg },
  { id: 'industrial-robot', name: 'Industrial Robot', image: industrialRobotImg },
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
