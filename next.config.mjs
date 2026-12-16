/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== 'production'

// ---------------------------------------------------------------------------
// SECURITY HEADERS
// Sent with every response. They tell browsers to block common attacks:
// clickjacking, content sniffing, mixed content, loading scripts from strangers.
// If you add a new outside service (analytics, video embeds…), add its domain
// to the matching line of the Content-Security-Policy below.
// ---------------------------------------------------------------------------
const sanity = 'https://*.sanity.io https://*.apicdn.sanity.io wss://*.sanity.io'

const siteCSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "media-src 'self' https://cdn.sanity.io",
  `connect-src 'self' ${sanity}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "upgrade-insecure-requests",
].join('; ')

// The admin panel needs a little more freedom to run (it's an app made by Sanity).
const studioCSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://core.sanity-cdn.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com https://design-system-static.sanity.io",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https://cdn.sanity.io",
  `connect-src 'self' ${sanity} https://*.sanity.studio`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join('; ')

const common = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
]

const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  poweredByHeader: false, // don't advertise which framework runs the site
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async redirects() {
    return [
      { source: '/studio', destination: '/admin', permanent: true },
      { source: '/studio/:path*', destination: '/admin/:path*', permanent: true },
    ]
  },
  async headers() {
    return [
      { source: '/((?!admin).*)', headers: [...common, { key: 'Content-Security-Policy', value: siteCSP }] },
      {
        source: '/admin/:path*',
        headers: [...common, { key: 'Content-Security-Policy', value: studioCSP }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      { source: '/admin', headers: [...common, { key: 'Content-Security-Policy', value: studioCSP }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ]
  },
}

export default nextConfig
