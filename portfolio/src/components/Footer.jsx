function IconLink({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
    </a>
  )
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">© {year} Sean Mudibo</p>
        <div className="footer-links" aria-label="Footer links">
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
          <IconLink href="mailto:you@example.com" label="Email Sean Mudibo">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3.5 6.8h17v10.4h-17z" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="m4.3 8 7.7 5.5L19.7 8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </IconLink>
        </div>
      </div>
    </footer>
  )
}

export default Footer
