'use client'

import { useEffect, useRef } from 'react'

export default function OrbitCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointer.matches || reducedMotion.matches) return

    const cursor = cursorRef.current
    if (!cursor) return

    document.body.classList.add('has-orbit-cursor')

    function handlePointerMove(event) {
      if (event.pointerType && event.pointerType !== 'mouse') return

      cursor.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`)

      const target = event.target instanceof Element
        ? event.target.closest('a, button, [role="button"], [data-cursor]')
        : null
      const textControl = event.target instanceof Element
        && event.target.closest('input, textarea, select, [contenteditable="true"]')

      cursor.classList.toggle('is-interactive', Boolean(target) && !textControl)
      cursor.classList.toggle('is-hidden', Boolean(textControl))
      cursor.classList.add('is-visible')
    }

    function hideCursor() {
      cursor.classList.remove('is-visible')
    }

    function handleKeyDown() {
      hideCursor()
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('keydown', handleKeyDown)
    document.documentElement.addEventListener('pointerleave', hideCursor)
    window.addEventListener('blur', hideCursor)

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('keydown', handleKeyDown)
      document.documentElement.removeEventListener('pointerleave', hideCursor)
      window.removeEventListener('blur', hideCursor)
      document.body.classList.remove('has-orbit-cursor')
    }
  }, [])

  return (
    <div ref={cursorRef} className="orbit-cursor" aria-hidden="true">
      <span className="orbit-cursor-ring" />
      <span className="orbit-cursor-mark" />
    </div>
  )
}
