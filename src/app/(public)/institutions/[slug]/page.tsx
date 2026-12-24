import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { EnquiryAction } from '@/components/layout/PublicExperience'
import SpotlightCarousel from '@/components/ui/SpotlightCarousel'
import { getInstitutionBySlug } from '@/modules/institutions/institutions.service'
import { listPhotos } from '@/modules/gallery/gallery.service'

export const revalidate = 60

interface Props {
  params: { slug: string }
}

function safeExternalUrl(value: string | null | undefined): string | null {
  if (!value?.trim()) return null
  try {
    const candidate = /^https?:\/\//i.test(value) ? value : 'https://' + value
    const parsed = new URL(candidate)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : null
  } catch {
    return null
  }
}

function formatDate(value: Date | null): string | null {
  if (!value) return null
  return new Date(value).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const institution = await getInstitutionBySlug(params.slug).catch(() => null)
  if (!institution) return { title: 'Institution | SODAK Technology' }
  return {
    title: institution.name + ' | SODAK Technology',
    description: institution.shortDescription || 'Explore this institution’s published campus engagement with SODAK Technology.',
  }
}

export default async function InstitutionDetailPage({ params }: Props) {
  const institution = await getInstitutionBySlug(params.slug).catch(() => null)
  if (!institution) notFound()

  const { data: photos } = await listPhotos({ institutionId: institution.id, perPage: 12 }).catch(() => ({ data: [] }))
  const websiteUrl = safeExternalUrl(institution.website)
  const location = [institution.city, institution.state].filter(Boolean).join(', ')
  const engagements = institution.engagements ?? []
  const hasEngagementDetails = engagements.some(item =>
    item.programDelivered || item.stacks.length || item.outcomeNotes || item.testimonialText || item.batchSize,
  )

  return (
    <>
      <section className="sodak-institution-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/"><span>Home</span></Link>
            <span aria-hidden="true">/</span>
            <Link href="/institutions"><span>Institutions</span></Link>
            <span aria-hidden="true">/</span>
            <span className="active">{institution.name}</span>
          </div>
          <div className="sodak-institution-hero-main">
            <div className="sodak-institution-hero-logo">
              {institution.logoPermission && institution.logoUrl ? (
                <Image src={institution.logoUrl} alt="" width={86} height={86} sizes="86px" />
              ) : <span aria-hidden="true">⌂</span>}
            </div>
            <div className="sodak-institution-hero-copy">
              <span className="sodak-eyebrow sodak-eyebrow-light">SODAK campus network</span>
              <h1>{institution.name}</h1>
              <p>{location || institution.shortDescription || 'Institution profile'}</p>
              <div className="sodak-institution-meta">
                {institution.type && <span>{institution.type.replace(/_/g, ' ')}</span>}
                {institution.affiliation && <span>{institution.affiliation}</span>}
              </div>
            </div>
            <EnquiryAction className="sodak-button sodak-button-white" role="TPO">
              Discuss a campus programme <span aria-hidden="true">↗</span>
            </EnquiryAction>
          </div>
        </div>
      </section>

      <section className="sodak-section">
        <div className="container sodak-institution-profile-layout">
          <div className="sodak-institution-profile-copy">
            <span className="sodak-eyebrow">Institution overview</span>
            <h2>About {institution.name}</h2>
            <p>{institution.shortDescription || 'This institution is part of the SODAK campus network. Contact the team to understand available programme options and campus delivery.'}</p>
            {institution.affiliation && (
              <div className="sodak-institution-affiliation">
                <span>Affiliation</span>
                <strong>{institution.affiliation}</strong>
              </div>
            )}
            {websiteUrl && (
              <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="sodak-text-link">
                Visit institution website <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <aside className="sodak-institution-next-step">
            <span className="sodak-eyebrow">A campus conversation</span>
            <h2>Planning a learning programme?</h2>
            <p>Share the cohort, academic calendar and skills your students are working towards.</p>
            <EnquiryAction className="sodak-button sodak-button-primary" role="TPO">
              Talk to SODAK <span aria-hidden="true">↗</span>
            </EnquiryAction>
            <Link href="/institutions" className="sodak-text-link">Back to institutions <span aria-hidden="true">→</span></Link>
          </aside>
        </div>
      </section>

      {hasEngagementDetails && (
        <section className="sodak-section sodak-section-soft" aria-labelledby="institution-engagements-title">
          <div className="container">
            <div className="sodak-section-heading">
              <span className="sodak-eyebrow">Published engagements</span>
              <h2 id="institution-engagements-title">Learning activity connected to this campus.</h2>
            </div>
            <div className="sodak-engagement-grid">
              {engagements.map(item => (
                <article className="sodak-engagement-card" key={item.id}>
                  <div className="sodak-engagement-card-top">
                    <span>Campus engagement</span>
                    {(formatDate(item.startDate) || formatDate(item.endDate)) && (
                      <small>{[formatDate(item.startDate), formatDate(item.endDate)].filter(Boolean).join(' – ')}</small>
                    )}
                  </div>
                  {item.programDelivered && <h3>{item.programDelivered}</h3>}
                  <div className="sodak-engagement-facts">
                    {item.batchSize && <span><strong>{item.batchSize}</strong><small>Students</small></span>}
                    {item.yearOfStudents && <span><strong>{item.yearOfStudents}</strong><small>Cohort</small></span>}
                    {item.deliveryMode && <span><strong>{item.deliveryMode.replace(/_/g, ' ')}</strong><small>Delivery</small></span>}
                  </div>
                  {item.stacks.length > 0 && (
                    <div className="sodak-engagement-tags">
                      {item.stacks.map(stack => <span key={stack}>{stack}</span>)}
                    </div>
                  )}
                  {item.outcomeNotes && <p>{item.outcomeNotes}</p>}
                  {item.testimonialText && (
                    <blockquote>
                      “{item.testimonialText}”
                      {item.testimonialSource && <cite>{item.testimonialSource}</cite>}
                    </blockquote>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="sodak-section" aria-labelledby="institution-gallery-title">
          <div className="container sodak-institution-gallery-layout">
            <div>
              <span className="sodak-eyebrow">Campus moments</span>
              <h2 id="institution-gallery-title">A closer look at the learning experience.</h2>
              <p>Published photographs associated with this institution.</p>
              <Link href="/gallery" className="sodak-text-link">Explore the gallery <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-institution-gallery">
              <SpotlightCarousel images={photos.map(photo => photo.url)} />
            </div>
          </div>
        </section>
      )}

      <section className="sodak-final-cta">
        <div className="container sodak-final-cta-inner">
          <div>
            <span className="sodak-eyebrow sodak-eyebrow-light">Build the next programme</span>
            <h2>Let’s align learning with your campus goals.</h2>
            <p>Talk to the SODAK team about a programme for your institution.</p>
          </div>
          <EnquiryAction className="sodak-button sodak-button-white" role="TPO">Start a conversation <span aria-hidden="true">↗</span></EnquiryAction>
        </div>
      </section>
    </>
  )
}
