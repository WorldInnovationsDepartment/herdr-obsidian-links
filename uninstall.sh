#!/bin/sh
# Removes the mod link and its entry in your layouts' link_handlers.
set -eu
APP="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"
for f in "$APP"/layouts/*.json; do
  jq -e '.link_handlers | index("obsidian-links")' "$f" >/dev/null 2>&1 || continue
  jq '.link_handlers -= ["obsidian-links"]' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
[ -L "$APP/mods/obsidian-links" ] && rm "$APP/mods/obsidian-links" || true
