import { motion, useReducedMotion } from 'framer-motion'
import AboutMe from '../components/AboutMe'
import CaseStudyPreview from '../components/CaseStudyPreview'
import CertificationsTimeline from '../components/CertificationsTimeline'
import Contact from '../components/Contact'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import TechMarquee from '../components/TechMarquee'
import Timeline from '../components/Timeline'
import { caseStudies } from '../data/caseStudies'

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

const cardStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

function Home() {
  const prefersReducedMotion = useReducedMotion()

  const safeCardVariants = prefersReducedMotion
    ? {
        hidden: { opacity: 0, y: 0 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: 'easeOut' },
        },
      }
    : cardVariants

  return (
    <>
      <Hero />
      <Reveal>
        <AboutMe />
      </Reveal>
      <Reveal>
        <Timeline />
      </Reveal>
      <Reveal>
        <CertificationsTimeline />
      </Reveal>

      <Reveal>
        <section id="work" className="section" aria-labelledby="selected-work-title">
          <div className="container">
            <h2 id="selected-work-title">My Projects</h2>
            <motion.div
              className="case-grid"
              variants={cardStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {caseStudies.map((study) => (
                <motion.div key={study.slug} variants={safeCardVariants}>
                  <CaseStudyPreview study={study} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <TechMarquee />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </>
  )
}

export default Home
