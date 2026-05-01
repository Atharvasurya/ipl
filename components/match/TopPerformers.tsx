'use client';
import { IPL_PLAYERS } from '@/lib/data/ipl-players';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopPerformers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const topPlayers = [
    { id: 'shubman-gill', name: 'Shubman GILL', runs: '425', matches: '9', hs: '135*', avg: '53.13', foursSixes: '40/31', fiftyHundreds: '3/1' },
    { id: 'virat-kohli', name: 'Virat KOHLI', runs: '412', matches: '9', hs: '113*', avg: '48.50', foursSixes: '38/22', fiftyHundreds: '4/1' },
    { id: 'rohit-sharma', name: 'Rohit SHARMA', runs: '385', matches: '9', hs: '101*', avg: '42.77', foursSixes: '32/25', fiftyHundreds: '2/1' },
    { id: 'ms-dhoni', name: 'MS DHONI', runs: '185', matches: '9', hs: '45*', avg: '61.66', foursSixes: '12/18', fiftyHundreds: '0/0' },
    { id: 'jasprit-bumrah', name: 'Jasprit BUMRAH', runs: '12', matches: '9', hs: '8*', avg: '6.00', foursSixes: '1/0', fiftyHundreds: '0/0' },
  ];

  const nextPlayer = () => setActiveIndex((prev) => (prev + 1) % topPlayers.length);
  const prevPlayer = () => setActiveIndex((prev) => (prev - 1 + topPlayers.length) % topPlayers.length);

  const activePlayer = topPlayers[activeIndex];
  const leftPlayer = topPlayers[(activeIndex - 1 + topPlayers.length) % topPlayers.length];
  const rightPlayer = topPlayers[(activeIndex + 1) % topPlayers.length];

  return (
    <section style={{
      background: '#0D1628',
      padding: isMobile ? '2.5rem 1.25rem' : '4rem 0',
      borderRadius: '24px',
      marginTop: '3rem',
      position: 'relative',
      overflow: 'hidden',
      minHeight: isMobile ? 'auto' : '680px'
    }}>
      {/* Header Row */}
      <div style={{ 
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
        maxWidth: '1200px', margin: isMobile ? '0 auto 2rem' : '0 auto 4rem', 
        padding: isMobile ? '0' : '0 2rem', position: 'relative', zIndex: 100 
      }}>
        <h2 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 800, color: '#fff' }}>Top Performers</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.75rem' : '1.5rem' }}>
          {!isMobile && (
            <button style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff', padding: '10px 24px', borderRadius: '4px',
              fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer'
            }}>See More</button>
          )}
          <div style={{ display: 'flex', gap: '0.75rem', color: '#fff' }}>
             <ChevronLeft size={isMobile ? 28 : 36} style={{ cursor: 'pointer', opacity: 0.5 }} onClick={prevPlayer} />
             <ChevronRight size={isMobile ? 28 : 36} style={{ cursor: 'pointer' }} onClick={nextPlayer} />
          </div>
        </div>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'center' : 'flex-end',
        justifyContent: isMobile ? 'center' : 'space-between',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10,
        height: isMobile ? 'auto' : '450px'
      }}>
        
        {/* Left Side: Hidden on mobile or made smaller */}
        {!isMobile && (
          <div style={{ position: 'relative', width: '25%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            <div style={{
              position: 'absolute', bottom: '15%', left: '-10%', width: '450px', height: '450px',
              background: 'conic-gradient(from 0deg, #F5C842, #E91E8C, #38BDF8, #34D399, #F97316, #A78BFA, #F5C842)',
              borderRadius: '50%', opacity: 0.12, filter: 'blur(3px)', zIndex: 1
            }} />
            <div style={{ position: 'relative', width: '280px', height: '360px', zIndex: 5, opacity: 0.3 }}>
              <Image src={`/players/${leftPlayer.id}.png`} alt={leftPlayer.name} fill style={{ objectFit: 'contain', maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)' }} />
            </div>
          </div>
        )}

        {/* Featured Player Section */}
        <div style={{ width: isMobile ? '100%' : '50%', height: '100%', display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '2rem', position: 'relative', zIndex: 20 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activePlayer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: isMobile ? '1.5rem' : '2.5rem', width: '100%' }}
            >
              <div style={{ 
                position: 'relative', 
                width: isMobile ? '280px' : '450px', 
                height: isMobile ? '280px' : '550px', 
                flexShrink: 0, 
                marginTop: isMobile ? '0' : '-80px',
                borderRadius: isMobile ? '50%' : '0',
                overflow: isMobile ? 'hidden' : 'visible',
                border: isMobile ? '4px solid rgba(255,255,255,0.1)' : 'none'
              }}>
                <Image
                  src={`/players/${activePlayer.id}.png`}
                  alt={activePlayer.name}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))' }}
                  priority
                />
              </div>

              <div style={{ color: '#fff', textAlign: isMobile ? 'center' : 'left' }}>
                {/* Badge */}
                <div style={{ display: 'flex', justifyContent: isMobile ? 'center' : 'flex-start', marginBottom: '1.25rem' }}>
                   <div style={{
                     background: 'rgba(255, 255, 255, 0.05)',
                     border: '1px solid rgba(255, 255, 255, 0.15)',
                     padding: '6px 16px', borderRadius: '8px',
                     display: 'flex', alignItems: 'center', gap: '8px'
                   }}>
                     <span style={{ fontSize: isMobile ? '1rem' : '1.2rem' }}>🧢</span>
                     <span style={{ fontSize: isMobile ? '0.75rem' : '0.85rem', fontWeight: 800, textTransform: 'uppercase' }}>Orange Cap</span>
                   </div>
                </div>

                {/* Name & Runs */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'center' : 'flex-start' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      {!isMobile && <div style={{ fontSize: '7rem', fontWeight: 900, lineHeight: 1, color: '#fff', fontStyle: 'italic', opacity: 0.8 }}>1</div>}
                      <div>
                        <div style={{ fontSize: isMobile ? '1.1rem' : '1.6rem', fontWeight: 500, color: 'rgba(255,255,255,0.5)', marginBottom: '0.2rem' }}>
                           {activePlayer.name.split(' ')[0]}
                        </div>
                        <div style={{ fontSize: isMobile ? '2.5rem' : '5.5rem', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9 }}>
                           {activePlayer.name.split(' ')[1]}
                        </div>
                      </div>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginTop: '1rem' }}>
                      <span style={{ fontSize: isMobile ? '2.5rem' : '4rem', fontWeight: 900, color: '#F97316' }}>{activePlayer.runs}</span>
                      <span style={{ fontSize: isMobile ? '1rem' : '1.5rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)' }}>Runs</span>
                   </div>
                </div>

                {/* Stats Table */}
                <div style={{
                  marginTop: '2rem',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '1rem',
                  display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: isMobile ? '0.5rem' : '1.5rem',
                  background: 'rgba(255,255,255,0.02)',
                  width: '100%'
                }}>
                  {[
                    { label: 'M', value: activePlayer.matches },
                    { label: 'HS', value: activePlayer.hs },
                    { label: 'Avg', value: activePlayer.avg },
                    { label: '4/6\'S', value: activePlayer.foursSixes },
                    { label: "50/100'S", value: activePlayer.fiftyHundreds }
                  ].map(s => (
                    <div key={s.label} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 800 }}>{s.label}</div>
                      <div style={{ fontSize: isMobile ? '0.85rem' : '1.1rem', fontWeight: 900 }}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Hidden on mobile */}
        {!isMobile && (
          <div style={{ position: 'relative', width: '25%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            <div style={{
              position: 'absolute', bottom: '15%', right: '-10%', width: '450px', height: '450px',
              background: 'conic-gradient(from 0deg, #F5C842, #E91E8C, #38BDF8, #34D399, #F97316, #A78BFA, #F5C842)',
              borderRadius: '50%', opacity: 0.15, filter: 'blur(3px)', zIndex: 1, transform: 'rotate(180deg)'
            }} />
            <div style={{ position: 'relative', width: '280px', height: '360px', zIndex: 5, opacity: 0.3 }}>
              <Image src={`/players/${rightPlayer.id}.png`} alt={rightPlayer.name} fill style={{ objectFit: 'contain', maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 75%)' }} />
            </div>
          </div>
        )}
      </div>

      {/* Button Row */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: isMobile ? '2.5rem' : '4rem', position: 'relative', zIndex: 100 }}>
        <button style={{
          background: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
          color: '#fff',
          padding: isMobile ? '0.875rem 3rem' : '1.25rem 6rem',
          border: 'none',
          fontSize: isMobile ? '0.95rem' : '1.25rem',
          fontWeight: 800,
          fontStyle: 'italic',
          cursor: 'pointer',
          transform: 'skewX(-15deg)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
          transition: 'all 0.2s ease'
        }}>
          <span style={{ display: 'inline-block', transform: 'skewX(15deg)' }}>Full Leaderboard</span>
        </button>
      </div>
    </section>
  );
}
