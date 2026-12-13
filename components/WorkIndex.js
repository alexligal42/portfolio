'use client'
import Link from 'next/link'
import { useRef, useState } from 'react'

// The numbered list of projects. On hover, the project's cover follows the cursor.
// `covers` is a map of slug → ready-made <Picture> element, built on the server.
export default function WorkIndex({ projects, covers }) {
  const [active, setActive] = useState(null)
  const previewRef = useRef(null)

  const move = (e) => {
    const el = previewRef.current
    if (!el) return
    el.style.left = `${e.clientX}px`
    el.style.top = `${e.clientY}px`
  }

  return (
    <>
      <ol className="index" onMouseMove={move} onMouseLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} onMouseEnter={() => setActive(p.slug)} onFocus={() => setActive(null)}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span className="title">{p.title}</span>
              <span className="meta">{p.discipline}<br />{p.year}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={previewRef} className={`cursor-preview ${active ? 'show' : ''}`} aria-hidden="true">
        {active && covers[active]}
      </div>
    </>
  )
}
