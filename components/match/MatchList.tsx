'use client';
import { MATCHES } from '@/lib/data/ipl-matches';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import Link from 'next/link';
import { MapPin, Trophy } from 'lucide-react';

function MatchRow({ match }: { match: (typeof MATCHES)[0] }) {
  const t1 = IPL_TEAMS.find(t => t.id === match.team1Id)!;
  const t2 = IPL_TEAMS.find(t => t.id === match.team2Id)!;
  return (
    <Link href={`/matches/${match.id}`} style={{ textDecoration: 'none', display: 'block', marginBottom: '0.75rem' }}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)', padding: '1.25rem',
        transition: 'all 0.2s ease', cursor: 'pointer',
      }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.2)';
          (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
          (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)';
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${t1.primaryColor}25`, border: `2px solid ${t1.primaryColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.7rem', color: t1.primaryColor }}>{t1.shortName}</div>
              <span style={{ fontWeight: 700, fontSize: '0.9rem', color: match.winnerId === t1.id ? 'var(--accent-green)' : 'var(--text-primary)' }}>{t1.shortName}</span>
              {match.innings1 && <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{match.innings1.runs}/{match.innings1.wickets}</span>}
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>vs</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {match.innings2 && <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{match.innings2.runs}/{match.innings2.wickets}</span>}
              <span style={{ fontWeight: 700, fontSize: '0.9rem', color: match.winnerId === t2.id ? 'var(--accent-green)' : 'var(--text-primary)' }}>{t2.shortName}</span>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${t2.primaryColor}25`, border: `2px solid ${t2.primaryColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.7rem', color: t2.primaryColor }}>{t2.shortName}</div>
            </div>
          </div>
          <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span className={`badge badge-${match.status}`}>{match.status.toUpperCase()}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.72rem', color: 'var(--text-muted)', justifyContent: 'flex-end' }}>
              <MapPin size={10} />{match.venue}
            </div>
            {match.result && <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)' }}>{match.result}</div>}
          </div>
        </div>
        {match.winProb && match.status !== 'completed' && (
          <div style={{ marginTop: '0.875rem', paddingTop: '0.875rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: '4px' }}>
              <span style={{ color: 'var(--text-muted)' }}>{t1.shortName} {match.winProb.team1}%</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--accent-purple)' }}>🤖 AI Prediction</span>
              <span style={{ color: 'var(--text-muted)' }}>{t2.shortName} {match.winProb.team2}%</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${match.winProb.team1}%`, background: t1.primaryColor, borderRadius: 2 }} />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function MatchList() {
  const live = MATCHES.filter(m => m.status === 'live');
  const upcoming = MATCHES.filter(m => m.status === 'upcoming');
  const completed = MATCHES.filter(m => m.status === 'completed');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {live.length > 0 && (
        <section>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-red)', animation: 'live-pulse 1.5s infinite', display: 'inline-block' }} />
            Live Now
          </h2>
          {live.map(m => <MatchRow key={m.id} match={m} />)}
        </section>
      )}
      <section>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent-cyan)' }}>📅 Upcoming</h2>
        {upcoming.map(m => <MatchRow key={m.id} match={m} />)}
      </section>
      <section>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>✓ Completed</h2>
        {completed.map(m => <MatchRow key={m.id} match={m} />)}
      </section>
    </div>
  );
}
