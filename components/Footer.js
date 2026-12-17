import Image from 'next/image'
import Link from 'next/link'
import { getPublicSocialLinks } from '@/lib/socials'
import Clock from './Clock'

export default function Footer({ settings }) {
  const year = new Date().getFullYear()
  const socialLinks = getPublicSocialLinks(settings.socials || [])

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-heading">
            <p className="label">A good place to start</p>
            <h2>Have a project<br /><span className="serif">in mind?</span></h2>
          </div>
          <div className="footer-contact">
            <p className="label">Tell me a little about it</p>
            <a className="footer-email" href={`mailto:${settings.email}`}>
              Send an email<span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="footer-base">
          <Link href="/" className="footer-logo" aria-label="Go to homepage">
            <Image src="/logo.svg" alt="" width={140} height={40} />
          </Link>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/journal">Journal</Link>
            <Link href="/play">Games</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="footer-meta">
            <nav className="footer-links" aria-label="Social links">
              {socialLinks.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
              ))}
            </nav>
            <div className="footer-credit">
              <span>© {year} {settings.name} · <span className="timezone-location">{settings.location}</span></span>
              <span className="footer-time">
                <span className="footer-time-label">Local time</span>
                <Clock timezone={settings.timezone} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
