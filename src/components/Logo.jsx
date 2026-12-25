import { company } from '../data/content.js'

export default function Logo() {
  return (
    <a className="logo" href="#top" aria-label={`${company.name} ${company.suffix}`}>
      <strong>{company.name}</strong>
      <small>
        {company.suffix.split('').map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </small>
    </a>
  )
}
