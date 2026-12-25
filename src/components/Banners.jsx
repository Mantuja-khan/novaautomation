import jointImage from '../assets/intel.jpg'
import mountainImage from '../assets/cta.jpg'
import { company } from '../data/content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Lines from './Lines.jsx'
import './Banners.css'

const product = `${company.product} ${company.model}`

export default function Banners({ onAction }) {
  return (
    <>
      <section className="intel" id="intelligence">
        <div className="intel__text">
          <h2 className="caps"><Lines items={['INTELLIGENCE', 'IN EVERY MOTION']} /></h2>
          <p><Lines items={['AI-powered control. Real-world adaptability.', `${product} learns, adjusts, and performs`, 'with unmatched precision.']} /></p>
          <button className="intel__more" onClick={() => onAction('Learn More')}>
            <i /> Learn More <Icon name="arrow" />
          </button>
        </div>
        <img src={jointImage} alt={`Close-up of the ${product} joint`} />
        <div className="intel__quote">
          <p className="caps"><Lines items={['MORE', 'THAN A MACHINE.', 'A PLATFORM', 'FOR PROGRESS.']} /></p>
          <i className="rule" />
        </div>
      </section>

      <section className="cta">
        <img src={mountainImage} alt="" />
        <div className="cta__text">
          <h2 className="caps"><Lines items={['LET’S BUILD', 'A BRIGHTER TOMORROW.']} /></h2>
          <p className="muted">Discover how {product} can transform your operations.</p>
        </div>
        <div className="cta__actions">
          <Button onClick={() => onAction('Request a Demo')}>Request a Demo</Button>
          <button className="text-link" onClick={() => onAction('Talk to an Expert')}>
            <Icon name="chat" /> Talk to an Expert
          </button>
        </div>
      </section>
    </>
  )
}
