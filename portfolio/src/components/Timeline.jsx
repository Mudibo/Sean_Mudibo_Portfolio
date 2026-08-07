import { motion, useReducedMotion } from 'framer-motion'
import { timeline } from '../data/timeline'

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

function Timeline() {
  const prefersReducedMotion = useReducedMotion()

  const safeItemVariants = prefersReducedMotion
    ? {
        hidden: { opacity: 0, y: 0 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: 'easeOut' },
        },
      }
    : itemVariants

  return (
    <section className="section" id="timeline" aria-labelledby="timeline-title">
      <div className="container">
        <h2 id="timeline-title">Experience & Education</h2>
        <motion.ol
          className="timeline-list"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerVariants}
        >
          {timeline.map((entry) => (
            <motion.li key={`${entry.year}-${entry.title}`} variants={safeItemVariants} className="timeline-item">
              <span className={`timeline-dot ${entry.accent}`} aria-hidden="true" />
              <div className="timeline-content">
                <p className={`timeline-year ${entry.accent}`}>{entry.year}</p>
                <h3>{entry.title}</h3>
                <p>{entry.subtitle}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}

export default Timeline
