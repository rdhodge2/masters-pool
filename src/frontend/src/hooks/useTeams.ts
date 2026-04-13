import { createActor } from "@/backend";
import { useGolfStore } from "@/store/useGolfStore";
import type { Team } from "@/types/golf";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

/**
 * useTeams — fetches teams from the shared backend canister via React Query.
 * Throws when actor is not ready so React Query retries quickly (vs returning []
 * which looks like success and suppresses retries for the full 60s interval).
 */
export function useTeams() {
  const { actor } = useActor(createActor);
  const setTeams = useGolfStore((s) => s.setTeams);
  const setTeamsLoading = useGolfStore((s) => s.setTeamsLoading);
  const setTeamsError = useGolfStore((s) => s.setTeamsError);
  const teams = useGolfStore((s) => s.teams);
  const teamsLoading = useGolfStore((s) => s.teamsLoading);
  const teamsError = useGolfStore((s) => s.teamsError);
  const queryClient = useQueryClient();

  const query = useQuery<Team[]>({
    queryKey: ["teams"],
    queryFn: async () => {
      // Throw — not return [] — so React Query retries until actor is ready
      if (!actor) throw new Error("Actor not ready");
      console.log("[Teams] Fetching teams from backend...");
      const result = await actor.getTeams();
      console.log("[Teams] Fetched team count:", result.length);
      // Only sync to store when we have a real response
      setTeams(result);
      return result;
    },
    // Always enable — actor availability is checked inside queryFn with retries.
    // Do NOT gate on actorLoading here: for anonymous users isFetching may
    // never become false, leaving teams permanently loading.
    enabled: true,
    refetchInterval: 60_000,
    staleTime: 55_000,
    retry: 20,
    retryDelay: (attempt, error) => {
      // If actor isn't ready yet, retry very quickly (500ms) so teams appear
      // as soon as the actor initializes rather than waiting 8s+ between attempts.
      const isActorNotReady =
        error instanceof Error && error.message === "Actor not ready";
      if (isActorNotReady) return Math.min(500 * (attempt + 1), 2_000);
      return Math.min(1_000 * 1.5 ** attempt, 8_000);
    },
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  // Sync loading state into Zustand.
  // Use query.status === "pending" (not isLoading) — "pending" stays true while
  // React Query is still retrying (no successful response yet), whereas isLoading
  // flips to false after the first failed attempt even while retries are in flight.
  // Also: once teams are in the store (from any render), clear loading immediately.
  useEffect(() => {
    // "pending" = no successful response received yet (includes all retry attempts)
    const isPending = query.status === "pending" && teams.length === 0;
    setTeamsLoading(isPending);
  }, [query.status, teams.length, setTeamsLoading]);

  // Sync error state into Zustand (only persist after all retries exhausted)
  useEffect(() => {
    if (query.error && !query.isFetching) {
      const msg =
        query.error instanceof Error
          ? query.error.message
          : "Failed to load teams";
      console.error("[Teams] Query error:", msg);
      setTeamsError(msg);
    } else if (!query.error) {
      setTeamsError(null);
    }
  }, [query.error, query.isFetching, setTeamsError]);

  const addTeam = async (team: Team): Promise<void> => {
    if (!actor) throw new Error("Actor not ready");
    await actor.addTeam(team);
    await queryClient.invalidateQueries({ queryKey: ["teams"] });
  };

  const updateTeam = async (team: Team): Promise<void> => {
    if (!actor) throw new Error("Actor not ready");
    await actor.updateTeam(team);
    await queryClient.invalidateQueries({ queryKey: ["teams"] });
  };

  const deleteTeam = async (id: string): Promise<void> => {
    if (!actor) throw new Error("Actor not ready");
    await actor.deleteTeam(id);
    await queryClient.invalidateQueries({ queryKey: ["teams"] });
  };

  return {
    teams,
    teamsLoading,
    teamsError,
    addTeam,
    updateTeam,
    deleteTeam,
    refetch: () => queryClient.invalidateQueries({ queryKey: ["teams"] }),
  };
}

/** Mutation-style hook for admin page mutations (add/update/delete with loading state). */
export function useAddTeam() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (team: Team) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.addTeam(team);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teams"] }),
  });
}

export function useUpdateTeam() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (team: Team) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updateTeam(team);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teams"] }),
  });
}

export function useDeleteTeam() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteTeam(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["teams"] }),
  });
}
