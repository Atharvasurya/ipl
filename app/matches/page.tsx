import type { Metadata } from 'next';
import MatchList from '@/components/match/MatchList';

export const metadata: Metadata = {
  title: 'IPL 2026 Schedule | All Matches',
  description: 'Full IPL 2026 schedule — live, upcoming, and completed matches with AI win predictions.',
};

export default function MatchesPage() {
  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
        Match <span style={{ color: 'var(--accent-orange)' }}>Schedule</span>
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>IPL 2026 — Live, Upcoming & Completed</p>
      <MatchList />
    </div>
  );
}
