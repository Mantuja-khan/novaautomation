import { stats } from '../data/content.js'
import Icon from './Icon.jsx'
import './Stats.css'

export default function Stats() {
  return (
    <section className="stats">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <Icon name={stat.icon} />
          <div>
            <strong>{stat.value}</strong>
            <small>{stat.label}</small>
          </div>
        </div>
      ))}
    </section>
  )
}
