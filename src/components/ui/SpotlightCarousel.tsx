'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export interface SpotlightImage {
  src: string
  alt?: string
  title?: string | null
  caption?: string | null
}

type ImageInput = string | SpotlightImage

interface SpotlightCarouselProps {
  images: ImageInput[]
  interval?: number
}

export default function SpotlightCarousel({ images, interval = 6200 }: SpotlightCarouselProps) {
  const slides = useMemo(() => images.map((image, index) =>
    typeof image === 'string'
      ? { src: image, alt: `SODAK campus photograph ${index + 1}`, title: 'Campus moments', caption: 'Published SODAK gallery' }
      : {
          src: image.src,
          alt: image.alt || `SODAK campus photograph ${index + 1}`,
          title: image.title || 'Campus moments',
          caption: image.caption || 'Published SODAK gallery',
        },
  ).filter(slide => slide.src.trim().length > 0).slice(0, 8), [images])

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = slides[active]

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    setActive(index => Math.min(index, Math.max(0, slides.length - 1)))
  }, [slides.length])

  const move = useCallback((direction: number) => {
    if (!slides.length) return
    setActive(index => (index + direction + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (paused || reducedMotion || slides.length < 2) return
    const timer = window.setInterval(() => move(1), interval)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, slides.length, interval, move])

  if (!current) return null

  return (
    <div
      ref={rootRef}
      className="sodak-photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Published SODAK campus photographs"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
        if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      }}
    >
      <div className="sodak-photo-carousel-main" key={current.src}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.src} alt={current.alt} loading={active === 0 ? 'eager' : 'lazy'} />
        <div className="sodak-photo-carousel-shade" aria-hidden="true" />
        <div className="sodak-photo-carousel-caption">
          <span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(slides.length).padStart(2, '0')}</span>
          <strong>{current.title}</strong>
          {current.caption && <small>{current.caption}</small>}
        </div>
        {slides.length > 1 && (
          <div className="sodak-photo-carousel-arrows">
            <button type="button" onClick={() => move(-1)} aria-label="Previous campus photograph">←</button>
            <button type="button" onClick={() => move(1)} aria-label="Next campus photograph">→</button>
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <div className="sodak-photo-carousel-thumbnails" role="group" aria-label="Choose a campus photograph">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.src}
              className={index === active ? 'is-active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show photograph ${index + 1}: ${slide.title || slide.alt}`}
              aria-pressed={index === active}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={slide.src} alt="" aria-hidden="true" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}