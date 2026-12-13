// Every page gets its content through these functions.
// If Sanity is connected they read from your admin panel, otherwise from lib/sample.js.
import { createClient } from 'next-sanity'
import { projectId, dataset, apiVersion, isSanityConfigured } from '@/sanity/env'
import { sampleSettings, sampleProjects, samplePosts } from './sample'

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null

async function query(groq, params = {}) {
  // Pages refresh every 60 seconds, so admin edits show up within a minute.
  return client.fetch(groq, params, { next: { revalidate: 60 } })
}

const projectFields = `title, "slug": slug.current, discipline, year, client, role, featured, cover, intro`

export async function getSettings() {
  if (!client) return sampleSettings
  const s = await query(`*[_type == "settings"][0]`)
  return { ...sampleSettings, ...(s || {}) }
}

export async function getProjects() {
  if (!client) return sampleProjects
  return (await query(`*[_type == "project"] | order(orderRank asc) { ${projectFields} }`)) || []
}

export async function getProject(slug) {
  if (!client) return sampleProjects.find((p) => p.slug === slug) || null
  return query(`*[_type == "project" && slug.current == $slug][0] { ${projectFields}, gallery[]{ ..., video{ asset-> } } }`, { slug })
}

export async function getPosts() {
  if (!client) return samplePosts
  return (await query(`*[_type == "post"] | order(publishedAt desc) { title, "slug": slug.current, publishedAt, tags, excerpt, cover }`)) || []
}

export async function getPost(slug) {
  if (!client) return samplePosts.find((p) => p.slug === slug) || null
  return query(`*[_type == "post" && slug.current == $slug][0] { title, "slug": slug.current, publishedAt, tags, excerpt, cover, body }`, { slug })
}

export function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
