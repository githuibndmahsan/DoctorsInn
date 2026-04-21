import { Link } from 'react-router-dom'
import ThemeSwitcher from './ThemeSwitcher.jsx'

export default function Navbar() {
  return (
    <nav className="glass" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      height: '70px', display: 'flex', alignItems: 'center',
      backgroundColor: 'lightblue', color: '#0f172a',
    }}>
      <div className="container flex justify-between items-center">
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>+</div>
          DoctorsIn
        </Link>

        <div className="flex gap-8 items-center">
          <Link to="/doctors" style={{ fontWeight: '500' }}>Find Doctors</Link>
          <Link to="/doctors?q=hospital" style={{ fontWeight: '500' }}>Hospitals</Link>
          <Link to="/doctors?q=lab" style={{ fontWeight: '500' }}>Lab Tests</Link>
          <Link to="/contact" style={{ fontWeight: '500' }}>Contact</Link>
          <Link to="/admin" style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Admin</Link>
        </div>

        <div className="flex gap-4 items-center">
          <ThemeSwitcher />
          <a href="#" className="btn btn-outline">Login</a>
          <a href="#" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Book Now</a>
        </div>
      </div>
    </nav>
  )
}
