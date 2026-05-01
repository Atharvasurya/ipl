'use client';
import { Match } from '@/lib/data/ipl-matches';
import { Team } from '@/lib/data/ipl-teams';
import { useLiveMatchSimulator, useWinProbability } from '@/lib/hooks/useIPL';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface Props { match: Match; team1: Team; team2: Team; }

export default function LiveMatchHero({ match, team1, team2 }: Props) {
  const { liveRuns, liveWickets, liveOvers } = useLiveMatchSimulator(match.innings2);
  const target = (match.innings1?.runs ?? 0) + 1;
  const { battingTeamProb, bowlingTeamProb, rrr, crr } = useWinProbability(
    match.innings1?.runs ?? 0, liveRuns, liveWickets, liveOvers
  );
  
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const oversLeft = 20 - liveOvers;
  const runsNeeded = target - liveRuns;

  if (isMobile) {
    return (
      <div style={{ width: '100%' }}>
        {/* Header Outside Card */}
        <div style={{ marginBottom: '1rem', padding: '0 0.5rem' }}>
          <div style={{ color: '#E31E24', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>LIVE NOW</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
             <span style={{ fontSize: '2rem', fontWeight: 900, color: '#fff' }}>{team1.shortName}</span>
             <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'rgba(255,255,255,0.2)' }}>vs</span>
             <span style={{ fontSize: '2rem', fontWeight: 900, color: '#fff' }}>{team2.shortName}</span>
             <span style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500, marginLeft: '0.5rem' }}>— {match.venue}</span>
          </div>
        </div>

        {/* The Card */}
        <div style={{
          background: '#151F3C',
          borderRadius: '20px',
          overflow: 'hidden',
          position: 'relative',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '4px' // Space for the split border
        }}>
          {/* Split Top Border */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', display: 'flex' }}>
             <div style={{ flex: 1, background: team1.primaryColor }} />
             <div style={{ flex: 1, background: team2.primaryColor }} />
          </div>

          <div style={{ padding: '2rem 1.5rem' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: '#E31E24', color: '#fff', padding: '4px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800 }}>LIVE</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 600, fontSize: '0.9rem' }}>{match.venue}</div>
             </div>

             <div style={{ color: 'rgba(255,255,255,0.3)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '2rem' }}>
                TOSS: {team1.shortName} ELECTED TO {match.tossDecision?.toUpperCase() ?? '...'}
             </div>

             {/* Center Score Section */}
             <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
                   <Image src={team1.logo} alt={team1.name} width={50} height={50} style={{ objectFit: 'contain' }} />
                   <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>{team1.name}</div>
                </div>
                <div style={{ fontSize: '4.5rem', fontWeight: 900, lineHeight: 1, color: '#fff' }}>
                  {match.innings1?.runs}<span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '2.5rem' }}>/{match.innings1?.wickets}</span>
                </div>
                <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: '0.75rem' }}>
                  {match.innings1?.overs} ov • RR {match.innings1?.runRate.toFixed(2)}
                </div>
             </div>

             {/* Target Button */}
             <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  padding: '10px 24px', 
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  TARGET {target}
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop View (unchanged logic, refined styling)
  return (
    <div style={{
      background: '#151F3C',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '24px',
      overflow: 'hidden',
      position: 'relative',
      padding: '2.5rem'
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', display: 'flex' }}>
         <div style={{ flex: 1, background: team1.primaryColor }} />
         <div style={{ flex: 1, background: team2.primaryColor }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: '#E31E24', color: '#fff', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800 }}>LIVE</div>
          <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{match.venue}</div>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600, textTransform: 'uppercase' }}>
          Toss: {team1.shortName} elected to {match.tossDecision ?? '...'}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '3rem', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
             <Image src={team1.logo} alt={team1.name} width={50} height={50} style={{ objectFit: 'contain' }} />
             <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{team1.name}</div>
          </div>
          <div style={{ fontSize: '4.5rem', fontWeight: 900, lineHeight: 1 }}>
            {match.innings1?.runs}<span style={{ opacity: 0.2, fontSize: '2.5rem' }}>/{match.innings1?.wickets}</span>
          </div>
          <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.75rem' }}>{match.innings1?.overs} ov • RR {match.innings1?.runRate.toFixed(2)}</div>
        </div>

        <div style={{ textAlign: 'center' }}>
           <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'rgba(255,255,255,0.1)', marginBottom: '0.75rem' }}>VS</div>
           <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 16px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 800 }}>T:{target}</div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem', marginBottom: '1rem' }}>
             <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{team2.name}</div>
             <Image src={team2.logo} alt={team2.name} width={50} height={50} style={{ objectFit: 'contain' }} />
          </div>
          <div style={{ fontSize: '4.5rem', fontWeight: 900, lineHeight: 1 }}>
            {liveRuns}<span style={{ opacity: 0.2, fontSize: '2.5rem' }}>/{liveWickets}</span>
          </div>
          <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.75rem' }}>{liveOvers.toFixed(1)} ov • CRR {crr.toFixed(2)}</div>
        </div>
      </div>

      <div style={{ marginTop: '3rem', background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>
              {team2.shortName} needs <span style={{ color: '#fff' }}>{runsNeeded}</span> runs in <span style={{ color: '#fff' }}>{Math.round(oversLeft * 6)}</span> balls
            </div>
            <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
              <div>Req. RR: <span style={{ color: '#fff' }}>{rrr.toFixed(2)}</span></div>
              <div>Cur. RR: <span style={{ color: '#fff' }}>{crr.toFixed(2)}</span></div>
            </div>
         </div>
      </div>
    </div>
  );
}
