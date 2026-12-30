# This repo

`kolbot-PublicGames` is a Kolbot lead script that hosts public Diablo II games and appends a text line for each one. It does not open a socket, and it does not read the Battle.net game list. The whole D2Masters picture is in [D2Masters-Ops docs/system-map.md](https://github.com/D2Masters/D2Masters-Ops/blob/main/docs/system-map.md).

## What it does

The runnable entry is `D2BotPublicLead.dbj`: Kolbot's current `D2BotLead.dbj` plus four calls into `libs/PublicGames/PublicGames.js`. Login, lobby, followers and AutoMule stay Kolbot's own. Before 30 Dec 2026 it was a full fork of a much older Kolbot, which no longer runs.

`libs/PublicGames/PublicGamesConfig.js` holds `defaults` for every leader and `profiles` for exceptions: random numbers, channel, announcement, the messages above the head (one at the star of the Chaos Sanctuary and one in the Throne of Destruction per game, because repeated text counts as spam) and the file to write.

The game name is the D2Bot# profile's prefix plus a random number from 1 to 999 that was not used in the last 30 games. The leader joins `op D2Masters` between games and says the next name there.

Once the character is **in** the game, one line goes to `public-games/games.txt` below `d2bs/kolbot`. A game that could not be created is never listed, and neither is one with a password:

```text
prefix||number||Date.now()||ladder||realm||expansion||mode||difficulty
```

Everything after the prefix is read from the running game, so the list cannot disagree with it. Battle.net changes capitals in names (`HellChaos-91` becomes `Hellchaos-91`), so the prefix is written as it stands in D2Bot#.

## How it connects

`d2masters-ops init` clones this repo and copies it to `<newDir>/kolbot/libs/PublicGames/`. D2Bot loads entry scripts from `kolbot/d2bs/kolbot/`. Ops does not create a profile whose entry is `D2BotPublicLead.dbj`.

`d2-public-games-reader` is the program that is supposed to tail the text file and GET `insert-games`. The `public-games/config.json` in this repo looks like a reader config (`domain`, `port`, `token`, `gamesFilePath`). The `.dbj` never reads it. `domain` in that file is empty, and there is no `apiBase` key. Pointing the current reader at this file builds a broken URL.

`d2masters/pages/commands.js` repeats the `.games` instruction. That page is static. It does not read this script’s text file.

## Unfinished

- `public-games/config.json` is an old reader config without `protocol` and `apiBase`. The reader has its own.
- Nobody in the ops installer copies the entry script and `libs/PublicGames/` to the folder D2Bot starts.
- The `.games` command is answered by StealthBot, see the private repo `stealthbot`. It is not implemented here.

The plan for what to build next is `docs/system-plan.md` in D2Masters-Ops. Games should appear on `d2masters.com` and in the in-game channel named `op D2Masters`. That channel is inside the game. It is not a website and not Discord. This script already joins that channel.
