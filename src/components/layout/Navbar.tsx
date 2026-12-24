'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const NAV_ITEMS = [
  { label: 'Programmes', href: '/programs', links: [
    { label: 'Campus programmes', href: '/programs', description: 'Explore SODAK training tracks' },
    { label: 'Courses', href: '/courses', description: 'Browse available courses' },
    { label: 'Technology stacks', href: '/training', description: 'Explore technology areas' },
  ] },
  { label: 'For colleges', href: '/institutions', links: [
    { label: 'Institutional training', href: '/institutions', description: 'Training for partner campuses' },
    { label: 'Corporate & FDP', href: '/corporate', description: 'Corporate and faculty programmes' },
    { label: 'Contact the team', href: '/contact', description: 'Discuss your requirements' },
  ] },
  { label: 'Platform', href: '/platform', links: [
    { label: 'Platform overview', href: '/platform', description: 'Explore SODAK digital tools' },
    { label: 'SODAK LMS', href: '/platform/lms', description: 'Learning management system' },
    { label: 'SODAK CTF', href: '/platform/ctf', description: 'Cybersecurity challenges' },
    { label: 'Assessment Engine', href: '/platform/assessments', description: 'Student assessment tools' },
  ] },
  { label: 'Mentors', href: '/mentors' },
  { label: 'Company', href: '/about', links: [
    { label: 'About SODAK', href: '/about', description: 'Our story and approach' },
    { label: 'Trainers', href: '/trainers', description: 'Meet the training team' },
    { label: 'Insights', href: '/insights', description: 'Articles and updates' },
    { label: 'Careers', href: '/careers', description: 'Work with SODAK' },
  ] },
] as const

export default function Navbar() {
  const pathname = usePathname()
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setActiveMenu(null)
    setMobileOpen(false)
    setMobileExpanded(null)
  }, [pathname])

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setActiveMenu(null)
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveMenu(null)
        setMobileOpen(false)
        setMobileExpanded(null)
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="sodak-header-wrap">
      <nav ref={navRef} className="sodak-header" aria-label="Main navigation">
        <div className="sodak-header-inner">
          <Link href="/" className="sodak-brand" aria-label="SODAK Technology home">
            <Image src="/images/logo.png" alt="" width={40} height={40} priority className="sodak-brand-logo" />
            <span className="sodak-brand-wordmark"><strong>SODAK</strong><span>Technology</span></span>
          </Link>

          <div className="sodak-desktop-nav">
            {NAV_ITEMS.map(item => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
              const expanded = activeMenu === item.label
              if (!('links' in item)) {
                return <Link key={item.label} href={item.href} className={`sodak-nav-link ${isActive ? 'is-active' : ''}`}>{item.label}</Link>
              }
              return (
                <div className="sodak-nav-item" key={item.label}>
                  <button type="button" className={`sodak-nav-link sodak-nav-trigger ${isActive || expanded ? 'is-active' : ''}`} aria-haspopup="true" aria-expanded={expanded} onClick={() => setActiveMenu(expanded ? null : item.label)}>
                    {item.label}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
                  </button>
                  {expanded && <div className="sodak-nav-dropdown">
                    <div className="sodak-dropdown-heading"><span>EXPLORE SODAK</span><span>{item.label}</span></div>
                    {item.links.map(link => <Link href={link.href} className="sodak-dropdown-link" key={link.href} onClick={() => setActiveMenu(null)}><span><strong>{link.label}</strong><small>{link.description}</small></span><span aria-hidden="true">↗</span></Link>)}
                  </div>}
                </div>
              )
            })}
          </div>

          <div className="sodak-header-actions">
            <Link href="/contact" className="sodak-header-cta">Book a campus demo <span aria-hidden="true">↗</span></Link>
            <button type="button" className="sodak-menu-toggle" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} aria-controls="sodak-mobile-menu" onClick={() => setMobileOpen(value => !value)}>
              <span /><span />
            </button>
          </div>
        </div>

        {mobileOpen && <div className="sodak-mobile-menu" id="sodak-mobile-menu">
          {NAV_ITEMS.map(item => {
            const hasLinks = 'links' in item
            const expanded = mobileExpanded === item.label
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return <div className="sodak-mobile-group" key={item.label}>
              <div className="sodak-mobile-main-row">
                <Link href={item.href} className={isActive ? 'is-active' : ''}>{item.label}</Link>
                {hasLinks && <button type="button" aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`} aria-expanded={expanded} onClick={() => setMobileExpanded(expanded ? null : item.label)}><span className={expanded ? 'is-rotated' : ''}>⌄</span></button>}
              </div>
              {hasLinks && expanded && <div className="sodak-mobile-submenu">{item.links.map(link => <Link href={link.href} key={link.href} onClick={() => setMobileOpen(false)}>{link.label}<span>↗</span></Link>)}</div>}
            </div>
          })}
          <Link href="/contact" className="sodak-mobile-cta" onClick={() => setMobileOpen(false)}>Book a campus demo <span>↗</span></Link>
        </div>}
      </nav>
    </header>
  )
}
