import { industries, company } from '../data/content.js'
import Icon from './Icon.jsx'
import Lines from './Lines.jsx'
import './Industries.css'

export default function Industries({ onAction }) {
  return (
    <section className="industries" id="industries">
      <div className="industries__head">
        <div>
          <p className="eyebrow">REAL-WORLD IMPACT</p>
          <h2><Lines items={['One Platform.', 'Limitless Applications.']} /></h2>
        </div>
        <button className="text-link" onClick={() => onAction('View All Industries')}>
          View All Industries <Icon name="arrow" />
        </button>
      </div>

      <div className="industries__grid">
        {industries.map((item) => (
          <article className="card" key={item.title}>
            <img src={item.image} alt={`${company.product} ${company.model} in ${item.title}`} />
            <div className="card__body">
              <h3>{item.title}</h3>
              <p className="muted"><Lines items={item.text} /></p>
              <button aria-label={item.title} onClick={() => onAction(item.title)}>
                <Icon name="arrow" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
