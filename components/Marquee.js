import Image from 'next/image'

// The black scrolling strip of disciplines on the home page.
export default function Marquee({ items = [] }) {
  if (!items.length) return null
  const row = items.flatMap((item, i) => [
    <span key={`item-${i}`}>{item}</span>,
    <span key={`marker-${i}`} className="marquee-monogram" aria-hidden="true">
      <Image src="/monogram.svg" alt="" width={18} height={18} />
    </span>,
  ])
  return (
    <div className="marquee" aria-label={items.join(', ')}>
      <div className="marquee-track" aria-hidden="true">
        {row}{row}
      </div>
    </div>
  )
}
