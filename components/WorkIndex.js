import Link from 'next/link'

// `covers` is a map of slug → ready-made <Picture> element, built on the server.
export default function WorkIndex({ projects, covers }) {
  return (
    <>
      {projects.length ? (
        <ol className="index">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="index-card">
                <span className="index-media">
                  <span className="index-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="index-arrow" aria-hidden="true">↗</span>
                  {covers[p.slug]}
                </span>
                <span className="index-info">
                  <span className="title">{p.title}</span>
                  <span className="meta">{p.discipline}<span aria-hidden="true"> / </span>{p.year}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="empty-work">
          <div>
            <p className="label">The canvas is clear</p>
            <p className="empty-work-title">The next story starts here.</p>
          </div>
          <Link href="/admin" className="link-line">Add a project <span aria-hidden="true">↗</span></Link>
        </div>
      )}
    </>
  )
}
