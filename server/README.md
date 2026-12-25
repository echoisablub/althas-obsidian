# Althas Sync storage

A tiny storage that keeps one shared folder of an Obsidian vault in sync for a small group, live. It only ever sees encrypted data: the key is part of the invite and never reaches it. The one exception is optional: if the party turns on the calendar, day, time and place of the next session lie here readable, at an address nobody can guess.

## Option 1: Cloudflare (free plan, no computer has to stay on)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/echoisablub/althas-obsidian/tree/main/server)

1. Press the button, sign in to Cloudflare and GitHub, keep all names as they are and press **Create and deploy**.
2. Open the address it shows, for example `althas-sync.yourname.workers.dev`. It says *Althas Sync is running*.
3. In Obsidian press **Join the party** at the bottom right (or Settings → Althas → *Sync with the party*), open *I am setting it up for the party*, paste the address, press **Start**.
4. **Copy invite** and send it to your party. The first person who starts owns the storage, nobody else gets in without the invite.

## Option 2: your own computer or server

Needs [Node](https://nodejs.org) 22.13 or newer. Everything is kept in one file, `althas.sqlite`.

```sh
npm install --omit=dev
npm start
```

It listens on port 8790 (`PORT` and `DATA` change port and file). The others must be able to reach it over https, for example through a tunnel or a reverse proxy.

## Private folders for the DM

Who types `DM` as their name becomes the DM. Every player is then asked once whether the DM may see their private folder. Each shared folder gets its own room and its own key, locked for the DM's computer, so the other players cannot open it. The DM finds it under `Players/` and in the DM cockpit, can read and write there, but not delete anything of a player.

## Several computers

The Sync window has a device code. Pasted on a second computer instead of the invite, that computer gets the same name and the same private folder.

## Limits

Files over 25 MB are not synced. Text merges letter by letter; pictures, canvases and bases as whole files, the last change wins and the replaced version is kept in `.obsidian/althas-backup` on that computer.
