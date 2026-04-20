'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Hero.module.css';

export default function Hero() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const router = useRouter();

  const images = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1538108149393-cebb47cb47dc?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1200&auto=format&fit=crop"
  ];
  
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (query) params.set('query', query);
    if (location) params.set('location', location);
    
    router.push(`/doctors?${params.toString()}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.heroDecoration1} />
      <div className={styles.heroDecoration2} />
      <div className={styles.heroDecoration3} />
      
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroImageContainer}>
           {images.map((img, idx) => (
             <img 
               key={idx}
               src={img} 
               alt={`Hospital slider ${idx + 1}`} 
               style={{
                 position: 'absolute',
                 top: 0,
                 left: 0,
                 width: '100%',
                 height: '100%',
                 objectFit: 'cover',
                 opacity: currentImg === idx ? 1 : 0,
                 transition: 'opacity 1s ease-in-out'
               }}
             />
           ))}
           <div style={{ position: 'absolute', bottom: '1.5rem', left: '0', right: '0', display: 'flex', justifyContent: 'center', gap: '0.5rem', zIndex: 2 }}>
             {images.map((_, idx) => (
               <div key={idx} style={{
                 width: '10px', height: '10px', borderRadius: '50%',
                 backgroundColor: currentImg === idx ? 'var(--primary)' : 'rgba(255,255,255,0.5)',
                 transition: 'all 0.3s ease', cursor: 'pointer'
               }} onClick={() => setCurrentImg(idx)} />
             ))}
           </div>
           
           <div style={{ 
             position: 'absolute', 
             bottom: '3rem', 
             right: '-2rem', 
             backgroundColor: 'var(--surface)', 
             padding: '1.25rem 1.5rem', 
             borderRadius: '1rem', 
             border: '1px solid var(--border)',
             boxShadow: 'var(--shadow-xl)', 
             display: 'flex', 
             alignItems: 'center', 
             gap: '1rem', 
             zIndex: 10,
             backdropFilter: 'blur(12px)'
           }}>
              <div style={{ display: 'flex', flexDirection: 'row' }}>
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--surface)', objectFit: 'cover' }} alt="Patient 1" />
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--surface)', objectFit: 'cover', marginLeft: '-15px' }} alt="Patient 2" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--surface)', objectFit: 'cover', marginLeft: '-15px' }} alt="Patient 3" />
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--surface)', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem', marginLeft: '-15px', zIndex: 1 }}>+</div>
              </div>
              <div>
                <p style={{ fontWeight: '800', fontSize: '1.25rem', margin: 0, fontFamily: 'var(--font-outfit)' }}>100k+</p>
                <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: 0 }}>Happy Patients</p>
              </div>
           </div>
        </div>

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Your Health, Our Priority.<br />Find the Best Doctors.
          </h1>
          <p className={styles.heroSubtitle}>
            Book appointments with top-rated doctors, consult online, and get medications delivered to your doorstep.
          </p>
          
          <div className={styles.searchBox} style={{ margin: '0 0 2rem 0' }}>
            <input 
              type="text" 
              placeholder="Search doctors, hospitals..." 
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <input 
              type="text" 
              placeholder="Location" 
              className={styles.searchInput}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={handleKeyPress}
              style={{ borderLeft: '1px solid var(--border)', flex: '0.5' }}
            />
            <button 
              className="btn btn-primary" 
              style={{ minWidth: '120px' }}
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
          
          <div className="flex gap-6 mt-4">
            <div className="flex items-center gap-2">
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span style={{ fontSize: '0.875rem' }}>Verified Doctors</span>
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span style={{ fontSize: '0.875rem' }}>1M+ Patients</span>
            </div>
            <div className="flex items-center gap-2">
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span style={{ fontSize: '0.875rem' }}>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
