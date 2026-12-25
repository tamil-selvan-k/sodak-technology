'use client'

import { useState, useEffect, useCallback } from 'react'

interface Props {
  isOpen: boolean
  onClose: () => void
}

interface FormData {
  name: string
  phone: string
  email: string
  institution: string
  track: string
  role: string
}

const INITIAL: FormData = { name: '', phone: '', email: '', institution: '', track: '', role: '' }

export default function LeadCaptureModal({ isOpen, onClose }: Props) {
  const [form, setForm]           = useState<FormData>(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError]         = useState('')
  const [loading, setLoading]     = useState(false)

  // Reset state each time modal opens
  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL)
      setSubmitted(false)
      setError('')
    }
  }, [isOpen])

  // Close on Escape
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKey])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/v1/forms/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: '+91' + form.phone,
          message: `Track: ${form.track}, Role: ${form.role}, Institution: ${form.institution}`,
        }),
      })
      if (!res.ok) throw new Error('server error')
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or call us at +91 89393 66259.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <style>{`
        @keyframes lcm-spring-in {
          0%   { opacity: 0; transform: scale(0.92) translateY(16px); }
          60%  { opacity: 1; transform: scale(1.02) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes lcm-check-pop {
          0%   { transform: scale(0); opacity: 0; }
          60%  { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes lcm-fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .lcm-overlay {
          position: fixed; inset: 0;
          background: rgba(15, 23, 42, 0.72);
          z-index: 9998;
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }
        .lcm-container {
          max-width: 860px; width: 100%;
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-height: 94vh;
          box-shadow: 0 32px 80px rgba(15,23,42,0.4), 0 2px 8px rgba(15,23,42,0.15);
          animation: lcm-spring-in 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }

        /* ── Left panel ── */
        .lcm-left {
          position: relative;
          padding: 44px 36px;
          min-height: 520px;
          background: linear-gradient(145deg, #1e3a8a 0%, #1d4ed8 55%, #2563eb 100%);
          display: flex; flex-direction: column; justify-content: space-between;
          overflow: hidden;
        }
        /* Dot-grid overlay */
        .lcm-left::before {
          content: '';
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 22px 22px;
          pointer-events: none;
        }
        /* Large decorative circle */
        .lcm-left::after {
          content: '';
          position: absolute;
          bottom: -80px; right: -80px;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .lcm-left-inner { position: relative; z-index: 1; }

        .lcm-logo {
          font-family: var(--font-plus-jakarta, sans-serif);
          font-size: 20px; font-weight: 800; color: #ffffff;
          letter-spacing: -0.5px; margin-bottom: 28px;
          display: flex; align-items: center; gap: 8px;
        }
        .lcm-logo-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #60a5fa;
          display: inline-block;
        }
        .lcm-headline {
          font-family: var(--font-plus-jakarta, sans-serif);
          font-size: clamp(1.3rem, 2.8vw, 1.6rem);
          font-weight: 700; color: #ffffff; line-height: 1.25;
          margin-bottom: 12px;
        }
        .lcm-subtext {
          font-size: 13.5px; color: #bfdbfe; line-height: 1.65;
          margin-bottom: 32px;
        }
        .lcm-bullets {
          list-style: none; padding: 0; margin: 0 0 36px;
          display: flex; flex-direction: column; gap: 14px;
        }
        .lcm-bullet {
          display: flex; align-items: flex-start; gap: 12px;
          color: #e0f2fe; font-size: 14px; font-weight: 500;
        }
        .lcm-check {
          flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%;
          background: rgba(96,165,250,0.25);
          border: 1.5px solid rgba(96,165,250,0.4);
          display: flex; align-items: center; justify-content: center;
          color: #7dd3fc; font-size: 11px; font-weight: 700;
          margin-top: 1px;
        }
        .lcm-trust-strip {
          position: relative; z-index: 1;
          display: flex; gap: 8px; flex-wrap: wrap;
          border-top: 1px solid rgba(255,255,255,0.15);
          padding-top: 20px; margin-top: auto;
        }
        .lcm-trust-pill {
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 2rem;
          padding: 4px 12px;
          font-size: 11px; font-weight: 600;
          color: #e0f2fe; white-space: nowrap;
        }

        /* ── Right panel ── */
        .lcm-right {
          padding: 40px 36px;
          overflow-y: auto;
          position: relative;
          background: #ffffff;
        }
        .lcm-close-btn {
          position: absolute; top: 16px; right: 16px; z-index: 2;
          width: 36px; height: 36px; border-radius: 50%;
          background: #f1f5f9; border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: #475569; font-size: 20px; line-height: 1;
          transition: background 0.15s, color 0.15s;
        }
        .lcm-close-btn:hover { background: #e2e8f0; color: #0f172a; }

        .lcm-form-title {
          font-family: var(--font-plus-jakarta, sans-serif);
          font-size: 1.35rem; font-weight: 700; color: #172554;
          margin-bottom: 4px; margin-top: 8px;
        }
        .lcm-form-sub { font-size: 13px; color: #64748b; margin-bottom: 22px; }

        .lcm-field-group { display: flex; flex-direction: column; gap: 15px; }

        .lcm-field { display: flex; flex-direction: column; gap: 5px; }
        .lcm-label {
          font-family: var(--font-inter, sans-serif);
          font-size: 12.5px; font-weight: 600; color: #374151;
          letter-spacing: 0.01em;
        }
        .lcm-input {
          width: 100%;
          padding: 10px 14px;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          font-size: 14px;
          color: #0f172a;
          background: #f8fbff;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
          box-sizing: border-box;
          font-family: var(--font-inter, sans-serif);
        }
        .lcm-input:focus {
          border-color: #2563eb;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
        }
        .lcm-input::placeholder { color: #94a3b8; }
        .lcm-input:hover:not(:focus) { border-color: #93c5fd; }

        .lcm-phone-wrap { display: flex; }
        .lcm-phone-prefix {
          display: flex; align-items: center;
          padding: 0 12px;
          background: #eff6ff;
          border: 1.5px solid #e2e8f0; border-right: none;
          border-radius: 12px 0 0 12px;
          font-size: 13.5px; color: #2563eb;
          font-weight: 600; white-space: nowrap;
          font-family: var(--font-inter, sans-serif);
        }
        .lcm-phone-wrap .lcm-input { border-radius: 0 12px 12px 0; }
        .lcm-phone-wrap .lcm-input:focus { box-shadow: 0 0 0 3px rgba(37,99,235,0.12); }

        .lcm-submit-btn {
          width: 100%; padding: 13px 24px;
          background: #2563eb; color: #ffffff;
          border: none; border-radius: 2.5rem;
          font-size: 15px; font-weight: 700;
          cursor: pointer; letter-spacing: 0.01em;
          box-shadow: 0 4px 14px rgba(37,99,235,0.3);
          transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
          font-family: var(--font-plus-jakarta, sans-serif);
          margin-top: 4px;
        }
        .lcm-submit-btn:hover:not(:disabled) {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(29,78,216,0.4);
        }
        .lcm-submit-btn:active:not(:disabled) { transform: translateY(0); box-shadow: 0 2px 8px rgba(37,99,235,0.3); }
        .lcm-submit-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        .lcm-error {
          background: #fef2f2; border: 1px solid #fca5a5;
          border-radius: 10px; padding: 10px 14px;
          font-size: 13px; color: #991b1b;
        }
        .lcm-privacy {
          font-size: 11px; color: #94a3b8;
          text-align: center; margin-top: 10px; line-height: 1.5;
        }
        .lcm-privacy a { color: #2563eb; text-decoration: underline; }

        /* ── Thank-you state ── */
        .lcm-success {
          display: flex; flex-direction: column;
          align-items: center; text-align: center;
          padding: 24px 0;
          animation: lcm-fade-up 0.4s ease both;
        }
        .lcm-success-icon {
          width: 76px; height: 76px; border-radius: 50%;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 20px;
          box-shadow: 0 8px 24px rgba(37,99,235,0.35);
          animation: lcm-check-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;
        }
        .lcm-success h3 {
          font-family: var(--font-plus-jakarta, sans-serif);
          font-size: 1.3rem; font-weight: 700; color: #172554; margin-bottom: 10px;
        }
        .lcm-success p { font-size: 14px; color: #64748b; line-height: 1.65; margin-bottom: 24px; max-width: 310px; }
        .lcm-success-btns { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 280px; }
        .lcm-btn-wa {
          background: #22c55e; color: #fff; border: none; border-radius: 2.5rem;
          padding: 13px 24px; font-size: 14px; font-weight: 700; cursor: pointer;
          text-decoration: none; display: block; text-align: center;
          transition: background 0.15s, transform 0.15s;
          box-shadow: 0 4px 12px rgba(34,197,94,0.3);
          font-family: var(--font-plus-jakarta, sans-serif);
        }
        .lcm-btn-wa:hover { background: #16a34a; transform: translateY(-1px); }
        .lcm-btn-call {
          background: #2563eb; color: #fff; border: none; border-radius: 2.5rem;
          padding: 13px 24px; font-size: 14px; font-weight: 700; cursor: pointer;
          text-decoration: none; display: block; text-align: center;
          transition: background 0.15s, transform 0.15s;
          box-shadow: 0 4px 12px rgba(37,99,235,0.3);
          font-family: var(--font-plus-jakarta, sans-serif);
        }
        .lcm-btn-call:hover { background: #1d4ed8; transform: translateY(-1px); }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .lcm-container {
            grid-template-columns: 1fr;
            border-radius: 20px 20px 0 0;
            max-height: 96vh;
            margin-top: auto;
          }
          .lcm-left { display: none; }
          .lcm-right { padding: 32px 24px 40px; }
          .lcm-overlay { align-items: flex-end; padding: 0; }
        }
      `}</style>

      {/* Overlay */}
      <div
        className="lcm-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Book a Free Demo"
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <div className="lcm-container">

          {/* ── Left benefit panel ── */}
          <div className="lcm-left">
            <div className="lcm-left-inner">
              <div className="lcm-logo">
                <span className="lcm-logo-dot" />
                SODAK Technology
              </div>
              <h2 className="lcm-headline">Start Your Placement Journey</h2>
              <p className="lcm-subtext">
                Book a free demo session — our team visits your campus, assesses student needs, and designs a custom program.
              </p>
              <ul className="lcm-bullets">
                {[
                  '100% Campus Delivery',
                  'Working-Engineer Trainers',
                  'MNC Placement Support',
                  'No Registration Fee',
                ].map(text => (
                  <li key={text} className="lcm-bullet">
                    <span className="lcm-check">✓</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lcm-trust-strip">
              <span className="lcm-trust-pill">50+ Colleges</span>
              <span className="lcm-trust-pill">3000+ Students</span>
              <span className="lcm-trust-pill">Top MNCs</span>
            </div>
          </div>

          {/* ── Right form panel ── */}
          <div className="lcm-right">
            <button
              className="lcm-close-btn"
              onClick={onClose}
              aria-label="Close modal"
            >
              ×
            </button>

            {submitted ? (
              /* ── Thank-you state ── */
              <div className="lcm-success">
                <div className="lcm-success-icon">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                </div>
                <h3>Demo Booked Successfully! 🎉</h3>
                <p>
                  Our team will reach you within 24 hours. Meanwhile, connect with us on WhatsApp for faster response.
                </p>
                <div className="lcm-success-btns">
                  <a
                    href="https://wa.me/918939366259"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lcm-btn-wa"
                  >
                    Chat on WhatsApp →
                  </a>
                  <a href="tel:+918939366259" className="lcm-btn-call">
                    Call Us Now
                  </a>
                </div>
              </div>
            ) : (
              /* ── Form ── */
              <>
                <h3 className="lcm-form-title">Book a Free Demo</h3>
                <p className="lcm-form-sub">We&apos;ll visit your campus within 48 hours</p>

                <form onSubmit={handleSubmit}>
                  <div className="lcm-field-group">

                    {/* Full Name */}
                    <div className="lcm-field">
                      <label className="lcm-label" htmlFor="lcm-name">Full Name</label>
                      <input
                        id="lcm-name"
                        name="name"
                        type="text"
                        className="lcm-input"
                        placeholder="Your full name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                    </div>

                    {/* Mobile */}
                    <div className="lcm-field">
                      <label className="lcm-label" htmlFor="lcm-phone">Mobile Number</label>
                      <div className="lcm-phone-wrap">
                        <span className="lcm-phone-prefix">+91</span>
                        <input
                          id="lcm-phone"
                          name="phone"
                          type="tel"
                          className="lcm-input"
                          placeholder="10-digit mobile"
                          required
                          pattern="[0-9]{10}"
                          maxLength={10}
                          value={form.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="lcm-field">
                      <label className="lcm-label" htmlFor="lcm-email">Email Address</label>
                      <input
                        id="lcm-email"
                        name="email"
                        type="email"
                        className="lcm-input"
                        placeholder="you@example.com"
                        required
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                    </div>

                    {/* College */}
                    <div className="lcm-field">
                      <label className="lcm-label" htmlFor="lcm-institution">College / Institution</label>
                      <input
                        id="lcm-institution"
                        name="institution"
                        type="text"
                        className="lcm-input"
                        placeholder="Your college or institution name"
                        required
                        value={form.institution}
                        onChange={handleChange}
                        autoComplete="organization"
                      />
                    </div>

                    {/* Training Track */}
                    <div className="lcm-field">
                      <label className="lcm-label" htmlFor="lcm-track">Training Track</label>
                      <select
                        id="lcm-track"
                        name="track"
                        className="lcm-input"
                        required
                        value={form.track}
                        onChange={handleChange}
                      >
                        <option value="">Select a track</option>
                        <option value="Full Stack Web Development">Full Stack Web Development</option>
                        <option value="Java & Backend Engineering">Java &amp; Backend Engineering</option>
                        <option value="Python & Machine Learning">Python &amp; Machine Learning</option>
                        <option value="DevOps & Cloud Computing">DevOps &amp; Cloud Computing</option>
                        <option value="Cybersecurity">Cybersecurity</option>
                        <option value="Custom / Multiple Tracks">Custom / Multiple Tracks</option>
                      </select>
                    </div>

                    {/* Current Role */}
                    <div className="lcm-field">
                      <label className="lcm-label" htmlFor="lcm-role">Current Role</label>
                      <select
                        id="lcm-role"
                        name="role"
                        className="lcm-input"
                        required
                        value={form.role}
                        onChange={handleChange}
                      >
                        <option value="">Select your role</option>
                        <option value="TPO / Placement Officer">TPO / Placement Officer</option>
                        <option value="HOD / Department Faculty">HOD / Department Faculty</option>
                        <option value="College Principal / Director">College Principal / Director</option>
                        <option value="Student Representative">Student Representative</option>
                      </select>
                    </div>

                    {error && <div className="lcm-error">{error}</div>}

                    <button
                      type="submit"
                      className="lcm-submit-btn"
                      disabled={loading}
                    >
                      {loading ? 'Booking…' : 'Book my free demo session →'}
                    </button>

                    <p className="lcm-privacy">
                      By submitting, you agree to our{' '}
                      <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
                      {' '}We&apos;ll contact you within 24 hours.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
