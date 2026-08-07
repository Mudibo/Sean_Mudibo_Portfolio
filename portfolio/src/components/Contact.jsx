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
                <a href="https://github.com/YOUR_HANDLE" target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href="https://linkedin.com/in/YOUR_HANDLE" target="_blank" rel="noreferrer">
                  LinkedIn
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
