import ColorGame from '@/components/ColorGame'
import CreativeGames from '@/components/CreativeGames'
import { getSettings } from '@/lib/content'

export const metadata = { title: 'Games', description: 'Three small games about colour, shape and type.' }

export default async function PlayPage() {
  const s = await getSettings()
  return (
    <div className="wrap">
      <section className="page-title page-title-play">
        <p className="label">04 / The playroom <span className="play-count">01 — 03</span></p>
        <h1>Play<br /><span className="serif accent">with ideas.</span></h1>
        <p className="play-intro">Three little tests for your eye. No pressure, just good details.</p>
      </section>
      <section className="play-section" aria-labelledby="colour-recall-title">
        <div className="play-section-head">
          <span className="play-number">01</span>
          <div><h2 id="colour-recall-title">Colour recall</h2><p>Look, remember, rebuild.</p></div>
          <span className="play-tag">COLOUR</span>
        </div>
        <ColorGame ownerName={s.name} />
      </section>
      <CreativeGames />
    </div>
  )
}
