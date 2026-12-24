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
