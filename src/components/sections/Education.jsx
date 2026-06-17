import { motion } from 'framer-motion'
import { Spark } from '../ui/Doodles.jsx'
import SectionHead from '../ui/SectionHead.jsx'
import { reveal } from '../../lib/motion.js'

export default function Education({ content }) {
  const edu = content.education
  if (!edu) return null

  return (
    <section className="section education" id="education">
      <SectionHead accent="yellow" tag="05 / Education" />
      <motion.div className="edu" {...reveal()}>
        <div className="edu__left">
          <Spark className="edu__spark" />
          <h3 className="edu__school">{edu.school}</h3>
          <p className="edu__credential">{edu.credential}</p>
          <p className="edu__date">{edu.date}</p>
          {edu.coursework?.length > 0 && (
            <ul className="edu__courses">
              {edu.coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="edu__right">
          <div className="edu__gpa">
            <span className="edu__gpa-num">{edu.gpa.split(' ')[0]}</span>
            <span className="edu__gpa-of">/ {edu.gpa.split('/')[1]}</span>
            <span className="edu__gpa-label">GPA</span>
          </div>
          {edu.honours && <span className="edu__honour">★ {edu.honours}</span>}
        </div>
      </motion.div>
    </section>
  )
}
