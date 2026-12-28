import { dealershipImages } from '../data/content.js'
import './Dealership.css'

export default function Dealership() {
  // Duplicate array once for seamless infinite right-to-left scrolling
  const trackItems = [...dealershipImages, ...dealershipImages]

  return (
    <section className="dealership" id="dealership">
      <div className="dealership__head">
        <p className="eyebrow">OUR DEALERSHIP</p>
        <h2>Authorized Dealership &amp; Industry Partners</h2>
      </div>

      <div className="dealership__marquee" aria-label="Dealership gallery">
        <div className="dealership__track">
          {trackItems.map((item, idx) => (
            <div className="dealership__item" key={`${item.alt}-${idx}`}>
              <img src={item.src} alt={item.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
