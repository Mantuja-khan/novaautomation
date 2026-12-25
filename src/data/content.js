// Website ka saara text yahan hai. Yahin badlo, poori site update ho jayegi.
import manufacturing from '../assets/c0.jpg'
import electronics from '../assets/c1.jpg'
import logistics from '../assets/c2.jpg'
import lifeSciences from '../assets/c3.jpg'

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
  { id: 'contact', label: 'Contact us' },
]

export const hero = {
  eyebrow: 'INTRODUCING',
  tagline: 'PRECISION MEETS POSSIBILITY.',
  description: ['A next-generation industrial manipulator', 'for a more capable, more agile world.'],
  motto: ['SMARTER. STRONGER.', 'MORE HUMAN POTENTIAL.'],
  motionTitle: ['360°', 'MOTION'],
  motionText: ['Six-axis freedom', 'for complex,', 'real-world tasks.'],
}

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
