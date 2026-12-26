import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './Preloader.css'
import zenyatta_transcendence_strip from '../../assets/zenyatta_transcendence_strip.png'
import { INNER_RING, FILL_INNER_RADIUS, filledPath, emptyPath, percentMarkup } from './ult_meter'

const PHOTO_WAIT_MS = 2500
const START_NUMBER = { __html: percentMarkup(0) }

// Plays once per visit. A script in index.html adds the `intro` class to <html> before the
// first paint, so the page never flashes and visitors without JavaScript never see this.
const Preloader = () => {
  const [done, setDone] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const page = document.documentElement
    const root = rootRef.current
    if (!root) return
    if (!page.classList.contains('intro')) {
      setDone(true)
      return
    }

    const q = gsap.utils.selector(root)
    const [meter] = q('.preloader-meter')
    const [backdrop] = q('.preloader-backdrop')
    const [number] = q('.preloader-number')
    const [filled] = q('.preloader-filled')
    const [empty] = q('.preloader-empty')
    const photo = document.querySelector('.hero-photo img')
    const unit = meter.getBoundingClientRect().width / 520
    const spriteScale = (unit * 520) / 230
    const state = { charge: 0, hole: 0, zoom: 1 }
    let photoTimer

    const drawCharge = () => {
      const amount = state.charge / 100
      filled.setAttribute('d', filledPath(amount))
      empty.setAttribute('d', emptyPath(amount))
      number.innerHTML = percentMarkup(Math.round(state.charge))
    }
    // The hole in the backdrop stays tucked just under the ring as both grow
    const drawOpening = () => {
      const radius = state.hole * (FILL_INNER_RADIUS + 4) * unit * state.zoom
      backdrop.style.background = `radial-gradient(circle, transparent ${radius}px, var(--bg) ${radius + 1}px)`
      meter.style.transform = `scale(${state.zoom})`
    }

    const finish = () => {
      try {
        sessionStorage.setItem('intro-seen', '1')
      } catch {
        // Storage can be blocked; the intro just plays again next time
      }
      page.classList.remove('intro')
      setDone(true)
    }

    let timeline
    const context = gsap.context(() => {
      timeline = gsap.timeline({ onComplete: finish })
      timeline
        .to(state, { charge: 100, duration: 1.25, ease: 'power1.in', onUpdate: drawCharge }, 0.1)
        .fromTo(filled, { fill: '#ffffff' }, { fill: '#eba934', duration: 0.35, immediateRender: false }, 1.36)
        .to([number, ...q('.preloader-inner')], { opacity: 0, duration: 0.15 }, 1.45)
        .fromTo(
          q('.preloader-sprite'),
          { scale: spriteScale * 0.5, opacity: 0, filter: 'brightness(4)' },
          { scale: spriteScale, opacity: 1, filter: 'brightness(1)', duration: 0.35, ease: 'back.out(1.6)' },
          1.5
        )
        .addLabel('open', 2.05)
        // On a slow connection, hold here until the photo has arrived
        .call(() => {
          if (!photo || photo.complete) return
          const resume = () => timeline.play()
          timeline.pause()
          photo.addEventListener('load', resume, { once: true })
          photo.addEventListener('error', resume, { once: true })
          photoTimer = setTimeout(resume, PHOTO_WAIT_MS)
        }, null, 'open')
        .to(state, { hole: 1, duration: 0.3, ease: 'power2.out', onUpdate: drawOpening }, 'open+=0.01')
        .to(q('.preloader-sprite'), { opacity: 0, duration: 0.25 }, 'open+=0.2')
        .to(
          state,
          {
            zoom: () => Math.hypot(window.innerWidth, window.innerHeight) / 2 / (FILL_INNER_RADIUS * unit) + 0.1,
            duration: 0.75,
            ease: 'power2.in',
            onUpdate: drawOpening,
          },
          'open+=0.2'
        )
        .from('.hero-heading', { y: 70, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }, 'open+=0.35')
        .from(
          '.hero-photo img, .hero-photo-edge',
          { scale: 1.12, duration: 1.1, ease: 'power3.out', clearProps: 'transform' },
          'open+=0.35'
        )
    })

    const skip = () => timeline.progress(1)
    const holdScroll = (event) => event.preventDefault()
    root.addEventListener('click', skip)
    root.addEventListener('wheel', holdScroll, { passive: false })
    root.addEventListener('touchmove', holdScroll, { passive: false })
    window.addEventListener('keydown', skip)

    return () => {
      clearTimeout(photoTimer)
      root.removeEventListener('click', skip)
      root.removeEventListener('wheel', holdScroll)
      root.removeEventListener('touchmove', holdScroll)
      window.removeEventListener('keydown', skip)
      context.revert()
    }
  }, [])

  if (done) return null

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader-backdrop" />
      <svg className="preloader-meter" viewBox="-260 -260 520 520">
        <path className="preloader-empty" d={emptyPath(0)} />
        <path className="preloader-filled" />
        <path className="preloader-inner" d={INNER_RING} />
        <g className="preloader-number" dangerouslySetInnerHTML={START_NUMBER} />
      </svg>
      <div
        className="preloader-sprite"
        style={{ backgroundImage: `url(${zenyatta_transcendence_strip})` }}
      />
    </div>
  )
}

export default Preloader
