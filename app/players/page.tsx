import type { Metadata } from 'next';
import PlayersTable from '@/components/player/PlayersTable';

export const metadata: Metadata = {
  title: 'Players | IPL 2026 Stats Hub',
  description: 'Full IPL 2026 player directory with career stats, form ratings, AI impact scores, and performance analytics.',
};

export default function PlayersPage() {
  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
        Player <span style={{ color: 'var(--accent-yellow)' }}>Hub</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>IPL 2026 stats, form ratings & AI impact scores</p>
      <PlayersTable />
    </div>
  );
}
