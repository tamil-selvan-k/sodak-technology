'use client'

import { useState } from 'react'
import Link from 'next/link'

type TourStop = {
  title: string
  summary: string
  status: string
  href: string
  items: string[]
}

const TOUR_STOPS: TourStop[] = [
  { title: 'SODAK LMS', summary: 'A structured space for guided learning and continued practice.', status: 'In development', href: '/platform/lms', items: ['Learning paths', 'Video lessons', 'Quizzes and progress'] },
  { title: 'SODAK CTF', summary: 'A challenge-led way to practise security concepts through applied problem solving.', status: 'Private beta', href: '/platform/ctf', items: ['Security challenges', 'Practical problem solving', 'Challenge learning'] },
  { title: 'Assessment Engine', summary: 'A focused assessment path to help institutions review student readiness.', status: 'Explore details', href: '/platform/assessments', items: ['Campus readiness', 'Technical assessment', 'Skill review'] },
]

export default function SodakPlatformTour() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = TOUR_STOPS[activeIndex] ?? TOUR_STOPS[0]!

  return (
    <div className="sodak-platform-tour">
      <div className="sodak-platform-tour-preview">
        <div className="sodak-platform-tour-window">
          <div className="sodak-platform-tour-windowbar">
            <span className="sodak-platform-tour-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="sodak-platform-tour-windowlabel">SODAK / PLATFORM OVERVIEW</span>
            <span className="sodak-platform-tour-windowtag">ILLUSTRATIVE PREVIEW</span>
          </div>
          <div className="sodak-platform-tour-windowbody" aria-live="polite">
            <aside className="sodak-platform-tour-sidebar" aria-label="Illustrative platform navigation">
              <span className="sodak-platform-tour-sidebar-mark" aria-hidden="true">S</span>
              <small>LEARNING SPACE</small>
              <span className="is-current">Overview</span>
              <span>My pathway</span>
              <span>Practice</span>
            </aside>
            <div className="sodak-platform-tour-main">
              <span className="sodak-platform-tour-status">{active.status}</span>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>
              <div className="sodak-platform-tour-previewlist">
                {active.items.map((item,index)=>(
                  <div key={item}><span>0{index+1}</span><strong>{item}</strong><b aria-hidden="true">↗</b></div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="sodak-platform-tour-disclaimer">Illustrative product overview only — not a live account screen.</p>
      </div>
      <div className="sodak-platform-tour-content">
        <span className="sodak-eyebrow sodak-eyebrow-light">Inside the SODAK ecosystem</span>
        <h2 id="sodak-platform-title">Tools that extend learning beyond the classroom.</h2>
        <p>Explore the learning, challenge and assessment experiences connected to SODAK’s campus programmes.</p>
        <div className="sodak-platform-tour-tabs" role="group" aria-label="Choose a SODAK platform">
          {TOUR_STOPS.map((stop,index)=>(
            <button type="button" key={stop.title}
              className={'sodak-platform-tour-tab'+(activeIndex===index?' is-active':'')}
              onClick={()=>setActiveIndex(index)} aria-pressed={activeIndex===index}>
              <span>0{index+1}</span><strong>{stop.title}</strong><small>{stop.status}</small>
            </button>
          ))}
        </div>
        <Link href={active.href} className="sodak-platform-tour-link">Explore {active.title} <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  )
}
