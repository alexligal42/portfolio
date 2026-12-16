// The admin dashboard lives here: yoursite.com/admin
import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'
import { isSanityConfigured } from '../../../sanity/env'

export const dynamic = 'force-static'
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div style={{ fontFamily: 'system-ui', padding: 48, maxWidth: 640, lineHeight: 1.6 }}>
        <h1>Admin isn&rsquo;t connected yet</h1>
        <p>Add your Sanity project ID to a file called <code>.env.local</code> (see <code>.env.local.example</code> and the README), then restart the site.</p>
      </div>
    )
  }
  return <NextStudio config={config} />
}
