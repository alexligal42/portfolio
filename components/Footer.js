import Image from 'next/image'
import Link from 'next/link'
import Clock from './Clock'

export default function Footer({ settings }) {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="label">Have something in mind?</p>
        <p style={{ margin: '20px 0 0' }}>
          <a className="mail-big" href={`mailto:${settings.email}`}>{settings.email}</a>
        </p>
        <Link href="/" className="footer-logo" aria-label="Go to homepage">
          <Image src="/logo.svg" alt="" width={140} height={40} />
        </Link>
        <div className="footer-row" style={{ marginTop: 'clamp(56px, 7vw, 120px)' }}>
          <span>© {year} {settings.name} · {settings.location} <Clock timezone={settings.timezone} /></span>
          <nav aria-label="Social">
            {(settings.socials || []).map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
            <Link href="/studio">Alex Ligal</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
