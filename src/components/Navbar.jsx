import { useState } from 'react'
import { navLinks } from '../data/content.js'
import Logo from './Logo.jsx'
import './Navbar.css'

export default function Navbar({ currentPage, onNavigate, overlay = false }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (e, pageId) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(pageId)
  }

  return (
    <header className={`navbar ${overlay ? 'navbar--overlay' : 'navbar--solid'}`}>
      <a
        href="#home"
        className="navbar__logo"
        onClick={(e) => handleNav(e, 'home')}
        aria-label="Nova Automation Home"
      >
        <Logo />
      </a>

      <button
        type="button"
        className={`navbar__toggle ${menuOpen ? 'is-open' : ''}`}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      {menuOpen && (
        <div
          className="navbar__backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav className={`navbar__nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <div className="navbar__drawer-head">
          <Logo />
          <button
            type="button"
            className="navbar__close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={currentPage === link.id ? 'is-active' : ''}
            onClick={(e) => handleNav(e, link.id)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
