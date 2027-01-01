import { contact } from '../data/content.js'

export default function ProductCard({ product, onEnquiry, onSelect }) {
  const cleanPhone = contact.phone.replace(/\D/g, '')
  const message = `Hello Nova Automation, I would like an enquiry for ${product.name}.`
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`

  return (
    <article className="product-card">
      <div
        className="product-card__media product-card__clickable"
        onClick={onSelect}
        role={onSelect ? 'button' : undefined}
        tabIndex={onSelect ? 0 : undefined}
        onKeyDown={onSelect ? (e) => e.key === 'Enter' && onSelect() : undefined}
        title={onSelect ? `View ${product.name} details` : undefined}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card__body">
        <div>
          <h3
            className={onSelect ? 'product-card__clickable' : ''}
            onClick={onSelect}
          >
            {product.name}
          </h3>
          <p className="product-card__desc">{product.description}</p>
          {onSelect && (
            <button type="button" className="product-card__details-link" onClick={onSelect}>
              View Details &amp; Brands →
            </button>
          )}
        </div>
        <div className="product-card__actions">
          <a
            className="product-btn product-btn--whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <button
            type="button"
            className="product-btn product-btn--enquiry"
            onClick={onEnquiry}
          >
            Enquiry
          </button>
        </div>
      </div>
    </article>
  )
}
