import type { Metadata } from 'next'
import Link from 'next/link'
import BookDemoButton from '@/components/ui/BookDemoButton'

import { listMentors } from '@/modules/mentors/mentors.service'
import { listStacks } from '@/modules/stacks/stacks.service'
import { getSettings } from '@/modules/settings/settings.service'
import StackIcon from '@/components/ui/StackIcon'
import MentorCarousel from '@/components/ui/MentorCarousel'
import HeroReveal from '@/components/ui/HeroReveal'
import StackCycler from '@/components/ui/StackCycler'
import type { StackCyclerItem } from '@/components/ui/StackCycler'
import { ScrollReveal, StaggerContainer } from '@/components/ui/ScrollReveal'
import CompanyLogos from '@/components/ui/CompanyLogos'
import StatCounter from '@/components/ui/StatCounter'
import SpotlightCarousel from '@/components/ui/SpotlightCarousel'
import FaqAccordion from '@/components/ui/FaqAccordion'

export const metadata: Metadata = {
  title: 'Campus Placement Training in Chennai | SODAK Technology',
  description: 'SODAK Technology delivers hands-on campus placement training for engineering colleges across Tamil Nadu — with certified trainers from TCS, Infosys, Wipro and more.',
  openGraph: {
    title: 'Campus Placement Training in Chennai | SODAK Technology',
    description: 'Hands-on placement training delivered inside your campus by working engineers from top MNCs.',
    url: 'https://sodakedutech.in',
    siteName: 'SODAK Technology',
    locale: 'en_IN',
    type: 'website',
  },
}

const HERO_STACKS: StackCyclerItem[] = [
  { label: 'Full Stack Web Development', icon: 'web', from: '#60a5fa', to: '#818cf8' },
  { label: 'Java & Backend Engineering', icon: 'java', from: '#fbbf24', to: '#f97316' },
  { label: 'Python & Machine Learning', icon: 'python', from: '#34d399', to: '#06b6d4' },
  { label: 'DevOps & Cloud Computing', icon: 'cloud', from: '#38bdf8', to: '#6366f1' },
  { label: 'Cybersecurity Training', icon: 'security', from: '#ef4444', to: '#f97316' },
  { label: 'Campus Placement Prep', icon: 'placement', from: '#a78bfa', to: '#ec4899' },
]

const REVIEWS = [
  { name: 'Harini S.', college: 'Anna University', text: 'Placed at TCS within 2 months of the training. The mock interviews were incredibly realistic.', stars: 5 },
  { name: 'Karthik R.', college: 'SRM Institute', text: 'The Java bootcamp was intense — exactly what you need to crack product company interviews.', stars: 5 },
  { name: 'Meena P.', college: 'VIT Chennai', text: 'SODAK trainers have real industry exposure. Not just theory — real project experience.', stars: 5 },
  { name: 'Arun T.', college: 'PSG Tech', text: 'The cybersecurity track prepared me for CEH. Got placed at Wipro Cyber Security division.', stars: 5 },
  { name: 'Divya L.', college: 'Sathyabama University', text: 'Cloud fundamentals taught here were way ahead of what we covered in college.', stars: 5 },
  { name: 'Rahul G.', college: 'KCG College', text: 'Excellent trainers. The hands-on labs made all the difference during the placement drive.', stars: 5 },
]

const FAQS = [
  { q: 'What makes SODAK different from other placement training companies?', a: 'Our trainers are working engineers currently employed at TCS, Infosys, Wipro, and other MNCs — not full-time instructors. Every session is led by someone doing the job your students want to get. Training happens inside your campus, reducing friction and maximizing attendance.' },
  { q: 'Which companies hire from SODAK-trained colleges?', a: 'Our trained students have been placed at TCS, Infosys, Wipro, Cognizant, Accenture, Zoho, PayPal, and more. Our mentors come from these companies and actively facilitate referrals and interview coordination.' },
  { q: 'How is the training delivered — online or offline?', a: 'We come to your campus. Training is 100% offline, in-person, delivered at your institution. This keeps attendance high and allows real-time doubt resolution. Our trainers travel to colleges across Tamil Nadu.' },
  { q: 'What is the minimum batch size for a campus program?', a: 'We work with batches as small as 20 students up to 300+. Programs are customized based on your batch size, skill level, and placement timeline. Contact us for a free assessment visit.' },
  { q: 'How do we get started?', a: 'Book a free demo session through our contact page. A SODAK representative will visit your campus, assess student skill gaps, and present a customized training proposal — at no cost or obligation.' },
]

