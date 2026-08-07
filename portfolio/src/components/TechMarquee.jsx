import { motion, useReducedMotion } from 'framer-motion'

const techs = [
  { name: 'React', className: 'devicon-react-original' },
  { name: 'Node.js', className: 'devicon-nodejs-plain' },
  { name: 'PostgreSQL', className: 'devicon-postgresql-plain' },
  { name: 'Pandas', className: 'devicon-pandas-plain' },
  { name: 'NumPy', className: 'devicon-numpy-plain' },
  { name: 'Matplotlib', className: 'devicon-matplotlib-plain' },
  // Devicon currently does not provide a seaborn glyph, so this uses a text fallback token.
  { name: 'Seaborn', className: '' },
  { name: 'JavaScript', className: 'devicon-javascript-plain' },
]

function TechMarquee() {
  const prefersReducedMotion = useReducedMotion()
  const loopItems = [...techs, ...techs]

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  }

  const itemVariants = prefersReducedMotion
    ? {
        hidden: { opacity: 0, y: 0 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: 'easeOut' },
        },
      }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: 'easeOut' },
        },
      }

  return (
    <section className="section" id="tech" aria-labelledby="tech-title">
      <div className="container">
        <h2 id="tech-title">Technologies</h2>
        <div className="marquee-wrap">
          <motion.div
            className={`marquee-track ${prefersReducedMotion ? 'reduced-motion' : ''}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            {loopItems.map((tech, index) => (
              <motion.div className="tech-pill" key={`${tech.name}-${index}`} variants={itemVariants}>
                {tech.className ? (
                  <i className={`${tech.className} colored tech-icon`} title={tech.name} aria-hidden="true" />
                ) : (
                  <span className="tech-icon tech-icon-fallback" aria-hidden="true" title={tech.name}>
                    Sb
                  </span>
                )}
                <span>{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default TechMarquee
