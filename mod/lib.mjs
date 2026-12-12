// Pure rules for obsidian-links, kept apart from Herdr so they can be tested with node --test.

/** Vault folders from Obsidian's own list (obsidian.json), or [] if it can't be read. */
export function vaultRoots(obsidianJson) {
  try {
    const vaults = JSON.parse(obsidianJson ?? "").vaults ?? {};
    return Object.values(vaults).map((v) => v?.path).filter((p) => typeof p === "string" && p.length > 0);
  } catch {
    return [];
  }
}

/** The vault folder a file sits in, or null. Matches whole folder names only. */
export function vaultOf(path, roots) {
  return roots.find((root) => path.startsWith(root.endsWith("/") ? root : root + "/")) ?? null;
}

/** The obsidian:// link that opens a file by its full path. */
export function noteUrl(path) {
  return "obsidian://open?path=" + encodeURIComponent(path);
}

/** What a click should do: { open: url } to hand to Obsidian, or null to let Herdr open it as usual. */
export function route(link, roots) {
  if (link.kind === "url") return link.url.startsWith("obsidian://") ? { open: link.url } : null;
  const path = link.path;
  if (!path || !/\.md$/i.test(path) || !vaultOf(path, roots)) return null;
  return { open: noteUrl(path) };
}
