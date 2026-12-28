import jointImage from '../assets/intel.jpg'
import { homeAbout } from '../data/content.js'
import Button from './Button.jsx'
import './HomeAbout.css'

export default function HomeAbout({ onNavigate }) {
  return (
    <section className="home-about" id="home-about">
      <div className="home-about__main">
        <p className="eyebrow">{homeAbout.eyebrow}</p>
        <h2>{homeAbout.title}</h2>
        {homeAbout.paragraphs.map((paragraph) => (
          <p className="muted home-about__para" key={paragraph}>{paragraph}</p>
        ))}

        <div className="home-about__highlights">
          {homeAbout.highlights.map((item) => (
            <div className="home-about__stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="home-about__action">
          <Button onClick={() => onNavigate('about')}>Read More About Us</Button>
        </div>
      </div>

      <div className="home-about__media">
        <img src={jointImage} alt="Nova Automation industrial robotics engineering" />
      </div>
    </section>
  )
}
