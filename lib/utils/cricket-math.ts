import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatOvers(overs: number): string {
  const fullOvers = Math.floor(overs);
  const balls = Math.round((overs - fullOvers) * 10);
  return `${fullOvers}.${balls}`;
}

export function calculateRRR(target: number, currentRuns: number, oversLeft: number): number {
  if (oversLeft <= 0) return 0;
  return ((target - currentRuns) / (oversLeft * 6)) * 6;
}

export function calculatePressureIndex(
  wickets: number,
  rrr: number,
  crr: number,
  oversCompleted: number
): number {
  const wicketPressure = wickets * 8;
  const ratePressure = Math.max(0, (rrr - crr) * 5);
  const stagePressure = (oversCompleted / 20) * 20;
  const raw = wicketPressure + ratePressure + stagePressure;
  return Math.min(100, Math.round(raw));
}

export function getMomentum(overHistory: { over: number; runs: number; }[], lastN = 3): 'rising' | 'falling' | 'neutral' {
  if (overHistory.length < lastN * 2) return 'neutral';
  const recent = overHistory.slice(-lastN).reduce((s, o) => s + o.runs, 0) / lastN;
  const previous = overHistory.slice(-lastN * 2, -lastN).reduce((s, o) => s + o.runs, 0) / lastN;
  if (recent > previous + 1.5) return 'rising';
  if (recent < previous - 1.5) return 'falling';
  return 'neutral';
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
  });
}

export function getCountdown(dateStr: string, timeStr: string): string {
  const matchTime = new Date(`${dateStr} ${timeStr.replace(' IST', '')}`);
  const now = new Date();
  const diff = matchTime.getTime() - now.getTime();
  if (diff <= 0) return 'Starting Soon';
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

export function getProbabilityColor(prob: number): string {
  if (prob >= 70) return 'var(--accent-green)';
  if (prob >= 50) return 'var(--accent-cyan)';
  if (prob >= 35) return 'var(--accent-yellow)';
  return 'var(--accent-red)';
}

export function getPressureLabel(index: number): { label: string; className: string } {
  if (index < 25) return { label: 'Low', className: 'pressure-low' };
  if (index < 50) return { label: 'Medium', className: 'pressure-medium' };
  if (index < 75) return { label: 'High', className: 'pressure-high' };
  return { label: 'Critical', className: 'pressure-critical' };
}

export function getBallClass(runs: number, type: string): string {
  if (type === 'wicket') return 'ball-w';
  if (type === 'wide') return 'ball-wd';
  if (type === 'no-ball') return 'ball-nb';
  return `ball-${Math.min(runs, 6)}`;
}
