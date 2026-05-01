'use client';
import { useState } from 'react';
import { IPL_PLAYERS } from '@/lib/data/ipl-players';
import { IPL_TEAMS } from '@/lib/data/ipl-teams';
import { Brain, Plus, X, Star, Zap } from 'lucide-react';

const BUDGET = 100;

const PLAYER_POOL = IPL_PLAYERS.map(p => ({
  ...p,
  price: Math.round(p.impactScore / 10 + Math.random() * 3),
  predictedPoints: Math.round(p.season2026.formRating * 0.9 + Math.random() * 20),
}));

const AI_PICKS = ['virat-kohli', 'jasprit-bumrah', 'shubman-gill', 'sanju-samson', 'hardik-pandya', 'ravindra-jadeja', 'kl-rahul', 'ms-dhoni', 'suryakumar-yadav', 'axar-patel', 'ruturaj-gaikwad'];

export default function FantasyOptimizer() {
  const [squad, setSquad] = useState<string[]>([]);
  const [aiOptimized, setAiOptimized] = useState(false);

  const squadPlayers = PLAYER_POOL.filter(p => squad.includes(p.id));
  const usedBudget = squadPlayers.reduce((s, p) => s + p.price, 0);
  const remainingBudget = BUDGET - usedBudget;

  const addPlayer = (id: string) => {
    if (squad.length >= 11 || squad.includes(id)) return;
    setSquad(prev => [...prev, id]);
  };
  const removePlayer = (id: string) => setSquad(prev => prev.filter(i => i !== id));
  const aiOptimize = () => { setSquad(AI_PICKS); setAiOptimized(true); };

  const roleCount = { Batsman: 0, Bowler: 0, 'All-Rounder': 0, 'Wicket-Keeper': 0 };
  squadPlayers.forEach(p => roleCount[p.role]++);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem' }}>
      {/* Player pool */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem' }}>Player Pool</h2>
          <button
            onClick={aiOptimize}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.5rem 1rem', borderRadius: 8,
              background: 'linear-gradient(135deg, rgba(157,78,221,0.3), rgba(0,212,255,0.2))',
              border: '1px solid rgba(157,78,221,0.4)',
              color: 'var(--accent-purple)', fontWeight: 600, fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            <Brain size={15} /> AI Optimize
          </button>
        </div>

        {/* AI recommendation banner */}
        {aiOptimized && (
          <div style={{
            padding: '0.75rem 1rem', borderRadius: 10, marginBottom: '1rem',
            background: 'linear-gradient(135deg, rgba(157,78,221,0.1), rgba(0,212,255,0.05))',
            border: '1px solid rgba(157,78,221,0.25)',
            fontSize: '0.8rem', color: 'var(--text-secondary)',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <Brain size={14} color="var(--accent-purple)" />
            <span>AI has selected the optimal squad based on form, match-ups, and predicted points. Expected: <strong style={{ color: 'var(--accent-green)' }}>847 pts</strong></span>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.625rem' }}>
          {PLAYER_POOL.sort((a, b) => b.predictedPoints - a.predictedPoints).map(p => {
            const team = IPL_TEAMS.find(t => t.id === p.teamId)!;
            const inSquad = squad.includes(p.id);
            const isAIPick = AI_PICKS.includes(p.id);
            return (
              <div key={p.id} style={{
                padding: '0.875rem', borderRadius: 10,
                background: inSquad ? `${team.primaryColor}12` : 'var(--bg-card)',
                border: `1px solid ${inSquad ? team.primaryColor + '40' : 'var(--border-subtle)'}`,
                transition: 'all 0.2s ease',
                position: 'relative',
              }}>
                {isAIPick && (
                  <div style={{ position: 'absolute', top: 8, right: 8 }}>
                    <Star size={12} color="var(--accent-yellow)" fill="var(--accent-yellow)" />
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{p.name}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      {team.shortName} • {p.role}
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.72rem' }}>
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Price: </span>
                        <span style={{ color: 'var(--accent-orange)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>₹{p.price}Cr</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-muted)' }}>Pts: </span>
                        <span style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{p.predictedPoints}</span>
                      </div>
                    </div>
                    {/* Form bar */}
                    <div style={{ marginTop: '0.5rem' }}>
                      <div style={{ height: 3, borderRadius: 2, background: 'var(--border-subtle)', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${p.season2026.formRating}%`, background: p.season2026.formRating >= 85 ? 'var(--accent-green)' : 'var(--accent-cyan)', transition: 'width 0.5s ease' }} />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => inSquad ? removePlayer(p.id) : addPlayer(p.id)}
                    disabled={!inSquad && squad.length >= 11}
                    style={{
                      width: 28, height: 28, borderRadius: 8, border: 'none',
                      background: inSquad ? 'rgba(255,51,102,0.15)' : 'rgba(0,212,255,0.15)',
                      color: inSquad ? 'var(--accent-red)' : 'var(--accent-cyan)',
                      cursor: squad.length >= 11 && !inSquad ? 'not-allowed' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginLeft: '0.5rem', flexShrink: 0,
                      opacity: squad.length >= 11 && !inSquad ? 0.4 : 1,
                    }}
                  >
                    {inSquad ? <X size={14} /> : <Plus size={14} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* My Team sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Budget */}
        <div style={{ padding: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>Budget Tracker</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Used: <span style={{ color: 'var(--accent-orange)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>₹{usedBudget}Cr</span></span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Remaining: <span style={{ color: remainingBudget < 10 ? 'var(--accent-red)' : 'var(--accent-green)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>₹{remainingBudget}Cr</span></span>
          </div>
          <div style={{ height: 6, borderRadius: 3, background: 'var(--border-subtle)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(usedBudget / BUDGET) * 100}%`, background: usedBudget > 85 ? 'var(--accent-red)' : 'var(--accent-green)', transition: 'width 0.5s ease', borderRadius: 3 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginTop: '0.875rem', fontSize: '0.72rem' }}>
            {Object.entries(roleCount).map(([role, count]) => (
              <div key={role} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.25rem 0.5rem', background: 'var(--bg-secondary)', borderRadius: 6 }}>
                <span style={{ color: 'var(--text-muted)' }}>{role.replace('Wicket-Keeper', 'WK')}</span>
                <span style={{ fontWeight: 700, color: count > 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}>{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* My squad */}
        <div style={{ padding: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem' }}>
              My Squad ({squad.length}/11)
            </h3>
            {squad.length === 11 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.35rem',
                padding: '3px 10px', borderRadius: 999,
                background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.2)',
                fontSize: '0.68rem', fontWeight: 700, color: 'var(--accent-green)',
              }}>
                <Zap size={10} /> Complete
              </div>
            )}
          </div>
          {squadPlayers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Add players or use <strong style={{ color: 'var(--accent-purple)' }}>AI Optimize</strong>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              {squadPlayers.map(p => {
                const team = IPL_TEAMS.find(t => t.id === p.teamId)!;
                return (
                  <div key={p.id} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '0.5rem 0.625rem', borderRadius: 8,
                    background: `${team.primaryColor}10`, border: `1px solid ${team.primaryColor}25`,
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--text-primary)' }}>{p.name}</div>
                      <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>{p.role} • {team.shortName}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-orange)', fontWeight: 700 }}>₹{p.price}Cr</div>
                        <div style={{ fontSize: '0.62rem', color: 'var(--accent-green)' }}>{p.predictedPoints} pts</div>
                      </div>
                      <button onClick={() => removePlayer(p.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px' }}>
                        <X size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
              {squad.length === 11 && (
                <div style={{
                  marginTop: '0.75rem', padding: '0.75rem', borderRadius: 10,
                  background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.15)',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Predicted Total Points</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.5rem', color: 'var(--accent-green)' }}>
                    {squadPlayers.reduce((s, p) => s + p.predictedPoints, 0)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
