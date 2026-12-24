# Althas – Obsidian plugin

Campaign companion for our Daggerheart vault *Die Gruppe* (Five Banners Burning):
shared map, note headers, dashboards, live notes → session notes, auto-filled properties, website helpers.

## Install (with BRAT – recommended)
1. In Obsidian: Settings → Community plugins → Browse → install **BRAT** → enable.
2. BRAT → *Add beta plugin* → `echoisablub/althas-obsidian` → *Add plugin*.
3. Enable **Althas** under Community plugins. BRAT keeps it up to date.

## Develop
Edit `src/`, run `./build.sh`, bump `version` in `manifest.json` (and add it to `versions.json`), push.
A GitHub Action creates the release automatically.

## Feature blocks
| Block | What it shows |
|---|---|
| `althas-banners` | the five nations' banners; they burn with the nation's `tension` (0-10) |
| `althas-relations` | interactive map of who likes whom |
| `althas-courier` | newspaper front page from the latest session (`gossip: ...` adds your own) |
| `althas-achievements` | badges; own ones as `Name \| text \| icon \| [[Session]]` |
| `althas-market` | private: rumors as goods, with buyers and risk |

Also: "Previously on ..." intro (command or `intro` in `althas-actions`), sealed letters (`type: letter`), fog on the map, posters for NPCs.

| Block | What it shows |
|---|---|
| `althas-clocks` | countdowns to dated events, and clocks filled by hand |
| `althas-board` | investigation wall for a quest (`quest: Name`) |
| `althas-bets` | sealed guesses with a score |
| `althas-bonds` | how the characters feel about each other (`private: yes` for your own) |
| `althas-journal` | travel journal to flip through and print |
| `althas-tarot` | a card for every person, nation and place |
| `althas-dm` | DM cockpit |

## Tabletop Simulator
The DM hosts the table and presses *Connect* in the DM cockpit (command *Open my DM cockpit*). Then notes get a "send to table" button, letters arrive with a seal, the banners follow the tension, and lines from the Scribe board land in *Table Log*. Everything stays on that computer: the plugin talks to the game's own editor ports 39999 and 39998 on localhost.

## Sync for the whole party
The plugin can keep the shared folder in sync live for everyone, without a subscription. One person sets up a small free storage, the others only paste an invite. See [server/README.md](server/README.md).
