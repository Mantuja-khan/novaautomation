import jointImage from '../assets/intel.jpg'
import { company, industries } from '../data/content.js'
import Button from '../components/Button.jsx'
import './Pages.css'

const extraDetails = {
  Manufacturing: 'High-speed machine tending, welding, and precision assembly with zero downtime.',
  Electronics: 'Static-safe, micron-level PCB handling, soldering, and delicate component placement.',
  Logistics: 'Automated palletizing, bin picking, and high-throughput warehouse material flow.',
  'Life Sciences': 'Cleanroom-ready automation for lab testing, pipetting, and pharmaceutical packaging.',
}

export default function SolutionsPage({ onNavigate }) {
  return (
    <div className="inner-page">
      <section className="page-cta">
        <img className="page-cta__bg" src={jointImage} alt="" />
        <div className="page-cta__inner">
          <p className="eyebrow">INDUSTRY SOLUTIONS</p>
          <h1>One Platform. Limitless Applications.</h1>
          <p>
            Tailored robotic automation cells engineered for manufacturing, electronics,
            logistics, and life sciences.
          </p>
          <div className="page-cta__actions">
            <Button onClick={() => onNavigate('contact')}>Discuss Your Use Case</Button>
          </div>
        </div>
      </section>

      <section className="solutions-section">
        <p className="eyebrow">WHERE {company.product} {company.model} EXCELS</p>
        <div className="solutions-grid">
          {industries.map((item) => (
            <article className="solution-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="solution-card__body">
                <h3>{item.title}</h3>
                <p>{extraDetails[item.title] || item.text.join(' ')}</p>
                <Button onClick={() => onNavigate('contact')}>Request Solution</Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
