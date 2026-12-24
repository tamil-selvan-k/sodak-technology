import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getInstitutionBySlug } from '@/modules/institutions/institutions.service'

export const revalidate = 60

type PageProps = { params: { slug: string } }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const institution = await getInstitutionBySlug(params.slug).catch(() => null)
  if (!institution) return { title: 'Institution not found | SODAK Technology' }

  return {
    title: institution.name + ' | SODAK Technology',
    description:
      institution.shortDescription ??
      'Learn about ' + institution.name + ' and its connection with SODAK Technology.',
  }
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export default async function InstitutionDetailPage({ params }: PageProps) {
  const institution = await getInstitutionBySlug(params.slug).catch(() => null)
  if (!institution) notFound()

  const location = [institution.city, institution.state].filter(Boolean).join(', ')
  const rawWebsite = institution.website?.trim()
  const websiteHref = rawWebsite
    ? (/^https?:\/\//i.test(rawWebsite) ? rawWebsite : 'https://' + rawWebsite)
    : null

  return (
    <>
      <section className="sodak-page-hero sodak-institution-detail-hero">
        <div className="sodak-container">
          <div className="sodak-breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/institutions">Institutions</Link><span>/</span>
            <span>{institution.name}</span>
          </div>
          <div className="sodak-institution-detail-heading">
            <span className="sodak-institution-logo sodak-institution-logo-large">
              {institution.logoPermission && institution.logoUrl ? (
                <Image src={institution.logoUrl} alt="" width={88} height={88} />
              ) : (
                getInitials(institution.name)
              )}
            </span>
            <div>
              <p className="sodak-eyebrow sodak-eyebrow-light">Partner institution</p>
              <h1>{institution.name}</h1>
              {location && <p className="sodak-detail-location">{location}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="sodak-section">
        <div className="sodak-container sodak-institution-detail-grid">
          <div className="sodak-institution-detail-main">
            <p className="sodak-eyebrow">Institution profile</p>
            <h2>Learning partnerships with purpose.</h2>
            <p className="sodak-institution-description">
              {institution.shortDescription ??
                'SODAK Technology works with institutions to support practical technology learning and campus placement preparation.'}
            </p>
            <Link href="/contact" className="sodak-button sodak-button-primary">
              Discuss a program <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <aside className="sodak-institution-facts">
            {institution.type && <div><small>Institution type</small><strong>{institution.type.replace(/_/g, ' ')}</strong></div>}
            {institution.affiliation && <div><small>Affiliation</small><strong>{institution.affiliation}</strong></div>}
            {location && <div><small>Location</small><strong>{location}</strong></div>}
            {websiteHref && (
              <div>
                <small>Website</small>
                <a href={websiteHref} target="_blank" rel="noopener noreferrer">{institution.website}<span aria-hidden="true"> ↗</span></a>
              </div>
            )}
            {!institution.type && !institution.affiliation && !location && !websiteHref && (
              <div><small>More information</small><strong>Contact SODAK for partnership details.</strong></div>
            )}
          </aside>
        </div>
      </section>

      <section className="sodak-section sodak-section-soft">
        <div className="sodak-container sodak-institution-return">
          <div>
            <p className="sodak-eyebrow">Continue exploring</p>
            <h2>See the wider SODAK partner network.</h2>
          </div>
          <Link href="/institutions" className="sodak-button sodak-button-secondary">
            All institutions <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
