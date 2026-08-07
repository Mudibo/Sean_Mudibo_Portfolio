import { useEffect, useState } from 'react'

const TOAST_DURATION_MS = 5000

function Contact() {
  const [status, setStatus] = useState('idle')
  const [toast, setToast] = useState(null)
  const isSending = status === 'sending'

  useEffect(() => {
    if (!toast) {
      return undefined
    }

    const timeout = setTimeout(() => {
      setToast(null)
    }, TOAST_DURATION_MS)

    return () => clearTimeout(timeout)
  }, [toast])

  const showToast = (type, message) => {
    setToast({ id: Date.now(), type, message })
  }

  const validateForm = (formData) => {
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!name) {
      return 'Please enter your name.'
    }

    if (name.length < 2) {
      return 'Name should be at least 2 characters.'
    }

    if (!email) {
      return 'Please enter your email.'
    }

    if (!emailPattern.test(email)) {
      return 'Please enter a valid email address.'
    }

    if (!message) {
      return 'Please enter a message.'
    }

    if (message.length < 10) {
      return 'Message should be at least 10 characters.'
    }

    return ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')

    const form = event.target
    const formData = new FormData(form)
    const validationError = validateForm(formData)

    if (validationError) {
      setStatus('idle')
      showToast('error', validationError)
      return
    }

    try {
      const response = await fetch('https://formspree.io/f/maewnvlg', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        setStatus('idle')
        form.reset()
        showToast('success', 'Message sent successfully. I will get back to you soon.')
      } else {
        setStatus('idle')
        showToast('error', 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('idle')
      showToast('error', 'Unable to send right now. Please try again later.')
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-card">
          <div className="contact-grid">
            <div>
              <div className="section-heading">
                <h2 id="contact-title" className="gradient-heading">Contact Me</h2>
              </div>
              <p className="contact-intro">
                Feel free to reach out to me for collaborations, questions, or just to say hello! I am always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              {/* TODO: Replace with your GitHub profile URL */}
              {/* TODO: Replace with your LinkedIn profile URL */}
              <div className="socials">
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
              </div>
            </div>

            <form onSubmit={handleSubmit} className="contact-form" noValidate aria-busy={isSending}>
              {/* TODO: Replace YOUR_FORM_ID in the fetch URL above with your Formspree form ID */}
              <div className="field-group">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" placeholder="Name" required disabled={isSending} />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" placeholder="Email" required disabled={isSending} />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Message"
                  required
                  disabled={isSending}
                />
              </div>

              <button type="submit" className="gradient-pill contact-submit" disabled={isSending}>
                {isSending ? (
                  'Sending...'
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d="M3.4 11.8 19.8 4.3a.5.5 0 0 1 .7.6l-4.8 14.8a.5.5 0 0 1-.9.1l-3.2-5.5-5.9-1.7a.5.5 0 0 1-.1-.8l8.1-6.4-9.8 5.2a.5.5 0 0 1-.5-.8Z" fill="currentColor" />
                    </svg>
                    Send
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      {toast && (
        <div
          key={toast.id}
          className={`toast toast-${toast.type}`}
          role={toast.type === 'error' ? 'alert' : 'status'}
          aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
        >
          {toast.message}
          <span className="toast-timer" aria-hidden="true" />
        </div>
      )}
    </section>
  )
}

export default Contact
