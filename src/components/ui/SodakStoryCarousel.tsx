'use client'

import { useEffect, useRef, useState } from 'react'

export interface SodakStory {
  id: string
  institution: string
  programme: string | null
  quote: string
  source: string | null
}

export default function SodakStoryCarousel({ stories }: { stories: SodakStory[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = stories[active]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion || stories.length < 2) return
    const timer = window.setInterval(() => setActive(index => (index + 1) % stories.length), 7200)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion, stories.length])

  if (!current) return null

  return (
    <div
      ref={rootRef}
      className="sodak-story-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Published campus stories"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="sodak-story-quote-mark" aria-hidden="true">“</div>
      <div className="sodak-story-content" key={current.id} aria-live="polite">
        <p>{current.quote}</p>
        <div className="sodak-story-source">
          <span className="sodak-story-source-mark" aria-hidden="true">{current.institution.charAt(0)}</span>
          <span><strong>{current.institution}</strong><small>{[current.programme, current.source].filter(Boolean).join(' · ') || 'Campus engagement'}</small></span>
        </div>
      </div>
      {stories.length > 1 && (
        <div className="sodak-story-controls">
          <span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(stories.length).padStart(2, '0')}</span>
          <div>
            <button type="button" onClick={() => setActive(index => (index - 1 + stories.length) % stories.length)} aria-label="Previous campus story">‹</button>
            <button type="button" onClick={() => setActive(index => (index + 1) % stories.length)} aria-label="Next campus story">›</button>
          </div>
        </div>
      )}
    </div>
  )
}
