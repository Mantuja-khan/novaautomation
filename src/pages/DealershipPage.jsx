import { dealershipImages } from '../data/content.js'
import './Pages.css'

export default function DealershipPage() {
  return (
    <div className="inner-page">
      <section className="dealership-gallery" aria-label="Authorized Dealership">
        {dealershipImages.map((item, idx) => (
          <div className="dealership-gallery__item" key={`${item.alt}-${idx}`}>
            <img src={item.src} alt={item.alt} loading="lazy" />
          </div>
        ))}
      </section>
    </div>
  )
}
