import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CompanyLogos from '@/components/ui/CompanyLogos'
import FaqAccordion from '@/components/ui/FaqAccordion'
import StackIcon from '@/components/ui/StackIcon'
import SpotlightCarousel from '@/components/ui/SpotlightCarousel'
import { listInstitutionNames } from '@/modules/institutions/institutions.service'
import { listMentors } from '@/modules/mentors/mentors.service'
import { listPrograms } from '@/modules/programs/programs.service'
import { listStacks } from '@/modules/stacks/stacks.service'
import { getSettings } from '@/modules/settings/settings.service'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Campus Placement Training & Industry Mentors | SODAK Technology',
  description: 'Prepare students for the hiring process with campus-first training, working-industry mentors, hands-on practice and structured assessments from SODAK Technology.',
  openGraph: {
    title: 'Campus Placement Training | SODAK Technology',
    description: 'Campus-first technology training designed around real hiring expectations.',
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

const DELIVERY_STEPS = [
  { number: '01', title: 'Understand the campus', description: 'Align the programme with the cohort, academic calendar and roles students are targeting.' },
  { number: '02', title: 'Learn with practitioners', description: 'Work through concepts with trainers who bring current industry experience into the classroom.' },
  { number: '03', title: 'Build through practice', description: 'Apply ideas through guided labs, coding exercises and practical assignments.' },
  { number: '04', title: 'Review readiness', description: 'Use assessments and feedback to identify strengths and the next areas to improve.' },
]

const PLATFORM_TOOLS = [
  { number: '01', title: 'SODAK LMS', description: 'Structured learning paths, lesson material and progress tracking.', href: '/platform/lms', label: 'Explore LMS' },
  { number: '02', title: 'SODAK CTF', description: 'Hands-on cybersecurity challenges that turn concepts into practice.', href: '/platform/ctf', label: 'Explore CTF' },
  { number: '03', title: 'Assessment Engine', description: 'A structured environment for aptitude and coding practice.', href: '/platform/assessments', label: 'Explore assessments' },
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
    question: 'Where can students explore individual learning options?',
    answer: 'Students can browse the courses and training stacks, explore mentor profiles, and use the platform pages to understand the available learning tools.',
  },
  {
    question: 'Can we request a campus discussion or demo?',
    answer: 'Yes. Use the campus programme enquiry path and include your institution, cohort size and areas of interest so the team has useful context before reaching out.',
  },
]

