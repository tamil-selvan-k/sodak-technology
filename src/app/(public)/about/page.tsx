import type { Metadata } from 'next'
import Link from 'next/link'
import { getSettings } from '@/modules/settings/settings.service'
import SpotlightCarousel from '@/components/ui/SpotlightCarousel'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about SODAK Technology — founded in 2024, helping students land their dream jobs with expert-led campus placement training across Tamil Nadu.',
  openGraph: {
    title: 'About SODAK Technology',
    description: 'Our story, our values, and the team behind India\'s fastest-growing campus placement training company.',
    url: 'https://sodakedutech.in/about',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
    type: 'website',
  },
}

const TIMELINE = [
  { year: '2024', title: 'SODAK Founded', desc: 'Started as a campus placement training unit in Chennai, built by engineers for engineers.' },
  { year: '2025', title: 'Launched CTF Platform', desc: 'Built SODAK CTF — a gamified cybersecurity practice platform for students.' },
  { year: '2026', title: 'Growing Across Tamil Nadu', desc: 'Expanding placement training partnerships with colleges across the state.' },
]

const VALUES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3H3v18h18V3H5zm8 14H7v-2h6v2zm0-4H7v-2h6v2zm0-4H7V7h6v2zm4 8h-2V7h2v10z"/>
      </svg>
    ),
    title: 'Practice-led Training',
    desc: 'Every module includes hands-on labs and real-world projects — theory alone does not place students.',
    color: '#2563eb',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3-8c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z"/>
      </svg>
    ),
    title: 'Placement-first Focus',
    desc: 'We measure our success by your placement rate, not by course completion certificates.',
    color: '#1e40af',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
      </svg>
    ),
    title: 'Industry Integrity',
    desc: 'All trainers sign NDAs and follow strict content accuracy standards before entering classrooms.',
    color: '#3b82f6',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: 'Outcomes-driven',
    desc: 'Every program is built backwards from real job descriptions — we train what companies actually hire for.',
    color: '#1e3a8a',
  },
]

export default async function AboutPage() {
  const settings = await getSettings().catch(() => null)

  const rawImages = (settings as (typeof settings & { aboutImages?: unknown }) | null)?.aboutImages
  const carouselImages: string[] = (
    Array.isArray(rawImages) ? rawImages : []
  ).filter((u): u is string => typeof u === 'string' && u.length > 0)
  if (!carouselImages.length && settings?.aboutImageUrl) carouselImages.push(settings.aboutImageUrl)
  const ABOUT_FALLBACK = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800'
  if (!carouselImages.length) carouselImages.push(ABOUT_FALLBACK)

  return (
    <>
      {/* Page hero — light blue gradient */}
      <div className="page-hero-light">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(23,37,84,0.35)' }}>/</span>
            <span className="active">About</span>
          </div>
          <p className="section-eyebrow">Our Story</p>
          <h1 className="t-page" style={{ color: '#172554', maxWidth: 640, marginTop: 10, marginBottom: 14 }}>
            From Campus Visits to Chennai&apos;s Most Trusted Placement Partner
          </h1>
          <p className="t-lg" style={{ color: '#475569', maxWidth: 560, marginBottom: 24 }}>
            Founded in 2024 by engineers who lived the placement grind — SODAK Technology was built to give every student the unfair advantage they deserve.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span className="hero-stat-chip-dark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
              Founded 2024
            </span>
            <span className="hero-stat-chip-dark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              Chennai, Tamil Nadu
            </span>
            <span className="hero-stat-chip-dark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
              30+ Active Trainers
            </span>
          </div>
        </div>
      </div>

      {/* Story + carousel — white bg */}
      <section className="s-light">
        <div className="dot-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="who-grid" style={{ alignItems: 'start' }}>
            <div>
              <p className="section-eyebrow">Who We Are</p>
              <h2 className="t-h1 c-heading" style={{ marginBottom: 20 }}>
                Building Careers Since 2024
              </h2>
              <p className="t-lg c-muted" style={{ marginBottom: 16 }}>
                SODAK Technology was founded in Chennai with a single mission: give college students the practical, industry-level training that coursework alone can never provide.
              </p>
              <div className="pull-quote">
                &ldquo;Our founding team were engineers who had been through the grind — campus drives, aptitude tests, technical rounds, and HR interviews. They knew exactly what students were missing and built SODAK to fill that gap.&rdquo;
              </div>
              <p className="t-body c-muted">
                Today we have a roster of working engineers as trainers — every one of them currently employed at the same companies your students aspire to join.
              </p>
            </div>
            {/* Spotlight carousel */}
            <SpotlightCarousel images={carouselImages} />
          </div>
        </div>
      </section>

      {/* Timeline — dark navy */}
      <section className="about-timeline-section" style={{ padding: '64px 0' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header text-center">
            <p className="section-eyebrow">Our Journey</p>
            <h2 className="t-h1" style={{ color: '#ffffff', marginBottom: 8 }}>Building Towards Excellence</h2>
            <p style={{ color: '#bfdbfe', fontSize: 16, maxWidth: 520, margin: '10px auto 0' }}>From a single classroom to Tamil Nadu&apos;s fastest-growing placement training company.</p>
          </div>
          <div className="timeline" style={{ maxWidth: 640, margin: '48px auto 0' }}>
            {TIMELINE.map((item, i) => (
              <div key={item.year} className="timeline-item">
                <div className="timeline-line">
                  <div className="timeline-dot" />
                  {i < TIMELINE.length - 1 && <div className="timeline-rail" />}
                </div>
                <div className="timeline-content" style={{ paddingLeft: 20 }}>
                  <p className="timeline-year">{item.year}</p>
                  <p className="t-card" style={{ color: '#ffffff', marginBottom: 6 }}>{item.title}</p>
                  <p className="t-sm" style={{ color: '#bfdbfe' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & values — light bg with dot grid */}
      <section className="s-alt" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="dot-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header text-center">
            <p className="section-eyebrow">Our Values</p>
            <h2 className="t-h1 c-heading">What We Stand For</h2>
            <p style={{ color: '#64748b', fontSize: 16, maxWidth: 500, margin: '12px auto 0' }}>
              Every decision we make comes back to these four principles.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginTop: 40 }}>
            {VALUES.map(v => (
              <div key={v.title} className="card card-light" style={{ padding: '32px 24px' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14,
                  background: v.color, color: '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 18, boxShadow: `0 6px 16px ${v.color}44`,
                }}>
                  {v.icon}
                </div>
                <p className="t-h3 c-heading" style={{ marginBottom: 10 }}>{v.title}</p>
                <p className="t-sm c-body">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band — medium blue */}
      <div className="s-medium" style={{ padding: '56px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 32, textAlign: 'center' }}>
            {[
              { value: '2024', label: 'Year Founded' },
              { value: '30+', label: 'Active Trainers' },
              { value: '5+', label: 'Programs Offered' },
              { value: '100%', label: 'Campus-Delivered' },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontFamily: 'var(--font-plus-jakarta), sans-serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 13, color: '#bfdbfe', marginTop: 8, fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-gold">
        <div className="container">
          <div>
            <h2>Partner With SODAK Technology</h2>
            <p>Bring world-class placement training to your campus — backed by industry-experienced trainers and proven results.</p>
          </div>
          <Link href="/contact" className="btn-cta arrow-link">Start a Conversation <span className="arrow-icon">→</span></Link>
        </div>
      </div>
    </>
  )
}
