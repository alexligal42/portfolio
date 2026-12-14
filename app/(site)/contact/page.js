import { getSettings } from '@/lib/content'

export const revalidate = 60
export const metadata = { title: 'Contact' }

export default async function ContactPage() {
  const s = await getSettings()
  const availabilityLabel = s.availabilityStatus === 'finishing'
    ? 'Finishing a project · available now'
    : s.availabilityStatus === 'booked' || (!s.availabilityStatus && s.available === false)
      ? 'Currently on a project'
      : 'Currently open to new projects'

  return (
    <div className="wrap">
      <section className="page-title">
        <p className="label">{availabilityLabel}</p>
        <h1>Let&rsquo;s <span className="serif accent">talk</span></h1>
      </section>
      <div className="about-grid">
        <p className="prose" style={{ margin: 0 }}>
          Tell me about your project, timeline and budget. I usually reply within two working days.
        </p>
        <div style={{ display: 'grid', gap: 32, alignContent: 'start', fontSize: 18 }}>
          <div><p className="label">Email</p><a className="link-line" href={`mailto:${s.email}`}>{s.email}</a></div>
          <div><p className="label">Based in</p><p style={{ margin: 0 }}>{s.location}</p></div>
          <div>
            <p className="label">Elsewhere</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, lineHeight: 1.9 }}>
              {(s.socials || []).map((x) => <li key={x.url}><a className="link-line" href={x.url} target="_blank" rel="noreferrer">{x.label} ↗</a></li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
