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
      <section className="page-title">
        <p className="label">About</p>
        <h1>Hello<span className="serif accent">.</span></h1>
      </section>
      <div className="about-grid">
        <Picture image={s.portrait} label="Your portrait" ratio="4 / 5" sizes="(max-width: 900px) 100vw, 50vw" />
        <div>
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
