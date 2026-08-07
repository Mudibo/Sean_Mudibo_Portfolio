import { Link, useLocation } from 'react-router-dom'

function Nav() {
  const location = useLocation()

  const isHome = location.pathname === '/'
  const isWork = location.pathname.startsWith('/work') || location.hash === '#work'
  const isBlog = location.pathname.startsWith('/blog')
  const isContact = location.hash === '#contact'

  return (
    <header className="site-nav-wrap">
      <nav className="site-nav" aria-label="Primary">
        <Link to="/" className="site-brand">
          Sean Mudibo
        </Link>
        <ul className="nav-links" role="list">
          <li>
            <Link to="/" className={isHome ? 'active' : ''}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/#work" className={isWork ? 'active' : ''}>
              My Work
            </Link>
          </li>
          <li>
            <Link to="/blog" className={isBlog ? 'active' : ''}>
              Blog
            </Link>
          </li>
          <li>
            <Link to="/#contact" className={isContact ? 'active' : ''}>
              Contact Me
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Nav
