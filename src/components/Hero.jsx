import heroImage from '../assets/hero.jpg'
import novaLogo from '../assets/nova-logo.png'
import { company, hero } from '../data/content.js'
import Button from './Button.jsx'
import Lines from './Lines.jsx'
import './Hero.css'

export default function Hero({ onNavigate }) {
  return (
    <section className="hero" id="top">
      <img className="hero__image" src={heroImage} alt={`${company.name} ${company.suffix} robotic arm`} />

      <div className="hero__content">
        <div className="hero__brand-badge">
          <img src={novaLogo} alt={`${company.name} ${company.suffix} logo`} />
        </div>
        <div className="hero__copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="brand-font">{company.name} <em>{company.suffix}</em></h1>
          <p className="hero__tagline">{hero.tagline}</p>
          <p className="hero__text"><Lines items={hero.description} /></p>
          <div className="hero__buttons">
            <Button onClick={() => onNavigate('products')}>Our Products</Button>
            <Button variant="light" onClick={() => onNavigate('dealership')}>Authorized Dealership</Button>
          </div>
          <i className="rule" />
          <p className="hero__motto"><Lines items={hero.motto} /></p>
        </div>
      </div>

      <div className="motion">
        <svg viewBox="0 0 110 210" aria-hidden="true">
          <path d="M98 11C45 15 10 58 10 110s35 91 88 95" />
          <path className="motion__tip" d="M92 6l7 5-7 6M5 107l5 8 6-8M92 199l7 6-7 5" />
        </svg>
        <div>
          <strong><Lines items={hero.motionTitle} /></strong>
          <p><Lines items={hero.motionText} /></p>
        </div>
      </div>
    </section>
  )
}
