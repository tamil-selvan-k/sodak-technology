'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

const PROGRAMMES = ['Full Stack Web', 'Java & Backend', 'Python & ML', 'DevOps & Cloud', 'Cybersecurity', 'Custom programme']
const DELIVERY_MODES = ['On-campus', 'Hybrid', 'Online', 'To be discussed']

export default function CampusPlanner() {
  const [programme, setProgramme] = useState(PROGRAMMES[0])
  const [cohort, setCohort] = useState('')
  const [delivery, setDelivery] = useState(DELIVERY_MODES[0])
  const [timeframe, setTimeframe] = useState('')

  const summary = useMemo(() => [
    'Campus training enquiry',
    `Programme of interest: ${programme}`,
    `Student / cohort strength: ${cohort.trim() || 'Not specified'}`,
    `Preferred delivery: ${delivery}`,
    `Preferred timeframe: ${timeframe.trim() || 'To be discussed'}`,
  ].join('\n'), [programme, cohort, delivery, timeframe])

  const enquiryHref = `/contact?role=TPO&message=${encodeURIComponent(summary)}`

  return (
    <section className="sodak-campus-planner" aria-labelledby="sodak-campus-planner-title">
      <div className="sodak-campus-planner-intro">
        <p className="sodak-eyebrow">PLAN A CAMPUS PROGRAMME</p>
        <h2 id="sodak-campus-planner-title">Start with your campus requirements.</h2>
        <p>Choose a programme area and share a few details. You can review the summary before sending an enquiry.</p>
        <div className="sodak-planner-points"><span><i>01</i> Choose a track</span><span><i>02</i> Add your requirements</span><span><i>03</i> Send the summary</span></div>
      </div>
      <div className="sodak-campus-planner-panel">
        <div className="sodak-planner-fields">
          <label className="sodak-planner-field"><span>Programme of interest</span><select value={programme} onChange={event => setProgramme(event.target.value)}>{PROGRAMMES.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="sodak-planner-field"><span>Student / cohort strength <small>Optional</small></span><input type="number" min="1" max="10000" inputMode="numeric" placeholder="e.g. 120" value={cohort} onChange={event => setCohort(event.target.value)} /></label>
          <label className="sodak-planner-field"><span>Preferred delivery</span><select value={delivery} onChange={event => setDelivery(event.target.value)}>{DELIVERY_MODES.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="sodak-planner-field"><span>Preferred timeframe <small>Optional</small></span><input type="text" placeholder="e.g. Semester break" value={timeframe} onChange={event => setTimeframe(event.target.value)} /></label>
        </div>
        <div className="sodak-planner-summary">
          <div className="sodak-planner-summary-top"><span>YOUR ENQUIRY SUMMARY</span><span className="sodak-planner-edit">Editable before sending</span></div>
          <div className="sodak-planner-summary-item"><small>PROGRAMME</small><strong>{programme}</strong></div>
          <div className="sodak-planner-summary-item"><small>COHORT STRENGTH</small><strong>{cohort.trim() || 'Not specified'}</strong></div>
          <div className="sodak-planner-summary-item"><small>DELIVERY</small><strong>{delivery}</strong></div>
          <div className="sodak-planner-summary-item"><small>TIMEFRAME</small><strong>{timeframe.trim() || 'To be discussed'}</strong></div>
          <Link href={enquiryHref} className="sodak-button sodak-button-primary sodak-planner-submit">Continue to enquiry <span className="sodak-arrow">↗</span></Link>
          <p className="sodak-planner-note">This creates an enquiry summary only. Programme availability, schedule and delivery details are confirmed with the SODAK team.</p>
        </div>
      </div>
    </section>
  )
}
