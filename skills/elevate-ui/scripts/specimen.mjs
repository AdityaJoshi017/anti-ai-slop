#!/usr/bin/env node
// specimen.mjs — render 2–3 design directions side by side as one HTML page, using the project's REAL content,
// so the user picks with their eyes before anything is rebuilt. Each panel shows the type, palette (with contrast),
// a hero, prices, buttons (hover/press/focus), a list row, an input and the depth strategy.
// Usage:
//   node specimen.mjs directions.json [out.html]      (default out: .elevate/specimens.html)
//   node specimen.mjs --example                         print an example directions.json
// Then open the file in the browser, screenshot at ~1440px (and 390px for one panel), show the user, ask them to pick or mix.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const EXAMPLE = {
  content: {
    product: "Northside Kits",
    headline: "Match-worn shirts, checked by people who played",
    paragraph: "Every shirt is photographed front, back and tag, with the match it was worn in and who wore it. If it isn't real, it isn't listed.",
    cta: "Browse shirts", secondary: "How we check",
    prices: [["Home 2019/20, signed", "£240"], ["Away 2021/22", "£95"], ["Keeper 2018", "£1,120"]],
    input: "Search by player or season",
  },
  current: { name: "Current site", fonts: { display: { family: "Inter", weight: 700 }, text: { family: "Inter" } },
    colors: { canvas: "#0B0B12", surface: "#15151F", ink: "#F4F4F5", muted: "#A1A1AA", accent: "#7C3AED", accentInk: "#FFFFFF", line: "#FFFFFF1A" },
    radius: 16, depth: "layered-shadows" },
  directions: [
    { name: "A · Kit room", why: "The shop floor: white shelving, club colours on labels, printed tags.",
      fonts: { display: { family: "Big Shoulders", weight: 800, upper: true }, text: { family: "Familjen Grotesk" } },
      colors: { canvas: "#F3F1EC", surface: "#FFFFFF", ink: "#141414", muted: "#55524C", accent: "#C8102E", accentInk: "#FFFFFF", line: "#1414141F" },
      radius: 2, depth: "borders-only", ratio: 1.333 },
    { name: "B · Matchday programme", why: "Printed programmes: serif headlines, two-colour print, dense columns.",
      fonts: { display: { family: "Gloock", weight: 400 }, text: { family: "Literata" } },
      colors: { canvas: "#FBF7EE", surface: "#FFFFFF", ink: "#1C1A17", muted: "#5E584F", accent: "#0B4F8A", accentInk: "#FFFFFF", line: "#1C1A1724" },
      radius: 0, depth: "surface-shifts", ratio: 1.333 },
    { name: "C · Floodlights", why: "Night match: dark pitch, white lines, one bright kit colour.",
      fonts: { display: { family: "Funnel Display", weight: 700 }, text: { family: "Funnel Sans" } },
      colors: { canvas: "#0E1411", surface: "#18201C", ink: "#EEF2EF", muted: "#A3ADA7", accent: "#E8FF47", accentInk: "#0E1411", line: "#FFFFFF1F" },
      radius: 10, depth: "surface-shifts", ratio: 1.25 },
  ],
};

const args = process.argv.slice(2);
if (args.includes("--example")) { console.log(JSON.stringify(EXAMPLE, null, 2)); process.exit(0); }
if (!args[0]) { console.error("Usage: node specimen.mjs directions.json [out.html]   (or --example)"); process.exit(2); }
const spec = JSON.parse(readFileSync(args[0], "utf8"));
const out = args[1] ?? ".elevate/specimens.html";

// ---- colour maths (WCAG 2) -------------------------------------------------
const hex = (h) => { let s = String(h).replace("#", ""); if (s.length === 3 || s.length === 4) s = [...s].map((c) => c + c).join("");
  return [0, 2, 4, 6].map((i) => (i < s.length ? parseInt(s.slice(i, i + 2), 16) : 255)); };
