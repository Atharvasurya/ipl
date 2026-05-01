import type { Metadata } from 'next';
import FantasyOptimizer from '@/components/fantasy/FantasyOptimizer';

export const metadata: Metadata = {
  title: 'Fantasy Optimizer | IPL 2026 AI Team Builder',
  description: 'AI-powered IPL fantasy team optimizer — smart player suggestions, budget allocation, and predicted high scorers.',
};

export default function FantasyPage() {
  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
          Fantasy <span style={{ color: 'var(--accent-green)' }}>Optimizer</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          AI-powered squad builder — maximize points within ₹100 Cr budget
        </p>
      </div>
      <FantasyOptimizer />
    </div>
  );
}
