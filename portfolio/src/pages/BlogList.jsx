import { Link } from 'react-router-dom'
import { posts } from '../data/posts'

function BlogList() {
  const sortedPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <section className="section" aria-labelledby="blog-list-title">
      <div className="container page-wrap">
        <h1 id="blog-list-title" className="entry-title gradient-text">My Blogs</h1>
        <div className="blog-list">
          {sortedPosts.map((post) => (
            <article key={post.slug} className="blog-list-item" aria-labelledby={`${post.slug}-title`}>
              <h2 id={`${post.slug}-title`}>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mono-text">{post.date}</p>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogList
