# This repo

`kolbot-PublicGames` is a Kolbot lead script that hosts public Diablo II games and appends a text line for each game it has entered. It does not open a socket, and it does not read the Battle.net game list. The whole D2Masters picture is in [D2Masters-Ops docs/system-map.md](https://github.com/D2Masters/D2Masters-Ops/blob/main/docs/system-map.md).

## What it does

The runnable entry is `D2BotPublicLead.dbj`. It follows the flow of Kolbot's own `D2BotLead.dbj` and uses Kolbot's `Starter` and `libs/oog/Locations.js` for login, lobby, channel, announcing, creating games and the AutoMule / torch / gambling / crafting hooks.

`PublicGamesConfig.js` holds the per-profile table (game name prefix, optional overhead lines) and the lobby settings that differ from Kolbot's defaults. `PublicGames.js` holds the naming and list-line helpers, covered by `node --test`.

The configured prefix is used for the created game, the channel announcement, the name given to followers and the games list. After the leader enters a game whose name matches, ignoring letter case, the script appends one line to `libs/PublicGames/public-games/games.txt`:

```text
prefix||number||Date.now()||ladder||realm||expansion||mode||difficulty
```

Ladder, realm, expansion, mode and difficulty are read from the running game. A failed create leaves no line. There is no write when the game ends.

If `me.profile` is missing from `PublicGamesConfig.js`, the profile stops with a message in the D2Bot# console.

## How it connects

`d2masters-ops init` clones this repo and copies it to `<newDir>/kolbot/libs/PublicGames/`. D2Bot loads entry scripts from `kolbot/d2bs/kolbot/`, so `D2BotPublicLead.dbj` still has to be copied there by hand. Ops does not create a profile whose entry is `D2BotPublicLead.dbj`.

`d2-public-games-reader` is the program that is supposed to tail the text file and GET `insert-games`. Its `gamesFilePath` has to point at the games file above. The `public-games/config.json` in this repo looks like a reader config (`domain`, `port`, `token`, `gamesFilePath`). The script never reads it. `domain` in that file is empty, and there is no `apiBase` key. Pointing the current reader at this file builds a broken URL.

`d2masters/pages/commands.js` tells players to use `.games`. That page is static. It does not read this script's text file.

## Unfinished

- Nobody in the ops installer copies the entry script to the folder D2Bot starts.
- The `.games` command is not implemented here.

The plan for what to build next is `docs/system-plan.md` in D2Masters-Ops. That plan has not been started. Games should appear on `d2masters.com` and in the in-game channel named `op D2Masters`. That channel is inside the game. It is not a website and not Discord. This script already joins that channel. It still does not read `.games`.
