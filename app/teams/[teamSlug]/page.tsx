import { getTeamBySlug } from '@/lib/data/ipl-teams';
import { getPlayersByTeam } from '@/lib/data/ipl-players';
import { notFound } from 'next/navigation';
import { Brain, Trophy, MapPin, User } from 'lucide-react';
import type { Metadata } from 'next';
import SquadGrid from '@/components/team/SquadGrid';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';

interface Props { params: Promise<{ teamSlug: string }>; }

export async function generateStaticParams() {
  return IPL_TEAMS.map((team) => ({
    teamSlug: team.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { teamSlug } = await params;
  const team = getTeamBySlug(teamSlug);
  if (!team) return { title: 'Team Not Found' };
  return { title: `${team.name} | IPL 2026`, description: team.description };
}

export default async function TeamPage({ params }: Props) {
  const { teamSlug } = await params;
  const team = getTeamBySlug(teamSlug);
  if (!team) notFound();
  const players = getPlayersByTeam(team.id);

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', paddingBottom: '4rem' }}>
      {/* Hero header */}
      <div style={{
        padding: '3rem 1.5rem 2rem',
        background: `linear-gradient(135deg, ${team.primaryColor}15 0%, transparent 60%)`,
        borderBottom: '1px solid var(--border-subtle)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: -80, top: -80, width: 400, height: 400, borderRadius: '50%', background: `radial-gradient(circle, ${team.primaryColor}12 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ width: 100, height: 100, borderRadius: 24, background: `linear-gradient(135deg, ${team.primaryColor}40, ${team.primaryColor}10)`, border: `3px solid ${team.primaryColor}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.5rem', color: team.primaryColor, boxShadow: `0 0 40px ${team.primaryColor}30` }}>
              {team.shortName}
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '0.5rem' }}>{team.name}</h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><MapPin size={14} /> {team.homeVenue}, {team.city}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Trophy size={14} color="var(--accent-yellow)" /><span style={{ color: 'var(--accent-yellow)', fontWeight: 600 }}>{team.titlesWon} Titles</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><User size={14} /> Captain: {team.captain}</div>
              </div>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 600 }}>{team.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1.5rem' }}>
          {/* Main content — Squad (client) + Stats table */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>Squad</h2>
              <SquadGrid players={players} teamColor={team.primaryColor} />
            </div>

            {/* Season 2026 stats */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>2026 Season Stats</h2>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        {['Player', 'M', 'Runs', 'Avg', 'SR', 'Wkts', 'Eco', 'Form'].map(h => (
                          <th key={h} style={{ padding: '0.625rem 0.875rem', textAlign: 'left', fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[...players].sort((a, b) => b.season2026.formRating - a.season2026.formRating).map((p, i) => (
                        <tr key={p.id} style={{ borderBottom: '1px solid var(--border-subtle)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                          <td style={{ padding: '0.625rem 0.875rem' }}>
                            <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-primary)' }}>{p.name}</div>
                            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{p.role}</div>
                          </td>
                          {[p.season2026.matches, p.season2026.runs || '-', p.season2026.avg > 0 ? p.season2026.avg.toFixed(1) : '-', p.season2026.sr > 0 ? p.season2026.sr.toFixed(1) : '-', p.season2026.wickets || '-', p.season2026.economy > 0 ? p.season2026.economy.toFixed(1) : '-'].map((v, vi) => (
                            <td key={vi} style={{ padding: '0.625rem 0.875rem', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{v}</td>
                          ))}
                          <td style={{ padding: '0.625rem 0.875rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                              <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: `${p.season2026.formRating}%`, background: p.season2026.formRating >= 85 ? 'var(--accent-green)' : p.season2026.formRating >= 70 ? 'var(--accent-cyan)' : 'var(--accent-orange)', borderRadius: 2 }} />
                              </div>
                              <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', minWidth: 24 }}>{p.season2026.formRating}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1.25rem', background: 'linear-gradient(135deg, rgba(157,78,221,0.1), rgba(0,212,255,0.05))', border: '1px solid rgba(157,78,221,0.2)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
                <Brain size={16} color="var(--accent-purple)" />
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem' }}>AI Team Analysis</h3>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1rem' }}>{team.aiInsight}</p>
              <div style={{ marginBottom: '0.875rem' }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--accent-green)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem', fontWeight: 600 }}>✓ Strengths</div>
                {team.strengths.map(s => <div key={s} style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', padding: '0.2rem 0', borderBottom: '1px solid var(--border-subtle)' }}>{s}</div>)}
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--accent-red)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem', fontWeight: 600 }}>✗ Areas to Improve</div>
                {team.weaknesses.map(w => <div key={w} style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', padding: '0.2rem 0', borderBottom: '1px solid var(--border-subtle)' }}>{w}</div>)}
              </div>
            </div>
            <div style={{ padding: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.875rem' }}>Team Info</h3>
              {[{ label: 'Captain', value: team.captain }, { label: 'Coach', value: team.coach }, { label: 'Home Ground', value: team.homeVenue }, { label: 'City', value: team.city }, { label: 'Founded', value: String(team.founded) }, { label: 'Titles', value: `${team.titlesWon} 🏆` }].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.82rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{row.label}</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
