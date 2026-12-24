'use client'

import { useState } from 'react'

type DemoTab = 'learn' | 'practice' | 'review'

const DEMOS: Record<DemoTab, {
  label: string
  filename: string
  description: string
  lines: { number: string; code: string; tone?: 'keyword' | 'string' | 'comment' | 'value' | 'plain' }[]
  status: string
  progress: number
  result: string
}> = {
  learn: {
    label: 'Learn',
    filename: 'learning_path.ts',
    description: 'Concepts have a clear place in the journey.',
    lines: [
      { number: '01', code: 'const learningPath = {', tone: 'keyword' },
      { number: '02', code: '  foundation: "understand",', tone: 'string' },
      { number: '03', code: '  concepts: ["core", "applied"],', tone: 'value' },
      { number: '04', code: '  mentorGuidance: true,', tone: 'plain' },
      { number: '05', code: '  next: "hands-on practice"', tone: 'string' },
      { number: '06', code: '}', tone: 'keyword' },
    ],
    status: 'Learning path mapped',
    progress: 42,
    result: 'Clear concepts, connected to the next step.',
  },
  practice: {
    label: 'Practise',
    filename: 'practice_session.ts',
    description: 'Learning becomes useful when it is applied.',
    lines: [
      { number: '01', code: 'const practice = {', tone: 'keyword' },
      { number: '02', code: '  task: "build a working feature",', tone: 'string' },
      { number: '03', code: '  tools: ["editor", "terminal"],', tone: 'value' },
      { number: '04', code: '  attempt: "implement",', tone: 'string' },
      { number: '05', code: '  feedback: "iterate and improve"', tone: 'comment' },
      { number: '06', code: '}', tone: 'keyword' },
    ],
    status: 'Practice cycle active',
    progress: 68,
    result: 'A concept turned into a working attempt.',
  },
  review: {
    label: 'Review',
    filename: 'readiness_review.ts',
    description: 'Progress is reflected on, not just completed.',
    lines: [
      { number: '01', code: 'const review = {', tone: 'keyword' },
      { number: '02', code: '  evidence: ["solution", "explanation"],', tone: 'value' },
      { number: '03', code: '  strengths: "documented",', tone: 'string' },
      { number: '04', code: '  gaps: "identified",', tone: 'string' },
      { number: '05', code: '  nextAction: "targeted improvement"', tone: 'comment' },
      { number: '06', code: '}', tone: 'keyword' },
    ],
    status: 'Review ready',
    progress: 86,
    result: 'Feedback that gives the next attempt direction.',
  },
}

export default function LearningWorkbench() {
  const [active, setActive] = useState<DemoTab>('learn')
  const demo = DEMOS[active]

  return (
    <div className="sodak-workbench">
      <div className="sodak-workbench-topbar">
        <div className="sodak-workbench-window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span className="sodak-workbench-context">SODAK / LEARNING WORKFLOW</span>
        <span className="sodak-workbench-state"><i /> EXAMPLE</span>
      </div>
      <div className="sodak-workbench-main">
        <div className="sodak-workbench-sidebar">
          <span className="sodak-workbench-sidebar-label">THE JOURNEY</span>
          {(['learn', 'practice', 'review'] as DemoTab[]).map((key, index) => (
            <button
              type="button"
              key={key}
              className={active === key ? 'is-active' : ''}
              onClick={() => setActive(key)}
              aria-pressed={active === key}
            >
              <span>0{index + 1}</span>{DEMOS[key].label}
              <i aria-hidden="true">↗</i>
            </button>
          ))}
          <div className="sodak-workbench-sidebar-foot">
            <span className="sodak-workbench-mini-mark" aria-hidden="true">S</span>
            <span><strong>SODAK</strong><small>Campus learning</small></span>
          </div>
        </div>
        <div className="sodak-workbench-editor">
          <div className="sodak-workbench-filebar">
            <span className="sodak-workbench-file-icon" aria-hidden="true">TS</span>
            <span>{demo.filename}</span>
            <span className="sodak-workbench-file-tag">TYPESCRIPT</span>
          </div>
          <div className="sodak-code-lines" aria-label={demo.label + ' illustrative code sample'}>
            {demo.lines.map(line => (
              <div className="sodak-code-line" key={active + '-' + line.number}>
                <span>{line.number}</span>
                <code className={'tone-' + (line.tone ?? 'plain')}>{line.code}</code>
              </div>
            ))}
            <div className="sodak-code-cursor" aria-hidden="true" />
          </div>
          <div className="sodak-workbench-status"><i /> {demo.status}<span>Illustrative workflow</span></div>
        </div>
      </div>
      <div className="sodak-workbench-output">
        <div className="sodak-workbench-output-heading">
          <span>PATHWAY PREVIEW</span>
          <span className="sodak-workbench-output-badge">SAMPLE VIEW</span>
        </div>
        <div className="sodak-workbench-output-copy">
          <div><strong>{demo.label} with intention.</strong><p>{demo.description}</p></div>
          <div className="sodak-workbench-progress" aria-label={demo.progress + '% illustrative pathway progress'}>
            <span style={{ width: demo.progress + '%' }} />
          </div>
        </div>
        <div className="sodak-workbench-output-result"><span aria-hidden="true">✓</span>{demo.result}</div>
      </div>
      <p className="sodak-workbench-disclaimer">An illustrative view of the SODAK learning approach—not a live student dashboard.</p>
    </div>
  )
}
