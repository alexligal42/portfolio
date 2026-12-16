'use client'
import { useEffect, useState } from 'react'

// Live local time, e.g. "00:42:10"
export default function Clock({ timezone = 'Asia/Kathmandu' }) {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      try {
        setTime(now.toLocaleTimeString('en-GB', { timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' }))
        setDate(now.toLocaleDateString('en-GB', { timeZone: timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))
      } catch {
        setTime('')
        setDate('')
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timezone])
  return (
    <time
      className="timezone-clock"
      aria-label={date ? `Local time in ${timezone}; ${date}` : `Local time in ${timezone}`}
      data-date={date ? `Today: ${date}` : ''}
      tabIndex={0}
      suppressHydrationWarning
    >
      {time}
    </time>
  )
}
