import { AzaleaMotif } from "@/components/AzaleaMotif";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { normalizeName } from "@/lib/espnParser";
import { useGolfStore } from "@/store/useGolfStore";
import type { GolferScoreDetail, ParsedGolfer, PoolTeam } from "@/types/golf";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const MC_PENALTY = 10;
// NOT_FOUND_PENALTY = 0 means unmatched players don't inflate the team score.
// They show "N/F" in the UI and are excluded from the counting 4 calculation
// (the counting 4 prefers found players). This avoids teams showing huge scores
// just because the leaderboard hasn't loaded names yet or a name didn't match.
const NOT_FOUND_PENALTY = 0;

// ── How It Works Modal ────────────────────────────────────────────────────────

const TIER_SUMMARY = [
  {
    num: 1,
    label: "Elite favorites",
    odds: "Shortest odds · top pre-tournament picks",
    examples: "Scheffler, McIlroy, DeChambeau",
  },
  {
    num: 2,
    label: "Top contenders",
    odds: "Second-shortest odds · strong title threats",
    examples: "Rose, Spieth, Matsuyama",
  },
  {
    num: 3,
    label: "Strong picks",
    odds: "Mid-range odds · capable of a run",
    examples: "Min Woo Lee, Thomas, Scott",
  },
  {
    num: 4,
    label: "Value picks",
    odds: "Longer odds · solid sleeper upside",
    examples: "Conners, Spaun, Kitayama",
  },
  {
    num: 5,
    label: "Sleepers",
    odds: "Long odds · potential surprise contenders",
    examples: "Homa, Im, Berger",
  },
  {
    num: 6,
    label: "Long shots",
    odds: "Longest odds · biggest underdogs",
    examples: "Clark, Johnson, Gerard",
  },
];

const HOW_IT_WORKS_SECTIONS = [
  {
    heading: "The Pool",
    body: "Each participant drafts a team of 6 golfers from the Masters field. You compete against everyone else in the pool — lowest team score wins.",
  },
  {
    heading: "Scoring",
    body: "Each player's score is their total to-par for the tournament (e.g. −12 = 12 under par). Only your best 4 of 6 players' scores count toward your team total. Lower is better.",
  },
  {
    heading: "Missed Cut Rule",
    body: "If a player misses the cut after Friday's 36 holes, they don't play the weekend. A +10 penalty is added to their pre-cut score before the best-4-of-6 calculation. Missed cut players are shown with an 'MC' badge.",
  },
  {
    heading: "Winning",
    body: "The team with the lowest total score wins. Ties are shared. Good luck!",
  },
];

