'use client'

import { useEffect } from 'react'

export default function HomeReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-home-reveal]')
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })

    elements.forEach((element) => {
      element.classList.add('home-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}
