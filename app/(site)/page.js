import Link from 'next/link'
import WorkIndex from '@/components/WorkIndex'
import Picture from '@/components/Picture'
import VinylPlayer from '@/components/VinylPlayer'
import HomeReveal from '@/components/HomeReveal'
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
    <div className="home-page">
      <HomeReveal />
      <section className="wrap hero">
        <div className="hero-topline">
          <p className="label">{settings.role}</p>
          <span className="hero-index">Independent practice <span>—</span> {settings.location}</span>
        </div>
        <h1><Statement text={settings.statement} word={settings.accentWord} /></h1>
        <VinylPlayer tracks={settings.tracks} />
        <div className="hero-foot">
          <p>{settings.intro}</p>
          <Link href="#work" className="hero-link"><span>Selected work</span><span aria-hidden="true">↓</span></Link>
        </div>
      </section>

      <section id="work" className="wrap section" data-home-reveal>
        <div className="section-head">
          <span className="section-heading">Selected work <span className="section-count">{String(featured.length).padStart(2, '0')}</span></span>
          <Link href="/work" className="link-line">All projects ({projects.length}) →</Link>
        </div>
        <WorkIndex projects={featured} covers={covers} />
      </section>

      <section className="wrap practice-note" data-home-reveal>
        <div className="practice-note-aside">
          <p className="label">A little about the practice</p>
          <span className="practice-note-mark" aria-hidden="true">AL<br />↗</span>
        </div>
        <div className="practice-note-copy">
          <h2>Good ideas<br /><span className="serif">deserve a clear shape.</span></h2>
          <p>{settings.about || settings.intro}</p>
          <Link href="/about" className="hero-link"><span>Get to know the practice</span><span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <Link href="/play" className="play-teaser" data-home-reveal>
        <div className="inner">
          <div>
            <p className="label">The studio after hours</p>
            <h2>Test your eye<br />for colour, shape<br />and type.</h2>
          </div>
          <span className="go">Play the games →</span>
        </div>
      </Link>

      {posts.length > 0 && (
        <section className="wrap section" data-home-reveal>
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
    </div>
  )
}
