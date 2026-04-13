import type { AuthState, ParsedGolfer, Team } from "@/types/golf";
import { create } from "zustand";

interface GolfStore {
  // leaderboard
  leaderboard: ParsedGolfer[];
  leaderboardLoading: boolean;
  leaderboardError: string | null;
  lastUpdated: Date | null;
  rawJson: string | null;
  dataSource: "masters" | "none" | "loading";
  // true ONLY when parser returned at least one player (not just raw JSON received)
  hasValidScores: boolean;
  // true when statusRound="FFFF" (all 4 rounds finished, tournament is over)
  tournamentComplete: boolean;
  // true as soon as setLeaderboard has been called at least once (even with 0 players)
  // — used to suppress the "waiting" banner after the first fetch attempt completes
  hasReceivedResponse: boolean;
  setLeaderboard: (
    data: ParsedGolfer[],
    rawJson?: string,
    source?: string,
    tournamentComplete?: boolean,
  ) => void;
  setLeaderboardLoading: (loading: boolean) => void;
  setLeaderboardError: (error: string | null) => void;

  // teams (state only — mutations go through useTeams hook)
  teams: Team[];
  teamsLoading: boolean;
  teamsError: string | null;
  setTeams: (teams: Team[]) => void;
  setTeamsLoading: (loading: boolean) => void;
  setTeamsError: (error: string | null) => void;

  // auth
  authState: AuthState;
  principalId: string | null;
  setAuthState: (state: AuthState) => void;
  setPrincipalId: (id: string | null) => void;
}

export const useGolfStore = create<GolfStore>((set) => ({
  leaderboard: [],
  leaderboardLoading: true,
  leaderboardError: null,
  lastUpdated: new Date(),
  rawJson: null,
  dataSource: "loading",
  hasValidScores: false,
  tournamentComplete: false,
  hasReceivedResponse: false,

  setLeaderboard: (data, rawJson, _source, tournamentComplete) =>
    set((state) => {
      // Keep existing leaderboard if new parse returned nothing but we had data before
      const nextLeaderboard = data.length > 0 ? data : state.leaderboard;

      // hasValidScores: ONLY true when parser actually returned players
      const nextHasValidScores = data.length > 0 || state.hasValidScores;

      // dataSource: "masters" if we have real parsed players, else "none"
      const nextDataSource: GolfStore["dataSource"] =
        data.length > 0
          ? "masters"
          : state.hasValidScores
            ? state.dataSource
            : "none";

      return {
        leaderboard: nextLeaderboard,
        lastUpdated: new Date(),
        leaderboardError: null,
        rawJson: rawJson ?? state.rawJson ?? null,
        dataSource: nextDataSource,
        hasValidScores: nextHasValidScores,
        tournamentComplete: tournamentComplete ?? state.tournamentComplete,
        // Mark that we've received at least one response from the feed
        hasReceivedResponse: true,
      };
    }),
  setLeaderboardLoading: (loading) => set({ leaderboardLoading: loading }),
  setLeaderboardError: (error) => set({ leaderboardError: error }),

  teams: [],
  teamsLoading: true,
  teamsError: null,
  setTeams: (teams) => set({ teams }),
  setTeamsLoading: (loading) => set({ teamsLoading: loading }),
  setTeamsError: (error) => set({ teamsError: error }),

  authState: "idle",
  principalId: null,
  setAuthState: (authState) => set({ authState }),
  setPrincipalId: (principalId) => set({ principalId }),
}));
