import Image from 'next/image'
import Link from 'next/link'

const FOOTER_GROUPS = [
  {
    title: 'Learn',
    links: [
      { label: 'Campus programs', href: '/programs' },
      { label: 'Courses', href: '/courses' },
      { label: 'Training tracks', href: '/training' },
      { label: 'Industry mentors', href: '/mentors' },
      { label: 'Webinars', href: '/webinars' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Platform overview', href: '/platform' },
      { label: 'SODAK LMS', href: '/platform/lms' },
      { label: 'SODAK CTF', href: '/platform/ctf' },
      { label: 'Assessment engine', href: '/platform/assessments' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About SODAK', href: '/about' },
      { label: 'Our trainers', href: '/trainers' },
      { label: 'Partner institutions', href: '/institutions' },
      { label: 'Careers', href: '/careers' },
      { label: 'Insights', href: '/insights' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="sodak-footer">
      <div className="sodak-container">
        <div className="sodak-footer-top">
          <div className="sodak-footer-brand">
            <Link href="/" className="sodak-brand sodak-brand-footer">
              <Image src="/images/logo.png" alt="" width={42} height={42} />
              <span><strong>SODAK</strong><small>Technology</small></span>
            </Link>
            <p>
              Practical campus training, guided by industry experience.
              Helping institutions prepare students for the next step.
            </p>
            <Link href="/contact" className="sodak-footer-contact-link">
              Start a conversation <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="sodak-footer-links">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {group.links.map((link) => (
                  <Link href={link.href} key={link.href}>{link.label}</Link>
                ))}
              </div>
            ))}
          </div>

          <div className="sodak-footer-contact">
            <h3>Get in touch</h3>
            <p>Chennai, Tamil Nadu 600 001</p>
            <a href="tel:+918939366259">+91 89393 66259</a>
            <a href="tel:+916381474648">+91 63814 74648</a>
            <a href="mailto:sodakedutech@gmail.com">sodakedutech@gmail.com</a>
            <a href="https://wa.me/918939366259" target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
          </div>
        </div>

        <div className="sodak-footer-bottom">
          <span>© {new Date().getFullYear()} SODAK Technology Pvt. Ltd. All rights reserved.</span>
          <div>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
