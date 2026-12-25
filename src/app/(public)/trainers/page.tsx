import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { listTrainers } from '@/modules/trainers/trainers.service'
import PublicPagination from '@/components/ui/PublicPagination'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Our Expert Trainers',
  description: 'Meet the SODAK Technology trainers — working engineers from TCS, Infosys, Wipro, HCL and more who train students inside campus for placement readiness.',
  openGraph: {
    title: 'Our Expert Trainers | SODAK Technology',
    description: 'Every SODAK trainer is a working engineer from a top MNC — teaching what they practice every day.',
    url: 'https://sodakedutech.in/trainers',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
    type: 'website',
  },
}

const TRUST = ['TCS','Infosys','Wipro','HCL','Cognizant','Accenture','IBM','Capgemini','Zoho','Freshworks']

const PLACEHOLDER_TRAINERS = [
  { name: 'Arun Krishnamurthy', designation: 'Senior Software Engineer', company: 'TCS', tags: ['Java', 'Spring Boot', 'SQL'], initial: 'A', color: '#1e40af' },
  { name: 'Priya Venkatesh', designation: 'Full Stack Developer', company: 'Infosys', tags: ['React', 'Node.js', 'REST APIs'], initial: 'P', color: '#2563eb' },
  { name: 'Karthik Subramaniam', designation: 'DevOps Engineer', company: 'Wipro', tags: ['AWS', 'Docker', 'CI/CD'], initial: 'K', color: '#1e3a8a' },
  { name: 'Deepa Ramachandran', designation: 'Data Scientist', company: 'HCL', tags: ['Python', 'ML', 'pandas'], initial: 'D', color: '#3b82f6' },
  { name: 'Vignesh Ramasamy', designation: 'Cybersecurity Analyst', company: 'Cognizant', tags: ['Network Sec', 'OWASP', 'CTF'], initial: 'V', color: '#1d4ed8' },
  { name: 'Meera Sundaram', designation: 'Backend Engineer', company: 'Accenture', tags: ['Python', 'Django', 'PostgreSQL'], initial: 'M', color: '#1e40af' },
]

interface Props { searchParams: { page?: string } }

