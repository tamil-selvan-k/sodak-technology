import type { Metadata } from 'next'
import Link from 'next/link'
import { listPrograms } from '@/modules/programs/programs.service'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Campus Training Programs',
  description: 'Five structured placement-training tracks for CS/IT/ECE colleges across Tamil Nadu — Full Stack Web, Java, Python & ML, DevOps & Cloud, Cybersecurity, or a custom program.',
  openGraph: {
    title: 'Campus Training Programs | SODAK Technology',
    description: 'Structured placement-training tracks delivered inside your campus by working engineers from top MNCs.',
    url: 'https://sodakedutech.in/programs',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
    type: 'website',
  },
}

const TRACKS = [
  {
    code: 'A',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
    label: 'Full Stack Web',
    color: '#2563eb',
    gradientFrom: '#1e40af',
    gradientTo: '#2563eb',
    duration: '90 days',
    mode: 'On-campus',
    featured: true,
    bullets: ['React, Node.js, REST APIs', 'SQL & NoSQL databases', 'Deployment & Git workflow'],
  },
  {
    code: 'B',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/>
      </svg>
    ),
    label: 'Java & Backend',
    color: '#1e3a8a',
    gradientFrom: '#172554',
    gradientTo: '#1e3a8a',
    duration: '75 days',
    mode: 'On-campus',
    featured: false,
    bullets: ['Core Java + Spring Boot', 'Hibernate & JPA', 'Microservices fundamentals'],
  },
  {
    code: 'C',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
      </svg>
    ),
    label: 'Python & ML',
    color: '#3b82f6',
    gradientFrom: '#1e40af',
    gradientTo: '#3b82f6',
    duration: '60 days',
    mode: 'Hybrid',
    featured: false,
    bullets: ['Python core + data structures', 'pandas, numpy, matplotlib', 'ML models & scikit-learn'],
  },
  {
    code: 'D',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
      </svg>
    ),
    label: 'DevOps & Cloud',
    color: '#1d4ed8',
    gradientFrom: '#1e3a8a',
    gradientTo: '#1d4ed8',
    duration: '45 days',
    mode: 'Hybrid',
    featured: false,
    bullets: ['AWS core services (EC2, S3, RDS)', 'Docker & container basics', 'CI/CD pipeline setup'],
  },
  {
    code: 'E',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
      </svg>
    ),
    label: 'Cybersecurity',
    color: '#60a5fa',
    gradientFrom: '#1e40af',
    gradientTo: '#60a5fa',
    duration: '60 days',
    mode: 'On-campus',
    featured: false,
    bullets: ['Network security fundamentals', 'Web app vulnerabilities (OWASP)', 'CTF-style practical labs'],
  },
  {
    code: '✦',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
      </svg>
    ),
    label: 'Custom Program',
    color: '#1e40af',
    gradientFrom: '#172554',
    gradientTo: '#1e40af',
    duration: 'Flexible',
    mode: 'Any',
    featured: false,
    bullets: ['Tailored to your batch & calendar', 'Mix & match modules', 'Dedicated program manager'],
  },
]

