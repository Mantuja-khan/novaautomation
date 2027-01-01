import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import HomeAbout from './components/HomeAbout.jsx'
import HomeProducts from './components/HomeProducts.jsx'
import Dealership from './components/Dealership.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import EnquiryModal from './components/EnquiryModal.jsx'
import FloatingActions from './components/FloatingActions.jsx'
import IntroLoader from './components/IntroLoader.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import DealershipPage from './pages/DealershipPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const VALID_PAGES = new Set(['home', 'about', 'products', 'dealership', 'contact'])

function parseHash() {
  const raw = window.location.hash.replace('#', '').toLowerCase()
  if (raw.startsWith('product/')) {
    return { page: 'product-detail', productId: raw.slice('product/'.length) }
  }
  return { page: VALID_PAGES.has(raw) ? raw : 'home', productId: null }
}

export default function App() {
  const initial = parseHash()
  const [currentPage, setCurrentPage] = useState(initial.page)
  const [selectedProductId, setSelectedProductId] = useState(initial.productId)
  const [popup, setPopup] = useState(null)
  const [enquiryProduct, setEnquiryProduct] = useState(null)
  const [introDone, setIntroDone] = useState(false)

  const navigate = (pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'home'
    setCurrentPage(target)
    setSelectedProductId(null)
    window.history.pushState(null, '', `#${target}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openProduct = (productId) => {
    setCurrentPage('product-detail')
    setSelectedProductId(productId)
    window.history.pushState(null, '', `#product/${productId}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash()
      setCurrentPage(parsed.page)
      setSelectedProductId(parsed.productId)
    }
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
            <HomeProducts onNavigate={navigate} onSelectProduct={openProduct} onEnquiry={setEnquiryProduct} />
            <Dealership />
          </>
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'products' && (
          <ProductsPage onNavigate={navigate} onSelectProduct={openProduct} onEnquiry={setEnquiryProduct} />
        )}
        {currentPage === 'product-detail' && (
          <ProductDetailPage
            productId={selectedProductId}
            onNavigate={navigate}
            onSelectProduct={openProduct}
            onEnquiry={setEnquiryProduct}
          />
        )}
        {currentPage === 'dealership' && <DealershipPage />}
        {currentPage === 'contact' && <ContactPage />}

        <Footer onNavigate={navigate} />
        <Modal title={popup} onClose={() => setPopup(null)} />
        <EnquiryModal product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />
      </main>
      <FloatingActions />
    </>
  )
}
