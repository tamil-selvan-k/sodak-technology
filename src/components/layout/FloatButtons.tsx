'use client'

import { useState, useEffect } from 'react'

const RADIUS = 20
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function FloatButtons() {
  const [open, setOpen]           = useState(false)
  const [showTop, setShowTop]     = useState(false)
  const [progress, setProgress]   = useState(0)
  const [showWa, setShowWa]       = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      const pct = total > 0 ? Math.min(scrolled / total, 1) : 0
      setProgress(pct)
      setShowTop(scrolled > 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cycle phone ↔ WhatsApp icon every 2.5s when closed
  useEffect(() => {
    if (open) return
    const id = setInterval(() => setShowWa(v => !v), 2500)
    return () => clearInterval(id)
  }, [open])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  return (
    <div className="fab-root">

      {/* FAB stack (call + whatsapp + toggle) */}
      <div className="fab-stack">

        {/* Call */}
        <div className={`fab-item${open ? ' fab-item--visible' : ''}`} style={{ transitionDelay: open ? '0.08s' : '0.04s' }}>
          <div className="fab-label">
            <span className="fab-label-title">Call us</span>
            <span className="fab-label-sub">Talk to a professional</span>
          </div>
          <a href="tel:+916381474648" className="fab-btn fab-btn--call" aria-label="Call SODAK Technology">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
          </a>
        </div>

        {/* WhatsApp */}
        <div className={`fab-item${open ? ' fab-item--visible' : ''}`} style={{ transitionDelay: open ? '0s' : '0.08s' }}>
          <div className="fab-label">
            <span className="fab-label-title">WhatsApp</span>
            <span className="fab-label-sub">Chat on WhatsApp</span>
          </div>
          <a
            href="https://wa.me/916381474648?text=Hi%20SODAK%20Team%2C%20I%20want%20to%20enquire%20about%20campus%20training."
            target="_blank" rel="noopener noreferrer"
            className="fab-btn fab-btn--wa"
            aria-label="Chat on WhatsApp"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>
        </div>

        {/* Toggle */}
        <button
          className={`fab-btn fab-btn--toggle${open ? ' fab-btn--toggle-open' : ''}${!open ? ' fab-btn--wave' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close contact options' : 'Open contact options'}
          aria-expanded={open}
        >
          <span className="fab-toggle-icon">
            {/* Phone icon */}
            <svg
              className="fab-icon-cycle"
              style={{ opacity: !open && !showWa ? 1 : 0, transform: !open && !showWa ? 'scale(1) rotate(0deg)' : 'scale(0.4) rotate(90deg)' }}
              width="22" height="22" viewBox="0 0 24 24" fill="currentColor"
            >
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            {/* WhatsApp icon */}
            <svg
              className="fab-icon-cycle"
              style={{ opacity: !open && showWa ? 1 : 0, transform: !open && showWa ? 'scale(1) rotate(0deg)' : 'scale(0.4) rotate(-90deg)' }}
              width="22" height="22" viewBox="0 0 24 24" fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {/* Close icon */}
            <svg
              className="fab-icon-cycle"
              style={{ opacity: open ? 1 : 0, transform: open ? 'scale(1) rotate(0deg)' : 'scale(0.4) rotate(90deg)' }}
              width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </span>
        </button>

      </div>

      {/* Scroll-to-top with progress ring */}
      <button
        className={`fab-top${showTop ? ' fab-top--visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        {/* Progress ring */}
        <svg className="fab-top-ring" width="48" height="48" viewBox="0 0 48 48">
          {/* Track */}
          <circle cx="24" cy="24" r={RADIUS} fill="none" stroke="rgba(37,99,235,0.12)" strokeWidth="3" />
          {/* Progress */}
          <circle
            cx="24" cy="24" r={RADIUS}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 24 24)"
            style={{ transition: 'stroke-dashoffset 0.1s linear' }}
          />
        </svg>
        {/* Arrow */}
        <svg className="fab-top-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

    </div>
  )
}
