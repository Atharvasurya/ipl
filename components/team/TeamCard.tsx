'use client';
import { Team } from '@/lib/data/ipl-teams';
import Link from 'next/link';
import { ChevronRight, Trophy, Users, TrendingUp } from 'lucide-react';
import Image from 'next/image';

interface Props { team: Team; }

export default function TeamCard({ team }: Props) {
  return (
    <Link
      href={`/teams/${team.slug}`}
      className="navy-card"
      style={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        padding: '1.5rem',
      }}
    >
      {/* Team Color Accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, bottom: 0, width: '4px',
        background: team.primaryColor
      }} />

      {/* Header with Logo */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative', width: 72, height: 72 }}>
          <Image
            src={team.logo}
            alt={team.name}
            fill
            style={{ objectFit: 'contain' }}
          />
        </div>
        <div style={{
          padding: '4px 10px', borderRadius: '6px',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontSize: '0.65rem', fontWeight: 800, color: 'var(--text-secondary)',
          textTransform: 'uppercase', letterSpacing: '0.05em'
        }}>
          EST. {team.founded}
        </div>
      </div>

      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginBottom: '0.25rem' }}>{team.name}</h3>
      <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', fontWeight: 600, marginBottom: '1.25rem' }}>
        {team.city} • {team.shortName}
      </div>

      <p style={{
        fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)',
        lineHeight: 1.5, marginBottom: '1.5rem',
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
      }}>
        {team.description}
      </p>

      {/* Stats Quick View */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0.75rem', marginTop: 'auto',
        paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <Trophy size={14} style={{ color: 'var(--ipl-gold)', marginBottom: '4px' }} />
          <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{team.titlesWon}</div>
          <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Titles</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Users size={14} style={{ color: 'var(--accent-cyan)', marginBottom: '4px' }} />
          <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>88%</div>
          <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Squad</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <TrendingUp size={14} style={{ color: 'var(--accent-green)', marginBottom: '4px' }} />
          <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{team.points}</div>
          <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Points</div>
        </div>
      </div>

      {/* Hover link indicator */}
      <div style={{
        marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '4px',
        fontSize: '0.75rem', fontWeight: 700, color: 'var(--ipl-gold-light)',
        opacity: 0.8
      }}>
        View Team Hub <ChevronRight size={14} />
      </div>
    </Link>
  );
}