function HowItWorksModal({ onClose }: { onClose: () => void }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ backgroundColor: "oklch(0.05 0 0 / 0.55)" }}
      data-ocid="how-it-works-modal"
    >
      {/* Backdrop button for dismiss */}
      <button
        type="button"
        className="absolute inset-0 w-full h-full cursor-default"
        onClick={onClose}
        aria-label="Close how it works"
        tabIndex={-1}
      />
      <div
        className="relative w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl overflow-hidden shadow-2xl"
        style={{
          backgroundColor: "oklch(0.995 0.005 88)",
          maxHeight: "92dvh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Modal header — Masters green */}
        <div
          className="flex items-center justify-between px-5 py-4 flex-shrink-0"
          style={{ backgroundColor: "oklch(0.38 0.12 155)" }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.14em] font-body"
              style={{ color: "oklch(0.70 0.12 67 / 0.70)" }}
            >
              Masters Pool
            </span>
            <span
              className="w-px h-3 block"
              style={{ backgroundColor: "oklch(0.70 0.12 67 / 0.30)" }}
            />
            <h2
              className="font-display font-bold text-lg leading-tight"
              style={{ color: "oklch(0.70 0.12 67)" }}
            >
              How It Works
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
            style={{ color: "oklch(0.70 0.12 67 / 0.80)" }}
            aria-label="Close how it works"
            data-ocid="how-it-works-close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-5 py-5 space-y-5">
          {/* Section: The Pool */}
          <section>
            <h3
              className="font-display font-bold text-base mb-1.5"
              style={{ color: "oklch(0.38 0.12 155)" }}
            >
              The Pool
            </h3>
            <p
              className="text-sm font-body leading-relaxed"
              style={{ color: "oklch(0.25 0 0 / 0.80)" }}
            >
              Each participant drafts a team of 6 golfers from the Masters
              field. You compete against everyone else in the pool — lowest team
              score wins.
            </p>
          </section>

          {/* Gold divider */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.70 0.12 67 / 0.50), oklch(0.70 0.12 67 / 0.15), transparent)",
            }}
          />

          {/* Section: The 6 Tiers */}
          <section>
            <h3
              className="font-display font-bold text-base mb-1.5"
              style={{ color: "oklch(0.38 0.12 155)" }}
            >
              The 6 Tiers
            </h3>
            <p
              className="text-sm font-body leading-relaxed mb-3"
              style={{ color: "oklch(0.25 0 0 / 0.80)" }}
            >
              The field is split into 6 tiers based on{" "}
              <span
                style={{ color: "oklch(0.38 0.12 155)" }}
                className="font-semibold"
              >
                pre-tournament betting odds
              </span>{" "}
              — Tier 1 holds the shortest-odds favorites, Tier 6 the
              longest-odds underdogs. Every team drafts exactly one player per
              tier, ensuring everyone has a mix of elite picks and value plays.
            </p>
            <div
              className="rounded-xl overflow-hidden border"
              style={{ borderColor: "oklch(0.70 0.12 67 / 0.20)" }}
            >
              {TIER_SUMMARY.map((tier, i) => (
                <div
                  key={tier.num}
                  className="flex items-center gap-3 px-3 py-2.5"
                  style={{
                    backgroundColor:
                      i % 2 === 0
                        ? "oklch(0.38 0.12 155 / 0.04)"
                        : "oklch(0.995 0.005 88)",
                    borderBottom:
                      i < TIER_SUMMARY.length - 1
                        ? "1px solid oklch(0.70 0.12 67 / 0.12)"
                        : "none",
                  }}
                >
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-body"
                    style={{
                      backgroundColor: "oklch(0.70 0.12 67)",
                      color: "oklch(0.10 0 0)",
                    }}
                  >
                    {tier.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className="text-xs font-semibold font-body block leading-tight"
                      style={{ color: "oklch(0.25 0 0)" }}
                    >
                      {tier.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Gold divider */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.70 0.12 67 / 0.50), oklch(0.70 0.12 67 / 0.15), transparent)",
            }}
          />

          {/* Remaining sections */}
          {HOW_IT_WORKS_SECTIONS.map((section, i) => (
            <section key={section.heading}>
              <h3
                className="font-display font-bold text-base mb-1.5"
                style={{ color: "oklch(0.38 0.12 155)" }}
              >
                {section.heading}
              </h3>
              <p
                className="text-sm font-body leading-relaxed"
                style={{ color: "oklch(0.25 0 0 / 0.80)" }}
              >
                {section.body}
              </p>
              {i < HOW_IT_WORKS_SECTIONS.length - 1 && (
                <div
                  className="h-px w-full mt-5"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.70 0.12 67 / 0.50), oklch(0.70 0.12 67 / 0.15), transparent)",
                  }}
                />
              )}
            </section>
          ))}

          {/* Bottom padding for safe area */}
          <div className="h-2" />
        </div>
      </div>
    </div>
  );
}

// ── findGolfer — multi-strategy name matching ─────────────────────────────────

