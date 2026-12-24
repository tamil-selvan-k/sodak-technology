import type { Metadata } from 'next'
import Link from 'next/link'
import { EnquiryAction } from '@/components/layout/PublicExperience'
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

interface Props { searchParams: { page?: string } }

export default async function TrainersPage({ searchParams }: Props) {
  const page = Math.max(1, Number(searchParams.page ?? 1))
  const { data: trainers, pagination } = await listTrainers({ page, perPage: 20 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 20, pages: 0 } }))

  return (
    <>
      {/* Page hero */}
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span className="active">Trainers</span>
          </div>
          <h1 className="t-page c-white" style={{ marginBottom: 12 }}>Our Expert Trainers</h1>
          <p className="t-lg c-muted" style={{ maxWidth: 540 }}>
            Every trainer at SODAK Technology is a working engineer from a top MNC — teaching what they practice day to day.
          </p>
        </div>
      </div>

      {/* Trust bar */}
      <section className="s-light" style={{ padding: '20px 0' }}>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...TRUST, ...TRUST].map((name, i) => (
              <div key={i} className="marquee-item">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer grid */}
      <section className="s-alt">
        <div className="container">
          {trainers.length === 0 ? (
            <div className="text-center" style={{ padding: '60px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}><svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M12 14c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg></div>
              <h2 className="t-h2 c-heading" style={{ marginBottom: 10 }}>Trainers coming soon</h2>
              <p className="t-body c-muted">Our roster is being finalised. Check back shortly.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
              {trainers.map(t => (
                <Link key={t.id} href={`/trainers/${t.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card card-dark" style={{ padding: '28px 20px', textAlign: 'center', height: '100%' }}>
                    {t.photoUrl ? (
                      <Image src={t.photoUrl} alt={t.name} width={72} height={72}
                        style={{ objectFit: 'cover', borderRadius: '50%', width: 72, height: 72, margin: '0 auto 14px' }} />
                    ) : (
                      <div className="avatar avatar-lg" style={{ margin: '0 auto 14px', background: '#eff6ff', color: '#2563eb', fontSize: 26 }}>
                        {t.name.charAt(0)}
                      </div>
                    )}
                    <p className="t-card c-white" style={{ marginBottom: 4 }}>{t.name}</p>
                    <p className="t-sm c-muted">{t.designation}</p>
                    {t.currentCompany && (
                      <p className="t-micro" style={{ color: '#93c5fd', fontWeight: 600, marginTop: 6 }}>{t.currentCompany}</p>
                    )}
                    {t.yearsExperience && (
                      <p className="t-micro c-muted" style={{ marginTop: 4 }}>{t.yearsExperience}+ years exp</p>
                    )}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, justifyContent: 'center', marginTop: 12 }}>
                      {(t.expertiseTags ?? []).slice(0, 3).map((tag: string) => (
                        <span key={tag} className="badge badge-dark">{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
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
          <EnquiryAction role="TPO" className="btn-cta arrow-link">Book a Trainer <span className="arrow-icon">→</span></EnquiryAction>
        </div>
      </div>
    </>
  )
}
