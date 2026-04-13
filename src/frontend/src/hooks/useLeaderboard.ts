import { createActor } from "@/backend";
import { extractStatusRound, parseMastersJson } from "@/lib/espnParser";
import { useGolfStore } from "@/store/useGolfStore";
import type { ParsedGolfer } from "@/types/golf";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

type ActorWithRaw = {
  getRawLeaderboard(): Promise<{ rawJson: string; source: string }>;
  refreshLeaderboard(): Promise<void>;
};

const MASTERS_FEED_URL =
  "https://www.masters.com/en_US/scores/feeds/2026/scores.json";

// CORS proxies to try in order (browser fetch needs CORS)
const CORS_PROXIES = [
  (url: string) =>
    `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
  (url: string) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
];

/**
 * Fetch the Masters scores feed directly from the browser.
 * Tries direct fetch first (works if masters.com sends CORS headers),
 * then falls through CORS proxies.
 * Returns the raw JSON string, or throws if all attempts fail.
 */
async function fetchMastersFeedDirect(): Promise<string> {
  // Attempt 1: direct fetch (may succeed if CORS headers are present)
  try {
    const res = await fetch(MASTERS_FEED_URL, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const text = await res.text();
      if (text && text.length > 100) {
        console.log(`[MastersFeed] Direct fetch OK — ${text.length} bytes`);
        return text;
      }
    }
  } catch (e) {
    console.warn("[MastersFeed] Direct fetch failed:", String(e));
  }

  // Attempt 2+: CORS proxies
  for (let i = 0; i < CORS_PROXIES.length; i++) {
    const proxyUrl = CORS_PROXIES[i](MASTERS_FEED_URL);
    try {
      console.log(`[MastersFeed] Trying proxy ${i + 1}: ${proxyUrl}`);
      const res = await fetch(proxyUrl, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        console.warn(`[MastersFeed] Proxy ${i + 1} HTTP ${res.status}`);
        continue;
      }
      const text = await res.text();
      if (!text || text.length < 100) {
        console.warn(
          `[MastersFeed] Proxy ${i + 1} returned empty/tiny response`,
        );
        continue;
      }

      // allorigins wraps the response in { contents: "...", status: {...} }
      let rawJson = text;
      try {
        const wrapper = JSON.parse(text) as Record<string, unknown>;
        if (
          typeof wrapper.contents === "string" &&
          wrapper.contents.length > 50
        ) {
          rawJson = wrapper.contents;
          console.log(
            `[MastersFeed] Proxy ${i + 1} unwrapped allorigins contents — ${rawJson.length} bytes`,
          );
        }
      } catch {
        // text was already raw JSON — use as-is
      }

      if (rawJson.length > 100) {
        console.log(
          `[MastersFeed] Proxy ${i + 1} OK — ${rawJson.length} bytes`,
        );
        return rawJson;
      }
    } catch (e) {
      console.warn(`[MastersFeed] Proxy ${i + 1} error:`, String(e));
    }
  }

  throw new Error("All Masters feed fetch attempts failed");
}

/**
 * Fallback: try the backend canister's cached copy.
 * This is the last resort if all direct/proxy fetches fail.
 */
async function fetchMastersFeedViaBackend(
  actor: ActorWithRaw,
): Promise<string> {
  console.log("[MastersFeed] Falling back to backend canister cache...");
  const result = await actor.getRawLeaderboard();
  const rawJson = result.rawJson ?? "";
  console.log(
    `[MastersFeed] Backend returned ${rawJson.length} bytes | source: ${result.source ?? "none"}`,
  );
  return rawJson;
}

export function useLeaderboard() {
  const { actor } = useActor(createActor);
  const setLeaderboard = useGolfStore((s) => s.setLeaderboard);
  const setLeaderboardLoading = useGolfStore((s) => s.setLeaderboardLoading);
  const setLeaderboardError = useGolfStore((s) => s.setLeaderboardError);

  const query = useQuery<ParsedGolfer[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      console.log("[Leaderboard] Starting fetch pipeline...");

      let rawJson = "";

      // PRIMARY: fetch directly from the browser (no backend canister needed)
      try {
        rawJson = await fetchMastersFeedDirect();
      } catch (directErr) {
        console.warn(
          "[Leaderboard] Direct/proxy fetch failed, trying backend:",
          String(directErr),
        );
        // FALLBACK: backend canister cached copy
        if (!actor) {
          console.warn("[Leaderboard] Actor not ready for fallback — retrying");
          throw new Error("Actor not ready");
        }
        try {
          rawJson = await fetchMastersFeedViaBackend(
            actor as unknown as ActorWithRaw,
          );
        } catch (backendErr) {
          console.error(
            "[Leaderboard] Backend fallback also failed:",
            String(backendErr),
          );
          throw backendErr;
        }
      }

      if (!rawJson || rawJson.trim().length < 10) {
        console.warn("[Leaderboard] All sources returned empty JSON");
        setLeaderboard([], "", "none", false);
        return [];
      }

      console.log("[Leaderboard] Raw JSON preview:", rawJson.slice(0, 300));

      // Extract statusRound — "FFFF" = tournament complete
      const statusRound = extractStatusRound(rawJson);
      const tournamentComplete = statusRound === "FFFF";
      console.log(
        `[Leaderboard] statusRound="${statusRound}" | tournamentComplete=${tournamentComplete}`,
      );

      const parsed = parseMastersJson(rawJson);
      console.log(
        `[Leaderboard] Parser found ${parsed.length} players | hasValidScores=${parsed.length > 0}`,
      );

      if (parsed.length === 0) {
        console.error(
          `[Leaderboard] ✗ Parser returned 0 golfers from ${rawJson.length} bytes — raw preview:`,
          rawJson.slice(0, 500),
        );
        // Still record tournamentComplete even if parse failed for banner logic
        setLeaderboard([], rawJson, "none", tournamentComplete);
      } else {
        console.log(`[Leaderboard] ✓ ${parsed.length} golfers loaded`);
        setLeaderboard(parsed, rawJson, "masters", tournamentComplete);
      }

      return parsed;
    },
    // Always enabled — direct fetch doesn't need the actor
    enabled: true,
    // Tournament is over: fetch once on mount, then poll very infrequently (24h)
    // since scores are final/static
    refetchInterval: (q) => {
      const hasData = (q.state.data?.length ?? 0) > 0;
      // If we have data from a completed tournament, no need to re-poll often
      return hasData ? 24 * 60 * 60 * 1_000 : 30_000;
    },
    staleTime: 0,
    // Retry aggressively for "Actor not ready" (backoff), less so for other errors
    retry: 10,
    retryDelay: (attempt, error) => {
      const isActorNotReady =
        error instanceof Error && error.message === "Actor not ready";
      if (isActorNotReady) return Math.min(500 * (attempt + 1), 2_000);
      return Math.min(2_000 * (attempt + 1), 10_000);
    },
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    setLeaderboardLoading(query.isLoading);
  }, [query.isLoading, setLeaderboardLoading]);

  useEffect(() => {
    if (query.error && !query.isFetching) {
      const msg =
        query.error instanceof Error ? query.error.message : "Unknown error";
      if (msg !== "Actor not ready") {
        console.error("[Leaderboard] Query error:", msg);
        setLeaderboardError(msg);
      }
    } else if (!query.error) {
      setLeaderboardError(null);
    }
  }, [query.error, query.isFetching, setLeaderboardError]);

  return {
    data: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    lastUpdated: query.dataUpdatedAt ? new Date(query.dataUpdatedAt) : null,
  };
}

export function useRefreshLeaderboard() {
  // actor kept for API compatibility — refresh now just invalidates the direct-fetch cache
  useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      console.log("[RefreshLeaderboard] Invalidating leaderboard cache...");
      // Tournament is complete — invalidate to trigger a fresh direct fetch
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
    onError: (err) => {
      console.warn("[RefreshLeaderboard] Error:", err);
    },
  });
}
