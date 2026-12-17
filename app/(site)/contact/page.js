import { getSettings } from '@/lib/content'
import { getPublicSocialLinks } from '@/lib/socials'

export const revalidate = 60
export const metadata = { title: 'Contact' }

export default async function ContactPage() {
  const s = await getSettings()
  const socialLinks = getPublicSocialLinks(s.socials || [])
  const availability = s.availabilityStatus === 'finishing'
    ? { label: 'On the final stretch · available for new work', className: 'finishing' }
    : s.availabilityStatus === 'booked' || (!s.availabilityStatus && s.available === false)
      ? { label: 'In deep work · on a project', className: 'booked' }
      : { label: 'Open for good ideas', className: 'open' }

  return (
    <div className="wrap">
      <section className="page-title page-title-contact">
        <p className="label">05 / Contact</p>
        <h1>Let&rsquo;s<br /><span className="serif accent">talk.</span></h1>
        <p className="page-deck">A good project starts with a good conversation.</p>
      </section>
      <div className="contact-layout">
        <section className="contact-card">
          <div className={`contact-status ${availability.className}`}>
            <span className="dot" aria-hidden="true" />
            <span>{availability.label}</span>
          </div>
          <p className="contact-prompt">Tell me what you&rsquo;re making, what&rsquo;s tricky, or where you want to take it.</p>
          <a className="contact-email" href={`mailto:${s.email}`}>{s.email}<span aria-hidden="true">↗</span></a>
        </section>
        <div className="contact-details">
          <div><p className="label">Based in</p><p>{s.location}</p></div>
          <div>
            <p className="label">Elsewhere</p>
            <ul>
              {socialLinks.map((x) => <li key={x.url}><a className="link-line" href={x.url} target="_blank" rel="noreferrer">{x.label} ↗</a></li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
