import { useEffect, useState } from 'react'
import novaLogo from '../assets/nova-logo.png'
import './IntroLoader.css'

// 8 logo slices (4 columns x 2 rows) that fly in from left, right, top, bottom & corners
const LOGO_PARTS = [
  { clip: 'inset(0% 75% 50% 0%)', tx: '-190px', ty: '-130px', rot: '-24deg', delay: '0ms' },
  { clip: 'inset(0% 50% 50% 25%)', tx: '-60px', ty: '-170px', rot: '16deg', delay: '70ms' },
  { clip: 'inset(0% 25% 50% 50%)', tx: '80px', ty: '-160px', rot: '-18deg', delay: '120ms' },
  { clip: 'inset(0% 0% 50% 75%)', tx: '210px', ty: '-115px', rot: '26deg', delay: '50ms' },
  { clip: 'inset(50% 75% 0% 0%)', tx: '-210px', ty: '125px', rot: '22deg', delay: '90ms' },
  { clip: 'inset(50% 50% 0% 25%)', tx: '-75px', ty: '170px', rot: '-15deg', delay: '140ms' },
  { clip: 'inset(50% 25% 0% 50%)', tx: '75px', ty: '165px', rot: '19deg', delay: '60ms' },
  { clip: 'inset(50% 0% 0% 75%)', tx: '200px', ty: '130px', rot: '-22deg', delay: '110ms' },
]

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
        const stageEl = document.querySelector('.intro-loader__logo')
        const stageWidth = stageEl ? stageEl.getBoundingClientRect().width : 320
        const targetCx = rect.left + rect.width / 2
        const targetCy = rect.top + rect.height / 2
        const viewCx = window.innerWidth / 2
        const viewCy = window.innerHeight / 2
        const scale = Math.max(0.32, Math.min(0.85, rect.width / stageWidth))
        setDockTransform({
          x: targetCx - viewCx,
          y: targetCy - viewCy,
          scale,
        })
      }
      setPhase('dock')
    }, 1250)

    const t3 = setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 2100)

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
        <img className="intro-loader__sizer" src={novaLogo} alt="" />
        {LOGO_PARTS.map((part, idx) => (
          <img
            key={idx}
            src={novaLogo}
            alt={idx === 0 ? 'Nova Automation' : ''}
            className="intro-loader__part"
            style={{
              clipPath: part.clip,
              WebkitClipPath: part.clip,
              '--tx': part.tx,
              '--ty': part.ty,
              '--rot': part.rot,
              transitionDelay: part.delay,
            }}
          />
        ))}
      </div>
    </div>
  )
}
