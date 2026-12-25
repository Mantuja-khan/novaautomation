import { useState } from 'react'
import ctaImage from '../assets/cta.jpg'
import { company, contact } from '../data/content.js'
import Button from '../components/Button.jsx'
import './Pages.css'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', companyName: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', companyName: '', message: '' })
  }

  return (
    <div className="inner-page">
      <section className="page-cta">
        <img className="page-cta__bg" src={ctaImage} alt="" />
        <div className="page-cta__inner">
          <p className="eyebrow">CONTACT US</p>
          <h1>Let’s Build a Smarter Facility Together.</h1>
          <p>
            Speak directly with our robotics engineers for custom automation quotes,
            live demonstrations, or technical support.
          </p>
        </div>
      </section>

      <section className="contact-grid">
        <div className="contact-info">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Talk to {company.name} {company.suffix}</h2>
          <p>
            Reach us via phone, WhatsApp, or email — or send your requirements using the form
            and our team will respond within 24 hours.
          </p>

          <div className="contact-cards">
            <div className="contact-item">
              <small>PHONE / WHATSAPP</small>
              <a href={`tel:${contact.phone}`}>{contact.displayPhone}</a>
            </div>
            <div className="contact-item">
              <small>EMAIL</small>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div className="contact-item">
              <small>ADDRESS</small>
              <strong>{contact.address}</strong>
            </div>
            <div className="contact-item">
              <small>WORKING HOURS</small>
              <strong>{contact.hours}</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Us a Message</h3>

          {submitted && (
            <div className="form-success" role="status">
              Thank you! Your inquiry has been received. Our automation team will contact you shortly.
            </div>
          )}

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-phone">Phone Number</label>
              <input
                id="contact-phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="contact-email">Work Email</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                type="text"
                placeholder="Company name"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Project Details</label>
            <textarea
              id="contact-message"
              rows="4"
              required
              placeholder="Tell us about your automation requirements..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <Button>Send Message</Button>
        </form>
      </section>
    </div>
  )
}
