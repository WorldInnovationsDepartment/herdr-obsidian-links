<p align="center"><img src="assets/icon.svg" width="88" alt="herdr-obsidian-links"></p>

<h1 align="center">herdr-obsidian-links</h1>

<p align="center">Cmd-click a Markdown path in your terminal and it <b>opens in Obsidian</b>, not your code editor.<br>A <a href="https://herdr.dev">Herdr</a> mod for anyone whose agents write into an Obsidian vault.</p>

<p align="center"><img src="assets/screenshot.png" width="790" alt="A Herdr terminal shows Projects/Content/Pieces/caio-series-1-memory.md; Cmd-click opens that note in Obsidian"></p>

## The difference

**It only takes the notes.** Making Obsidian the default app for `.md` sends every README and changelog in your code repos to Obsidian too, where they don't open. obsidian-links reads Obsidian's own vault list and takes a click only when the file sits inside one of your vaults. Any other path, image or folder opens exactly as before.

## Install

Requires Herdr desktop and Obsidian, on macOS.

```bash
git clone https://github.com/WorldInnovationsDepartment/herdr-obsidian-links && cd herdr-obsidian-links
./install.sh     # links the mod into Herdr
./uninstall.sh   # removes it and its link rule
```

Nothing to configure: new vaults are picked up as soon as Obsidian knows them.

## How it works

1. **Catch.** The mod asks Herdr for clicks on paths ending in `.md` and on `obsidian://` links.
2. **Check.** It reads the vault list in `~/Library/Application Support/obsidian/obsidian.json` and looks for the vault the file is in.
3. **Open.** A note inside a vault opens with `obsidian://open?path=…`. Anything else is passed back, and Herdr opens it the usual way.

## Limits

1. macOS only: it reads Obsidian's macOS config folder and opens with `open`.
2. Terminals on another machine (over SSH) are left alone, since the file is not on this computer.
3. Some Claude Code mods draw `obsidian://` links as plain text. Plain paths always work.

## Develop

```bash
npm test         # rules in mod/lib.mjs
npm run check    # herdr-app check on the mod
```

MIT License
