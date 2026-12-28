import { dealershipImages } from '../data/content.js'
import './Dealership.css'

export default function Dealership() {
  const featuredDealers = dealershipImages.slice(0, 8)

  return (
    <section className="dealership" id="dealership">
      <div className="dealership__head">
        <p className="eyebrow">OUR DEALERSHIP</p>
        <h2>Authorized Dealership &amp; Industry Partners</h2>
      </div>

      <div className="dealership__grid" aria-label="Dealership gallery">
        {featuredDealers.map((item, idx) => (
          <div className="dealership__item" key={`${item.alt}-${idx}`}>
            <img src={item.src} alt={item.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}
