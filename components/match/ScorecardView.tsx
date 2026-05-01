import { Match } from '@/lib/data/ipl-matches';
import { Team } from '@/lib/data/ipl-teams';

interface Props { match: Match; team1: Team; team2: Team; }

function InningsTab({ innings, team, bgColor }: { innings: NonNullable<Match['innings1']>; team: Team; bgColor: string }) {
  return (
    <div>
      {/* Innings summary */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1rem 1.25rem',
        background: `${bgColor}10`, borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.85rem', color: bgColor }}>
            {team.shortName}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--text-primary)' }}>
            {innings.runs}<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/{innings.wickets}</span>
          </div>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {innings.overs} overs • RR: {innings.runRate.toFixed(2)}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }}>
        {/* Batting */}
        <div style={{ borderRight: '1px solid var(--border-subtle)' }}>
          <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Batting</div>
          </div>
          <div style={{ padding: '0.5rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr repeat(5, auto)', gap: '0.25rem', padding: '0.25rem 1.25rem', marginBottom: '0.25rem' }}>
              {['Batsman', 'R', 'B', '4s', '6s', 'SR'].map(h => (
                <div key={h} style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, textAlign: h === 'Batsman' ? 'left' : 'right' }}>{h}</div>
              ))}
            </div>
            {innings.batting.map((b, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '1fr repeat(5, auto)',
                gap: '0.25rem', padding: '0.4rem 1.25rem',
                background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: !b.dismissed ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {b.player}{!b.dismissed && <span style={{ color: 'var(--accent-green)' }}>*</span>}
                  </div>
                  {b.dismissed && <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>{b.dismissed}</div>}
                </div>
                {[b.runs, b.balls, b.fours, b.sixes].map((v, vi) => (
                  <div key={vi} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: vi === 0 && b.runs >= 50 ? 'var(--accent-orange)' : 'var(--text-secondary)', textAlign: 'right', alignSelf: 'center' }}>{v}</div>
                ))}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'right', alignSelf: 'center' }}>
                  {b.balls > 0 ? ((b.runs / b.balls) * 100).toFixed(0) : '-'}
                </div>
              </div>
            ))}
            <div style={{ padding: '0.5rem 1.25rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
              <span>TOTAL</span>
              <span>{innings.runs}/{innings.wickets} ({innings.overs})</span>
            </div>
          </div>
        </div>

        {/* Bowling */}
        <div>
          <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Bowling</div>
          </div>
          <div style={{ padding: '0.5rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr repeat(4, auto)', gap: '0.25rem', padding: '0.25rem 1.25rem', marginBottom: '0.25rem' }}>
              {['Bowler', 'O', 'R', 'W', 'Eco'].map(h => (
                <div key={h} style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, textAlign: h === 'Bowler' ? 'left' : 'right' }}>{h}</div>
              ))}
            </div>
            {innings.bowling.filter(b => b.overs > 0).map((b, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '1fr repeat(4, auto)',
                gap: '0.25rem', padding: '0.4rem 1.25rem',
                background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{b.player.split(' ').pop()}</div>
                {[b.overs, b.runs, b.wickets, b.economy.toFixed(1)].map((v, vi) => (
                  <div key={vi} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: vi === 2 && b.wickets > 0 ? 'var(--accent-red)' : 'var(--text-secondary)', textAlign: 'right', alignSelf: 'center' }}>{v}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ScorecardView({ match, team1, team2 }: Props) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-subtle)' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem' }}>Full Scorecard</h3>
      </div>
      {match.innings1 && <InningsTab innings={match.innings1} team={team1} bgColor={team1.primaryColor} />}
      {match.innings2 && (
        <>
          <div style={{ borderTop: '2px solid var(--border-subtle)' }} />
          <InningsTab innings={match.innings2} team={team2} bgColor={team2.primaryColor} />
        </>
      )}
    </div>
  );
}
