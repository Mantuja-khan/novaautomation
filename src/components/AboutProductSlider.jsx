import { useEffect, useState } from 'react'
import { homeProducts } from '../data/content.js'
import './AboutProductSlider.css'

export default function AboutProductSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % homeProducts.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  const current = homeProducts[index]

  return (
    <div className="about-slider" aria-label="Product showcase">
      <div className="about-slider__stage">
        <img
          key={current.id}
          src={current.image}
          alt={current.name}
          className="about-slider__img"
        />
      </div>
      <div className="about-slider__bar">
        <span>{current.name}</span>
        <div className="about-slider__dots" aria-hidden="true">
          {homeProducts.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={idx === index ? 'is-active' : ''}
              onClick={() => setIndex(idx)}
              tabIndex={-1}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
