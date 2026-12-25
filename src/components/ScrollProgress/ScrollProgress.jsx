import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './ScrollProgress.css'
import zenyatta_walk_strip from '../../assets/zenyatta_walk_strip.png'
import zenyatta_transcendence_strip from '../../assets/zenyatta_transcendence_strip.png'

// Zenyatta uses his ultimate at the end of the page. The exit point sits a little
// higher so he doesn't flicker between forms when you hover around the bottom.
const TRANSCEND_AT = 0.995
const RETURN_AT = 0.97

const ScrollProgress = () => {
  const fillRef = useRef(null)
  const spriteRef = useRef(null)
  const rafRef = useRef(null)
  const [transcended, setTranscended] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (fillRef.current) {
      fillRef.current.style.clipPath = 'inset(0 0 100% 0)'
    }
    if (spriteRef.current) {
      spriteRef.current.style.top = '0%'
    }

    const tick = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0

      if (fillRef.current) {
        fillRef.current.style.clipPath = `inset(0 0 ${(1 - progress) * 100}% 0)`
      }
      if (spriteRef.current) {
        spriteRef.current.style.top = `${progress * 100}%`
      }

      setTranscended(current => progress >= (current ? RETURN_AT : TRANSCEND_AT))

      rafRef.current = window.requestAnimationFrame(tick)
    }

    rafRef.current = window.requestAnimationFrame(tick)

    return () => window.cancelAnimationFrame(rafRef.current)
  }, [location.pathname])

  return (
    <div
      className={`scroll-progress ${transcended ? 'scroll-progress--transcended' : ''}`}
      aria-hidden="true"
    >
      <div className="scroll-progress-track">
        <div className="scroll-progress-pellets" />
        <div ref={fillRef} className="scroll-progress-fill">
          <div className="scroll-progress-pellets" />
        </div>
      </div>
      <div ref={spriteRef} className="scroll-progress-sprite">
        <div
          className="scroll-progress-idle"
          style={{ backgroundImage: `url(${zenyatta_walk_strip})` }}
        />
        <div className="scroll-progress-ultimate">
          <div className="scroll-progress-aura" />
          <div
            className="scroll-progress-transcendence"
            style={{ backgroundImage: `url(${zenyatta_transcendence_strip})` }}
          />
        </div>
      </div>
    </div>
  )
}

export default ScrollProgress
