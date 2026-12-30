

import { Link } from 'react-router-dom'

function AboutMe() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <article className="about-card">
          <div className="about-content">
            <div className="section-heading">
              <h2 id="about-title" className="gradient-heading">Meet the Developer</h2>
            </div>
            <p>
              I'm Sean Mudibo, a full-stack developer and machine learning engineer
              from Strathmore University. I build end-to-end web applications and train predictive
              Artificial Intelligence (AI) models to help people make smarter decisions with thier data.{' '}
              <span className="about-cta-highlight">Have a business that needs a web presence, or an idea worth building together? You're in the right place.</span>
            </p>

            <div className="about-cta-actions">
              <Link to="/#contact" className="gradient-pill about-cta-button" aria-label="Contact Sean about your project">
                Get in touch
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="about-cta-arrow">
                  <path d="M5 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export default AboutMe
