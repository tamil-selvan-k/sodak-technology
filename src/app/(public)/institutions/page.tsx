import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { listInstitutions } from '@/modules/institutions/institutions.service'

export const revalidate = 60
export const metadata: Metadata = {
  title: 'Partner Institutions | SODAK Technology',
  description:
    'Explore the colleges and institutions working with SODAK Technology on practical, industry-aligned learning and campus placement preparation.',
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export default async function InstitutionsPage() {
  const { data: institutions } = await listInstitutions({ perPage: 60 }).catch(() => ({ data: [] }))

  return (
    <>
      <section className="sodak-page-hero">
        <div className="sodak-container">
          <div className="sodak-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Institutions</span></div>
          <p className="sodak-eyebrow sodak-eyebrow-light">Built with institutions</p>
          <h1>Stronger campuses. More career-ready students.</h1>
          <p>
            We partner with colleges to make technology learning practical,
            relevant, and connected to the opportunities students are preparing for.
          </p>
          <Link href="/contact" className="sodak-button sodak-button-white">
            Discuss a campus program <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="sodak-section">
        <div className="sodak-container">
          <div className="sodak-section-heading">
            <div>
              <p className="sodak-eyebrow">Our network</p>
              <h2>Institutions we work with.</h2>
            </div>
            <p>
              Select an institution to learn more about its profile and the
              learning opportunities available through SODAK.
            </p>
          </div>

          {institutions.length === 0 ? (
            <div className="sodak-empty-state">
              <span aria-hidden="true">◎</span>
              <h2>Partner profiles are being updated.</h2>
              <p>Contact our team to discuss how SODAK can work with your institution.</p>
              <Link href="/contact" className="sodak-button sodak-button-primary">Talk to our team <span aria-hidden="true">↗</span></Link>
            </div>
          ) : (
            <div className="sodak-institution-grid">
              {institutions.map((institution) => (
                <Link
                  className="sodak-institution-card"
                  href={'/institutions/' + institution.slug}
                  key={institution.id}
                >
                  <span className="sodak-institution-logo">
                    {institution.logoPermission && institution.logoUrl ? (
                      <Image src={institution.logoUrl} alt="" width={54} height={54} />
                    ) : (
                      getInitials(institution.name)
                    )}
                  </span>
                  <span className="sodak-institution-copy">
                    <strong>{institution.name}</strong>
                    <small>{[institution.city, institution.state].filter(Boolean).join(', ') || 'Partner institution'}</small>
                    {institution.type && <i>{institution.type.replace(/_/g, ' ')}</i>}
                  </span>
                  <span className="sodak-track-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="sodak-container sodak-final-cta-inner">
          <div>
            <p className="sodak-eyebrow sodak-eyebrow-light">Become a partner</p>
            <h2>Let’s create a learning plan for your campus.</h2>
            <p>Tell us what your students are working towards.</p>
          </div>
          <Link href="/contact" className="sodak-button sodak-button-white">Partner with SODAK <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}
