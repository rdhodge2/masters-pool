module {
  /// A pool entry — one team in the Masters Pool.
  /// picks is always 6 player names, one per tier.
  public type Team = {
    id : Text;
    ownerName : Text;
    picks : [Text];
  };
};
