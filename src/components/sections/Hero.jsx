import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useMagnetic } from '../../hooks/useMagnetic.js'
import CircleBadge from '../ui/CircleBadge.jsx'
import Confetti from '../ui/Confetti.jsx'
import { Star, Spark, Blob, Squiggle } from '../ui/Doodles.jsx'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 16 } },
}

function MagneticBtn({ href, className, children, ...rest }) {
  const mag = useMagnetic(0.3)
  return (
    <a href={href} className={`btn ${className}`} ref={mag.ref} onMouseMove={mag.onMouseMove} onMouseLeave={mag.onMouseLeave} {...rest}>
      {children}
    </a>
  )
}

export default function Hero({ content }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yslow = useTransform(scrollYProgress, [0, 1], [0, -90])
  const yfast = useTransform(scrollYProgress, [0, 1], [0, -200])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.span className="hero__shape hero__blob1" style={{ y: yslow }}><Blob /></motion.span>
      <motion.span className="hero__shape hero__blob2" style={{ y: yfast }}><Blob /></motion.span>
      <motion.span className="hero__shape hero__star1" style={{ y: yfast, rotate: rot }}><Star /></motion.span>
      <motion.span className="hero__shape hero__spark1" style={{ y: yslow }}><Spark /></motion.span>
      <motion.span className="hero__shape hero__spark2" style={{ y: yfast }}><Spark /></motion.span>

      <div className="hero__badgewrap">
        <CircleBadge />
      </div>

      <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
        <motion.p className="hero__pill" variants={item}>
          <span className="hero__wave" aria-hidden="true">👋</span>
          Open to junior software developer roles
        </motion.p>

        <h1 className="hero__name">
          <motion.span className="hero__first" variants={item}>{content.firstName}</motion.span>
          <motion.span className="hero__last" variants={item}>
            {content.lastName}
            <Squiggle className="hero__underline" />
          </motion.span>
        </h1>

        <motion.div className="hero__meta" variants={item}>
          <span className="hero__role">{content.role}</span>
        </motion.div>

        <motion.p className="hero__tagline" variants={item}>{content.tagline}</motion.p>

        <motion.div className="hero__actions" variants={item}>
          <MagneticBtn href="#experience" className="btn--solid">See what I've done</MagneticBtn>
          <Confetti>
            <MagneticBtn href="#contact" className="btn--outline">Say hi <span aria-hidden="true">🎉</span></MagneticBtn>
          </Confetti>
        </motion.div>
      </motion.div>

      <a className="hero__scroll" href="#about" aria-label="Scroll down">
        <span className="hero__scroll-dot" />
        scroll to explore
      </a>
    </section>
  )
}
