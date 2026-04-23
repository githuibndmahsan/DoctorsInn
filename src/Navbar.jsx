import { Link, NavLink } from 'react-router-dom'
import ThemeSwitcher from './ThemeSwitcher.jsx'

export default function Navbar() {
  return (
    <nav className="navbar glass">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="navbar-brand-icon" style={{ backgroundColor: 'var(--primary)' }}>+</div>
          DoctorsInn
        </Link>

        <div className="navbar-links">
          <NavLink to="/doctors" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>Find Doctors</NavLink>
          <Link to="/doctors?q=hospital" className="navbar-link">Hospitals</Link>
          <Link to="/doctors?q=lab" className="navbar-link">Lab Tests</Link>
          <NavLink to="/contact" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
          <NavLink to="/admin" className={({ isActive }) => `navbar-link admin ${isActive ? 'active' : ''}`}>Admin</NavLink>
        </div>

        <div className="navbar-actions">
          <ThemeSwitcher />
          <a href="#" className="btn btn-outline navbar-login">Login</a>
          <a href="#" className="btn btn-primary navbar-cta">Book Now</a>
        </div>
      </div>
    </nav>
  )
}
