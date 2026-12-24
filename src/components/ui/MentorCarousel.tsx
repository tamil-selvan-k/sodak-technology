'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import MentorCard from '@/components/ui/MentorCard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

type MentorItem = {
  id: string
  name: string
  slug: string
  photoUrl?: string | null
  designation?: string | null
  currentCompany?: string | null
  expertiseTags: string[]
  yearsExperience?: number | null
}

export default function MentorCarousel({ mentors }: { mentors: MentorItem[] }) {
  const [index, setIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)
  const [offset, setOffset] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [manualPause, setManualPause] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pauseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(motionPreference.matches)
    const updateVisibleCount = () => {
      if (window.innerWidth <= 560) setVisibleCount(1)
      else if (window.innerWidth <= 850) setVisibleCount(2)
      else setVisibleCount(3)
    }

    updateMotion()
    updateVisibleCount()
    motionPreference.addEventListener('change', updateMotion)
    window.addEventListener('resize', updateVisibleCount)

    return () => {
      motionPreference.removeEventListener('change', updateMotion)
      window.removeEventListener('resize', updateVisibleCount)
    }
  }, [])

  const maxIndex = Math.max(0, mentors.length - visibleCount)
  const totalPositions = maxIndex + 1

  useEffect(() => {
    setIndex(current => Math.min(current, maxIndex))
  }, [maxIndex])

  const updateOffset = useCallback(() => {
    const track = trackRef.current
    const firstSlide = track?.children[0] as HTMLElement | undefined
    if (!track || !firstSlide) {
      setOffset(0)
      return
    }

    const styles = window.getComputedStyle(track)
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 20
    const step = firstSlide.getBoundingClientRect().width + gap
    setOffset(index * step)
  }, [index, visibleCount, mentors.length])

  useEffect(() => {
    updateOffset()
    const viewport = viewportRef.current
    if (!viewport || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(updateOffset)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [updateOffset])

  useEffect(() => {
    if (hovered || manualPause || reducedMotion || totalPositions < 2) return
    const interval = window.setInterval(() => {
      setIndex(current => current >= maxIndex ? 0 : current + 1)
    }, 4800)
    return () => window.clearInterval(interval)
  }, [hovered, manualPause, reducedMotion, totalPositions, maxIndex])

  useEffect(() => () => {
    if (pauseTimeout.current) window.clearTimeout(pauseTimeout.current)
  }, [])

  const pauseAfterInteraction = useCallback(() => {
    setManualPause(true)
    if (pauseTimeout.current) window.clearTimeout(pauseTimeout.current)
    pauseTimeout.current = window.setTimeout(() => setManualPause(false), 4500)
  }, [])

  const goTo = useCallback((nextIndex: number) => {
    pauseAfterInteraction()
    setIndex(Math.max(0, Math.min(nextIndex, maxIndex)))
  }, [maxIndex, pauseAfterInteraction])

  const next = useCallback(() => {
    pauseAfterInteraction()
    setIndex(current => current >= maxIndex ? 0 : current + 1)
  }, [maxIndex, pauseAfterInteraction])

  const previous = useCallback(() => {
    pauseAfterInteraction()
    setIndex(current => current <= 0 ? maxIndex : current - 1)
  }, [maxIndex, pauseAfterInteraction])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY }
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return
    const deltaX = event.clientX - pointerStart.current.x
    const deltaY = event.clientY - pointerStart.current.y
    pointerStart.current = null
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      if (deltaX < 0) next()
      else previous()
    }
  }

  const pad = (value: number) => String(value + 1).padStart(2, '0')
  const cardBasis = visibleCount === 1
    ? '84%'
    : visibleCount === 2
      ? 'calc((100% - 20px) / 2)'
      : 'calc((100% - 40px) / 3)'

  if (!mentors.length) return null

  return (
    <ScrollReveal delay={0.12}>
      <div
        className="sodak-mentor-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured SODAK mentors"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={event => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false)
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            previous()
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            next()
          }
        }}
      >
        <div className="sodak-mentor-carousel-topline">
          <span>MEET THE PEOPLE BEHIND THE WORK</span>
          <span className="sodak-mentor-counter" aria-live="off">{pad(index)} <i>/</i> {pad(maxIndex)}</span>
        </div>

        <div
          ref={viewportRef}
          className="sodak-mentor-carousel-viewport"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { pointerStart.current = null }}
        >
          <div
            ref={trackRef}
            className="sodak-mentor-carousel-track"
            style={{ transform: `translate3d(-${offset}px, 0, 0)`, transitionDuration: reducedMotion ? '0ms' : undefined }}
            aria-live="off"
          >
            {mentors.map((mentor, mentorIndex) => {
              const isVisible = mentorIndex >= index && mentorIndex < index + visibleCount
              return (
                <div
                  key={mentor.id}
                  className="sodak-mentor-carousel-slide"
                  style={{ flexBasis: cardBasis }}
                  aria-hidden={!isVisible}
                >
                  <MentorCard mentor={mentor} focusable={isVisible} />
                </div>
              )
            })}
          </div>
        </div>

        {totalPositions > 1 && (
          <div className="sodak-mentor-carousel-controls">
            <div className="sodak-mentor-carousel-arrows">
              <button type="button" onClick={previous} aria-label="Previous mentors">
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" onClick={next} aria-label="Next mentors">
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="sodak-mentor-carousel-dots" role="group" aria-label="Choose mentor slide">
              {Array.from({ length: totalPositions }, (_, dotIndex) => (
                <button
                  type="button"
                  key={dotIndex}
                  className={dotIndex === index ? 'is-active' : ''}
                  onClick={() => goTo(dotIndex)}
                  aria-label={`Show mentor slide ${dotIndex + 1}`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                />
              ))}
            </div>
            <Link href="/mentors" className="sodak-mentor-carousel-all">View all mentors <span aria-hidden="true">↗</span></Link>
          </div>
        )}
      </div>
    </ScrollReveal>
  )
}