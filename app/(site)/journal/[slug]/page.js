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
        <header className="article-head">
          <p className="label"><Link href="/journal">Journal</Link> / Field note</p>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {(post.tags || []).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </header>
        {post.cover && <div className="article-cover"><Picture image={post.cover} sizes="(max-width: 900px) 100vw, 760px" priority /></div>}
        <div className="prose"><PortableText value={post.body || []} components={components} /></div>
        <p className="article-back"><Link href="/journal" className="link-line">← All notes</Link></p>
      </div>
    </article>
  )
}
