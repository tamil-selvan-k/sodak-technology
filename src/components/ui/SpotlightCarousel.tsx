'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface CoverflowCarouselProps {
  images: string[]
  interval?: number
}

export default function CoverflowCarousel({ images, interval = 3500 }: CoverflowCarouselProps) {
  const valid = images.filter(Boolean)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    setActive(prev => Math.min(prev, Math.max(valid.length - 1, 0)))
  }, [valid.length])
  const [stageW, setStageW] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const pauseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!stageRef.current) return
    const ro = new ResizeObserver(() => setStageW(stageRef.current?.offsetWidth ?? 0))
    ro.observe(stageRef.current)
    setStageW(stageRef.current.offsetWidth)
    return () => ro.disconnect()
  }, [])

  const advance = useCallback(() => {
    setActive(prev => (prev + 1) % valid.length)
  }, [valid.length])

  const pauseAutoplay = useCallback(() => {
    setPaused(true)
    if (pauseTimeout.current) clearTimeout(pauseTimeout.current)
    pauseTimeout.current = setTimeout(() => setPaused(false), 5000)
  }, [])

  useEffect(() => {
    if (paused || hovered || reducedMotion || valid.length < 2) {
      if (autoplayRef.current) { clearInterval(autoplayRef.current); autoplayRef.current = null }
      return
    }
    autoplayRef.current = setInterval(advance, interval)
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current) }
  }, [paused, hovered, reducedMotion, advance, valid.length, interval])

  useEffect(() => () => { if (pauseTimeout.current) clearTimeout(pauseTimeout.current) }, [])

  const goTo = useCallback((idx: number) => {
    pauseAutoplay()
    setActive(idx)
  }, [pauseAutoplay])

  const getDiff = useCallback((i: number) => {
    const total = valid.length
    let d = (i - active + total) % total
    if (d > total / 2) d -= total
    return d
  }, [active, valid.length])

  const getSlideStyle = useCallback((diff: number): React.CSSProperties => {
    const slideW = stageW * 0.68
    const sideOffset = stageW * 0.29

    if (diff === 0) {
      return {
        width: slideW || '68%',
        transform: 'translateX(-50%) translateZ(0px) rotateY(0deg) scale(1)',
        opacity: stageW ? 1 : 0,
        zIndex: 3,
        filter: 'brightness(1) saturate(1)',
        boxShadow: '0 18px 50px rgba(0,0,0,0.42)',
        cursor: 'default',
        pointerEvents: 'none',
      }
    }
    if (Math.abs(diff) === 1) {
      const dir = diff > 0 ? 1 : -1
      return {
        width: slideW || '68%',
        transform: `translateX(calc(-50% + ${dir * sideOffset}px)) translateZ(-180px) rotateY(${-dir * 42}deg) scale(0.85)`,
        opacity: stageW ? 1 : 0,
        zIndex: 2,
        filter: 'brightness(0.48) saturate(0.55)',
        cursor: 'pointer',
      }
    }
    return { opacity: 0, zIndex: 0, pointerEvents: 'none' }
  }, [stageW])

  if (!valid.length) return null

  return (
    <div
      ref={rootRef}
      className="coverflow-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label="SODAK campus photographs"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={event => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setHovered(false)
      }}
    >
      <div ref={stageRef} className="coverflow-stage">
        {valid.map((img, i) => {
          const diff = getDiff(i)
          return (
            <div
              key={i}
              className="coverflow-slide"
              style={getSlideStyle(diff)}
              onClick={() => { if (diff !== 0) goTo(i) }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt={diff === 0 ? `About SODAK — image ${i + 1}` : ''}
                aria-hidden={diff !== 0}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>
          )
        })}
      </div>

      {valid.length > 1 && (
        <div className="coverflow-bar">
          <button
            className="coverflow-arrow"
            onClick={() => goTo((active - 1 + valid.length) % valid.length)}
            aria-label="Previous image"
          >
            ‹
          </button>
          <span className="coverflow-counter">
            {String(active + 1).padStart(2, '0')} / {String(valid.length).padStart(2, '0')}
          </span>
          <button
            className="coverflow-arrow"
            onClick={() => goTo((active + 1) % valid.length)}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}
