import { Link, useParams } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies'

function CaseStudyPage() {
  const { slug } = useParams()
  const study = caseStudies.find((item) => item.slug === slug)

  if (!study) {
    return (
      <section className="section">
        <div className="container page-wrap">
          <p>Case study not found.</p>
          <Link to="/#work" className="inline-link" aria-label="Go to all case studies">
            <svg className="inline-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m14.8 5.8-6.2 6.2 6.2 6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All Projects
          </Link>
        </div>
      </section>
    )
  }

  const accentClass = study.accent || 'purple'

  return (
    <article className="section">
      <div className="container page-wrap">
        <Link to="/#work" className="inline-link" aria-label="Go to all case studies">
          <svg className="inline-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m14.8 5.8-6.2 6.2 6.2 6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All Projects
        </Link>

        <header className={`entry-header detail-header ${accentClass}`}>
          <h1 className="entry-title">{study.title}</h1>
          <p className="mono-text">{study.year}</p>
          <ul className="tag-list" role="list" aria-label="Case study tags">
            {study.tags.map((tag) => (
              <li key={`${study.slug}-top-${tag}`} className={`tag ${accentClass}`}>
                {tag}
              </li>
            ))}
          </ul>
        </header>

        <section className="entry-section detail-card" aria-labelledby="problem-title">
          <h2 id="problem-title">The problem</h2>
          <p>{study.problem}</p>
        </section>

        <section className="entry-section detail-card" aria-labelledby="constraints-title">
          <h2 id="constraints-title">Key Requirements</h2>
          
          <ul>
            {study.requirements.map((requirement, index) => (
              <li key={`${study.slug}-requirement-${index}`}>{requirement}</li>
            ))}
          </ul>
        </section>

        <section className="entry-section detail-card" aria-labelledby="built-title">
          <h2 id="built-title">What I built</h2>
          <p>{study.whatIBuilt}</p>
        </section>

        <section className="entry-section detail-card" aria-labelledby="change-title">
          <h2 id="change-title">Link to Project</h2>
          <p>
            <a href={study.LinktoProject} target="_blank" rel="noopener noreferrer">
              {study.LinktoProject}
            </a>
          </p>
        </section>

        <ul className="tag-list" role="list" aria-label="Case study tags repeated">
          {study.tags.map((tag) => (
            <li key={`${study.slug}-bottom-${tag}`} className={`tag ${accentClass}`}>
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default CaseStudyPage
