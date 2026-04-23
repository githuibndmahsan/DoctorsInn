import { useState } from 'react'
import Navbar from './Navbar.jsx'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock submission
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main>
      <Navbar />
      <div className="container page-shell contact-shell" style={{ maxWidth: '800px' }}>
        <h1 className="contact-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Contact Us</h1>
        <p style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--muted)' }}>
          Have a question or need assistance? Fill out the form below and our team will get back to you shortly.
        </p>

        <div className="glass contact-form-card" style={{ padding: '3rem', borderRadius: '1rem', backgroundColor: 'var(--surface)' }}>
          {submitted && (
            <div style={{ backgroundColor: 'var(--success)', color: 'white', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem', textAlign: 'center' }}>
              Your message has been sent successfully! We'll be in touch soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-2 gap-4">
              <div className="flex flex-col gap-2">
                <label style={{ fontWeight: '600', fontSize: '0.875rem' }}>Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--surface-low)', color: 'var(--foreground)' }}
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label style={{ fontWeight: '600', fontSize: '0.875rem' }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--surface-low)', color: 'var(--foreground)' }}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label style={{ fontWeight: '600', fontSize: '0.875rem' }}>Subject</label>
              <input 
                type="text" 
                required
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--surface-low)', color: 'var(--foreground)' }}
                placeholder="How can we help you?"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label style={{ fontWeight: '600', fontSize: '0.875rem' }}>Message</label>
              <textarea 
                required
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--surface-low)', color: 'var(--foreground)', resize: 'vertical' }}
                placeholder="Write your message here..."
              />
            </div>

            <button type="submit" className="btn btn-primary mt-4" style={{ padding: '1rem', fontSize: '1rem' }}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
