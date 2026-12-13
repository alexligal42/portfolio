// The black scrolling strip of disciplines on the home page.
export default function Marquee({ items = [] }) {
  if (!items.length) return null
  const row = items.flatMap((t, i) => [<span key={`t${i}`}>{t}</span>, <span key={`s${i}`} className="star" aria-hidden="true">✳</span>])
  return (
    <div className="marquee" aria-label={items.join(', ')}>
      <div className="marquee-track" aria-hidden="true">
        {row}{row}
      </div>
    </div>
  )
}
