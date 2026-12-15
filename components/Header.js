'use client'
import Image from 'next/image'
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

const availabilityOptions = {
  open: { label: 'Open to work', shortLabel: 'Open to work', className: 'open' },
  finishing: { label: 'Finishing a project · available now', shortLabel: 'Available now', className: 'finishing' },
  booked: { label: 'On a project', shortLabel: 'On a project', className: 'booked' },
}

export default function Header({ settings }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const availability = availabilityOptions[settings.availabilityStatus]
    || (settings.available === false ? availabilityOptions.booked : availabilityOptions.open)
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Go to homepage">
          <Image src="/logo.svg" alt={settings.name || 'Home'} width={140} height={40} preload />
        </Link>
        <div className="header-meta">
          <span className="header-location">{settings.location} — <Clock timezone={settings.timezone} /></span>
          <span className={`availability ${availability.className}`} aria-label={availability.label}>
            <span className="dot" aria-hidden="true" />
            <span className="availability-label">{availability.label}</span>
            <span className="availability-short" aria-hidden="true">{availability.shortLabel}</span>
          </span>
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
