'use client'
import { useEffect, useRef, useState } from 'react'

/*
  COLOUR RECALL — the game on /play
  A colour is shown for a few seconds. Then visitors rebuild it from memory
  with hue / saturation / brightness sliders. 5 rounds, 10 points each.
  Tweak the numbers below to make it easier or harder.
*/
const ROUNDS = 5
const MEMORIZE_SECONDS = 3

// ---- colour maths -------------------------------------------------------
function hsbToRgb(h, s, b) {
  s /= 100; b /= 100
  const k = (n) => (n + h / 60) % 6
  const f = (n) => b * (1 - s * Math.max(0, Math.min(k(n), 4 - k(n), 1)))
  return [f(5), f(3), f(1)].map((v) => Math.round(v * 255))
}
const css = ({ h, s, b }) => `rgb(${hsbToRgb(h, s, b).join(' ')})`
function toLab([r, g, b]) {
  const lin = (c) => { c /= 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92 }
  const [R, G, B] = [lin(r), lin(g), lin(b)]
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))]
}
function score(a, b) {
  const [l1, a1, b1] = toLab(hsbToRgb(a.h, a.s, a.b))
  const [l2, a2, b2] = toLab(hsbToRgb(b.h, b.s, b.b))
  const dE = Math.hypot(l1 - l2, a1 - a2, b1 - b2)
  return Math.max(0, Math.round((10 - dE / 6) * 10) / 10)
}
const isLight = ({ h, s, b }) => {
  const [r, g, bl] = hsbToRgb(h, s, b)
  return 0.299 * r + 0.587 * g + 0.114 * bl > 150
}
const randomColor = () => ({
  h: Math.floor(Math.random() * 360),
  s: 35 + Math.floor(Math.random() * 65),
  b: 35 + Math.floor(Math.random() * 65),
})
function verdict(total) {
  if (total >= 45) return 'Pantone in human form.'
  if (total >= 38) return 'Sharp eye. Hire this person.'
  if (total >= 28) return 'Not bad at all.'
  if (total >= 18) return 'Decent. Coffee might help.'
  return 'Colour is hard. Go again?'
}

