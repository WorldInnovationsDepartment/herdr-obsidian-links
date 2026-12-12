#!/bin/sh
# Installs obsidian-links: links mod/ into Herdr. Herdr adds its link rules to your
# personal layout on the next click. Safe to run again.
set -eu
cd "$(dirname "$0")"
APP="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"
[ -e "$APP/mods/obsidian-links" ] || ln -s "$PWD/mod" "$APP/mods/obsidian-links"
herdr-app check "$APP/mods/obsidian-links"
