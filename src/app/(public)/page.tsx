import type { Metadata } from 'next'
import Link from 'next/link'
import CompanyLogos from '@/components/ui/CompanyLogos'
import FaqAccordion from '@/components/ui/FaqAccordion'
import FlipPrinciples from '@/components/ui/FlipPrinciples'
import LearningWorkbench from '@/components/ui/LearningWorkbench'
import MentorCarousel from '@/components/ui/MentorCarousel'
import SodakHeroCarousel, { type SodakHeroSlide } from '@/components/ui/SodakHeroCarousel'
import SodakReviewMarquee, { type SodakReview } from '@/components/ui/SodakReviewMarquee'
import SpotlightCarousel from '@/components/ui/SpotlightCarousel'
import StackIcon from '@/components/ui/StackIcon'
import StatCounter from '@/components/ui/StatCounter'
import { EnquiryAction } from '@/components/layout/PublicExperience'
import { ScrollReveal, StaggerContainer } from '@/components/ui/ScrollReveal'
import { listInstitutions } from '@/modules/institutions/institutions.service'
import { listMentors } from '@/modules/mentors/mentors.service'
import { listPhotos } from '@/modules/gallery/gallery.service'
import { listPrograms } from '@/modules/programs/programs.service'
import { listStacks } from '@/modules/stacks/stacks.service'
import { getSettings } from '@/modules/settings/settings.service'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Campus Placement Training & Industry Mentors | SODAK Technology',
  description: 'Campus-first technology training, practical learning pathways and industry-informed guidance for students and institutions.',
  openGraph: {
    title: 'Campus Placement Training | SODAK Technology',
    description: 'Build stronger campus learning experiences with industry-informed training and practical learning tools.',
    url: 'https://sodakedutech.in',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
    type: 'website',
  },
}

const COMPANY_LOGOS = [
  { name: 'Zoho', logo: '/images/companies/zoho.svg', fallback: '/images/companies/zoho.svg' },
  { name: 'TCS', logo: '/images/companies/tcs.svg', fallback: '/images/companies/tcs.svg' },
  { name: 'Deloitte', logo: '/images/companies/deloitte.svg', fallback: '/images/companies/deloitte.svg' },
  { name: 'Accenture', logo: '/images/companies/accenture.svg', fallback: '/images/companies/accenture.svg' },
  { name: 'Cognizant', logo: '/images/companies/cognizant.svg', fallback: '/images/companies/cognizant.svg' },
  { name: 'PayPal', logo: '/images/companies/paypal.svg', fallback: '/images/companies/paypal.svg' },
  { name: 'Amazon', logo: '/images/companies/amazon.svg', fallback: '/images/companies/amazon.svg' },
  { name: 'Northern Arc', logo: '/images/companies/northern-arc.svg', fallback: '/images/companies/northern-arc.svg' },
]

const FAQ_ITEMS = [
  {
    question: 'Who does SODAK work with?',
    answer: 'SODAK works with colleges and student cohorts on placement preparation, technology training, practical learning programmes and related learning support.',
  },
  {
    question: 'Can a programme be adapted to our campus calendar?',
    answer: 'Yes. Share your cohort, target skills and preferred timeline through the enquiry form. The team can discuss a programme structure and delivery plan with your institution.',
  },
  {
    question: 'How can students explore the learning ecosystem?',
    answer: 'Students can browse courses and training stacks, explore published mentor profiles and learn about the SODAK LMS, CTF and assessment tools.',
  },
  {
    question: 'Can we request a campus discussion or platform demonstration?',
    answer: 'Yes. Share your institution, cohort size and areas of interest. The team can help identify the most useful next step.',
  },
]

