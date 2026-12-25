import React, { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Experience.css'
import Experience_Data from '../../assets/experience_data'

gsap.registerPlugin(ScrollTrigger)

const Experience = () => {
  const timelineRef = useRef(null)

  // Show real entries only (skip the placeholder "TBD" entry)
  const entries = Experience_Data.filter(e => e.e_image !== null)

  // The line draws itself as you scroll, and each entry appears when its tip arrives
  useLayoutEffect(() => {
    const timeline = timelineRef.current
    const q = gsap.utils.selector(timeline)
    const mm = gsap.matchMedia()

    mm.add(
      {
        isMobile: '(max-width: 768px)',
        isDesktop: '(min-width: 769px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      ({ conditions }) => {
        if (conditions.reduceMotion) return

        gsap.set(q('.timeline-tip'), { visibility: 'visible' })
        gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: timeline,
            start: 'top 60%',
            end: 'bottom 60%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        })
          .fromTo(q('.timeline-center-line'), { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top' }, 0)
          .fromTo(q('.timeline-tip'), { y: 0 }, { y: () => timeline.offsetHeight }, 0)

        q('.timeline-entry').forEach((entry) => {
          const part = gsap.utils.selector(entry)
          // Notes unroll away from the line
          const opensLeft = !conditions.isMobile && entry.matches('.timeline-entry--left')
          const reveal = gsap.timeline({ paused: true })
            .from(part('.timeline-marker'), { scale: 0, duration: 0.35, ease: 'back.out(1.7)' })
            .from(part('.timeline-wire'), { scaleX: 0, duration: 0.15, ease: 'none' }, 0.2)
            .fromTo(
              part('.timeline-note'),
              { clipPath: opensLeft ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power3.out' },
              0.3
            )
            .from(part('.timeline-meta'), { opacity: 0, duration: 0.3 }, 0.3)

          ScrollTrigger.create({
            trigger: entry,
            start: 'top+=30 60%',
            onEnter: () => reveal.play(),
            onLeaveBack: () => reveal.reverse(),
          })
        })
      }
    )

    // Late images and fonts change the page height, so re-measure once they arrive
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [])

  return (
    <section className="experience-section">
      <div className="experience-inner">
        <div className="experience-header">
          <h2 className="experience-title">My Work Experience</h2>
          <div className="experience-accent" />
        </div>

        <div className="experience-timeline" ref={timelineRef}>
          <div className="timeline-center-line" />
          <div className="timeline-tip" />

          {entries.map((exp, index) => (
            <div
              key={index}
              className={`timeline-entry ${index % 2 === 0 ? 'timeline-entry--left' : 'timeline-entry--right'}`}
            >
              <div className="timeline-note">
                <h3 className="timeline-company">{exp.e_name}</h3>
                <p className="timeline-role">{exp.e_desc}</p>
                <p className="timeline-summary">{exp.e_summary}</p>
              </div>

              <div className="timeline-meta">
                <p className="timeline-date">{exp.e_date}</p>
                <p className="timeline-location">{exp.e_place}</p>
              </div>

              <div className="timeline-wire" />
              <div className="timeline-marker">
                {exp.e_image ? (
                  <img src={exp.e_image} alt="" className="timeline-marker-logo" />
                ) : (
                  <span className="timeline-marker-initial">{exp.e_name[0]}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
