import type { Metadata } from 'next';
import RunRateChart from '@/components/analytics/RunRateChart';
import PlayerRadar from '@/components/analytics/PlayerRadar';
import HeadToHead from '@/components/analytics/HeadToHead';
import VenueHeatmap from '@/components/analytics/VenueHeatmap';
import { BarChart2, Activity, Map, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Analytics | IPL 2026 Deep Stats',
  description: 'Advanced cricket analytics — run rate trends, player comparisons, venue heatmaps, and head-to-head records.',
};

export default function AnalyticsPage() {
  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
          Analytics <span style={{ color: 'var(--accent-cyan)' }}>Dashboard</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Deep cricket intelligence — Bloomberg Terminal for IPL</p>
      </div>

      {/* Key metrics row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.875rem', marginBottom: '1.5rem' }}>
        {[
          { icon: '🏏', label: 'Avg 1st Innings', value: '178.3', sub: 'IPL 2026', color: 'var(--accent-orange)' },
          { icon: '🎯', label: 'Chase Success Rate', value: '51.2%', sub: 'This season', color: 'var(--accent-cyan)' },
          { icon: '⚡', label: 'Highest Score', value: '247/3', sub: 'SRH vs KKR', color: 'var(--accent-yellow)' },
          { icon: '🔴', label: 'Most Wickets', value: 'Bumrah 24', sub: '11 matches', color: 'var(--accent-red)' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize: '1.25rem', marginBottom: '0.375rem' }}>{s.icon}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.2rem', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.25rem' }}>{s.label}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
        <RunRateChart />
        <PlayerRadar />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        <HeadToHead />
        <VenueHeatmap />
      </div>
    </div>
  );
}
