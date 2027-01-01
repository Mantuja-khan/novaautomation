import { homeProducts } from '../data/content.js'
import Button from './Button.jsx'
import ProductCard from './ProductCard.jsx'
import './HomeProducts.css'

export default function HomeProducts({ onNavigate, onSelectProduct, onEnquiry }) {
  return (
    <section className="home-products" id="home-products">
      <div className="home-products__head">
        <div>
          <p className="eyebrow">OUR PRODUCTS</p>
          <h2>Industrial Automation Products</h2>
        </div>
        <Button onClick={() => onNavigate('products')}>View More</Button>
      </div>

      <div className="home-products__grid">
        {homeProducts.slice(0, 3).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={() => onSelectProduct(product.id)}
            onEnquiry={() => onEnquiry(product)}
          />
        ))}
      </div>

      <div className="home-products__footer">
        <Button variant="light" onClick={() => onNavigate('products')}>
          View More Products
        </Button>
      </div>
    </section>
  )
}
