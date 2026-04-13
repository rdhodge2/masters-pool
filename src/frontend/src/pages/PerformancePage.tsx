import { AzaleaMotif } from "@/components/AzaleaMotif";
import { useGolfStore } from "@/store/useGolfStore";
import { Link } from "@tanstack/react-router";
import { TrendingDown } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// 8 distinct team colors — Masters-inspired palette
const TEAM_COLORS = [
  "oklch(0.38 0.12 155)", // Masters Green
  "oklch(0.70 0.12 67)", // Masters Gold
  "oklch(0.50 0.20 25)", // Red (under par)
  "oklch(0.52 0.16 275)", // Violet
  "oklch(0.55 0.18 200)", // Teal
  "oklch(0.58 0.18 40)", // Amber-orange
  "oklch(0.48 0.17 320)", // Mauve
  "oklch(0.44 0.13 170)", // Forest
];

const ROUNDS = ["Round 1", "Round 2", "Round 3", "Round 4"];

interface ChartDataPoint {
  round: string;
  [teamName: string]: string | number;
}

function buildChartData(
  teams: { id: string; ownerName: string }[],
): ChartDataPoint[] {
  return ROUNDS.map((round) => {
    const point: ChartDataPoint = { round };
    for (const team of teams) {
      point[team.ownerName] = 0;
    }
    return point;
  });
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  // Sort by score (lower = better)
  const sorted = [...payload].sort((a, b) => a.value - b.value);

  return (
    <div
      className="rounded-lg shadow-elevated px-4 py-3 font-body text-sm border"
      style={{
        backgroundColor: "oklch(0.995 0.003 88)",
        borderColor: "oklch(0.38 0.12 155 / 0.25)",
        minWidth: "160px",
      }}
    >
      <p
        className="font-display font-semibold text-xs uppercase tracking-wider mb-2"
        style={{ color: "oklch(0.38 0.12 155)" }}
      >
        {label}
      </p>
      <div className="space-y-1">
        {sorted.map((entry) => (
          <div
            key={entry.name}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span
                className="text-xs truncate"
                style={{ color: "oklch(0.25 0 0)" }}
              >
                {entry.name}
              </span>
            </div>
            <span
              className="font-bold text-xs tabular-nums flex-shrink-0"
              style={{
                color:
                  entry.value < 0
                    ? "oklch(0.50 0.20 25)"
                    : entry.value === 0
                      ? "oklch(0.12 0 0)"
                      : "oklch(0.52 0.01 88)",
              }}
            >
              {entry.value < 0
                ? entry.value
                : entry.value === 0
                  ? "E"
                  : `+${entry.value}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface CustomLegendProps {
  payload?: Array<{ value: string; color: string }>;
}

function CustomLegend({ payload }: CustomLegendProps) {
  if (!payload) return null;
  return (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 pt-3 px-2">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded-sm flex-shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span
            className="text-xs font-body"
            style={{ color: "oklch(0.25 0 0)" }}
          >
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PerformancePage() {
  const teams = useGolfStore((s) => s.teams);

  const chartData = buildChartData(teams);

  return (
    <div className="space-y-6 fade-in" data-ocid="performance-page">
      {/* Page header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "oklch(0.38 0.12 155)" }}
          >
            Tournament Performance
          </h2>
          <p className="text-muted-foreground text-sm font-body mt-1">
            Cumulative team scores across all rounds — lower is better
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 text-sm font-body rounded-lg px-3 py-1.5 border"
            style={{
              color: "oklch(0.38 0.12 155 / 0.8)",
              borderColor: "oklch(0.38 0.12 155 / 0.15)",
              backgroundColor: "oklch(0.38 0.12 155 / 0.05)",
            }}
          >
            <TrendingDown size={14} className="flex-shrink-0" />
            <span>{teams.length} teams</span>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="gold-divider" />

      {teams.length === 0 ? (
        /* Empty state */
        <div
          className="py-20 text-center space-y-5 rounded-xl border-2 border-dashed"
          style={{ borderColor: "oklch(0.70 0.12 67 / 0.30)" }}
          data-ocid="performance-empty"
        >
          <div className="flex justify-center">
            <AzaleaMotif size="md" opacity={0.4} />
          </div>
          <div className="space-y-2">
            <p
              className="font-display text-2xl font-semibold"
              style={{ color: "oklch(0.38 0.12 155)" }}
            >
              No teams yet
            </p>
            <p className="text-muted-foreground text-sm font-body max-w-sm mx-auto leading-relaxed">
              Enter teams in the Admin panel to see how each team's score trends
              across all four rounds of the Masters.
            </p>
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-body font-semibold transition-smooth hover:opacity-90 mt-2"
            style={{
              backgroundColor: "oklch(0.38 0.12 155)",
              color: "oklch(0.995 0.003 88)",
            }}
            data-ocid="performance-go-admin"
          >
            Go to Admin
          </Link>
        </div>
      ) : (
        /* Chart card */
        <div
          className="rounded-xl overflow-hidden shadow-card"
          style={{
            border: "1px solid oklch(0.70 0.12 67 / 0.22)",
            backgroundColor: "oklch(0.995 0.003 88)",
          }}
          data-ocid="performance-chart-card"
        >
          {/* Chart header band */}
          <div
            className="px-5 py-4 border-b"
            style={{
              backgroundColor: "oklch(0.38 0.12 155)",
              borderColor: "oklch(0.70 0.12 67 / 0.25)",
            }}
          >
            <div className="flex items-center gap-2">
              <TrendingDown
                size={16}
                style={{ color: "oklch(0.70 0.12 67)" }}
              />
              <p
                className="font-display font-semibold text-base tracking-wide"
                style={{ color: "oklch(0.995 0.003 88)" }}
              >
                Score by Round
              </p>
              <span
                className="ml-auto text-xs font-body opacity-70"
                style={{ color: "oklch(0.70 0.12 67)" }}
              >
                Lower = Better
              </span>
            </div>
          </div>

          {/* Recharts area chart */}
          <div
            className="px-2 pt-6 pb-4"
            style={{ backgroundColor: "oklch(0.70 0.12 67 / 0.03)" }}
          >
            <ResponsiveContainer width="100%" height={380}>
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
              >
                <defs>
                  {teams.map((team, idx) => (
                    <linearGradient
                      key={team.id}
                      id={`grad-${team.id}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={TEAM_COLORS[idx % TEAM_COLORS.length]}
                        stopOpacity={0.18}
                      />
                      <stop
                        offset="95%"
                        stopColor={TEAM_COLORS[idx % TEAM_COLORS.length]}
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  ))}
                </defs>

                <CartesianGrid
                  strokeDasharray="4 3"
                  stroke="oklch(0.88 0.008 85)"
                  vertical={false}
                />

                <XAxis
                  dataKey="round"
                  tick={{
                    fontSize: 12,
                    fontFamily: "var(--font-body)",
                    fill: "oklch(0.38 0.12 155)",
                    fontWeight: 600,
                  }}
                  axisLine={{ stroke: "oklch(0.88 0.008 85)" }}
                  tickLine={false}
                />

                <YAxis
                  tick={{
                    fontSize: 11,
                    fontFamily: "var(--font-body)",
                    fill: "oklch(0.52 0.01 88)",
                  }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) =>
                    v < 0 ? String(v) : v === 0 ? "E" : `+${v}`
                  }
                  domain={["auto", "auto"]}
                  reversed={false}
                  width={42}
                />

                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{
                    stroke: "oklch(0.38 0.12 155 / 0.15)",
                    strokeWidth: 2,
                  }}
                />

                <Legend content={<CustomLegend />} />

                {teams.map((team, idx) => (
                  <Area
                    key={team.id}
                    type="monotone"
                    dataKey={team.ownerName}
                    stroke={TEAM_COLORS[idx % TEAM_COLORS.length]}
                    strokeWidth={2.5}
                    fill={`url(#grad-${team.id})`}
                    dot={{
                      r: 4,
                      fill: TEAM_COLORS[idx % TEAM_COLORS.length],
                      stroke: "oklch(0.995 0.003 88)",
                      strokeWidth: 1.5,
                    }}
                    activeDot={{
                      r: 6,
                      fill: TEAM_COLORS[idx % TEAM_COLORS.length],
                      stroke: "oklch(0.995 0.003 88)",
                      strokeWidth: 2,
                    }}
                    animationDuration={800}
                    animationEasing="ease-out"
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bottom meta */}
          <div
            className="px-5 py-3 border-t flex items-center justify-between text-xs font-body"
            style={{
              borderColor: "oklch(0.70 0.12 67 / 0.15)",
              color: "oklch(0.52 0.01 88)",
            }}
          >
            <span>4 rounds · {teams.length} teams tracked</span>
          </div>
        </div>
      )}
    </div>
  );
}
