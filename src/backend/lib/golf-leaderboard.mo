import Types "../types/golf-leaderboard";

module {
  /// Returns true when the raw cache is older than 55 seconds.
  public func isStale(cache : ?Types.RawCache, now : Int) : Bool {
    switch cache {
      case null true;
      case (?c) (now - c.fetchedAt) > 55_000_000_000;
    };
  };
};
