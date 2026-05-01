const VENUES = [
  { name: 'Wankhede', city: 'Mumbai', avgScore: 186, chaseWin: 44, defensiveWin: 56, rating: 92, type: 'Flat' },
  { name: 'Chinnaswamy', city: 'Bangalore', avgScore: 195, chaseWin: 52, defensiveWin: 48, rating: 97, type: 'Flat' },
  { name: 'Eden Gardens', city: 'Kolkata', avgScore: 174, chaseWin: 48, defensiveWin: 52, rating: 88, type: 'Balanced' },
  { name: 'Chepauk', city: 'Chennai', avgScore: 162, chaseWin: 68, defensiveWin: 32, rating: 78, type: 'Spin-friendly' },
  { name: 'Narendra Modi', city: 'Ahmedabad', avgScore: 178, chaseWin: 51, defensiveWin: 49, rating: 85, type: 'Balanced' },
];

export default function VenueHeatmap() {
  const maxScore = Math.max(...VENUES.map(v => v.avgScore));
  return (
    <div className="chart-container">
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
          Venue Intelligence
        </h3>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Pitch analysis — avg scores & chase/defend success</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {VENUES.map(v => (
          <div key={v.name} style={{
            padding: '0.75rem', borderRadius: 10,
            background: `rgba(0,212,255,${v.rating / 400})`,
            border: '1px solid rgba(0,212,255,0.1)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{v.name}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{v.city} • {v.type}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1rem', color: 'var(--accent-orange)' }}>{v.avgScore}</div>
                <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>avg score</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', color: 'var(--text-muted)', marginBottom: '2px' }}>
                  <span>Bat first</span><span>{v.defensiveWin}%</span>
                </div>
                <div style={{ height: 3, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${v.defensiveWin}%`, background: 'var(--accent-cyan)' }} />
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', color: 'var(--text-muted)', marginBottom: '2px' }}>
                  <span>Chase</span><span>{v.chaseWin}%</span>
                </div>
                <div style={{ height: 3, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${v.chaseWin}%`, background: 'var(--accent-green)' }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
