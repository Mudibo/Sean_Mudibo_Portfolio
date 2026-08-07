import { Link } from 'react-router-dom'

function CaseStudyPreview({ study }) {
  return (
    <article className={`card case-card ${study.accent || 'purple'}`} aria-labelledby={`${study.slug}-title`}>
      <div className="card-header">
        <h3 id={`${study.slug}-title`} className="card-title">
          <Link to={`/work/${study.slug}`}>{study.title}</Link>
        </h3>
        <p className="mono-text">{study.year}</p>
      </div>
      <p className="card-one-liner">{study.oneLiner}</p>
      <ul className="tag-list" role="list" aria-label={`${study.title} tags`}>
        {study.tags.map((tag) => (
          <li key={`${study.slug}-${tag}`} className={`tag ${study.accent || 'purple'}`}>
            {tag}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default CaseStudyPreview
