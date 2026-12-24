import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import CompanyLogos from '@/components/ui/CompanyLogos'
import MentorCarousel from '@/components/ui/MentorCarousel'
import StackIcon from '@/components/ui/StackIcon'
import { getSettings } from '@/modules/settings/settings.service'
import { listInstitutionNames } from '@/modules/institutions/institutions.service'
import { listMentors } from '@/modules/mentors/mentors.service'
import { listStacks } from '@/modules/stacks/stacks.service'

export const metadata: Metadata = {
  title: 'Campus Placement Training & Industry Mentors | SODAK Technology',
  description:
    'Prepare students for the roles companies hire for with practical campus placement training, working-engineer mentors, and industry-aligned programs from SODAK Technology.',
  openGraph: {
    title: 'Make Your Campus Career-Ready | SODAK Technology',
    description:
      'Practical placement training and industry-led learning for colleges across Tamil Nadu.',
    url: 'https://sodakedutech.in',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
    type: 'website',
  },
}

export const revalidate = 60

const CAPABILITIES = [
  {
    number: '01',
    title: 'Role-aligned programs',
    description:
      'Structured learning tracks shaped around the technical skills and interview expectations of today’s roles.',
  },
  {
    number: '02',
    title: 'Working-engineer mentors',
    description:
      'Students learn from professionals who can connect classroom concepts with real engineering work.',
  },
  {
    number: '03',
    title: 'Practice that builds confidence',
    description:
      'Hands-on exercises, assessments, and interview preparation help students apply what they learn.',
  },
  {
    number: '04',
    title: 'Campus-first delivery',
    description:
      'Programs can be planned around your institution’s goals, student level, and academic calendar.',
  },
]

const PLATFORM_TOOLS = [
  {
    title: 'SODAK LMS',
    description: 'Structured learning paths, lessons, quizzes, and progress tracking.',
    href: '/platform/lms',
    tag: 'Learning',
    mark: 'L',
  },
  {
    title: 'SODAK CTF',
    description: 'Practical cybersecurity challenges that make security concepts tangible.',
    href: '/platform/ctf',
    tag: 'Practice',
    mark: 'C',
  },
  {
    title: 'Assessment Engine',
    description: 'A structured way to assess aptitude, coding, and technical readiness.',
    href: '/platform/assessments',
    tag: 'Evaluation',
    mark: 'A',
  },
]

