'use client'

import { useState } from 'react'

const ROUNDS = 5
const SHAPES = [
  { glyph: '●', name: 'circle' },
  { glyph: '■', name: 'square' },
  { glyph: '▲', name: 'triangle' },
  { glyph: '◆', name: 'diamond' },
  { glyph: '★', name: 'star' },
]
const TYPE_SAMPLES = ['GOOD FORM', 'TYPE STUDY', 'MAKE SPACE', 'SLOW DOWN', 'SHAPE OF THINGS']
const TRACKING = [0.02, 0.06, 0.11, 0.17, 0.24]

function makeShapeRound(round) {
  const shapeIndex = Math.floor(Math.random() * SHAPES.length)
  const oddShape = (shapeIndex + 1 + Math.floor(Math.random() * (SHAPES.length - 1))) % SHAPES.length
  const total = round < 3 ? 9 : 16
  return {
    oddAt: Math.floor(Math.random() * total),
    total,
    common: SHAPES[shapeIndex],
    odd: SHAPES[oddShape],
  }
}

function makeTrackingOptions(target) {
  const options = [target]
  while (options.length < 4) {
    const option = TRACKING[Math.floor(Math.random() * TRACKING.length)]
    if (!options.includes(option)) options.push(option)
  }
  for (let index = options.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[options[index], options[other]] = [options[other], options[index]]
  }
  return options
}

function ShapeSpotter() {
  const [round, setRound] = useState(0)
  const [puzzle, setPuzzle] = useState(null)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')

  function start() {
    setRound(1)
    setScore(0)
    setFeedback('')
    setPuzzle(makeShapeRound(0))
  }

  function selectTile(index) {
    if (index !== puzzle.oddAt) {
      setFeedback('Not quite — look for the odd shape.')
      return
    }

    setScore((value) => value + 1)
    if (round === ROUNDS) {
      setRound(ROUNDS + 1)
      setFeedback('Perfect eye. You found them all.')
      return
    }

    setRound((value) => value + 1)
    setPuzzle(makeShapeRound(round))
    setFeedback('Nice catch.')
  }

  const complete = round > ROUNDS

  return (
    <article className="mini-game shape-game">
      <h3>One of these<br /><span className="game-highlight">isn&rsquo;t like the others.</span></h3>
      {!puzzle ? (
        <div className="mini-game-bottom">
          <p>Find the shape that breaks the pattern. It gets a little trickier as you go.</p>
          <button className="btn" onClick={start}>Find the odd one →</button>
        </div>
      ) : complete ? (
        <div className="mini-game-bottom">
          <p className="mini-feedback" aria-live="polite">{feedback} <strong>{score}/{ROUNDS}</strong></p>
          <button className="btn ghost" onClick={start}>Play again</button>
        </div>
      ) : (
        <div className="spotter-area">
          <div className="spotter-meta"><span>ROUND {String(round).padStart(2, '0')} / 05</span><span>{score} FOUND</span></div>
          <div className={`spotter-grid ${puzzle.total === 16 ? 'dense' : ''}`} style={{ '--columns': puzzle.total === 16 ? 4 : 3 }}>
            {Array.from({ length: puzzle.total }, (_, index) => {
              const shape = index === puzzle.oddAt ? puzzle.odd : puzzle.common
              return (
                <button
                  type="button"
                  className="spotter-tile"
                  key={index}
                  aria-label={`Tile ${index + 1}: ${shape.name}`}
                  onClick={() => selectTile(index)}
                >
                  {shape.glyph}
                </button>
              )
            })}
          </div>
          <p className="mini-feedback" aria-live="polite">{feedback || 'Tap the shape that feels out of place.'}</p>
        </div>
      )}
    </article>
  )
}

function TypeMatch() {
  const [round, setRound] = useState(0)
  const [options, setOptions] = useState([])
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [started, setStarted] = useState(false)
  const [complete, setComplete] = useState(false)

  function start() {
    setRound(0)
    setScore(0)
    setSelected(null)
    setOptions(makeTrackingOptions(TRACKING[0]))
    setStarted(true)
    setComplete(false)
  }

  function choose(value) {
    if (selected !== null) return
    setSelected(value)
    if (value === TRACKING[round]) setScore((current) => current + 1)
  }

  function next() {
    if (round === ROUNDS - 1) {
      setComplete(true)
      return
    }
    const nextRound = round + 1
    setRound(nextRound)
    setOptions(makeTrackingOptions(TRACKING[nextRound]))
    setSelected(null)
  }

  const sample = TYPE_SAMPLES[round]
  const isCorrect = selected === TRACKING[round]

  return (
    <article className="mini-game type-game">
      <h3>Find the right<br /><span className="game-highlight">amount of air.</span></h3>
      {!started ? (
        <div className="mini-game-bottom">
          <p>Match the letter spacing of the specimen. Five rounds, one right answer each.</p>
          <button className="btn" onClick={start}>Start the type test →</button>
        </div>
      ) : complete ? (
        <div className="mini-game-bottom">
          <p className="type-result">{score}<span>/{ROUNDS}</span></p>
          <p>{score === ROUNDS ? 'A very good eye for detail.' : 'Good kerning takes practice.'}</p>
          <button className="btn ghost" onClick={start}>Play again</button>
        </div>
      ) : (
        <div className="type-challenge">
          <div className="spotter-meta"><span>ROUND {String(round + 1).padStart(2, '0')} / 05</span><span>{score} MATCHED</span></div>
          <div className="type-specimen">
            <span className="play-tag">SPECIMEN</span>
            <p style={{ letterSpacing: `${TRACKING[round]}em` }}>{sample}</p>
          </div>
          <div className="type-options" role="group" aria-label="Choose the matching letter spacing">
            {options.map((value, index) => (
              <button
                type="button"
                key={`${value}-${index}`}
                className={`type-option ${selected === value ? (isCorrect ? 'correct' : 'incorrect') : ''}`}
                style={{ letterSpacing: `${value}em` }}
                aria-label={`Option ${index + 1}, letter spacing ${value.toFixed(2)} em`}
                aria-pressed={selected === value}
                disabled={selected !== null}
                onClick={() => choose(value)}
              >
                {sample}
              </button>
            ))}
          </div>
          {selected !== null && (
            <div className="type-feedback">
              <p className="mini-feedback" aria-live="polite">{isCorrect ? 'Exactly right.' : 'Not quite — compare the spacing again.'}</p>
              <button className="btn ghost" onClick={next}>{round === ROUNDS - 1 ? 'See score →' : 'Next specimen →'}</button>
            </div>
          )}
        </div>
      )}
    </article>
  )
}

export default function CreativeGames() {
  return (
    <>
      <section className="play-section" aria-labelledby="shape-spotter-title">
        <div className="play-section-head">
          <span className="play-number">02</span>
          <div><h2 id="shape-spotter-title">Shape spotter</h2><p>Look for the one detail out of place.</p></div>
          <span className="play-tag">FORM / FOCUS</span>
        </div>
        <ShapeSpotter />
      </section>
      <section className="play-section" aria-labelledby="type-match-title">
        <div className="play-section-head">
          <span className="play-number">03</span>
          <div><h2 id="type-match-title">Type match</h2><p>Match the spacing. Trust your eye.</p></div>
          <span className="play-tag">TYPE / RHYTHM</span>
        </div>
        <TypeMatch />
      </section>
    </>
  )
}
