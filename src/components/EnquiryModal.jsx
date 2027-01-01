import { useEffect, useState } from 'react'
import { contact } from '../data/content.js'
import './EnquiryModal.css'

export default function EnquiryModal({ product, onClose }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    quantity: '1',
    notes: '',
  })

  useEffect(() => {
    setSent(false)
    if (product) {
      setForm({
        name: '',
        phone: '',
        email: '',
        company: '',
        quantity: '1',
        notes: `I am interested in ${product.name}. Please share price and specifications.`,
      })
    }
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])

  if (!product) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanPhone = contact.phone.replace(/\D/g, '')
    const lines = [
      `*New Product Enquiry — Nova Automation*`,
      `*Product:* ${product.name}`,
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      form.email ? `*Email:* ${form.email}` : null,
      form.company ? `*Company:* ${form.company}` : null,
      `*Quantity:* ${form.quantity}`,
      `*Message:* ${form.notes}`,
    ]
      .filter(Boolean)
      .join('\n')

    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <div className="enquiry-overlay" role="dialog" aria-modal="true" aria-labelledby="enquiry-title" onClick={onClose}>
      <div className="enquiry-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="enquiry-modal__close" aria-label="Close enquiry form" onClick={onClose}>
          ✕
        </button>

        <div className="enquiry-modal__product">
          <div className="enquiry-modal__img-wrap">
            <img src={product.image} alt={product.name} />
          </div>
          <div>
            <p className="eyebrow">PRODUCT ENQUIRY</p>
            <h2 id="enquiry-title">{product.name}</h2>
            <p className="enquiry-modal__desc">{product.description}</p>
          </div>
        </div>

        {sent ? (
          <div className="enquiry-modal__success">
            <strong>Enquiry Ready!</strong>
            <p>Your enquiry for <b>{product.name}</b> has been prepared to send to Nova Automation on WhatsApp.</p>
            <button type="button" className="product-btn product-btn--enquiry" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="enquiry-modal__form" onSubmit={handleSubmit}>
            <div className="enquiry-form__row">
              <div className="enquiry-form__field">
                <label htmlFor="enq-name">Your Name *</label>
                <input
                  id="enq-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="enquiry-form__field">
                <label htmlFor="enq-phone">Phone Number *</label>
                <input
                  id="enq-phone"
                  type="tel"
                  required
                  placeholder="+91 85709 58599"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="enquiry-form__row">
              <div className="enquiry-form__field">
                <label htmlFor="enq-email">Email</label>
                <input
                  id="enq-email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="enquiry-form__field">
                <label htmlFor="enq-company">Company Name</label>
                <input
                  id="enq-company"
                  type="text"
                  placeholder="Your company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
            </div>

            <div className="enquiry-form__field">
              <label htmlFor="enq-qty">Estimated Quantity</label>
              <input
                id="enq-qty"
                type="number"
                min="1"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              />
            </div>

            <div className="enquiry-form__field">
              <label htmlFor="enq-notes">Requirement / Message *</label>
              <textarea
                id="enq-notes"
                rows="3"
                required
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <button type="submit" className="enquiry-modal__submit">
              Send Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
