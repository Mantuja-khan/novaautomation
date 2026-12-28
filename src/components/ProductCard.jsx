import { contact } from '../data/content.js'

export default function ProductCard({ product, onEnquiry }) {
  const cleanPhone = contact.phone.replace(/\D/g, '')
  const message = `Hello Nova Automation, I would like an enquiry for ${product.name}.`
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card__body">
        <div>
          <h3>{product.name}</h3>
          <p className="product-card__desc">{product.description}</p>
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
