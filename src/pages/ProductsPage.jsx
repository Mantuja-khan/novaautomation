import heroImage from '../assets/hero.jpg'
import jointImage from '../assets/intel.jpg'
import { company } from '../data/content.js'
import Button from '../components/Button.jsx'
import Features from '../components/Features.jsx'
import './Pages.css'

export default function ProductsPage({ onNavigate }) {
  return (
    <div className="inner-page">
      <section className="page-cta">
        <img className="page-cta__bg" src={jointImage} alt="" />
        <div className="page-cta__inner">
          <p className="eyebrow">OUR FLAGSHIP PRODUCT</p>
          <h1>{company.product} {company.model} Six-Axis Manipulator</h1>
          <p>
            Built for speed, rigidity, and ultra-fine control. Discover the hardware and
            intelligent software architecture behind the {company.model}.
          </p>
          <div className="page-cta__actions">
            <Button onClick={() => onNavigate('contact')}>Get Pricing & Specs</Button>
          </div>
        </div>
      </section>

      <section className="product-showcase">
        <div className="product-showcase__image">
          <img src={heroImage} alt={`${company.product} ${company.model}`} />
        </div>
        <div className="product-showcase__info">
          <p className="eyebrow">PRECISION MEETS POSSIBILITY</p>
          <h2>Built for Demanding Workcells</h2>
          <p>
            The {company.product} {company.model} delivers 1,400 mm reach and up to 10 kg payload
            in a compact footprint, combining adaptive gripping with AI-assisted motion control.
          </p>
          <Button onClick={() => onNavigate('solutions')}>View Industry Solutions</Button>
        </div>
      </section>

      <Features />
    </div>
  )
}
