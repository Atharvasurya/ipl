import { IPL_TEAMS } from '@/lib/data/ipl-teams';

const HEAD_TO_HEAD = [
  { t1: 'mi', t2: 'csk', t1Wins: 20, t2Wins: 19, total: 39 },
  { t1: 'rcb', t2: 'mi', t1Wins: 14, t2Wins: 20, total: 34 },
  { t1: 'kkr', t2: 'rcb', t1Wins: 16, t2Wins: 12, total: 28 },
  { t1: 'gt', t2: 'csk', t1Wins: 4, t2Wins: 2, total: 6 },
  { t1: 'rr', t2: 'dc', t1Wins: 11, t2Wins: 13, total: 24 },
];

export default function HeadToHead() {
  return (
    <div className="chart-container">
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
          Head-to-Head Records
        </h3>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Historical rivalry stats across all IPL seasons</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {HEAD_TO_HEAD.map(h2h => {
          const t1 = IPL_TEAMS.find(t => t.id === h2h.t1)!;
          const t2 = IPL_TEAMS.find(t => t.id === h2h.t2)!;
          const t1Pct = Math.round((h2h.t1Wins / h2h.total) * 100);
          const t2Pct = 100 - t1Pct;
          return (
            <div key={`${h2h.t1}-${h2h.t2}`} style={{ padding: '0.75rem', background: 'var(--bg-secondary)', borderRadius: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: t1.primaryColor, display: 'inline-block' }} />
                  <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)' }}>{t1.shortName}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '0.9rem', color: t1.primaryColor }}>{h2h.t1Wins}</span>
                </div>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{h2h.total} matches</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '0.9rem', color: t2.primaryColor }}>{h2h.t2Wins}</span>
                  <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)' }}>{t2.shortName}</span>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: t2.primaryColor, display: 'inline-block' }} />
                </div>
              </div>
              <div style={{ height: 5, borderRadius: 3, background: 'var(--border-subtle)', overflow: 'hidden', display: 'flex' }}>
                <div style={{ width: `${t1Pct}%`, background: t1.primaryColor, transition: 'width 1s ease' }} />
                <div style={{ flex: 1, background: t2.primaryColor, opacity: 0.7 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{t1Pct}%</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{t2Pct}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
