'use client';
import { Player } from '@/lib/data/ipl-players';

interface Props { players: Player[]; teamColor: string; }

const ROLE_ORDER = ['Batsman', 'Wicket-Keeper', 'All-Rounder', 'Bowler'];

export default function SquadGrid({ players, teamColor }: Props) {
  return (
    <div>
      {ROLE_ORDER.map(role => {
        const rolePlayers = players.filter(p => p.role === role);
        if (!rolePlayers.length) return null;
        return (
          <div key={role} style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
              {role}s
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.625rem' }}>
              {rolePlayers.map(p => (
                <div key={p.id} style={{
                  padding: '0.875rem', borderRadius: 12,
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  transition: 'all 0.2s ease', cursor: 'pointer',
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${teamColor}40`;
                    (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
                    (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)';
                  }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${teamColor}20`, border: `1px solid ${teamColor}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.7rem', color: teamColor }}>
                    {p.jerseyNo}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>{p.name}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{p.nationality} • {p.battingStyle.split('-')[0]}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem', color: teamColor }}>{p.impactScore}</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>Impact</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
