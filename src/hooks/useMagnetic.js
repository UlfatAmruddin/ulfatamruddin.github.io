import { useRef } from 'react'

export function useMagnetic(strength = 0.4) {
  const ref = useRef(null)

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function onMove(e) {
    const node = ref.current
    if (!node || reduced) return
    const r = node.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    node.style.transform = `translate(${x}px, ${y}px)`
  }

  function onLeave() {
    const node = ref.current
    if (node) node.style.transform = 'translate(0, 0)'
  }

  return { ref, onMouseMove: onMove, onMouseLeave: onLeave }
}