// ---- component ----------------------------------------------------------
export default function ColorGame({ ownerName = 'the designer' }) {
  const [phase, setPhase] = useState('intro') // intro | memorize | guess | result | end
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState({ h: 18, s: 100, b: 100 })
  const [guess, setGuess] = useState({ h: 180, s: 50, b: 50 })
  const [scores, setScores] = useState([])
  const [count, setCount] = useState(MEMORIZE_SECONDS)
  const [best, setBest] = useState(null)
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    try { const b = localStorage.getItem('colour-recall-best'); if (b) setBest(Number(b)) } catch {}
    return () => clearInterval(timer.current)
  }, [])

  const total = Math.round(scores.reduce((a, b) => a + b, 0) * 10) / 10

  function startRound(n) {
    setRound(n)
    setTarget(randomColor())
    setGuess({ h: Math.floor(Math.random() * 360), s: 50, b: 50 })
    setCount(MEMORIZE_SECONDS)
    setPhase('memorize')
    clearInterval(timer.current)
    let left = MEMORIZE_SECONDS
    timer.current = setInterval(() => {
      left -= 1
      setCount(left)
      if (left <= 0) { clearInterval(timer.current); setPhase('guess') }
    }, 1000)
  }
  function start() { setScores([]); setCopied(false); startRound(0) }
  function submit() { setScores((s) => [...s, score(target, guess)]); setPhase('result') }
  function next() {
    if (round + 1 < ROUNDS) return startRound(round + 1)
    setPhase('end')
    try {
      if (best === null || total > best) { localStorage.setItem('colour-recall-best', String(total)); setBest(total) }
    } catch {}
  }
  async function share() {
    const text = `I scored ${total}/50 on ${ownerName}'s colour recall test. Beat me: ${window.location.href}`
    try { await navigator.clipboard.writeText(text); setCopied(true) } catch {}
  }

  const shown = phase === 'memorize' ? target : phase === 'intro' || phase === 'end' ? { h: 18, s: 100, b: 100 } : guess
  const fg = isLight(shown) ? '#0E0E0E' : '#F2F0EB'
  const last = scores[scores.length - 1]

  const tracks = {
    h: 'linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)',
    s: `linear-gradient(90deg, ${css({ ...guess, s: 0 })}, ${css({ ...guess, s: 100 })})`,
    b: `linear-gradient(90deg, #000, ${css({ ...guess, b: 100 })})`,
  }

  return (
    <div className="game">
      <div className="game-swatch" style={{ background: css(shown), color: fg }} aria-live="polite">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
          <span>{phase === 'intro' || phase === 'end' ? 'Colour recall' : `Round ${round + 1} / ${ROUNDS}`}</span>
          <span>{phase === 'memorize' ? 'Remember this' : phase === 'guess' ? 'Your version' : phase === 'result' ? 'Your version' : best !== null ? `Your best: ${best}` : ''}</span>
        </div>
        {phase === 'memorize' && <p className="game-big">{count}</p>}
        {phase === 'intro' && <p className="game-big">How good<br />is your eye?</p>}
        {phase === 'end' && <p className="game-big">{total}<span style={{ fontSize: '.35em' }}>/50</span></p>}
        {(phase === 'guess' || phase === 'result') && <span />}
        {phase === 'result' && <p className="game-big">{last}<span style={{ fontSize: '.35em' }}>/10</span></p>}
      </div>

      <div className="game-panel">
        <div className="rounds" aria-hidden="true">
          {Array.from({ length: ROUNDS }).map((_, i) => (
            <span key={i} className={i < scores.length ? 'done' : i === round && phase !== 'intro' && phase !== 'end' ? 'now' : ''} />
          ))}
        </div>

        {phase === 'intro' && (
          <>
            <p style={{ margin: 0, fontSize: 'clamp(20px, 2vw, 28px)', lineHeight: 1.3, letterSpacing: '-0.02em' }}>
              You&rsquo;ll see a colour for {MEMORIZE_SECONDS} seconds. Then rebuild it from memory. Five rounds, ten points each.
            </p>
            <div><button className="btn" onClick={start}>Start →</button></div>
          </>
        )}

        {phase === 'memorize' && <p style={{ margin: 0, fontSize: 24, letterSpacing: '-0.02em' }}>Look closely…</p>}

        {phase === 'guess' && (
          <>
            {[['h', 'Hue', 360, '°'], ['s', 'Saturation', 100, '%'], ['b', 'Brightness', 100, '%']].map(([k, label, max, unit]) => (
              <div className="slider" key={k} style={{ '--track': tracks[k] }}>
                <label htmlFor={`sl-${k}`}><span>{label}</span><span>{guess[k]}{unit}</span></label>
                <input id={`sl-${k}`} type="range" min="0" max={max} value={guess[k]}
                  onChange={(e) => setGuess({ ...guess, [k]: Number(e.target.value) })} />
              </div>
            ))}
            <div><button className="btn" onClick={submit}>Lock it in</button></div>
          </>
        )}

        {phase === 'result' && (
          <>
            <div className="compare">
              <div style={{ background: css(target), color: isLight(target) ? '#0E0E0E' : '#F2F0EB' }}>Original</div>
              <div style={{ background: css(guess), color: isLight(guess) ? '#0E0E0E' : '#F2F0EB' }}>Yours</div>
            </div>
            <div><button className="btn" onClick={next}>{round + 1 < ROUNDS ? 'Next round →' : 'See score →'}</button></div>
          </>
        )}

        {phase === 'end' && (
          <>
            <p style={{ margin: 0, fontSize: 'clamp(26px, 3vw, 44px)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>{verdict(total)}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button className="btn" onClick={start}>Play again</button>
              <button className="btn ghost" onClick={share}>{copied ? 'Copied ✓' : 'Copy my score'}</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
