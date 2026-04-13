import { j as jsxRuntimeExports, u as useGolfStore, r as reactExports, A as AzaleaMotif, L as Link, n as normalizeName, S as Skeleton } from "./index-31gk4X3J.js";
import { c as createLucideIcon, U as Users, B as Badge } from "./users-DJoMp6sJ.js";
function ScoreDisplay({
  score,
  className = "",
  showPlus = true,
  asBadge = false
}) {
  const colorClass = score < 0 ? "text-score-under" : score === 0 ? "text-score-even" : "text-score-over";
  const label = score === 0 ? "E" : score < 0 ? String(score) : showPlus ? `+${score}` : String(score);
  if (asBadge) {
    const badgeClass = score < 0 ? "score-badge-under" : score === 0 ? "score-badge-even" : "score-badge-over";
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `inline-block px-2 py-0.5 rounded-full text-xs font-bold ${badgeClass} ${className}`,
        children: label
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold ${colorClass} ${className}`, children: label });
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const MC_PENALTY = 10;
const NOT_FOUND_PENALTY = 0;
const TIER_SUMMARY = [
  {
    num: 1,
    label: "Elite favorites",
    odds: "Shortest odds · top pre-tournament picks",
    examples: "Scheffler, McIlroy, DeChambeau"
  },
  {
    num: 2,
    label: "Top contenders",
    odds: "Second-shortest odds · strong title threats",
    examples: "Rose, Spieth, Matsuyama"
  },
  {
    num: 3,
    label: "Strong picks",
    odds: "Mid-range odds · capable of a run",
    examples: "Min Woo Lee, Thomas, Scott"
  },
  {
    num: 4,
    label: "Value picks",
    odds: "Longer odds · solid sleeper upside",
    examples: "Conners, Spaun, Kitayama"
  },
  {
    num: 5,
    label: "Sleepers",
    odds: "Long odds · potential surprise contenders",
    examples: "Homa, Im, Berger"
  },
  {
    num: 6,
    label: "Long shots",
    odds: "Longest odds · biggest underdogs",
    examples: "Clark, Johnson, Gerard"
  }
];
const HOW_IT_WORKS_SECTIONS = [
  {
    heading: "The Pool",
    body: "Each participant drafts a team of 6 golfers from the Masters field. You compete against everyone else in the pool — lowest team score wins."
  },
  {
    heading: "Scoring",
    body: "Each player's score is their total to-par for the tournament (e.g. −12 = 12 under par). Only your best 4 of 6 players' scores count toward your team total. Lower is better."
  },
  {
    heading: "Missed Cut Rule",
    body: "If a player misses the cut after Friday's 36 holes, they don't play the weekend. A +10 penalty is added to their pre-cut score before the best-4-of-6 calculation. Missed cut players are shown with an 'MC' badge."
  },
  {
    heading: "Winning",
    body: "The team with the lowest total score wins. Ties are shared. Good luck!"
  }
];
function HowItWorksModal({ onClose }) {
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4",
      style: { backgroundColor: "oklch(0.05 0 0 / 0.55)" },
      "data-ocid": "how-it-works-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute inset-0 w-full h-full cursor-default",
            onClick: onClose,
            "aria-label": "Close how it works",
            tabIndex: -1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl overflow-hidden shadow-2xl",
            style: {
              backgroundColor: "oklch(0.995 0.005 88)",
              maxHeight: "92dvh",
              display: "flex",
              flexDirection: "column"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-5 py-4 flex-shrink-0",
                  style: { backgroundColor: "oklch(0.38 0.12 155)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-[11px] font-semibold uppercase tracking-[0.14em] font-body",
                          style: { color: "oklch(0.70 0.12 67 / 0.70)" },
                          children: "Masters Pool"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "w-px h-3 block",
                          style: { backgroundColor: "oklch(0.70 0.12 67 / 0.30)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h2",
                        {
                          className: "font-display font-bold text-lg leading-tight",
                          style: { color: "oklch(0.70 0.12 67)" },
                          children: "How It Works"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        className: "w-8 h-8 flex items-center justify-center rounded-full transition-colors",
                        style: { color: "oklch(0.70 0.12 67 / 0.80)" },
                        "aria-label": "Close how it works",
                        "data-ocid": "how-it-works-close",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto flex-1 px-5 py-5 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "font-display font-bold text-base mb-1.5",
                      style: { color: "oklch(0.38 0.12 155)" },
                      children: "The Pool"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm font-body leading-relaxed",
                      style: { color: "oklch(0.25 0 0 / 0.80)" },
                      children: "Each participant drafts a team of 6 golfers from the Masters field. You compete against everyone else in the pool — lowest team score wins."
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-px w-full",
                    style: {
                      background: "linear-gradient(90deg, oklch(0.70 0.12 67 / 0.50), oklch(0.70 0.12 67 / 0.15), transparent)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "font-display font-bold text-base mb-1.5",
                      style: { color: "oklch(0.38 0.12 155)" },
                      children: "The 6 Tiers"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-sm font-body leading-relaxed mb-3",
                      style: { color: "oklch(0.25 0 0 / 0.80)" },
                      children: [
                        "The field is split into 6 tiers based on",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: { color: "oklch(0.38 0.12 155)" },
                            className: "font-semibold",
                            children: "pre-tournament betting odds"
                          }
                        ),
                        " ",
                        "— Tier 1 holds the shortest-odds favorites, Tier 6 the longest-odds underdogs. Every team drafts exactly one player per tier, ensuring everyone has a mix of elite picks and value plays."
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "rounded-xl overflow-hidden border",
                      style: { borderColor: "oklch(0.70 0.12 67 / 0.20)" },
                      children: TIER_SUMMARY.map((tier, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-3 px-3 py-2.5",
                          style: {
                            backgroundColor: i % 2 === 0 ? "oklch(0.38 0.12 155 / 0.04)" : "oklch(0.995 0.005 88)",
                            borderBottom: i < TIER_SUMMARY.length - 1 ? "1px solid oklch(0.70 0.12 67 / 0.12)" : "none"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-body",
                                style: {
                                  backgroundColor: "oklch(0.70 0.12 67)",
                                  color: "oklch(0.10 0 0)"
                                },
                                children: tier.num
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "text-xs font-semibold font-body block leading-tight",
                                style: { color: "oklch(0.25 0 0)" },
                                children: tier.label
                              }
                            ) })
                          ]
                        },
                        tier.num
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-px w-full",
                    style: {
                      background: "linear-gradient(90deg, oklch(0.70 0.12 67 / 0.50), oklch(0.70 0.12 67 / 0.15), transparent)"
                    }
                  }
                ),
                HOW_IT_WORKS_SECTIONS.map((section, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "font-display font-bold text-base mb-1.5",
                      style: { color: "oklch(0.38 0.12 155)" },
                      children: section.heading
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm font-body leading-relaxed",
                      style: { color: "oklch(0.25 0 0 / 0.80)" },
                      children: section.body
                    }
                  ),
                  i < HOW_IT_WORKS_SECTIONS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-px w-full mt-5",
                      style: {
                        background: "linear-gradient(90deg, oklch(0.70 0.12 67 / 0.50), oklch(0.70 0.12 67 / 0.15), transparent)"
                      }
                    }
                  )
                ] }, section.heading)),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2" })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function buildFindGolfer(leaderboard) {
  const exactMap = new Map(
    leaderboard.map((g) => [normalizeName(g.name), g])
  );
  const lastNameMap = /* @__PURE__ */ new Map();
  const lastNameCounts = /* @__PURE__ */ new Map();
  for (const g of leaderboard) {
    const parts = normalizeName(g.name).split(" ").filter(Boolean);
    const last = parts[parts.length - 1] ?? "";
    if (last) {
      lastNameCounts.set(last, (lastNameCounts.get(last) ?? 0) + 1);
    }
  }
  for (const g of leaderboard) {
    const parts = normalizeName(g.name).split(" ").filter(Boolean);
    const last = parts[parts.length - 1] ?? "";
    if (last && (lastNameCounts.get(last) ?? 0) === 1) {
      lastNameMap.set(last, g);
    }
  }
  return function findGolfer(rawName) {
    const normalized = normalizeName(rawName);
    if (!normalized) return void 0;
    const exact = exactMap.get(normalized);
    if (exact) return exact;
    const queryParts = normalized.split(" ").filter(Boolean);
    if (queryParts.length === 0) return void 0;
    const queryLast = queryParts[queryParts.length - 1];
    const queryFirst = queryParts[0];
    if (queryLast.length >= 3) {
      const byLast = lastNameMap.get(queryLast);
      if (byLast) return byLast;
    }
    if (queryParts.length === 1 && queryLast.length >= 3) {
      for (const [key, golfer] of exactMap) {
        const kParts = key.split(" ").filter(Boolean);
        if (kParts[kParts.length - 1] === queryLast) return golfer;
      }
    }
    for (const [key, golfer] of exactMap) {
      const kParts = key.split(" ").filter(Boolean);
      if (kParts.length < 2) continue;
      const kLast = kParts[kParts.length - 1];
      const kFirst = kParts[0];
      if (kLast === queryLast && (kFirst === queryFirst || kFirst.startsWith(queryFirst[0]) || queryFirst.startsWith(kFirst[0]))) {
        return golfer;
      }
    }
    for (const [key, golfer] of exactMap) {
      if (key.includes(normalized) || normalized.includes(key)) return golfer;
    }
    for (const [key, golfer] of exactMap) {
      const kParts = key.split(" ").filter(Boolean);
      const shorter = queryParts.length <= kParts.length ? queryParts : kParts;
      const longer = queryParts.length <= kParts.length ? kParts : queryParts;
      if (shorter.length >= 2 && shorter.every((w) => longer.includes(w))) {
        return golfer;
      }
    }
    if (queryLast.length >= 5) {
      for (const [key, golfer] of exactMap) {
        const kParts = key.split(" ").filter(Boolean);
        const kLast = kParts[kParts.length - 1];
        if (kLast.startsWith(queryLast.slice(0, 5)) || queryLast.startsWith(kLast.slice(0, 5))) {
          return golfer;
        }
      }
    }
    console.log(
      `[NameMatch] No match for "${rawName}" (normalized: "${normalized}")`
    );
    return void 0;
  };
}
function computePoolTeams(teams, leaderboard) {
  const findGolfer = buildFindGolfer(leaderboard);
  const hasData = leaderboard.length > 0;
  const sorted = [...leaderboard].sort((a, b) => a.score - b.score);
  const effectiveLeader = sorted[0] ?? null;
  const leaderNormalized = effectiveLeader ? normalizeName(effectiveLeader.name) : null;
  const poolTeams = teams.map((team) => {
    const golferScores = team.picks.map(
      (name, tierIdx) => {
        const entry = hasData ? findGolfer(name) : void 0;
        const notFound = hasData && !entry;
        const missedCut = !!entry && (entry.status === "cut" || entry.after36Score !== void 0 && entry.after36Score >= 5);
        let score;
        if (!hasData) {
          score = 0;
        } else if (notFound) {
          score = NOT_FOUND_PENALTY;
        } else if (missedCut) {
          score = entry.score + MC_PENALTY;
        } else if (entry.status === "withdrawn") {
          score = NOT_FOUND_PENALTY;
        } else {
          score = entry.score;
        }
        return {
          name,
          tier: tierIdx + 1,
          score,
          position: (entry == null ? void 0 : entry.position) ?? (notFound ? "N/F" : "-"),
          thru: (entry == null ? void 0 : entry.thru) ?? "",
          status: (entry == null ? void 0 : entry.status) ?? (notFound ? "notfound" : "pending"),
          isCounting: false,
          missedCut,
          notFound: notFound ?? false
        };
      }
    );
    const indexed = golferScores.map((g, i) => ({
      score: g.score,
      idx: i,
      notFound: g.notFound ?? false
    }));
    const foundIndexed = indexed.filter((x) => !x.notFound);
    const notFoundIndexed = indexed.filter((x) => x.notFound);
    const top4 = [
      ...foundIndexed.sort((a, b) => a.score - b.score).slice(0, 4),
      ...notFoundIndexed.slice(0, Math.max(0, 4 - foundIndexed.length))
    ].slice(0, 4);
    const countingIndices = new Set(top4.map((x) => x.idx));
    for (let i = 0; i < golferScores.length; i++) {
      golferScores[i].isCounting = countingIndices.has(i);
    }
    const totalScore = hasData ? top4.reduce((sum, x) => x.notFound ? sum : sum + x.score, 0) : 0;
    const findG = buildFindGolfer(leaderboard);
    const hasLeader = effectiveLeader ? team.picks.some((p) => {
      const match = findG(p);
      return match && normalizeName(match.name) === leaderNormalized;
    }) : false;
    return {
      ...team,
      golferScores,
      totalScore,
      countingPlayers: [...countingIndices],
      hasLeader,
      rank: 0
    };
  });
  poolTeams.sort((a, b) => a.totalScore - b.totalScore);
  poolTeams.forEach((t, i) => {
    if (i === 0) {
      t.rank = 1;
    } else if (t.totalScore === poolTeams[i - 1].totalScore) {
      t.rank = poolTeams[i - 1].rank;
    } else {
      t.rank = i + 1;
    }
  });
  return poolTeams;
}
function useScoreFlash(score) {
  const [flashing, setFlashing] = reactExports.useState(false);
  const prevScore = reactExports.useRef(score);
  reactExports.useEffect(() => {
    if (prevScore.current !== score) {
      setFlashing(true);
      const t = setTimeout(() => setFlashing(false), 700);
      prevScore.current = score;
      return () => clearTimeout(t);
    }
  }, [score]);
  return flashing;
}
function PlayerRow({ g, noData }) {
  const thruLabel = g.thru || "-";
  const isFinished = thruLabel === "F" || thruLabel === "MC";
  const isNotStarted = thruLabel === "-" || noData;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: [
        "flex items-center justify-between text-xs rounded-lg px-2.5 py-1.5 font-body transition-smooth",
        g.isCounting ? "border" : "border border-transparent",
        // MC players: slightly dimmed but not as aggressive as non-counting non-MC players
        !g.isCounting && !g.missedCut ? "opacity-55" : "",
        !g.isCounting && g.missedCut ? "opacity-80" : ""
      ].join(" "),
      style: g.isCounting ? {
        backgroundColor: "oklch(0.70 0.12 67 / 0.08)",
        borderColor: "oklch(0.70 0.12 67 / 0.30)"
      } : g.missedCut ? {
        backgroundColor: "oklch(0.55 0.18 30 / 0.05)",
        borderColor: "oklch(0.55 0.18 30 / 0.15)"
      } : { backgroundColor: "oklch(0.94 0.006 88 / 0.5)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 min-w-0 truncate", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-[9px] font-semibold w-5 flex-shrink-0 text-center rounded px-0.5 py-0.5",
              style: g.isCounting ? {
                backgroundColor: "oklch(0.70 0.12 67 / 0.25)",
                color: "oklch(0.40 0.09 67)"
              } : {
                backgroundColor: "oklch(0.88 0.008 85 / 0.8)",
                color: "oklch(0.52 0.01 88)"
              },
              children: [
                "T",
                g.tier
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: g.name }),
          g.missedCut && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-stretch flex-shrink-0 rounded overflow-hidden leading-none",
              style: {
                fontSize: "9px",
                border: "1px solid oklch(0.42 0.12 155 / 0.45)"
              },
              title: "Missed cut — +10 penalty applied to pre-cut score",
              "aria-label": "Missed cut, plus ten penalty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "px-1.5 py-[3px] flex items-center font-semibold tracking-wider",
                    style: {
                      backgroundColor: "oklch(0.38 0.12 155)",
                      color: "oklch(0.88 0.08 78)",
                      letterSpacing: "0.08em"
                    },
                    children: "MC"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "px-1.5 py-[3px] flex items-center font-medium",
                    style: {
                      backgroundColor: "oklch(0.38 0.12 155 / 0.10)",
                      color: "oklch(0.42 0.10 155)"
                    },
                    children: "+10"
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2.5 flex-shrink-0 ml-2", children: [
          noData ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] italic",
              style: { color: "oklch(0.65 0.01 88)" },
              children: "—"
            }
          ) : g.notFound ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] font-semibold px-1.5 py-0.5 rounded",
              style: {
                backgroundColor: "oklch(0.65 0.18 30 / 0.12)",
                color: "oklch(0.55 0.18 30)"
              },
              children: "N/F"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[9px] font-medium tabular-nums px-1.5 py-0.5 rounded-full flex-shrink-0",
                style: g.missedCut ? {
                  backgroundColor: "oklch(0.50 0.20 27 / 0.12)",
                  color: "oklch(0.45 0.18 27)",
                  fontWeight: 700
                } : isFinished ? {
                  backgroundColor: "oklch(0.38 0.12 155 / 0.10)",
                  color: "oklch(0.38 0.12 155 / 0.80)"
                } : isNotStarted ? {
                  backgroundColor: "oklch(0.88 0.008 85 / 0.6)",
                  color: "oklch(0.60 0.01 88)"
                } : {
                  backgroundColor: "oklch(0.70 0.12 67 / 0.12)",
                  color: "oklch(0.38 0.10 155)"
                },
                title: g.missedCut ? "Missed cut — +10 penalty applied" : `Thru: ${thruLabel}`,
                children: thruLabel
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ScoreDisplay,
              {
                score: g.score,
                className: "text-xs min-w-[2rem] text-right"
              }
            )
          ] }),
          g.isCounting && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-1.5 h-1.5 rounded-full flex-shrink-0",
              style: { backgroundColor: "oklch(0.70 0.12 67)" },
              title: "Counting",
              "aria-label": "Counting player"
            }
          )
        ] })
      ]
    }
  );
}
function TeamCard({ team, animDelay = 0, noData }) {
  const [expanded, setExpanded] = reactExports.useState(true);
  const flashing = useScoreFlash(team.totalScore);
  const isFirst = team.rank === 1;
  const isTop3 = team.rank <= 3;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: [
        "border rounded-xl overflow-hidden transition-smooth hover:shadow-elevated relative",
        "animate-[fade-in_0.4s_ease-out_both]",
        flashing ? "score-flash" : ""
      ].join(" "),
      style: {
        animationDelay: `${animDelay}ms`,
        backgroundColor: "oklch(0.995 0.003 88)",
        borderColor: isFirst ? "oklch(0.70 0.12 67 / 0.70)" : team.hasLeader ? "oklch(0.70 0.12 67 / 0.40)" : "oklch(0.88 0.008 85)",
        boxShadow: isFirst ? "0 4px 20px oklch(0.70 0.12 67 / 0.15), 0 2px 8px oklch(0 0 0 / 0.06)" : "0 2px 8px oklch(0 0 0 / 0.04)"
      },
      "data-ocid": `team-card-${team.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full px-4 pt-3.5 pb-3 flex items-start justify-between gap-3 cursor-pointer",
            style: {
              backgroundColor: isFirst ? "oklch(0.70 0.12 67 / 0.10)" : isTop3 ? "oklch(0.38 0.12 155 / 0.06)" : "oklch(0.94 0.006 88 / 0.5)"
            },
            onClick: () => setExpanded((v) => !v),
            "aria-expanded": expanded,
            "aria-label": `Toggle ${team.ownerName}'s picks`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm font-display",
                    style: isFirst ? {
                      backgroundColor: "oklch(0.70 0.12 67)",
                      color: "oklch(0.10 0 0)",
                      boxShadow: "0 2px 6px oklch(0.70 0.12 67 / 0.4)"
                    } : isTop3 ? {
                      backgroundColor: "oklch(0.38 0.12 155)",
                      color: "oklch(0.995 0.003 88)"
                    } : {
                      backgroundColor: "oklch(0.88 0.008 85)",
                      color: "oklch(0.52 0.01 88)"
                    },
                    "aria-label": `Rank ${team.rank}`,
                    children: team.rank
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 text-left", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-semibold text-base leading-tight truncate",
                      style: { color: "oklch(0.12 0 0)" },
                      children: team.ownerName
                    }
                  ),
                  team.hasLeader && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      className: "text-[10px] h-4 px-1.5 gap-0.5 font-body border mt-0.5",
                      style: {
                        backgroundColor: "oklch(0.70 0.12 67 / 0.15)",
                        color: "oklch(0.40 0.09 67)",
                        borderColor: "oklch(0.70 0.12 67 / 0.40)"
                      },
                      "data-ocid": `in-money-badge-${team.id}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 8 }),
                        "In the Money"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-[10px] uppercase tracking-wider font-body leading-none mb-0.5",
                      style: { color: "oklch(0.52 0.01 88)" },
                      children: "Score"
                    }
                  ),
                  noData ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xl font-display font-bold",
                      style: { color: "oklch(0.60 0.01 88)" },
                      children: "—"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ScoreDisplay,
                    {
                      score: team.totalScore,
                      className: isFirst ? "text-3xl leading-none" : "text-2xl leading-none"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.60 0.01 88)" }, children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 }) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-px",
            style: {
              background: isFirst ? "linear-gradient(90deg, transparent, oklch(0.70 0.12 67 / 0.40), transparent)" : "oklch(0.88 0.008 85)"
            }
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2.5 space-y-1.5", children: team.golferScores.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(PlayerRow, { g, noData }, `${g.name}-${g.tier}`)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 right-0 pointer-events-none",
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(AzaleaMotif, { size: "sm", opacity: 0.1 })
          }
        )
      ]
    }
  );
}
function StandingsSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: ["s1", "s2", "s3", "s4", "s5", "s6"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl overflow-hidden border",
      style: {
        borderColor: "oklch(0.88 0.008 85)",
        backgroundColor: "oklch(0.995 0.003 88)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-4 py-3 flex items-center justify-between",
            style: { backgroundColor: "oklch(0.94 0.006 88 / 0.5)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-full bg-muted/30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 bg-muted/20" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-12 bg-muted/20" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-3 space-y-2", children: ["p1", "p2", "p3", "p4", "p5", "p6"].map((pid) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Skeleton,
          {
            className: "h-6 w-full bg-muted/15 rounded-md"
          },
          pid
        )) })
      ]
    },
    id
  )) });
}
function StandingsPage() {
  const leaderboard = useGolfStore((s) => s.leaderboard);
  const leaderboardLoading = useGolfStore((s) => s.leaderboardLoading);
  const dataSource = useGolfStore((s) => s.dataSource);
  const hasValidScores = useGolfStore((s) => s.hasValidScores);
  const hasReceivedResponse = useGolfStore((s) => s.hasReceivedResponse);
  const teams = useGolfStore((s) => s.teams);
  const teamsLoading = useGolfStore((s) => s.teamsLoading);
  const lastUpdated = useGolfStore((s) => s.lastUpdated);
  const tournamentComplete = useGolfStore((s) => s.tournamentComplete);
  const noData = leaderboard.length === 0 && !hasValidScores;
  const isLoading = leaderboardLoading && leaderboard.length === 0 && !hasValidScores || teamsLoading && teams.length === 0;
  const showNoDataBanner = noData && !isLoading && !hasReceivedResponse && dataSource !== "loading";
  const showParseError = hasReceivedResponse && leaderboard.length === 0 && !hasValidScores && !isLoading;
  const poolTeams = reactExports.useMemo(
    () => computePoolTeams(teams, leaderboard),
    [teams, leaderboard]
  );
  const moneyTeams = poolTeams.filter((t) => t.hasLeader);
  const updatedLabel = lastUpdated ? lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : null;
  const activePlayers = leaderboard.filter((g) => {
    const thru = g.thru;
    return thru.startsWith("Thru ") && thru !== "Thru 18";
  });
  const isLive = leaderboard.length > 0 || hasValidScores;
  const isMidRound = activePlayers.length > 0 && !tournamentComplete;
  const [showHowItWorks, setShowHowItWorks] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "standings-page", children: [
    showHowItWorks && /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorksModal, { onClose: () => setShowHowItWorks(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3 fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display text-2xl sm:text-3xl font-bold tracking-tight",
              style: { color: "oklch(0.38 0.12 155)" },
              children: "Final Results"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-1 text-xs font-body font-medium px-2 py-1 rounded-full transition-colors",
              style: {
                color: "oklch(0.70 0.12 67)",
                backgroundColor: "oklch(0.70 0.12 67 / 0.08)",
                border: "1px solid oklch(0.70 0.12 67 / 0.25)"
              },
              onClick: () => setShowHowItWorks(true),
              "aria-label": "How the pool works",
              "data-ocid": "how-it-works-trigger",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { size: 12 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "How it works" })
              ]
            }
          ),
          isLive && !tournamentComplete && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "flex items-center gap-1.5 text-xs font-body font-medium px-2.5 py-1 rounded-full border",
              style: {
                color: "oklch(0.38 0.12 155)",
                backgroundColor: "oklch(0.38 0.12 155 / 0.07)",
                borderColor: "oklch(0.38 0.12 155 / 0.20)"
              },
              "data-ocid": "live-indicator",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                      style: { backgroundColor: "oklch(0.60 0.18 145)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "relative inline-flex rounded-full h-2 w-2",
                      style: { backgroundColor: "oklch(0.52 0.20 145)" }
                    }
                  )
                ] }),
                isMidRound ? "Live · Round in progress" : "Live · Updates every 60s"
              ]
            }
          )
        ] }),
        updatedLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body mt-1.5 flex items-center gap-2 flex-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "text-xs",
            style: { color: "oklch(0.60 0.01 88)" },
            children: [
              tournamentComplete ? "Final scores as of" : "Updated",
              " ",
              updatedLabel
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs font-body mt-1",
            style: { color: "oklch(0.60 0.01 88)" },
            children: "Best 4 of 6 picks count · Missed cut adds +10"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-1.5 text-sm font-body rounded-lg px-3 py-1.5 border",
          style: {
            color: "oklch(0.38 0.12 155 / 0.8)",
            borderColor: "oklch(0.38 0.12 155 / 0.15)",
            backgroundColor: "oklch(0.38 0.12 155 / 0.05)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 14, className: "flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              teams.length,
              " teams"
            ] })
          ]
        }
      )
    ] }),
    showNoDataBanner && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl px-4 py-3 text-sm font-body border fade-in flex items-center gap-2",
        style: {
          backgroundColor: "oklch(0.70 0.12 67 / 0.06)",
          borderColor: "oklch(0.70 0.12 67 / 0.25)",
          color: "oklch(0.40 0.09 67)"
        },
        "data-ocid": "no-data-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "⏳" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Loading scores from masters.com…" })
        ]
      }
    ),
    showParseError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl px-4 py-3 text-sm font-body border fade-in flex items-center gap-2",
        style: {
          backgroundColor: "oklch(0.55 0.18 30 / 0.06)",
          borderColor: "oklch(0.55 0.18 30 / 0.25)",
          color: "oklch(0.40 0.15 30)"
        },
        "data-ocid": "parse-error-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "⚠️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Score data received but could not be parsed — check browser console for details." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-xl px-4 py-3.5 fade-in border",
        style: {
          backgroundColor: "oklch(0.38 0.12 155 / 0.07)",
          borderColor: "oklch(0.38 0.12 155 / 0.18)"
        },
        "data-ocid": "prize-banner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Trophy,
              {
                size: 16,
                style: { color: "oklch(0.70 0.12 67)" },
                className: "flex-shrink-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-semibold text-sm font-body",
                style: { color: "oklch(0.20 0 0)" },
                children: "Prize Breakdown"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "hidden sm:block w-px h-4",
              style: { backgroundColor: "oklch(0.38 0.12 155 / 0.25)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-wrap gap-x-4 gap-y-1 text-sm font-body",
              style: { color: "oklch(0.30 0 0 / 0.85)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-semibold",
                      style: { color: "oklch(0.70 0.12 67)" },
                      children: "🏆 1st"
                    }
                  ),
                  " ",
                  "— gets the pot"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-semibold",
                      style: { color: "oklch(0.38 0.12 155)" },
                      children: "2nd"
                    }
                  ),
                  " ",
                  "— money back"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-semibold",
                      style: { color: "oklch(0.55 0.10 67)" },
                      children: "Winner split"
                    }
                  ),
                  " ",
                  "— $50 split among teams holding leader"
                ] })
              ]
            }
          ),
          moneyTeams.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "ml-auto font-semibold text-xs font-body rounded-full px-2.5 py-0.5 border",
              style: {
                color: "oklch(0.40 0.09 67)",
                backgroundColor: "oklch(0.70 0.12 67 / 0.12)",
                borderColor: "oklch(0.70 0.12 67 / 0.35)"
              },
              "data-ocid": "money-teams-count",
              children: [
                moneyTeams.length,
                " team",
                moneyTeams.length !== 1 ? "s" : "",
                " in split"
              ]
            }
          )
        ] })
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(StandingsSkeletons, {}) : teams.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-20 text-center space-y-4 fade-in rounded-xl border-2 border-dashed",
        style: { borderColor: "oklch(0.70 0.12 67 / 0.30)" },
        "data-ocid": "standings-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AzaleaMotif, { size: "md", opacity: 0.35 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display text-2xl",
              style: { color: "oklch(0.38 0.12 155)" },
              children: "No teams yet"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body max-w-xs mx-auto", children: "The pool hasn't started yet. Teams are added by the admin." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/admin",
              className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-body transition-smooth hover:opacity-90 font-semibold mt-2",
              style: {
                backgroundColor: "oklch(0.38 0.12 155)",
                color: "oklch(0.995 0.003 88)"
              },
              "data-ocid": "standings-go-admin",
              children: "Go to Admin"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
        "data-ocid": "standings-grid",
        children: poolTeams.map((team, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TeamCard,
          {
            team,
            animDelay: i * 60,
            noData
          },
          team.id
        ))
      }
    )
  ] });
}
export {
  StandingsPage as default
};
