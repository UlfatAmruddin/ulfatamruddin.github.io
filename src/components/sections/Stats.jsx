import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useCountUp.js'
import SectionHead from '../ui/SectionHead.jsx'

function StatCard({ stat, index }) {
  const [ref, display] = useCountUp(stat.value, { decimals: stat.decimals ?? 0 })

  return (
    <motion.div
      className={`stat stat--${stat.accent}`}
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 1.5 : -1.5 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 110, damping: 14, delay: index * 0.06 }}
      whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
    >
      <span className="stat__emoji" aria-hidden="true">{stat.emoji}</span>
      <div className="stat__value" ref={ref}>
        {display}
        <span className="stat__suffix">{stat.suffix}</span>
      </div>
      <p className="stat__label">{stat.label}</p>
    </motion.div>
  )
}

export default function Stats({ content }) {
  return (
    <section className="section stats" id="stats">
      <SectionHead accent="pink" tag="02 / By the numbers" title={<>Wins worth <em>counting.</em></>} />
      <div className="stats__grid">
        {content.stats.map((stat, i) => (
          <StatCard stat={stat} index={i} key={stat.label} />
        ))}
      </div>
    </section>
  )
}
