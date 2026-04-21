import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'

const SPECIALTIES = [
  { name: 'General Physician', color: 'var(--primary-light)', stroke: 'var(--primary)', path: 'M22 12h-4l-3 9L9 3l-3 9H2' },
  { name: 'Dermatologist',    color: 'var(--secondary-light)', stroke: 'var(--secondary)', path: 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83' },
  { name: 'Gynecologist',     color: 'var(--accent-light)',    stroke: 'var(--accent)',    path: null, isGynae: true },
  { name: 'Cardiologist',     color: '#fee2e2',                stroke: '#ef4444',           path: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' },
  { name: 'Child Specialist', color: '#fef3c7',                stroke: '#f59e0b',           path: null, isChild: true },
  { name: 'Orthopedic Surgeon', color: '#f0f9ff',             stroke: '#3b82f6',           path: 'M14 2.8C16.8 2 20 3.2 21.2 6c1.2 2.8 0 6-2.8 7.2L8.5 16.5c-2.8 1.2-6 0-7.2-2.8-1.2-2.8 0-6 2.8-7.2L14 2.8z' },
  { name: 'Neurologist',       color: '#f5f3ff',               stroke: '#8b5cf6',           path: null, isNeuro: true },
  { name: 'Psychiatrist',      color: '#ecfdf5',               stroke: '#10b981',           path: null, isPsych: true },
]

const HOW_IT_WORKS = [
  { title: 'Search & Discover', desc: 'Find doctors by specialty, location, or hospital.', icon: '🔍', color: 'var(--primary-light)', step: '01' },
  { title: 'Book Appointment',  desc: 'Choose a time slot that works for you and book instantly.', icon: '📅', color: 'var(--secondary-light)', step: '02' },
  { title: 'Get Care',          desc: 'Consult online or visit the clinic for your checkup.', icon: '👨‍⚕️', color: 'var(--accent-light)', step: '03' },
]

const STATS = [
  { value: '30K+', label: 'Verified Doctors' },
  { value: '1M+',  label: 'Patients Served' },
  { value: '500+', label: 'Trust Hospitals' },
  { value: '4.8/5', label: 'Rating on Store' },
]

function SpecIcon({ spec }) {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={spec.stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {spec.path && <path d={spec.path} />}
      {spec.isGynae && <><circle cx="12" cy="8" r="5" /><path d="M12 13v9M9 18h6" /></>}
      {spec.isChild && <><circle cx="12" cy="8" r="4" /><path d="M5 22v-2a7 7 0 0 1 14 0v2" /></>}
      {spec.isNeuro && <><path d="M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0z" /><path d="M12 2v6M12 16v6M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M2 12h6M16 12h6M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24" /></>}
      {spec.isPsych && <><path d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z" /><path d="M12 12c-2.76 0-5 2.24-5 5h10c0-2.76-2.24-5-5-5z" /></>}
    </svg>
  )
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Specialties */}
      <section className="container">
        <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem' }}>Top Specialties</h2>
            <p>Consult with experts across various medical fields</p>
          </div>
          <Link to="/doctors" className="btn btn-outline">View All</Link>
        </div>

        <div className="grid grid-4">
          {SPECIALTIES.map(spec => (
            <Link key={spec.name} to={`/doctors?query=${encodeURIComponent(spec.name)}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)', textAlign: 'center', transition: 'all 0.3s ease', cursor: 'pointer', borderBottom: `4px solid ${spec.color}`, height: '100%' }}>
                <div style={{ marginBottom: '1.5rem', backgroundColor: spec.color, width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', margin: '0 auto 1.5rem' }}>
                  <SpecIcon spec={spec} />
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>{spec.name}</h3>
                <p style={{ fontSize: '0.875rem' }}>View Experts</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Hospitals & Labs */}
      <section className="container">
        <div className="grid grid-2">
          {[
            { tag: 'HOSPITALS', tagColor: 'var(--secondary)', tagBg: 'var(--secondary-light)', title: 'Find Top Hospitals', desc: 'Access world-class facilities and specialized care at our partner hospitals across the country.', btnColor: 'var(--secondary)' },
            { tag: 'LAB TESTS', tagColor: 'var(--accent)', tagBg: 'var(--accent-light)', title: 'Book Lab Tests at Home', desc: 'Get blood tests, MRI, and CT scans done from verified labs with home sample collection.', btnColor: 'var(--accent)' },
          ].map(card => (
            <div key={card.tag} className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius)', backgroundColor: 'var(--surface)' }}>
              <span style={{ backgroundColor: card.tagBg, color: card.tagColor, padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 'bold' }}>{card.tag}</span>
              <h2 style={{ fontSize: '1.75rem', marginTop: '1rem' }}>{card.title}</h2>
              <p style={{ margin: '1rem 0 2rem' }}>{card.desc}</p>
              <button className="btn btn-outline" style={{ color: card.btnColor, borderColor: card.btnColor }}>
                {card.tag === 'HOSPITALS' ? 'Search Hospitals' : 'Book Lab Test'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Online Consultation promo */}
      <section style={{ backgroundColor: 'var(--surface-low)', overflow: 'hidden' }}>
        <div className="container grid grid-2 items-center">
          <div>
            <h2 style={{ fontSize: '2.5rem' }}>Consult with a Doctor Online</h2>
            <p style={{ marginBottom: '2rem' }}>Skip the waiting room. Talk to a verified specialist from the comfort of your home. Available 24/7 via Video or Audio call.</p>
            <div className="flex gap-4">
              <button className="btn btn-primary">Start Consultation</button>
              <button className="btn btn-outline">How it Works</button>
            </div>
          </div>
          <div style={{ position: 'relative', height: '400px' }}>
            <div style={{ position: 'absolute', right: '-50px', top: '50px', width: '500px', height: '500px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)' }} />
            <div className="glass" style={{ position: 'absolute', top: '20px', right: '50px', width: '280px', height: '350px', borderRadius: '2rem', padding: '1rem' }}>
              <div style={{ height: '40px', backgroundColor: 'var(--border)', borderRadius: '1rem', marginBottom: '1rem', opacity: 0.2 }} />
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ height: '10px', backgroundColor: 'var(--border)', borderRadius: '1rem', width: '60%', marginBottom: '0.5rem', opacity: 0.2 }} />
                  <div style={{ height: '10px', backgroundColor: 'var(--border)', borderRadius: '1rem', width: '40%', opacity: 0.2 }} />
                </div>
              </div>
              <div style={{ height: '150px', backgroundColor: 'var(--border)', borderRadius: '1rem', opacity: 0.2 }} />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="container py-20">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem' }}>How it Works</h2>
          <p>Simple steps to get the best healthcare services</p>
        </div>
        <div className="grid grid-3">
          {HOW_IT_WORKS.map(item => (
            <div key={item.step} style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ fontSize: '3rem', backgroundColor: item.color, width: '100px', height: '100px', borderRadius: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', position: 'relative' }}>
                {item.icon}
                <span style={{ position: 'absolute', top: '-10px', right: '-10px', backgroundColor: 'var(--foreground)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>{item.step}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="container py-20">
        <div className="grid grid-4" style={{ textAlign: 'center' }}>
          {STATS.map(s => (
            <div key={s.label}>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
