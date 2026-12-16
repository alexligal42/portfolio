import { PortableText } from '@portabletext/react'
import Picture from '@/components/Picture'
import { getSettings } from '@/lib/content'

export const revalidate = 60
export const metadata = { title: 'About' }

export default async function AboutPage() {
  const s = await getSettings()
  const lists = [['Services', s.services], ['Selected clients', s.clients], ['Recognition', s.recognition]].filter(([, v]) => v?.length)
  return (
    <div className="wrap">
      <section className="page-title page-title-about">
        <p className="label">01 / About the practice</p>
        <h1>Meet<br /><span className="serif accent">{s.name}.</span></h1>
        <p className="page-deck">{s.role} <span aria-hidden="true">·</span> {s.location}</p>
      </section>
      <div className="about-grid">
        <div className="about-portrait">
          <Picture image={s.portrait} label="Your portrait" ratio="4 / 5" sizes="(max-width: 900px) 100vw, 50vw" />
          <span className="portrait-stamp">{s.location}</span>
        </div>
        <div className="about-copy">
          <p className="label">A note on how I see it</p>
          <div className="prose">
            {s.aboutLong?.length ? <PortableText value={s.aboutLong} /> : <p>{s.about}</p>}
          </div>
          <div className="lists">
            {lists.map(([title, items]) => (
              <div key={title}>
                <p className="label">{title}</p>
                <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
