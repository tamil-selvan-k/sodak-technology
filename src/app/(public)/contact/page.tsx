import type { Metadata } from 'next'
import Link from 'next/link'
import EnquiryForm from './_components/EnquiryForm'
import FaqAccordion from '@/components/ui/FaqAccordion'

export const metadata: Metadata = {
  title: 'Contact & Enquiry',
  description: 'Book a campus placement training program or ask a question. We respond within 24 hours.',
}

const CONTACT_FAQS = [
  {
    question: 'What is the minimum batch size you accept?',
    answer: "There's no hard minimum, but programs are most effective with 20+ students. We've delivered workshops for batches of 30 up to 250. Smaller batches get more 1:1 time; larger batches leverage our assessment platform for efficient screening.",
  },
  {
    question: 'Do you come to the campus or do students travel to you?',
    answer: "We come to you. All programs are delivered at your institution — in your labs, lecture halls, or online. We don't require students to travel anywhere.",
  },
  {
    question: 'How long does a typical program run?',
    answer: "Programs range from a 1-day bootcamp to a 6-week intensive depending on the track and batch calendar. We design around your academic schedule — not the other way around.",
  },
  {
    question: 'Can we combine multiple tracks?',
    answer: "Yes. Many colleges combine Placement Prep with Cloud & DevOps for final-year batches, or add Assessment Screening as the exit track. Tell us what you want and we'll scope it.",
  },
  {
    question: 'Do you offer certifications?',
    answer: "We issue SODAK Technology completion certificates. For cloud tracks, we align content to AWS/Azure certification paths and run practice assessments — but the certification exam is taken separately through the vendor.",
  },
  {
    question: 'What about corporate and FDP training?',
    answer: 'Yes — we run Faculty Development Programs (FDPs) and corporate upskilling programs. The process is the same: enquire here, we\'ll scope and propose.',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero — medium blue with glow */}
      <section className="page-hero-contact">
        {/* Decorative glow blobs */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-60px', left: '-60px',
          width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span className="active">Contact</span>
          </div>
          <p className="section-eyebrow">Get In Touch</p>
          <h1 className="t-page c-white" style={{ maxWidth: 580, marginTop: 10, marginBottom: 14 }}>
            Let&apos;s Talk About Your Campus
          </h1>
          <p className="t-lg" style={{ color: '#bfdbfe', maxWidth: 520, marginBottom: 28 }}>
            Share your placement calendar, batch size, and target companies — we&apos;ll design the right program and get back to you within 24 hours.
          </p>
          {/* Contact chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href="tel:+918939366259" className="hero-stat-chip-dark" style={{ textDecoration: 'none' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              +91 89393 66259
            </a>
            <a href="mailto:sodakedutech@gmail.com" className="hero-stat-chip-dark" style={{ textDecoration: 'none' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
              sodakedutech@gmail.com
            </a>
            <a href="https://wa.me/916381474648" target="_blank" rel="noopener noreferrer" className="hero-stat-chip-dark" style={{ textDecoration: 'none' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="contact-section-bg" style={{ padding: '64px 0' }}>
        <div className="container">
          <div className="two-col gap-48" style={{ alignItems: 'start' }}>

            {/* Left — Enquiry form wrapped in white card */}
            <div>
              <div style={{
                background: '#ffffff',
                border: '1px solid #dbeafe',
                borderRadius: 24,
                padding: '36px 32px',
                boxShadow: '0 4px 24px rgba(37,99,235,0.07), 0 0 0 1px rgba(37,99,235,0.04)',
              }}>
                <div style={{ marginBottom: 24 }}>
                  <h2 className="t-h2 c-heading" style={{ marginBottom: 6 }}>Send an Enquiry</h2>
                  <p className="t-sm c-body">
                    We read every message. Typical response: <strong style={{ color: '#1e40af' }}>under 24 hours</strong> on working days.
                  </p>
                </div>
                <EnquiryForm />
              </div>
            </div>

            {/* Right — Contact info sidebar */}
            <div style={{ paddingTop: 8 }}>

              {/* Contact methods */}
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>Direct Contact</p>

                <a href="tel:+918939366259" className="contact-method-card">
                  <div className="contact-method-icon" style={{ background: '#eff6ff', color: '#2563eb', boxShadow: '0 0 16px rgba(37,99,235,0.2)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                  </div>
                  <div>
                    <div className="contact-method-label">Phone</div>
                    <div className="contact-method-value">+91 89393 66259</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 1 }}>Mon–Sat, 9 AM – 7 PM IST</div>
                  </div>
                </a>

                <a href="tel:+916381474648" className="contact-method-card">
                  <div className="contact-method-icon" style={{ background: '#eef2ff', color: '#4f46e5', boxShadow: '0 0 16px rgba(79,70,229,0.15)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                  </div>
                  <div>
                    <div className="contact-method-label">Alternate Phone</div>
                    <div className="contact-method-value">+91 63814 74648</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 1 }}>Mon–Sat, 9 AM – 7 PM IST</div>
                  </div>
                </a>

                <a href="mailto:sodakedutech@gmail.com" className="contact-method-card">
                  <div className="contact-method-icon" style={{ background: '#fdf4ff', color: '#7c3aed', boxShadow: '0 0 16px rgba(124,58,237,0.15)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
                  </div>
                  <div>
                    <div className="contact-method-label">Email</div>
                    <div className="contact-method-value" style={{ wordBreak: 'break-all' }}>sodakedutech@gmail.com</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 1 }}>General enquiries</div>
                  </div>
                </a>

                <a href="https://wa.me/916381474648" target="_blank" rel="noopener noreferrer" className="contact-method-card">
                  <div className="contact-method-icon" style={{ background: '#f0fdf4', color: '#16a34a', boxShadow: '0 0 16px rgba(34,197,94,0.2)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                  </div>
                  <div>
                    <div className="contact-method-label">WhatsApp</div>
                    <div className="contact-method-value">+91 63814 74648</div>
                    <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 1 }}>Fastest response channel</div>
                  </div>
                </a>
              </div>

              {/* Location */}
              <div className="card card-light" style={{ padding: '20px 22px', marginBottom: 12 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Location</p>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  </div>
                  <div>
                    <p className="t-sm fw-600 c-heading">Chennai, Tamil Nadu</p>
                    <p className="t-sm c-body" style={{ marginTop: 4, lineHeight: 1.7 }}>
                      Campus-first — we come to you. Training delivered at your institution.
                    </p>
                  </div>
                </div>
              </div>

              {/* Business hours */}
              <div className="card card-light" style={{ padding: '20px 22px', marginBottom: 12 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Business Hours</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    { days: 'Monday – Friday', hours: '9:00 AM – 7:00 PM' },
                    { days: 'Saturday', hours: '9:00 AM – 5:00 PM' },
                    { days: 'Sunday', hours: 'Closed' },
                  ].map(r => (
                    <div key={r.days} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                      <span style={{ color: '#64748b' }}>{r.days}</span>
                      <span style={{ fontWeight: 600, color: '#172554' }}>{r.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust badge */}
              <div className="trust-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#16a34a', flexShrink: 0 }}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                Response within 24 hours on working days
              </div>

              {/* Next steps */}
              <div className="card card-dark" style={{ padding: '24px 22px', marginTop: 12, background: '#1e3a8a' }}>
                <p className="t-sm fw-600" style={{ color: '#ffffff', marginBottom: 12 }}>Typical next steps</p>
                <ol style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 0, listStyle: 'none' }}>
                  {[
                    'We review your enquiry (within 24h)',
                    '30-min call to understand your needs',
                    'Custom program proposal sent',
                    'Training scheduled and confirmed',
                  ].map((step, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#bfdbfe' }}>
                      <span style={{
                        background: '#2563EB', color: '#ffffff',
                        width: 22, height: 22, borderRadius: '50%',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, flexShrink: 0,
                        boxShadow: '0 0 10px rgba(37,99,235,0.4)',
                      }}>{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Social */}
              <div style={{ marginTop: 20 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Follow Us</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[
                    {
                      label: 'LinkedIn', href: 'https://linkedin.com/company/sodakedutech', bg: '#0a66c2',
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
                    },
                    {
                      label: 'X / Twitter', href: 'https://twitter.com/sodakedutech', bg: '#000',
                      icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.74-8.851L2.25 2.25h6.988l4.255 5.627zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                    },
                    {
                      label: 'YouTube', href: 'https://youtube.com/@sodakedutech', bg: '#ff0000',
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
                    },
                  ].map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                      className="social-icon-btn" style={{ background: s.bg }}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="s-alt" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="dot-grid-bg" />
        <div className="container-sm" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header text-center">
            <p className="section-eyebrow">FAQs</p>
            <h2 className="t-h2 c-heading">Common Questions</h2>
          </div>
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>
    </>
  )
}
