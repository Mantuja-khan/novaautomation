import { brandLogos, contact, homeProducts } from '../data/content.js'
import Button from '../components/Button.jsx'
import ProductCard from '../components/ProductCard.jsx'
import '../components/HomeProducts.css'
import './Pages.css'

export default function ProductDetailPage({ productId, onNavigate, onSelectProduct, onEnquiry }) {
  const product = homeProducts.find((item) => item.id === productId) || homeProducts[0]
  const cleanPhone = contact.phone.replace(/\D/g, '')
  const message = `Hello Nova Automation, I would like details & pricing for ${product.fullName || product.name}.`
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`

  const related = homeProducts.filter((item) => item.id !== product.id).slice(0, 3)

  return (
    <div className="inner-page">
      <div className="detail-breadcrumb">
        <button type="button" className="detail-back" onClick={() => onNavigate('products')}>
          ← Back to All Products
        </button>
      </div>

      <section className="product-detail">
        <div className="product-detail__media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail__info">
          <p className="eyebrow">PRODUCT DETAILS</p>
          <h1>{product.fullName || product.name}</h1>
          <p className="product-detail__lead">{product.details || product.description}</p>

          {product.brands?.length > 0 && (
            <div className="product-detail__brands">
              <strong>AVAILABLE IN BRANDS:</strong>
              <div className="brand-chips">
                {product.brands.map((brand) => {
                  const logo = brandLogos[brand]
                  return logo ? (
                    <span className="brand-chip brand-chip--logo" key={brand} title={brand}>
                      <img src={logo} alt={brand} />
                    </span>
                  ) : (
                    <span className="brand-chip" key={brand}>{brand}</span>
                  )
                })}
              </div>
            </div>
          )}

          {product.highlights?.length > 0 && (
            <div className="product-detail__highlights">
              <strong>KEY SPECIFICATIONS &amp; FEATURES:</strong>
              <ul>
                {product.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-detail__actions">
            <a
              className="product-btn product-btn--whatsapp detail-action-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Enquiry
            </a>
            <button
              type="button"
              className="product-btn product-btn--enquiry detail-action-btn"
              onClick={() => onEnquiry(product)}
            >
              Send Enquiry Form
            </button>
          </div>
        </div>
      </section>

      <section className="home-products detail-related">
        <div className="home-products__head">
          <div>
            <p className="eyebrow">EXPLORE MORE</p>
            <h2>Other Automation Products</h2>
          </div>
          <Button onClick={() => onNavigate('products')}>View All Products</Button>
        </div>

        <div className="home-products__grid">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onEnquiry={() => onEnquiry(item)}
              onSelect={() => onSelectProduct(item.id)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
