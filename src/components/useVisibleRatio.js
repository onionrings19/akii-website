import { useEffect, useRef, useState } from 'react'

export default function useVisibleRatio(ratio, rootMargin) {
  const anchor = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!anchor.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= ratio)
    }, { threshold: ratio, rootMargin })
    observer.observe(anchor.current)
    return () => observer.disconnect()
  }, [ratio, rootMargin])

  return [anchor, visible]
}
