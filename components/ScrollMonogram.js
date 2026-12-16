'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollMonogram() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const monogramRef = useRef(null)
  const visibleRef = useRef(false)

  useEffect(() => {
    if (pathname !== '/') {
      setVisible(false)
      return
    }

    let frame = 0
    const updatePosition = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const threshold = window.innerHeight
        const scrollY = window.scrollY
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        const scrollRange = Math.max(1, maxScroll - threshold)
        const progress = Math.max(0, Math.min(1, (scrollY - threshold) / scrollRange))
        const nextVisible = scrollY >= threshold
        if (nextVisible !== visibleRef.current) {
          visibleRef.current = nextVisible
          setVisible(nextVisible)
        }
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const parallaxY = reduceMotion ? 0 : -progress * window.innerHeight * .14
        const rotation = reduceMotion ? 0 : progress * 4
        monogramRef.current?.style.setProperty('--parallax-y', `${parallaxY}px`)
        monogramRef.current?.style.setProperty('--parallax-rotate', `${rotation}deg`)
        frame = 0
      })
    }

    updatePosition()
    window.addEventListener('scroll', updatePosition, { passive: true })
    window.addEventListener('resize', updatePosition)
    return () => {
      window.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname])

  if (pathname !== '/') return null

  return (
    <div
      ref={monogramRef}
      className={`home-scroll-monogram${visible ? ' is-visible' : ''}`}
      aria-hidden="true"
    />
  )
}
