import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import { searchDoctors } from './data.js'

export default function DoctorsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query') || ''
  const location = searchParams.get('location') || ''

  const doctors = useMemo(() => searchDoctors(query, location), [query, location])
  const categories = useMemo(() => [...new Set(doctors.map(d => d.specialization))], [doctors])

  return (
    <main>
      <Navbar />
      <div className="container page-shell">
        <div className="flex justify-between items-center mb-8 doctors-header">
          <div>
            <h1>{query || location ? 'Search Results' : 'Find Doctors'}</h1>
            {(query || location) && (
              <p>Showing doctors for &ldquo;{query || 'all specialties'}&rdquo; {location ? `in ${location}` : ''}</p>
            )}
          </div>
          {(query || location) && (
            <button className="btn btn-outline" style={{ fontSize: '0.875rem' }} onClick={() => setSearchParams({})}>
              Clear Filters
            </button>
          )}
        </div>

        {/* Category chips */}
        {categories.length > 0 && (
          <div className="grid grid-4 doctors-categories" style={{ marginBottom: '3rem' }}>
            {categories.map(cat => (
              <div key={cat} className="glass doctors-category-card" style={{ padding: '2rem', borderRadius: 'var(--radius)' }}>
                <h3 style={{ fontSize: '1rem' }}>{cat}</h3>
                <p style={{ fontSize: '0.875rem' }}>{doctors.filter(d => d.specialization === cat).length} Doctors</p>
              </div>
            ))}
          </div>
        )}

        {/* Doctor cards */}
        <div className="grid grid-3">
          {doctors.length === 0 ? (
            <div className="glass doctors-empty-state" style={{ gridColumn: '1 / -1', padding: '4rem', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>No Doctors Found</h2>
              <p>We couldn&apos;t find any doctors matching your search. Try different keywords or browse specialties.</p>
              <button className="btn btn-primary mt-4" onClick={() => setSearchParams({})}>Reset Search</button>
            </div>
          ) : doctors.map(doctor => (
            <div key={doctor.id} className="glass doctor-card" style={{ borderRadius: 'var(--radius)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div className="doctor-card-media" style={{ height: '150px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={doctor.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}`}
                  alt={doctor.name}
                  style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '5px solid white' }}
                />
              </div>
              <div className="doctor-card-body" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 style={{ fontSize: '1.125rem' }}>{doctor.name}</h3>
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

                <div className="flex justify-between items-center doctor-card-footer" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Fee</p>
                    <p style={{ fontWeight: 'bold' }}>Rs. {doctor.fee}</p>
                  </div>
                  <Link to={`/doctors/${doctor.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Book Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
