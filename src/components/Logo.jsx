import novaLogo from '../assets/nova-logo.png'
import { company } from '../data/content.js'

export default function Logo() {
  return (
    <span className="logo" aria-label={`${company.name} ${company.suffix}`}>
      <img className="logo__img" src={novaLogo} alt={`${company.name} ${company.suffix}`} />
    </span>
  )
}
