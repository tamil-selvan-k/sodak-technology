import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getInstitutionBySlug } from '@/modules/institutions/institutions.service'

export const revalidate = 60

interface Props {
  params: { slug: string }
}

function getSafeWebsiteUrl(value: string | null | undefined): string | null {
  if (!value?.trim()) return null
  try {
    const candidate = /^https?:\/\//i.test(value) ? value : 'https://' + value
    const parsed = new URL(candidate)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const institution = await getInstitutionBySlug(params.slug).catch(() => null)
  if (!institution) return { title: 'Institution | SODAK Technology' }
  return {
    title: institution.name + ' | SODAK Technology',
    description: institution.shortDescription || 'Institution profile in the SODAK Technology campus network.',
  }
}

export default async function InstitutionDetailPage({ params }: Props) {
  const institution = await getInstitutionBySlug(params.slug).catch(() => null)
  if (!institution) notFound()

  const websiteUrl = getSafeWebsiteUrl(institution.website)
  const location = [institution.city, institution.state].filter(Boolean).join(', ')

  return (
    <>
      <section className="sodak-institution-detail-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 25 }}>
            <Link href="/"><span>Home</span></Link>
            <span aria-hidden="true">/</span>
            <Link href="/institutions"><span>Institutions</span></Link>
            <span aria-hidden="true">/</span>
            <span className="active">{institution.name}</span>
          </div>
          <div className="sodak-institution-detail-heading">
            <div className="sodak-institution-detail-logo">
              {institution.logoPermission && institution.logoUrl ? (
                <Image src={institution.logoUrl} alt="" width={80} height={80} sizes="80px" />
              ) : <span aria-hidden="true">⌂</span>}
            </div>
            <div>
              <span className="sodak-eyebrow sodak-eyebrow-light">SODAK campus network</span>
              <h1>{institution.name}</h1>
              <p>{location || institution.shortDescription || 'Institution profile'}</p>
              <div className="sodak-institution-detail-meta">
                {institution.type && <span>{institution.type.replace(/_/g, ' ')}</span>}
                {institution.affiliation && <span>{institution.affiliation}</span>}
                {location && <span>{location}</span>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sodak-section">
        <div className="container sodak-detail-layout">
          <div className="sodak-detail-content">
            <span className="sodak-eyebrow">Institution overview</span>
            <h2>About {institution.name}</h2>
            <p>{institution.shortDescription || 'This institution is part of the SODAK campus network. Contact the team to learn more about programme options and campus delivery.'}</p>
            {institution.affiliation && (
              <>
                <h2 style={{ marginTop: 30 }}>Affiliation</h2>
                <p>{institution.affiliation}</p>
              </>
            )}
          </div>
          <aside className="sodak-detail-aside">
            <span className="sodak-eyebrow">Next step</span>
            <h2>Explore a campus programme.</h2>
            <p>Discuss your cohort, training goals and preferred timeline with the SODAK team.</p>
            <Link href="/contact?role=TPO" className="sodak-button sodak-button-primary" style={{ width: '100%' }}>Contact SODAK <span aria-hidden="true">↗</span></Link>
            {websiteUrl && (
              <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="sodak-text-link" style={{ marginTop: 17 }}>
                Visit institution website <span aria-hidden="true">↗</span>
              </a>
            )}
            <Link href="/institutions" className="sodak-text-link" style={{ display: 'flex', marginTop: 15 }}>Back to institutions <span aria-hidden="true">→</span></Link>
          </aside>
        </div>
      </section>
    </>
  )
}
