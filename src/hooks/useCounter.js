import { useState, useEffect, useRef } from 'react'

export default function useCounter(target, decimal = false, duration = 2000) {
  const [value, setValue] = useState(0)
  const started = useRef(false)
  const elemRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(eased * target)
          if (progress < 1) requestAnimationFrame(tick)
          else setValue(target)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })

    if (elemRef.current) observer.observe(elemRef.current)
    return () => observer.disconnect()
  }, [target, duration])

  return value
}
