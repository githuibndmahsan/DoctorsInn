import { PrismaClient } from '@prisma/client';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const prisma = new PrismaClient();

export default async function DoctorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const doctor = await prisma.doctor.findUnique({
    where: { id },
    include: {
      user: true
    }
  });

  if (!doctor) {
    notFound();
  }

  return (
    <main>
      <Navbar />
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <Link href="/doctors" style={{ color: 'var(--primary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
          ← Back to Search
        </Link>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem' }}>
          {/* Left Column: Doctor Profile Header & Details */}
          <div style={{ gridColumn: 'span 8' }}>
            <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius)', marginBottom: '2rem', backgroundColor: 'var(--surface)' }}>
              <div className="flex gap-8 items-start">
                <img 
                  src={doctor.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.user.name)}`} 
                  alt={doctor.user.name}
                  style={{ width: '150px', height: '150px', borderRadius: '1.5rem', objectFit: 'cover', border: '5px solid var(--surface-low)' }}
                />
                <div style={{ flex: 1 }}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.25rem' }}>{doctor.user.name}</h1>
                      <p style={{ fontSize: '1.25rem', color: 'var(--primary)', fontWeight: '600' }}>{doctor.specialization}</p>
                    </div>
                    {doctor.verified && (
                      <span style={{ 
                        backgroundColor: 'var(--success)', 
                        color: 'white', 
                        fontSize: '0.75rem', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '2rem',
                        fontWeight: 'bold'
                      }}>VERIFIED PROFILE</span>
                    )}
                  </div>

                  <div className="flex gap-6 mt-6">
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Experience</p>
                      <p style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>{doctor.experience}+ Years</p>
                    </div>
                    <div style={{ width: '1px', backgroundColor: 'var(--border)' }} />
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rating</p>
                      <p style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>⭐ {doctor.rating.toFixed(1)} / 5.0</p>
                    </div>
                    <div style={{ width: '1px', backgroundColor: 'var(--border)' }} />
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Patients</p>
                      <p style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>500+</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius)', backgroundColor: 'var(--surface)', marginBottom: '2rem' }}>
               <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Professional Bio</h2>
               <p style={{ lineHeight: '1.8', color: 'var(--foreground)', opacity: 0.8 }}>
                 {doctor.user.name} is a highly experienced {doctor.specialization} with over {doctor.experience} years in the field. 
                 Specializing in advanced diagnostic and treatment procedures, {doctor.user.name} holds a {doctor.qualification} and is 
                 committed to providing the highest quality patient care at {doctor.clinicName}.
               </p>
               
               <div className="grid grid-2 gap-8 mt-12">
                 <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Education & Training</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      <li style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.75rem' }}>
                        <span style={{ color: 'var(--primary)' }}>•</span>
                        <span>{doctor.qualification} - Post Graduate Medical Institute</span>
                      </li>
                      <li style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.75rem' }}>
                        <span style={{ color: 'var(--primary)' }}>•</span>
                        <span>MBBS - King Edward Medical University</span>
                      </li>
                      <li style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.75rem' }}>
                        <span style={{ color: 'var(--primary)' }}>•</span>
                        <span>Fellowship in Advanced Medicine</span>
                      </li>
                    </ul>
                 </div>
                 <div>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Specializations</h3>
                    <div className="flex gap-2 flex-wrap">
                      <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.875rem' }}>{doctor.specialization}</span>
                      <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.875rem' }}>Diagnosis</span>
                      <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.875rem' }}>Clinical Research</span>
                      <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.875rem' }}>Patient Counseling</span>
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius)', backgroundColor: 'var(--surface)' }}>
               <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Patient Reviews (12)</h2>
               <div className="flex flex-column gap-6">
                 {[1, 2].map(i => (
                   <div key={i} style={{ paddingBottom: '1.5rem', borderBottom: i === 1 ? '1px solid var(--border)' : 'none' }}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-3">
                          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-low)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                            {i === 1 ? 'HN' : 'MA'}
                          </div>
                          <div>
                            <p style={{ fontWeight: 'bold', fontSize: '0.9375rem', margin: 0 }}>{i === 1 ? 'Hassan N.' : 'M. Ali'}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: 0 }}>2 days ago</p>
                          </div>
                        </div>
                        <div style={{ color: '#fbbf24' }}>⭐⭐⭐⭐⭐</div>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                        {i === 1 ? "Very professional and patient. Listened to all my concerns and explained the treatment plan clearly." : "Best doctor I've visited so far. The clinic is very clean and the staff is helpful."}
                      </p>
                   </div>
                 ))}
                 <button style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem', textAlign: 'center' }}>Read More Reviews</button>
               </div>
            </div>
          </div>

          {/* Right Column: Booking Card */}
          <div style={{ gridColumn: 'span 4' }}>
            <div className="glass" style={{ 
              padding: '2rem', 
              borderRadius: 'var(--radius)', 
              position: 'sticky', 
              top: '120px', 
              backgroundColor: 'var(--surface)',
              borderBottom: '4px solid var(--primary)'
            }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Book Appointment</h2>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Consultation Fee</p>
                <div className="flex items-end gap-2">
                  <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--foreground)' }}>Rs. {doctor.fee}</span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--muted)', paddingBottom: '0.5rem' }}>per visit</span>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}>Availability</p>
                <div style={{ padding: '1rem', backgroundColor: 'var(--surface-low)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <span style={{ fontSize: '1.25rem' }}>🕒</span>
                   <div>
                     <p style={{ fontWeight: 'bold', fontSize: '0.875rem', marginBottom: '0.125rem' }}>{doctor.availability}</p>
                     <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Next Available: Tomorrow, 10:00 AM</p>
                   </div>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Location</p>
                <p style={{ fontSize: '0.9375rem', fontWeight: '500' }}>📍 {doctor.clinicName}</p>
              </div>

              <div className="flex flex-column gap-3">
                <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>Book Instant Appointment</button>
                <button className="btn btn-outline" style={{ width: '100%', padding: '1rem' }}>Consult Online (Video)</button>
              </div>

              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', marginTop: '1.5rem' }}>
                No booking fee. Pay at the clinic.
              </p>
            </div>

            <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius)', marginTop: '1.5rem', textAlign: 'center' }}>
               <p style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>Need help?</p>
               <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Call our helpline for assistance with booking</p>
               <p style={{ fontSize: '1.125rem', color: 'var(--primary)', fontWeight: 'bold', marginTop: '0.5rem' }}>0800-DOCTOR</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
