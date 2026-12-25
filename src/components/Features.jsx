import { features, intro, company } from '../data/content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Lines from './Lines.jsx'
import './Features.css'

export default function Features() {
  const explore = () => document.getElementById('industries').scrollIntoView()

  return (
    <section className="features" id="features">
      <div className="features__intro">
        <p className="eyebrow">{intro.eyebrow}</p>
        <h2><Lines items={intro.title} /></h2>
        <p className="muted">{intro.text}</p>
        <Button onClick={explore}>Explore the {company.model}</Button>
      </div>

      {features.map((feature) => (
        <article className="feature" key={feature.title}>
          <Icon name={feature.icon} />
          <h3>{feature.title}</h3>
          <p className="muted"><Lines items={feature.text} /></p>
          <i className="rule" />
        </article>
      ))}
    </section>
  )
}
