import '../globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OrbitCursor from '@/components/OrbitCursor'
import ScrollMonogram from '@/components/ScrollMonogram'
import SiteLoader from '@/components/SiteLoader'
import { getSettings } from '@/lib/content'

export async function generateMetadata() {
  const s = await getSettings()
  return {
    title: { default: s.name, template: `%s — ${s.name}` },
    description: s.intro,
  }
}

// Header + footer wrap every page of the website (not the admin).
export default async function SiteLayout({ children }) {
  const settings = await getSettings()
  return (
    <>
      <a href="#main" className="sr-only">Skip to content</a>
      <SiteLoader />
      <Header settings={settings} />
      <OrbitCursor />
      <ScrollMonogram />
      <main id="main">{children}</main>
      <Footer settings={settings} />
    </>
  )
}