function positiveNumber(value: unknown): number | null {
  const parsed = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

function uniqueSlides(slides: SodakHeroSlide[]): SodakHeroSlide[] {
  const seen = new Set<string>()
  return slides.filter(slide => {
    const key = slide.src.trim()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  }).slice(0, 6)
}

export default async function HomePage() {
  const [mentorsResult, stacksResult, programsResult, institutionsResult, photosResult, settings] = await Promise.all([
    listMentors({ isPublished: true, perPage: 8 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 8, pages: 0 } })),
    listStacks().catch(() => []),
    listPrograms({ perPage: 6 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 6, pages: 0 } })),
    listInstitutions({ showOnHome: true, perPage: 8 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 8, pages: 0 } })),
    listPhotos({ perPage: 12 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 12, pages: 0 } })),
    getSettings().catch(() => null),
  ])

  const mentors = mentorsResult.data ?? []
  const stacks = Array.isArray(stacksResult) ? stacksResult : []
  const programs = programsResult.data ?? []
  const institutions = institutionsResult.data ?? []
  const photos = photosResult.data ?? []
  const stats = (settings?.stats ?? null) as Record<string, unknown> | null

  const trainerCount = positiveNumber(stats?.trainers)
  const studentsCount = positiveNumber(stats?.studentsTrained)
  const storyItems: SodakReview[] = institutions.flatMap(institution =>
    (institution.engagements ?? [])
      .filter(engagement => typeof engagement.testimonialText === 'string' && engagement.testimonialText.trim().length > 0)
      .map((engagement, index) => ({
        id: institution.id + '-' + index,
        institution: institution.name,
        programme: engagement.programDelivered,
        quote: engagement.testimonialText!.trim(),
        source: engagement.testimonialSource,
      })),
  ).slice(0, 8)

  const rawAboutImages = (settings as (typeof settings & { aboutImages?: unknown }) | null)?.aboutImages
  const aboutImages = Array.isArray(rawAboutImages)
    ? rawAboutImages.filter((url): url is string => typeof url === 'string' && url.trim().length > 0)
    : []

  const heroSlides = uniqueSlides([
    ...(settings?.heroImageUrl ? [{ src: settings.heroImageUrl, alt: 'Campus learning environment', label: 'Learning at the centre', caption: 'Structured around campus goals' }] : []),
    ...photos.map(photo => ({
      src: photo.url,
      alt: photo.altText || photo.title || 'SODAK campus learning moment',
      label: photo.title || 'Learning in action',
      caption: photo.caption || null,
    })),
    ...aboutImages.map(src => ({
      src,
      alt: 'SODAK learning environment',
      label: 'Inside the SODAK experience',
      caption: 'A closer look at campus learning',
    })),
    ...(settings?.aboutImageUrl ? [{ src: settings.aboutImageUrl, alt: 'SODAK learning environment', label: 'Inside the SODAK experience', caption: 'Practical learning, shaped around the cohort' }] : []),
  ])

  const heroHeadline = settings?.heroHeadline?.trim() || 'Turn campus learning into career-ready capability.'
  const heroSubhead = settings?.heroSubhead?.trim() || 'Industry-informed trainers, practical technology programmes and learning tools—designed around the needs of students and institutions.'

  const proofStats = [
    trainerCount ? { value: trainerCount, label: 'Industry trainers' } : null,
    studentsCount ? { value: studentsCount, label: 'Students trained' } : null,
    mentorsResult.pagination.total > 0 ? { value: mentorsResult.pagination.total, label: 'Published mentors' } : null,
  ].filter((item): item is { value: number; label: string } => item !== null)

  return (
    <>
      <section className="sodak-hero" aria-labelledby="sodak-hero-title">
        <div className="sodak-hero-bg-lines" aria-hidden="true" />
        <div className="container sodak-hero-grid">
          <div className="sodak-hero-copy">
            <span className="sodak-kicker"><i /> CAMPUS TRAINING · INDUSTRY-LED LEARNING</span>
            <h1 id="sodak-hero-title">{heroHeadline}</h1>
            <p className="sodak-hero-description">{heroSubhead}</p>
            <div className="sodak-hero-actions">
              <EnquiryAction className="sodak-button sodak-button-primary" role="TPO">
                Plan a campus programme <span aria-hidden="true">↗</span>
              </EnquiryAction>
              <Link href="#learning-experience" className="sodak-button sodak-button-secondary">
                Explore the experience <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <div className="sodak-hero-assurances">
              <span><i>✓</i> Campus-first delivery</span>
              <span><i>✓</i> Practitioner-led sessions</span>
              <span><i>✓</i> Practical learning paths</span>
            </div>
          </div>
          <div className="sodak-hero-media-wrap">
            <SodakHeroCarousel slides={heroSlides} />
            <div className="sodak-hero-media-stamp"><span>01</span><i /> LEARN WITH PURPOSE</div>
          </div>
        </div>
        <div className="sodak-hero-bottomline">
          <div className="container">
            <span>Built for the people shaping the next generation of technology talent.</span>
            <a href="#sodak-ecosystem">Discover the SODAK ecosystem <b aria-hidden="true">↓</b></a>
          </div>
        </div>
      </section>

      {proofStats.length > 0 && (
        <section className="sodak-proof-band" aria-label="SODAK at a glance">
          <div className="container sodak-proof-grid">
            <div className="sodak-proof-intro">
              <span className="sodak-eyebrow sodak-eyebrow-light">SODAK at a glance</span>
              <strong>Practical learning, built for outcomes.</strong>
            </div>
            {proofStats.map(stat => (
              <div className="sodak-proof-stat" key={stat.label}>
                <strong><StatCounter value={stat.value} suffix={stat.label === 'Published mentors' ? '' : '+'} /></strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="sodak-logo-section">
        <div className="container">
          <div className="sodak-logo-heading">
            <span className="sodak-eyebrow">Industry perspective</span>
            <p>Experience brought in by our trainer network</p>
          </div>
          <CompanyLogos companies={COMPANY_LOGOS} />
        </div>
      </section>

      {mentors.length > 0 && (
        <section className="sodak-mentor-section" aria-labelledby="sodak-mentors-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow sodak-eyebrow-light">People behind the learning</span>
                <h2 id="sodak-mentors-title">Guidance from people who know the work.</h2>
              </div>
              <Link href="/mentors" className="sodak-light-link">Meet all mentors <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <MentorCarousel mentors={mentors} />
        </section>
      )}

      <section className="sodak-section sodak-section-soft" id="sodak-ecosystem" aria-labelledby="sodak-ecosystem-title">
        <div className="container">
          <div className="sodak-section-heading sodak-section-heading-split">
            <div>
              <span className="sodak-eyebrow">One connected ecosystem</span>
              <h2 id="sodak-ecosystem-title">The right experience for every part of the campus journey.</h2>
            </div>
            <p>Whether you are planning a programme or choosing what to learn next, start with the path that matches your goal.</p>
          </div>
          <div className="sodak-audience-grid">
            <article className="sodak-audience-card sodak-audience-institutions">
              <div className="sodak-audience-index">01 <span>INSTITUTIONS</span></div>
              <span className="sodak-audience-icon" aria-hidden="true">⌂</span>
              <h3>Bring practical, structured training into your campus.</h3>
              <p>Plan around your cohort, learning goals and academic calendar—with a clear path from first conversation to programme delivery.</p>
              <EnquiryAction className="sodak-text-link" role="TPO">Discuss a campus programme <span aria-hidden="true">↗</span></EnquiryAction>
            </article>
            <article className="sodak-audience-card sodak-audience-learners">
              <div className="sodak-audience-index">02 <span>STUDENTS & LEARNERS</span></div>
              <span className="sodak-audience-icon" aria-hidden="true">⌘</span>
              <h3>Turn technical knowledge into skills you can demonstrate.</h3>
              <p>Explore technology tracks, learn with experienced trainers, connect with mentors and practise with the SODAK learning ecosystem.</p>
              <Link href="/courses" className="sodak-text-link">Explore learning options <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
        </div>
      </section>

      {programs.length > 0 && (
        <section className="sodak-section" aria-labelledby="sodak-programmes-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">Programme pathways</span>
                <h2 id="sodak-programmes-title">Explore programmes shaped around practical technology work.</h2>
              </div>
              <Link href="/programs" className="sodak-text-link">All campus programmes <span aria-hidden="true">↗</span></Link>
            </div>
            <StaggerContainer className="sodak-program-grid">
              {programs.slice(0, 6).map((program, index) => (
                <ScrollReveal className="sodak-program-card-wrap" key={program.id} delay={index * 0.04}>
                  <Link href={'/programs/' + encodeURIComponent(program.slug)} className="sodak-program-card">
                    <div className="sodak-program-card-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div>
                    <h3>{program.title}</h3>
                    {program.summary && <p>{program.summary}</p>}
                    <div className="sodak-program-meta">
                      {program.duration && <span>{program.duration}</span>}
                      {program.deliveryMode && <span>{program.deliveryMode.replace(/_/g, ' ')}</span>}
                    </div>
                    <span className="sodak-program-link">Explore programme <b aria-hidden="true">→</b></span>
                  </Link>
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {stacks.length > 0 && (
        <section className="sodak-section sodak-section-bluewash" aria-labelledby="sodak-stacks-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">Technology pathways</span>
                <h2 id="sodak-stacks-title">Skills that connect learning with real-world application.</h2>
              </div>
              <Link href="/training" className="sodak-text-link">Browse all training stacks <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-stack-grid">
              {stacks.slice(0, 6).map(stack => (
                <Link href={'/training/' + encodeURIComponent(stack.slug)} className="sodak-stack-card" key={stack.id}>
                  <span className="sodak-stack-icon" style={{ color: stack.colorToken ?? '#2563eb' }}>
                    <StackIcon slug={stack.slug} size={28} />
                  </span>
                  <span className="sodak-stack-copy">
                    <strong>{stack.name}</strong>
                    <small>{stack.summary}</small>
                    <span className="sodak-stack-tags">{(stack.technologies ?? []).slice(0, 4).map((tech: { name: string }) => tech.name).join(' · ')}</span>
                  </span>
                  <span className="sodak-stack-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sodak-section" aria-labelledby="sodak-approach-title">
        <div className="container">
          <div className="sodak-section-heading sodak-section-heading-split">
            <div>
              <span className="sodak-eyebrow">Why the approach matters</span>
              <h2 id="sodak-approach-title">Not another set of lessons. A better way to learn.</h2>
            </div>
            <p>Four principles shape how SODAK programmes bring people, practice and structure together.</p>
          </div>
          <FlipPrinciples />
          <p className="sodak-flip-hint"><span aria-hidden="true">↻</span> Select a card to explore the thinking behind it.</p>
        </div>
      </section>

      <section className="sodak-learning-experience" id="learning-experience" aria-labelledby="sodak-learning-title">
        <div className="container sodak-learning-layout">
          <div className="sodak-learning-copy">
            <span className="sodak-eyebrow sodak-eyebrow-light">The SODAK learning experience</span>
            <h2 id="sodak-learning-title">Understanding is the start. Applying it is the difference.</h2>
            <p>Learning becomes meaningful when every concept has a next step: practise it, make an attempt, review what happened and improve.</p>
            <div className="sodak-learning-points">
              <div><span>01</span><p><strong>Learn with context</strong><small>Build a strong foundation around the topic.</small></p></div>
              <div><span>02</span><p><strong>Practise with purpose</strong><small>Apply the idea through guided work.</small></p></div>
              <div><span>03</span><p><strong>Review and improve</strong><small>Understand the next action to take.</small></p></div>
            </div>
            <Link href="/platform" className="sodak-light-link">Explore the learning ecosystem <span aria-hidden="true">↗</span></Link>
          </div>
          <LearningWorkbench />
        </div>
      </section>

      <section className="sodak-section sodak-section-soft" aria-labelledby="sodak-journey-title">
        <div className="container">
          <div className="sodak-section-heading sodak-section-heading-center">
            <span className="sodak-eyebrow">A structured path</span>
            <h2 id="sodak-journey-title">From the first campus conversation to a more prepared cohort.</h2>
            <p>A clear sequence helps institutions understand what happens at every stage.</p>
          </div>
          <div className="sodak-journey-steps">
            {[
              { number: '01', title: 'Understand the cohort', detail: 'Align on student goals, academic calendar and target skills.' },
              { number: '02', title: 'Shape the programme', detail: 'Select relevant tracks, learning outcomes and delivery format.' },
              { number: '03', title: 'Learn through practice', detail: 'Bring instruction, applied work and mentor guidance together.' },
              { number: '04', title: 'Review progress', detail: 'Use learning checkpoints and feedback to identify next steps.' },
            ].map((step, index) => (
              <ScrollReveal className="sodak-journey-step" key={step.number} delay={index * 0.07}>
                <div className="sodak-journey-node">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sodak-platform-section" aria-labelledby="sodak-platform-title">
        <div className="container sodak-platform-layout">
          <div className="sodak-platform-copy">
            <span className="sodak-eyebrow sodak-eyebrow-light">The SODAK ecosystem</span>
            <h2 id="sodak-platform-title">The learning journey continues beyond the classroom.</h2>
            <p>Our learning tools are designed to complement campus training through structured content, practical challenges and assessments.</p>
            <Link href="/platform" className="sodak-button sodak-button-white">Explore the platform <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="sodak-platform-tools">
            {[
              { number: '01', title: 'SODAK LMS', description: 'Structured learning paths, video lessons and progress tracking.', href: '/platform/lms', state: 'In development' },
              { number: '02', title: 'SODAK CTF', description: 'Capture-the-Flag challenges for practical cybersecurity learning.', href: '/platform/ctf', state: 'Private beta' },
              { number: '03', title: 'Assessment Engine', description: 'A structured assessment experience for campus readiness.', href: '/platform/assessments', state: 'Explore details' },
            ].map(tool => (
              <Link href={tool.href} className="sodak-platform-tool" key={tool.number}>
                <span className="sodak-platform-tool-number">{tool.number}</span>
                <span className="sodak-platform-tool-copy"><strong>{tool.title}</strong><small>{tool.description}</small><em>{tool.state} · Explore <b aria-hidden="true">↗</b></em></span>
                <span className="sodak-platform-tool-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {photos.length > 2 && (
        <section className="sodak-section" aria-labelledby="sodak-moments-title">
          <div className="container sodak-moments-layout">
            <div className="sodak-moments-copy">
              <span className="sodak-eyebrow">Learning in action</span>
              <h2 id="sodak-moments-title">The moments behind the learning.</h2>
              <p>Explore published photographs from SODAK sessions, workshops and campus activities.</p>
              <Link href="/gallery" className="sodak-text-link">View the gallery <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-moments-carousel">
              <SpotlightCarousel images={photos.slice(0, 8).map(photo => ({
                src: photo.url,
                alt: photo.altText || photo.title || 'SODAK campus learning moment',
                title: photo.title || 'Campus learning',
                caption: photo.caption || 'Published SODAK campus gallery',
              }))} />
              <span className="sodak-moments-caption">SODAK · CAMPUS MOMENTS</span>
            </div>
          </div>
        </section>
      )}



      {storyItems.length > 0 && (
        <section className="sodak-review-section" aria-labelledby="sodak-stories-title">
          <div className="container">
            <div className="sodak-review-heading">
              <div>
                <span className="sodak-eyebrow">Voices from our campus network</span>
                <h2 id="sodak-stories-title">Feedback shaped by real learning partnerships.</h2>
              </div>
              <p>Published feedback from institutions that have worked with SODAK.</p>
            </div>
          </div>
          <SodakReviewMarquee reviews={storyItems} />
        </section>
      )}

      {institutions.length > 0 && (
        <section className="sodak-section" aria-labelledby="sodak-institutions-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">Our campus network</span>
                <h2 id="sodak-institutions-title">Partnerships built institution by institution.</h2>
              </div>
              <Link href="/institutions" className="sodak-text-link">Explore institutions <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-institution-grid">
              {institutions.slice(0, 6).map(institution => (
                <Link href={'/institutions/' + encodeURIComponent(institution.slug)} className="sodak-institution-card" key={institution.id}>
                  <span className="sodak-institution-mark">
                    {institution.logoPermission && institution.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={institution.logoUrl} alt="" loading="lazy" />
                    ) : <span aria-hidden="true">⌂</span>}
                  </span>
                  <span className="sodak-institution-copy">
                    <strong>{institution.name}</strong>
                    <small>{[institution.city, institution.state].filter(Boolean).join(', ') || 'Campus partner'}</small>
                  </span>
                  <span className="sodak-institution-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sodak-section sodak-faq-section" aria-labelledby="sodak-faq-title">
        <div className="container sodak-faq-layout">
          <div className="sodak-faq-intro">
            <span className="sodak-eyebrow">Questions before you begin</span>
            <h2 id="sodak-faq-title">Good decisions start with clear information.</h2>
            <p>For campus-specific requirements, the SODAK team can help map the right next step.</p>
            <EnquiryAction className="sodak-text-link" role="TPO">Ask the team <span aria-hidden="true">↗</span></EnquiryAction>
          </div>
          <div className="sodak-faq-content"><FaqAccordion items={FAQ_ITEMS} light /></div>
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="container sodak-final-cta-inner">
          <div>
            <span className="sodak-eyebrow sodak-eyebrow-light">Start a conversation</span>
            <h2>Let’s shape the next learning experience together.</h2>
            <p>Share your institution’s goals and programme requirements with SODAK.</p>
          </div>
          <EnquiryAction className="sodak-button sodak-button-white" role="TPO">Talk to our team <span aria-hidden="true">↗</span></EnquiryAction>
        </div>
      </section>
    </>
  )
}
