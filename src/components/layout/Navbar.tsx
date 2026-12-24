'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const NAV_GROUPS = [
  {
    label: 'About',
    href: '/about',
    links: [{ label: 'Our story', href: '/about' }],
  },
  {
    label: 'Learning',
    href: '/programs',
    links: [
      { label: 'Campus programs', href: '/programs' },
      { label: 'Courses', href: '/courses' },
      { label: 'Training tracks', href: '/training' },
      { label: 'Webinars', href: '/webinars' },
    ],
  },
  {
    label: 'People',
    href: '/trainers',
    links: [
      { label: 'Trainers', href: '/trainers' },
      { label: 'Industry mentors', href: '/mentors' },
      { label: 'Partner institutions', href: '/institutions' },
    ],
  },
  {
    label: 'Platform',
    href: '/platform',
    links: [
      { label: 'Platform overview', href: '/platform' },
      { label: 'SODAK LMS', href: '/platform/lms' },
      { label: 'SODAK CTF', href: '/platform/ctf' },
      { label: 'Assessment engine', href: '/platform/assessments' },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
    links: [
      { label: 'Work at SODAK', href: '/careers' },
      { label: 'Internships', href: '/internships' },
    ],
  },
]

const DIRECT_LINKS = [{ label: 'Contact', href: '/contact' }]

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + '/')
}

export default function Navbar() {
  const pathname = usePathname() ?? '/'
  const headerRef = useRef<HTMLElement>(null)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileGroup, setMobileGroup] = useState<string | null>(null)

  useEffect(() => {
    setOpenGroup(null)
    setMobileOpen(false)
    setMobileGroup(null)
  }, [pathname])

  useEffect(() => {
    if (!openGroup && !mobileOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenGroup(null)
        setMobileOpen(false)
        setMobileGroup(null)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null)
        setMobileOpen(false)
        setMobileGroup(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openGroup, mobileOpen])

  return (
    <header className="sodak-site-header" ref={headerRef}>
      <nav className="sodak-nav sodak-container" aria-label="Main navigation">
        <Link className="sodak-brand" href="/" aria-label="SODAK Technology home">
          <Image src="/images/logo.png" alt="" width={38} height={38} priority />
          <span><strong>SODAK</strong><small>Technology</small></span>
        </Link>

        <div className="sodak-nav-links">
          {NAV_GROUPS.map((group) => (
            <div className="sodak-nav-group" key={group.href}>
              <button
                className={'sodak-nav-trigger' + (isActive(pathname, group.href) ? ' is-active' : '')}
                type="button"
                aria-expanded={openGroup === group.label}
                aria-haspopup="true"
                onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
              >
                {group.label}<span aria-hidden="true">⌄</span>
              </button>
              {openGroup === group.label && (
                <div className="sodak-nav-dropdown">
                  {group.links.map((link) => (
                    <Link
                      href={link.href}
                      key={link.href}
                      className={isActive(pathname, link.href) ? 'is-active' : ''}
                      onClick={() => setOpenGroup(null)}
                    >
                      {link.label}<span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          {DIRECT_LINKS.map((link) => (
            <Link
              className={'sodak-nav-direct' + (isActive(pathname, link.href) ? ' is-active' : '')}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="sodak-nav-actions">
          <Link className="sodak-nav-cta" href="/contact">Plan a program <span aria-hidden="true">↗</span></Link>
          <button
            className="sodak-mobile-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="sodak-mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span /><span />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="sodak-mobile-menu" id="sodak-mobile-navigation">
          <div className="sodak-container">
            {NAV_GROUPS.map((group) => (
              <div className="sodak-mobile-group" key={group.href}>
                <button
                  type="button"
                  aria-expanded={mobileGroup === group.label}
                  onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
                >
                  <span>{group.label}</span><span aria-hidden="true">{mobileGroup === group.label ? '−' : '+'}</span>
                </button>
                {mobileGroup === group.label && (
                  <div className="sodak-mobile-subnav">
                    {group.links.map((link) => (
                      <Link
                        href={link.href}
                        key={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={isActive(pathname, link.href) ? 'is-active' : ''}
                      >
                        {link.label}<span aria-hidden="true">↗</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {DIRECT_LINKS.map((link) => (
              <Link className="sodak-mobile-direct" href={link.href} key={link.href} onClick={() => setMobileOpen(false)}>
                {link.label}<span aria-hidden="true">↗</span>
              </Link>
            ))}
            <Link className="sodak-mobile-cta" href="/contact" onClick={() => setMobileOpen(false)}>
              Plan a campus program <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
