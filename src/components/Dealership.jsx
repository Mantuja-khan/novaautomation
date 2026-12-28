import { dealershipImages } from '../data/content.js'
import './Dealership.css'

export default function Dealership() {
  return (
    <section className="dealership" id="dealership">
      <div className="dealership__head">
        <p className="eyebrow">OUR DEALERSHIP</p>
        <h2>Authorized Dealership &amp; Industry Partners</h2>
      </div>

      <div className="dealership__marquee" aria-label="Dealership gallery">
        <div className="dealership__track">
          <div className="dealership__group">
            {dealershipImages.map((item, idx) => (
              <div className="dealership__item" key={`g1-${item.alt}-${idx}`}>
                <img src={item.src} alt={item.alt} />
              </div>
            ))}
          </div>
          <div className="dealership__group" aria-hidden="true">
            {dealershipImages.map((item, idx) => (
              <div className="dealership__item" key={`g2-${item.alt}-${idx}`}>
                <img src={item.src} alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
