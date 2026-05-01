export type MatchStatus = 'upcoming' | 'live' | 'completed';

export interface BallEvent {
  over: number; ball: number; runs: number;
  type: 'normal' | 'four' | 'six' | 'wicket' | 'wide' | 'no-ball';
  commentary: string; batsman: string; bowler: string;
}

export interface InningsData {
  teamId: string; runs: number; wickets: number; overs: number;
  runRate: number;
  batting: { player: string; runs: number; balls: number; fours: number; sixes: number; dismissed?: string; }[];
  bowling: { player: string; overs: number; runs: number; wickets: number; economy: number; }[];
  overHistory: { over: number; runs: number; wickets: number; }[];
  balls: BallEvent[];
}

export interface Match {
  id: string; matchNo: number; season: number; date: string; time: string;
  venue: string; city: string; status: MatchStatus;
  team1Id: string; team2Id: string;
  tossWinner?: string; tossDecision?: 'bat' | 'field';
  innings1?: InningsData; innings2?: InningsData;
  result?: string; winnerId?: string; playerOfMatch?: string;
  aiInsight?: string;
  winProb?: { team1: number; team2: number; };
}

// Simulated live match
export const LIVE_MATCH: Match = {
  id: "ipl2026-m38", matchNo: 38, season: 2026,
  date: "2026-05-01", time: "19:30 IST",
  venue: "Wankhede Stadium", city: "Mumbai",
  status: "live",
  team1Id: "mi", team2Id: "rcb",
  tossWinner: "mi", tossDecision: "bat",
  innings1: {
    teamId: "mi", runs: 187, wickets: 4, overs: 20, runRate: 9.35,
    batting: [
      { player: "Rohit Sharma", runs: 67, balls: 44, fours: 6, sixes: 3, dismissed: "c Kohli b Siraj" },
      { player: "Ishan Kishan", runs: 34, balls: 22, fours: 3, sixes: 2, dismissed: "b Hazlewood" },
      { player: "Suryakumar Yadav", runs: 58, balls: 31, fours: 4, sixes: 4 },
      { player: "Hardik Pandya", runs: 22, balls: 14, fours: 2, sixes: 1, dismissed: "run out" },
      { player: "Tim David", runs: 6, balls: 5, fours: 0, sixes: 0 },
    ],
    bowling: [
      { player: "Josh Hazlewood", overs: 4, runs: 34, wickets: 2, economy: 8.5 },
      { player: "Mohammed Siraj", overs: 4, runs: 42, wickets: 1, economy: 10.5 },
      { player: "Virat Kohli", overs: 0, runs: 0, wickets: 0, economy: 0 },
      { player: "Glenn Maxwell", overs: 4, runs: 38, wickets: 1, economy: 9.5 },
      { player: "Wanindu Hasaranga", overs: 4, runs: 32, wickets: 0, economy: 8.0 },
      { player: "Karn Sharma", overs: 4, runs: 41, wickets: 0, economy: 10.25 },
    ],
    overHistory: [
      {over:1,runs:8,wickets:0},{over:2,runs:12,wickets:0},{over:3,runs:7,wickets:1},
      {over:4,runs:10,wickets:0},{over:5,runs:14,wickets:0},{over:6,runs:11,wickets:0},
      {over:7,runs:9,wickets:0},{over:8,runs:13,wickets:1},{over:9,runs:8,wickets:0},
      {over:10,runs:11,wickets:0},{over:11,runs:7,wickets:0},{over:12,runs:15,wickets:0},
      {over:13,runs:9,wickets:1},{over:14,runs:13,wickets:0},{over:15,runs:12,wickets:0},
      {over:16,runs:16,wickets:0},{over:17,runs:8,wickets:1},{over:18,runs:14,wickets:0},
      {over:19,runs:18,wickets:0},{over:20,runs:12,wickets:0},
    ],
    balls: [],
  },
  innings2: {
    teamId: "rcb", runs: 102, wickets: 3, overs: 12.4, runRate: 8.05,
    batting: [
      { player: "Faf du Plessis", runs: 28, balls: 22, fours: 3, sixes: 1, dismissed: "c Bumrah b Pandya" },
      { player: "Virat Kohli", runs: 52, balls: 38, fours: 5, sixes: 2 },
      { player: "Glenn Maxwell", runs: 14, balls: 9, fours: 1, sixes: 1, dismissed: "b Bumrah" },
      { player: "Dinesh Karthik", runs: 8, balls: 7, fours: 1, sixes: 0, dismissed: "c SKY b Krunal" },
      { player: "Shahbaz Ahmed", runs: 0, balls: 2, fours: 0, sixes: 0 },
    ],
    bowling: [
      { player: "Jasprit Bumrah", overs: 4, runs: 22, wickets: 2, economy: 5.5 },
      { player: "Hardik Pandya", overs: 3, runs: 28, wickets: 1, economy: 9.33 },
      { player: "Krunal Pandya", overs: 3, runs: 27, wickets: 0, economy: 9.0 },
      { player: "Piyush Chawla", overs: 2.4, runs: 25, wickets: 0, economy: 9.375 },
    ],
    overHistory: [
      {over:1,runs:12,wickets:0},{over:2,runs:8,wickets:1},{over:3,runs:6,wickets:0},
      {over:4,runs:11,wickets:0},{over:5,runs:9,wickets:1},{over:6,runs:7,wickets:0},
      {over:7,runs:10,wickets:0},{over:8,runs:8,wickets:1},{over:9,runs:12,wickets:0},
      {over:10,runs:7,wickets:0},{over:11,runs:9,wickets:0},{over:12,runs:3,wickets:0},
    ],
    balls: [],
  },
  winProb: { team1: 38, team2: 62 },
  aiInsight: "RCB's win probability surged from 32% to 62% in the last 3 overs. Virat Kohli's 52* is the key driver — his strike rate of 136.8 keeps RCB ahead of required run rate. Bumrah's economy of 5.5 limits pressure but RCB needs 86 off 44 balls. Key moment: Over 8 wicket broke the Maxwell-Kohli partnership.",
};

