// obsidian-links: Cmd-click (Ctrl-click off macOS) a Markdown path that sits inside one of
// your Obsidian vaults and it opens in Obsidian. obsidian:// links open there too.
// Everything else passes, so Herdr opens it the usual way.

import { exec, home, readTextFile } from "herdr";
import { route, vaultRoots } from "./lib.mjs";

export async function handleLink({ link, source }) {
  if (source.machine) return "pass"; // a remote terminal: the file is not on this computer
  const json = await readTextFile(`${home()}/Library/Application Support/obsidian/obsidian.json`);
  const target = route(link, vaultRoots(json));
  if (!target) return "pass";
  await exec("/usr/bin/open", ["-a", "Obsidian", target.open]);
  return "handled";
}
