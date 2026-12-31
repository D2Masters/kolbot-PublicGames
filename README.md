# kolbot-PublicGames

Hosts public Diablo II games with a current Kolbot. The leader gets random game numbers, one message above its head per place,
the channel `op D2Masters` between games, and one line per public game for
[d2-public-games-reader](https://github.com/D2Masters/d2-public-games-reader), which sends it to d2masters.com.

## Install

1. Copy `D2BotPublicLead.dbj` and `libs/PublicGames/` into the folder that holds `D2BotLead.dbj` (`d2bs/kolbot`).
2. Create the folder `public-games` next to them. D2BS does not create it.
3. In D2Bot#, set the leader's entry script to `D2BotPublicLead.dbj`. Followers keep `D2BotFollow.dbj`.
   The game name prefix, the password and the difficulty come from the D2Bot# profile, for example `DiaBaal-`.
4. Start the reader and point its `gamesFilePath` at `d2bs/kolbot/public-games/games.txt`.

Settings are in `libs/PublicGames/PublicGamesConfig.js`: `defaults` for every leader, `profiles` for exceptions.

`D2BotPublicLead.dbj` is Kolbot's own `D2BotLead.dbj` with four added lines. After a Kolbot update, compare the two again.

How this repo fits into D2Masters: [docs/this-repo.md](docs/this-repo.md).

The shared picture of the D2Masters universe is [docs/universe.md](docs/universe.md).
It states the aim of the whole system and each repo's mission.
