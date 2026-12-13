'use client'
import Link from 'next/link'
import { useState } from 'react'

// Work page grid with discipline filters. `covers` = slug → <Picture> built on the server.
export default function WorkGrid({ projects, covers }) {
  const kinds = ['All', ...new Set(projects.map((p) => p.discipline).filter(Boolean))]
  const [kind, setKind] = useState('All')
  const list = kind === 'All' ? projects : projects.filter((p) => p.discipline === kind)

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by discipline">
        {kinds.map((k) => (
          <button key={k} className="chip" aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="card">
            <div className="media">{covers[p.slug]}</div>
            <h3>{p.title}</h3>
            <p>{[p.discipline, p.year].filter(Boolean).join(' — ')}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
