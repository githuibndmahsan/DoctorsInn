'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DoctorActionsProps {
  id: string;
  name: string;
}

export default function DoctorActions({ id, name }: DoctorActionsProps) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`Are you sure you want to delete Dr. ${name}?`)) return;

    try {
      const res = await fetch(`/api/doctors/${id}`, { method: 'DELETE' });
      if (res.ok) {
        router.refresh();
      } else {
        alert('Failed to delete doctor');
      }
    } catch (error) {
      alert('Error deleting doctor');
    }
  }

  return (
    <div className="flex gap-2">
      <Link href={`/admin/doctors/${id}/edit`} style={{ color: 'var(--primary)', fontSize: '0.875rem', textDecoration: 'none' }}>Edit</Link>
      <button 
        onClick={handleDelete}
        style={{ 
          background: 'none', 
          border: 'none', 
          color: 'var(--danger)', 
          fontSize: '0.875rem', 
          cursor: 'pointer',
          padding: 0
        }}
      >
        Delete
      </button>
    </div>
  );
}
