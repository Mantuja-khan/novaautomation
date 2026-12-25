import { contact } from '../data/content.js'
import './FloatingActions.css'

export default function FloatingActions() {
  const cleanPhone = contact.phone.replace(/\s+/g, '')
  const whatsappUrl = `https://wa.me/${cleanPhone.replace('+', '')}?text=${encodeURIComponent(contact.whatsappMessage)}`
  const telUrl = `tel:${cleanPhone}`

  return (
    <div className="floating-actions" aria-label="Quick Contact">
      <a
        className="floating-btn floating-btn--whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.04 3C8.86 3 3 8.7 3 15.7c0 2.5.75 4.93 2.16 7.01L3.7 28.9l6.43-1.64A13.15 13.15 0 0 0 16.04 28.4C23.22 28.4 29 22.7 29 15.7S23.22 3 16.04 3zm0 23.1c-2.08 0-4.1-.58-5.86-1.67l-.42-.26-3.82.97 1.02-3.68-.28-.44A10.42 10.42 0 0 1 5.34 15.7c0-5.73 4.8-10.39 10.7-10.39 5.9 0 10.7 4.66 10.7 10.39s-4.8 10.4-10.7 10.4zm5.87-7.79c-.32-.16-1.9-.92-2.2-1.02-.3-.11-.51-.16-.73.16-.22.32-.84 1.02-1.03 1.24-.19.21-.38.24-.7.08-.32-.16-1.36-.49-2.59-1.56-.96-.83-1.6-1.86-1.79-2.18-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.22-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.72-1-2.36-.26-.62-.53-.54-.73-.55h-.62c-.22 0-.56.08-.86.4-.3.32-1.13 1.08-1.13 2.63s1.16 3.06 1.32 3.27c.16.21 2.28 3.41 5.53 4.78.77.33 1.38.52 1.85.67.78.24 1.48.21 2.04.13.62-.09 1.9-.76 2.17-1.49.27-.73.27-1.36.19-1.49-.08-.13-.3-.21-.62-.37z"
          />
        </svg>
      </a>

      <a
        className="floating-btn floating-btn--call"
        href={telUrl}
        aria-label="Call Us"
        title="Call Us"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"
          />
        </svg>
      </a>
    </div>
  )
}
