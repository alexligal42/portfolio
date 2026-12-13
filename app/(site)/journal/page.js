import Link from 'next/link'
import { getPosts, formatDate } from '@/lib/content'

export const revalidate = 60
export const metadata = { title: 'Journal' }

export default async function JournalPage() {
  const posts = await getPosts()
  return (
    <div className="wrap">
      <section className="page-title">
        <p className="label">Notes, process, things I&rsquo;m learning</p>
        <h1>Journal<span className="count">{String(posts.length).padStart(2, '0')}</span></h1>
      </section>
      <ul className="posts" style={{ marginBottom: 'clamp(72px, 9vw, 140px)' }}>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/journal/${p.slug}`}>
              <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
              <div><h2>{p.title}</h2>{p.excerpt && <p>{p.excerpt}</p>}</div>
              <span className="tags">{(p.tags || []).join(', ')}</span>
            </Link>
          </li>
        ))}
        {posts.length === 0 && <li style={{ padding: '32px 0', color: 'var(--muted)' }}>No posts yet.</li>}
      </ul>
    </div>
  )
}
