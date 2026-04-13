module {
  /// Raw cache: the leaderboard response body as text, plus when it was fetched and which source was used.
  public type RawCache = {
    rawJson : Text;
    fetchedAt : Int;
    source : Text; // "masters" | "none"
  };

  /// Kept for backward-compat — getLeaderboard() returns [] but type must stay.
  public type GolferEntry = {
    id : Text;
    name : Text;
    position : Text;
    score : Int;
    roundScore : Int;
    thru : Text;
    status : Text; // 'active', 'cut', 'withdrawn'
    lastUpdated : Int;
  };

  /// Return type for getRawLeaderboard() — raw JSON plus which source was used.
  public type RawLeaderboardResult = {
    rawJson : Text;
    source : Text; // "masters" | "none"
  };
};
