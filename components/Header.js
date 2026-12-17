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
  { href: '/play', label: 'Games', className: 'nav-play' },
  { href: '/contact', label: 'Contact' },
]

const availabilityOptions = {
  open: { label: 'Open for good ideas', shortLabel: 'Open to work', className: 'open' },
  finishing: { label: 'On the final stretch · available for new work', shortLabel: 'Finishing up', className: 'finishing' },
  booked: { label: 'In deep work · on a project', shortLabel: 'On a project', className: 'booked' },
}

export default function Header({ settings }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('dark')
  const availability = availabilityOptions[settings.availabilityStatus]
    || (settings.available === false ? availabilityOptions.booked : availabilityOptions.open)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light') {
      document.documentElement.dataset.theme = savedTheme
      setTheme(savedTheme)
    }
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('portfolio-theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Go to homepage">
          <Image src="/logo.svg" alt={settings.name || 'Home'} width={140} height={40} preload />
        </Link>
        <div className="header-meta">
          <span className="header-location">
            <span className="timezone-location">{settings.location}</span>
            <span className="header-location-separator" aria-hidden="true">·</span>
            <Clock timezone={settings.timezone} />
          </span>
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
        <button
          type="button"
          className="theme-toggle"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-pressed={theme === 'light'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
