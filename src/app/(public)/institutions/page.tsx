import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { listInstitutions } from '@/modules/institutions/institutions.service'
import CampusPlanner from './_components/CampusPlanner'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Partner Institutions — SODAK Technology',
  description: 'SODAK Technology partners with colleges across Tamil Nadu for on-campus placement training.',
}

export default async function InstitutionsPage() {
  const { data: institutions } = await listInstitutions({ perPage: 60 }).catch(() => ({ data: [] }))

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span className="active">Institutions</span>
          </div>
          <h1 className="t-page c-white" style={{ marginBottom: 12 }}>Partner Institutions</h1>
          <p className="t-lg c-muted" style={{ maxWidth: 540 }}>
            We deliver on-campus placement training at engineering and arts colleges across Tamil Nadu and beyond.
          </p>
        </div>
      </div>

      <section className="s-light">
        <div className="container">
          {institutions.length === 0 ? (
            <div className="text-center" style={{ padding: '60px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}><svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg></div>
              <h2 className="t-h2 c-heading" style={{ marginBottom: 10 }}>Institutions coming soon</h2>
              <p className="t-body c-muted">Our partner directory is being published. Check back shortly.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {institutions.map((inst: { id: string; slug: string; name: string; city?: string | null; state?: string | null; institutionType?: string | null; logoUrl?: string | null; logoPermission?: boolean }) => (
                <Link key={inst.id} href={`/institutions/${inst.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card card-dark sodak-directory-card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16, height: '100%', minHeight: 100 }}>
                    {inst.logoPermission && inst.logoUrl ? (
                      <Image src={inst.logoUrl} alt={inst.name} width={48} height={48}
                        style={{ objectFit: 'contain', borderRadius: 8, flexShrink: 0, width: 48, height: 48, background: '#fff', padding: 4 }} />
                    ) : (
                      <div style={{ width: 48, height: 48, flexShrink: 0, borderRadius: 8, background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#93c5fd"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
                      </div>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="t-card c-white" style={{ marginBottom: 6 }}>{inst.name}</p>
                    {(inst.city || inst.state) && (
                      <p className="t-sm c-muted">{[inst.city, inst.state].filter(Boolean).join(', ')}</p>
                    )}
                    {inst.institutionType && (
                      <span className="badge badge-dark" style={{ marginTop: 8, display: 'inline-block' }}>{inst.institutionType.replace('_', ' ')}</span>
                    )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CampusPlanner />

      <div className="cta-gold">
        <div className="container">
          <div>
            <h2>Is Your College Not Listed?</h2>
            <p>Reach out to become a SODAK partner institution — onboarding is free.</p>
          </div>
          <Link href="/contact" className="btn-cta arrow-link">Partner With Us <span className="arrow-icon">→</span></Link>
        </div>
      </div>
    </>
  )
}
