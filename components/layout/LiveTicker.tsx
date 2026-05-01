'use client';
import { useLiveTicker } from '@/lib/hooks/useIPL';
import { TrendingUp, Zap, Info, Star } from 'lucide-react';

export default function LiveTicker() {
  const tickerItems = useLiveTicker();

  return (
    <div className="ticker-wrap" style={{
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      background: 'rgba(12, 22, 40, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      position: 'relative',
      zIndex: 50
    }}>
      <div className="ticker-content" style={{ display: 'flex', alignItems: 'center' }}>
        {/* Double the items for seamless loop */}
        {[...tickerItems, ...tickerItems].map((item, i) => {
          const Icon = item.type === 'milestone' ? Star : item.type === 'insight' ? Info : Zap;
          const color = item.type === 'milestone' ? 'var(--ipl-gold)' : item.type === 'insight' ? 'var(--accent-cyan)' : 'var(--ipl-orange)';

          return (
            <div key={i} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0 2rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.7)',
              letterSpacing: '0.01em'
            }}>
              <Icon size={14} style={{ color }} strokeWidth={2.5} />
              <span style={{ textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', fontSize: '0.65rem' }}>{item.type}:</span>
              <span>{item.text}</span>
              <span style={{ margin: '0 1rem', opacity: 0.1, color: '#fff' }}>|</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
