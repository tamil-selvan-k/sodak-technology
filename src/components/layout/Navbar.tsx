'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { usePublicExperience } from '@/components/layout/PublicExperience'

type NavChild = { label: string; href: string }
type NavItem = { key: string; label: string; href: string; children?: NavChild[] }

const NAV_ITEMS: NavItem[] = [
  { key: 'about', label: 'About', href: '/about' },
  {
    key: 'programmes',
    label: 'Programmes',
    href: '/programs',
    children: [
      { label: 'Campus programmes', href: '/programs' },
      { label: 'Courses', href: '/courses' },
      { label: 'Training stacks', href: '/training' },
      { label: 'Corporate training', href: '/corporate' },
    ],
  },
  { key: 'institutions', label: 'Institutions', href: '/institutions' },
  {
    key: 'people',
    label: 'People',
    href: '/trainers',
    children: [
      { label: 'Our trainers', href: '/trainers' },
      { label: 'Industry mentors', href: '/mentors' },
      { label: 'Webinars', href: '/webinars' },
      { label: 'Internships', href: '/internships' },
    ],
  },
  {
    key: 'platform',
    label: 'Platform',
    href: '/platform',
    children: [
      { label: 'Platform overview', href: '/platform' },
      { label: 'SODAK LMS', href: '/platform/lms' },
      { label: 'SODAK CTF', href: '/platform/ctf' },
      { label: 'Assessment engine', href: '/platform/assessments' },
    ],
  },
  { key: 'insights', label: 'Insights', href: '/insights' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { openEnquiry } = usePublicExperience()
  const navRef = useRef<HTMLElement>(null)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileGroup, setMobileGroup] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
    setMobileGroup(null)
  }, [pathname])

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
        setMobileOpen(false)
        setMobileGroup(null)
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
        setMobileGroup(null)
      }
    }
    function onScroll() {
      setScrolled(window.scrollY > 16)
    }
    function onResize() {
      if (window.innerWidth > 920) {
        setMobileOpen(false)
        setMobileGroup(null)
      }
      setOpenMenu(null)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    onScroll()

    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header className={'sodak-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="sodak-topline">
        <div className="container sodak-topline-inner">
          <span><i aria-hidden="true" /> Campus-first technology training across Tamil Nadu</span>
          <div>
            <a href="tel:+918939366259">+91 89393 66259</a>
            <span aria-hidden="true">·</span>
            <a href="mailto:sodakedutech@gmail.com">sodakedutech@gmail.com</a>
          </div>
        </div>
      </div>
      <nav ref={navRef} className="sodak-navbar" aria-label="Main navigation">
        <div className="container sodak-navbar-inner">
          <Link href="/" className="sodak-brand" aria-label="SODAK Technology home">
            <Image src="/images/logo.png" alt="" width={44} height={44} priority />
            <span className="sodak-brand-wordmark"><strong>SODAK</strong><small>Technology</small></span>
          </Link>

          <ul className="sodak-nav-links">
            {NAV_ITEMS.map(item => (
              <li className="sodak-nav-item" key={item.key}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={'sodak-nav-trigger' + (isActive(item.href) || openMenu === item.key ? ' is-active' : '')}
                      aria-haspopup="true"
                      aria-expanded={openMenu === item.key}
                      aria-controls={'sodak-nav-menu-' + item.key}
                      onClick={() => setOpenMenu(current => current === item.key ? null : item.key)}
                      onMouseEnter={() => setOpenMenu(item.key)}
                    >
                      {item.label}<span className="sodak-nav-chevron" aria-hidden="true">⌄</span>
                    </button>
                    {openMenu === item.key && (
                      <div className="sodak-nav-dropdown" id={'sodak-nav-menu-' + item.key} onMouseLeave={() => setOpenMenu(null)}>
                        <Link href={item.href} className="sodak-nav-dropdown-feature" onClick={() => setOpenMenu(null)}>
                          <span>Explore {item.label}</span><b aria-hidden="true">↗</b>
                        </Link>
                        {item.children.map(child => (
                          <Link href={child.href} key={child.href} className={isActive(child.href) ? 'is-active' : ''} onClick={() => setOpenMenu(null)}>
                            {child.label}<span aria-hidden="true">→</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className={isActive(item.href) ? 'is-active' : ''}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>

          <button type="button" className="sodak-nav-cta" onClick={() => openEnquiry('TPO')}>
            Plan a programme <span aria-hidden="true">↗</span>
          </button>

          <button
            type="button"
            className={'sodak-mobile-toggle' + (mobileOpen ? ' is-open' : '')}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="sodak-mobile-navigation"
            onClick={() => {
              setMobileOpen(current => !current)
              setMobileGroup(null)
              setOpenMenu(null)
            }}
          >
            <span /><span /><span />
          </button>
        </div>

        {mobileOpen && (
          <div className="sodak-mobile-navigation" id="sodak-mobile-navigation">
            <div className="container sodak-mobile-navigation-inner">
              {NAV_ITEMS.map(item => (
                <div className="sodak-mobile-nav-group" key={item.key}>
                  <div className="sodak-mobile-nav-row">
                    <Link href={item.href} onClick={() => setMobileOpen(false)} className={isActive(item.href) ? 'is-active' : ''}>{item.label}</Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-label={'Show ' + item.label + ' links'}
                        aria-expanded={mobileGroup === item.key}
                        aria-controls={'sodak-mobile-group-' + item.key}
                        onClick={() => setMobileGroup(current => current === item.key ? null : item.key)}
                      >{mobileGroup === item.key ? '−' : '+'}</button>
                    )}
                  </div>
                  {item.children && mobileGroup === item.key && (
                    <div className="sodak-mobile-subnav" id={'sodak-mobile-group-' + item.key}>
                      {item.children.map(child => (
                        <Link href={child.href} key={child.href} onClick={() => setMobileOpen(false)}>
                          {child.label}<span aria-hidden="true">↗</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button type="button" className="sodak-mobile-cta" onClick={() => { setMobileOpen(false); openEnquiry('TPO') }}>
                Plan a campus programme <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
