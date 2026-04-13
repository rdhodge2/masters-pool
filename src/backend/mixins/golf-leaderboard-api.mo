import Types "../types/golf-leaderboard";
import GolfLib "../lib/golf-leaderboard";
import Time "mo:core/Time";
import Debug "mo:core/Debug";
import IC "mo:ic/lib";

mixin (cache : { var rawCache : ?Types.RawCache }) {

  let MASTERS_URL = "https://www.masters.com/en_US/scores/feeds/2026/scores.json";

  let ic = IC.ic;

  // ── Internal fetch helper ─────────────────────────────────────────────────
  // Uses non-replicated mode (is_replicated = ?false) — a single node makes
  // the request without consensus, bypassing ICP node IP blocks on masters.com.
  func fetchMasters() : async Text {
    try {
      Debug.print("Fetching masters.com, cycles attached: 2_000_000_000");
      let res = await (with cycles = 2_000_000_000) ic.http_request({
        url = MASTERS_URL;
        method = #get;
        headers = [
          { name = "User-Agent"; value = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36" },
          { name = "Accept"; value = "application/json, text/plain, */*" },
          { name = "Accept-Language"; value = "en-US,en;q=0.9" },
          { name = "Accept-Encoding"; value = "identity" },
          { name = "Cache-Control"; value = "no-cache" },
          { name = "Pragma"; value = "no-cache" },
          { name = "Referer"; value = "https://www.masters.com/" },
        ];
        body = null;
        max_response_bytes = ?(2_000_000 : Nat64);
        transform = null;
        is_replicated = ?false;
      });
      Debug.print("HTTP response status: " # debug_show(res.status) # ", body size: " # debug_show(res.body.size()) # " bytes");

      // Only accept HTTP 200 — anything else is an error we should not cache
      if (res.status != 200) {
        Debug.print("WARNING: Non-200 status from masters.com: " # debug_show(res.status) # " — discarding response");
        return "";
      };

      if (res.body.size() == 0) {
        Debug.print("WARNING: Empty response body from masters.com (status was 200)");
        return "";
      };

      Debug.print("Response body size before decode: " # debug_show(res.body.size()) # " bytes");

      switch (res.body.decodeUtf8()) {
        case (?t) t;
        case null {
          Debug.print("WARNING: Could not decode response body as UTF-8");
          "";
        };
      };
    } catch (e) {
      Debug.print("fetchMasters: exception " # e.message());
      "";
    };
  };

  // ── Cache management ──────────────────────────────────────────────────────
  // Only update the cache when we get a meaningful body (> 100 bytes).
  // If empty or tiny, leave the existing cache intact so the frontend can still
  // show the last known data and the next poll can retry.
  func fetchAndCache() : async () {
    let now : Int = Time.now();
    let body = await fetchMasters();
    Debug.print("fetchAndCache: body size after fetch = " # debug_show(body.size()) # " bytes");
    if (body.size() > 100) {
      Debug.print("Cached masters.com JSON, " # debug_show(body.size()) # " bytes");
      cache.rawCache := ?{ rawJson = body; fetchedAt = now; source = "masters" };
    } else {
      Debug.print("Masters.com returned small/empty body (" # debug_show(body.size()) # " bytes) — keeping existing cache");
      switch (cache.rawCache) {
        case null {
          // No prior data — don't update fetchedAt so isStale stays true
          // and the next getRawLeaderboard() call retries immediately
        };
        case (?_existing) {
          // Leave existing cache untouched — stale data is better than nothing
        };
      };
    };
  };

  // ── Public API ────────────────────────────────────────────────────────────

  /// Returns the raw leaderboard JSON from masters.com (direct, non-replicated).
  /// Uses a 55-second cache to avoid hammering the endpoint.
  public func getRawLeaderboard() : async Types.RawLeaderboardResult {
    let now : Int = Time.now();
    if (GolfLib.isStale(cache.rawCache, now)) {
      await fetchAndCache();
    };
    switch (cache.rawCache) {
      case (?c) { { rawJson = c.rawJson; source = c.source } };
      case null { { rawJson = ""; source = "none" } };
    };
  };

  /// Force a fresh fetch, bypassing the cache.
  public func refreshLeaderboard() : async () {
    await fetchAndCache();
  };

  /// Kept for backward compatibility — always returns empty array.
  /// Use getRawLeaderboard() for live data.
  public query func getLeaderboard() : async [Types.GolferEntry] {
    [];
  };
};
