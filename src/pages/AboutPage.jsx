import heroImage from '../assets/hero.jpg'
import ctaImage from '../assets/cta.jpg'
import { company } from '../data/content.js'
import Button from '../components/Button.jsx'
import './Pages.css'

export default function AboutPage({ onNavigate }) {
  return (
    <div className="inner-page">
      {/* Top CTA Section */}
      <section className="page-cta">
        <img className="page-cta__bg" src={ctaImage} alt="" />
        <div className="page-cta__inner">
          <p className="eyebrow">ABOUT {company.name} {company.suffix}</p>
          <h1>Engineering the Future of Industrial Motion.</h1>
          <p>
            We build intelligent, high-precision robotic manipulators designed to empower
            modern factories, laboratories, and logistics hubs with effortless automation.
          </p>
          <div className="page-cta__actions">
            <Button onClick={() => onNavigate('products')}>Explore {company.product} {company.model}</Button>
            <Button variant="light" onClick={() => onNavigate('contact')}>Contact Us</Button>
          </div>
        </div>
      </section>

      {/* Left Content + Right Product Image */}
      <section className="about-split">
        <div className="about-split__content">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>Precision Engineering Meets Human Potential.</h2>
          <p>
            At {company.name} {company.suffix}, our mission is to bridge the gap between complex
            industrial automation and intuitive human collaboration. Every robotic system we
            engineer is crafted for continuous operation, micron-level repeatability, and rapid deployment.
          </p>
          <p>
            With over a decade of hands-on robotics and factory integration experience, we design
            turnkey cells—from 6-axis manipulators and adaptive grippers to AI vision picking and
            autonomous mobile robots—tailored to your exact production targets.
          </p>
          <p>
            From delicate electronics assembly and cleanroom life-science labs to heavy-duty
            manufacturing and logistics hubs, our team supports you from initial layout simulation
            through installation, operator training, and 24/7 technical maintenance.
          </p>

          <div className="about-split__points">
            <div className="about-split__point">
              <strong>±0.02 mm</strong>
              <span>Repeatability Accuracy</span>
            </div>
            <div className="about-split__point">
              <strong>6-Axis</strong>
              <span>Full Spatial Freedom</span>
            </div>
            <div className="about-split__point">
              <strong>10 kg</strong>
              <span>Maximum Payload</span>
            </div>
            <div className="about-split__point">
              <strong>24/7</strong>
              <span>Industrial Reliability</span>
            </div>
          </div>

          <i className="rule" />
        </div>

        <div className="about-split__media">
          <img
            src={heroImage}
            alt={`${company.product} ${company.model} industrial robotic arm`}
          />
        </div>
      </section>
    </div>
  )
}
