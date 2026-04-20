'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddDoctorPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: 'General Physician',
    experience: '',
    qualification: '',
    fee: '',
    clinicName: '',
    availability: 'Mon-Fri, 9am-5pm',
    verified: true,
  });

  const categories = [
    'General Physician',
    'Dermatologist',
    'Gynecologist',
    'Cardiologist',
    'Child Specialist',
    'Orthopedic Surgeon',
    'Neurologist',
    'Psychiatrist',
    'Eye Specialist',
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push('/admin/doctors');
        router.refresh();
      } else {
        const data = await res.json();
        alert(data.error || 'Something went wrong');
      }
    } catch (error) {
      alert('Failed to save doctor');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: '800px' }}>
      <div className="mb-8">
        <Link href="/admin/doctors" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.875rem' }}>← Back to Doctors</Link>
        <h1 className="mt-4">Add New Doctor</h1>
        <p className="text-muted">Enter the details of the new doctor to register them in the platform.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)' }}>
        <div className="grid grid-2 gap-6">
          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Full Name</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Dr. Jane Doe"
              className="form-control"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Email Address</label>
            <input 
              required
              type="email" 
              placeholder="e.g. jane@example.com"
              className="form-control"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Specialization</label>
            <select 
              className="form-control"
              value={formData.specialization}
              onChange={(e) => setFormData({...formData, specialization: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Years of Experience</label>
            <input 
              required
              type="number" 
              placeholder="e.g. 10"
              className="form-control"
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Qualification</label>
            <input 
              required
              type="text" 
              placeholder="e.g. MBBS, FCPS"
              className="form-control"
              value={formData.qualification}
              onChange={(e) => setFormData({...formData, qualification: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Consultation Fee (Rs.)</label>
            <input 
              required
              type="number" 
              placeholder="e.g. 2000"
              className="form-control"
              value={formData.fee}
              onChange={(e) => setFormData({...formData, fee: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Clinic/Hospital Name</label>
            <input 
              type="text" 
              placeholder="e.g. City Hospital"
              className="form-control"
              value={formData.clinicName}
              onChange={(e) => setFormData({...formData, clinicName: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>

          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Availability</label>
            <input 
              type="text" 
              placeholder="e.g. Mon-Fri, 5pm-8pm"
              className="form-control"
              value={formData.availability}
              onChange={(e) => setFormData({...formData, availability: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button 
            disabled={loading}
            type="submit" 
            className="btn btn-primary" 
            style={{ minWidth: '150px' }}
          >
            {loading ? 'Saving...' : 'Save Doctor'}
          </button>
          <Link href="/admin/doctors" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center' }}>Cancel</Link>
        </div>
      </form>
    </div>
  );
}
