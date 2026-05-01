'use client';
import { Match } from '@/lib/data/ipl-matches';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import { useCountdown } from '@/lib/hooks/useIPL';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';

interface Props { upcoming: Match[]; }

function CountdownBadge({ date, time }: { date: string; time: string }) {
  'use client';
  // Server-safe static version
  const target = new Date(`${date}T${time.replace(' IST', '')}:00`);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const display = days > 0 ? `in ${days}d ${hours}h` : `in ${hours}h`;
  return (
    <span style={{
      fontSize: '0.68rem', fontFamily: 'var(--font-mono)',
      color: 'var(--accent-cyan)', fontWeight: 600,
    }}>{display}</span>
  );
}

export default function ScheduleStrip({ upcoming }: Props) {
  return (
    <div className="glass-card" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <Calendar size={16} color="var(--accent-cyan)" />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem' }}>Upcoming Matches</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {upcoming.slice(0, 3).map(m => {
          const t1 = IPL_TEAMS.find(t => t.id === m.team1Id)!;
          const t2 = IPL_TEAMS.find(t => t.id === m.team2Id)!;
          return (
            <Link key={m.id} href={`/matches/${m.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                padding: '0.875rem', borderRadius: 12,
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease, background 0.2s ease',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.25)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-secondary)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className="badge badge-upcoming">Upcoming</span>
                  <CountdownBadge date={m.date} time={m.time} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: `${t1.primaryColor}25`,
                      border: `1px solid ${t1.primaryColor}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.65rem', fontWeight: 800, color: t1.primaryColor,
                      fontFamily: 'var(--font-heading)',
                    }}>{t1.shortName}</div>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{t1.shortName}</span>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>vs</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{t2.shortName}</span>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: `${t2.primaryColor}25`,
                      border: `1px solid ${t2.primaryColor}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.65rem', fontWeight: 800, color: t2.primaryColor,
                      fontFamily: 'var(--font-heading)',
                    }}>{t2.shortName}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.375rem' }}>
                  <MapPin size={10} color="var(--text-muted)" />
                  <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{m.venue} • {m.time}</span>
                </div>
                {/* Win probability preview */}
                {m.winProb && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', marginBottom: '3px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Pre-match: {t1.shortName} {m.winProb.team1}%</span>
                      <span style={{ color: 'var(--text-muted)' }}>{t2.shortName} {m.winProb.team2}%</span>
                    </div>
                    <div style={{ height: 3, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${m.winProb.team1}%`, background: t1.primaryColor, borderRadius: 2 }} />
                    </div>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
