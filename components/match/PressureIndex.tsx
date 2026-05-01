'use client';
import { useLiveMatchSimulator, useWinProbability } from '@/lib/hooks/useIPL';
import { calculatePressureIndex, getPressureLabel } from '@/lib/utils/cricket-math';
import { Match } from '@/lib/data/ipl-matches';

interface Props { match: Match; }

export default function PressureIndex({ match }: Props) {
  const { liveRuns, liveWickets, liveOvers } = useLiveMatchSimulator(match.innings2);
  const { rrr, crr } = useWinProbability(match.innings1?.runs ?? 0, liveRuns, liveWickets, liveOvers);
  const pressure = calculatePressureIndex(liveWickets, rrr, crr, liveOvers);
  const { label, className } = getPressureLabel(pressure);

  // Gauge arc (SVG)
  const radius = 54;
  const circumference = Math.PI * radius;
  const arc = (pressure / 100) * circumference;

  const gaugColor = pressure < 25 ? '#00FF88' : pressure < 50 ? '#FFD60A' : pressure < 75 ? '#FF6B35' : '#FF3366';

  return (
    <div className="glass-card" style={{ padding: '1.25rem' }}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
        Pressure Index
      </h3>

      {/* SVG Gauge */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}>
        <svg width={130} height={80} viewBox="0 0 130 80">
          {/* Background arc */}
          <path
            d="M 10 70 A 55 55 0 0 1 120 70"
            fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10} strokeLinecap="round"
          />
          {/* Progress arc */}
          <path
            d="M 10 70 A 55 55 0 0 1 120 70"
            fill="none" stroke={gaugColor} strokeWidth={10} strokeLinecap="round"
            strokeDasharray={`${arc} ${circumference}`}
            style={{ transition: 'stroke-dasharray 1s ease, stroke 0.5s ease', filter: `drop-shadow(0 0 6px ${gaugColor}60)` }}
          />
          {/* Center text */}
          <text x="65" y="62" textAnchor="middle" fill="var(--text-primary)" fontSize="20" fontWeight="800" fontFamily="'JetBrains Mono', monospace">
            {pressure}
          </text>
        </svg>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '0.875rem' }}>
        <span className={`pressure-label ${className}`} style={{
          fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: gaugColor,
        }}>
          {label} Pressure
        </span>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
          Batting team under {label.toLowerCase()} stress
        </div>
      </div>

      {/* Factors */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        {[
          { label: 'Wickets', value: liveWickets, max: 10, color: 'var(--accent-red)' },
          { label: 'Rate Gap', value: Math.round(Math.max(0, rrr - crr) * 10), max: 40, color: 'var(--accent-orange)' },
          { label: 'Game Stage', value: Math.round((liveOvers / 20) * 100), max: 100, color: 'var(--accent-cyan)' },
        ].map(f => (
          <div key={f.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '2px' }}>
              <span style={{ color: 'var(--text-muted)' }}>{f.label}</span>
              <span style={{ color: f.color, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{f.value}</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${Math.min(100, (f.value / f.max) * 100)}%`, background: f.color, borderRadius: 2, transition: 'width 0.8s ease' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
