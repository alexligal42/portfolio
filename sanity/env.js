// Your Sanity project details come from the .env.local file.
// Until you add them, the site shows the sample content in lib/sample.js.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const apiVersion = '2025-01-01'
export const isSanityConfigured = Boolean(projectId)
