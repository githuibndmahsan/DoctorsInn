import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: 'var(--surface)', 
      borderTop: '1px solid var(--border)',
      padding: '4rem 0 2rem',
      marginTop: '4rem'
    }}>
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                +
              </div>
              DoctorsIn
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              Your complete healthcare marketplace. Book appointments with top doctors, consult online, and manage your health seamlessly.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>For Patients</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link href="/doctors" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Search for Doctors</Link></li>
              <li><Link href="/hospitals" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Search for Hospitals</Link></li>
              <li><Link href="/lab-tests" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Book Lab Tests</Link></li>
              <li><Link href="/login" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Patient Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>For Doctors</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link href="/register" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Join as a Doctor</Link></li>
              <li><Link href="/admin" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Doctor Login</Link></li>
              <li><Link href="#" style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Clinic Software</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', marginBottom: '1.5rem' }}>Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}>
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              {/* YouTube */}
              <a href="https://youtube.com/@bloomonlineacadem" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}>
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}>
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                </svg>
              </a>
              {/* WhatsApp */}
              <a href="https://wa.me/923009623321" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div style={{ 
          borderTop: '1px solid var(--border)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          color: 'var(--muted)',
          fontSize: '0.875rem'
        }}>
          <p>© {new Date().getFullYear()} DoctorsIn. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" style={{ color: 'inherit' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'inherit' }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
