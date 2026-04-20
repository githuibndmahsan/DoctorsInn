import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '280px', 
        backgroundColor: 'var(--surface-low)', 
        borderRight: '1px solid var(--border)',
        padding: '2rem',
        position: 'fixed',
        height: '100vh'
      }}>
        <div style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', fontWeight: 'bold' }}>DoctorsIn Admin</h2>
        </div>
        
        <nav className="flex flex-column gap-2">
          <Link href="/admin" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', textDecoration: 'none', color: 'var(--foreground)', opacity: 0.8 }}>Dashboard</Link>
          <Link href="/admin/doctors" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', textDecoration: 'none', color: 'var(--primary)', backgroundColor: 'var(--primary-light)', fontWeight: 'bold' }}>Manage Doctors</Link>
          <Link href="/admin/appointments" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', textDecoration: 'none', color: 'var(--foreground)', opacity: 0.8 }}>Appointments</Link>
          <Link href="/admin/hospitals" style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', textDecoration: 'none', color: 'var(--foreground)', opacity: 0.8 }}>Hospitals</Link>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border)', position: 'absolute', bottom: '2rem', width: '216px' }}>
           <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.875rem' }}>← Back to Website</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ marginLeft: '280px', flex: 1, padding: '2rem', backgroundColor: 'var(--background)' }}>
        {children}
      </main>
    </div>
  );
}
