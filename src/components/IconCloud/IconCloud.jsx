import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play } from 'react-feather'
import './IconCloud.css'

const DRAG_SPEED = 0.005
const CLICK_THRESHOLD_PX = 5
const IDLE_POINTER = { x: -0.5, y: -0.3 }

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

// Evenly distribute points on a unit sphere (Fibonacci sphere)
const getSpherePoints = (count) => {
  const increment = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const y = ((i + 0.5) * 2) / count - 1
    const r = Math.sqrt(1 - y * y)
    return { x: Math.cos(i * increment) * r, y, z: Math.sin(i * increment) * r }
  })
}

// Adapted from Magic UI's Icon Cloud. `copies` repeats the icons to fill the sphere.
const IconCloud = ({ icons, copies = 2 }) => {
  const [paused, setPaused] = useState(false)
  const cloudRef = useRef(null)
  const iconRefs = useRef([])
  const pausedRef = useRef(paused)
  const rotationRef = useRef({ x: 0, y: 0 })
  const pointerRef = useRef(IDLE_POINTER)
  const dragRef = useRef(null)
  const targetRef = useRef(null)

  const items = useMemo(() => Array.from({ length: copies }, () => icons).flat(), [icons, copies])
  const points = useMemo(() => getSpherePoints(items.length), [items.length])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
  }, [])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const cloud = cloudRef.current
    let frame = 0
    let lastTime = 0

    const draw = (now) => {
      // Normalise to 60fps so the speed is the same on every display
      const step = lastTime ? Math.min(now - lastTime, 50) / 16.67 : 1
      lastTime = now

      const rotation = rotationRef.current
      const target = targetRef.current

      if (target) {
        const progress = Math.min(1, (now - target.startTime) / target.duration)
        const eased = easeOutCubic(progress)
        rotation.x = target.startX + target.deltaX * eased
        rotation.y = target.startY + target.deltaY * eased
        if (progress >= 1) targetRef.current = null
      } else if (!dragRef.current && !pausedRef.current) {
        const { x, y } = pointerRef.current
        const speed = (0.003 + Math.hypot(x, y) * 0.014) * step
        rotation.x += y * speed
        rotation.y += x * speed
      }

      const radius = cloud.clientWidth * 0.36
      const cosX = Math.cos(rotation.x)
      const sinX = Math.sin(rotation.x)
      const cosY = Math.cos(rotation.y)
      const sinY = Math.sin(rotation.y)

      points.forEach((point, i) => {
        const el = iconRefs.current[i]
        if (!el) return

        const x = point.x * cosY - point.z * sinY
        const depth = point.x * sinY + point.z * cosY
        const y = point.y * cosX + depth * sinX
        const z = depth * cosX - point.y * sinX

        el.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${(z + 2) / 3})`
        el.style.opacity = Math.max(0.2, Math.min(1, (z + 1.5) / 2))
        el.style.zIndex = Math.round((z + 1) * 100)
      })

      frame = requestAnimationFrame(draw)
    }

    // Only animate while the cloud is on screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      lastTime = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    observer.observe(cloud)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [points])

  // Rotate the clicked icon to the front
  const focusIcon = (index) => {
    const { x, y, z } = points[index]
    const { x: startX, y: startY } = rotationRef.current
    const shortest = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle))
    const deltaX = shortest(-Math.atan2(y, Math.hypot(x, z)) - startX)
    const deltaY = shortest(Math.atan2(x, z) - startY)

    targetRef.current = {
      startX,
      startY,
      deltaX,
      deltaY,
      startTime: performance.now(),
      duration: Math.min(2000, Math.max(800, Math.hypot(deltaX, deltaY) * 1000)),
    }
  }

  const handlePointerDown = (e) => {
    targetRef.current = null
    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      moved: 0,
      index: e.target.dataset.index,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    const drag = dragRef.current
    if (drag) {
      const deltaX = e.clientX - drag.x
      const deltaY = e.clientY - drag.y
      // Dragging right/down moves the front of the sphere right/down
      rotationRef.current.x += deltaY * DRAG_SPEED
      rotationRef.current.y -= deltaX * DRAG_SPEED
      drag.x = e.clientX
      drag.y = e.clientY
      drag.moved += Math.hypot(deltaX, deltaY)
    }

    if (e.pointerType === 'mouse') {
      const rect = e.currentTarget.getBoundingClientRect()
      pointerRef.current = {
        x: -((e.clientX - rect.left) / rect.width - 0.5),
        y: (e.clientY - rect.top) / rect.height - 0.5,
      }
    }
  }

  const handlePointerUp = () => {
    const drag = dragRef.current
    dragRef.current = null
    if (drag?.index !== undefined && drag.moved < CLICK_THRESHOLD_PX) {
      focusIcon(Number(drag.index))
    }
  }

  const handlePointerCancel = () => {
    dragRef.current = null
  }

  const handlePointerLeave = () => {
    pointerRef.current = IDLE_POINTER
  }

  return (
    <div className="icon-cloud">
      <div
        ref={cloudRef}
        className="icon-cloud-sphere"
        role="img"
        aria-label={`Technologies: ${icons.map(icon => icon.name).join(', ')}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerLeave}
      >
        {items.map((item, i) => (
          <img
            key={i}
            ref={el => { iconRefs.current[i] = el }}
            src={item.icon}
            alt=""
            title={item.name}
            data-index={i}
            draggable={false}
            className="icon-cloud-icon"
          />
        ))}
      </div>
      <button
        type="button"
        className="icon-cloud-toggle"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play animation' : 'Pause animation'}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  )
}

export default IconCloud