export default async function TrainersPage({ searchParams }: Props) {
  const page = Math.max(1, Number(searchParams.page ?? 1))
  const { data: trainers, pagination } = await listTrainers({ page, perPage: 20 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 20, pages: 0 } }))

  const hasTrainers = trainers.length > 0

  return (
    <>
      {/* Page hero — dark navy with glow */}
      <div className="page-hero-navy" style={{ position: 'relative' }}>
        {/* Glow blobs */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-60px',
          width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: '30%',
          width: 300, height: 200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span className="active">Trainers</span>
          </div>
          <p className="section-eyebrow">Our Expert Team</p>
          <h1 className="t-page c-white" style={{ marginBottom: 12, marginTop: 10, maxWidth: 640 }}>
            Trainers From the Companies Your Students Want to Join
          </h1>
          <p className="t-lg" style={{ color: '#bfdbfe', maxWidth: 540, marginBottom: 24 }}>
            Every trainer at SODAK Technology is a working engineer from a top MNC — teaching what they practice day to day.
          </p>
          <div className="hero-stat-chips">
            <span className="hero-stat-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
              30+ Active Trainers
            </span>
            <span className="hero-stat-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
              10+ Years Avg Experience
            </span>
            <span className="hero-stat-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              Top MNC Engineers
            </span>
          </div>
        </div>
      </div>

      {/* Trust bar — white */}
      <section className="s-light" style={{ padding: '20px 0' }}>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...TRUST, ...TRUST].map((name, i) => (
              <div key={i} className="marquee-item">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer grid — light blue alt */}
      <section className="s-alt" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="dot-grid-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header text-center" style={{ marginBottom: 48 }}>
            <p className="section-eyebrow">Meet the Team</p>
            <h2 className="t-h1 c-heading">The Engineers Behind SODAK</h2>
            <p style={{ color: '#64748b', fontSize: 16, maxWidth: 520, margin: '12px auto 0' }}>
              Each trainer brings real-world experience from the companies your students aspire to join.
            </p>
          </div>

          {hasTrainers ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
              {trainers.map(t => (
                <Link key={t.id} href={`/trainers/${t.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="trainer-card">
                    <div className="trainer-avatar-wrap">
                      <div className="trainer-avatar-ring" />
                      <div className="trainer-avatar-inner">
                        {t.photoUrl ? (
                          <Image
                            src={t.photoUrl}
                            alt={t.name}
                            width={84} height={84}
                            style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                          />
                        ) : (
                          <span style={{ fontFamily: 'var(--font-plus-jakarta)', fontWeight: 700 }}>
                            {t.name.charAt(0)}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="t-card c-heading" style={{ marginBottom: 2 }}>{t.name}</p>
                    <p className="t-sm c-muted">{t.designation}</p>
                    {t.currentCompany && (
                      <div className="trainer-company-badge">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                        {t.currentCompany}
                      </div>
                    )}
                    {t.yearsExperience && (
                      <p className="t-micro c-muted" style={{ marginBottom: 10 }}>{t.yearsExperience}+ years experience</p>
                    )}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'center', marginTop: 'auto' }}>
                      {(t.expertiseTags ?? []).slice(0, 3).map((tag: string) => (
                        <span key={tag} style={{
                          background: '#eff6ff', border: '1px solid #dbeafe',
                          borderRadius: '100px', padding: '3px 10px',
                          fontSize: 11, fontWeight: 600, color: '#1e40af',
                        }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* Rich placeholder grid */
            <div>
              <div style={{
                background: 'linear-gradient(135deg, #1e40af, #1e3a8a)',
                borderRadius: 20,
                padding: '28px 32px',
                marginBottom: 36,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', right: -40, top: -40,
                  width: 200, height: 200, borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(96,165,250,0.15) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                }} />
                <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
                </div>
                <div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#ffffff', marginBottom: 4 }}>Trainer roster finalising — check back soon</p>
                  <p style={{ fontSize: 13, color: '#bfdbfe' }}>Our expert trainers from top MNCs are being onboarded. In the meantime, enquire to know who&apos;s available for your campus.</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 24 }}>
                {PLACEHOLDER_TRAINERS.map((t) => (
                  <div key={t.name} className="trainer-card" style={{ opacity: 0.7 }}>
                    <div className="trainer-avatar-wrap">
                      <div className="trainer-avatar-ring" style={{ background: `linear-gradient(135deg, ${t.color}, #60a5fa)` }} />
                      <div className="trainer-avatar-inner" style={{ background: t.color }}>
                        <span style={{ fontFamily: 'var(--font-plus-jakarta)', fontWeight: 700, color: '#ffffff', fontSize: 28 }}>
                          {t.initial}
                        </span>
                      </div>
                    </div>
                    <p className="t-card c-heading" style={{ marginBottom: 2 }}>{t.name}</p>
                    <p className="t-sm c-muted">{t.designation}</p>
                    <div className="trainer-company-badge">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                      {t.company}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'center', marginTop: 'auto' }}>
                      {t.tags.map((tag: string) => (
                        <span key={tag} style={{
                          background: '#eff6ff', border: '1px solid #dbeafe',
                          borderRadius: '100px', padding: '3px 10px',
                          fontSize: 11, fontWeight: 600, color: '#1e40af',
                        }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <PublicPagination page={pagination.page} pages={pagination.pages} total={pagination.total} basePath="/trainers" />
        </div>
      </section>

      {/* CTA */}
      <div className="cta-gold">
        <div className="container">
          <div>
            <h2>Bring Our Trainers to Your Campus</h2>
            <p>We deliver training on-site — no student travel, no logistics hassle.</p>
          </div>
          <Link href="/contact" className="btn-cta arrow-link">Book a Trainer <span className="arrow-icon">→</span></Link>
        </div>
      </div>
    </>
  )
}
