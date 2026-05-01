'use client';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

export default function PointsTableStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const sortedTeams = [...IPL_TEAMS].sort((a, b) => b.points - a.points);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const scrollAmount = isMobile ? 300 : 440;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section style={{ 
      marginTop: '3rem', 
      position: 'relative', 
      width: '100%',
      background: '#0D1628',
      padding: isMobile ? '2rem 0' : '3.5rem 0',
      borderRadius: '24px',
      overflow: 'hidden'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto 1.5rem', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 800, color: '#fff' }}>Points Table</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={() => scroll('left')} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronLeft size={isMobile ? 20 : 24} />
          </button>
          <button onClick={() => scroll('right')} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronRight size={isMobile ? 20 : 24} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        style={{
          display: 'flex',
          gap: '1.25rem',
          overflowX: 'auto',
          padding: isMobile ? '1rem' : '1rem 2rem 2.5rem',
          maxWidth: '1200px',
          margin: '0 auto',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch'
        }} 
        className="table-scroll"
      >
        {sortedTeams.map((team, idx) => (
          <div key={team.id} style={{
            background: '#fff',
            borderRadius: '20px',
            padding: '1.5rem 1.25rem',
            width: isMobile ? '240px' : '230px', 
            minWidth: isMobile ? '240px' : '230px',
            maxWidth: isMobile ? '240px' : '230px',
            flex: isMobile ? '0 0 240px' : '0 0 230px',
            boxShadow: '0 12px 35px rgba(0,0,0,0.3)',
            position: 'relative',
            border: '1px solid #eee',
            scrollSnapAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxSizing: 'border-box'
          }}>
            {/* Rank */}
            <div style={{ position: 'absolute', top: '1rem', left: '1.25rem', fontSize: '2.5rem', fontWeight: 900, color: '#111', lineHeight: 1, letterSpacing: '-0.05em', opacity: 0.9 }}>
              {idx + 1}
            </div>

            {/* Team Name */}
            <div style={{ marginTop: '0.25rem', marginBottom: '1.25rem', marginLeft: '3.5rem', fontSize: '0.8rem', fontWeight: 900, color: '#111', textTransform: 'uppercase', lineHeight: 1.1, height: '2.4rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 'calc(100% - 3.5rem)' }}>
              {team.shortName === 'RCB' ? 'Royal Challengers Bengaluru' : team.name}
            </div>

            {/* Logo */}
            <div style={{ width: '90px', height: '90px', margin: '0 auto 1.5rem', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(0,0,0,0.1)', border: '1px solid #f0f0f0', position: 'relative' }}>
               <Image src={team.logo} alt={team.name} width={65} height={65} style={{ objectFit: 'contain' }} />
            </div>

            <div style={{ width: '100%', height: '1px', background: '#f5f5f5', marginBottom: '1.5rem' }} />

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', textAlign: 'center', width: '100%' }}>
              <div><div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#111' }}>{team.points}</div><div style={{ fontSize: '0.6rem', color: '#999', textTransform: 'uppercase', fontWeight: 800 }}>Pts</div></div>
              <div><div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#111' }}>{team.played}</div><div style={{ fontSize: '0.6rem', color: '#999', textTransform: 'uppercase', fontWeight: 800 }}>P</div></div>
              <div><div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#111' }}>{team.won}</div><div style={{ fontSize: '0.6rem', color: '#999', textTransform: 'uppercase', fontWeight: 800 }}>W</div></div>
              <div><div style={{ fontSize: '1.1rem', fontWeight: 900, color: team.nrr > 0 ? '#22c55e' : '#ef4444' }}>{team.nrr.toFixed(3)}</div><div style={{ fontSize: '0.6rem', color: '#999', textTransform: 'uppercase', fontWeight: 800 }}>NRR</div></div>
            </div>

            {/* Form Row */}
            <div style={{ marginTop: '1.5rem', width: '100%' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#111', marginBottom: '0.75rem', textTransform: 'uppercase', textAlign: 'center' }}>Recent Form</div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                {team.recentForm.map((f, i) => (
                  <div key={i} style={{ width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 900, background: '#fff', color: f === 'W' ? '#22c55e' : '#ef4444', border: `2px solid ${f === 'W' ? '#22c55e' : '#ef4444'}`, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>{f}</div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button style={{ background: '#1A3F8E', color: '#fff', padding: '0.875rem 4rem', border: 'none', fontSize: '0.95rem', fontWeight: 800, fontStyle: 'italic', cursor: 'pointer', transform: 'skewX(-15deg)', boxShadow: '0 8px 25px rgba(0,0,0,0.4)' }}>
          <span style={{ display: 'inline-block', transform: 'skewX(15deg)' }}>Full Points Table</span>
        </button>
      </div>
    </section>
  );
}
