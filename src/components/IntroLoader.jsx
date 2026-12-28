import { useEffect, useState } from 'react'
import novaLogo from '../assets/nova-logo.png'
import './IntroLoader.css'

const NOVA_LETTERS = [
  { char: 'N', tx: '-140px', ty: '-95px', rot: '-26deg' },
  { char: 'O', tx: '-55px', ty: '110px', rot: '22deg' },
  { char: 'V', tx: '65px', ty: '-120px', rot: '-18deg' },
  { char: 'A', tx: '145px', ty: '85px', rot: '24deg' },
]

const AUTOMATION_LETTERS = [
  { char: 'A', tx: '-160px', ty: '80px', rot: '-20deg' },
  { char: 'U', tx: '-110px', ty: '-75px', rot: '18deg' },
  { char: 'T', tx: '-70px', ty: '95px', rot: '-16deg' },
  { char: 'O', tx: '-25px', ty: '-90px', rot: '22deg' },
  { char: 'M', tx: '15px', ty: '105px', rot: '-14deg' },
  { char: 'A', tx: '55px', ty: '-80px', rot: '19deg' },
  { char: 'T', tx: '95px', ty: '90px', rot: '-21deg' },
  { char: 'I', tx: '125px', ty: '-95px', rot: '15deg' },
  { char: 'O', tx: '155px', ty: '75px', rot: '-18deg' },
  { char: 'N', tx: '190px', ty: '-70px', rot: '24deg' },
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
        const targetCx = rect.left + rect.width / 2
        const targetCy = rect.top + rect.height / 2
        const viewCx = window.innerWidth / 2
        const viewCy = window.innerHeight / 2
        // Scale down to match navbar logo width (~149px vs ~240px)
        const scale = Math.max(0.45, Math.min(0.85, rect.width / 235))
        setDockTransform({
          x: targetCx - viewCx,
          y: targetCy - viewCy,
          scale,
        })
      }
      setPhase('dock')
    }, 1150)

    const t3 = setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 1950)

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
        <img className="intro-loader__mark" src={novaLogo} alt="" />
        <div className="intro-loader__words">
          <div className="intro-loader__nova">
            {NOVA_LETTERS.map((item, idx) => (
              <span
                key={idx}
                style={{
                  '--tx': item.tx,
                  '--ty': item.ty,
                  '--rot': item.rot,
                  transitionDelay: `${idx * 45}ms`,
                }}
              >
                {item.char}
              </span>
            ))}
          </div>
          <div className="intro-loader__sub">
            {AUTOMATION_LETTERS.map((item, idx) => (
              <span
                key={idx}
                style={{
                  '--tx': item.tx,
                  '--ty': item.ty,
                  '--rot': item.rot,
                  transitionDelay: `${140 + idx * 30}ms`,
                }}
              >
                {item.char}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
