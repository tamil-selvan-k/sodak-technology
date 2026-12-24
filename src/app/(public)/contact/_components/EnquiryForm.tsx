'use client'

import { useState, useRef, useEffect, useId } from 'react'

const ROLES = [
  { value: 'TPO',       label: 'Training & Placement Officer' },
  { value: 'HoD',       label: 'Faculty / HoD' },
  { value: 'Corporate', label: 'Corporate / HR' },
  { value: 'Other',     label: 'Other' },
] as const

export type ContactRole = typeof ROLES[number]['value']
type Role = ContactRole

export default function EnquiryForm({ initialRole = 'TPO' }: { initialRole?: ContactRole }) {
  const [role, setRole]       = useState<Role>(initialRole)
  const formId = useId().replace(/:/g, '')
  const [loading, setLoading] = useState(false)
  const [status, setStatus]   = useState<'idle' | 'success' | 'error'>('idle')
  const [errMsg, setErrMsg]   = useState('')
  const utmRef = useRef<Record<string, string>>({})

  // Capture UTM params + referrer once on mount
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    utmRef.current = {
      utm_source:   p.get('utm_source')   ?? '',
      utm_medium:   p.get('utm_medium')   ?? '',
      utm_campaign: p.get('utm_campaign') ?? '',
      referrer:     document.referrer,
    }
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!e.currentTarget.reportValidity()) return
    setLoading(true)
    setErrMsg('')

    const fd = new FormData(e.currentTarget)
    const phone = (fd.get('phone') as string | null)?.trim()
    const body = {
      name:          fd.get('name') as string,
      email:         fd.get('email') as string,
      phone:         phone || undefined,
      message:       fd.get('message') as string,
      role,
      website_url:   fd.get('website_url') as string, // honeypot
      consent:       true,
      utm:           utmRef.current,
      referrer:      utmRef.current.referrer,
    }

    try {
      const res = await fetch('/api/v1/forms/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json() as { data?: unknown; error?: { message: string } }
      if (!res.ok) { setErrMsg(json.error?.message ?? 'Something went wrong.'); setStatus('error') }
      else setStatus('success')
    } catch {
      setErrMsg('Network error. Please try again.')
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'success') {
    return (
      <div className="form-card text-center" style={{ padding: '60px 36px' }}>
        <div className="sodak-form-success-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg></div>
        <h3 className="t-h3 c-heading" style={{ marginBottom: 8 }}>Message sent!</h3>
        <p className="t-sm c-body">We&apos;ll get back to you within 24 hours on working days. Check your inbox for a confirmation.</p>
      </div>
    )
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {/* Honeypot — hidden from real users */}
      <input type="text" name="website_url" aria-hidden="true" tabIndex={-1} style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }} />

      {/* Role selector */}
      <div className="form-group">
        <label className="form-label">I am a <span style={{ color: '#e05252' }}>*</span></label>
        <div className="radio-group">
          {ROLES.map(r => (
            <label key={r.value} className="radio-option" style={{ cursor: 'pointer' }}>
              <input
                type="radio" name="contact_type" value={r.value}
                checked={role === r.value}
                onChange={() => setRole(r.value)}
                style={{
                  position: 'absolute',
                  width: 1,
                  height: 1,
                  padding: 0,
                  margin: -1,
                  overflow: 'hidden',
                  clip: 'rect(0, 0, 0, 0)',
                  whiteSpace: 'nowrap',
                  border: 0,
                }}
              />
              <span className="radio-box" style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 8,
                border: `1px solid ${role === r.value ? '#2563EB' : '#DBEAFE'}`,
                background: role === r.value ? '#EFF6FF' : '#fff',
                fontSize: 13,
                color: role === r.value ? '#172554' : '#334155',
                fontWeight: role === r.value ? 600 : 400,
                transition: 'border-color 0.15s, background 0.15s',
              }}>
                <span>{r.label}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Name */}
      <div className="form-group">
        <label className="form-label" htmlFor={`enq-name-${formId}`}>
          Name <span style={{ color: '#e05252' }}>*</span>
        </label>
        <input
          id={`enq-name-${formId}`} name="name" type="text" required
          className="form-input" placeholder="Dr. Ramesh Kumar"
        />
      </div>

      {/* Email */}
      <div className="form-group">
        <label className="form-label" htmlFor={`enq-email-${formId}`}>
          Email <span style={{ color: '#e05252' }}>*</span>
        </label>
        <input
          id={`enq-email-${formId}`} name="email" type="email" required
          className="form-input" placeholder="you@college.ac.in"
        />
      </div>

      {/* Mobile Number */}
      <div className="form-group">
        <label className="form-label" htmlFor={`enq-phone-${formId}`}>
          Mobile Number
        </label>
        <input
          id={`enq-phone-${formId}`} name="phone" type="tel"
          className="form-input" placeholder="+91 98765 43210"
        />
      </div>

      {/* Message */}
      <div className="form-group">
        <label className="form-label" htmlFor={`enq-message-${formId}`}>
          Message <span style={{ color: '#e05252' }}>*</span>
        </label>
        <textarea
          id={`enq-message-${formId}`} name="message" rows={5} required
          className="form-input"
          style={{ resize: 'vertical', minHeight: 120 }}
          placeholder="Tell us what you need — program, batch size, timeline, or anything else…"
        />
      </div>

      {errMsg && (
        <p role="alert" style={{ color: '#ef4444', fontSize: 13, marginTop: 4 }}>{errMsg}</p>
      )}

      <button
        type="submit"
        className="btn btn-gold btn-lg"
        style={{ width: '100%', marginTop: 8, opacity: loading ? 0.65 : 1 }}
        disabled={loading}
      >
        {loading ? 'Sending…' : 'Send message →'}
      </button>
      <p className="t-label c-muted text-center" style={{ marginTop: 10 }}>
        We reply within 24 hours on working days. No spam.
      </p>
    </form>
  )
}
