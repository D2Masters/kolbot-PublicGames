# kolbot-PublicGames

Kolbot entry script for hosting public games. It creates numbered games, announces them in a Battle.net channel, shows
overhead messages and writes each game to a list that
[d2-public-games-reader](https://github.com/D2Masters/d2-public-games-reader) can publish.

It runs on current Kolbot (`libs/starter`, `libs/oog`, `libs/systems`). Older layouts with `libs/automule.js` are not
supported.

## Install

`d2masters-ops init` copies this repo to `kolbot/libs/PublicGames/`. Without it, clone the repo there yourself. Then:

1. Copy `libs/PublicGames/D2BotPublicLead.dbj` to the Kolbot folder, next to `D2BotLead.dbj`.
2. Add your D2Bot# profile to `PublicGames` in `libs/PublicGames/PublicGamesConfig.js`:

   ```js
   "MyLeader": { gameName: "DiaBaal-" },
   ```

3. In D2Bot#, set the profile's entry script to `D2BotPublicLead.dbj`, choose the difficulty and leave the game
   password empty.

A profile without an entry stops with a message in the D2Bot# console.

## Settings

| Setting | Meaning |
|---|---|
| `PublicGames` | Game name prefix per profile, and optional `headMsg` lines. The prefix replaces the game name set in D2Bot#. |
| `HeadMsg` | Overhead messages for profiles without their own. |
| `HeadMsgInterval` | Seconds between overhead messages. `0` turns them off. |
| `StarterConfig` | Lobby settings: channel, announcements, minimum game time. |

Game names are limited to 15 characters, so a 13-character prefix restarts at 1 after game 99.

## What the leader runs

The entry script only handles games and the lobby. What happens in game comes from the leader's character config:

| | Diablo and Baal | Full Chaos Sanctuary (works on classic) |
|---|---|---|
| `Config.PublicMode` | `1` | `1` |
| `Scripts.Diablo` | `true` | `true` |
| `Config.Diablo.Entrance` | `false`, start at the star | `true`, clear from the entrance |
| `Config.Diablo.Fast` | `false` | `false` |
| `Scripts.Baal` | `true` | `false` |

Followers use the normal `D2BotFollow.dbj` with the leader's profile in `libs/systems/follow/FollowConfig.js`.

## Games list

Each game is added to `libs/PublicGames/public-games/games.txt` once, after the leader has entered it. Point the reader's
`gamesFilePath` at that file. The format is:

```text
prefix||number||created||ladder||realm||expansion||mode||difficulty
```

## Tests

```bash
node --test
```

## More

- [docs/this-repo.md](docs/this-repo.md): how this repo fits D2Masters
- [docs/universe.md](docs/universe.md): the aim of the whole system
