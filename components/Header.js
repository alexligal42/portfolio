'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Clock from './Clock'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/journal', label: 'Journal' },
  { href: '/play', label: 'Play', className: 'nav-play' },
  { href: '/contact', label: 'Contact' },
]

export default function Header({ settings }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">{settings.name}</Link>
        <div className="header-meta">
          <span>{settings.location} — <Clock timezone={settings.timezone} /></span>
          {settings.available && <span style={{ color: 'var(--ink)' }}><span className="dot" aria-hidden="true" />Open to projects</span>}
        </div>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="main-nav" aria-label="Main" className={`nav ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={l.className} aria-current={pathname.startsWith(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
