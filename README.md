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
