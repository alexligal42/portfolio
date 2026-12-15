import Link from 'next/link'
import Marquee from '@/components/Marquee'
import WorkIndex from '@/components/WorkIndex'
import Picture from '@/components/Picture'
import { getSettings, getProjects, getPosts, formatDate } from '@/lib/content'

export const revalidate = 60

// Splits the statement so the accent word is set in italic serif + accent colour.
function Statement({ text = '', word }) {
  if (!word || !text.includes(word)) return text
  const [before, ...rest] = text.split(word)
  return <>{before}<span className="serif accent">{word}</span>{rest.join(word)}</>
}

export default async function Home() {
  const [settings, projects, posts] = await Promise.all([getSettings(), getProjects(), getPosts()])
  const featured = projects.filter((p) => p.featured !== false)
  const covers = Object.fromEntries(
    featured.map((p) => [p.slug, <Picture key={p.slug} image={p.cover} label={p.title} ratio="4 / 5" sizes="380px" />])
  )

  return (
    <>
      <section className="wrap hero">
        <div className="hero-topline">
          <p className="label">{settings.role}</p>
          <span className="hero-index">Independent practice <span>—</span> {settings.location}</span>
        </div>
        <div className="hero-orbit" aria-hidden="true"><span>✳</span></div>
        <h1><Statement text={settings.statement} word={settings.accentWord} /></h1>
        <div className="hero-foot">
          <p>{settings.intro}</p>
          <Link href="#work" className="hero-link"><span>Selected work</span><span aria-hidden="true">↓</span></Link>
        </div>
      </section>

      <Marquee items={settings.disciplines} />

      <section id="work" className="wrap section">
        <div className="section-head">
          <span>Selected work</span>
          <Link href="/work" className="link-line">All projects ({projects.length}) →</Link>
        </div>
        <WorkIndex projects={featured} covers={covers} />
      </section>

      <Link href="/play" className="play-teaser">
        <div className="inner">
          <div>
            <p className="label">A small break</p>
            <h2>Test your eye<br />for colour, shape<br />and type.</h2>
          </div>
          <span className="go">Play the games →</span>
        </div>
      </Link>

      {posts.length > 0 && (
        <section className="wrap section">
          <div className="section-head">
            <span>Journal</span>
            <Link href="/journal" className="link-line">All posts →</Link>
          </div>
          <ul className="posts" style={{ borderTop: 0 }}>
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}`}>
                  <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
                  <div><h2>{p.title}</h2>{p.excerpt && <p>{p.excerpt}</p>}</div>
                  <span className="tags">{(p.tags || []).join(', ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
