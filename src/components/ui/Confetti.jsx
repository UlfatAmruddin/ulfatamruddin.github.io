import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const COLORS = ['#ff4d5e', '#3b7dff', '#1fbf75', '#ffc42e', '#ff4da6', '#11b5c4']

export default function Confetti({ children, pieces = 26 }) {
  const [bursts, setBursts] = useState([])

  const fire = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const id = `${x}-${y}-${bursts.length}-${e.timeStamp}`
      const bits = Array.from({ length: pieces }, (_, i) => {
        const angle = (Math.PI * 2 * i) / pieces + (i % 3) * 0.3
        const dist = 60 + (i % 5) * 26
        return {
          i,
          color: COLORS[i % COLORS.length],
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 30,
          rot: (i % 2 ? 1 : -1) * (120 + i * 14),
          shape: i % 3 === 0 ? 'circle' : 'rect',
        }
      })
      setBursts((b) => [...b, { id, x, y, bits }])
      setTimeout(() => setBursts((b) => b.filter((bb) => bb.id !== id)), 1100)
    },
    [bursts.length, pieces],
  )

  return (
    <span className="confetti-wrap" onClick={fire}>
      {children}
      <AnimatePresence>
        {bursts.map((burst) => (
          <span key={burst.id} className="confetti-origin" style={{ left: burst.x, top: burst.y }}>
            {burst.bits.map((bit) => (
              <motion.span
                key={bit.i}
                className="confetti-bit"
                style={{
                  background: bit.color,
                  borderRadius: bit.shape === 'circle' ? '50%' : '2px',
                }}
                initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
                animate={{ x: bit.dx, y: bit.dy, opacity: 0, rotate: bit.rot, scale: 0.6 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </span>
        ))}
      </AnimatePresence>
    </span>
  )
}
