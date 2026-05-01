'use client';
import { Match } from '@/lib/data/ipl-matches';
import { Target, TrendingUp, Zap, Clock, Users, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Props { match: Match; }

export default function QuickStats({ match }: Props) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const stats = [
    { label: 'Current RR', value: '8.45', icon: TrendingUp, color: '#34D399' },
    { label: 'Projected', value: '184', icon: Target, color: '#F97316' },
    { label: 'Last 5 Overs', value: '42/1', icon: Clock, color: '#38BDF8' },
    { label: 'Powerplay', value: '52/1', icon: Zap, color: '#F5C842' },
    { label: 'Partnership', value: '45 (32)', icon: Users, color: '#A78BFA' },
    { label: 'Defend Prob', value: '62%', icon: Shield, color: '#E91E8C' },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(6, 1fr)',
      gap: isMobile ? '1rem' : '1.25rem',
      marginTop: '1.5rem'
    }}>
      {stats.map((stat, i) => (
        <div key={i} style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '1.25rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transition: 'all 0.2s ease'
        }}>
          <div style={{ 
            background: `${stat.color}15`, 
            color: stat.color, 
            width: '40px', height: '40px', 
            borderRadius: '10px', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '0.75rem'
          }}>
            <stat.icon size={20} />
          </div>
          <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '0.05em' }}>
            {stat.label}
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#fff' }}>
            {stat.value}
          </div>
        </div>
      ))}
    </div>
  );
}
