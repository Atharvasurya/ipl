import LiveMatchHero from '@/components/match/LiveMatchHero';
import WinProbabilityGraph from '@/components/match/WinProbabilityGraph';
import MomentumIndicator from '@/components/match/MomentumIndicator';
import AIInsightCard from '@/components/ai/AIInsightCard';
import ScheduleStrip from '@/components/match/ScheduleStrip';
import TopPerformers from '@/components/match/TopPerformers';
import PointsTableStrip from '@/components/match/PointsTableStrip';
import PressureIndex from '@/components/match/PressureIndex';
import QuickStats from '@/components/match/QuickStats';
import { LIVE_MATCH, getUpcomingMatches } from '@/lib/data/ipl-matches';
import { getTeamById } from '@/lib/data/ipl-teams';

export default function HomePage() {
  const upcoming = getUpcomingMatches();
  const t1 = getTeamById(LIVE_MATCH.team1Id)!;
  const t2 = getTeamById(LIVE_MATCH.team2Id)!;

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="page-wrapper">
        {/* Hero Header Section */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.5rem' }}>
            <div className="live-dot" />
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--ipl-red)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Live Now</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
            <h1 className="text-display" style={{ lineHeight: 1 }}>
              {t1.shortName} <span style={{ color: 'rgba(255,255,255,0.15)', fontWeight: 400 }}>vs</span> {t2.shortName}
            </h1>
            <div style={{ marginBottom: '0.5rem', color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', fontWeight: 500 }}>
               — {LIVE_MATCH.venue}
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="sidebar-layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <LiveMatchHero match={LIVE_MATCH} team1={t1} team2={t2} />
            <div className="grid-2">
               <WinProbabilityGraph match={LIVE_MATCH} team1={t1} team2={t2} />
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <QuickStats match={LIVE_MATCH} />
                  <ScheduleStrip upcoming={upcoming} />
               </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <MomentumIndicator match={LIVE_MATCH} team1={t1} team2={t2} />
            <PressureIndex match={LIVE_MATCH} />
            <AIInsightCard insight={LIVE_MATCH.aiInsight ?? ''} team1={t1} team2={t2} />
          </div>
        </div>

        {/* Top Performers (Official Featured Section) */}
        <div style={{ marginTop: '5rem' }}>
           <TopPerformers />
        </div>

        {/* Points Table Carousel Section (Matched with Portal Background) */}
        <div style={{ marginTop: '5rem', marginBottom: '4rem' }}>
           <PointsTableStrip />
        </div>
      </div>
    </div>
  );
}