function buildFindGolfer(leaderboard: ParsedGolfer[]) {
  // Primary map: full normalized name → golfer
  const exactMap = new Map<string, ParsedGolfer>(
    leaderboard.map((g) => [normalizeName(g.name), g]),
  );

  // Secondary map: last name only → golfer (for fast last-name lookups)
  // The Masters feed last_name is the most reliable unique key
  const lastNameMap = new Map<string, ParsedGolfer>();
  const lastNameCounts = new Map<string, number>();
  for (const g of leaderboard) {
    const parts = normalizeName(g.name).split(" ").filter(Boolean);
    const last = parts[parts.length - 1] ?? "";
    if (last) {
      lastNameCounts.set(last, (lastNameCounts.get(last) ?? 0) + 1);
      // Only store in lastNameMap when unambiguous (set after counting)
    }
  }
  for (const g of leaderboard) {
    const parts = normalizeName(g.name).split(" ").filter(Boolean);
    const last = parts[parts.length - 1] ?? "";
    if (last && (lastNameCounts.get(last) ?? 0) === 1) {
      lastNameMap.set(last, g);
    }
  }

  return function findGolfer(rawName: string): ParsedGolfer | undefined {
    const normalized = normalizeName(rawName);
    if (!normalized) return undefined;

    // Strategy 1: exact normalized full-name match
    const exact = exactMap.get(normalized);
    if (exact) return exact;

    const queryParts = normalized.split(" ").filter(Boolean);
    if (queryParts.length === 0) return undefined;

    const queryLast = queryParts[queryParts.length - 1];
    const queryFirst = queryParts[0];

    // Strategy 2: last name only via pre-built unambiguous map
    // This is the PRIMARY match path for the Masters feed (team picks often store
    // just a last name or "First Last" where last_name is the authoritative key)
    if (queryLast.length >= 3) {
      const byLast = lastNameMap.get(queryLast);
      if (byLast) return byLast;
    }

    // Strategy 2b: query IS just a last name (single word) — try it directly
    if (queryParts.length === 1 && queryLast.length >= 3) {
      for (const [key, golfer] of exactMap) {
        const kParts = key.split(" ").filter(Boolean);
        if (kParts[kParts.length - 1] === queryLast) return golfer;
      }
    }

    // Strategy 3: last name + first initial match
    for (const [key, golfer] of exactMap) {
      const kParts = key.split(" ").filter(Boolean);
      if (kParts.length < 2) continue;
      const kLast = kParts[kParts.length - 1];
      const kFirst = kParts[0];
      if (
        kLast === queryLast &&
        (kFirst === queryFirst ||
          kFirst.startsWith(queryFirst[0]) ||
          queryFirst.startsWith(kFirst[0]))
      ) {
        return golfer;
      }
    }

    // Strategy 4: contains match (either string contains the other)
    for (const [key, golfer] of exactMap) {
      if (key.includes(normalized) || normalized.includes(key)) return golfer;
    }

    // Strategy 5: word-by-word — every word in shorter appears in longer
    for (const [key, golfer] of exactMap) {
      const kParts = key.split(" ").filter(Boolean);
      const shorter = queryParts.length <= kParts.length ? queryParts : kParts;
      const longer = queryParts.length <= kParts.length ? kParts : queryParts;
      if (shorter.length >= 2 && shorter.every((w) => longer.includes(w))) {
        return golfer;
      }
    }

    // Strategy 6: partial last name prefix match (handles accent normalization edge cases)
    if (queryLast.length >= 5) {
      for (const [key, golfer] of exactMap) {
        const kParts = key.split(" ").filter(Boolean);
        const kLast = kParts[kParts.length - 1];
        if (
          kLast.startsWith(queryLast.slice(0, 5)) ||
          queryLast.startsWith(kLast.slice(0, 5))
        ) {
          return golfer;
        }
      }
    }

    console.log(
      `[NameMatch] No match for "${rawName}" (normalized: "${normalized}")`,
    );
    return undefined;
  };
}

// ── computePoolTeams ──────────────────────────────────────────────────────────

