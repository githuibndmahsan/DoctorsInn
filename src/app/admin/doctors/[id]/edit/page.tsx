'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditDoctorPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: 'General Physician',
    experience: '',
    qualification: '',
    fee: '',
    clinicName: '',
    availability: '',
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

  useEffect(() => {
    async function fetchDoctor() {
      try {
        const res = await fetch(`/api/doctors/${id}`);
        if (res.ok) {
          const data = await res.json();
          setFormData({
            name: data.user.name,
            email: data.user.email,
            specialization: data.specialization,
            experience: data.experience.toString(),
            qualification: data.qualification,
            fee: data.fee.toString(),
            clinicName: data.clinicName || '',
            availability: data.availability || '',
            verified: data.verified,
          });
        } else {
          alert('Failed to load doctor data');
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctor();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`/api/doctors/${id}`, {
        method: 'PATCH',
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
      alert('Failed to update doctor');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div style={{ padding: '2rem' }}>Loading doctor details...</div>;

  return (
    <div style={{ maxWidth: '800px' }}>
      <div className="mb-8">
        <Link href="/admin/doctors" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.875rem' }}>← Back to Doctors</Link>
        <h1 className="mt-4">Edit Doctor Profile</h1>
        <p className="text-muted">Update the professional information for {formData.name}.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass" style={{ padding: '2rem', backgroundColor: 'var(--surface)' }}>
        <div className="grid grid-2 gap-6">
          <div className="flex flex-column gap-2 mb-4">
            <label style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Full Name</label>
            <input 
              required
              type="text" 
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
              readOnly
              type="email" 
              className="form-control"
              value={formData.email}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            />
            <small style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>Email cannot be changed for security reasons.</small>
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
              className="form-control"
              value={formData.availability}
              onChange={(e) => setFormData({...formData, availability: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button 
            disabled={saving}
            type="submit" 
            className="btn btn-primary" 
            style={{ minWidth: '150px' }}
          >
            {saving ? 'Updating...' : 'Update Doctor'}
          </button>
          <Link href="/admin/doctors" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center' }}>Cancel</Link>
        </div>
      </form>
    </div>
  );
}
