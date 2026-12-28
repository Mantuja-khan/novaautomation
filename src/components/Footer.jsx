import { company, contact, navLinks } from '../data/content.js'
import Icon from './Icon.jsx'
import Lines from './Lines.jsx'
import Logo from './Logo.jsx'
import './Footer.css'

export default function Footer({ onNavigate }) {
  const cleanPhone = contact.phone.replace(/\D/g, '')
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(contact.whatsappMessage)}`

  const handleLink = (e, pageId) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(pageId)
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer__brand">
        <Logo />
        <p className="footer__desc">
          {company.name} {company.suffix} delivers industrial robotics, PLCs, HMIs, VFDs,
          and turnkey factory automation solutions built for reliability.
        </p>
      </div>

      <div className="footer__column">
        <strong>NAVIGATION</strong>
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={(e) => handleLink(e, link.id)}>
            {link.label}
          </a>
        ))}
      </div>

      <div className="footer__column">
        <strong>PRODUCTS</strong>
        <a href="#products" onClick={(e) => handleLink(e, 'products')}>Safety Light Curtain</a>
        <a href="#products" onClick={(e) => handleLink(e, 'products')}>HMI &amp; PLC</a>
        <a href="#products" onClick={(e) => handleLink(e, 'products')}>VFD &amp; Servo Drive</a>
        <a href="#products" onClick={(e) => handleLink(e, 'products')}>Industrial Robot</a>
      </div>

      <div className="footer__social">
        <p><i /> CONNECT WITH US</p>
        <div>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Icon name="instagram" />
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Icon name="facebook" />
          </a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <Icon name="whatsapp" />
          </a>
        </div>
      </div>

      <div className="footer__motto">
        <p><Lines items={['A MORE', 'CAPABLE', 'TOMORROW.']} /></p>
        <i className="rule" />
      </div>
    </footer>
  )
}
