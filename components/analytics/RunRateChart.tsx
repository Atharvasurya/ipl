'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const DATA = [
  { over: 1, required: 8.9, current: 12.0 },
  { over: 2, required: 8.9, current: 10.0 },
  { over: 3, required: 8.8, current: 8.5 },
  { over: 4, required: 8.8, current: 9.8 },
  { over: 5, required: 8.7, current: 8.2 },
  { over: 6, required: 8.7, current: 7.0 },
  { over: 7, required: 8.8, current: 9.0 },
  { over: 8, required: 9.1, current: 8.0 },
  { over: 9, required: 9.0, current: 9.5 },
  { over: 10, required: 8.9, current: 8.3 },
  { over: 11, required: 8.8, current: 7.8 },
  { over: 12, required: 8.4, current: 8.05 },
];

export default function RunRateChart() {
  return (
    <div className="chart-container">
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
          Run Rate Analysis
        </h3>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Current RR vs Required RR — MI vs RCB (Live)</p>
      </div>
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={DATA} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="over" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: 'Over', position: 'insideBottom', offset: -3, fill: 'var(--text-muted)', fontSize: 10 }} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[5, 14]} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 8, fontSize: '0.75rem' }}
              labelFormatter={v => `Over ${v}`}
              formatter={(value, name) => [Number(value).toFixed(2), name === 'required' ? 'Required RR' : 'Current RR']}
            />
            <Line type="monotone" dataKey="required" stroke="var(--accent-red)" strokeWidth={2} dot={false} strokeDasharray="6 3" name="required" />
            <Line type="monotone" dataKey="current" stroke="var(--accent-green)" strokeWidth={2.5} dot={{ fill: 'var(--accent-green)', r: 3 }} name="current" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '0.75rem', fontSize: '0.72rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 20, height: 2, background: 'var(--accent-green)', display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)' }}>Current RR</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 20, height: 2, background: 'var(--accent-red)', display: 'inline-block', borderTop: '2px dashed' }} />
          <span style={{ color: 'var(--text-secondary)' }}>Required RR</span>
        </div>
      </div>
    </div>
  );
}
