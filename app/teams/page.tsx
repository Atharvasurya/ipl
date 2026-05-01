import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import TeamCard from '@/components/team/TeamCard';
import PointsTableStrip from '@/components/match/PointsTableStrip';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IPL 2026 Teams | Official Franchise Directory',
  description: 'Explore all 10 IPL 2026 teams, their squads, stats, AI-generated insights, and performance analytics.',
};

export default function TeamsPage() {
  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '3rem' }}>
        <h1 className="text-display" style={{ marginBottom: '0.75rem' }}>
          IPL 2026 <span style={{ color: 'var(--ipl-gold-light)' }}>Franchises</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', maxWidth: '600px' }}>
          The heart of the tournament. Explore all 10 teams, their squads, and real-time AI performance analytics.
        </p>
      </div>

      {/* Featured Points Table section at top */}
      <div style={{ marginBottom: '4rem' }}>
         <PointsTableStrip />
      </div>

      {/* Teams Grid */}
      <div style={{ marginBottom: '2rem' }}>
         <h2 className="text-section" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ width: '4px', height: '24px', background: 'var(--ipl-gold)', borderRadius: '2px' }} />
            All Teams
         </h2>
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
           {IPL_TEAMS.map(team => <TeamCard key={team.id} team={team} />)}
         </div>
      </div>
    </div>
  );
}