function computePoolTeams(
  teams: ReturnType<typeof useGolfStore.getState>["teams"],
  leaderboard: ParsedGolfer[],
): PoolTeam[] {
  const findGolfer = buildFindGolfer(leaderboard);
  const hasData = leaderboard.length > 0;

  // Leader: lowest score
  const sorted = [...leaderboard].sort((a, b) => a.score - b.score);
  const effectiveLeader = sorted[0] ?? null;
  const leaderNormalized = effectiveLeader
    ? normalizeName(effectiveLeader.name)
    : null;

  const poolTeams: PoolTeam[] = teams.map((team) => {
    const golferScores: GolferScoreDetail[] = team.picks.map(
      (name, tierIdx) => {
        const entry = hasData ? findGolfer(name) : undefined;
        const notFound = hasData && !entry;

        // A player missed the cut if:
        //   (a) their parsed status is "cut" (from feed status field), OR
        //   (b) their combined round1+round2 score is >= +5
        const missedCut =
          !!entry &&
          (entry.status === "cut" ||
            (entry.after36Score !== undefined && entry.after36Score >= 5));

        let score: number;
        if (!hasData) {
          score = 0;
        } else if (notFound) {
          score = NOT_FOUND_PENALTY;
        } else if (missedCut) {
          // Missed cut: add +10 penalty to the player's pre-cut score
          score = entry!.score + MC_PENALTY;
        } else if (entry!.status === "withdrawn") {
          score = NOT_FOUND_PENALTY;
        } else {
          score = entry!.score;
        }

        return {
          name,
          tier: tierIdx + 1,
          score,
          position: entry?.position ?? (notFound ? "N/F" : "-"),
          thru: entry?.thru ?? "",
          status: entry?.status ?? (notFound ? "notfound" : "pending"),
          isCounting: false,
          missedCut,
          notFound: notFound ?? false,
        };
      },
    );

    // Scoring team = lowest (best) 4 of all 6 golfers.
    // Use notFound flag (not score) to separate found vs not-found players.
    // notFound players are excluded from counting 4 unless there aren't enough found ones.
    const indexed = golferScores.map((g, i) => ({
      score: g.score,
      idx: i,
      notFound: g.notFound ?? false,
    }));
    const foundIndexed = indexed.filter((x) => !x.notFound);
    const notFoundIndexed = indexed.filter((x) => x.notFound);

    const top4 = [
      ...foundIndexed.sort((a, b) => a.score - b.score).slice(0, 4),
      ...notFoundIndexed.slice(0, Math.max(0, 4 - foundIndexed.length)),
    ].slice(0, 4);

    const countingIndices = new Set(top4.map((x) => x.idx));
    for (let i = 0; i < golferScores.length; i++) {
      golferScores[i].isCounting = countingIndices.has(i);
    }

    // Only sum scores from found players in top4 — notFound contribute 0 so they
    // don't inflate the total (the "—" shown in UI represents their unknown score)
    const totalScore = hasData
      ? top4.reduce((sum, x) => (x.notFound ? sum : sum + x.score), 0)
      : 0;

    // Check if team has the current leader — use name matching
    const findG = buildFindGolfer(leaderboard);
    const hasLeader = effectiveLeader
      ? team.picks.some((p) => {
          const match = findG(p);
          return match && normalizeName(match.name) === leaderNormalized;
        })
      : false;

    return {
      ...team,
      golferScores,
      totalScore,
      countingPlayers: [...countingIndices],
      hasLeader,
      rank: 0,
    };
  });

  poolTeams.sort((a, b) => a.totalScore - b.totalScore);
  poolTeams.forEach((t, i) => {
    if (i === 0) {
      t.rank = 1;
    } else if (t.totalScore === poolTeams[i - 1].totalScore) {
      // Same score as previous — share the same rank
      t.rank = poolTeams[i - 1].rank;
    } else {
      // Different score — rank is the 1-based position after all tied teams above
      t.rank = i + 1;
    }
  });

  return poolTeams;
}

// ── useScoreFlash ─────────────────────────────────────────────────────────────

function useScoreFlash(score: number) {
  const [flashing, setFlashing] = useState(false);
  const prevScore = useRef(score);

  useEffect(() => {
    if (prevScore.current !== score) {
      setFlashing(true);
      const t = setTimeout(() => setFlashing(false), 700);
      prevScore.current = score;
      return () => clearTimeout(t);
    }
  }, [score]);

  return flashing;
}

// ── PlayerRow ─────────────────────────────────────────────────────────────────

interface PlayerRowProps {
  g: GolferScoreDetail;
  noData: boolean;
}

