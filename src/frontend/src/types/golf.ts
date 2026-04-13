export interface GolferEntry {
  id: string;
  name: string;
  position: string;
  score: bigint;
  roundScore: bigint;
  thru: string;
  status: string;
  lastUpdated: bigint;
}

export interface ParsedGolfer {
  id: string;
  name: string;
  position: string;
  score: number; // score-to-par as number (E=0, -3=-3, +2=2)
  scoreValid?: boolean; // true if score was actually parsed (not defaulted to 0)
  thru: string; // "F", "Thru 14", "-" etc
  status: "active" | "cut" | "withdrawn" | "scheduled";
  /** Combined score after 36 holes (round1 + round2). Used for cut detection: >= +5 means missed cut. */
  after36Score?: number;
}

export interface Team {
  id: string;
  ownerName: string;
  picks: string[]; // one player name per tier (6 total)
}

export interface PoolTeam extends Team {
  golferScores: GolferScoreDetail[];
  totalScore: number;
  countingPlayers: number[]; // indices of the 4 counting players
  hasLeader: boolean;
  rank: number;
}

export interface GolferScoreDetail {
  name: string;
  tier: number;
  score: number;
  position: string;
  thru: string;
  status: string;
  isCounting: boolean;
  missedCut: boolean;
  notFound?: boolean; // true when player name couldn't be matched in leaderboard
}

export interface TierList {
  tier: number;
  label: string;
  players: string[];
}

export type AuthState = "idle" | "authenticating" | "authenticated" | "error";

export type ViewMode = "performance" | "standings" | "admin";
