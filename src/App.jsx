import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import HomeAbout from './components/HomeAbout.jsx'
import HomeProducts from './components/HomeProducts.jsx'
import Dealership from './components/Dealership.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import FloatingActions from './components/FloatingActions.jsx'
import IntroLoader from './components/IntroLoader.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import DealershipPage from './pages/DealershipPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const VALID_PAGES = new Set(['home', 'about', 'products', 'dealership', 'contact'])

function getInitialPage() {
  const hash = window.location.hash.replace('#', '').toLowerCase()
  return VALID_PAGES.has(hash) ? hash : 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage)
  const [popup, setPopup] = useState(null)
  const [introDone, setIntroDone] = useState(false)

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
    const leftSelectors = '.home-about__main, .about-split__content, .contact-info, .product-showcase__image, .home-products__head, .dealership__head'
    const rightSelectors = '.about-slider, .contact-form, .product-showcase__info, .home-products__footer'
    const alternatingSelectors = '.product-card, .dealership__item, .dealership-gallery__item, .feature, .footer > *'
    const upSelectors = '.page-cta, .footer'

    const leftEls = Array.from(document.querySelectorAll(leftSelectors))
    const rightEls = Array.from(document.querySelectorAll(rightSelectors))
    const altEls = Array.from(document.querySelectorAll(alternatingSelectors))
    const upEls = Array.from(document.querySelectorAll(upSelectors))

    leftEls.forEach((el) => {
      el.classList.remove('is-visible')
      el.classList.add('reveal-left')
    })

    rightEls.forEach((el) => {
      el.classList.remove('is-visible')
      el.classList.add('reveal-right')
    })

    altEls.forEach((el, idx) => {
      el.classList.remove('is-visible', 'reveal-left', 'reveal-right')
      el.classList.add(idx % 2 === 0 ? 'reveal-left' : 'reveal-right')
      el.style.transitionDelay = `${(idx % 4) * 70}ms`
    })

    upEls.forEach((el) => {
      el.classList.remove('is-visible')
      el.classList.add('reveal')
    })

    const allTargets = [...leftEls, ...rightEls, ...altEls, ...upEls]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    )

    allTargets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [currentPage])

  return (
    <>
      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}
      <main className={`page ${introDone ? 'is-intro-done' : 'is-intro-active'}`}>
        <Navbar currentPage={currentPage} onNavigate={navigate} overlay={currentPage === 'home'} />

        {currentPage === 'home' && (
          <>
            <Hero onNavigate={navigate} />
            <HomeAbout onNavigate={navigate} />
            <HomeProducts onNavigate={navigate} />
            <Dealership />
          </>
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'products' && <ProductsPage onNavigate={navigate} />}
        {currentPage === 'dealership' && <DealershipPage />}
        {currentPage === 'contact' && <ContactPage />}

        <Footer onNavigate={navigate} />
        <Modal title={popup} onClose={() => setPopup(null)} />
      </main>
      <FloatingActions />
    </>
  )
}
