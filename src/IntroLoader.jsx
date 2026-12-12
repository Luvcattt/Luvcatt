import { useEffect, useRef, useState } from 'react'
import ElectricLogo from './ElectricLogo.jsx'
import AeroShards from './AeroShards.jsx'
import { assetUrl } from './publicPath.js'

const LOAD_DURATION = 2000
const EXIT_DURATION = 460

function IntroLoader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [aeroReady, setAeroReady] = useState(false)
  const completeRef = useRef(onComplete)

  useEffect(() => {
    completeRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    let frameId = 0
    let exitTimer = 0
    const startedAt = performance.now()

    const update = (now) => {
      const next = Math.min(100, Math.round(((now - startedAt) / LOAD_DURATION) * 100))
      setProgress(next)
      if (next < 100) {
        frameId = requestAnimationFrame(update)
        return
      }
      setLeaving(true)
      exitTimer = window.setTimeout(() => completeRef.current?.(), EXIT_DURATION)
    }

    frameId = requestAnimationFrame(update)
    return () => {
      cancelAnimationFrame(frameId)
      clearTimeout(exitTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <div className={`intro-loader ${leaving ? 'is-leaving' : ''}`} role="status" aria-label="作品集正在加载">
      <div className="intro-loader-grid" aria-hidden="true" />
      <div className={`intro-aero-shards ${aeroReady ? 'is-ready' : ''}`} aria-hidden="true">
        <AeroShards
          shardColor="#8f64b0"
          accentColor="#e4b8ff"
          backgroundColor="transparent"
          placement="full"
          material="glass"
          markers="plus"
          count={1150}
          shardSize={1.08}
          spread={1.08}
          twist={1}
          billow={1.05}
          speed={1.12}
          scale={1.04}
          depthOfField={0.78}
          glow={0.68}
          grain={0.04}
          vignette={0.36}
          intro={false}
          mouseInteraction={false}
          pulseOnClick={false}
          holdToGather={false}
          dpr={1}
          onReady={() => setAeroReady(true)}
        />
      </div>
      <div className="intro-aero-ignition" aria-hidden="true" />
      <div className="intro-loader-shell">
        <div className="intro-loader-topline">
          <span>LIN JIAN / VISUAL</span>
          <span>PORTFOLIO · 2026</span>
        </div>

        <div className="intro-electric-stage" aria-hidden="true">
          <ElectricLogo
            src={assetUrl('intro-logo.svg')}
            color="#fff7ff"
            glowColor="#a273cc"
            scale={0.68}
            intensity={1.18}
            glow={1.25}
            thickness={1.45}
            strands={5}
            bend={0.72}
            crackle={1.65}
            arcs={1.25}
            flicker={0.52}
            fill={0.08}
            speed={2.35}
            interactive={false}
            theme="dark"
          />
          <div className="intro-wordmark">
            <span>LIN JIAN</span>
            <strong>VISUAL</strong>
          </div>
        </div>

        <div className="intro-progress" aria-label={`加载进度 ${progress}%`}>
          <div className="intro-progress-copy">
            <span>INITIALIZING PORTFOLIO</span>
            <strong>{String(progress).padStart(3, '0')}<small>%</small></strong>
          </div>
          <div className="intro-progress-track" aria-hidden="true">
            <i style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <div className="intro-progress-meta">
            <span>VIDEO · EDIT · STORY</span>
            <span>{progress < 100 ? 'LOADING ASSETS' : 'READY TO ENTER'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntroLoader
