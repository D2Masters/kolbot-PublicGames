# This repo

`kolbot-PublicGames` is a Kolbot lead script that hosts public Diablo II games and appends a text line when it is about to create one. It does not open a socket, and it does not read the Battle.net game list. The whole D2Masters picture is in [D2Masters-Ops docs/system-map.md](https://github.com/D2Masters/D2Masters-Ops/blob/main/docs/system-map.md).

## What it does

The runnable entry is `D2BotPublicLead.dbj`. It is a fork of Kolbot’s out-of-game lead starter: login, lobby, join the channel named in the script (`op D2Masters`), create a game, overhead chat, and the usual AutoMule / torch / gambling / crafting hooks.

`PublicGamesConfig` inside the `.dbj` is the per-profile table (prefix, realm, mode, ladder, expansion, difficulty, overhead lines). `StarterConfig` holds lobby timings. `AnnounceGames` defaults to true. `ChannelConfig` is an empty object.

On the way through lobby chat, when `AnnounceGames` is true, the script says the next game name in channel. That name comes from the D2Bot profile (`gameInfo.gameName`) plus a counter. On the create-game screen (location 4) it appends a different string, **before** `ControlAction.createGame`. The call is `FileTools.appendText("/public-games/games.txt", gameDetails + "\n")`. The line is:

```text
prefix||number||Date.now()||ladder||realm||expansion||mode||difficulty
```

`prefix` is `PublicGamesConfig.gameName`, not the name just announced. A failed create still leaves a line. There is no second write when the character enters the game, and no write when the game ends. `isUp` is only sent to other bots over copydata. `setNextGame` also appends to `"/test.txt"`, which the reader does not use.

Committed profiles are the keys of `PublicGamesConfig`: ten objects. Prefixes include `DiaBaal-`, `DIA-BAAL-`, `Chaos-`, `ARH-DiaBaal-`, `DiaBaal-NM-`, and `DiaBaal-Norm-`. Realm is `europe` except one profile with realm `east`. One profile has `ladder: false`. Difficulties `hell`, `nm`, and `norm` all appear. Every profile has `mode: "sc"`, `expansion: true`, and `randomGameNumber: false`. `StarterConfig` sets `MinGameTime` to 120 seconds and `JoinChannel` to `"op D2Masters"`. Overhead text tells players to use `.games`. No function in this file reads chat commands.

D2BS FileTools is not in this repo. The string passed in is `/public-games/games.txt`. Where a leading slash lands on disk is not settled here. The reader’s default file is `games.txt` in its own working directory. Those match only if someone points them at the same path.

If `me.profile` is missing from `PublicGamesConfig`, location 4 throws. The channel announce and the uploaded prefix can be different strings (`gameInfo.gameName` versus `pubCfg.gameName`).

## How it connects

`d2masters-ops init` clones this repo and copies it to `<newDir>/kolbot/libs/PublicGames/`. D2Bot loads entry scripts from `kolbot/d2bs/kolbot/`. Ops does not create a profile whose entry is `D2BotPublicLead.dbj`.

`d2-public-games-reader` is the program that is supposed to tail the text file and GET `insert-games`. The `public-games/config.json` in this repo looks like a reader config (`domain`, `port`, `token`, `gamesFilePath`). The `.dbj` never reads it. `domain` in that file is empty, and there is no `apiBase` key. Pointing the current reader at this file builds a broken URL.

`d2masters/pages/commands.js` repeats the `.games` instruction. That page is static. It does not read this script’s text file.

## Unfinished

- The games file records intent on the create screen, including games that fail to create.
- `public-games/games.txt` in git is the sentence `File is empty.`
- Nobody in the ops installer copies the entry script to the folder D2Bot starts.
- The `.games` command is flavor text. It is not implemented here.

The plan for what to build next is `docs/system-plan.md` in D2Masters-Ops. That plan has not been started. Games should appear on `d2masters.com` and in the in-game channel named `op D2Masters`. That channel is inside the game. It is not a website and not Discord. This script already joins that channel. It still does not read `.games`.
