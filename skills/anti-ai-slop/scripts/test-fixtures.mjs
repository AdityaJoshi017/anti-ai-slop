#!/usr/bin/env node
// test-fixtures — run slop-scan.mjs and inventory.mjs against scripts/fixtures and check the expected results.
// Usage: node test-fixtures.mjs   (exit 1 on any failure)

import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const fx = (p) => join(here, "fixtures", p);
const run = (script, ...a) => {
  try { return execFileSync(process.execPath, [join(here, script), ...a], { encoding: "utf8" }); }
  catch (e) { return e.stdout; } // non-zero exit is expected when Tier A or breaking changes exist
};
const scan = (dir) => JSON.parse(run("slop-scan.mjs", fx(dir), "--json", "--strict"));
const rule = (res, id) => res.findings.find((f) => f.id === id);
const count = (f) => (f ? f.hits.reduce((n, h) => n + (h.count ?? 1), 0) : 0);

let fails = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "pass" : "FAIL"}  ${name}${ok ? "" : "  " + detail}`); if (!ok) fails++; };

// 1. framework noise
let r = scan("bootstrap-noise");
check("bootstrap detected", r.framework === true);
check("!important reported per dense file only (theme.css), as a note", rule(r, "important")?.tier === "N" && rule(r, "important").hits.length === 1 && /theme\.css/.test(rule(r, "important").hits[0].file), JSON.stringify(rule(r, "important")?.hits));
check("title= skips data-(bs-)toggle tooltips and aggregates to one line (4)", rule(r, "title-tooltip")?.hits.length === 1 && count(rule(r, "title-tooltip")) === 4, JSON.stringify(rule(r, "title-tooltip")));
// 2. css triangle
r = scan("css-triangle");
check("side-stripe ignores CSS triangles, keeps the real stripe", count(rule(r, "side-stripe")) === 1 && rule(r, "side-stripe").hits[0].line === 15, JSON.stringify(rule(r, "side-stripe")?.hits));
// 3. dialogs
r = scan("dialogs");
const d = rule(r, "browser-dialog");
check("alert/confirm: only real calls (4), not comments or strings", count(d) === 4, JSON.stringify(d?.hits.map((h) => `${h.file}:${h.line}`)));
// 4. palette in tokens
r = scan("palette-vars");
const t = rule(r, "token-palette-reflex");
check("cream/beige + terracotta caught from custom properties", t && t.hits.some((h) => /--paper/.test(h.match)) && t.hits.some((h) => /--accent.*terracotta/.test(h.match)), JSON.stringify(t?.hits));
check("grey palette not flagged as a reflex", !t.hits.some((h) => /dull\.css/.test(h.file)));
const p1 = run("slop-scan.mjs", "palette", fx("palette-vars/theme.css"));
check("palette: paper flagged as cream family", /Paper --paper is in the warm-cream/.test(p1));
const p2 = run("slop-scan.mjs", "palette", fx("palette-vars/dull.css"));
check("palette: low chroma everywhere flagged", /Low chroma everywhere/.test(p2));
check("palette: muted text fails AA", /--muted\s+#9A9A99\s+2\.60 FAIL/.test(p2));
// 5. system font
check("system font accepted with a DESIGN.md Type reason", !rule(scan("system-font-design"), "system-font-only"));
check("system font still flagged without a reason", !!rule(scan("system-font-nodesign"), "system-font-only"));
// 5b. principle cards (top bar, heading dash, 01/02/03)
r = scan("principle-cards");
check("top-bar: accent top border caught, neutral border ignored", count(rule(r, "top-bar")) === 1 && /section\.css/.test(rule(r, "top-bar").hits[0].file) && rule(r, "top-bar").hits[0].line === 2, JSON.stringify(rule(r, "top-bar")?.hits));
check("heading-dash: CSS and Tailwind dash caught", count(rule(r, "heading-dash")) === 2);
check("numbered-badges: 01/02/03 caught as one line (3)", count(rule(r, "numbered-badges")) === 3 && rule(r, "numbered-badges").hits.length === 1);
// 6. inventory
const inv = JSON.parse(run("inventory.mjs", fx("inventory/before.html"), fx("inventory/after.html"), "--json"));
const kinds = inv.pages[0].issues.map((i) => i.kind).sort().join(",");
check("inventory: identity x2, missing, renamed, moved, reordered", kinds === "IDENTITY,IDENTITY,MISSING,MOVED,RENAMED,REORDERED", kinds);
const same = JSON.parse(run("inventory.mjs", fx("inventory/before.html"), fx("inventory/before.html"), "--json"));
check("inventory: identical page is clean", same.hard === 0 && same.soft === 0);
check("inventory: template comments and {% %} are not parsed as markup", !/Fake/.test(run("inventory.mjs", "--dump", fx("inventory/before.html"))));

// 7. engineering flags from 1.8
r = scan("eng-flags");
check("h-screen / 100vh caught, 100dvh ignored", count(rule(r, "h-screen")) === 2, JSON.stringify(rule(r, "h-screen")?.hits));
check("arbitrary z-index aggregated (3), z-9999 left to its own rule", count(rule(r, "arbitrary-z")) === 3 && count(rule(r, "z-9999")) === 1, JSON.stringify(rule(r, "arbitrary-z")));
check("blocked paste caught as Tier A", rule(r, "blocked-paste")?.tier === "A" && count(rule(r, "blocked-paste")) === 2);
check("faked italic: Google font without ital + italic used", !!rule(r, "faked-italic"));
check("faked italic: not flagged when the ital axis is loaded", !rule(scan("italic-ok"), "faked-italic"));

console.log(fails ? `\n${fails} failure(s)` : "\nAll fixture checks passed.");
process.exit(fails ? 1 : 0);
