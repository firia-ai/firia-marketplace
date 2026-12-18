import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN = join(ROOT, "plugins/firia-studio");
const json = (p) => JSON.parse(readFileSync(p, "utf8"));
const lock = json(join(PLUGIN, "tools.lock.json"));

test("the marketplace lists exactly the firia-studio plugin by relative path", () => {
  const m = json(join(ROOT, ".claude-plugin/marketplace.json"));
  assert.deepEqual(m.plugins.map((p) => [p.name, p.source]), [["firia-studio", "./plugins/firia-studio"]]);
});

test("the plugin is hooks plus one remote connector, nothing else", () => {
  const p = json(join(PLUGIN, ".claude-plugin/plugin.json"));
  assert.equal(p.name, "firia-studio");
  assert.equal(p.userConfig, undefined);
  assert.deepEqual(json(join(PLUGIN, ".mcp.json")), { mcpServers: { firia: { type: "http", url: lock.host } } });
  for (const d of ["skills", "agents", "commands", "bin"]) assert.equal(existsSync(join(PLUGIN, d)), false, `${d} must stay in the studio folder`);
  assert.deepEqual(readdirSync(PLUGIN).sort(), [".claude-plugin", ".mcp.json", "hooks", "tools.lock.json"]);
});

test("the hooks run only inside a studio folder and never fail the session", () => {
  const h = json(join(PLUGIN, "hooks/hooks.json")).hooks;
  const cmds = [...h.SessionStart, ...h.PreCompact].flatMap((x) => x.hooks.map((y) => y.command));
  assert.equal(cmds.length, 2);
  for (const c of cmds) {
    assert.match(c, /^\[ -x "\$\{CLAUDE_PROJECT_DIR\}\/bin\/py" \] && /);
    assert.match(c, /\|\| true$/);
  }
});

test("the lock names the 20 tools and the connector host", () => {
  assert.equal(lock.host, "https://marketing-mcp.firia.ai/mcp");
  assert.equal(lock.member.length + lock.operator.length + lock.staff.length, 20);
});