export const MATCHES: Match[] = [
  LIVE_MATCH,
  {
    id:"ipl2026-m39", matchNo:39, season:2026, date:"2026-05-02", time:"19:30 IST",
    venue:"Eden Gardens", city:"Kolkata", status:"upcoming",
    team1Id:"kkr", team2Id:"dc", winProb:{team1:55,team2:45},
  },
  {
    id:"ipl2026-m40", matchNo:40, season:2026, date:"2026-05-03", time:"15:30 IST",
    venue:"PCA Stadium", city:"Mohali", status:"upcoming",
    team1Id:"pbks", team2Id:"rr", winProb:{team1:48,team2:52},
  },
  {
    id:"ipl2026-m41", matchNo:41, season:2026, date:"2026-05-04", time:"19:30 IST",
    venue:"Rajiv Gandhi Intl Stadium", city:"Hyderabad", status:"upcoming",
    team1Id:"srh", team2Id:"csk", winProb:{team1:51,team2:49},
  },
  {
    id:"ipl2026-m37", matchNo:37, season:2026, date:"2026-04-30", time:"19:30 IST",
    venue:"Narendra Modi Stadium", city:"Ahmedabad", status:"completed",
    team1Id:"gt", team2Id:"lsg", tossWinner:"gt", tossDecision:"bat",
    result:"Gujarat Titans won by 24 runs", winnerId:"gt", playerOfMatch:"Shubman Gill",
    innings1:{ teamId:"gt", runs:196, wickets:5, overs:20, runRate:9.8, batting:[], bowling:[], overHistory:[], balls:[] },
    innings2:{ teamId:"lsg", runs:172, wickets:8, overs:20, runRate:8.6, batting:[], bowling:[], overHistory:[], balls:[] },
    aiInsight:"Shubman Gill's 89* off 52 balls was the defining innings. GT's powerplay score of 68/1 set the platform for their 196/5.",
  },
  {
    id:"ipl2026-m36", matchNo:36, season:2026, date:"2026-04-29", time:"19:30 IST",
    venue:"Sawai Mansingh Stadium", city:"Jaipur", status:"completed",
    team1Id:"rr", team2Id:"srh", tossWinner:"srh", tossDecision:"field",
    result:"Rajasthan Royals won by 7 wickets", winnerId:"rr", playerOfMatch:"Sanju Samson",
    innings1:{ teamId:"srh", runs:158, wickets:9, overs:20, runRate:7.9, batting:[], bowling:[], overHistory:[], balls:[] },
    innings2:{ teamId:"rr", runs:159, wickets:3, overs:18.2, runRate:8.67, batting:[], bowling:[], overHistory:[], balls:[] },
    aiInsight:"Sanju Samson's 84* off 51 balls sealed the chase with 10 balls to spare. RR's spin duo took 5 wickets to restrict SRH.",
  },
];

export function getLiveMatch() { return MATCHES.find(m => m.status === 'live'); }
export function getUpcomingMatches() { return MATCHES.filter(m => m.status === 'upcoming'); }
export function getCompletedMatches() { return MATCHES.filter(m => m.status === 'completed'); }
export function getMatchById(id: string) { return MATCHES.find(m => m.id === id); }
