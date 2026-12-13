#!/usr/bin/env node
// deal.mjs — anti-sameness dealer. Deals 3 direction combos that this project hasn't used before.
// Use it to break ties between equally good options, never to override what fits the product.
// Usage:
//   node deal.mjs [--mode persuade|operate|read|showcase|transact] [--kind software|consumer|place|craft|trust|studio]
//   node deal.mjs --save "<combo id>"     record the chosen combo in .elevate-history.json (project root / cwd)
//   node deal.mjs --history               show what was used before
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const HISTORY = ".elevate-history.json";
const history = existsSync(HISTORY) ? JSON.parse(readFileSync(HISTORY, "utf8")) : [];

if (args.includes("--history")) { console.log(history.length ? history.map((h) => `${h.date}  ${h.id}`).join("\n") : "No history yet."); process.exit(0); }
if (opt("--save")) {
  history.push({ id: opt("--save"), date: new Date().toISOString().slice(0, 10) });
  writeFileSync(HISTORY, JSON.stringify(history, null, 2));
  console.log(`Saved. ${history.length} combo(s) in ${HISTORY}.`);
  process.exit(0);
}

const mode = opt("--mode") ?? "persuade";
const kind = opt("--kind") ?? "consumer";

const D = {
  layout: {
    persuade: ["typographic statement hero", "full-bleed photo with overlaid type", "split: copy left, product right", "product on stage (cut-out or 3D)", "editorial cover (magazine grid)", "collage of real photos", "muted video loop hero"],
    showcase: ["edge-to-edge media grid with varied sizes", "single work per screen, caption rail", "horizontal gallery strip", "index list with hover previews", "masonry with generous gutters"],
    transact: ["product-first grid with sticky filters", "large product detail with sticky buy box", "guided steps with summary rail"],
    operate: ["sidebar + dense table workspace", "split list/detail", "command-first (⌘K) with quiet chrome", "board/columns workspace"],
    read: ["single centered measure with margin notes", "two-column docs with sticky TOC", "magazine article with pull quotes"],
  },
  type: ["serif display + grotesk text", "condensed grotesk display + humanist text", "one superfamily, width/weight contrast", "wide display + neutral sans", "mono for real data + sans text", "geometric display + serif text", "slab/signage display + sans text"],
  palette: ["material neutrals + one saturated accent", "deep brand field + light reading surfaces", "near-monochrome with photographic color", "two-color print (ink + paper)", "high-contrast black/white + one signal color", "tonal family of one hue", "night palette chosen by use scene"],
  moment: ["split-line headline reveal", "masked media reveal on scroll", "pinned scroll story", "interactive object (3D/Rive)", "tactile micro-moment from the World", "kinetic numerals (real data)", "page/view transition morph"],
  texture: ["paper grain", "film grain on photos", "fine material pattern", "none — crisp flat", "tonal light fields", "print halftone in details"],
};
// effect limits by business kind
const blocked = {
  place: ["interactive object (3D/Rive)", "night palette chosen by use scene", "mono for real data + sans text"],
  trust: ["kinetic numerals (real data)", "interactive object (3D/Rive)", "print halftone in details"],
  craft: ["mono for real data + sans text", "high-contrast black/white + one signal color"],
};
if (mode === "operate" || mode === "read") D.moment = ["none — precision is the signature", "tab/segment indicator glide", "optimistic UI feedback"];

const filter = (arr) => arr.filter((x) => !(blocked[kind] ?? []).includes(x));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const used = new Set(history.map((h) => h.id));
const deals = [];
for (let tries = 0; deals.length < 3 && tries < 500; tries++) {
  const c = {
    layout: pick(D.layout[mode] ?? D.layout.persuade),
    type: pick(filter(D.type)), palette: pick(filter(D.palette)), moment: pick(filter(D.moment)), texture: pick(D.texture),
  };
  const id = [c.layout, c.type, c.palette, c.moment].join(" | ");
  if (used.has(id) || deals.some((d) => d.id === id)) continue;
  deals.push({ id, ...c });
}

console.log(`Mode: ${mode} · Kind: ${kind} · ${history.length} combo(s) used before\n`);
deals.forEach((d, i) => {
  console.log(`Deal ${i + 1}`);
  for (const k of ["layout", "type", "palette", "moment", "texture"]) console.log(`  ${k.padEnd(8)} ${d[k]}`);
  console.log(`  save with: node deal.mjs --save "${d.id}"\n`);
});
console.log("Judge each deal against the Direction (Character + World). Pick the best fit, or none. Record the one you build.");
