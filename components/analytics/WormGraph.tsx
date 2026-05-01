'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { InningsData } from '@/lib/data/ipl-matches';
import { Team } from '@/lib/data/ipl-teams';

interface Props {
  innings1?: InningsData; innings2?: InningsData;
  team1: Team; team2: Team;
}

export default function WormGraph({ innings1, innings2, team1, team2 }: Props) {
  let cum1 = 0; let cum2 = 0;
  const data = Array.from({ length: 20 }, (_, i) => {
    const ov1 = innings1?.overHistory?.[i];
    const ov2 = innings2?.overHistory?.[i];
    cum1 += ov1?.runs ?? 0;
    cum2 += ov2?.runs ?? 0;
    return { over: i + 1, [team1.shortName]: cum1 || null, [team2.shortName]: cum2 || null };
  });

  return (
    <div className="chart-container">
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
          Worm Graph
        </h3>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Cumulative runs progression</p>
      </div>
      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <XAxis dataKey="over" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 8, fontSize: '0.75rem' }}
              labelFormatter={v => `Over ${v}`}
            />
            <Line type="monotone" dataKey={team1.shortName} stroke={team1.primaryColor} strokeWidth={2} dot={false} connectNulls />
            <Line type="monotone" dataKey={team2.shortName} stroke={team2.primaryColor} strokeWidth={2} dot={false} connectNulls strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '0.75rem', fontSize: '0.72rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 16, height: 2, background: team1.primaryColor, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)' }}>{team1.shortName}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 16, height: 2, background: team2.primaryColor, display: 'inline-block', borderTop: '2px dashed' }} />
          <span style={{ color: 'var(--text-secondary)' }}>{team2.shortName}</span>
        </div>
      </div>
    </div>
  );
}
