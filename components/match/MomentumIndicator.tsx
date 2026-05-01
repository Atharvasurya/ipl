'use client';
import { useLiveMatchSimulator, useWinProbability } from '@/lib/hooks/useIPL';
import { Match } from '@/lib/data/ipl-matches';
import { Team } from '@/lib/data/ipl-teams';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface Props { match: Match; team1: Team; team2: Team; }

export default function MomentumIndicator({ match, team1, team2 }: Props) {
  const { liveRuns, liveWickets, liveOvers } = useLiveMatchSimulator(match.innings2);
  const { battingTeamProb } = useWinProbability(match.innings1?.runs ?? 0, liveRuns, liveWickets, liveOvers);

  // Compute momentum from last 3 over data
  const overHistory = match.innings2?.overHistory ?? [];
  const last3 = overHistory.slice(-3);
  const prev3 = overHistory.slice(-6, -3);
  const recentAvg = last3.reduce((s, o) => s + o.runs, 0) / Math.max(last3.length, 1);
  const prevAvg = prev3.reduce((s, o) => s + o.runs, 0) / Math.max(prev3.length, 1);

  const momentum = recentAvg > prevAvg + 1.5 ? 'rising' : recentAvg < prevAvg - 1.5 ? 'falling' : 'neutral';

  const MomentumIcon = momentum === 'rising' ? TrendingUp : momentum === 'falling' ? TrendingDown : Minus;
  const momentumColor = momentum === 'rising' ? 'var(--accent-green)' : momentum === 'falling' ? 'var(--accent-red)' : 'var(--text-muted)';
  const momentumLabel = momentum === 'rising' ? `${team2.shortName} surging` : momentum === 'falling' ? `${team2.shortName} under pressure` : 'Balanced contest';

  return (
    <div className="glass-card" style={{ padding: '1.25rem' }}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
        Momentum Meter
      </h3>

      {/* Big momentum display */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%', margin: '0 auto 0.75rem',
          background: `${momentumColor}15`,
          border: `2px solid ${momentumColor}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <MomentumIcon size={28} color={momentumColor} />
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: momentumColor }}>
          {momentum.toUpperCase()}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{momentumLabel}</div>
      </div>

      {/* Last 3 overs */}
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last 3 overs</div>
        <div style={{ display: 'flex', gap: '0.375rem' }}>
          {last3.map((ov, i) => (
            <div key={i} style={{
              flex: 1, padding: '0.5rem 0.25rem', borderRadius: 8,
              background: 'var(--bg-secondary)', textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1rem', color: ov.runs >= 12 ? 'var(--accent-orange)' : ov.runs >= 8 ? 'var(--accent-cyan)' : 'var(--text-primary)' }}>
                {ov.runs}
              </div>
              {ov.wickets > 0 && (
                <div style={{ fontSize: '0.6rem', color: 'var(--accent-red)', fontWeight: 600 }}>W</div>
              )}
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>ov {ov.over}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team momentum bars */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.75rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>{team1.shortName}</span>
          <span style={{ color: 'var(--text-secondary)' }}>{team2.shortName}</span>
        </div>
        <div style={{ height: 6, borderRadius: 3, background: 'var(--border-subtle)', overflow: 'hidden', position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, height: '100%',
            width: `${100 - battingTeamProb}%`,
            background: `linear-gradient(90deg, ${team1.primaryColor}, ${team1.primaryColor}80)`,
            transition: 'width 1s ease',
          }} />
          <div style={{
            position: 'absolute', right: 0, top: 0, height: '100%',
            width: `${battingTeamProb}%`,
            background: `linear-gradient(90deg, ${team2.primaryColor}80, ${team2.primaryColor})`,
            transition: 'width 1s ease',
          }} />
        </div>
      </div>
    </div>
  );
}
