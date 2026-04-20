import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function AdminDashboardPage() {
  const doctorCount = await prisma.doctor.count();
  const userCount = await prisma.user.count();
  
  // Group doctors by specialization for a summary
  const specializations = await prisma.doctor.groupBy({
    by: ['specialization'],
    _count: {
      id: true
    }
  });

  return (
    <div>
      <h1 className="mb-8">Admin Dashboard Overview</h1>
      
      <div className="grid grid-3 gap-6 mb-12">
        <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)', borderLeft: '4px solid var(--primary)' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Total Doctors</p>
          <h2 style={{ fontSize: '2.5rem' }}>{doctorCount}</h2>
        </div>
        <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)', borderLeft: '4px solid var(--secondary)' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Total Users</p>
          <h2 style={{ fontSize: '2.5rem' }}>{userCount}</h2>
        </div>
        <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)', borderLeft: '4px solid var(--success)' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Active Consultations</p>
          <h2 style={{ fontSize: '2.5rem' }}>0</h2>
        </div>
      </div>

      <div className="grid grid-2 gap-8">
        <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)' }}>
          <h3 className="mb-4">Doctors by Category</h3>
          <div className="flex flex-column gap-3">
            {specializations.map(spec => (
              <div key={spec.specialization} className="flex justify-between items-center" style={{ paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
                <span>{spec.specialization}</span>
                <span style={{ fontWeight: 'bold', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '2px 10px', borderRadius: '1rem', fontSize: '0.875rem' }}>
                  {spec._count.id}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)' }}>
          <h3 className="mb-4">Recent Activity</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>No recent activity to show.</p>
        </div>
      </div>
    </div>
  );
}
