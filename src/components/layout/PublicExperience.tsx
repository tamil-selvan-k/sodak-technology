'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import EnquiryForm, { type ContactRole } from '@/app/(public)/contact/_components/EnquiryForm'

interface PublicExperienceContextValue {
  openEnquiry: (role?: ContactRole) => void
}

const PublicExperienceContext = createContext<PublicExperienceContextValue | null>(null)

export function usePublicExperience() {
  const value = useContext(PublicExperienceContext)
  if (!value) {
    throw new Error('usePublicExperience must be used inside PublicExperienceProvider')
  }
  return value
}

export function PublicExperienceProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [role, setRole] = useState<ContactRole>('TPO')
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const openEnquiry = useCallback((nextRole: ContactRole = 'TPO') => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setRole(nextRole)
    setIsOpen(true)
  }, [])

  const closeEnquiry = useCallback(() => {
    setIsOpen(false)
    window.requestAnimationFrame(() => {
      if (triggerRef.current?.isConnected) triggerRef.current.focus()
    })
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeEnquiry()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeEnquiry])

  return (
    <PublicExperienceContext.Provider value={{ openEnquiry }}>
      {children}
      {isOpen && (
        <div
          className="sodak-enquiry-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEnquiry()
          }}
        >
          <div
            ref={panelRef}
            className="sodak-enquiry-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sodak-enquiry-title"
            aria-describedby="sodak-enquiry-description"
          >
            <div className="sodak-enquiry-panel-top">
              <div className="sodak-enquiry-panel-brand">
                <span className="sodak-enquiry-mark" aria-hidden="true">S</span>
                <span><strong>SODAK Technology</strong><small>Campus programme enquiries</small></span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="sodak-enquiry-close"
                onClick={closeEnquiry}
                aria-label="Close enquiry form"
              >×</button>
            </div>
            <div className="sodak-enquiry-panel-heading">
              <span className="sodak-eyebrow">Let’s plan the next step</span>
              <h2 id="sodak-enquiry-title">Start a useful conversation.</h2>
              <p id="sodak-enquiry-description">
                Share a little about your campus or training requirements. The SODAK team will follow up with the right context.
              </p>
            </div>
            <div className="sodak-enquiry-form-wrap">
              <EnquiryForm initialRole={role} />
            </div>
            <p className="sodak-enquiry-footnote">Prefer a direct conversation? <a href="tel:+918939366259">Call the SODAK team</a>.</p>
          </div>
        </div>
      )}
    </PublicExperienceContext.Provider>
  )
}

export function EnquiryAction({
  children,
  className = '',
  role = 'TPO',
  type = 'button',
  ariaLabel,
  style,
}: {
  children: ReactNode
  className?: string
  role?: ContactRole
  type?: 'button' | 'submit'
  ariaLabel?: string
  style?: React.CSSProperties
}) {
  const { openEnquiry } = usePublicExperience()
  return (
    <button
      type={type}
      className={className}
      aria-label={ariaLabel}
      style={style}
      onClick={() => openEnquiry(role)}
    >
      {children}
    </button>
  )
}

export function SodakGuide() {
  const { openEnquiry } = usePublicExperience()
  const [hintVisible, setHintVisible] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setHintVisible(true), 1800)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="sodak-guide">
      <div className={'sodak-guide-hint' + (hintVisible ? ' is-visible' : '')}>
        <span>Planning a campus programme?</span>
        <button type="button" onClick={() => openEnquiry('TPO')}>Let’s talk <span aria-hidden="true">↗</span></button>
      </div>
      <button
        type="button"
        className="sodak-guide-button"
        onClick={() => openEnquiry('TPO')}
        aria-label="Open SODAK campus enquiry"
      >
        <span className="sodak-guide-orbit" aria-hidden="true" />
        <svg viewBox="0 0 64 64" className="sodak-guide-robot" aria-hidden="true">
          <path d="M32 8v7" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="32" cy="6" r="3.4" fill="currentColor"/>
          <rect x="11" y="17" width="42" height="34" rx="12" fill="url(#sodak-robot-fill)" stroke="currentColor" strokeWidth="2.2"/>
          <path d="M11 29H6a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h5M53 29h5a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          <rect x="18" y="26" width="28" height="15" rx="7.5" fill="#0a1c45"/>
          <circle cx="26" cy="33.5" r="2.8" fill="#91c4ff"/>
          <circle cx="38" cy="33.5" r="2.8" fill="#91c4ff"/>
          <path d="M26 45h12" stroke="#d9e9ff" strokeWidth="2" strokeLinecap="round"/>
          <defs>
            <linearGradient id="sodak-robot-fill" x1="11" y1="17" x2="53" y2="51" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f7fbff"/><stop offset="1" stopColor="#b8d6ff"/>
            </linearGradient>
          </defs>
        </svg>
        <span className="sodak-guide-signal" aria-hidden="true" />
      </button>
    </div>
  )
}
