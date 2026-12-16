import Link from 'next/link'
import { getPosts, formatDate } from '@/lib/content'

export const revalidate = 60
export const metadata = { title: 'Journal' }

export default async function JournalPage() {
  const posts = await getPosts()
  return (
    <div className="wrap">
      <section className="page-title page-title-journal">
        <p className="label">03 / Notes from the process</p>
        <h1>Journal<span className="count">{String(posts.length).padStart(2, '0')}</span></h1>
        <p className="page-deck">Ideas in progress, details worth keeping, and things I&rsquo;m learning.</p>
      </section>
      <ul className="posts">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/journal/${p.slug}`}>
              <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
              <div><h2>{p.title}</h2>{p.excerpt && <p>{p.excerpt}</p>}</div>
              <span className="tags">{(p.tags || []).join(', ')}</span>
            </Link>
          </li>
        ))}
        {posts.length === 0 && (
          <li className="posts-empty">
            <div><p className="label">Nothing pinned here yet</p><p className="empty-work-title">The next note is still taking shape.</p></div>
          </li>
        )}
      </ul>
    </div>
  )
}
