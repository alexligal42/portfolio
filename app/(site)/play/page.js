import ColorGame from '@/components/ColorGame'
import { getSettings } from '@/lib/content'

export const metadata = { title: 'Play', description: 'How good is your eye for colour? A 60-second game.' }

export default async function PlayPage() {
  const s = await getSettings()
  return (
    <div className="wrap">
      <section className="page-title">
        <p className="label">Play — a 60-second break</p>
        <h1>Colour <span className="serif accent">recall</span></h1>
      </section>
      <ColorGame ownerName={s.name} />
    </div>
  )
}
