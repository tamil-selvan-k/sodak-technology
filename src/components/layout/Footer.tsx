import Image from 'next/image'
import Link from 'next/link'

const COLUMNS = [
  { title: 'Explore', links: [
    { label: 'Campus programmes', href: '/programs' },
    { label: 'Courses', href: '/courses' },
    { label: 'Technology stacks', href: '/training' },
    { label: 'Industry mentors', href: '/mentors' },
    { label: 'Webinars', href: '/webinars' },
  ] },
  { title: 'For institutions', links: [
    { label: 'Partner institutions', href: '/institutions' },
    { label: 'Corporate & FDP', href: '/corporate' },
    { label: 'Book a campus demo', href: '/contact' },
  ] },
  { title: 'Platform', links: [
    { label: 'Platform overview', href: '/platform' },
    { label: 'SODAK LMS', href: '/platform/lms' },
    { label: 'SODAK CTF', href: '/platform/ctf' },
    { label: 'Assessment Engine', href: '/platform/assessments' },
  ] },
  { title: 'Company', links: [
    { label: 'About SODAK', href: '/about' },
    { label: 'Trainers', href: '/trainers' },
    { label: 'Insights', href: '/insights' },
    { label: 'Internships', href: '/internships' },
    { label: 'Careers', href: '/careers' },
  ] },
]

export default function Footer() {
  return (
    <footer className="sodak-footer">
      <div className="sodak-container">
        <div className="sodak-footer-top">
          <div className="sodak-footer-brand-block">
            <Link href="/" className="sodak-footer-brand" aria-label="SODAK Technology home">
              <span className="sodak-footer-logo"><Image src="/images/logo.png" alt="" width={38} height={38} /></span>
              <span><strong>SODAK</strong><small>Technology</small></span>
            </Link>
            <p>Campus placement training, technical programmes and digital learning tools.</p>
            <div className="sodak-footer-socials">
              <a href="https://www.linkedin.com/company/sodak-edutech" target="_blank" rel="noopener noreferrer" aria-label="SODAK on LinkedIn">in</a>
              {/* <a href="https://twitter.com/sodakedutech" target="_blank" rel="noopener noreferrer" aria-label="SODAK on X">𝕏</a> */}
              {/* <a href="https://youtube.com/@sodakedutech" target="_blank" rel="noopener noreferrer" aria-label="SODAK on YouTube">▶</a> */}
            </div>
          </div>
          {COLUMNS.map(column => <div className="sodak-footer-column" key={column.title}><h3>{column.title}</h3><ul>{column.links.map(link => <li key={link.href + link.label}><Link href={link.href}>{link.label}</Link></li>)}</ul></div>)}
        </div>
        <div className="sodak-footer-contact">
          <div><span>CONTACT</span><a href="mailto:sodakedutech@gmail.com">sodakedutech@gmail.com</a></div>
          <div><span>PHONE</span><a href="tel:+918939366259">+91 89393 66259</a><a href="tel:+916381474648">+91 63814 74648</a></div>
          <div><span>LOCATION</span><p>Chennai, Tamil Nadu</p></div>
        </div>
        <div className="sodak-footer-bottom"><span>© 2026 SODAK Technology Pvt. Ltd. All rights reserved.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/admin">Admin ↗</Link></div></div>
      </div>
    </footer>
  )
}
