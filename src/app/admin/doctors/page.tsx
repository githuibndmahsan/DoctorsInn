import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import DoctorActions from '@/components/admin/DoctorActions';

const prisma = new PrismaClient();

export default async function AdminDoctorsPage({
  searchParams
}: {
  searchParams: Promise<{ query?: string }>
}) {
  const { query } = await searchParams;

  const doctors = await prisma.doctor.findMany({
    where: query ? {
      OR: [
        { user: { name: { contains: query } } },
        { specialization: { contains: query } },
      ]
    } : {},
    include: {
      user: true
    },
    orderBy: {
      user: {
        name: 'asc'
      }
    }
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1>Manage Doctors</h1>
          <p className="text-muted">View and manage all registered doctors in the system.</p>
        </div>
        <div className="flex gap-4">
          <form action="/admin/doctors" className="flex gap-2">
            <input 
              name="query"
              type="text" 
              placeholder="Search doctors..." 
              defaultValue={query}
              style={{ 
                padding: '0.75rem 1rem', 
                borderRadius: '0.5rem', 
                border: '1px solid var(--border)',
                width: '300px',
                backgroundColor: 'var(--surface)'
              }}
            />
            <button type="submit" className="btn btn-outline">Search</button>
          </form>
          <Link href="/admin/doctors/add" className="btn btn-primary">
            + Add New Doctor
          </Link>
        </div>
      </div>

      <div className="glass" style={{ padding: '0', overflow: 'hidden', backgroundColor: 'var(--surface)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface-header)' }}>
              <th style={{ padding: '1rem' }}>Doctor</th>
              <th style={{ padding: '1rem' }}>Specialization</th>
              <th style={{ padding: '1rem' }}>Contact</th>
              <th style={{ padding: '1rem' }}>Fee</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--muted)' }}>
                  No doctors found matching your search.
                </td>
              </tr>
            ) : doctors.map((doctor) => (
              <tr key={doctor.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem' }}>
                  <div className="flex items-center gap-3">
                    <img 
                      src={doctor.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.user.name)}`} 
                      style={{ width: '40px', height: '40px', borderRadius: '50%' }}
                    />
                    <div>
                      <p style={{ fontWeight: 'bold', margin: 0 }}>{doctor.user.name}</p>
                      <Link href={`/doctors/${doctor.id}`} target="_blank" style={{ fontSize: '0.75rem', color: 'var(--primary)', textDecoration: 'underline' }}>View Profile ↗</Link>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                   <span style={{ 
                     backgroundColor: 'var(--primary-light)', 
                     color: 'var(--primary)', 
                     padding: '0.25rem 0.5rem', 
                     borderRadius: '0.25rem',
                     fontSize: '0.75rem',
                     fontWeight: 'bold'
                   }}>
                     {doctor.specialization}
                   </span>
                </td>
                <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                   {doctor.user.email}
                </td>
                <td style={{ padding: '1rem', fontWeight: '500' }}>
                   Rs. {doctor.fee}
                </td>
                <td style={{ padding: '1rem' }}>
                   {doctor.verified ? (
                     <span style={{ color: 'var(--success)', fontSize: '0.875rem' }}>● Verified</span>
                   ) : (
                     <span style={{ color: 'var(--warning)', fontSize: '0.875rem' }}>○ Pending</span>
                   )}
                </td>
                <td style={{ padding: '1rem' }}>
                   <DoctorActions id={doctor.id} name={doctor.user.name} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