const over = (fg, bg) => { const [r, g, b, a] = hex(fg), [R, G, B] = hex(bg), t = a / 255; return [r * t + R * (1 - t), g * t + G * (1 - t), b * t + B * (1 - t)]; };
const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (fg, bg) => { const a = lum(over(fg, bg)), b = lum(hex(bg).slice(0, 3)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const SYSTEM = /^(system-ui|-apple-system|Segoe UI.*|Arial|Helvetica|Georgia|Times.*|sans-serif|serif|monospace)$/i;
const fontUrl = (f, weights = []) => {
  if (!f?.family || SYSTEM.test(f.family) || f.url === false) return null;
  if (f.url) return f.url;
  // Ask only for weights we use: Google Fonts rejects a request for axes/styles a family doesn't have.
  const w = [...new Set(weights)].sort((a, b) => a - b).join(";");
  return `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.family).replace(/%20/g, "+")}${w ? `:wght@${w}` : ""}&display=swap`;
};
const stack = (f, fallback) => `"${f.family}", ${fallback}`;

const DEPTH = {
  "borders-only": { card: "box-shadow: none; border: 1px solid var(--line);", label: "Borders only" },
  "subtle-shadows": { card: "border: 0; box-shadow: 0 0 0 1px var(--line), 0 1px 2px rgb(0 0 0/.06), 0 2px 6px rgb(0 0 0/.05);", label: "Subtle shadows" },
  "layered-shadows": { card: "border: 0; box-shadow: 0 1px 2px rgb(0 0 0/.08), 0 8px 24px rgb(0 0 0/.12);", label: "Layered shadows" },
  "surface-shifts": { card: "border: 0; box-shadow: none; background: var(--surface);", label: "Surface shifts" },
};

const c = spec.content ?? {};
const panels = [...(spec.current ? [{ ...spec.current, isCurrent: true }] : []), ...spec.directions];
if (spec.directions.length < 2 || spec.directions.length > 3) console.warn("Tip: show 2–3 directions; more is hard to choose from.");

const links = new Set();
const blocks = panels.map((d, i) => {
  const id = `d${i}`, col = d.colors, depth = DEPTH[d.depth] ?? DEPTH["borders-only"];
  const disp = d.fonts.display, text = d.fonts.text ?? d.fonts.display;
  (text.family === disp.family ? [fontUrl(disp, [disp.weight ?? 700, 400, 500, 600])] : [fontUrl(disp, [disp.weight ?? 700]), fontUrl(text, text.weights ?? [400, 500, 600])]).forEach((u) => u && links.add(u));
  const r = d.ratio ?? 1.25, base = 16, size = (n) => +(base * r ** n).toFixed(1);
  const pairs = [["Text / canvas", col.ink, col.canvas], ["Muted / canvas", col.muted, col.canvas], ["Button text / accent", col.accentInk, col.accent], ["Accent / canvas", col.accent, col.canvas]];
  const contrast = pairs.map(([label, fg, bg]) => { const v = ratio(fg, bg), need = /Accent \/ canvas/.test(label) ? 3 : 4.5;
    return `<li><span>${label}</span><b class="${v >= need ? "ok" : "bad"}">${v.toFixed(2)}${v >= need ? "" : " ✕"}</b></li>`; }).join("");
  const swatches = ["canvas", "surface", "ink", "muted", "accent", "line"].filter((k) => col[k]).map((k) =>
    `<li><i style="background:${esc(col[k])}"></i><span>${k}</span><code>${esc(col[k])}</code></li>`).join("");
  const prices = (c.prices ?? []).map(([n, p]) => `<li class="row" tabindex="0"><span>${esc(n)}</span><span class="num">${esc(p)}</span></li>`).join("");
  const disTrack = (px) => (px >= 90 ? -0.025 : px >= 44 ? -0.015 : px >= 24 ? -0.005 : 0);
  const h1 = size(4);
  return `
<style>
#${id} { --canvas:${col.canvas}; --surface:${col.surface ?? col.canvas}; --ink:${col.ink}; --muted:${col.muted}; --accent:${col.accent}; --accent-ink:${col.accentInk ?? "#fff"}; --line:${col.line ?? "rgb(0 0 0/.12)"};
  --r:${d.radius ?? 6}px; --r-in:${Math.max(0, (d.radius ?? 6) - 4)}px; --display:${stack(disp, "serif")}; --text:${stack(text, "system-ui, sans-serif")}; }
#${id} .card { ${depth.card} }
#${id} h2.hero { font-size:min(${h1}px, ${disp.upper ? 10.5 : 11.5}cqi); font-weight:${disp.weight ?? 700}; letter-spacing:${disTrack(h1)}em; ${disp.upper ? "text-transform:uppercase;" : ""} }
#${id} .s3 { font-size:${size(2)}px; letter-spacing:${disTrack(size(2))}em; font-weight:${disp.weight ?? 700}; }
</style>
<section class="panel${d.isCurrent ? " current" : ""}" id="${id}" aria-label="${esc(d.name)}">
  <header class="tag"><b>${esc(d.name)}</b>${d.why ? `<span>${esc(d.why)}</span>` : ""}</header>
  <div class="stage">
    <h2 class="hero">${esc(c.headline)}</h2>
    <p class="lead">${esc(c.paragraph)}</p>
    <div class="actions"><button class="btn primary" type="button">${esc(c.cta ?? "Continue")}</button><button class="btn ghost" type="button">${esc(c.secondary ?? "Learn more")}</button></div>
    ${prices ? `<ul class="card list">${prices}</ul>` : ""}
    <label class="field"><span>${esc(c.inputLabel ?? "Search")}</span><input placeholder="${esc(c.input ?? "")}"></label>
    <div class="scale"><span class="s3">${esc(disp.family)}</span><span class="meta">${esc(text.family)} · ratio ${r} · ${depth.label} · radius ${d.radius ?? 6}px</span></div>
    <ul class="swatches">${swatches}</ul>
    <ul class="contrast">${contrast}</ul>
  </div>
</section>`;
}).join("\n");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.product ?? "Directions")} — direction specimens</title>
${[...links].map((u) => `<link rel="stylesheet" href="${esc(u)}">`).join("\n")}
<style>
*,*::before,*::after { box-sizing: border-box; }
html { -webkit-font-smoothing: antialiased; }
body { margin: 0; font: 14px/1.5 system-ui, sans-serif; background: #E9E8E4; color: #1a1a1a; }
.top { padding: 20px 24px 8px; display: flex; gap: 16px; align-items: baseline; flex-wrap: wrap; }
.top h1 { margin: 0; font-size: 16px; font-weight: 600; } .top p { margin: 0; color: #5a5a5a; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 12px; padding: 12px 24px 32px; align-items: start; }
.panel { container-type: inline-size; background: var(--canvas); color: var(--ink); font-family: var(--text); border-radius: 6px; overflow: clip; outline: 1px solid rgb(0 0 0/.08); }
.panel.current { opacity: .92; } .panel.current .tag b::after { content: " (now)"; font-weight: 400; }
.tag { display: grid; gap: 2px; padding: 12px 20px; border-bottom: 1px solid var(--line); font: 13px/1.4 system-ui, sans-serif; }
.tag span { color: var(--muted); text-wrap: pretty; }
.stage { padding: 28px 20px 24px; display: grid; gap: 20px; }
.hero { margin: 0; font-family: var(--display); line-height: 1.05; hyphens: manual; text-wrap: balance; font-synthesis: none; }
.lead { margin: 0; font-size: 16px; line-height: 1.55; color: var(--muted); max-width: 60ch; text-wrap: pretty; }
.actions { display: flex; gap: 10px; flex-wrap: wrap; }
.btn { font: 500 15px/1 var(--text); height: 44px; padding: 0 18px; border-radius: var(--r); cursor: pointer; transition: background-color .18s ease-out, color .18s ease-out, transform .2s cubic-bezier(.16,1,.3,1); }
.btn.primary { background: var(--accent); color: var(--accent-ink); border: 0; }
.btn.ghost { background: transparent; color: var(--ink); border: 1px solid var(--line); }
@media (hover: hover) { .btn.primary:hover { filter: brightness(1.08); } .btn.ghost:hover { background: color-mix(in srgb, var(--ink) 6%, transparent); } }
.btn:active { transform: scale(.97); transition-duration: .1s; }
.btn:focus-visible, .row:focus-visible, input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.list { list-style: none; margin: 0; padding: 4px; border-radius: var(--r); background: var(--surface); }
.row { display: flex; justify-content: space-between; gap: 12px; padding: 10px 12px; border-radius: var(--r-in); transition: background-color .15s ease-out; }
.row + .row { box-shadow: 0 -1px 0 var(--line); }
@media (hover: hover) { .row:hover { background: color-mix(in srgb, var(--accent) 10%, transparent); } }
.num { font-variant-numeric: tabular-nums; font-weight: 600; }
.field { display: grid; gap: 6px; font-size: 13px; color: var(--muted); }
.field input { font: 15px var(--text); height: 44px; padding: 0 12px; color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: var(--r); }
.field input::placeholder { color: var(--muted); }
.scale { display: grid; gap: 2px; padding-top: 4px; border-top: 1px solid var(--line); }
.scale .s3 { font-family: var(--display); line-height: 1.1; padding-top: 12px; } .meta { font-size: 12px; color: var(--muted); }
.swatches, .contrast { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; font-size: 12px; }
.swatches { grid-template-columns: repeat(3, 1fr); }
.swatches li { display: grid; grid-template-columns: 18px 1fr; column-gap: 8px; align-items: center; }
.swatches i { grid-row: span 2; width: 18px; height: 30px; border-radius: 3px; outline: 1px solid var(--line); outline-offset: -1px; }
.swatches code { color: var(--muted); font-size: 11px; }
.contrast li { display: flex; justify-content: space-between; color: var(--muted); }
.contrast b { font-variant-numeric: tabular-nums; color: var(--ink); } .contrast b.bad { color: #d33; }
@media (prefers-reduced-motion: reduce) { .btn, .row { transition: none; } }
</style></head>
<body>
<div class="top"><h1>${esc(c.product ?? "")} — pick a direction</h1><p>Same words in each panel; only the design changes. Hover and tab through the buttons and rows.</p></div>
<main class="grid">${blocks}</main>
</body></html>`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
const fails = panels.flatMap((d) => [[d.colors.ink, d.colors.canvas, 4.5], [d.colors.muted, d.colors.canvas, 4.5], [d.colors.accentInk ?? "#fff", d.colors.accent, 4.5]]
  .filter(([f, b, n]) => ratio(f, b) < n).map(() => d.name));
console.log(`Wrote ${out} (${panels.length} panel(s)).${fails.length ? `  Contrast below AA in: ${[...new Set(fails)].join(", ")} — fix before showing.` : ""}`);
