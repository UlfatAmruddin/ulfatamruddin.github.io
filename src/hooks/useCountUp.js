import { useEffect, useRef, useState } from 'react'

export function useCountUp(target, { decimals = 0, duration = 1600 } = {}) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setValue(target)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true
        observer.disconnect()

        let startTime = null
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
        const step = (ts) => {
          if (startTime === null) startTime = ts
          const p = Math.min((ts - startTime) / duration, 1)
          setValue(target * easeOutCubic(p))
          if (p < 1) requestAnimationFrame(step)
          else setValue(target)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [target, duration])

  const display =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString()

  return [ref, display]
}
