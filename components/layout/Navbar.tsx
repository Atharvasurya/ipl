'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Search, Bell, Sun, Moon, Leaf } from 'lucide-react';
import { useTheme } from '@/lib/hooks/useIPL';
import Image from 'next/image';

const NAV_LINKS = [
  { href: '/matches', label: 'Matches' },
  { href: '/teams', label: 'Teams' },
  { href: '/players', label: 'Players' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/fantasy', label: 'Fantasy' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const themeIcons = { dark: Moon, light: Sun, stadium: Leaf };
  const themeOrder: ('dark' | 'light' | 'stadium')[] = ['dark', 'light', 'stadium'];
  const nextTheme = themeOrder[(themeOrder.indexOf(theme) + 1) % 3];
  const ThemeIcon = themeIcons[theme];

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(12, 22, 40, 0.96)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(212, 175, 55, 0.20)',
    }}>
      <nav style={{
        maxWidth: 1400, margin: '0 auto',
        padding: '0 1.5rem',
        height: 68,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: '1rem',
      }}>
        {/* IPL Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          <Image
            src="/ipl-logo.png"
            alt="Tata IPL 2026"
            width={52}
            height={52}
            style={{ objectFit: 'contain' }}
            priority
          />
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.9rem', lineHeight: 1.1, color: '#fff', letterSpacing: '-0.01em' }}>
              IPL<span style={{ color: 'var(--ipl-gold-light)' }}>AI</span>
            </div>
            <div style={{ fontSize: '0.58rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              2026 Analytics
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '0.125rem', alignItems: 'center' }} className="desktop-nav">
          {/* Home with live indicator */}
          <Link href="/" style={{
            textDecoration: 'none', padding: '0.4rem 0.875rem', borderRadius: 8,
            fontSize: '0.875rem', fontWeight: 500,
            color: pathname === '/' ? '#fff' : 'rgba(255,255,255,0.60)',
            background: pathname === '/' ? 'rgba(255,255,255,0.08)' : 'transparent',
            border: pathname === '/' ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent',
            transition: 'all 150ms ease', display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ipl-red)', display: 'inline-block', animation: 'live-pulse 1.5s ease-in-out infinite' }} />
            Live
          </Link>
          {NAV_LINKS.map(link => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link key={link.href} href={link.href} style={{
                textDecoration: 'none', padding: '0.4rem 0.875rem', borderRadius: 8,
                fontSize: '0.875rem', fontWeight: 500,
                color: isActive ? '#fff' : 'rgba(255,255,255,0.60)',
                background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                border: isActive ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent',
                transition: 'all 150ms ease',
              }}>
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          {/* Live match badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px', borderRadius: 999,
            background: 'rgba(227, 30, 36, 0.15)',
            border: '1px solid rgba(227, 30, 36, 0.30)',
            fontSize: '0.72rem', fontWeight: 700, color: '#FF6B6B',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ipl-red)', animation: 'live-pulse 1.5s infinite', display: 'inline-block' }} />
            <span className="live-badge-text">LIVE</span>
          </div>

          <button onClick={() => setSearchOpen(!searchOpen)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', padding: '7px', borderRadius: 8, transition: 'color 150ms' }}
            aria-label="Search">
            <Search size={17} />
          </button>

          <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', padding: '7px', borderRadius: 8, position: 'relative' }}
            aria-label="Notifications">
            <Bell size={17} />
            <span style={{ position: 'absolute', top: 5, right: 5, width: 5, height: 5, borderRadius: '50%', background: 'var(--ipl-red)' }} />
          </button>

          <button onClick={() => setTheme(nextTheme)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', cursor: 'pointer', padding: '7px', borderRadius: 8 }}
            aria-label="Toggle theme">
            <ThemeIcon size={17} />
          </button>

          {/* Mobile menu toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.70)', cursor: 'pointer', padding: '7px', borderRadius: 8, display: 'none' }}
            className="mobile-menu-btn" aria-label="Menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      {searchOpen && (
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0.75rem 1.5rem', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
          <input autoFocus placeholder="Search players, teams, matches..."
            style={{
              width: '100%', background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10,
              padding: '0.625rem 1rem', color: '#fff', fontSize: '0.9rem', outline: 'none',
            }} />
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--bg-secondary)', borderTop: '1px solid rgba(212,175,55,0.15)',
          padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.375rem',
        }} className="animate-slide-down">
          <Link href="/" onClick={() => setMenuOpen(false)}
            style={{ textDecoration: 'none', padding: '0.625rem 0.875rem', borderRadius: 8, color: '#fff', fontSize: '0.9rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ipl-red)', display: 'inline-block' }} />
            Live
          </Link>
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              style={{ textDecoration: 'none', padding: '0.625rem 0.875rem', borderRadius: 8, color: pathname.startsWith(link.href) ? '#fff' : 'rgba(255,255,255,0.65)', fontSize: '0.9rem', fontWeight: 500, background: pathname.startsWith(link.href) ? 'rgba(255,255,255,0.07)' : 'transparent' }}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
