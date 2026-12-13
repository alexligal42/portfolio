'use client'
import { useEffect, useState } from 'react'

// Live local time, e.g. "00:42:10"
export default function Clock({ timezone = 'Asia/Kathmandu' }) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => {
      try {
        setTime(new Date().toLocaleTimeString('en-GB', { timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' }))
      } catch { setTime('') }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timezone])
  return <span suppressHydrationWarning>{time}</span>
}
