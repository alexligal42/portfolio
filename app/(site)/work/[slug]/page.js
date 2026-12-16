import Link from 'next/link'
import { notFound } from 'next/navigation'
import Picture from '@/components/Picture'
import { getProject, getProjects } from '@/lib/content'

export const revalidate = 60

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = await getProject(slug)
  return p ? { title: p.title, description: p.intro } : {}
}

// Renders one case-study block from the admin panel.
function Block({ block }) {
  switch (block._type) {
    case 'fullImage':
      return (
        <figure>
          <Picture image={block.image} label="Full-width image" ratio="16 / 9" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    case 'imagePair':
      return (
        <div className="pair">
          <Picture image={block.left} label="Left image" ratio="4 / 5" sizes="(max-width: 800px) 100vw, 50vw" />
          <Picture image={block.right} label="Right image" ratio="4 / 5" sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      )
    case 'textBlock':
      return (
        <div className="text-block">
          <h2>{block.heading}</h2>
          <p>{block.body}</p>
        </div>
      )
    case 'videoBlock':
      return block.video?.asset?.url ? (
        <figure>
          <video src={block.video.asset.url} autoPlay muted loop playsInline />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      ) : null
    default:
      return null
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const [project, all] = await Promise.all([getProject(slug), getProjects()])
  if (!project) notFound()

  const i = all.findIndex((p) => p.slug === slug)
  const next = all[(i + 1) % all.length]
  const facts = [['Client', project.client], ['Role', project.role], ['Discipline', project.discipline], ['Year', project.year]].filter(([, v]) => v)

  return (
    <article className="wrap project-page">
      <header className="project-head">
        <p className="label"><Link href="/work">Work</Link> / Project {String(i + 1).padStart(2, '0')}</p>
        <h1>{project.title}</h1>
      </header>
      <dl className="facts">
        {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      {project.intro && <p className="project-intro">{project.intro}</p>}
      <div className="blocks">
        <div className="project-cover"><Picture image={project.cover} label="Cover image" ratio="16 / 9" priority /></div>
        {(project.gallery || []).map((b) => <Block key={b._key} block={b} />)}
      </div>
      {next && next.slug !== slug && (
        <Link href={`/work/${next.slug}`} className="next-project">
          <span className="label">Next project</span>
          <span className="big">{next.title} →</span>
        </Link>
      )}
    </article>
  )
}