function PlayerRow({ g, noData }: PlayerRowProps) {
  const thruLabel = g.thru || "-";
  const isFinished = thruLabel === "F" || thruLabel === "MC";
  const isNotStarted = thruLabel === "-" || noData;

  return (
    <div
      className={[
        "flex items-center justify-between text-xs rounded-lg px-2.5 py-1.5 font-body transition-smooth",
        g.isCounting ? "border" : "border border-transparent",
        // MC players: slightly dimmed but not as aggressive as non-counting non-MC players
        !g.isCounting && !g.missedCut ? "opacity-55" : "",
        !g.isCounting && g.missedCut ? "opacity-80" : "",
      ].join(" ")}
      style={
        g.isCounting
          ? {
              backgroundColor: "oklch(0.70 0.12 67 / 0.08)",
              borderColor: "oklch(0.70 0.12 67 / 0.30)",
            }
          : g.missedCut
            ? {
                backgroundColor: "oklch(0.55 0.18 30 / 0.05)",
                borderColor: "oklch(0.55 0.18 30 / 0.15)",
              }
            : { backgroundColor: "oklch(0.94 0.006 88 / 0.5)" }
      }
    >
      <span className="flex items-center gap-2 min-w-0 truncate">
        <span
          className="text-[9px] font-semibold w-5 flex-shrink-0 text-center rounded px-0.5 py-0.5"
          style={
            g.isCounting
              ? {
                  backgroundColor: "oklch(0.70 0.12 67 / 0.25)",
                  color: "oklch(0.40 0.09 67)",
                }
              : {
                  backgroundColor: "oklch(0.88 0.008 85 / 0.8)",
                  color: "oklch(0.52 0.01 88)",
                }
          }
        >
          T{g.tier}
        </span>
        <span className="truncate">{g.name}</span>
        {g.missedCut && (
          <span
            className="inline-flex items-stretch flex-shrink-0 rounded overflow-hidden leading-none"
            style={{
              fontSize: "9px",
              border: "1px solid oklch(0.42 0.12 155 / 0.45)",
            }}
            title="Missed cut — +10 penalty applied to pre-cut score"
            aria-label="Missed cut, plus ten penalty"
          >
            <span
              className="px-1.5 py-[3px] flex items-center font-semibold tracking-wider"
              style={{
                backgroundColor: "oklch(0.38 0.12 155)",
                color: "oklch(0.88 0.08 78)",
                letterSpacing: "0.08em",
              }}
            >
              MC
            </span>
            <span
              className="px-1.5 py-[3px] flex items-center font-medium"
              style={{
                backgroundColor: "oklch(0.38 0.12 155 / 0.10)",
                color: "oklch(0.42 0.10 155)",
              }}
            >
              +10
            </span>
          </span>
        )}
      </span>

      <span className="flex items-center gap-2.5 flex-shrink-0 ml-2">
        {noData ? (
          <span
            className="text-[10px] italic"
            style={{ color: "oklch(0.65 0.01 88)" }}
          >
            —
          </span>
        ) : g.notFound ? (
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
            style={{
              backgroundColor: "oklch(0.65 0.18 30 / 0.12)",
              color: "oklch(0.55 0.18 30)",
            }}
          >
            N/F
          </span>
        ) : (
          <>
            <span
              className="text-[9px] font-medium tabular-nums px-1.5 py-0.5 rounded-full flex-shrink-0"
              style={
                g.missedCut
                  ? {
                      backgroundColor: "oklch(0.50 0.20 27 / 0.12)",
                      color: "oklch(0.45 0.18 27)",
                      fontWeight: 700,
                    }
                  : isFinished
                    ? {
                        backgroundColor: "oklch(0.38 0.12 155 / 0.10)",
                        color: "oklch(0.38 0.12 155 / 0.80)",
                      }
                    : isNotStarted
                      ? {
                          backgroundColor: "oklch(0.88 0.008 85 / 0.6)",
                          color: "oklch(0.60 0.01 88)",
                        }
                      : {
                          backgroundColor: "oklch(0.70 0.12 67 / 0.12)",
                          color: "oklch(0.38 0.10 155)",
                        }
              }
              title={
                g.missedCut
                  ? "Missed cut — +10 penalty applied"
                  : `Thru: ${thruLabel}`
              }
            >
              {thruLabel}
            </span>
            <ScoreDisplay
              score={g.score}
              className="text-xs min-w-[2rem] text-right"
            />
          </>
        )}
        {g.isCounting && (
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: "oklch(0.70 0.12 67)" }}
            title="Counting"
            aria-label="Counting player"
          />
        )}
      </span>
    </div>
  );
}

// ── TeamCard ──────────────────────────────────────────────────────────────────

interface TeamCardProps {
  team: PoolTeam;
  animDelay?: number;
  noData: boolean;
}