const METHODOLOGY = [
  { num: '01', title: 'Campus Assessment', desc: 'We visit your institution, assess student skill gaps, understand placement targets, and design a custom training program.' },
  { num: '02', title: 'Industry-Led Sessions', desc: 'Working engineers from top MNCs deliver hands-on, job-focused training directly on your campus — no outsourced instructors.' },
  { num: '03', title: 'Mock Tests & Interviews', desc: 'AI-proctored aptitude tests and mock interviews built to mirror the exact formats used by companies in their placement drives.' },
  { num: '04', title: 'Placement Drive Support', desc: 'We coordinate with companies, facilitate on-campus drives, and follow through until every prepared student gets an offer.' },
]

const WHY_FEATURES = [
  { title: 'Trainers Who Are Currently Placed', desc: 'Every trainer is a working professional at a top MNC — not a full-time tutor. They teach what they practice daily.', icon: '👩‍💻' },
  { title: 'Training Inside Your Campus', desc: 'No travel friction for students. We come to you, maximizing attendance and simulating a real work environment.', icon: '🏫' },
  { title: 'Curriculum Built on Job Descriptions', desc: 'We analyze 50+ current JDs before building each module. Students learn exactly what hiring managers look for.', icon: '📋' },
  { title: 'From Training to Offer Letter', desc: 'Our relationship does not end at training. We coordinate placement drives, facilitate referrals, and track outcomes.', icon: '🏆' },
]

export const revalidate = 60

