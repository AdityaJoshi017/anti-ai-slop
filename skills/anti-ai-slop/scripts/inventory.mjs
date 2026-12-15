#!/usr/bin/env node
// inventory — diff the interactive controls of pages before and after a redesign. No dependencies. Node >= 18.
//
// Usage:
//   node inventory.mjs <before.html> <after.html>
//   node inventory.mjs <before-dir> <after-dir>          (pairs files by relative path)
//   node inventory.mjs --git <ref> <file-or-dir>         (git ref vs the working tree)
//   node inventory.mjs --dump <file>                     (print one page's inventory)
// Options: --json, --allow-reorder (reorders/moves are reported but don't fail), --added (list added controls)
//
// For every interactive element (a, button, input, select, textarea, form, summary, role=button/link/tab/
// menuitem/checkbox/switch, anything with on* handlers or tabindex) it records id, name, class, href/action,
// data-*, on* handlers, label text, DOM order and the nearest heading. Django/Jinja/Twig/Liquid tags
// ({% %}, {{ }}) are kept as opaque text and never parsed as markup; {# #} and <!-- --> comments are ignored.
// Exit code 1 when anything is missing, renamed, rewired, reordered or moved (layout-lock check).

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname, dirname, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const pos = args.filter((a) => !a.startsWith("--"));
const asJson = flag("--json"), allowReorder = flag("--allow-reorder"), showAdded = flag("--added");
const PAGE_EXT = new Set([".html", ".htm", ".jinja", ".jinja2", ".j2", ".njk", ".twig", ".hbs", ".erb", ".php", ".liquid", ".vue", ".svelte", ".astro", ".jsx", ".tsx"]);
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor", "static", "coverage"]);
const ROLES = /^(button|link|tab|menuitem|menuitemcheckbox|menuitemradio|checkbox|switch|radio|option|combobox|slider)$/i;
const CONTROL_TAGS = new Set(["a", "button", "input", "select", "textarea", "form", "summary"]);

