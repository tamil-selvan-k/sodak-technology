import Image from 'next/image'
import Link from 'next/link'

const FOOTER_GROUPS = [
  {
    title: 'Learn',
    links: [
      { label: 'Campus programmes', href: '/programs' },
      { label: 'Courses', href: '/courses' },
      { label: 'Training stacks', href: '/training' },
      { label: 'Industry mentors', href: '/mentors' },
      { label: 'Our trainers', href: '/trainers' },
    ],
  },
  {
    title: 'For institutions',
    links: [
      { label: 'Partner institutions', href: '/institutions' },
      { label: 'Corporate training', href: '/corporate' },
      { label: 'Platform overview', href: '/platform' },
      { label: 'Webinars', href: '/webinars' },
      { label: 'Internships', href: '/internships' },
    ],
  },
  {
    title: 'SODAK',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Insights', href: '/insights' },
      { label: 'Careers', href: '/careers' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="sodak-footer">
      <div className="container">
        <div className="sodak-footer-top">
          <div className="sodak-footer-brand">
            <Link href="/" className="sodak-brand sodak-footer-logo">
              <Image src="/images/logo.png" alt="" width={42} height={42} />
              <span className="sodak-brand-wordmark"><strong>SODAK</strong><small>Technology</small></span>
            </Link>
            <p>Campus-first technology training, practical learning pathways and industry-informed guidance for students and institutions.</p>
            <Link href="/contact?role=TPO" className="sodak-footer-primary-link">Plan a campus programme <span aria-hidden="true">↗</span></Link>
          </div>

          <div className="sodak-footer-links">
            {FOOTER_GROUPS.map(group => (
              <div className="sodak-footer-column" key={group.title}>
                <h2>{group.title}</h2>
                {group.links.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
              </div>
            ))}
          </div>
        </div>

        <div className="sodak-footer-contact">
          <div><span>Talk to the team</span><a href="tel:+918939366259">+91 89393 66259</a><a href="tel:+916381474648">+91 63814 74648</a></div>
          <div><span>Email</span><a href="mailto:sodakedutech@gmail.com">sodakedutech@gmail.com</a></div>
          <div><span>Based in</span><p>Chennai, Tamil Nadu</p></div>
          <div className="sodak-footer-social">
            <span>Follow SODAK</span>
            <a href="https://linkedin.com/company/sodakedutech" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://youtube.com/@sodakedutech" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
          </div>
        </div>

        <div className="sodak-footer-bottom">
          <span>© {new Date().getFullYear()} SODAK Technology Pvt. Ltd. All rights reserved.</span>
          <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/admin">Admin</Link></div>
        </div>
      </div>
    </footer>
  )
}
