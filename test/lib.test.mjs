import test from "node:test";
import assert from "node:assert/strict";
import { noteUrl, route, vaultOf, vaultRoots } from "../mod/lib.mjs";

const OBSIDIAN = JSON.stringify({ vaults: { a: { path: "/Users/me/Notes", open: true }, b: { path: "/Users/me/Work Vault" } } });
const roots = vaultRoots(OBSIDIAN);
const file = (path) => ({ kind: "file", raw: path, path });

test("vaultRoots: reads Obsidian's vault list, survives junk", () => {
  assert.deepEqual(roots, ["/Users/me/Notes", "/Users/me/Work Vault"]);
  assert.deepEqual(vaultRoots(null), []);
  assert.deepEqual(vaultRoots("not json"), []);
  assert.deepEqual(vaultRoots("{}"), []);
});

test("vaultOf: whole folder names only", () => {
  assert.equal(vaultOf("/Users/me/Notes/ideas.md", roots), "/Users/me/Notes");
  assert.equal(vaultOf("/Users/me/Notes-old/ideas.md", roots), null);
  assert.equal(vaultOf("/Users/me/Notes", roots), null);
});

test("noteUrl: spaces and slashes encoded", () => {
  assert.equal(noteUrl("/Users/me/Work Vault/a b.md"), "obsidian://open?path=%2FUsers%2Fme%2FWork%20Vault%2Fa%20b.md");
});

test("route: notes in a vault go to Obsidian", () => {
  assert.deepEqual(route(file("/Users/me/Notes/Projects/plan.md"), roots), { open: "obsidian://open?path=%2FUsers%2Fme%2FNotes%2FProjects%2Fplan.md" });
  assert.ok(route(file("/Users/me/Work Vault/README.MD"), roots));
});

test("route: everything else passes to Herdr", () => {
  assert.equal(route(file("/Users/me/code/app/README.md"), roots), null);
  assert.equal(route(file("/Users/me/Notes/photo.png"), roots), null);
  assert.equal(route({ kind: "file", raw: "x.md", path: null }, roots), null);
  assert.equal(route({ kind: "url", raw: "https://example.com", url: "https://example.com" }, roots), null);
});

test("route: obsidian:// links open as they are", () => {
  const url = "obsidian://open?vault=Notes&file=plan";
  assert.deepEqual(route({ kind: "url", raw: url, url }, roots), { open: url });
});