export default async function ProgramsPage() {
  const { data: programs } = await listPrograms({ perPage: 20 }).catch(() => ({ data: [] }))

  return (
    <>
      {/* Page hero — deep blue gradient */}
      <div className="page-hero-deep">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span className="active">Programs</span>
          </div>
          <p className="section-eyebrow">Our Programs</p>
          <h1 className="t-page c-white" style={{ marginBottom: 12, marginTop: 10, maxWidth: 620 }}>
            Campus Training Programs for Real Placement Results
          </h1>
          <p className="t-lg" style={{ color: '#bfdbfe', maxWidth: 560 }}>
            Five structured tracks + a custom option — designed around what MNCs actually test during campus drives.
          </p>
          <div className="hero-stat-chips">
            <span className="hero-stat-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              5 Training Tracks
            </span>
            <span className="hero-stat-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
              Industry Trainers
            </span>
            <span className="hero-stat-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3H3v18h18V3H5zm8 14H7v-2h6v2zm0-4H7v-2h6v2zm0-4H7V7h6v2zm4 8h-2V7h2v10z"/></svg>
              On-campus Delivery
            </span>
          </div>
        </div>
      </div>

      {/* Programs grid — light bg */}
      <section className="s-light">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-eyebrow">Training Tracks</p>
            <h2 className="t-h1 c-heading">Choose Your Path</h2>
            <p>Each track is designed around what MNCs actually test during campus drives.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24, marginTop: 48 }}>
            {TRACKS.map((track) => {
              const program = programs.find(p => p.trackCode === track.code)
              return (
                <div key={track.code} className="program-card" style={{ position: 'relative' }}>
                  {track.featured && (
                    <div style={{
                      position: 'absolute', top: 16, right: 16, zIndex: 2,
                      background: '#2563eb', color: '#ffffff',
                      fontSize: 10, fontWeight: 800, letterSpacing: '0.08em',
                      textTransform: 'uppercase', padding: '4px 12px', borderRadius: '100px',
                    }}>
                      Most Popular
                    </div>
                  )}
                  {/* Gradient header */}
                  <div className="program-card-header" style={{ background: `linear-gradient(135deg, ${track.gradientFrom} 0%, ${track.gradientTo} 100%)` }}>
                    <div style={{ color: '#ffffff', zIndex: 1, position: 'relative' }}>
                      {track.icon}
                    </div>
                    <div style={{ marginLeft: 14, zIndex: 1, position: 'relative' }}>
                      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: 2 }}>
                        Track {track.code}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
                        {program?.title ?? track.label}
                      </div>
                    </div>
                  </div>
                  <div className="program-card-body">
                    {program?.summary ? (
                      <p className="t-sm c-body" style={{ marginBottom: 16 }}>{program.summary}</p>
                    ) : (
                      <p className="t-sm c-body" style={{ marginBottom: 16 }}>
                        Industry-aligned curriculum taught by working engineers — mapped to real job descriptions.
                      </p>
                    )}
                    {/* Bullets */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                      {(program?.outcomes && (program.outcomes as string[]).length > 0
                        ? (program.outcomes as string[]).slice(0, 3)
                        : track.bullets
                      ).map((b: string, i: number) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                          <span style={{ width: 18, height: 18, borderRadius: '50%', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                          </span>
                          <span className="t-sm c-body">{b}</span>
                        </div>
                      ))}
                    </div>
                    {/* Meta chips */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: '100px', padding: '5px 12px', fontSize: 12, fontWeight: 600, color: '#1e40af' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
                        {program?.duration ?? track.duration}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#eff6ff', border: '1px solid #dbeafe', borderRadius: '100px', padding: '5px 12px', fontSize: 12, fontWeight: 600, color: '#1e40af' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>
                        {program?.deliveryMode?.replace('_', '-') ?? track.mode}
                      </span>
                    </div>
                    <div style={{ marginTop: 'auto' }}>
                      {program ? (
                        <Link href={`/programs/${program.slug}`} className="btn btn-gold arrow-link" style={{ width: '100%', justifyContent: 'center' }}>
                          View Details <span className="arrow-icon">→</span>
                        </Link>
                      ) : (
                        <Link href="/contact" className="btn btn-outline arrow-link" style={{ width: '100%', justifyContent: 'center' }}>
                          Enquire About This Track <span className="arrow-icon">→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why us — dark navy */}
      <section className="s-darker" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(rgba(96,165,250,0.05) 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header text-center">
            <p className="section-eyebrow">Why SODAK</p>
            <h2 className="t-h1" style={{ color: '#ffffff' }}>What Makes Us Different</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20, marginTop: 40 }}>
            {[
              { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3H3v18h18V3H5zm8 14H7v-2h6v2zm0-4H7v-2h6v2zm0-4H7V7h6v2zm4 8h-2V7h2v10z"/></svg>, title: 'On-Campus Delivery', desc: 'We come to your college — no student travel, no logistics.' },
              { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>, title: 'Industry Trainers', desc: 'All trainers are currently employed at top MNCs.' },
              { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>, title: 'Hands-on Labs', desc: 'Practice on real tools — not just slides and theory.' },
              { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-8c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z"/></svg>, title: 'Placement-First', desc: 'Every session is mapped to what interviewers actually ask.' },
            ].map(f => (
              <div key={f.title} className="card card-dark" style={{ padding: '28px 20px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14, color: '#60a5fa' }}>{f.icon}</div>
                <p className="t-card c-white" style={{ marginBottom: 8 }}>{f.title}</p>
                <p className="t-sm" style={{ color: '#bfdbfe' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-gold">
        <div className="container">
          <div>
            <h2>Customise a Program for Your Campus</h2>
            <p>Tell us your timeline and student count — we&apos;ll design a program that fits.</p>
          </div>
          <Link href="/contact" className="btn-cta arrow-link">Get a Custom Quote <span className="arrow-icon">→</span></Link>
        </div>
      </div>
    </>
  )
}
