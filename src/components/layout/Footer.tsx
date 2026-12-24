import Image from 'next/image'
import Link from 'next/link'
import { EnquiryAction } from '@/components/layout/PublicExperience'

const FOOTER_GROUPS = [
  {
    title: 'Explore',
    links: [
      { label: 'Campus programmes', href: '/programs' },
      { label: 'Courses', href: '/courses' },
      { label: 'Training stacks', href: '/training' },
      { label: 'Institutions', href: '/institutions' },
    ],
  },
  {
    title: 'People & learning',
    links: [
      { label: 'Industry mentors', href: '/mentors' },
      { label: 'Our trainers', href: '/trainers' },
      { label: 'Internships', href: '/internships' },
      { label: 'Webinars', href: '/webinars' },
    ],
  },
  {
    title: 'SODAK',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Platform', href: '/platform' },
      { label: 'Insights', href: '/insights' },
      { label: 'Careers', href: '/careers' },
      { label: 'Gallery', href: '/gallery' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="sodak-footer">
      <div className="container">
        <div className="sodak-footer-cta">
          <div className="sodak-footer-cta-mark" aria-hidden="true">
            <span className="sodak-footer-cta-orbit" />
            <span>S</span>
          </div>
          <div className="sodak-footer-cta-copy">
            <span className="sodak-eyebrow sodak-eyebrow-light">A better next step starts here</span>
            <h2>Build a stronger learning experience for your campus.</h2>
            <p>Tell us about your cohort, goals and academic calendar. We’ll take it from there.</p>
          </div>
          <EnquiryAction className="sodak-button sodak-button-white" role="TPO">
            Plan a campus programme <span aria-hidden="true">↗</span>
          </EnquiryAction>
        </div>

        <div className="sodak-footer-main">
          <div className="sodak-footer-brand">
            <Link href="/" className="sodak-brand sodak-footer-logo">
              <Image src="/images/logo.png" alt="" width={44} height={44} />
              <span className="sodak-brand-wordmark"><strong>SODAK</strong><small>Technology</small></span>
            </Link>
            <p>Campus-first technology training, practical learning pathways and industry-informed guidance for students and institutions.</p>
            <div className="sodak-footer-social">
              <a href="https://linkedin.com/company/sodakedutech" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="https://youtube.com/@sodakedutech" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
            </div>
          </div>

          <div className="sodak-footer-links">
            {FOOTER_GROUPS.map(group => (
              <div className="sodak-footer-column" key={group.title}>
                <h3>{group.title}</h3>
                {group.links.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
              </div>
            ))}
          </div>
        </div>

        <div className="sodak-footer-contact">
          <div><span>Talk to the team</span><a href="tel:+918939366259">+91 89393 66259</a><a href="tel:+916381474648">+91 63814 74648</a></div>
          <div><span>Email</span><a href="mailto:sodakedutech@gmail.com">sodakedutech@gmail.com</a></div>
          <div><span>Based in</span><p>Chennai, Tamil Nadu</p></div>
          <div><span>Quick links</span><Link href="/contact">Contact page</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>

        <div className="sodak-footer-bottom">
          <span>© {new Date().getFullYear()} SODAK Technology Pvt. Ltd. All rights reserved.</span>
          <div><Link href="/admin">Admin ↗</Link><span>Designed for campus learning</span></div>
        </div>
      </div>
    </footer>
  )
}