function TeamCard({ team, animDelay = 0, noData }: TeamCardProps) {
  const [expanded, setExpanded] = useState(true);
  const flashing = useScoreFlash(team.totalScore);
  const isFirst = team.rank === 1;
  const isTop3 = team.rank <= 3;

  return (
    <div
      className={[
        "border rounded-xl overflow-hidden transition-smooth hover:shadow-elevated relative",
        "animate-[fade-in_0.4s_ease-out_both]",
        flashing ? "score-flash" : "",
      ].join(" ")}
      style={{
        animationDelay: `${animDelay}ms`,
        backgroundColor: "oklch(0.995 0.003 88)",
        borderColor: isFirst
          ? "oklch(0.70 0.12 67 / 0.70)"
          : team.hasLeader
            ? "oklch(0.70 0.12 67 / 0.40)"
            : "oklch(0.88 0.008 85)",
        boxShadow: isFirst
          ? "0 4px 20px oklch(0.70 0.12 67 / 0.15), 0 2px 8px oklch(0 0 0 / 0.06)"
          : "0 2px 8px oklch(0 0 0 / 0.04)",
      }}
      data-ocid={`team-card-${team.id}`}
    >
      {/* Card header band */}
      <button
        type="button"
        className="w-full px-4 pt-3.5 pb-3 flex items-start justify-between gap-3 cursor-pointer"
        style={{
          backgroundColor: isFirst
            ? "oklch(0.70 0.12 67 / 0.10)"
            : isTop3
              ? "oklch(0.38 0.12 155 / 0.06)"
              : "oklch(0.94 0.006 88 / 0.5)",
        }}
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={`Toggle ${team.ownerName}'s picks`}
      >
        {/* Rank + name */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm font-display"
            style={
              isFirst
                ? {
                    backgroundColor: "oklch(0.70 0.12 67)",
                    color: "oklch(0.10 0 0)",
                    boxShadow: "0 2px 6px oklch(0.70 0.12 67 / 0.4)",
                  }
                : isTop3
                  ? {
                      backgroundColor: "oklch(0.38 0.12 155)",
                      color: "oklch(0.995 0.003 88)",
                    }
                  : {
                      backgroundColor: "oklch(0.88 0.008 85)",
                      color: "oklch(0.52 0.01 88)",
                    }
            }
            aria-label={`Rank ${team.rank}`}
          >
            {team.rank}
          </div>
          <div className="min-w-0 text-left">
            <p
              className="font-display font-semibold text-base leading-tight truncate"
              style={{ color: "oklch(0.12 0 0)" }}
            >
              {team.ownerName}
            </p>
            {team.hasLeader && (
              <Badge
                className="text-[10px] h-4 px-1.5 gap-0.5 font-body border mt-0.5"
                style={{
                  backgroundColor: "oklch(0.70 0.12 67 / 0.15)",
                  color: "oklch(0.40 0.09 67)",
                  borderColor: "oklch(0.70 0.12 67 / 0.40)",
                }}
                data-ocid={`in-money-badge-${team.id}`}
              >
                <Trophy size={8} />
                In the Money
              </Badge>
            )}
          </div>
        </div>

        {/* Score + chevron */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="text-right">
            <p
              className="text-[10px] uppercase tracking-wider font-body leading-none mb-0.5"
              style={{ color: "oklch(0.52 0.01 88)" }}
            >
              Score
            </p>
            {noData ? (
              <span
                className="text-xl font-display font-bold"
                style={{ color: "oklch(0.60 0.01 88)" }}
              >
                —
              </span>
            ) : (
              <ScoreDisplay
                score={team.totalScore}
                className={
                  isFirst ? "text-3xl leading-none" : "text-2xl leading-none"
                }
              />
            )}
          </div>
          <span style={{ color: "oklch(0.60 0.01 88)" }}>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </span>
        </div>
      </button>

      {/* Divider */}
      <div
        className="h-px"
        style={{
          background: isFirst
            ? "linear-gradient(90deg, transparent, oklch(0.70 0.12 67 / 0.40), transparent)"
            : "oklch(0.88 0.008 85)",
        }}
      />

      {/* Player rows — collapsible */}
      {expanded && (
        <div className="px-3 py-2.5 space-y-1.5">
          {team.golferScores.map((g) => (
            <PlayerRow key={`${g.name}-${g.tier}`} g={g} noData={noData} />
          ))}
        </div>
      )}

      {/* Decorative azalea corner */}
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        aria-hidden="true"
      >
        <AzaleaMotif size="sm" opacity={0.1} />
      </div>
    </div>
  );
}

// ── Skeletons ─────────────────────────────────────────────────────────────────

function StandingsSkeletons() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {["s1", "s2", "s3", "s4", "s5", "s6"].map((id) => (
        <div
          key={id}
          className="rounded-xl overflow-hidden border"
          style={{
            borderColor: "oklch(0.88 0.008 85)",
            backgroundColor: "oklch(0.995 0.003 88)",
          }}
        >
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{ backgroundColor: "oklch(0.94 0.006 88 / 0.5)" }}
          >
            <div className="flex items-center gap-2.5">
              <Skeleton className="w-9 h-9 rounded-full bg-muted/30" />
              <Skeleton className="h-4 w-24 bg-muted/20" />
            </div>
            <Skeleton className="h-8 w-12 bg-muted/20" />
          </div>
          <div className="px-3 py-3 space-y-2">
            {["p1", "p2", "p3", "p4", "p5", "p6"].map((pid) => (
              <Skeleton
                key={pid}
                className="h-6 w-full bg-muted/15 rounded-md"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── StandingsPage ─────────────────────────────────────────────────────────────

export default function StandingsPage() {
  const leaderboard = useGolfStore((s) => s.leaderboard);
  const leaderboardLoading = useGolfStore((s) => s.leaderboardLoading);
  const dataSource = useGolfStore((s) => s.dataSource);
  const hasValidScores = useGolfStore((s) => s.hasValidScores);
  const hasReceivedResponse = useGolfStore((s) => s.hasReceivedResponse);
  const teams = useGolfStore((s) => s.teams);
  const teamsLoading = useGolfStore((s) => s.teamsLoading);
  const lastUpdated = useGolfStore((s) => s.lastUpdated);
  const tournamentComplete = useGolfStore((s) => s.tournamentComplete);

  // noData: true only if we genuinely have no players AND no valid scores from backend
  const noData = leaderboard.length === 0 && !hasValidScores;

  // Show loading skeletons only while the very first load is in progress.
  const isLoading =
    (leaderboardLoading && leaderboard.length === 0 && !hasValidScores) ||
    (teamsLoading && teams.length === 0);

  // Show "waiting for data" banner ONLY when:
  // - we have no data at all
  // - not currently loading
  // - we have NOT yet received any response (first ever fetch not yet complete)
  // Never show after a response has been received — prevents permanent "waiting" state
  const showNoDataBanner =
    noData && !isLoading && !hasReceivedResponse && dataSource !== "loading";

  // Show a parse-error notice if we received a response but got 0 players
  const showParseError =
    hasReceivedResponse &&
    leaderboard.length === 0 &&
    !hasValidScores &&
    !isLoading;

  const poolTeams = useMemo(
    () => computePoolTeams(teams, leaderboard),
    [teams, leaderboard],
  );

  const moneyTeams = poolTeams.filter((t) => t.hasLeader);

  const updatedLabel = lastUpdated
    ? lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

  const activePlayers = leaderboard.filter((g) => {
    const thru = g.thru;
    return thru.startsWith("Thru ") && thru !== "Thru 18";
  });
  const isLive = leaderboard.length > 0 || hasValidScores;
  const isMidRound = activePlayers.length > 0 && !tournamentComplete;
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  return (
    <div className="space-y-6" data-ocid="standings-page">
      {showHowItWorks && (
        <HowItWorksModal onClose={() => setShowHowItWorks(false)} />
      )}
      {/* Page header */}
      <div className="flex items-start justify-between flex-wrap gap-3 fade-in">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: "oklch(0.38 0.12 155)" }}
            >
              Final Results
            </h2>
            <button
              type="button"
              className="flex items-center gap-1 text-xs font-body font-medium px-2 py-1 rounded-full transition-colors"
              style={{
                color: "oklch(0.70 0.12 67)",
                backgroundColor: "oklch(0.70 0.12 67 / 0.08)",
                border: "1px solid oklch(0.70 0.12 67 / 0.25)",
              }}
              onClick={() => setShowHowItWorks(true)}
              aria-label="How the pool works"
              data-ocid="how-it-works-trigger"
            >
              <HelpCircle size={12} />
              <span>How it works</span>
            </button>
            {isLive && !tournamentComplete && (
              <span
                className="flex items-center gap-1.5 text-xs font-body font-medium px-2.5 py-1 rounded-full border"
                style={{
                  color: "oklch(0.38 0.12 155)",
                  backgroundColor: "oklch(0.38 0.12 155 / 0.07)",
                  borderColor: "oklch(0.38 0.12 155 / 0.20)",
                }}
                data-ocid="live-indicator"
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: "oklch(0.60 0.18 145)" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ backgroundColor: "oklch(0.52 0.20 145)" }}
                  />
                </span>
                {isMidRound
                  ? "Live · Round in progress"
                  : "Live · Updates every 60s"}
              </span>
            )}
          </div>
          {updatedLabel && (
            <p className="text-muted-foreground text-sm font-body mt-1.5 flex items-center gap-2 flex-wrap">
              <span
                className="text-xs"
                style={{ color: "oklch(0.60 0.01 88)" }}
              >
                {tournamentComplete ? "Final scores as of" : "Updated"}{" "}
                {updatedLabel}
              </span>
            </p>
          )}
          <p
            className="text-xs font-body mt-1"
            style={{ color: "oklch(0.60 0.01 88)" }}
          >
            Best 4 of 6 picks count · Missed cut adds +10
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 text-sm font-body rounded-lg px-3 py-1.5 border"
          style={{
            color: "oklch(0.38 0.12 155 / 0.8)",
            borderColor: "oklch(0.38 0.12 155 / 0.15)",
            backgroundColor: "oklch(0.38 0.12 155 / 0.05)",
          }}
        >
          <Users size={14} className="flex-shrink-0" />
          <span>{teams.length} teams</span>
        </div>
      </div>

      {/* No data banner — only shown before first fetch completes */}
      {showNoDataBanner && (
        <div
          className="rounded-xl px-4 py-3 text-sm font-body border fade-in flex items-center gap-2"
          style={{
            backgroundColor: "oklch(0.70 0.12 67 / 0.06)",
            borderColor: "oklch(0.70 0.12 67 / 0.25)",
            color: "oklch(0.40 0.09 67)",
          }}
          data-ocid="no-data-banner"
        >
          <span>⏳</span>
          <span>Loading scores from masters.com…</span>
        </div>
      )}

      {/* Parse error banner — response received but 0 players parsed */}
      {showParseError && (
        <div
          className="rounded-xl px-4 py-3 text-sm font-body border fade-in flex items-center gap-2"
          style={{
            backgroundColor: "oklch(0.55 0.18 30 / 0.06)",
            borderColor: "oklch(0.55 0.18 30 / 0.25)",
            color: "oklch(0.40 0.15 30)",
          }}
          data-ocid="parse-error-banner"
        >
          <span>⚠️</span>
          <span>
            Score data received but could not be parsed — check browser console
            for details.
          </span>
        </div>
      )}

      {/* Prize breakdown banner */}
      <div
        className="rounded-xl px-4 py-3.5 fade-in border"
        style={{
          backgroundColor: "oklch(0.38 0.12 155 / 0.07)",
          borderColor: "oklch(0.38 0.12 155 / 0.18)",
        }}
        data-ocid="prize-banner"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex items-center gap-2">
            <Trophy
              size={16}
              style={{ color: "oklch(0.70 0.12 67)" }}
              className="flex-shrink-0"
            />
            <span
              className="font-semibold text-sm font-body"
              style={{ color: "oklch(0.20 0 0)" }}
            >
              Prize Breakdown
            </span>
          </div>
          <div
            className="hidden sm:block w-px h-4"
            style={{ backgroundColor: "oklch(0.38 0.12 155 / 0.25)" }}
          />
          <div
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-body"
            style={{ color: "oklch(0.30 0 0 / 0.85)" }}
          >
            <span>
              <span
                className="font-semibold"
                style={{ color: "oklch(0.70 0.12 67)" }}
              >
                🏆 1st
              </span>{" "}
              — gets the pot
            </span>
            <span>
              <span
                className="font-semibold"
                style={{ color: "oklch(0.38 0.12 155)" }}
              >
                2nd
              </span>{" "}
              — money back
            </span>
            <span>
              <span
                className="font-semibold"
                style={{ color: "oklch(0.55 0.10 67)" }}
              >
                Winner split
              </span>{" "}
              — $50 split among teams holding leader
            </span>
          </div>
          {moneyTeams.length > 0 && (
            <span
              className="ml-auto font-semibold text-xs font-body rounded-full px-2.5 py-0.5 border"
              style={{
                color: "oklch(0.40 0.09 67)",
                backgroundColor: "oklch(0.70 0.12 67 / 0.12)",
                borderColor: "oklch(0.70 0.12 67 / 0.35)",
              }}
              data-ocid="money-teams-count"
            >
              {moneyTeams.length} team{moneyTeams.length !== 1 ? "s" : ""} in
              split
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <StandingsSkeletons />
      ) : teams.length === 0 ? (
        <div
          className="py-20 text-center space-y-4 fade-in rounded-xl border-2 border-dashed"
          style={{ borderColor: "oklch(0.70 0.12 67 / 0.30)" }}
          data-ocid="standings-empty"
        >
          <div className="flex justify-center">
            <AzaleaMotif size="md" opacity={0.35} />
          </div>
          <p
            className="font-display text-2xl"
            style={{ color: "oklch(0.38 0.12 155)" }}
          >
            No teams yet
          </p>
          <p className="text-muted-foreground text-sm font-body max-w-xs mx-auto">
            The pool hasn&apos;t started yet. Teams are added by the admin.
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-body transition-smooth hover:opacity-90 font-semibold mt-2"
            style={{
              backgroundColor: "oklch(0.38 0.12 155)",
              color: "oklch(0.995 0.003 88)",
            }}
            data-ocid="standings-go-admin"
          >
            Go to Admin
          </Link>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          data-ocid="standings-grid"
        >
          {poolTeams.map((team, i) => (
            <TeamCard
              key={team.id}
              team={team}
              animDelay={i * 60}
              noData={noData}
            />
          ))}
        </div>
      )}
    </div>
  );
}
