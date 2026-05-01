'use client';
import { IPL_PLAYERS } from '@/lib/data/ipl-players';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import { Zap } from 'lucide-react';

export default function PlayersTable() {
  const sorted = [...IPL_PLAYERS].sort((a, b) => b.impactScore - a.impactScore);
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }}>
          <thead>
            <tr style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
              {['#', 'Player', 'Team', 'Role', 'M', 'Runs', 'Avg', 'SR', 'Wkts', 'Eco', 'Form', 'Impact'].map(h => (
                <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, idx) => {
              const team = IPL_TEAMS.find(t => t.id === p.teamId)!;
              return (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.15s ease', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                >
                  <td style={{ padding: '0.75rem 1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{idx + 1}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{p.name}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{p.nationality} • #{p.jerseyNo}</div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: team.primaryColor, display: 'inline-block' }} />
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: team.primaryColor }}>{team.shortName}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{
                      padding: '2px 8px', borderRadius: 6,
                      background: p.role === 'Bowler' ? 'rgba(255,51,102,0.1)' : p.role === 'Batsman' ? 'rgba(0,212,255,0.1)' : p.role === 'All-Rounder' ? 'rgba(255,107,53,0.1)' : 'rgba(157,78,221,0.1)',
                      color: p.role === 'Bowler' ? 'var(--accent-red)' : p.role === 'Batsman' ? 'var(--accent-cyan)' : p.role === 'All-Rounder' ? 'var(--accent-orange)' : 'var(--accent-purple)',
                      fontSize: '0.65rem', fontWeight: 600,
                    }}>
                      {p.role === 'Wicket-Keeper' ? 'WK' : p.role}
                    </span>
                  </td>
                  {[p.season2026.matches, p.season2026.runs || '-', p.season2026.avg > 0 ? p.season2026.avg.toFixed(1) : '-', p.season2026.sr > 0 ? p.season2026.sr.toFixed(1) : '-', p.season2026.wickets || '-', p.season2026.economy > 0 ? p.season2026.economy.toFixed(1) : '-'].map((v, i) => (
                    <td key={i} style={{ padding: '0.75rem 1rem', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{v}</td>
                  ))}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                      <div style={{ width: 50, height: 4, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${p.season2026.formRating}%`, background: p.season2026.formRating >= 90 ? 'var(--accent-green)' : p.season2026.formRating >= 75 ? 'var(--accent-cyan)' : 'var(--accent-orange)', borderRadius: 2 }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{p.season2026.formRating}</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Zap size={12} color={p.impactScore >= 90 ? 'var(--accent-yellow)' : 'var(--text-muted)'} fill={p.impactScore >= 90 ? 'var(--accent-yellow)' : 'transparent'} />
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '0.85rem', color: p.impactScore >= 90 ? 'var(--accent-yellow)' : 'var(--text-primary)' }}>
                        {p.impactScore}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