// ---------- parsing ----------
function parse(src) {
  const opaque = [];
  let html = src
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/\{#[\s\S]*?#\}/g, " ")
    .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, " ")
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/g, (m) => { opaque.push(m); return `\u0001${opaque.length - 1}\u0001`; });
  const restore = (s) => (s ?? "").replace(/\u0001(\d+)\u0001/g, (_, i) => opaque[+i]);
  const text = (s) => restore(s.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

  const labelsFor = {};
  for (const m of html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)) {
    const f = (m[1].match(/\bfor\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (f) labelsFor[restore(f)] = text(m[2]);
  }

  const out = [];
  let heading = "(top)";
  const tagRe = /<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  let m;
  while ((m = tagRe.exec(html))) {
    const [, close, rawTag, rawAttrs] = m;
    if (close) continue;
    const tag = rawTag.toLowerCase();
    if (/^h[1-6]$/.test(tag)) {
      const end = html.indexOf(`</${rawTag}`, tagRe.lastIndex);
      if (end > 0) heading = text(html.slice(tagRe.lastIndex, end)) || heading;
      continue;
    }
    const attrs = {};
    for (const a of rawAttrs.matchAll(/([^\s=/"']+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g)) {
      attrs[a[1].toLowerCase()] = restore((a[2] ?? "").replace(/^["']|["']$/g, ""));
    }
    const on = Object.fromEntries(Object.entries(attrs).filter(([k]) => /^on[a-z]+$/.test(k) || /^(@|v-on:|hx-|x-on:)/.test(k)));
    const data = Object.fromEntries(Object.entries(attrs).filter(([k]) => k.startsWith("data-")));
    const interactive = CONTROL_TAGS.has(tag) || ROLES.test(attrs.role ?? "") || Object.keys(on).length || (attrs.tabindex !== undefined && attrs.tabindex !== "-1");
    if (!interactive || (tag === "input" && (attrs.type ?? "").toLowerCase() === "hidden")) continue;

    let label = attrs["aria-label"] || "";
    if (!label && !["input", "select", "textarea", "form"].includes(tag)) {
      const end = html.indexOf(`</${rawTag}`, tagRe.lastIndex);
      if (end > 0) label = text(html.slice(tagRe.lastIndex, end));
    }
    if (!label && tag === "input") label = attrs.value && /^(submit|button|reset)$/i.test(attrs.type ?? "") ? attrs.value : "";
    if (!label && attrs.id && labelsFor[attrs.id]) label = labelsFor[attrs.id];
    if (!label) label = attrs.placeholder || attrs.title || "";

    out.push({
      tag, type: attrs.type || undefined, id: attrs.id || undefined, name: attrs.name || undefined, value: tag === "input" && /radio|checkbox/i.test(attrs.type ?? "") ? attrs.value : undefined,
      class: attrs.class || undefined, href: attrs.href ?? attrs.action ?? attrs.formaction ?? undefined, role: attrs.role || undefined,
      data, on, label: label.slice(0, 80), heading: heading.slice(0, 60), order: out.length,
    });
  }
  // stable keys
  const seen = {};
  for (const c of out) {
    const base =
      c.id ? `#${c.id}` :
      c.name ? `${c.tag}[name=${c.name}${c.value ? `=${c.value}` : ""}]` :
      c.href && c.href !== "#" ? `${c.tag}@${c.href}` :
      Object.keys(c.on).length ? `${c.tag}!${Object.entries(c.on).map(([k, v]) => `${k}=${v}`).join("|")}` :
      Object.keys(c.data).length ? `${c.tag}{${Object.entries(c.data).map(([k, v]) => `${k}=${v}`).join("|")}}` :
      `${c.tag}"${c.label.toLowerCase()}"`;
    seen[base] = (seen[base] ?? 0) + 1;
    c.key = seen[base] > 1 ? `${base}~${seen[base]}` : base;
  }
  return out;
}

// ---------- diff ----------
const norm = (s) => (s ?? "").replace(/\s+/g, " ").trim().toLowerCase();
const show = (c) => `${c.tag}${c.id ? "#" + c.id : ""}${c.name ? `[name=${c.name}]` : ""} "${c.label}"`;

function lisIndices(seq) { // longest increasing subsequence → set of positions kept
  const tails = [], prev = new Array(seq.length), idx = [];
  seq.forEach((v, i) => {
    let lo = 0, hi = tails.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (seq[tails[mid]] < v) lo = mid + 1; else hi = mid; }
    prev[i] = lo ? tails[lo - 1] : -1; tails[lo] = i;
  });
  for (let k = tails[tails.length - 1]; k !== undefined && k >= 0; k = prev[k]) idx.push(k);
  return new Set(idx);
}

function diff(before, after) {
  const A = new Map(after.map((c) => [c.key, c]));
  const B = new Map(before.map((c) => [c.key, c]));
  const issues = [];
  const missing = before.filter((c) => !A.has(c.key));
  const added = after.filter((c) => !B.has(c.key));
  // a missing + added pair with the same tag and label = identity (id/name/href) changed
  for (const c of [...missing]) {
    const twin = added.find((x) => x.tag === c.tag && norm(x.label) && norm(x.label) === norm(c.label));
    if (twin) {
      issues.push({ kind: "IDENTITY", msg: `${c.tag} "${c.label}": ${c.key} → ${twin.key} — id/name/href/handler/data changed; JS, forms and tests may rely on it` });
      missing.splice(missing.indexOf(c), 1); added.splice(added.indexOf(twin), 1);
    }
  }
  for (const c of missing) issues.push({ kind: "MISSING", msg: `${show(c)} (under "${c.heading}")` });
  const matched = before.filter((c) => A.has(c.key));
  for (const c of matched) {
    const a = A.get(c.key);
    if (norm(a.label) !== norm(c.label)) issues.push({ kind: "RENAMED", msg: `${show(c)} → "${a.label}"` });
    if (norm(a.heading) !== norm(c.heading)) issues.push({ kind: "MOVED", msg: `${show(c)} from "${c.heading}" to "${a.heading}"`, soft: true });
    const lostOn = Object.keys(c.on).filter((k) => !(k in a.on) || a.on[k] !== c.on[k]);
    const lostData = Object.keys(c.data).filter((k) => !(k in a.data) || a.data[k] !== c.data[k]);
    if (c.href !== a.href) lostData.push(`href/action ${c.href ?? "∅"} → ${a.href ?? "∅"}`);
    if (lostOn.length || lostData.length) issues.push({ kind: "REWIRED", msg: `${show(c)} changed: ${[...lostOn, ...lostData].join(", ")}` });
  }
  const seq = matched.map((c) => A.get(c.key).order);
  const keep = lisIndices(seq);
  matched.forEach((c, i) => { if (!keep.has(i)) issues.push({ kind: "REORDERED", msg: `${show(c)} moved from position ${c.order + 1} to ${A.get(c.key).order + 1}`, soft: true }); });
  return { issues, added };
}

// ---------- sources ----------
function walk(dir, base = dir, out = []) {
  for (const n of readdirSync(dir)) {
    if (SKIP.has(n) || n.startsWith(".")) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else if (PAGE_EXT.has(extname(n).toLowerCase())) out.push(relative(base, p).split("\\").join("/"));
  }
  return out;
}
function git(cwd, ...a) { return execFileSync("git", a, { cwd, encoding: "utf8", maxBuffer: 64 << 20, stdio: ["ignore", "pipe", "ignore"] }); }

function pairs() {
  if (flag("--git")) {
    const [ref, path] = pos;
    if (!ref || !path) usage();
    const abs = resolve(path), cwd = statSync(abs).isDirectory() ? abs : dirname(abs);
    const root = git(cwd, "rev-parse", "--show-toplevel").trim();
    const rel = relative(root, abs).split("\\").join("/");
    const list = statSync(abs).isDirectory()
      ? git(root, "ls-tree", "-r", "--name-only", ref, "--", rel).split("\n").filter((f) => PAGE_EXT.has(extname(f).toLowerCase()))
      : [rel];
    const cur = statSync(abs).isDirectory() ? walk(abs).map((f) => (rel ? rel + "/" : "") + f) : [rel];
    const names = [...new Set([...list, ...cur])].sort();
    return names.map((f) => {
      let b = null; try { b = git(root, "show", `${ref}:${f}`); } catch {}
      const a = existsSync(join(root, f)) ? readFileSync(join(root, f), "utf8") : null;
      return [f, b, a];
    });
  }
  const [b, a] = pos;
  if (!b || !a) usage();
  if (statSync(b).isDirectory()) {
    const names = [...new Set([...walk(b), ...walk(a)])].sort();
    return names.map((f) => [f, existsSync(join(b, f)) ? readFileSync(join(b, f), "utf8") : null, existsSync(join(a, f)) ? readFileSync(join(a, f), "utf8") : null]);
  }
  return [[`${b} → ${a}`, readFileSync(b, "utf8"), readFileSync(a, "utf8")]];
}
function usage() { console.error("Usage: node inventory.mjs <before> <after> | --git <ref> <path> | --dump <file>  [--json] [--allow-reorder] [--added]"); process.exit(2); }

// ---------- main ----------
if (flag("--dump")) {
  const inv = parse(readFileSync(pos[0] ?? usage(), "utf8"));
  if (asJson) console.log(JSON.stringify(inv, null, 2));
  else for (const c of inv) console.log(`${String(c.order + 1).padStart(3)}  ${c.key.padEnd(40)} "${c.label}"  (under "${c.heading}")`);
  process.exit(0);
}

const report = [];
let hard = 0, soft = 0;
for (const [page, b, a] of pairs()) {
  if (b == null) { report.push({ page, note: "new page (no before)" }); continue; }
  if (a == null) { report.push({ page, note: "PAGE MISSING after", issues: [{ kind: "MISSING", msg: "whole page removed" }] }); hard++; continue; }
  const before = parse(b), after = parse(a);
  const { issues, added } = diff(before, after);
  for (const i of issues) (i.soft ? soft++ : hard++);
  report.push({ page, before: before.length, after: after.length, issues, added: added.map(show) });
}
if (asJson) console.log(JSON.stringify({ hard, soft, pages: report }, null, 2));
else {
  for (const r of report) {
    if (r.note && !r.issues) { console.log(`${r.page}: ${r.note}`); continue; }
    if (!r.issues.length && !(showAdded && r.added?.length)) { console.log(`${r.page}: OK (${r.before} controls)`); continue; }
    console.log(`\n${r.page}: ${r.before ?? "?"} controls before, ${r.after ?? "?"} after`);
    for (const i of r.issues) console.log(`  ${i.kind.padEnd(10)} ${i.msg}`);
    if (r.added?.length) console.log(showAdded ? r.added.map((x) => `  ADDED      ${x}`).join("\n") : `  (${r.added.length} added control(s) — --added to list)`);
  }
  console.log(`\nInventory: ${hard} breaking change(s) (missing / renamed / rewired / identity), ${soft} layout change(s) (reordered / moved).`);
}
process.exit(hard || (soft && !allowReorder) ? 1 : 0);
