import novaLogo from '../assets/nova-logo.png'
import { company } from '../data/content.js'

export default function Logo() {
  return (
    <span className="logo" aria-label={`${company.name} ${company.suffix}`}>
      <img className="logo__mark" src={novaLogo} alt="" />
      <span className="logo__text">
        <strong>{company.name}</strong>
        <small>
          {company.suffix.split('').map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </small>
      </span>
    </span>
  )
}
