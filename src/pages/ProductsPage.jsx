import heroImage from '../assets/hero.jpg'
import jointImage from '../assets/intel.jpg'
import { company, homeProducts } from '../data/content.js'
import Button from '../components/Button.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Features from '../components/Features.jsx'
import '../components/HomeProducts.css'
import './Pages.css'

export default function ProductsPage({ onNavigate }) {
  return (
    <div className="inner-page">
      <section className="page-cta">
        <img className="page-cta__bg" src={jointImage} alt="" />
        <div className="page-cta__inner">
          <p className="eyebrow">{company.name} {company.suffix}</p>
          <h1>Our Products</h1>
          <p>
            Explore our complete range of industrial automation products including Safety Light
            Curtains, HMI, PLC, PID, VFD, Servo Motors &amp; Drives, Encoders, Temperature Controllers, and Industrial Robots.
          </p>
          <div className="page-cta__actions">
            <Button onClick={() => onNavigate('contact')}>Get Pricing &amp; Specs</Button>
          </div>
        </div>
      </section>

      <section className="home-products">
        <div className="home-products__head">
          <div>
            <p className="eyebrow">COMPLETE LINEUP</p>
            <h2>Industrial Automation Products</h2>
          </div>
          <Button onClick={() => onNavigate('contact')}>Request Quote</Button>
        </div>

        <div className="home-products__grid">
          {homeProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEnquiry={() => onNavigate('contact')}
            />
          ))}
        </div>
      </section>

      <section className="product-showcase">
        <div className="product-showcase__image">
          <img src={heroImage} alt={`${company.product} ${company.model}`} />
        </div>
        <div className="product-showcase__info">
          <p className="eyebrow">FLAGSHIP SYSTEM</p>
          <h2>Built for Demanding Workcells</h2>
          <p>
            Our flagship {company.product} {company.model} delivers 1,400 mm reach and up to 10 kg
            payload in a compact footprint, combining adaptive gripping with AI-assisted motion control.
          </p>
          <Button onClick={() => onNavigate('solutions')}>View Industry Solutions</Button>
        </div>
      </section>

      <Features />
    </div>
  )
}
