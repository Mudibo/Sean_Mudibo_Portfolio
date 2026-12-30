import { motion, useReducedMotion } from 'framer-motion'
// TODO: replace src/assets/profile-photo.jpg with your actual photo
import profilePhoto from "../assets/profile-photo.jpeg"

function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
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
    <section className="hero-section section" aria-labelledby="hero-title">
      <motion.div
        className="container hero-layout"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="hero-copy">
          <motion.h1 id="hero-title" variants={itemVariants}>
            Hi, I'm Sean Mudibo
          </motion.h1>
          <motion.p className="hero-role gradient-heading" variants={itemVariants}>
            Full-Stack Developer & Machine Learning Engineer
          </motion.p>
          <motion.p className="hero-subtext" variants={itemVariants}>
            Passionate about building applications and leveraging machine learning to 
            solve real-world problems through clean, efficient, and user-focused solutions.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-actions">
            {/* TODO: Add your resume file to public/resume.pdf or update this link target */}
            <a className="gradient-pill" href="/resume.pdf" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 3v11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <path d="m7.5 10.5 4.5 4.5 4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 18.5h16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              Preview My CV
            </a>
            <div className="hero-socials" aria-label="Social links">
              <a href="https://github.com/Mudibo" target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.6.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 2.9.9.1-.6.4-1.1.7-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.6-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9 9 0 0 1 4.9 0c1.8-1.3 2.7-1 2.7-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.6 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5 3.9-1.3 6.8-5.1 6.8-9.6C22 6.6 17.5 2 12 2Z" fill="currentColor" />
                </svg>
              </a>
              <a href="https://linkedin.com/in/sean-mudibo-349112193/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M5.2 8.6a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Zm-1.6 2h3.1V20H3.6v-9.4Zm5.2 0h3v1.3h.1c.4-.8 1.4-1.6 2.8-1.6 3 0 3.5 2 3.5 4.6V20h-3.1v-4.5c0-1.1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V20H8.8v-9.4Z" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sean.mudibo@strathmore.edu&su=Portfolio%20Inquiry&body=Hi%20Sean%2C"
                target="_blank"
                rel="noreferrer"
                aria-label="Email Sean Mudibo"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M3.5 6.8h17v10.4h-17z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m4.3 8 7.7 5.5L19.7 8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-photo-wrap"
          variants={itemVariants}
        >
          <div className="hero-photo">
            <img src={profilePhoto} alt="Sean Mudibo" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
