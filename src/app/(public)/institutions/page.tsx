import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { listInstitutions } from '@/modules/institutions/institutions.service'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Partner Institutions | SODAK Technology',
  description: 'Explore SODAK Technology campus partnerships and institution-led training programmes.',
}

export default async function InstitutionsPage() {
  const { data: institutions } = await listInstitutions({ perPage: 60 }).catch(() => ({ data: [] }))

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span aria-hidden="true">/</span>
            <span className="active">Institutions</span>
          </div>
          <span className="sodak-eyebrow sodak-eyebrow-light">Our campus network</span>
          <h1 className="t-page c-white" style={{ marginTop: 12, marginBottom: 14 }}>Learning partnerships, built around each campus.</h1>
          <p className="t-lg c-muted" style={{ maxWidth: 650 }}>
            Discover the institutions in the SODAK network and explore how campus-focused technology learning can support student readiness.
          </p>
        </div>
      </div>

      <section className="sodak-section sodak-section-soft">
        <div className="container">
          {institutions.length === 0 ? (
            <div className="sodak-empty-state">
              <h2>Institution profiles are being prepared.</h2>
              <p>Talk to our team about bringing a SODAK programme to your campus.</p>
              <Link href="/contact?role=TPO" className="sodak-button sodak-button-primary">Discuss a campus programme <span aria-hidden="true">↗</span></Link>
            </div>
          ) : (
            <div className="sodak-institution-list">
              {institutions.map(institution => (
                <Link href={'/institutions/' + encodeURIComponent(institution.slug)} key={institution.id} className="sodak-directory-institution">
                  <div className="sodak-directory-top">
                    <span className="sodak-directory-logo">
                      {institution.logoPermission && institution.logoUrl ? (
                        <Image src={institution.logoUrl} alt="" width={55} height={55} sizes="55px" />
                      ) : <span aria-hidden="true">⌂</span>}
                    </span>
                    {institution.type && <span className="sodak-directory-type">{institution.type.replace(/_/g, ' ')}</span>}
                  </div>
                  <h2>{institution.name}</h2>
                  {institution.shortDescription && <p>{institution.shortDescription}</p>}
                  {(institution.city || institution.state) && (
                    <span className="sodak-directory-location"><span aria-hidden="true">⌖</span>{[institution.city, institution.state].filter(Boolean).join(', ')}</span>
                  )}
                  <span className="sodak-directory-action">Explore institution profile <span aria-hidden="true">↗</span></span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="container sodak-final-cta-inner">
          <div>
            <span className="sodak-eyebrow sodak-eyebrow-light">Build a campus partnership</span>
            <h2>Is your institution planning its next training programme?</h2>
            <p>Share your academic calendar, cohort and learning goals with the SODAK team.</p>
          </div>
          <Link href="/contact?role=TPO" className="sodak-button sodak-button-white">Start a discussion <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}
