import { homeAbout } from '../data/content.js'
import Button from './Button.jsx'
import AboutProductSlider from './AboutProductSlider.jsx'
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

        <div className="home-about__action">
          <Button onClick={() => onNavigate('about')}>Read More About Us</Button>
        </div>
      </div>

      <AboutProductSlider />
    </section>
  )
}
