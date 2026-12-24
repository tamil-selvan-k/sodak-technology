import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { listTrainers } from '@/modules/trainers/trainers.service'
import FaqAccordion from '@/components/ui/FaqAccordion'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Industry Mentors | SODAK Technology',
  description: 'Meet SODAK Technology industry mentors and explore practical guidance, technical sessions and career support.',
}

const FAQ_ITEMS = [
  {
    question: 'What can I discuss with a mentor?',
    answer: 'Topics can include technical concepts, project decisions, interview preparation, career direction and domain-specific questions, depending on the mentor’s expertise and available session types.',
  },
  {
    question: 'How do I request a session?',
    answer: 'Open a mentor profile to review their background and areas of expertise, then use the contact path to request a session. The team can help confirm the next steps.',
  },
  {
    question: 'Are mentor sessions available to every visitor?',
    answer: 'Availability and eligibility can vary by programme and mentor. Share your context with the SODAK team so they can guide you accurately.',
  },
]

export default async function MentorsPage() {
  const { data: mentors } = await listTrainers({ isMentor: true, perPage: 60 }).catch(() => ({ data: [] }))

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/"><span>Home</span></Link>
            <span aria-hidden="true">/</span>
            <span className="active">Mentors</span>
          </div>
          <span className="sodak-eyebrow sodak-eyebrow-light">People behind the learning</span>
          <h1 className="t-page c-white" style={{ marginTop: 12, marginBottom: 14 }}>Guidance from people who know the work.</h1>
          <p className="t-lg c-muted" style={{ maxWidth: 650 }}>
            Explore mentor profiles, understand their areas of expertise and find the right conversation for your learning or career goals.
          </p>
        </div>
      </div>

      <section className="sodak-section sodak-section-soft">
        <div className="container">
          {mentors.length === 0 ? (
            <div className="sodak-empty-state">
              <h2>Mentor profiles are being prepared.</h2>
              <p>Reach out to the SODAK team and share the kind of guidance you are looking for.</p>
              <Link href="/contact" className="sodak-button sodak-button-primary">Contact the team <span aria-hidden="true">↗</span></Link>
            </div>
          ) : (
            <div className="sodak-mentor-directory">
              {mentors.map(mentor => (
                <Link href={'/mentors/' + encodeURIComponent(mentor.slug)} key={mentor.id} className="sodak-mentor-directory-card">
                  <div className="sodak-mentor-directory-photo">
                    {mentor.photoUrl ? (
                      <Image src={mentor.photoUrl} alt={mentor.name} width={420} height={300} sizes="(max-width: 640px) 100vw, 33vw" />
                    ) : <span aria-hidden="true">{mentor.name.charAt(0)}</span>}
                  </div>
                  <div className="sodak-mentor-directory-body">
                    <h2>{mentor.name}</h2>
                    <p>{mentor.designation || 'Industry mentor'}</p>
                    {mentor.currentCompany && <span className="sodak-mentor-company">{mentor.currentCompany}</span>}
                    {mentor.mentorBio && <p className="sodak-mentor-bio">{mentor.mentorBio}</p>}
                    <div className="sodak-mentor-directory-tags">
                      {((mentor.expertiseTags ?? []) as string[]).slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}
                    </div>
                    <span className="sodak-mentor-directory-action">View mentor profile <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sodak-section">
        <div className="container" style={{ maxWidth: 850 }}>
          <div className="sodak-section-heading sodak-section-heading-center">
            <span className="sodak-eyebrow">Mentor support</span>
            <h2>Good guidance makes difficult things easier to work through.</h2>
          </div>
          <FaqAccordion items={FAQ_ITEMS} light />
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="container sodak-final-cta-inner">
          <div>
            <span className="sodak-eyebrow sodak-eyebrow-light">Find the right guidance</span>
            <h2>Tell us what you’re working towards.</h2>
            <p>We’ll help you understand the available mentor and programme options.</p>
          </div>
          <Link href="/contact" className="sodak-button sodak-button-white">Talk to SODAK <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}