export default async function HomePage() {
  const [mentorsResult, stacksResult, settings] = await Promise.all([
    listMentors({ isPublished: true, perPage: 12 }).catch(() => ({ data: [], pagination: { total: 0, page: 1, perPage: 12, pages: 0 } })),
    listStacks().catch(() => []),
    getSettings().catch(() => null),
  ])

  const mentors = mentorsResult.data ?? []
  const stacks   = Array.isArray(stacksResult) ? stacksResult : []

  const rawAboutImages = (settings as (typeof settings & { aboutImages?: unknown }) | null)?.aboutImages
  const aboutCarouselImages: string[] = (
    Array.isArray(rawAboutImages) ? rawAboutImages : []
  ).filter((u): u is string => typeof u === 'string' && u.length > 0)
  if (!aboutCarouselImages.length && settings?.aboutImageUrl) {
    aboutCarouselImages.push(settings.aboutImageUrl)
  }
  const ABOUT_FALLBACK = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800'
  if (!aboutCarouselImages.length) aboutCarouselImages.push(ABOUT_FALLBACK)

  const rawStats = settings?.stats as Record<string, unknown> | null
  const trainers = Number.isFinite(Number(rawStats?.trainers)) ? Number(rawStats?.trainers) : 30
  const studentsTrained = Number.isFinite(Number(rawStats?.studentsTrained)) ? Number(rawStats?.studentsTrained) : 3000

  return (
    <>
      {/* ── 1. Hero (transparent blue overlay over bg image) ── */}
      <section className="home-hero" style={{ '--hero-bg-image': `url('${aboutCarouselImages[0] ?? ABOUT_FALLBACK}')` } as React.CSSProperties}>
        {/* Geometric decorations */}
        <div className="hero-geo-shape hero-geo-1" aria-hidden="true" />
        <div className="hero-geo-shape hero-geo-2" aria-hidden="true" />
        <div className="hero-geo-shape hero-geo-3" aria-hidden="true" />
        {/* Ambient glow blobs */}
        <div style={{ position: 'absolute', top: '10%', right: '20%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none', zIndex: 0 }} aria-hidden="true" />
        <div style={{ position: 'absolute', bottom: '5%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none', zIndex: 0 }} aria-hidden="true" />
        <div className="hero-split">
          {/* Left column */}
          <div className="hero-content">
            <HeroReveal delay={0}>
              <p className="section-eyebrow" style={{ marginBottom: 8 }}>Campus Placement Training</p>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <h1 className="hero-headline hero-headline-gradient">
                {settings?.heroHeadline ?? 'Launch Your Tech Career'}
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.18}>
              <p className="hero-subtitle">
                {settings?.heroSubhead ?? 'Expert-led campus placement training for engineering students across Tamil Nadu'}
              </p>
            </HeroReveal>
            <HeroReveal delay={0.26}>
              <div className="hero-stack-wrap">
                <StackCycler items={HERO_STACKS} />
              </div>
            </HeroReveal>
            <HeroReveal delay={0.34}>
              <div className="hero-ctas" style={{ marginTop: 16 }}>
                <BookDemoButton className="btn hero-btn-primary btn-lg">Book a Free Demo →</BookDemoButton>
                <Link href="/programs" className="btn hero-btn-secondary btn-lg">Browse Programs</Link>
              </div>
            </HeroReveal>
            <HeroReveal delay={0.42}>
              <div className="hero-stat-chips">
                <span className="hero-stat-chip hero-stat-chip--sm">
                  <strong><StatCounter value={trainers} suffix="+" /></strong> Industry Trainers
                </span>
                <span className="hero-stat-chip hero-stat-chip--sm">
                  <strong><StatCounter value={studentsTrained} suffix="+" /></strong> Students Trained
                </span>
                <span className="hero-stat-chip hero-stat-chip--sm">
                  <strong>Top MNCs</strong> as Hiring Partners
                </span>
              </div>
            </HeroReveal>
          </div>

          {/* Right column */}
          <div className="hero-visual">
            <SpotlightCarousel images={aboutCarouselImages} />
          </div>
        </div> {/* end hero-split */}
      </section>

      {/* ── 2. Companies Marquee (lightest blue tint) ── */}
      <section className="companies-section" style={{ padding: '60px 0 40px', background: '#eff6ff' }}>
        <div className="container text-center" style={{ marginBottom: 32 }}>
          <p className="section-eyebrow">Our Mentors</p>
          <h2 className="t-h2 c-heading" style={{ marginBottom: 0 }}>Top Companies Our Mentors Work At</h2>
        </div>
        <CompanyLogos companies={[
          { name: 'Zoho', logo: '/images/companies/zoho.svg', fallback: '/images/companies/zoho.svg' },
          { name: 'TCS', logo: '/images/companies/tcs.svg', fallback: '/images/companies/tcs.svg' },
          { name: 'Deloitte', logo: '/images/companies/deloitte.svg', fallback: '/images/companies/deloitte.svg' },
          { name: 'Accenture', logo: '/images/companies/accenture.svg', fallback: '/images/companies/accenture.svg' },
          { name: 'Cognizant', logo: '/images/companies/cognizant.svg', fallback: '/images/companies/cognizant.svg' },
          { name: 'PayPal', logo: '/images/companies/paypal.svg', fallback: '/images/companies/paypal.svg' },
          { name: 'Amazon', logo: '/images/companies/amazon.svg', fallback: '/images/companies/amazon.svg' },
          { name: 'Northern Arc', logo: '/images/companies/northern-arc.svg', fallback: '/images/companies/northern-arc.svg' },
        ]} />
      </section>

      {/* ── Stats Band (hidden) ── */}

      {/* ── 3. Who We Are ── */}
      <section className="who-section">
        <div className="container">
          <div className="who-grid">
            <div>
              <ScrollReveal>
                <p className="section-eyebrow">Who We Are</p>
                <h2 className="t-h1 c-heading" style={{ marginBottom: 16 }}>
                  {'Campus Placement Experts, Built from Industry'}
                </h2>
                <p className="t-lg c-body">
                  {'SODAK Technology was founded by engineers from TCS, Infosys, and Wipro who experienced firsthand how unprepared graduates were for real job interviews. We bridge that gap — training students inside their campus, with real industry context.'}
                </p>
                <div className="who-stats-row">
                  {[
                    { value: `${trainers}+`, label: 'Expert Trainers' },
                    { value: `${studentsTrained}+`, label: 'Students Trained' },
                    { value: '50+', label: 'Partner Colleges' },
                  ].map(s => (
                    <div key={s.label} className="who-stat">
                      <div className="who-stat-value">{s.value}</div>
                      <div className="who-stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
                <Link href="/about" className="btn btn-gold arrow-link">Our Story <span className="arrow-icon">→</span></Link>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.15}>
              <div className="who-image">
                {aboutCarouselImages[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={aboutCarouselImages[0]} alt="SODAK training session" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ textAlign: 'center', color: '#2563eb', fontSize: 48 }}>🏫</div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── 4. Programs Section (white) ── */}
      <section className="s-light">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-eyebrow">Our Programs</p>
            <h2 className="t-h2 c-heading">Placement Training Tracks</h2>
            <p className="dark" style={{ margin: '10px auto 0', maxWidth: 560 }}>
              Five structured tracks and a custom option — designed to fit any campus placement requirement.
            </p>
          </div>
          <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20, marginTop: 40 }}>
            {[
              { label:'Full Stack Web', icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>, iconBg: '#eff6ff', iconColor: '#2563eb', href:'/programs' },
              { label:'Java & Backend', icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/></svg>, iconBg: '#dbeafe', iconColor: '#1e40af', href:'/programs' },
              { label:'Python & ML',    icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>, iconBg: '#eff6ff', iconColor: '#2563eb', href:'/programs' },
              { label:'DevOps & Cloud', icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>, iconBg: '#dbeafe', iconColor: '#1e40af', href:'/programs' },
              { label:'Cybersecurity',  icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>, iconBg: '#eff6ff', iconColor: '#2563eb', href:'/programs' },
              { label:'Custom Program', icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>, iconBg: '#dbeafe', iconColor: '#1e40af', href:'/contact' },
            ].map(p => (
              <ScrollReveal key={p.label} className="why-card-wrapper">
                <Link href={p.href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="card card-light" style={{ textAlign: 'center', padding: '32px 20px', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
                      <div className="icon-box" style={{ margin: '0 auto', background: p.iconBg, color: p.iconColor }}>{p.icon}</div>
                    </div>
                    <p className="t-card c-heading">{p.label}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </StaggerContainer>
          <div className="text-center" style={{ marginTop: 36 }}>
            <Link href="/programs" className="btn btn-ghost arrow-link">View Full Curriculum <span className="arrow-icon">→</span></Link>
          </div>
        </div>
      </section>

      {/* ── 4. Methodology (very light blue-white) ── */}
      <section className="methodology-section" style={{ padding: '80px 0' }}>
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <p className="section-eyebrow">Our Methodology</p>
              <h2 className="t-h2 c-heading">How We Train Your Students</h2>
              <p style={{ margin: '10px auto 0', maxWidth: 560 }}>
                A four-step process built to convert campus talent into job-ready professionals.
              </p>
            </div>
          </ScrollReveal>
          <div className="methodology-grid">
            {METHODOLOGY.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 0.1}>
                <div className="methodology-step" data-step={`STEP ${step.num}`}>
                  <div className="methodology-num">{step.num}</div>
                  <div className="methodology-title">{step.title}</div>
                  <div className="methodology-desc" style={{ textAlign: 'justify' }}>{step.desc}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Why SODAK (medium-dark blue gradient with glow) ── */}
      <section className="s-dark-glow" style={{ padding: '72px 0' }}>
        <div className="section-blob blob-blue-1" style={{ width: 400, height: 400, top: 0, right: -80, opacity: 0.1 }} aria-hidden="true" />
        <div className="section-blob blob-blue-2" style={{ width: 300, height: 300, bottom: 0, left: 40, opacity: 0.08 }} aria-hidden="true" />
        <div className="container">
          <ScrollReveal>
            <div className="section-header text-center">
              <p className="section-eyebrow" style={{ background: 'rgba(96,165,250,0.15)', color: '#60a5fa', borderColor: 'rgba(96,165,250,0.3)', border: '1px solid', display: 'inline-block', padding: '4px 14px', borderRadius: '2rem', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Why SODAK</p>
              <h2 className="t-h2" style={{ color: '#ffffff', marginBottom: 0 }}>Built for Placements. Not Just Training.</h2>
              <p style={{ color: '#bfdbfe', margin: '10px auto 0', maxWidth: 560, fontFamily: 'var(--font-inter), sans-serif', fontSize: 16 }}>
                Everything we do is designed around one outcome — your students getting hired.
              </p>
            </div>
          </ScrollReveal>
          <div className="why-grid">
            {WHY_FEATURES.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.1} className="why-card-wrapper">
                <div className="card card-dark why-card">
                  <div style={{ fontSize: 32, marginBottom: 14 }}>{f.icon}</div>
                  <p className="t-card c-heading" style={{ marginBottom: 8 }}>{f.title}</p>
                  <p className="t-sm c-muted" style={{ flex: 1, textAlign: 'justify' }}>{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Mentors Carousel (deepest navy #172554) ── */}
      {mentors.length > 0 && (
        <section className="mentor-marquee-section" id="mentors" aria-labelledby="mentor-heading">
          <div className="container">
            <ScrollReveal>
              <div className="section-header text-center">
                <p className="section-eyebrow">Our industry mentors</p>
                <h2 className="t-h2 c-heading" id="mentor-heading">Learn from Industry Leaders</h2>
                <p>Working professionals who bring real-world experience into every learning session.</p>
              </div>
            </ScrollReveal>
          </div>

          <MentorCarousel mentors={mentors} />

          <ScrollReveal delay={0.35}>
            <div className="container text-center" style={{ marginTop: 32 }}>
              <Link href="/mentors" className="btn btn-outline-white arrow-link">Explore all mentors <span className="arrow-icon">→</span></Link>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* ── 7. Technology Stacks (light blue tint) ── */}
      {stacks.length > 0 && (
        <section className="s-alt">
          <div className="container">
            <div className="section-header text-center">
              <p className="section-eyebrow">What We Teach</p>
              <h2 className="t-h2 c-heading">Industry-Relevant Technology Stacks</h2>
              <p className="dark" style={{ margin: '10px auto 0', maxWidth: 600 }}>
                From full stack web to cybersecurity — our programs are built around what companies actually hire for.
              </p>
            </div>
            <StaggerContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20, marginTop: 36 }}>
              {stacks.slice(0, 6).map(stack => (
                <ScrollReveal key={stack.id}>
                  <Link href={`/training/${stack.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                    <div className="teach-card">
                      <div className="teach-icon" style={{ color: stack.colorToken ?? '#2563eb' }}>
                        <StackIcon slug={stack.slug} size={26} />
                      </div>
                      <p className="teach-title">{stack.name}</p>
                      <p className="teach-desc" style={{ textAlign: 'justify' }}>{stack.summary}</p>
                      <div className="teach-tags">
                        {(stack.technologies ?? []).slice(0, 4).map((tech: { name: string; logoUrl: string | null; displayOrder: number }) => (
                          <span key={tech.name} className="badge">{tech.name}</span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </StaggerContainer>
            <div className="text-center" style={{ marginTop: 36 }}>
              <Link href="/training" className="btn btn-ghost arrow-link">View All Stacks <span className="arrow-icon">→</span></Link>
            </div>
          </div>
        </section>
      )}

      {/* ── 8. Platform (white) ── */}
      <section className="s-light">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-eyebrow">The Platform</p>
            <h2 className="t-h2 c-heading">Tools Built for Campus Placement</h2>
            <p className="dark" style={{ margin: '10px auto 0', maxWidth: 560 }}>
              Our proprietary tools are designed to assess, practice, and certify students for industry roles.
            </p>
          </div>
          <StaggerContainer className="platform-grid">
            {[
              { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/></svg>, title:'SODAK LMS', desc:'Structured learning paths with video lessons, quizzes, and progress tracking.', href:'/platform/lms', iconBg: '#eff6ff', iconColor: '#2563eb' },
              { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z"/></svg>, title:'SODAK CTF', desc:'Capture-the-Flag competitions to build practical cybersecurity skills.', href:'/platform/ctf', iconBg: '#dbeafe', iconColor: '#1e40af' },
              { icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>, title:'Assessment Engine', desc:'AI-proctored aptitude and coding tests mirroring company formats.', href:'/platform/assessments', iconBg: '#eff6ff', iconColor: '#2563eb' },
            ].map(p => (
              <ScrollReveal key={p.title} className="h-full">
                <Link href={p.href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="card card-light" style={{ height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
                    <div style={{ display: 'flex', marginBottom: 14 }}>
                      <div className="icon-box" style={{ background: p.iconBg, color: p.iconColor }}>{p.icon}</div>
                    </div>
                    <p className="t-h3 c-heading" style={{ marginBottom: 8 }}>{p.title}</p>
                    <div style={{ flex: 1 }}><p className="t-sm c-body" style={{ textAlign: 'justify' }}>{p.desc}</p></div>
                    <p className="t-sm arrow-link" style={{ color: '#2563eb', fontWeight: 600, marginTop: 14 }}>Learn more <span className="arrow-icon">→</span></p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── 9. Reviews Marquee (medium blue #1e40af) ── */}
      <section style={{ background: '#1e40af', overflow: 'hidden', padding: '60px 0' }}>
        <div className="container text-center" style={{ paddingBottom: 0 }}>
          <p className="section-eyebrow" style={{ background: 'rgba(96,165,250,0.15)', color: '#60a5fa', border: '1px solid rgba(96,165,250,0.3)', display: 'inline-block', padding: '4px 14px', borderRadius: '2rem', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Student Reviews</p>
          <h2 className="t-h2" style={{ color: '#ffffff', marginBottom: 32 }}>What Students Say</h2>
        </div>
        <div className="marquee-wrap">
          <div className="marquee-track mt-2">
            {[...REVIEWS, ...REVIEWS].map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">{'★'.repeat(r.stars)}</div>
                <p className="t-sm c-muted" style={{ margin: '10px 0 12px', textAlign: 'justify' }}>&ldquo;{r.text}&rdquo;</p>
                <p className="t-sm c-heading fw-600">{r.name}</p>
                <p className="t-micro c-muted">{r.college}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="marquee-wrap">
          <div className="marquee-track-reverse mt-5">
            {[...REVIEWS.slice().reverse(), ...REVIEWS.slice().reverse()].map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">{'★'.repeat(r.stars)}</div>
                <p className="t-sm c-muted" style={{ margin: '10px 0 12px', textAlign: 'justify' }}>&ldquo;{r.text}&rdquo;</p>
                <p className="t-sm c-heading fw-600">{r.name}</p>
                <p className="t-micro c-muted">{r.college}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. FAQ (near-white with blue tint) ── */}
      <section className="faq-section" style={{ padding: '80px 0' }}>
        <div className="container-sm">
          <ScrollReveal>
            <div className="section-header text-center">
              <p className="section-eyebrow">FAQ</p>
              <h2 className="t-h2 c-heading">Frequently Asked Questions</h2>
              <p style={{ margin: '10px auto 0', maxWidth: 520 }}>
                Everything you need to know before partnering with SODAK for your campus training.
              </p>
            </div>
          </ScrollReveal>
          <div style={{ marginTop: 40 }}>
            <FaqAccordion items={FAQS.map(f => ({ question: f.q, answer: f.a }))} light />
          </div>
        </div>
      </section>

      {/* ── 11. CTA Band (bright blue gradient) ── */}
      <div className="cta-gold">
        <div className="container">
          <div>
            <h2>Ready to Transform Your Campus Placements?</h2>
            <p>Book a free demo session — we come to your campus. No commitments.</p>
          </div>
          <BookDemoButton className="btn-cta arrow-link">Book a Free Demo <span className="arrow-icon">→</span></BookDemoButton>
        </div>
      </div>
    </>
  )
}
