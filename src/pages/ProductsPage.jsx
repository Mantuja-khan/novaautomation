import jointImage from '../assets/intel.jpg'
import { company, homeProducts } from '../data/content.js'
import Button from '../components/Button.jsx'
import ProductCard from '../components/ProductCard.jsx'
import '../components/HomeProducts.css'
import './Pages.css'

export default function ProductsPage({ onNavigate, onSelectProduct, onEnquiry }) {
  return (
    <div className="inner-page">
      <section className="page-cta">
        <img className="page-cta__bg" src={jointImage} alt="" />
        <div className="page-cta__inner">
          <p className="eyebrow">{company.name} {company.suffix}</p>
          <h1>Our Products</h1>
          <p>
            Explore our complete range of industrial automation products including Safety Light
            Curtains, HMI, PLC, PID, VFD, Servo Motors &amp; Drives, Encoders, Temperature Controllers,
            Industrial Robots, LVDTs, Industrial Cameras, and Barcode Scanners.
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
              onSelect={() => onSelectProduct(product.id)}
              onEnquiry={() => onEnquiry(product)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
