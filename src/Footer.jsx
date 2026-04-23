import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer" style={{
      backgroundColor: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '4rem 0 2rem',
      marginTop: '4rem',
    }}>
      <div className="container">
        <div className="grid grid-4 footer-grid" style={{ marginBottom: '3rem' }}>
          {/* Brand */}
          <div>
            <div className="footer-brand" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>+</div>
              DoctorsInn
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: '1.6' }}>
              State-of-the-art healthcare facility providing exceptional medical services in Muzaffargarh.
            </p>
          </div>

          {/* For Patients */}
          <div>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>For Patients</h4>
            <ul className="footer-links" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/doctors" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Search for Doctors</Link></li>
              <li><a href="#" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Search for Hospitals</a></li>
              <li><a href="#" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Book Lab Tests</a></li>
              <li><a href="#" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Patient Login</a></li>
            </ul>
          </div>

          {/* For Doctors */}
          <div>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>For Doctors</h4>
            <ul className="footer-links" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Join as a Doctor</a></li>
              <li><Link to="/admin" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Doctor Login</Link></li>
              <li><a href="#" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Clinic Software</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>Connect With Us</h4>
            <div className="flex gap-4">
              {[
                { label: 'Facebook', href: 'https://facebook.com', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                { label: 'Instagram', href: 'https://instagram.com', path: null, isInsta: true },
                { label: 'YouTube', href: 'https://youtube.com', path: null, isYt: true },
                { label: 'WhatsApp', href: 'https://wa.me/923009623321', path: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.63 12 19.79 19.79 0 0 1 1.56 3.41 2 2 0 0 1 3.54 1.42h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' },
              ].map(({ label, href, path, isInsta, isYt }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer', transition: 'opacity 0.2s' }}>
                    {isInsta && <>
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </>}
                    {isYt && <>
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33A29 29 0 0 0 22.54 6.42z" />
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                    </>}
                    {path && <path d={path} />}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom" style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--muted)', fontSize: '0.875rem' }}>
          <p>© {new Date().getFullYear()} DoctorsInn. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" style={{ color: 'inherit' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
