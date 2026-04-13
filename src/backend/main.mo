import GolfTypes "types/golf-leaderboard";
import TeamTypes "types/team";
import GolfMixin "mixins/golf-leaderboard-api";
import TeamMixin "mixins/team-api";
import List "mo:core/List";

// Persistence: all `var` fields in this actor are automatically stable via the
// --default-persistent-actors compiler flag (mops.toml). On every canister
// UPGRADE (not fresh install) the runtime serialises these fields and restores
// them after the new Wasm is loaded — no preupgrade/postupgrade hooks needed.
//
// CRITICAL: team data must never be wiped. The `teams` list is restored
// automatically on upgrade. A fresh canister install (dfx deploy --mode=reinstall
// or equivalent) WILL wipe state — always deploy as an upgrade. The seedTeams()
// function is called at actor init AND is safe to call again because it only
// inserts when the list is empty.
actor {
  // Golf leaderboard cache — refreshed on demand, safe to lose on upgrade.
  // The var binding is mutated by GolfMixin via the passed struct reference.
  var rawCache : ?GolfTypes.RawCache = null;

  // Pool teams — persisted across ALL upgrades by the runtime.
  // Initialised to empty only on the very first (fresh) canister install.
  // The var binding is mutated by TeamMixin via the passed struct reference.
  var teams : List.List<TeamTypes.Team> = List.empty<TeamTypes.Team>();

  // Seed the 15 permanent pool teams when the list is empty.
  // Safe to call multiple times — only inserts when there are no teams.
  func seedTeams() {
    if (teams.size() == 0) {
      let seedData : [(Text, Text, [Text])] = [
        ("team-1",  "Lucas",   ["Scheffler",  "Rose",       "Woo Lee",  "Spaun",       "Homa",        "Gerard"]),
        ("team-2",  "Ford",    ["Scheffler",  "Reed",       "Woo Lee",  "Spaun",       "Homa",        "Johnson"]),
        ("team-3",  "Kyle",    ["Fleetwood",  "MacIntyre",  "Hatton",   "Bridgeman",   "Berger",      "Clark"]),
        ("team-4",  "Jake R.", ["Dechambeau", "Rose",       "Thomas",   "English",     "Noren",       "Clark"]),
        ("team-5",  "Khal",    ["Scheffler",  "Reed",       "Scott",    "Spaun",       "Im",          "Watson"]),
        ("team-6",  "Ishaan",  ["Dechambeau", "Spieth",     "Bhatia",   "Spaun",       "Homa",        "Singh"]),
        ("team-7",  "Scott",   ["Scheffler",  "Matsuyama",  "Lowry",    "Conners",     "Im",          "Clark"]),
        ("team-8",  "Troy",    ["Aberg",      "Reed",       "Woo Lee",  "Spaun",       "Berger",      "Gerard"]),
        ("team-9",  "Jake M.", ["Aberg",      "Rose",       "Woo Lee",  "Spaun",       "Homa",        "Keefer"]),
        ("team-10", "Brett",   ["Scheffler",  "Gotterup",   "Woo Lee",  "Conners",     "R. Hojgaard", "Rai"]),
        ("team-11", "Ed",      ["Scheffler",  "Rose",       "Scott",    "Smith",       "Homa",        "Clark"]),
        ("team-12", "Will",    ["Aberg",      "Rose",       "Thomas",   "N. Hojgaard", "Griffin",     "Potgeiter"]),
        ("team-13", "Rag",     ["Morikawa",   "Matsuyama",  "Woo Lee",  "Kitayama",    "Im",          "Fang"]),
        ("team-14", "Rob",     ["Rahm",       "Matsuyama",  "Woo Lee",  "N. Hojgaard", "Homa",        "Fox"]),
        ("team-15", "Briggs",  ["Rahm",       "Reed",       "Bhatia",   "Conners",     "Homa",        "Taylor"]),
      ];
      for ((id, ownerName, picks) in seedData.vals()) {
        teams.add({ id; ownerName; picks });
      };
    };
  };

  include GolfMixin({ var rawCache });
  include TeamMixin({ var teams });

  // Suppress M0244: these vars ARE mutated via mixin struct references above.
  rawCache := rawCache;
  teams := teams;

  seedTeams();

  system func postupgrade() {
    seedTeams();
  };
};
