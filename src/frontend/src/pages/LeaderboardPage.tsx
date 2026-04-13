/**
 * LeaderboardPage — kept for reference but not currently routed.
 */
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { useGolfStore } from "@/store/useGolfStore";
import type { ParsedGolfer } from "@/types/golf";
import { Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function useChangedIds(golfers: ParsedGolfer[]): Set<string> {
  const prevRef = useRef<Map<string, string>>(new Map());
  const [changedIds, setChangedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (golfers.length === 0) return;
    const prev = prevRef.current;
    const changed = new Set<string>();

    for (const g of golfers) {
      const prevScore = prev.get(g.id);
      const currScore = String(g.score);
      if (prevScore !== undefined && prevScore !== currScore) {
        changed.add(g.id);
      }
      prev.set(g.id, currScore);
    }

    if (changed.size > 0) {
      setChangedIds(changed);
      const timer = setTimeout(() => setChangedIds(new Set()), 800);
      return () => clearTimeout(timer);
    }
  }, [golfers]);

  return changedIds;
}

function GolferRow({
  golfer,
  index,
  isFlashing,
}: {
  golfer: ParsedGolfer;
  index: number;
  isFlashing: boolean;
}) {
  const isMissedCut = golfer.status === "cut";
  const isActive = golfer.status === "active";
  const score = golfer.score;
  const roundScore = 0; // round score not available in ParsedGolfer
  const isTop3 = index < 3;
  const isTied = golfer.position.startsWith("T");

  return (
    <div
      className={[
        "grid grid-cols-[2.5rem_1fr_3.5rem_3.5rem_3.5rem] sm:grid-cols-[3rem_1fr_4.5rem_4.5rem_4.5rem]",
        "gap-2 px-4 py-3 items-center text-sm font-body",
        "transition-colors duration-200",
        isFlashing ? "score-flash" : "",
        isMissedCut ? "opacity-50" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        isTop3 ? { backgroundColor: "oklch(0.70 0.12 67 / 0.06)" } : undefined
      }
      data-ocid={`leaderboard-row-${golfer.id}`}
    >
      <span
        className={[
          "text-center text-xs font-semibold tabular-nums",
          isTied ? "italic" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          color: isTop3 ? "oklch(0.70 0.12 67)" : "oklch(0.52 0.01 88)",
        }}
      >
        {golfer.position}
      </span>

      <span
        className="font-medium truncate min-w-0"
        style={{
          color: isMissedCut ? "oklch(0.52 0.01 88)" : "oklch(0.12 0 0)",
        }}
      >
        {golfer.name}
      </span>

      <span className="text-right">
        <ScoreDisplay score={score} showPlus className="text-sm tabular-nums" />
      </span>

      <span className="text-right">
        <ScoreDisplay
          score={roundScore}
          showPlus
          className="text-xs tabular-nums text-muted-foreground"
        />
      </span>

      <span className="text-right text-xs tabular-nums">
        {isMissedCut ? (
          <span
            className="font-body font-semibold"
            style={{ color: "oklch(0.52 0.01 88)" }}
          >
            CUT
          </span>
        ) : isActive && golfer.thru ? (
          <span style={{ color: "oklch(0.20 0 0 / 0.8)" }}>{golfer.thru}</span>
        ) : (
          <span className="text-muted-foreground">{golfer.thru || "–"}</span>
        )}
      </span>
    </div>
  );
}

export default function LeaderboardPage() {
  const leaderboard = useGolfStore((s) => s.leaderboard);
  const lastUpdated = useGolfStore((s) => s.lastUpdated);
  const changedIds = useChangedIds(leaderboard);

  return (
    <div className="fade-in" data-ocid="leaderboard-page">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold leading-tight"
              style={{ color: "oklch(0.38 0.12 155)" }}
            >
              Live Leaderboard
            </h2>
            <p className="text-muted-foreground text-sm font-body mt-1 italic">
              2025 Masters Tournament · Augusta National
            </p>
          </div>

          {lastUpdated && (
            <span
              className="text-xs text-muted-foreground flex items-center gap-1.5 font-body mt-1"
              data-ocid="last-updated"
            >
              <Clock size={11} />
              {lastUpdated.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>

        <div className="gold-divider" />

        <div
          className="border rounded-xl overflow-hidden shadow-sm"
          style={{
            borderColor: "oklch(0.88 0.008 85)",
            backgroundColor: "oklch(0.995 0.003 88)",
          }}
          data-ocid="leaderboard-table"
        >
          <div
            className="grid grid-cols-[2.5rem_1fr_3.5rem_3.5rem_3.5rem] sm:grid-cols-[3rem_1fr_4.5rem_4.5rem_4.5rem] gap-2 px-4 py-2.5 text-[11px] font-body font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "oklch(0.38 0.12 155)",
              color: "oklch(0.995 0.003 88)",
            }}
          >
            <span className="text-center">#</span>
            <span>Player</span>
            <span className="text-right">Score</span>
            <span className="text-right">Today</span>
            <span className="text-right">Thru</span>
          </div>

          {leaderboard.length === 0 ? (
            <div
              className="py-16 text-center space-y-2"
              data-ocid="leaderboard-empty"
            >
              <p
                className="font-display text-xl"
                style={{ color: "oklch(0.38 0.12 155)" }}
              >
                No data available
              </p>
              <p className="text-muted-foreground text-sm font-body italic">
                Live scores will appear when the Masters begins.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/40">
              {leaderboard.map((golfer, index) => (
                <GolferRow
                  key={golfer.id}
                  golfer={golfer}
                  index={index}
                  isFlashing={changedIds.has(golfer.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
