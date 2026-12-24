'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

export interface SodakReview {
  id: string
  institution: string
  programme: string | null
  quote: string
  source: string | null
}

export default function SodakReviewMarquee({ reviews }: { reviews: SodakReview[] }) {
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const loopedReviews = useMemo(() => {
    if (reviews.length >= 3) return reviews
    return Array.from({ length: Math.ceil(3 / Math.max(1, reviews.length)) }, () => reviews).flat()
  }, [reviews])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  if (!reviews.length) return null

  return (
    <div
      ref={rootRef}
      className={`sodak-review-marquee${paused ? ' is-paused' : ''}${reducedMotion ? ' is-static' : ''}`}
      role="region"
      aria-label="Published institution feedback"
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="sodak-review-track">
        {[false, true].map((duplicate, groupIndex) => (
          <div
            key={groupIndex}
            className="sodak-review-group"
            aria-hidden={duplicate || undefined}
          >
            {loopedReviews.map((review, index) => (
              <article
                className="sodak-review-card"
                key={review.id + (duplicate ? '-copy-' : '-') + index}
                aria-hidden={duplicate || undefined}
              >
                <span className="sodak-review-quote-mark" aria-hidden="true">“</span>
                <p>{review.quote}</p>
                <div className="sodak-review-source">
                  <span className="sodak-review-source-mark" aria-hidden="true">{review.institution.charAt(0)}</span>
                  <span>
                    <strong>{review.institution}</strong>
                    <small>{[review.programme, review.source].filter(Boolean).join(' · ') || 'Campus engagement'}</small>
                  </span>
                  <span className="sodak-review-source-label">Published feedback</span>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}