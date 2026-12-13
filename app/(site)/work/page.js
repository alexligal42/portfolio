import WorkGrid from '@/components/WorkGrid'
import Picture from '@/components/Picture'
import { getProjects } from '@/lib/content'

export const revalidate = 60
export const metadata = { title: 'Work' }

export default async function WorkPage() {
  const projects = await getProjects()
  const covers = Object.fromEntries(
    projects.map((p) => [p.slug, <Picture key={p.slug} image={p.cover} label={p.title} ratio="4 / 3" sizes="(max-width: 1100px) 100vw, 50vw" />])
  )
  return (
    <div className="wrap">
      <section className="page-title">
        <p className="label">Index of projects</p>
        <h1>Work<span className="count">{String(projects.length).padStart(2, '0')}</span></h1>
      </section>
      <div style={{ paddingBottom: 'clamp(72px, 9vw, 140px)' }}>
        <WorkGrid projects={projects} covers={covers} />
      </div>
    </div>
  )
}
