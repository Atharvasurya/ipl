'use client';
import { Brain, Zap, TrendingUp } from 'lucide-react';
import { Team } from '@/lib/data/ipl-teams';

interface Props { insight: string; team1: Team; team2: Team; }

export default function AIInsightCard({ insight, team1, team2 }: Props) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(157,78,221,0.08), rgba(0,212,255,0.05))',
      border: '1px solid rgba(157,78,221,0.2)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.25rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20, width: 100, height: 100,
        borderRadius: '50%', background: 'rgba(157,78,221,0.1)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.875rem' }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'rgba(157,78,221,0.2)',
          border: '1px solid rgba(157,78,221,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Brain size={16} color="var(--accent-purple)" />
        </div>
        <div>
          <div style={{ fontSize: '0.875rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            AI Insight
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--accent-purple)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            XGBoost Model • Confidence: 87%
          </div>
        </div>
      </div>

      <p style={{
        fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--text-secondary)',
        margin: '0 0 1rem',
      }}>
        {insight}
      </p>

      {/* Key factors */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          Key Factors
        </div>
        {[
          { icon: '🏏', label: 'Kohli Impact', value: '+24% prob', color: 'var(--accent-green)' },
          { icon: '⚡', label: 'Bumrah Economy', value: '5.5 → -18%', color: 'var(--accent-cyan)' },
          { icon: '💧', label: 'Dew Factor', value: '+8% batting', color: 'var(--accent-orange)' },
        ].map(f => (
          <div key={f.label} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '0.375rem 0.5rem', borderRadius: 6,
            background: 'rgba(255,255,255,0.03)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <span>{f.icon}</span> {f.label}
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, fontFamily: 'var(--font-mono)', color: f.color }}>{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
