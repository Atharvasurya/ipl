import { getMatchById, MATCHES } from '@/lib/data/ipl-matches';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import { notFound } from 'next/navigation';
import ScorecardView from '@/components/match/ScorecardView';
import WinProbabilityGraph from '@/components/match/WinProbabilityGraph';
import ManhattanChart from '@/components/analytics/ManhattanChart';
import WormGraph from '@/components/analytics/WormGraph';
import AIInsightCard from '@/components/ai/AIInsightCard';
import LiveMatchHero from '@/components/match/LiveMatchHero';

interface Props { params: Promise<{ matchId: string }>; }

export async function generateStaticParams() {
  return MATCHES.map(m => ({ matchId: m.id }));
}

export default async function MatchDetailPage({ params }: Props) {
  const { matchId } = await params;
  const match = getMatchById(matchId);
  if (!match) notFound();

  const t1 = IPL_TEAMS.find(t => t.id === match.team1Id)!;
  const t2 = IPL_TEAMS.find(t => t.id === match.team2Id)!;

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '1.5rem 1.5rem 4rem' }}>
      {/* Match header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <a href="/matches" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'none' }}>← Matches</a>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Match {match.matchNo}</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800 }}>
          {t1.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>vs</span> {t2.name}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
          {match.venue} • {match.date} • {match.time}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1.25rem' }}>
        {/* Main panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {match.status === 'live' && <LiveMatchHero match={match} team1={t1} team2={t2} />}
          <WinProbabilityGraph match={match} team1={t1} team2={t2} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <ManhattanChart innings1={match.innings1} innings2={match.innings2} team1={t1} team2={t2} />
            <WormGraph innings1={match.innings1} innings2={match.innings2} team1={t1} team2={t2} />
          </div>
          <ScorecardView match={match} team1={t1} team2={t2} />
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <AIInsightCard insight={match.aiInsight ?? 'AI analysis loading...'} team1={t1} team2={t2} />

          {/* Match info */}
          <div style={{ padding: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.875rem' }}>Match Details</h3>
            {[
              { label: 'Match No.', value: `#${match.matchNo}` },
              { label: 'Status', value: match.status.toUpperCase() },
              { label: 'Venue', value: match.venue },
              { label: 'Date', value: match.date },
              { label: 'Time', value: match.time },
              match.tossWinner ? { label: 'Toss', value: `${match.tossWinner === t1.id ? t1.shortName : t2.shortName} elected to ${match.tossDecision}` } : null,
              match.result ? { label: 'Result', value: match.result } : null,
              match.playerOfMatch ? { label: 'Player of Match', value: match.playerOfMatch } : null,
            ].filter(Boolean).map(row => (
              <div key={row!.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.375rem 0', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{row!.label}</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500, textAlign: 'right', maxWidth: '55%' }}>{row!.value}</span>
              </div>
            ))}
          </div>

          {/* What if simulator */}
          <div style={{ padding: '1.25rem', background: 'linear-gradient(135deg, rgba(0,212,255,0.06), transparent)', border: '1px solid rgba(0,212,255,0.15)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.625rem' }}>
              🧪 What If Simulator
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.875rem' }}>
              Explore how probability changes with different scenarios
            </p>
            {[
              { label: 'If next over = 20 runs', prob: '+12% batting team', icon: '📈' },
              { label: 'If wicket next ball', prob: '-18% batting team', icon: '🔴' },
              { label: 'If 6 dot balls', prob: '-8% batting team', icon: '📉' },
            ].map(s => (
              <div key={s.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.5rem 0.625rem', borderRadius: 8, marginBottom: '0.375rem',
                background: 'var(--bg-secondary)', cursor: 'pointer',
                transition: 'background 0.15s ease',
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{s.icon} {s.label}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, fontFamily: 'var(--font-mono)', color: s.prob.startsWith('+') ? 'var(--accent-green)' : 'var(--accent-red)' }}>{s.prob}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
