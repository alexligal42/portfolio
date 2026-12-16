// Tells search engines what to index. The admin panel is kept out.
export default function robots() {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/studio'] }] }
}
