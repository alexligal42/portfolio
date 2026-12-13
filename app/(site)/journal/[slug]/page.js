import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import Picture from '@/components/Picture'
import { getPost, getPosts, formatDate } from '@/lib/content'

export const revalidate = 60

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = await getPost(slug)
  return p ? { title: p.title, description: p.excerpt } : {}
}

const components = {
  types: {
    image: ({ value }) => (
      <figure>
        <Picture image={value} label="Image" sizes="760px" />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ),
  },
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  return (
    <article className="wrap">
      <div className="article">
        <p className="label" style={{ paddingTop: 'clamp(56px, 8vw, 120px)' }}>
          <Link href="/journal">Journal</Link> / {formatDate(post.publishedAt)}
        </p>
        <h1>{post.title}</h1>
        {post.cover && <div style={{ marginBottom: 40 }}><Picture image={post.cover} sizes="760px" priority /></div>}
        <div className="prose"><PortableText value={post.body || []} components={components} /></div>
        <p style={{ marginTop: 64 }}><Link href="/journal" className="link-line">← All posts</Link></p>
      </div>
    </article>
  )
}
