import type { Metadata } from 'next'
import Link from 'next/link'
import { listWebinars } from '@/modules/webinars/webinars.service'
import type { WebinarWithPresenter } from '@/modules/webinars/webinars.types'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Webinars — SODAK Technology',
  description: 'Free live and recorded webinars on placement preparation, technical interviews, and career growth.',
}

const ACCENT_COLORS = ['#2563eb', '#1e40af', '#1e3a8a', '#1d4ed8', '#3b82f6', '#172554']

export default async function WebinarsPage() {
  const { data: webinars } = await listWebinars({ perPage: 30 }).catch(() => ({ data: [] as WebinarWithPresenter[] }))

  const upcoming = webinars.filter(w => w.scheduledAt && new Date(w.scheduledAt) > new Date())
  const past     = webinars.filter(w => !w.scheduledAt || new Date(w.scheduledAt) <= new Date())

  return (
    <>
      {/* Hero — bright blue with glow */}
      <div className="page-hero-vivid" style={{ position: 'relative' }}>
        {/* Glow blobs */}
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: 360, height: 360, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(147,197,253,0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-40px', left: '20%',
          width: 280, height: 200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span className="active">Webinars</span>
          </div>
          <p className="section-eyebrow">Free Webinars</p>
          <h1 className="t-page c-white" style={{ marginBottom: 12, marginTop: 10, maxWidth: 560 }}>
            Learn From the Best. For Free.
          </h1>
          <p className="t-lg" style={{ color: 'rgba(219,234,254,0.9)', maxWidth: 520, marginBottom: 28 }}>
            Live and recorded sessions on placement prep, technical interviews, and career growth — by working engineers from top MNCs.
          </p>
          <Link href="/contact" className="btn btn-gold arrow-link" style={{ display: 'inline-flex', boxShadow: '0 4px 14px rgba(37,99,235,0.35)' }}>
            Register for Next Webinar <span className="arrow-icon">→</span>
          </Link>
        </div>
      </div>

      {/* Webinar content — white with dot grid */}
      <section className="s-light" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="dot-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          {webinars.length === 0 ? (
            /* Rich empty state */
            <div>
              <div className="empty-state">
                <div className="empty-state-icon">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm1 9.464V12h-2v2.768c-.596.347-1 .984-1 1.732 0 1.1.9 2 2 2s2-.9 2-2c0-.748-.404-1.385-1-1.732zM12 1C5.925 1 1 5.925 1 12h2C3 7.029 7.029 3 12 3s9 4.029 9 9h2c0-6.075-4.925-11-11-11z"/></svg>
                </div>
                <h2 className="t-h2 c-heading" style={{ marginBottom: 10 }}>Webinars Coming Soon</h2>
                <p className="t-body c-muted" style={{ marginBottom: 28 }}>
                  We&apos;re scheduling free sessions on placement prep, technical interviews, and career growth. Register your interest and we&apos;ll notify you first.
                </p>
              </div>

              {/* Email capture */}
              <div style={{
                maxWidth: 520, margin: '0 auto 48px',
                background: 'linear-gradient(135deg, #1e40af, #1e3a8a)',
                borderRadius: 20,
                padding: '32px 32px',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', right: -40, top: -40,
                  width: 200, height: 200, borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }} />
                <p style={{ fontFamily: 'var(--font-plus-jakarta)', fontSize: 18, fontWeight: 700, color: '#ffffff', marginBottom: 6, position: 'relative', zIndex: 1 }}>
                  Get Notified First
                </p>
                <p style={{ fontSize: 13, color: '#bfdbfe', marginBottom: 20, position: 'relative', zIndex: 1 }}>
                  We&apos;ll email you as soon as the next session is scheduled.
                </p>
                <div style={{ display: 'flex', gap: 10, position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
                  <Link href="/contact" className="btn btn-gold arrow-link">
                    Notify Me <span className="arrow-icon">→</span>
                  </Link>
                  <a href="https://linkedin.com/company/sodakedutech" target="_blank" rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)',
                      borderRadius: '100px', padding: '10px 20px',
                      fontSize: 13, fontWeight: 600, color: '#ffffff', textDecoration: 'none',
                    }}>
                    Follow on LinkedIn
                  </a>
                </div>
              </div>

              {/* Teaser topics */}
              <div>
                <p className="section-eyebrow" style={{ marginBottom: 20, display: 'block', textAlign: 'center' }}>Upcoming Topics</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                  {[
                    { topic: 'Cracking Technical Interviews at TCS & Infosys', presenter: 'Senior SDE · TCS Digital', date: 'Date TBA', color: '#2563eb' },
                    { topic: 'Resume Writing for Freshers: What Recruiters Actually Read', presenter: 'HR Lead · Cognizant', date: 'Date TBA', color: '#1e40af' },
                    { topic: 'Full Stack Roadmap for Campus Placements 2025', presenter: 'Full Stack Engineer · Zoho', date: 'Date TBA', color: '#1e3a8a' },
                  ].map((w, i) => (
                    <div key={i} className="webinar-ticket">
                      <div className="webinar-ticket-accent" style={{ background: w.color }} />
                      <div className="webinar-ticket-body">
                        <div className="webinar-date-badge">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
                          {w.date}
                        </div>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: '100px', padding: '3px 10px', fontSize: 10, fontWeight: 700, color: '#2563eb', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
                          Upcoming
                        </span>
                        <p className="t-card c-heading" style={{ marginBottom: 8, lineHeight: 1.4 }}>{w.topic}</p>
                        <p className="t-sm c-muted">{w.presenter}</p>
                        <Link href="/contact" className="btn btn-outline arrow-link" style={{ marginTop: 16, display: 'inline-flex', fontSize: 13 }}>
                          Register Interest <span className="arrow-icon">→</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {upcoming.length > 0 && (
                <div style={{ marginBottom: 56 }}>
                  <div className="section-header">
                    <p className="section-eyebrow">Upcoming Sessions</p>
                    <h2 className="t-h2 c-heading">Register for a Free Webinar</h2>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24, marginTop: 32 }}>
                    {upcoming.map((w, i) => (
                      <div key={w.id} className="webinar-ticket">
                        <div className="webinar-ticket-accent" style={{ background: ACCENT_COLORS[i % ACCENT_COLORS.length] }} />
                        <div className="webinar-ticket-body">
                          {w.scheduledAt && (
                            <div className="webinar-date-badge">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
                              {new Date(w.scheduledAt).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                          )}
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#dcfce7', border: '1px solid #bbf7d0', borderRadius: '100px', padding: '3px 10px', fontSize: 10, fontWeight: 700, color: '#16a34a', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
                            Live
                          </span>
                          <p className="t-card c-heading" style={{ marginBottom: 8, lineHeight: 1.4 }}>{w.title}</p>
                          {w.description && <p className="t-sm c-muted" style={{ marginBottom: 10 }}>{w.description}</p>}
                          {w.presenter && (
                            <p className="t-micro c-muted" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
                              Hosted by {w.presenter.name}
                            </p>
                          )}
                          <Link href="/contact" className="btn btn-gold btn-full arrow-link" style={{ marginTop: 16, justifyContent: 'center', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}>
                            Register Free <span className="arrow-icon">→</span>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {past.length > 0 && (
                <div>
                  <div className="section-header">
                    <p className="section-eyebrow">Past Sessions</p>
                    <h2 className="t-h2 c-heading">Watch Recordings</h2>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24, marginTop: 32 }}>
                    {past.map((w, i) => (
                      <div key={w.id} className="webinar-ticket">
                        <div className="webinar-ticket-accent" style={{ background: ACCENT_COLORS[i % ACCENT_COLORS.length], opacity: 0.5 }} />
                        <div className="webinar-ticket-body">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: '100px', padding: '3px 10px', fontSize: 10, fontWeight: 700, color: '#1e40af', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
                            Recording
                          </span>
                          <p className="t-card c-heading" style={{ marginBottom: 8, lineHeight: 1.4 }}>{w.title}</p>
                          {w.description && <p className="t-sm c-muted" style={{ marginBottom: 10 }}>{w.description}</p>}
                          {w.presenter && (
                            <p className="t-micro c-muted" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
                              By {w.presenter.name}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <div className="cta-gold">
        <div className="container">
          <div>
            <h2>Want Us to Host a Webinar for Your Students?</h2>
            <p>We can run exclusive live sessions for your college — free of charge.</p>
          </div>
          <Link href="/contact" className="btn-cta arrow-link">Request a Webinar <span className="arrow-icon">→</span></Link>
        </div>
      </div>
    </>
  )
}
