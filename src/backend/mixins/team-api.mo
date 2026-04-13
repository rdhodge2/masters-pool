import Types "../types/team";
import List "mo:core/List";

mixin (state : { var teams : List.List<Types.Team> }) {

  /// Returns all stored teams.
  public query func getTeams() : async [Types.Team] {
    state.teams.toArray();
  };

  /// Adds a new team, or replaces an existing one if the id already exists.
  public func addTeam(team : Types.Team) : async () {
    let existing = state.teams.find(func(t : Types.Team) : Bool { t.id == team.id });
    switch (existing) {
      case (?_) {
        state.teams.mapInPlace(func(t : Types.Team) : Types.Team {
          if (t.id == team.id) team else t
        });
      };
      case null {
        state.teams.add(team);
      };
    };
  };

  /// Updates an existing team by id. No-op if the id is not found.
  public func updateTeam(team : Types.Team) : async () {
    state.teams.mapInPlace(func(t : Types.Team) : Types.Team {
      if (t.id == team.id) team else t
    });
  };

  /// Removes a team by id. No-op if the id is not found.
  public func deleteTeam(id : Text) : async () {
    state.teams := state.teams.filter(func(t : Types.Team) : Bool { t.id != id });
  };
};
