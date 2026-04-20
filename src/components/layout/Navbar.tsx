import Link from 'next/link';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar() {
  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'lightblue', /* Light blue background as requested */
      color: '#0f172a',
    }}>
      <div className="container flex justify-between items-center">
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            +
          </div>
          DoctorsIn
        </Link>
        
        <div className="flex gap-8 items-center">
          <Link href="/doctors" style={{ fontWeight: '500' }}>Find Doctors</Link>
          <Link href="/hospitals" style={{ fontWeight: '500' }}>Hospitals</Link>
          <Link href="/lab-tests" style={{ fontWeight: '500' }}>Lab Tests</Link>
          <Link href="/surgeries" style={{ fontWeight: '500' }}>Surgeries</Link>
          <Link href="/admin/doctors" style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Admin</Link>
        </div>

        <div className="flex gap-4 items-center">
          <ThemeSwitcher />
          <Link href="/login" className="btn btn-outline">Login</Link>
          <Link href="/register" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Book Now</Link>
        </div>
      </div>
    </nav>
  );
}
