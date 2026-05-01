'use client';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const DATA = [
  { attribute: 'Batting', Kohli: 97, Gill: 89 },
  { attribute: 'Power Hit', Kohli: 82, Gill: 85 },
  { attribute: 'Consistency', Kohli: 95, Gill: 88 },
  { attribute: 'Pressure', Kohli: 92, Gill: 84 },
  { attribute: 'Form', Kohli: 95, Gill: 96 },
  { attribute: 'IPL Exp.', Kohli: 98, Gill: 72 },
];

export default function PlayerRadar() {
  return (
    <div className="chart-container">
      <div style={{ marginBottom: '0.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
          Player Comparison
        </h3>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Virat Kohli vs Shubman Gill — AI Ratings</p>
      </div>
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={DATA} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="attribute" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
            <Radar name="Kohli" dataKey="Kohli" stroke="var(--accent-red)" fill="var(--accent-red)" fillOpacity={0.15} strokeWidth={2} />
            <Radar name="Gill" dataKey="Gill" stroke="var(--accent-cyan)" fill="var(--accent-cyan)" fillOpacity={0.15} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', fontSize: '0.72rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent-red)', display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)' }}>Virat Kohli</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent-cyan)', display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)' }}>Shubman Gill</span>
        </div>
      </div>
    </div>
  );
}
