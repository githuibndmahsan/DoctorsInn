import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const IMAGES = [
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1538108149393-cebb47cb47dc?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1200&auto=format&fit=crop",
]

export default function Hero() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [currentImg, setCurrentImg] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(() => setCurrentImg(p => (p + 1) % IMAGES.length), 4000)
    return () => clearInterval(timer)
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (query) params.set('query', query)
    if (location) params.set('location', location)
    navigate(`/doctors?${params.toString()}`)
  }

  const handleKey = (e) => { if (e.key === 'Enter') handleSearch() }

  return (
    <section className="hero">
      <div className="hero-deco-1" />
      <div className="hero-deco-2" />
      <div className="hero-deco-3" />

      <div className={`container hero-container`}>
        {/* Sliding image */}
        <div className="hero-image-container">
          {IMAGES.map((img, idx) => (
            <img
              key={idx} src={img} alt={`Hospital ${idx + 1}`}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: currentImg === idx ? 1 : 0, transition: 'opacity 1s ease-in-out' }}
            />
          ))}

          {/* Dots */}
          <div style={{ position: 'absolute', bottom: '1.5rem', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '0.5rem', zIndex: 2 }}>
            {IMAGES.map((_, idx) => (
              <div key={idx} onClick={() => setCurrentImg(idx)} style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: currentImg === idx ? 'var(--primary)' : 'rgba(255,255,255,0.5)', transition: 'all 0.3s ease', cursor: 'pointer' }} />
            ))}
          </div>

          {/* Stats card */}
          <div style={{ position: 'absolute', bottom: '3rem', right: '-2rem', backgroundColor: 'var(--surface)', padding: '1.25rem 1.5rem', borderRadius: '1rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-xl)', display: 'flex', alignItems: 'center', gap: '1rem', zIndex: 10, backdropFilter: 'blur(12px)' }}>
            <div style={{ display: 'flex' }}>
              {['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
                'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
              ].map((src, i) => (
                <img key={i} src={src} alt={`Patient ${i}`} style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--surface)', objectFit: 'cover', marginLeft: i > 0 ? '-15px' : 0 }} />
              ))}
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--surface)', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem', marginLeft: '-15px', zIndex: 1 }}>+</div>
            </div>
            <div>
              <p style={{ fontWeight: '800', fontSize: '1.25rem', margin: 0, fontFamily: 'var(--font-outfit)' }}>100k+</p>
              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', margin: 0 }}>Happy Patients</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <h1 className="hero-title">Your Health, Our Priority.<br />Find the Best Doctors.</h1>
          <p className="hero-subtitle">Book appointments with top-rated doctors, consult online, and get medications delivered to your doorstep.</p>

          <div className="search-box">
            <input type="text" placeholder="Search doctors, hospitals..." className="search-input" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={handleKey} />
            <input type="text" placeholder="Location" className="search-input" value={location} onChange={e => setLocation(e.target.value)} onKeyDown={handleKey} style={{ borderLeft: '1px solid var(--border)', flex: '0.5' }} />
            <button className="btn btn-primary" style={{ minWidth: '120px' }} onClick={handleSearch}>Search</button>
          </div>

          <div className="flex gap-6">
            {['Verified Doctors', '1M+ Patients', '24/7 Support'].map(label => (
              <div key={label} className="flex items-center gap-2">
                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
                <span style={{ fontSize: '0.875rem' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