const TESTIMONIALS = [
  {
    quote:
      'Placed at TCS within 2 months of the training. The mock interviews were incredibly realistic.',
    name: 'Harini S.',
    context: 'Anna University',
  },
  {
    quote:
      'The Java bootcamp was intense — exactly what you need to crack product company interviews.',
    name: 'Karthik R.',
    context: 'SRM Institute',
  },
  {
    quote:
      'SODAK trainers have real industry exposure. Not just theory — real project experience.',
    name: 'Meena P.',
    context: 'VIT Chennai',
  },
]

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

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export default async function HomePage() {
  const [mentorsResult, stacksResult, institutionsResult, settings] = await Promise.all([
    listMentors({ isPublished: true, perPage: 12 }).catch(() => ({ data: [] })),
    listStacks().catch(() => []),
    listInstitutionNames({ perPage: 6 }).catch(() => ({ data: [] })),
    getSettings().catch(() => null),
  ])

  const mentors = mentorsResult.data ?? []
  const stacks = Array.isArray(stacksResult) ? stacksResult.slice(0, 6) : []
  const institutions = institutionsResult.data ?? []
  const stats = (settings?.stats ?? {}) as Record<string, unknown>
  const trainers = Number.isFinite(Number(stats.trainers)) ? Number(stats.trainers) : 30
  const students = Number.isFinite(Number(stats.studentsTrained))
    ? Number(stats.studentsTrained)
    : 3000

  return (
    <>
      <section className="sodak-hero">
        <div className="sodak-container sodak-hero-grid">
          <div className="sodak-hero-copy">
            <p className="sodak-eyebrow">
              <span className="sodak-eyebrow-dot" />
              Campus placement training · Industry-led learning
            </p>
            {settings?.heroHeadline ? (
              <h1>{settings.heroHeadline}</h1>
            ) : (
              <h1>Make your campus<span> career-ready.</span></h1>
            )}
            <p className="sodak-hero-description">
              {settings?.heroSubhead ??
                'Give students more than classroom knowledge. Build practical skills, interview confidence, and a clearer path from campus to career.'}
            </p>
            <div className="sodak-hero-actions">
              <Link href="/contact" className="sodak-button sodak-button-primary">
                Plan a campus program <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/programs" className="sodak-button sodak-button-secondary">
                Explore programs <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="sodak-hero-assurances" aria-label="Program highlights">
              <span><i aria-hidden="true">✓</i> Free demo class</span>
              <span><i aria-hidden="true">✓</i> No registration fee</span>
              <span><i aria-hidden="true">✓</i> Practical learning</span>
            </div>
            <div className="sodak-hero-stats">
              <div>
                <strong>{trainers.toLocaleString('en-IN')}<span>+</span></strong>
                <small>Industry trainers</small>
              </div>
              <div>
                <strong>{students.toLocaleString('en-IN')}<span>+</span></strong>
                <small>Students trained</small>
              </div>
              <div>
                <strong>2024</strong>
                <small>Founded by engineers</small>
              </div>
            </div>
          </div>

          <div className="sodak-hero-visual">
            <div className="sodak-hero-image">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=85&w=1400"
                alt="Students collaborating on a practical technology project"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
              />
              <div className="sodak-image-shade" />
              <div className="sodak-image-caption">
                <span>LEARN · BUILD · PREPARE</span>
                <strong>Skills that move beyond the classroom.</strong>
              </div>
            </div>
            <div className="sodak-floating-note sodak-floating-note-top">
              <span className="sodak-note-icon">✳</span>
              <span><strong>Industry-led</strong><small>Learning that connects to work</small></span>
            </div>
            <div className="sodak-floating-note sodak-floating-note-bottom">
              <span className="sodak-note-check">✓</span>
              <span><strong>Built around your campus</strong><small>Programs shaped to your goals</small></span>
            </div>
            <div className="sodak-hero-orbit" aria-hidden="true" />
          </div>
        </div>
        <div className="sodak-hero-bottomline">
          <div className="sodak-container">
            <span>From fundamentals to interview readiness</span>
            <span className="sodak-bottomline-arrow" aria-hidden="true">↓</span>
          </div>
        </div>
      </section>

      <section className="sodak-trust">
        <div className="sodak-container">
          <div className="sodak-section-intro sodak-section-intro-compact">
            <p className="sodak-eyebrow">Industry connections</p>
            <h2>Learn from people working across the tech industry.</h2>
          </div>
          <CompanyLogos companies={COMPANY_LOGOS} />
        </div>
      </section>

      <section className="sodak-section sodak-section-soft">
        <div className="sodak-container">
          <div className="sodak-section-heading">
            <div>
              <p className="sodak-eyebrow">The SODAK approach</p>
              <h2>Better preparation needs more than a syllabus.</h2>
            </div>
            <p>
              We bring structured training, practical exposure, and industry perspective
              together so institutions can prepare students with purpose.
            </p>
          </div>
          <div className="sodak-capability-grid">
            {CAPABILITIES.map((item) => (
              <article className="sodak-capability-card" key={item.number}>
                <span className="sodak-card-number">{item.number}</span>
                <div className="sodak-capability-mark" aria-hidden="true">{item.number}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="sodak-card-corner" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sodak-section sodak-programs">
        <div className="sodak-container">
          <div className="sodak-section-heading">
            <div>
              <p className="sodak-eyebrow">What we teach</p>
              <h2>Technology tracks built around real-world skills.</h2>
            </div>
            <p>
              Explore focused learning paths across software engineering, cloud,
              data, and security — with room to shape a program around your students.
            </p>
          </div>
          <div className="sodak-track-grid">
            {stacks.length > 0 ? stacks.map((stack) => (
              <Link className="sodak-track-card" href={'/training/' + stack.slug} key={stack.id}>
                <span className="sodak-track-icon"><StackIcon slug={stack.slug} size={27} /></span>
                <span className="sodak-track-content">
                  <strong>{stack.name}</strong>
                  <small>{stack.summary ?? 'Explore the learning path and its practical focus.'}</small>
                  {(stack.technologies ?? []).length > 0 && (
                    <span className="sodak-tech-tags">
                      {stack.technologies.slice(0, 3).map((technology: { name: string }) => (
                        <i key={technology.name}>{technology.name}</i>
                      ))}
                    </span>
                  )}
                </span>
                <span className="sodak-track-arrow" aria-hidden="true">↗</span>
              </Link>
            )) : (
              [
                ['Full Stack Development', 'Build and connect modern web applications.'],
                ['Java & Backend Engineering', 'Understand APIs, databases, and backend systems.'],
                ['Python & Machine Learning', 'Explore programming, data, and applied AI.'],
                ['DevOps & Cloud', 'Learn deployment, automation, and cloud foundations.'],
                ['Cybersecurity', 'Develop security awareness and practical skills.'],
                ['Campus Placement Prep', 'Prepare for aptitude, coding, and technical interviews.'],
              ].map(([title, description]) => (
                <Link className="sodak-track-card" href="/programs" key={title}>
                  <span className="sodak-track-icon sodak-track-letter">{title.slice(0, 1)}</span>
                  <span className="sodak-track-content"><strong>{title}</strong><small>{description}</small></span>
                  <span className="sodak-track-arrow" aria-hidden="true">↗</span>
                </Link>
              ))
            )}
          </div>
          <div className="sodak-section-action">
            <Link href="/programs" className="sodak-text-link">View all programs <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {institutions.length > 0 && (
        <section className="sodak-section sodak-institutions">
          <div className="sodak-container">
            <div className="sodak-section-heading">
              <div>
                <p className="sodak-eyebrow">Our partner institutions</p>
                <h2>Working with colleges to create stronger outcomes.</h2>
              </div>
              <p>
                Every campus has different goals. We work with institutions to make
                training relevant to their students and placement plans.
              </p>
            </div>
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
                    <small>View institution profile</small>
                  </span>
                  <span className="sodak-track-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            <div className="sodak-section-action">
              <Link href="/institutions" className="sodak-text-link">Explore partner institutions <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      )}

      {mentors.length > 0 && (
        <section className="sodak-section sodak-mentors" id="mentors">
          <div className="sodak-container">
            <div className="sodak-section-heading">
              <div>
                <p className="sodak-eyebrow">People behind the learning</p>
                <h2>Guidance from engineers who know the work.</h2>
              </div>
              <p>
                Working professionals bring practical context, career perspective,
                and first-hand technical experience into every learning journey.
              </p>
            </div>
          </div>
          <MentorCarousel mentors={mentors} />
          <div className="sodak-container sodak-section-action">
            <Link href="/mentors" className="sodak-text-link">Meet the mentors <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      )}

      <section className="sodak-section sodak-platform">
        <div className="sodak-container">
          <div className="sodak-platform-panel">
            <div className="sodak-platform-intro">
              <p className="sodak-eyebrow sodak-eyebrow-light">The SODAK platform</p>
              <h2>Give students more ways to learn, practise, and improve.</h2>
              <p>
                A connected set of tools to support structured learning and practical
                readiness alongside campus training.
              </p>
              <Link href="/platform" className="sodak-button sodak-button-white">
                Explore the platform <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="sodak-platform-cards">
              {PLATFORM_TOOLS.map((tool) => (
                <Link href={tool.href} className="sodak-platform-card" key={tool.title}>
                  <span className="sodak-platform-card-top"><i>{tool.mark}</i><small>{tool.tag}</small></span>
                  <strong>{tool.title}</strong>
                  <span>{tool.description}</span>
                  <b aria-hidden="true">↗</b>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sodak-section sodak-testimonials">
        <div className="sodak-container">
          <div className="sodak-section-heading">
            <div>
              <p className="sodak-eyebrow">Student voices</p>
              <h2>Practice should make progress visible.</h2>
            </div>
            <p>
              Students value learning that is relevant, applied, and connected to
              the next step in their careers.
            </p>
          </div>
          <div className="sodak-testimonial-grid">
            {TESTIMONIALS.map((item) => (
              <article className="sodak-testimonial-card" key={item.name}>
                <span className="sodak-quote-mark" aria-hidden="true">“</span>
                <p>{item.quote}</p>
                <div><strong>{item.name}</strong><small>{item.context}</small></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="sodak-container sodak-final-cta-inner">
          <div>
            <p className="sodak-eyebrow sodak-eyebrow-light">Start a conversation</p>
            <h2>Let’s plan what your students need next.</h2>
            <p>Tell us about your campus, your students, and your placement goals.</p>
          </div>
          <Link href="/contact" className="sodak-button sodak-button-white">
            Talk to our team <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}
