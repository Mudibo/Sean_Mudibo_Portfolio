import { Link, useParams } from 'react-router-dom'
import { posts } from '../data/posts'

function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <section className="section">
        <div className="container page-wrap">
          <p>Post not found.</p>
          <Link to="/blog" className="inline-link" aria-label="Go to all posts">
            <svg className="inline-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m14.8 5.8-6.2 6.2 6.2 6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All posts
          </Link>
        </div>
      </section>
    )
  }

  return (
    <article className="section">
      <div className="container page-wrap">
        <Link to="/blog" className="inline-link" aria-label="Go to all posts">
          <svg className="inline-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m14.8 5.8-6.2 6.2 6.2 6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All posts
        </Link>
        <header className="entry-header">
          <h1 className="entry-title gradient-heading">{post.title}</h1>
          <p className="mono-text">{post.date}</p>
        </header>
        <div className="blog-content detail-card">{post.content}</div>
      </div>
    </article>
  )
}

export default BlogPost
