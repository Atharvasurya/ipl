'use client';
import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Match } from '@/lib/data/ipl-matches';
import { Team } from '@/lib/data/ipl-teams';

interface Props { match: Match; team1: Team; team2: Team; }

// Generate probability history over overs
function generateProbHistory(innings1Runs: number, overHistory: { over: number; runs: number; wickets: number }[], team1Color: string, team2Color: string) {
  let cumRuns = 0; let cumWickets = 0;
  const target = innings1Runs + 1;
  return overHistory.map((oh, i) => {
    cumRuns += oh.runs; cumWickets += oh.wickets;
    const overs = i + 1;
    const oversLeft = 20 - overs;
    const runsNeeded = target - cumRuns;
    const rrr = oversLeft > 0 ? (runsNeeded / (oversLeft * 6)) * 6 : 99;
    const crr = cumRuns / overs;
    const rrDelta = crr - rrr;
    const wicketPenalty = cumWickets * 4;
    const progressBonus = (overs / 20) * 15;
    const rawScore = rrDelta * 8 - wicketPenalty + progressBonus;
    const team2Prob = Math.round(Math.max(5, Math.min(95, 50 + rawScore)));
    return { over: overs, team1: 100 - team2Prob, team2: team2Prob, event: oh.wickets > 0 ? 'W' : undefined };
  });
}

const CustomTooltip = ({ active, payload, label, team1, team2 }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)',
      borderRadius: 10, padding: '0.625rem 0.875rem', fontSize: '0.8rem',
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Over {label}</div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <span style={{ color: team1.primaryColor }}>{team1.shortName}: <strong>{payload[0]?.value}%</strong></span>
        <span style={{ color: team2.primaryColor }}>{team2.shortName}: <strong>{payload[1]?.value}%</strong></span>
      </div>
    </div>
  );
};

export default function WinProbabilityGraph({ match, team1, team2 }: Props) {
  const [data, setData] = useState<ReturnType<typeof generateProbHistory>>([]);

  useEffect(() => {
    const history = match.innings2?.overHistory ?? [];
    setData(generateProbHistory(match.innings1?.runs ?? 0, history, team1.primaryColor, team2.primaryColor));
  }, [match, team1, team2]);

  return (
    <div className="chart-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>
            Win Probability
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI-powered over-by-over prediction</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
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

      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={team1.primaryColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={team1.primaryColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={team2.primaryColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={team2.primaryColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="over" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
            <Tooltip content={<CustomTooltip team1={team1} team2={team2} />} />
            <ReferenceLine y={50} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
            <Area type="monotone" dataKey="team1" stroke={team1.primaryColor} strokeWidth={2} fill="url(#grad1)" dot={false} />
            <Area type="monotone" dataKey="team2" stroke={team2.primaryColor} strokeWidth={2} fill="url(#grad2)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Key turning points */}
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {data.filter((_, i) => i === 4 || i === 7 || i === 11).map((pt, i) => (
          <div key={i} style={{
            padding: '3px 10px', borderRadius: 6,
            background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)',
            fontSize: '0.7rem', color: 'var(--text-secondary)',
          }}>
            Ov {pt.over}: {team2.shortName} {pt.team2}%
          </div>
        ))}
      </div>
    </div>
  );
}
