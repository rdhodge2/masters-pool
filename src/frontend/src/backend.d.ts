import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GolferEntry {
    id: string;
    status: string;
    roundScore: bigint;
    name: string;
    thru: string;
    lastUpdated: bigint;
    score: bigint;
    position: string;
}
export interface RawLeaderboardResult {
    rawJson: string;
    source: string;
}
export interface Team {
    id: string;
    ownerName: string;
    picks: Array<string>;
}
export interface backendInterface {
    addTeam(team: Team): Promise<void>;
    deleteTeam(id: string): Promise<void>;
    getLeaderboard(): Promise<Array<GolferEntry>>;
    getRawLeaderboard(): Promise<RawLeaderboardResult>;
    getTeams(): Promise<Array<Team>>;
    refreshLeaderboard(): Promise<void>;
    updateTeam(team: Team): Promise<void>;
}
