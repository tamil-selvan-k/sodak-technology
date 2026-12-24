'use client'

import { useState } from 'react'

const PRINCIPLES = [
  {
    number: '01',
    title: 'Learn with people who build.',
    eyebrow: 'INDUSTRY PERSPECTIVE',
    backTitle: 'Context beyond the classroom.',
    detail: 'Working engineers bring practical context, current tools and the reasoning behind real technical decisions into the learning session.',
    icon: '↗',
  },
  {
    number: '02',
    title: 'Put every concept to work.',
    eyebrow: 'HANDS-ON PRACTICE',
    backTitle: 'Try it. Test it. Improve it.',
    detail: 'Guided exercises and practical tasks help students move from remembering a concept to applying it with confidence.',
    icon: '⌘',
  },
  {
    number: '03',
    title: 'Make progress visible.',
    eyebrow: 'STRUCTURED LEARNING',
    backTitle: 'A clearer view of what comes next.',
    detail: 'Learning paths and assessments create useful checkpoints for students, trainers and campus coordinators to review progress.',
    icon: '▤',
  },
  {
    number: '04',
    title: 'Fit the programme to campus.',
    eyebrow: 'INSTITUTION-FIRST',
    backTitle: 'Training shaped around the cohort.',
    detail: 'Programme planning considers the cohort, learning goals and academic calendar instead of asking the institution to fit a generic schedule.',
    icon: '⌂',
  },
]

export default function FlipPrinciples() {
  const [flipped, setFlipped] = useState<number | null>(null)

  return (
    <div className="sodak-flip-grid">
      {PRINCIPLES.map((item, index) => {
        const isFlipped = flipped === index
        return (
          <button
            type="button"
            className={'sodak-flip-card' + (isFlipped ? ' is-flipped' : '')}
            key={item.number}
            aria-label={item.title + (isFlipped ? ' Details shown. Activate to return.' : ' Activate to reveal details.')}
            aria-expanded={isFlipped}
            onClick={() => setFlipped(current => current === index ? null : index)}
          >
            <span className="sodak-flip-inner">
              <span className="sodak-flip-face sodak-flip-front" aria-hidden={isFlipped}>
                <span className="sodak-flip-top"><small>{item.eyebrow}</small><b>{item.number}</b></span>
                <span className="sodak-flip-icon" aria-hidden="true">{item.icon}</span>
                <strong>{item.title}</strong>
                <span className="sodak-flip-prompt">Explore the idea <i aria-hidden="true">↗</i></span>
              </span>
              <span className="sodak-flip-face sodak-flip-back" aria-hidden={!isFlipped}>
                <span className="sodak-flip-back-number">{item.number} / THE APPROACH</span>
                <strong>{item.backTitle}</strong>
                <span>{item.detail}</span>
                <span className="sodak-flip-prompt">Turn back <i aria-hidden="true">↶</i></span>
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
