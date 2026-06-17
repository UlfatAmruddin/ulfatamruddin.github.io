import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Arrow } from '../ui/Doodles.jsx'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className="about__word">
      {children}
    </motion.span>
  )
}

export default function About({ content }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.55'],
  })

  const words = content.about.split(' ')

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="about__tagrow">
        <span className="tag tag--red">01 / Hello</span>
        <Arrow className="about__arrow" />
      </div>

      <p className="about__text">
        {words.map((word, i) => {
          const start = i / words.length
          const end = start + 1 / words.length
          return (
            <Word key={i} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          )
        })}
      </p>
    </section>
  )
}
