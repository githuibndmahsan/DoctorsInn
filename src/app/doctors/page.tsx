import { PrismaClient } from '@prisma/client';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';

const prisma = new PrismaClient();

export default async function DoctorsPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ query?: string; location?: string }> 
}) {
  const { query, location } = await searchParams;

  const doctors = await prisma.doctor.findMany({
    where: {
      AND: [
        query ? {
          OR: [
            { user: { name: { contains: query } } },
            { specialization: { contains: query } },
            { qualification: { contains: query } },
            { clinicName: { contains: query } },
          ]
        } : {},
        location ? {
          clinicName: { contains: location }
        } : {}
      ]
    },
    include: {
      user: true
    }
  });

  const categories = Array.from(new Set(doctors.map(d => d.specialization)));

  return (
    <main>
      <Navbar />
      <div className="container" style={{ paddingTop: '100px' }}>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1>{query || location ? 'Search Results' : 'Find Doctors'}</h1>
            {(query || location) && (
              <p>Showing doctors for "{query || 'all specialties'}" {location ? `in ${location}` : ''}</p>
            )}
          </div>
          {(query || location) && (
            <Link href="/doctors" className="btn btn-outline" style={{ fontSize: '0.875rem' }}>Clear Filters</Link>
          )}
        </div>
        
        <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
          {categories.map(cat => (
            <div key={cat} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius)' }}>
               <h3 style={{ fontSize: '1rem' }}>{cat}</h3>
               <p style={{ fontSize: '0.875rem' }}>{doctors.filter(d => d.specialization === cat).length} Doctors</p>
            </div>
          ))}
        </div>

        <div className="grid grid-3">
          {doctors.length === 0 ? (
            <div className="glass" style={{ gridColumn: '1 / -1', padding: '4rem', textAlign: 'center' }}>
               <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>No Doctors Found</h2>
               <p>We couldn't find any doctors matching your search criteria. Try different keywords or browse specialties.</p>
               <Link href="/doctors" className="btn btn-primary mt-4">Reset Search</Link>
            </div>
          ) : doctors.map(doctor => (
            <div key={doctor.id} className="glass" style={{ 
              borderRadius: 'var(--radius)', 
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ height: '150px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <img 
                   src={doctor.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.user.name)}`} 
                   alt={doctor.user.name}
                   style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '5px solid white' }}
                 />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div className="flex justify-between items-start">
                   <div>
                     <h3 style={{ fontSize: '1.125rem' }}>{doctor.user.name}</h3>
                     <p style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--primary)' }}>{doctor.specialization}</p>
                   </div>
                   {doctor.verified && (
                     <span style={{ backgroundColor: 'var(--success)', color: 'white', fontSize: '0.625rem', padding: '2px 6px', borderRadius: '4px' }}>VERIFIED</span>
                   )}
                </div>
                
                <div style={{ margin: '1rem 0', fontSize: '0.875rem' }}>
                   <p>🎓 {doctor.qualification}</p>
                   <p>⏱️ {doctor.experience} Years Experience</p>
                   <p>🏥 {doctor.clinicName}</p>
                </div>

                <div className="flex justify-between items-center" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                   <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Fee</p>
                      <p style={{ fontWeight: 'bold' }}>Rs. {doctor.fee}</p>
                   </div>
                   <Link href={`/doctors/${doctor.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Book Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
