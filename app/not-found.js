import './globals.css'
import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <p className="label">Error 404</p>
      <h1 style={{ fontSize: 'clamp(80px, 22vw, 360px)', lineHeight: .85, letterSpacing: '-0.07em', fontWeight: 500, margin: '20px 0 40px' }}>
        Lo<span className="serif accent">st</span>.
      </h1>
      <p style={{ fontSize: 20 }}>This page doesn&rsquo;t exist. <Link href="/" className="link-line">Go home</Link> or <Link href="/play" className="link-line">play a game</Link>.</p>
    </main>
  )
}
