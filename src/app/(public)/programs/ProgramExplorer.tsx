'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

type Programme = {
  code: string
  name: string
  category: string
  duration: string
  mode: string
  slug?: string
  title?: string
  summary?: string | null
  audience?: string | null
  outcomes: string[]
  custom?: boolean
}

const CATEGORIES = ['All programmes', 'Development', 'Data & AI', 'Cloud', 'Security', 'Custom'] as const

export default function ProgramExplorer({ programmes }: { programmes: Programme[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All programmes')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => programmes.filter(program => {
    const matchesCategory = category === 'All programmes' || program.category === category
    const term = query.trim().toLowerCase()
    const matchesSearch = !term || [program.name, program.summary, program.audience, ...program.outcomes].some(value => value?.toLowerCase().includes(term))
    return matchesCategory && matchesSearch
  }), [category, programmes, query])

  return (
    <div className="sodak-program-explorer">
      <div className="sodak-program-tools">
        <div className="sodak-program-filters" aria-label="Filter programmes by area">
          {CATEGORIES.map(item => <button type="button" key={item} className={category === item ? 'is-selected' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <label className="sodak-program-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.8"/><path d="m13.2 13.2 4.1 4.1"/></svg><span className="sr-only">Search programmes</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search programmes" /><kbd>⌕</kbd></label>
      </div>
      <div className="sodak-program-results" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'programme' : 'programmes'}</div>
      {filtered.length ? <div className="sodak-program-results-grid">
        {filtered.map((program, index) => <article className="sodak-program-result-card" key={program.code}>
          <div className="sodak-program-result-top"><span className="sodak-program-result-index">{String(index + 1).padStart(2, '0')}</span><span className="sodak-program-category">{program.category}</span></div>
          <h2>{program.title || program.name}</h2>
          <p>{program.summary || (program.custom ? 'Discuss a programme shaped around your institution’s requirements.' : 'Explore this SODAK training track and its programme details.')}</p>
          <div className="sodak-program-meta"><span><b>Duration</b>{program.duration || 'Discuss with SODAK'}</span><span><b>Delivery</b>{program.mode || 'To be discussed'}</span></div>
          {program.audience && <p className="sodak-program-audience">For: {program.audience}</p>}
          {program.outcomes.length > 0 && <ul className="sodak-program-outcomes">{program.outcomes.slice(0, 2).map(outcome => <li key={outcome}><span>✓</span>{outcome}</li>)}</ul>}
          <Link href={program.slug ? `/programs/${program.slug}` : '/contact'} className="sodak-program-details">{program.slug ? 'Explore programme' : 'Discuss this programme'} <span>↗</span></Link>
        </article>)}
      </div> : <div className="sodak-program-empty"><span>⌕</span><h2>No programmes found</h2><p>Try another search or clear the current filters.</p><button type="button" onClick={() => { setCategory('All programmes'); setQuery('') }}>Clear filters</button></div>}
    </div>
  )
}
