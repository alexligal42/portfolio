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
      {projects.length ? (
        <>
          <div className="filters" role="group" aria-label="Filter by discipline">
            {kinds.map((k) => (
              <button key={k} className="chip" aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>
            ))}
          </div>
          <div className="grid">
            {list.map((p, i) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="card">
                <div className="media">
                  <span className="card-index">PROJECT / {String(i + 1).padStart(2, '0')}</span>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                  {covers[p.slug]}
                </div>
                <h3>{p.title}</h3>
                <p>{[p.discipline, p.year].filter(Boolean).join(' — ')}</p>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-work">
          <div>
            <p className="label">A fresh page</p>
            <p className="empty-work-title">Projects will take shape here.</p>
          </div>
          <Link href="/admin" className="link-line">Open the dashboard <span aria-hidden="true">↗</span></Link>
        </div>
      )}
    </>
  )
}