function getPositiveNumber(value: unknown): number | null {
  const parsed = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : NaN
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

export default async function HomePage() {
  const [mentorsResult, stacksResult, programsResult, institutionsResult, settings] = await Promise.all([
    listMentors({ isPublished: true, perPage: 4 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 4, pages: 0 } })),
    listStacks().catch(() => []),
    listPrograms({ perPage: 4 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 4, pages: 0 } })),
    listInstitutionNames({ showOnHome: true, perPage: 4 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 4, pages: 0 } })),
    getSettings().catch(() => null),
  ])

  const mentors = mentorsResult.data ?? []
  const stacks = Array.isArray(stacksResult) ? stacksResult : []
  const programs = programsResult.data ?? []
  const institutions = institutionsResult.data ?? []
  const stats = (settings?.stats ?? null) as Record<string, unknown> | null

  const visibleStats = [
    getPositiveNumber(stats?.trainers) ? { value: getPositiveNumber(stats?.trainers)!.toLocaleString('en-IN') + '+', label: 'Industry trainers' } : null,
    getPositiveNumber(stats?.studentsTrained) ? { value: getPositiveNumber(stats?.studentsTrained)!.toLocaleString('en-IN') + '+', label: 'Students trained' } : null,
    mentorsResult.pagination.total > 0 ? { value: mentorsResult.pagination.total.toLocaleString('en-IN'), label: 'Published mentors' } : null,
  ].filter((item): item is { value: string; label: string } => item !== null)

  const rawLearningImages = (settings as (typeof settings & { aboutImages?: unknown }) | null)?.aboutImages
  const learningImages: string[] = (
    Array.isArray(rawLearningImages) ? rawLearningImages : []
  ).filter((url): url is string => typeof url === 'string' && url.trim().length > 0)
  if (!learningImages.length && settings?.aboutImageUrl?.trim()) {
    learningImages.push(settings.aboutImageUrl.trim())
  }

  const heroHeadline = settings?.heroHeadline?.trim() || 'Build career-ready skills, right on campus.'
  const heroSubhead = settings?.heroSubhead?.trim() || 'Practical technology programmes, industry-informed trainers and structured placement preparation—designed around the needs of your students.'

  return (
    <>
      <section className="sodak-hero" aria-labelledby="sodak-hero-title">
        <div className="container sodak-hero-grid">
          <div className="sodak-hero-copy">
            <p className="sodak-kicker"><span className="sodak-kicker-dot" /> CAMPUS TRAINING · INDUSTRY-LED LEARNING</p>
            <h1 id="sodak-hero-title">{heroHeadline}</h1>
            <p className="sodak-hero-description">{heroSubhead}</p>
            <div className="sodak-hero-actions">
              <Link href="/contact?role=TPO" className="sodak-button sodak-button-primary">
                Plan a campus programme <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/programs" className="sodak-button sodak-button-secondary">
                Explore programmes <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="sodak-hero-assurances" aria-label="Programme approach">
              <span><i aria-hidden="true">✓</i> Campus-first delivery</span>
              <span><i aria-hidden="true">✓</i> Practitioner-led sessions</span>
              <span><i aria-hidden="true">✓</i> Practice over slides</span>
            </div>
          </div>

          <div className="sodak-hero-visual">
            <div className="sodak-hero-photo" role="img" aria-label="A collaborative technology learning environment" />
            <div className="sodak-hero-visual-shade" />
            <div className="sodak-hero-note sodak-hero-note-top">
              <span className="sodak-note-icon" aria-hidden="true">↗</span>
              <span><strong>Designed around the campus</strong><small>Learning that fits the cohort</small></span>
            </div>
            <div className="sodak-hero-program-card">
              <div className="sodak-hero-card-heading">
                <span>THE SODAK APPROACH</span>
                <span className="sodak-live-dot" aria-hidden="true" />
              </div>
              <div className="sodak-hero-card-row"><span className="sodak-card-step">01</span><span><strong>Learn</strong><small>Industry-led instruction</small></span><b>✓</b></div>
              <div className="sodak-hero-card-row"><span className="sodak-card-step">02</span><span><strong>Build</strong><small>Guided hands-on practice</small></span><b>✓</b></div>
              <div className="sodak-hero-card-row"><span className="sodak-card-step">03</span><span><strong>Prepare</strong><small>Feedback and readiness review</small></span><b>✓</b></div>
            </div>
          </div>
        </div>
      </section>

      {visibleStats.length > 0 && (
        <section className="sodak-proof-band" aria-label="SODAK at a glance">
          <div className="container sodak-proof-grid">
            <div className="sodak-proof-intro">
              <span className="sodak-eyebrow">A campus-first partner</span>
              <strong>Built around practical learning.</strong>
            </div>
            {visibleStats.map(stat => (
              <div className="sodak-proof-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="sodak-section sodak-section-compact sodak-logo-section">
        <div className="container">
          <div className="sodak-logo-heading">
            <span className="sodak-eyebrow">Industry perspective</span>
            <p>Companies represented across our trainer network</p>
          </div>
          <CompanyLogos companies={COMPANY_LOGOS} />
        </div>
      </section>

      <section className="sodak-section sodak-section-soft" aria-labelledby="sodak-audience-title">
        <div className="container">
          <div className="sodak-section-heading sodak-section-heading-split">
            <div>
              <span className="sodak-eyebrow">One learning ecosystem</span>
              <h2 id="sodak-audience-title">The right support for every stage of the campus journey.</h2>
            </div>
            <p>From planning a campus-wide programme to finding the next skill to learn, SODAK brings the people, practice and tools together.</p>
          </div>
          <div className="sodak-audience-grid">
            <article className="sodak-audience-card sodak-audience-institutions">
              <div className="sodak-audience-icon" aria-hidden="true">⌂</div>
              <span className="sodak-card-eyebrow">FOR COLLEGES & INSTITUTIONS</span>
              <h3>Make placement preparation part of the campus experience.</h3>
              <p>Plan structured training around your students, academic calendar and target roles—with a clear path from first discussion to delivery.</p>
              <Link href="/contact?role=TPO" className="sodak-text-link">Discuss a campus programme <span aria-hidden="true">↗</span></Link>
            </article>
            <article className="sodak-audience-card sodak-audience-learners">
              <div className="sodak-audience-icon" aria-hidden="true">⌘</div>
              <span className="sodak-card-eyebrow">FOR STUDENTS & LEARNERS</span>
              <h3>Move from knowing the concepts to applying them.</h3>
              <p>Explore technology tracks, learn with experienced trainers, connect with mentors and practise with learning tools.</p>
              <Link href="/courses" className="sodak-text-link">Explore learning options <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="sodak-section" aria-labelledby="sodak-method-title">
        <div className="container">
          <div className="sodak-section-heading sodak-section-heading-center">
            <span className="sodak-eyebrow">How we work</span>
            <h2 id="sodak-method-title">A learning journey with a clear direction.</h2>
            <p>Every stage should lead to something students can understand, practise, build or improve.</p>
          </div>
          <div className="sodak-process-grid">
            {DELIVERY_STEPS.map((step, index) => (
              <article className="sodak-process-card" key={step.number}>
                <div className="sodak-process-top"><span>{step.number}</span>{index < DELIVERY_STEPS.length - 1 && <i aria-hidden="true" />}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {learningImages.length > 0 && (
        <section className="sodak-section sodak-section-soft sodak-learning-story" aria-labelledby="sodak-learning-story-title">
          <div className="container sodak-learning-story-grid">
            <div className="sodak-learning-story-copy">
              <span className="sodak-eyebrow">Learning in action</span>
              <h2 id="sodak-learning-story-title">The classroom is only the beginning.</h2>
              <p>
                SODAK’s campus programmes are designed to move students from guided learning into practical work.
                Explore the learning moments and environments shared by the SODAK team.
              </p>
              <Link href="/gallery" className="sodak-text-link">Explore the gallery <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-learning-story-media">
              <SpotlightCarousel images={learningImages} />
            </div>
          </div>
        </section>
      )}

      {programs.length > 0 && (
        <section className="sodak-section sodak-section-bluewash" aria-labelledby="sodak-programs-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">Programme pathways</span>
                <h2 id="sodak-programs-title">Explore learning built around real technology work.</h2>
              </div>
              <Link href="/programs" className="sodak-text-link">View all programmes <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-program-grid">
              {programs.slice(0, 4).map((program, index) => (
                <Link href={'/programs/' + encodeURIComponent(program.slug)} className="sodak-program-card" key={program.id}>
                  <div className="sodak-program-card-top"><span>0{index + 1}</span><span aria-hidden="true">↗</span></div>
                  <h3>{program.title}</h3>
                  {program.summary && <p>{program.summary}</p>}
                  <div className="sodak-program-meta">
                    {program.duration && <span>{program.duration}</span>}
                    {program.deliveryMode && <span>{program.deliveryMode.replace(/_/g, ' ')}</span>}
                  </div>
                  <span className="sodak-program-link">Programme details <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {stacks.length > 0 && (
        <section className="sodak-section" aria-labelledby="sodak-stacks-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">Technology pathways</span>
                <h2 id="sodak-stacks-title">Skills that connect learning to practical work.</h2>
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
                    <span className="sodak-stack-tags">{(stack.technologies ?? []).slice(0, 3).map((tech: { name: string }) => tech.name).join(' · ')}</span>
                  </span>
                  <span className="sodak-stack-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sodak-platform-section" aria-labelledby="sodak-platform-title">
        <div className="container sodak-platform-layout">
          <div className="sodak-platform-copy">
            <span className="sodak-eyebrow sodak-eyebrow-light">The SODAK ecosystem</span>
            <h2 id="sodak-platform-title">Learning should continue beyond the classroom.</h2>
            <p>Purpose-built learning tools support structured study, hands-on practice and progress review alongside training.</p>
            <Link href="/platform" className="sodak-button sodak-button-white">Discover the platform <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="sodak-platform-tools">
            {PLATFORM_TOOLS.map(tool => (
              <Link href={tool.href} className="sodak-platform-tool" key={tool.number}>
                <span className="sodak-platform-tool-number">{tool.number}</span>
                <span className="sodak-platform-tool-copy"><strong>{tool.title}</strong><small>{tool.description}</small><em>{tool.label} ↗</em></span>
                <span className="sodak-platform-tool-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {institutions.length > 0 && (
        <section className="sodak-section" aria-labelledby="sodak-institutions-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">Our campus network</span>
                <h2 id="sodak-institutions-title">Learning partnerships, built institution by institution.</h2>
              </div>
              <Link href="/institutions" className="sodak-text-link">View institutions <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-institution-grid">
              {institutions.map(institution => (
                <Link href={'/institutions/' + encodeURIComponent(institution.slug)} className="sodak-institution-card" key={institution.id}>
                  <span className="sodak-institution-mark">
                    {institution.logoPermission && institution.logoUrl ? (
                      <Image src={institution.logoUrl} alt="" width={54} height={54} sizes="54px" />
                    ) : <span aria-hidden="true">⌂</span>}
                  </span>
                  <span className="sodak-institution-copy"><strong>{institution.name}</strong><small>Campus partnership</small></span>
                  <span className="sodak-institution-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {mentors.length > 0 && (
        <section className="sodak-section sodak-section-soft" aria-labelledby="sodak-mentors-title">
          <div className="container">
            <div className="sodak-section-heading sodak-section-heading-split">
              <div>
                <span className="sodak-eyebrow">People behind the learning</span>
                <h2 id="sodak-mentors-title">Learn with people who know the work.</h2>
              </div>
              <Link href="/mentors" className="sodak-text-link">Meet all mentors <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="sodak-mentor-grid">
              {mentors.slice(0, 4).map(mentor => (
                <Link href={'/mentors/' + encodeURIComponent(mentor.slug)} className="sodak-mentor-card" key={mentor.id}>
                  <div className="sodak-mentor-image">
                    {mentor.photoUrl ? (
                      <Image src={mentor.photoUrl} alt={mentor.name} width={320} height={240} sizes="(max-width: 700px) 100vw, 25vw" />
                    ) : <span aria-hidden="true">{mentor.name.charAt(0)}</span>}
                  </div>
                  <div className="sodak-mentor-details">
                    <strong>{mentor.name}</strong>
                    <span>{mentor.designation || 'Industry mentor'}</span>
                    {mentor.currentCompany && <small>{mentor.currentCompany}</small>}
                    <div className="sodak-mentor-tags">{((mentor.expertiseTags ?? []) as string[]).slice(0, 3).map(tag => <i key={tag}>{tag}</i>)}</div>
                    <span className="sodak-mentor-link">View profile <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sodak-section sodak-faq-section" aria-labelledby="sodak-faq-title">
        <div className="container sodak-faq-layout">
          <div className="sodak-faq-intro">
            <span className="sodak-eyebrow">A few useful answers</span>
            <h2 id="sodak-faq-title">Good decisions start with clear information.</h2>
            <p>For campus-specific requirements, the SODAK team can help map the right next step.</p>
            <Link href="/contact" className="sodak-text-link">Ask a question <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="sodak-faq-content"><FaqAccordion items={FAQ_ITEMS} light /></div>
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="container sodak-final-cta-inner">
          <div>
            <span className="sodak-eyebrow sodak-eyebrow-light">Start a conversation</span>
            <h2>Let’s make the next campus learning programme count.</h2>
            <p>Share your institution’s goals and we’ll take the discussion from there.</p>
          </div>
          <Link href="/contact?role=TPO" className="sodak-button sodak-button-white">Plan a campus programme <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}
