import { motion } from 'framer-motion'
import SectionHead from '../ui/SectionHead.jsx'
import { reveal } from '../../lib/motion.js'

export default function Skills({ content }) {
  return (
    <section className="section skills" id="skills">
      <SectionHead accent="green" tag="04 / Toolkit" title={<>What I <em>work with.</em></>} />
      <div className="skills__grid">
        {content.skills.map((group, gi) => (
          <motion.div
            key={group.heading}
            className={`skillcard skillcard--${group.accent}`}
            {...reveal({ y: 36, stiffness: 100, damping: 15, delay: gi * 0.08 })}
          >
            <h3 className="skillcard__heading">{group.heading}</h3>
            <ul className="skillcard__items">
              {group.items.map((item, i) => (
                <motion.li
                  key={item}
                  className="chip"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.08 + i * 0.05, type: 'spring', stiffness: 200, damping: 14 }}
                  whileHover={{ y: -4, rotate: i % 2 ? 3 : -3 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
