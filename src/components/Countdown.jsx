import { useEffect, useState } from 'react'
import { eventDate } from '../invitation.js'

const units = [['Days', 86400], ['Hours', 3600], ['Minutes', 60], ['Seconds', 1]]

function remainingSeconds() {
  return Math.max(0, Math.ceil((Date.parse(eventDate) - Date.now()) / 1000))
}

export default function Countdown() {
  const [seconds, setSeconds] = useState(remainingSeconds)

  useEffect(() => {
    if (remainingSeconds() === 0) return
    const timer = window.setInterval(() => {
      const remaining = remainingSeconds()
      setSeconds(remaining)
      if (remaining === 0) window.clearInterval(timer)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (seconds === 0) return <p className="event-day">The dedication day has arrived!</p>

  return (
    <dl className="countdown" aria-label="Time until the dedication">
      {units.map(([label, duration], index) => {
        const value = Math.floor(seconds / duration)
        const display = index === 0 ? value : value % (units[index - 1][1] / duration)
        return (
          <div key={label} className="countdown-unit">
            <dt>{label}</dt>
            <dd>{String(display).padStart(2, '0')}</dd>
          </div>
        )
      })}
    </dl>
  )
}
