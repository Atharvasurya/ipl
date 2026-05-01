'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { InningsData } from '@/lib/data/ipl-matches';

// ─── Win Probability Simulator (client-side AI model) ─────────────
export interface PredictionPoint {
  over: number; ball: number;
  team1Prob: number; team2Prob: number;
  keyEvent?: string; momentum: 'rising' | 'falling' | 'neutral';
}

export function useWinProbability(
  innings1Runs: number,
  innings2Runs: number,
  innings2Wickets: number,
  innings2Overs: number,
) {
  const target = innings1Runs + 1;
  const oversLeft = 20 - innings2Overs;
  const runsNeeded = target - innings2Runs;
  const rrr = oversLeft > 0 ? (runsNeeded / (oversLeft * 6)) * 6 : 99;
  const crr = innings2Overs > 0 ? innings2Runs / innings2Overs : 0;

  // XGBoost-inspired logistic regression approximation
  const rrDelta = crr - rrr; // positive = batting team ahead
  const wicketPenalty = innings2Wickets * 4;
  const progressBonus = (innings2Overs / 20) * 15;
  const rawScore = rrDelta * 8 - wicketPenalty + progressBonus;
  const battingTeamProb = Math.round(Math.max(5, Math.min(95, 50 + rawScore)));

  return { battingTeamProb, bowlingTeamProb: 100 - battingTeamProb, rrr, crr, runsNeeded, oversLeft };
}

// ─── Live Match Simulator ──────────────────────────────────────────
export function useLiveMatchSimulator(innings2: InningsData | undefined) {
  const [liveRuns, setLiveRuns] = useState(innings2?.runs ?? 0);
  const [liveWickets, setLiveWickets] = useState(innings2?.wickets ?? 0);
  const [liveOvers, setLiveOvers] = useState(innings2?.overs ?? 0);
  const [probHistory, setProbHistory] = useState<PredictionPoint[]>([]);
  const [lastEvent, setLastEvent] = useState<string>('');
  const intervalRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const addBall = useCallback(() => {
    setLiveRuns(prev => {
      const rand = Math.random();
      let runs = 0;
      let event = '';
      if (rand < 0.04) { event = '🔴 WICKET!'; runs = 0; setLiveWickets(w => Math.min(10, w + 1)); }
      else if (rand < 0.10) { event = '💥 SIX!'; runs = 6; }
      else if (rand < 0.25) { event = '🔵 FOUR!'; runs = 4; }
      else if (rand < 0.40) { event = '3 runs'; runs = 3; }
      else if (rand < 0.60) { event = '2 runs'; runs = 2; }
      else if (rand < 0.75) { event = '1 run'; runs = 1; }
      else { event = 'Dot ball'; runs = 0; }
      if (event) setLastEvent(event);
      return prev + runs;
    });
    setLiveOvers(prev => {
      const balls = Math.round((prev % 1) * 10);
      if (balls >= 5) return Math.floor(prev) + 1;
      return Math.round((prev + 0.1) * 10) / 10;
    });
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(addBall, 4000);
    return () => clearInterval(intervalRef.current);
  }, [addBall]);

  return { liveRuns, liveWickets, liveOvers, probHistory, lastEvent };
}

// ─── Countdown Timer ───────────────────────────────────────────────
export function useCountdown(targetDate: string) {
  const [remaining, setRemaining] = useState('');
  useEffect(() => {
    const update = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) { setRemaining('Starting Soon'); return; }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining(d > 0 ? `${d}d ${h}h ${m}m` : `${h}h ${m}m ${s}s`);
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);
  return remaining;
}

// ─── Theme Manager ─────────────────────────────────────────────────
export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'stadium'>('dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  return { theme, setTheme };
}

// ─── Search ────────────────────────────────────────────────────────
export function useSearch<T extends Record<string, unknown>>(items: T[], keys: (keyof T)[]) {
  const [query, setQuery] = useState('');
  const filtered = items.filter(item =>
    keys.some(key => String(item[key]).toLowerCase().includes(query.toLowerCase()))
  );
  return { query, setQuery, filtered };
}
// ─── Live Ticker Hook ─────────────────────────────────────────────
export function useLiveTicker() {
  const [tickerItems] = useState([
    { type: 'insight', text: 'CHASE: RCB need 86 runs off 46 balls' },
    { type: 'probability', text: 'Win Probability: RCB 62% | MI 38%' },
    { type: 'milestone', text: 'Virat Kohli 52* (38) — On fire! Strike Rate: 136.8' },
    { type: 'milestone', text: 'Jasprit Bumrah 2/22 (4 ov) — Economy: 5.5' },
    { type: 'insight', text: 'MOMENTUM: SRH on 4-match winning streak' },
    { type: 'insight', text: 'PBKS move to top of points table with +1.04 NRR' },
  ]);
  return tickerItems;
}
