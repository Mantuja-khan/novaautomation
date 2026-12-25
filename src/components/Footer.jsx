import { company, footerColumns } from '../data/content.js'
import Icon from './Icon.jsx'
import Lines from './Lines.jsx'
import Logo from './Logo.jsx'
import './Footer.css'

const linkToPage = (columnTitle, link) => {
  if (link === 'About Us') return 'about'
  if (link === 'Contact') return 'contact'
  if (columnTitle === 'PRODUCTS') return 'products'
  if (columnTitle === 'SOLUTIONS') return 'solutions'
  return 'home'
}

export default function Footer({ onNavigate }) {
  const handleLink = (e, pageId) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(pageId)
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer__brand">
        <Logo />
        <p>{company.suffix} FOR A BRIGHTER TOMORROW.</p>
      </div>

      {footerColumns.map((column) => (
        <div className="footer__column" key={column.title}>
          <strong>{column.title}</strong>
          {column.links.map((link) => {
            const target = linkToPage(column.title, link)
            return (
              <a key={link} href={`#${target}`} onClick={(e) => handleLink(e, target)}>
                {link}
              </a>
            )
          })}
        </div>
      ))}

      <div className="footer__social">
        <p><i /> INNOVATION&ensp;/&ensp;INDUSTRY&ensp;/&ensp;HUMAN PROGRESS</p>
        <div>
          {['linkedin', 'youtube', 'x', 'instagram'].map((name) => (
            <a key={name} href="#top" aria-label={name}><Icon name={name} /></a>
          ))}
        </div>
      </div>

      <div className="footer__motto">
        <p><Lines items={['A MORE', 'CAPABLE', 'TOMORROW.']} /></p>
        <i className="rule" />
      </div>
    </footer>
  )
}
