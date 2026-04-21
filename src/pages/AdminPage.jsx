import { useState } from 'react'
import { Link } from 'react-router-dom'
import { doctors } from '../data.js'

export default function AdminPage() {
  const [query, setQuery] = useState('')

  const displayedDocs = doctors.filter(d =>
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.specialization.toLowerCase().includes(query.toLowerCase())
  )

  const doctorCount = doctors.length
  const userCount = 150 // Mock user count
  const specializations = [...new Set(doctors.map(d => d.specialization))].map(spec => ({
    name: spec,
    count: doctors.filter(d => d.specialization === spec).length
  }))

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{ backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border)', padding: '2rem 1rem', position: 'sticky', top: 0, height: '100vh' }}>
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          DoctorsIn Admin
        </Link>
        <div className="flex flex-col gap-2">
          <Link to="/admin" style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: '0.5rem', fontWeight: '500' }}>Dashboard</Link>
          <a href="#" style={{ padding: '0.75rem 1rem', color: 'var(--muted)', borderRadius: '0.5rem' }}>Users</a>
          <a href="#" style={{ padding: '0.75rem 1rem', color: 'var(--muted)', borderRadius: '0.5rem' }}>Appointments</a>
          <a href="#" style={{ padding: '0.75rem 1rem', color: 'var(--muted)', borderRadius: '0.5rem' }}>Settings</a>
        </div>
        <Link to="/" className="btn btn-outline" style={{ position: 'absolute', bottom: '2rem', left: '1rem', right: '1rem' }}>Back to Site</Link>
      </div>

      {/* Main Content */}
      <div style={{ backgroundColor: 'var(--surface-low)', padding: '2.5rem' }}>
        <h1 className="mb-8">Admin Dashboard</h1>

        {/* Stats */}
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
            <h2 style={{ fontSize: '2.5rem' }}>24</h2>
          </div>
        </div>

        {/* Manage Doctors Table */}
        <div className="glass" style={{ backgroundColor: 'var(--surface)', padding: 0, overflow: 'hidden', marginBottom: '2rem' }}>
          <div className="flex justify-between items-center" style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Manage Doctors</h2>
            <div className="flex gap-2">
              <input
                type="text" placeholder="Search doctors..." value={query} onChange={e => setQuery(e.target.value)}
                style={{ padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--border)', width: '250px' }}
              />
              <button className="btn btn-primary">Add Doctor</button>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', backgroundColor: 'var(--surface-header)', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '1rem' }}>Doctor</th>
                <th style={{ padding: '1rem' }}>Specialization</th>
                <th style={{ padding: '1rem' }}>Fee</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayedDocs.map(doc => (
                <tr key={doc.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem' }}>
                    <div className="flex items-center gap-3">
                      <img src={doc.image || `https://ui-avatars.com/api/?name=${doc.name}`} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                      <div>
                        <p style={{ fontWeight: 'bold', margin: 0 }}>{doc.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: 0 }}>{doc.email}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: 'bold' }}>
                      {doc.specialization}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>Rs. {doc.fee}</td>
                  <td style={{ padding: '1rem' }}>
                    {doc.verified
                      ? <span style={{ color: 'var(--success)', fontSize: '0.875rem' }}>● Verified</span>
                      : <span style={{ color: 'var(--warning)', fontSize: '0.875rem' }}>○ Pending</span>}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div className="flex gap-2">
                      <button style={{ color: 'var(--primary)' }}>Edit</button>
                      <button style={{ color: 'var(--danger)' }} onClick={() => alert('Delete mocked')}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {displayedDocs.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>No doctors found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Breakdown */}
        <div className="grid grid-2 gap-8">
          <div className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)' }}>
            <h3 className="mb-4">Doctors by Category</h3>
            <div className="flex flex-col gap-3">
              {specializations.map(spec => (
                <div key={spec.name} className="flex justify-between items-center" style={{ paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
                  <span>{spec.name}</span>
                  <span style={{ fontWeight: 'bold', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '2px 10px', borderRadius: '1rem', fontSize: '0.875rem' }}>
                    {spec.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
