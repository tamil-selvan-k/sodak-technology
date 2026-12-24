import type { Metadata } from 'next'
import Link from 'next/link'
import { listMentors } from '@/modules/mentors/mentors.service'
import { listStacks } from '@/modules/stacks/stacks.service'
import { getSettings } from '@/modules/settings/settings.service'
import MentorCarousel from '@/components/ui/MentorCarousel'
import CompanyLogos from '@/components/ui/CompanyLogos'
import StatCounter from '@/components/ui/StatCounter'

export const metadata: Metadata = {
  title: 'Campus Placement Training in Chennai | SODAK Technology',
  description: 'Campus placement training programmes, industry mentors and learning tools from SODAK Technology.',
  openGraph: {
    title: 'Campus Placement Training | SODAK Technology',
    description: 'Explore SODAK Technology campus training programmes, mentors and learning platform.',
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

const PROGRAMMES = [
  { name: 'Full Stack Web', detail: 'Build and understand end-to-end web applications.', mark: '</>' },
  { name: 'Java & Backend', detail: 'Develop backend and programming fundamentals.', mark: '{ }' },
  { name: 'Python & ML', detail: 'Explore Python programming and machine learning.', mark: 'Py' },
  { name: 'DevOps & Cloud', detail: 'Learn cloud and modern software delivery practices.', mark: '☁' },
  { name: 'Cybersecurity', detail: 'Develop practical foundations in security.', mark: '⌘' },
  { name: 'Custom Programme', detail: 'Discuss a programme aligned with your campus needs.', mark: '✳' },
]

const PLATFORM_TOOLS = [
  { title: 'SODAK LMS', description: 'Structured learning paths, lessons, quizzes and progress tracking.', href: '/platform/lms', mark: '01' },
  { title: 'SODAK CTF', description: 'Capture-the-Flag challenges for practical cybersecurity learning.', href: '/platform/ctf', mark: '02' },
  { title: 'Assessment Engine', description: 'Aptitude and coding assessments for student evaluation.', href: '/platform/assessments', mark: '03' },
]

const REVIEWS = [
  { name: 'Harini S.', college: 'Anna University', text: 'Placed at TCS within 2 months of the training. The mock interviews were incredibly realistic.' },
  { name: 'Karthik R.', college: 'SRM Institute', text: 'The Java bootcamp was intense — exactly what you need to crack product company interviews.' },
  { name: 'Meena P.', college: 'VIT Chennai', text: 'SODAK trainers have real industry exposure. Not just theory — real project experience.' },
]

function Arrow() {
  return <span aria-hidden="true" className="sodak-arrow">↗</span>
}

function SectionHeading({ eyebrow, title, description, align = 'left' }: { eyebrow: string; title: string; description?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`sodak-section-heading ${align === 'center' ? 'is-centered' : ''}`}>
      <p className="sodak-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="sodak-section-copy">{description}</p>}
    </div>
  )
}

export const revalidate = 60

export default async function HomePage() {
  const [mentorsResult, stacksResult, settings] = await Promise.all([
    listMentors({ isPublished: true, perPage: 12 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 12, pages: 0 } })),
    listStacks().catch(() => []),
    getSettings().catch(() => null),
  ])

  const mentors = mentorsResult.data ?? []
  const stacks = Array.isArray(stacksResult) ? stacksResult : []
  const stats = (settings?.stats ?? {}) as Record<string, unknown>
  const trainersValue = Number(stats.trainers)
  const studentsValue = Number(stats.studentsTrained)
  const trainers = Number.isFinite(trainersValue) ? trainersValue : 30
  const students = Number.isFinite(studentsValue) ? studentsValue : 3000
  const heroImage = settings?.heroImageUrl || settings?.aboutImageUrl || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=85&w=1400'

  return (
    <div className="sodak-home">
      <section className="sodak-hero">
        <div className="sodak-hero-grid" aria-hidden="true" />
        <div className="sodak-container sodak-hero-layout">
          <div className="sodak-hero-copy">
            <p className="sodak-kicker"><span className="sodak-kicker-dot" /> CAMPUS PLACEMENT &amp; TECHNOLOGY TRAINING</p>
            <h1>{settings?.heroHeadline || <>Build skills that move<br /><span>careers forward.</span></>}</h1>
            <p className="sodak-hero-description">
              {settings?.heroSubhead || 'Industry-led campus training, practical learning and digital tools — designed around the needs of students and institutions.'}
            </p>
            <div className="sodak-hero-actions">
              <Link href="/programs" className="sodak-button sodak-button-primary">Explore programmes <Arrow /></Link>
              <Link href="/contact" className="sodak-button sodak-button-secondary">Talk to our team</Link>
            </div>
            <div className="sodak-hero-audience">
              <span>Explore by your goal</span>
              <Link href="/institutions">For colleges <span>→</span></Link>
              <Link href="/courses">For students <span>→</span></Link>
            </div>
          </div>
          <div className="sodak-hero-visual">
            <div className="sodak-hero-photo" style={{ backgroundImage: `url("${heroImage}")` }} aria-hidden="true" />
            <div className="sodak-visual-wash" />
            <div className="sodak-visual-note">
              <span className="sodak-note-icon">✳</span>
              <div><strong>Learn by doing</strong><span>Programmes · Practice · Assessment</span></div>
            </div>
            <div className="sodak-learning-card">
              <div className="sodak-learning-top"><span>THE LEARNING EXPERIENCE</span><span className="sodak-learning-dot" aria-hidden="true" /></div>
              <div className="sodak-learning-row"><span className="sodak-learning-number">01</span><div><strong>Industry-led sessions</strong><small>Learn with working professionals</small></div><span className="sodak-learning-check">✓</span></div>
              <div className="sodak-learning-row"><span className="sodak-learning-number">02</span><div><strong>Hands-on practice</strong><small>Apply concepts through practical work</small></div><span className="sodak-learning-check">✓</span></div>
              <div className="sodak-learning-row"><span className="sodak-learning-number">03</span><div><strong>Learning assessment</strong><small>Review progress and understanding</small></div><span className="sodak-learning-check">✓</span></div>
              <Link href="/platform" className="sodak-learning-link">Explore the platform <Arrow /></Link>
            </div>
          </div>
        </div>
        <div className="sodak-hero-bottom sodak-container"><span>Built around campus needs</span><span className="sodak-hero-bottom-line" /><span>Designed for practical learning</span><span className="sodak-hero-bottom-line" /><span>Supported by digital tools</span></div>
      </section>

      <section className="sodak-proof-strip" aria-label="SODAK at a glance">
        <div className="sodak-container sodak-proof-grid">
          <div className="sodak-proof-intro"><span className="sodak-eyebrow">SODAK at a glance</span><strong>Experience that supports learning.</strong></div>
          <div className="sodak-proof-stat"><strong><StatCounter value={trainers} suffix="+" /></strong><span>Industry trainers</span></div>
          <div className="sodak-proof-stat"><strong><StatCounter value={students} suffix="+" /></strong><span>Students trained</span></div>
          <div className="sodak-proof-link"><Link href="/about">Get to know SODAK <Arrow /></Link></div>
        </div>
      </section>

      <section className="sodak-companies-section">
        <div className="sodak-container">
          <div className="sodak-companies-heading"><span className="sodak-eyebrow">MENTOR EXPERIENCE</span><p>Companies our mentors work at</p></div>
          <CompanyLogos companies={COMPANY_LOGOS} />
        </div>
      </section>

      <section className="sodak-section sodak-ecosystem-section">
        <div className="sodak-container">
          <div className="sodak-ecosystem-intro">
            <SectionHeading eyebrow="THE SODAK APPROACH" title="A connected learning experience." description="Bring guidance, practical learning and assessment together in one campus-focused approach." />
            <Link href="/about" className="sodak-text-link">Discover our approach <Arrow /></Link>
          </div>
          <div className="sodak-ecosystem-grid">
            <article className="sodak-ecosystem-card sodak-ecosystem-featured">
              <div className="sodak-card-index">01 / PEOPLE</div><div className="sodak-card-symbol">◎</div>
              <h3>Learn with industry mentors</h3><p>Bring working professionals into the learning experience through SODAK&apos;s trainer and mentor network.</p>
              <Link href="/mentors" aria-label="Explore SODAK mentors">Explore mentors <Arrow /></Link>
            </article>
            <article className="sodak-ecosystem-card">
              <div className="sodak-card-index">02 / PRACTICE</div><div className="sodak-card-symbol">⌘</div>
              <h3>Put concepts into practice</h3><p>Move beyond theory with hands-on learning across technical training tracks.</p>
              <Link href="/training">Explore training <Arrow /></Link>
            </article>
            <article className="sodak-ecosystem-card">
              <div className="sodak-card-index">03 / PROGRESS</div><div className="sodak-card-symbol">↗</div>
              <h3>Understand learning progress</h3><p>Use SODAK&apos;s learning and assessment tools to support the training journey.</p>
              <Link href="/platform">View the platform <Arrow /></Link>
            </article>
            <article className="sodak-ecosystem-card sodak-ecosystem-campus">
              <div className="sodak-card-index">04 / CAMPUS</div><div className="sodak-card-symbol">⌂</div>
              <h3>Designed around your campus</h3><p>Explore on-campus programmes and discuss requirements for your institution.</p>
              <Link href="/institutions">For institutions <Arrow /></Link>
            </article>
          </div>
        </div>
      </section>

      {mentors.length > 0 && (
        <section className="sodak-section sodak-mentors-section" aria-labelledby="sodak-mentor-heading">
          <div className="sodak-container">
            <div className="sodak-section-topline"><SectionHeading eyebrow="INDUSTRY MENTORS" title="Experience meets learning." description="Meet the professionals listed in SODAK's mentor network." /><Link href="/mentors" className="sodak-text-link">Meet all mentors <Arrow /></Link></div>
          </div>
          <MentorCarousel mentors={mentors} />
        </section>
      )}

      <section className="sodak-section sodak-programmes-section">
        <div className="sodak-container">
          <div className="sodak-section-topline"><SectionHeading eyebrow="TRAINING PROGRAMMES" title="Choose a path. Build real skills." description="Explore SODAK's existing technical tracks or discuss a programme shaped around your campus requirements." /><Link href="/programs" className="sodak-button sodak-button-outline">View all programmes <Arrow /></Link></div>
          <div className="sodak-programme-grid">
            {PROGRAMMES.map((programme, index) => (
              <Link href={index === 5 ? '/contact' : '/programs'} className="sodak-programme-card" key={programme.name}>
                <span className="sodak-programme-mark">{programme.mark}</span><span className="sodak-programme-index">0{index + 1}</span>
                <h3>{programme.name}</h3><p>{programme.detail}</p><span className="sodak-programme-arrow"><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {stacks.length > 0 && (
        <section className="sodak-section sodak-stacks-section">
          <div className="sodak-container">
            <div className="sodak-section-topline"><SectionHeading eyebrow="TECHNOLOGY STACKS" title="Explore what you can learn." description="Browse the technology areas currently listed in SODAK's training catalogue." /><Link href="/training" className="sodak-text-link">All training stacks <Arrow /></Link></div>
            <div className="sodak-stack-grid">
              {stacks.slice(0, 6).map(stack => (
                <Link href={`/training/${stack.slug}`} className="sodak-stack-card" key={stack.id}>
                  <span className="sodak-stack-name">{stack.name}</span><span className="sodak-stack-arrow"><Arrow /></span>
                  {stack.summary && <p>{stack.summary}</p>}
                  <div className="sodak-stack-tags">{(stack.technologies ?? []).slice(0, 4).map((tech: { name: string }) => <span key={tech.name}>{tech.name}</span>)}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sodak-section sodak-platform-section">
        <div className="sodak-container sodak-platform-layout">
          <div className="sodak-platform-copy"><SectionHeading eyebrow="THE SODAK PLATFORM" title="Learning supported by practical tools." description="Explore the digital tools presented by SODAK for learning, cybersecurity challenges and student assessment." /><Link href="/platform" className="sodak-button sodak-button-primary">Explore the platform <Arrow /></Link></div>
          <div className="sodak-platform-list">
            {PLATFORM_TOOLS.map(tool => <Link href={tool.href} className="sodak-platform-row" key={tool.title}><span className="sodak-platform-number">{tool.mark}</span><span className="sodak-platform-detail"><strong>{tool.title}</strong><small>{tool.description}</small></span><span className="sodak-platform-arrow"><Arrow /></span></Link>)}
          </div>
        </div>
      </section>

      <section className="sodak-section sodak-stories-section">
        <div className="sodak-container">
          <div className="sodak-section-topline"><SectionHeading eyebrow="STUDENT STORIES" title="Hear from learners." description="Student feedback currently featured on the SODAK website." /><span className="sodak-stories-caption">Stories shown on the current website</span></div>
          <div className="sodak-stories-grid">
            {REVIEWS.map(review => <article className="sodak-story-card" key={review.name}><span className="sodak-story-quote">“</span><p>{review.text}</p><div className="sodak-story-person"><span className="sodak-story-avatar">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><small>{review.college}</small></div></div></article>)}
          </div>
        </div>
      </section>

      <section className="sodak-final-cta">
        <div className="sodak-cta-orbit sodak-cta-orbit-one" aria-hidden="true" /><div className="sodak-cta-orbit sodak-cta-orbit-two" aria-hidden="true" />
        <div className="sodak-container sodak-final-cta-content"><p className="sodak-eyebrow">START A CONVERSATION</p><h2>Let&apos;s plan the next learning step for your campus.</h2><p>Share your requirements with the SODAK team and explore a programme that fits your institution.</p><div><Link href="/contact" className="sodak-button sodak-button-white">Talk to SODAK <Arrow /></Link><Link href="/institutions" className="sodak-cta-secondary">Explore institutional training <span>→</span></Link></div></div>
      </section>
    </div>
  )
}
