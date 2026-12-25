import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Industries from './components/Industries.jsx'
import Banners from './components/Banners.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import FloatingActions from './components/FloatingActions.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import SolutionsPage from './pages/SolutionsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const VALID_PAGES = new Set(['home', 'about', 'products', 'solutions', 'contact'])

function getInitialPage() {
  const hash = window.location.hash.replace('#', '').toLowerCase()
  return VALID_PAGES.has(hash) ? hash : 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage)
  const [popup, setPopup] = useState(null)

  const navigate = (pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'home'
    setCurrentPage(target)
    window.history.pushState(null, '', `#${target}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getInitialPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll('.stats, .features, .industries, .intel, .cta, .footer')
    targets.forEach((el) => {
      el.classList.remove('is-visible')
      el.classList.add('reveal')
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [currentPage])

  return (
    <>
      <main className="page">
        <Navbar currentPage={currentPage} onNavigate={navigate} overlay={currentPage === 'home'} />

        {currentPage === 'home' && (
          <>
            <Hero onAction={setPopup} />
            <Features />
            <Industries onAction={setPopup} />
            <Banners onAction={setPopup} />
          </>
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'products' && <ProductsPage onNavigate={navigate} />}
        {currentPage === 'solutions' && <SolutionsPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage />}

        <Footer onNavigate={navigate} />
        <Modal title={popup} onClose={() => setPopup(null)} />
      </main>
      <FloatingActions />
    </>
  )
}
