import { motion } from 'framer-motion'
import { Star, Spark } from '../ui/Doodles.jsx'
import { reveal } from '../../lib/motion.js'

export default function Contact({ content }) {
  return (
    <footer className="section contact" id="contact">
      <motion.div className="contact__card" {...reveal({ y: 50, stiffness: 80 })}>
        <Star className="contact__deco contact__deco--1" />
        <Spark className="contact__deco contact__deco--2" />

        <span className="tag tag--red">06 / Say hello</span>
        <h2 className="contact__headline">
          Want to <em>work together?</em>
        </h2>
        <p className="contact__sub">
          Open to junior software developer roles, internships, and good problems to solve.
        </p>

        <span className="contact__email">{content.email}</span>

        <ul className="contact__links">
          {content.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </footer>
  )
}
