import type { ParsedGolfer } from "@/types/golf";

// ── Name Normalizer ───────────────────────────────────────────────────────────

export function normalizeName(name: string): string {
  if (!name || typeof name !== "string") return "";
  const pre = name
    .replace(/ø/g, "o")
    .replace(/Ø/g, "O")
    .replace(/æ/g, "ae")
    .replace(/Æ/g, "Ae")
    .replace(/ß/g, "ss");
  return pre
    .normalize("NFD")
    .replace(/\p{Mn}/gu, "")
    .toLowerCase()
    .replace(/[''`']/g, "")
    .replace(/[-–—]/g, " ")
    .replace(/\b(jr\.?|sr\.?|ii|iii|iv|v)\b\.?/g, "")
    .replace(/[.,]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// ── topar Parser ──────────────────────────────────────────────────────────────

/**
 * Parse the Masters "topar" string to an integer.
 * "E" or "EVEN" → 0, "-12" → -12, "+7" → 7, null/undefined → 0
 */
export function parseTopar(val: unknown): number {
  if (val === null || val === undefined) return 0;
  if (typeof val === "number" && !Number.isNaN(val)) return val;
  if (typeof val === "string") {
    const s = val.trim();
    if (!s || s === "--" || s === "-") return 0;
    if (s === "E" || s === "EVEN") return 0;
    const stripped = s.startsWith("+") ? s.slice(1) : s;
    const n = Number.parseInt(stripped, 10);
    return Number.isNaN(n) ? 0 : n;
  }
  return 0;
}

// ── Status / Thru Extractors ──────────────────────────────────────────────────

function extractThru(
  p: Record<string, unknown>,
  status: ParsedGolfer["status"],
): string {
  if (status === "cut") return "MC";
  const raw = String(p.thru ?? "").trim();
  if (!raw || raw === "*" || raw === "0") return "-";
  const upper = raw.toUpperCase();
  if (upper === "F" || upper === "FINAL") return "F";
  if (upper === "MC" || upper === "CUT") return "MC";
  const n = Number.parseInt(raw, 10);
  if (!Number.isNaN(n)) {
    if (n >= 18) return "F";
    if (n === 0) return "-";
    return `Thru ${n}`;
  }
  return "-";
}

// ── Main Parser ───────────────────────────────────────────────────────────────

/**
 * Parse the Masters.com 2026 scores feed.
 *
 * Confirmed feed structure:
 * {
 *   "fileEpoch": "...",
 *   "data": {
 *     "currentRound": "0001",
 *     "statusRound": "FFFF",   ← "FFFF" = tournament complete
 *     "player": [
 *       {
 *         "id": "28237",
 *         "full_name": "Rory McIlroy",
 *         "first_name": "Rory",
 *         "last_name": "McIlroy",
 *         "display_name": "MCILROY",
 *         "display_name2": "McIlroy",
 *         "status": "F",       ← "F"=finished, "C"=MISSED CUT
 *         "newStatus": "F4",   ← "F4"=finished round 4, "C"=MISSED CUT
 *         "topar": "-12",      ← primary score field
 *         "total": "276",      ← stroke total
 *         "round1": { "prior": null, "fantasy": -5, "total": 67, "roundStatus": "Finished", "scores": [...] },
 *         "round2": { "prior": -5, "fantasy": -7, "total": 65, "roundStatus": "Finished", "scores": [...] },
 *         "round3": { "prior": -12, "fantasy": 1, "total": 73, "roundStatus": "Finished", "scores": [...] },
 *         "round4": { "prior": -11, "fantasy": -1, "total": 71, "roundStatus": "Finished", "scores": [...] }
 *       }
 *     ]
 *   }
 * }
 *
 * Missed cut players: status="C", round3.roundStatus="Pre", round3.total=null
 */
export function parseMastersJson(rawJson: string): ParsedGolfer[] {
  if (!rawJson || rawJson.trim().length < 10) {
    console.warn("[mastersParser] Input is empty or too short");
    return [];
  }

  console.log(
    "[mastersParser] Input size:",
    rawJson.length,
    "bytes | Preview:",
    rawJson.slice(0, 200),
  );

  let root: unknown;
  try {
    root = JSON.parse(rawJson);
  } catch (err) {
    console.error("[mastersParser] JSON.parse failed:", String(err));
    return [];
  }

  if (!root || typeof root !== "object") {
    console.error("[mastersParser] Parsed JSON is not an object");
    return [];
  }

  const record = root as Record<string, unknown>;

  // Extract statusRound for logging
  const dataObj = record.data as Record<string, unknown> | undefined;
  const statusRound = String(dataObj?.statusRound ?? "");
  const isTournamentComplete = statusRound === "FFFF";
  console.log(
    `[mastersParser] statusRound="${statusRound}" | tournamentComplete=${isTournamentComplete}`,
  );

  // THE ONLY valid path: parsed.data.player[]
  const players = dataObj?.player;
  if (!Array.isArray(players) || players.length === 0) {
    console.error(
      "[mastersParser] data.player[] not found or empty — keys found:",
      dataObj ? Object.keys(dataObj).join(", ") : "data missing",
    );
    return [];
  }

  console.log("[mastersParser] Processing", players.length, "players...");

  const results: ParsedGolfer[] = [];

  for (let idx = 0; idx < players.length; idx++) {
    const p = players[idx] as Record<string, unknown>;
    if (!p || typeof p !== "object") continue;

    // Name: use full_name for display, last_name for matching (both stored)
    const fullName = String(p.full_name ?? "").trim();
    const lastName = String(p.last_name ?? "").trim();
    const firstName = String(p.first_name ?? "").trim();

    // Build display name: prefer full_name, fall back to first+last
    const displayName =
      fullName ||
      (firstName && lastName
        ? `${firstName} ${lastName}`
        : lastName || firstName);
    if (!displayName) {
      console.warn(`[mastersParser] Player[${idx}] has no name — skipping`);
      continue;
    }

    // Missed cut detection: status="C" or newStatus="C" is authoritative
    const statusRaw = String(p.status ?? "").toUpperCase();
    const newStatusRaw = String(p.newStatus ?? "").toUpperCase();
    const isCut = statusRaw === "C" || newStatusRaw === "C";

    // Score: parse topar string — this is THE authoritative score field
    const score = parseTopar(p.topar);

    // after36Score: round1.total + round2.total - 72 (strokes vs par after 36 holes)
    // For cut players, topar already represents their 2-round total vs par, so
    // after36Score = score for them. We compute from round totals when available.
    type RoundData = {
      total?: number | null;
      roundStatus?: string;
      fantasy?: number | null;
    };
    const r1 = p.round1 as RoundData | undefined;
    const r2 = p.round2 as RoundData | undefined;

    let after36Score: number | undefined;
    if (
      r1?.total != null &&
      typeof r1.total === "number" &&
      r2?.total != null &&
      typeof r2.total === "number"
    ) {
      after36Score = r1.total + r2.total - 144; // 72 par × 2 rounds = 144 strokes
    } else if (isCut) {
      // Fallback: for cut players use topar directly (it's their 2-round total vs par)
      after36Score = score;
    }

    // Feed status → ParsedGolfer status
    let golferStatus: ParsedGolfer["status"];
    if (isCut) {
      golferStatus = "cut";
    } else if (statusRaw === "WD" || newStatusRaw === "WD") {
      golferStatus = "withdrawn";
    } else {
      golferStatus = "active";
    }

    const thru = extractThru(p, golferStatus);

    if (idx < 5) {
      console.log(`[mastersParser] Player[${idx}]:`, {
        displayName,
        lastName,
        topar: p.topar,
        score,
        status: p.status,
        newStatus: p.newStatus,
        isCut,
        golferStatus,
        after36Score,
        r1total: r1?.total,
        r2total: r2?.total,
        thru,
      });
    }

    results.push({
      id: String(p.id ?? `masters-${idx}`),
      name: displayName,
      position: String(p.pos ?? ""),
      score,
      scoreValid: true,
      thru,
      status: golferStatus,
      after36Score,
    });
  }

  const mcCount = results.filter((g) => g.status === "cut").length;
  console.log(
    `[mastersParser] ✓ Done — ${results.length} golfers parsed (${mcCount} MC, ${results.length - mcCount} active/finished)`,
  );

  if (results.length > 0) {
    const preview = results
      .slice(0, 3)
      .map(
        (g) =>
          `${g.name}(${g.score >= 0 ? "+" : ""}${g.score}${g.status === "cut" ? " MC" : ""})`,
      )
      .join(", ");
    console.log(`[mastersParser] Top 3: ${preview}`);
  }

  // Sort: active/finished best-to-worst, cut players last
  return results.sort((a, b) => {
    if (a.status === "cut" && b.status !== "cut") return 1;
    if (b.status === "cut" && a.status !== "cut") return -1;
    return a.score - b.score;
  });
}

/**
 * Extract statusRound from raw JSON without fully parsing players.
 * Returns "FFFF" when tournament is complete.
 */
export function extractStatusRound(rawJson: string): string {
  if (!rawJson || rawJson.trim().length < 10) return "";
  try {
    const root = JSON.parse(rawJson) as Record<string, unknown>;
    const data = root?.data as Record<string, unknown> | undefined;
    return String(data?.statusRound ?? "");
  } catch {
    return "";
  }
}

/** Alias for backwards compatibility */
export const parseEspnRaw = parseMastersJson;
