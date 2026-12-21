# AGENTS.md

Guidance for agents working in this repo.

The shared picture is [docs/universe.md](docs/universe.md).
This repo's mission is in [docs/this-repo.md](docs/this-repo.md).

## What this repo is

`kolbot-PublicGames` is the Kolbot script that records public games and joins the in-game channel op D2Masters.

## Entry files

- `D2BotPublicLead.dbj` — the script D2Bot runs
- `PublicGamesConfig.js` — settings: hosting profiles, overhead messages, lobby options
- `PublicGames.js` — naming and games list helpers

Run `node --test` after changing the config or the helpers. The entry script needs D2BS and is not covered by those tests.
