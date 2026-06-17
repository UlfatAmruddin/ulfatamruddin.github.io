import { motion } from 'framer-motion'
import SectionHead from '../ui/SectionHead.jsx'

function ProjectCard({ project, index }) {
  const accent = project.accent || 'red'
  const inner = (
    <>
      <div className="proj__top">
        <span className="proj__num">0{index + 1}</span>
        {project.year && <span className="proj__year">{project.year}</span>}
      </div>
      <h3 className="proj__title">{project.title}</h3>
      <p className="proj__summary">{project.summary}</p>
      {project.tags?.length > 0 && (
        <ul className="proj__tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {project.link && <span className="proj__arrow" aria-hidden="true">↗</span>}
    </>
  )

  return (
    <motion.article
      className={`proj proj--${accent}`}
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 1 : -1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15, delay: index * 0.06 }}
      whileHover={{ rotate: 0, y: -6 }}
    >
      {project.link ? (
        <a href={project.link} target="_blank" rel="noreferrer">
          {inner}
        </a>
      ) : (
        inner
      )}
    </motion.article>
  )
}

export default function Projects({ content }) {
  if (!content.projects?.length) return null

  return (
    <section className="section projects" id="projects">
      <SectionHead accent="teal" tag="★ Projects" title={<>Things I've <em>built.</em></>} />
      <div className="proj__grid">
        {content.projects.map((p, i) => (
          <ProjectCard project={p} index={i} key={p.title + i} />
        ))}
      </div>
    </section>
  )
}
