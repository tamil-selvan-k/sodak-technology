'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface SodakHeroSlide {
  src: string
  alt: string
  label?: string | null
  caption?: string | null
}

export default function SodakHeroCarousel({ slides }: { slides: SodakHeroSlide[] }) {
  const validSlides = slides.filter(slide => slide.src.trim().length > 0)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const move = useCallback((direction: number) => {
    setActive(current => (current + direction + validSlides.length) % validSlides.length)
  }, [validSlides.length])

  useEffect(() => {
    if (paused || reducedMotion || validSlides.length < 2) return
    const timer = window.setInterval(() => move(1), 6200)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, validSlides.length, move])

  useEffect(() => {
    setActive(current => Math.min(current, Math.max(0, validSlides.length - 1)))
  }, [validSlides.length])

  if (!validSlides.length) {
    return (
      <div className="sodak-hero-visual sodak-hero-visual-empty" aria-label="SODAK campus learning">
        <div className="sodak-hero-empty-art">
          <span className="sodak-hero-empty-grid" aria-hidden="true" />
          <span className="sodak-hero-empty-orbit sodak-hero-empty-orbit-one" aria-hidden="true" />
          <span className="sodak-hero-empty-orbit sodak-hero-empty-orbit-two" aria-hidden="true" />
          <div className="sodak-hero-empty-card">
            <span className="sodak-eyebrow sodak-eyebrow-light">SODAK learning model</span>
            <strong>Learn. Practise. Prepare.</strong>
            <span>One connected campus experience.</span>
          </div>
        </div>
      </div>
    )
  }

  const current = validSlides[active] ?? validSlides[0]!

  return (
    <div
      ref={rootRef}
      className="sodak-hero-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="SODAK learning moments"
    >
      <div className="sodak-hero-slides" aria-live="off">
        {validSlides.map((slide, index) => (
          <div
            className={'sodak-hero-slide' + (index === active ? ' is-active' : '')}
            key={slide.src + '-' + index}
            aria-hidden={index !== active}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={index === active ? slide.alt : ''} loading={index === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <div className="sodak-hero-image-shade" />
      <div className="sodak-hero-float-card sodak-hero-float-card-top">
        <span className="sodak-hero-float-icon" aria-hidden="true">↗</span>
        <span><strong>Industry-informed learning</strong><small>Built around campus goals</small></span>
      </div>
      <div className="sodak-hero-caption">
        <div>
          <span className="sodak-hero-caption-kicker">INSIDE THE SODAK EXPERIENCE</span>
          <strong>{current.label || 'Learning in action'}</strong>
          {current.caption && <small>{current.caption}</small>}
        </div>
        {validSlides.length > 1 && (
          <div className="sodak-hero-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous learning photo">‹</button>
            <span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(validSlides.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next learning photo">›</button>
          </div>
        )}
      </div>
      {validSlides.length > 1 && (
        <div className="sodak-hero-progress" role="group" aria-label="Choose learning photo">
          {validSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.src + '-dot-' + index}
              className={index === active ? 'is-active' : ''}
              aria-label={'Show photo ' + (index + 1)}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            ><span /></button>
          ))}
        </div>
      )}
    </div>
  )
}
