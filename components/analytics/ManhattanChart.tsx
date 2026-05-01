'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { InningsData } from '@/lib/data/ipl-matches';
import { Team } from '@/lib/data/ipl-teams';

interface Props {
  innings1?: InningsData; innings2?: InningsData;
  team1: Team; team2: Team;
}

export default function ManhattanChart({ innings1, innings2, team1, team2 }: Props) {
  const data = (innings1?.overHistory ?? []).map((ov, i) => ({
    over: ov.over,
    [team1.shortName]: ov.runs,
    [team2.shortName]: innings2?.overHistory?.[i]?.runs ?? 0,
    w1: ov.wickets,
    w2: innings2?.overHistory?.[i]?.wickets ?? 0,
  }));

  return (
    <div className="chart-container">
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
          Manhattan Chart
        </h3>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Runs per over comparison</p>
      </div>
      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }} barSize={5}>
            <XAxis dataKey="over" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 8, fontSize: '0.75rem' }}
              labelFormatter={v => `Over ${v}`}
            />
            <Bar dataKey={team1.shortName} fill={team1.primaryColor} opacity={0.8} radius={[2, 2, 0, 0]} />
            <Bar dataKey={team2.shortName} fill={team2.primaryColor} opacity={0.8} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '0.75rem', fontSize: '0.72rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: team1.primaryColor, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)' }}>{team1.shortName}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: team2.primaryColor, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)' }}>{team2.shortName}</span>
        </div>
      </div>
    </div>
  );
}
