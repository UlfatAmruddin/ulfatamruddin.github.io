import { motion } from 'framer-motion'
import { Star } from '../ui/Doodles.jsx'
import SectionHead from '../ui/SectionHead.jsx'
import { reveal } from '../../lib/motion.js'

function Card({ job, index }) {
  return (
    <div className="stack__item" style={{ '--i': index, zIndex: index + 1 }}>
      <motion.article className={`xp xp--${job.accent}`} {...reveal({ y: 60 })}>
        <div className="xp__head">
          <span className="xp__emoji" aria-hidden="true">{job.emoji}</span>
          <span className="xp__period">{job.period}</span>
          <span className="xp__index" aria-hidden="true">0{index + 1}</span>
        </div>
        <h3 className="xp__role">{job.role}</h3>
        <p className="xp__org">
          <Star className="xp__orgstar" /> {job.org}
        </p>
        <ul className="xp__points">
          {job.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </motion.article>
    </div>
  )
}

export default function Experience({ content }) {
  return (
    <section className="section experience" id="experience">
      <SectionHead
        accent="blue"
        tag="03 / Experience & leadership"
        title={<>Where I <em>show up.</em></>}
        hint="Keep scrolling, they stack. ↓"
      />
      <div className="stack">
        {content.experience.map((job, i) => (
          <Card job={job} index={i} key={job.role} />
        ))}
      </div>
    </section>
  )
}
