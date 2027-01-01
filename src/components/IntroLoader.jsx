import { useEffect, useState } from 'react'
import novaLogo from '../assets/nova-logo.png'
import './IntroLoader.css'

export default function IntroLoader({ onComplete }) {
  const [phase, setPhase] = useState('scatter') // scatter -> center -> dock -> done
  const [dockTransform, setDockTransform] = useState({ x: 0, y: 0, scale: 1 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setPhase('done')
      onComplete?.()
      return
    }

    const t1 = setTimeout(() => setPhase('center'), 60)

    const t2 = setTimeout(() => {
      const target = document.querySelector('.navbar__logo')
      if (target) {
        const rect = target.getBoundingClientRect()
        const targetCx = rect.left + rect.width / 2
        const targetCy = rect.top + rect.height / 2
        const viewCx = window.innerWidth / 2
        const viewCy = window.innerHeight / 2
        const scale = Math.max(0.4, Math.min(0.8, rect.width / 280))
        setDockTransform({
          x: targetCx - viewCx,
          y: targetCy - viewCy,
          scale,
        })
      }
      setPhase('dock')
    }, 1050)

    const t3 = setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 1850)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete])

  if (phase === 'done') return null

  const dockStyle =
    phase === 'dock'
      ? {
          transform: `translate3d(${dockTransform.x}px, ${dockTransform.y}px, 0) scale(${dockTransform.scale})`,
        }
      : undefined

  return (
    <div className={`intro-loader is-${phase}`} aria-hidden="true">
      <div className="intro-loader__logo" style={dockStyle}>
        <img className="intro-loader__full-logo" src={novaLogo} alt="Nova Automation" />
      </div>
    </div>
  )
}
