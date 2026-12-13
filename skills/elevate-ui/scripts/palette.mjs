#!/usr/bin/env node
// palette.mjs — OKLCH color ramps + WCAG contrast table + CSS variables. No dependencies. Node >= 18.
// Usage:
//   node palette.mjs "#B4441F"                       accent only (neutral tinted from accent hue)
//   node palette.mjs "#B4441F" --neutral "#6B5E4E"   accent + neutral source color
//   node palette.mjs "#B4441F" --dark                also emit a dark theme
//   node palette.mjs "#B4441F" --json                machine-readable output

const args = process.argv.slice(2);
const accentHex = args.find((a) => /^#?[0-9a-f]{6}$/i.test(a));
if (!accentHex) {
  console.error('Usage: node palette.mjs "#RRGGBB" [--neutral "#RRGGBB"] [--dark] [--json]');
  process.exit(2);
}
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const neutralHex = opt("--neutral");
const wantDark = args.includes("--dark");
const asJson = args.includes("--json");

// ---- color math (sRGB <-> OKLab <-> OKLCH) ----
const hexToRgb = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLin = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function rgbToOklch([r, g, b]) {
  [r, g, b] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}
function oklchToLinRgb(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const inGamut = (rgb) => rgb.every((c) => c >= -1e-4 && c <= 1 + 1e-4);
function oklchToHex(L, C, H) {
  let lo = 0, hi = C, rgb = oklchToLinRgb(L, C, H);
  if (!inGamut(rgb)) { // reduce chroma until in sRGB gamut
    for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; inGamut(oklchToLinRgb(L, mid, H)) ? (lo = mid) : (hi = mid); }
    rgb = oklchToLinRgb(L, lo, H);
  }
  return "#" + rgb.map((c) => Math.round(Math.min(1, Math.max(0, fromLin(c))) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}
const luminance = (hex) => { const [r, g, b] = hexToRgb(hex).map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// ---- ramps ----
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const LIGHT = [0.975, 0.945, 0.89, 0.81, 0.71, 0.61, 0.52, 0.44, 0.36, 0.28, 0.2];
const chromaCurve = (i) => [0.18, 0.3, 0.5, 0.75, 0.92, 1, 0.97, 0.88, 0.75, 0.6, 0.45][i];

const [aL, aC, aH] = rgbToOklch(hexToRgb(accentHex));
const nSrc = neutralHex ? rgbToOklch(hexToRgb(neutralHex)) : [0.5, 0.012, aH];
const nC = Math.min(neutralHex ? nSrc[1] : 0.012, 0.03); // neutrals stay quiet
const nH = nSrc[2];

const ramp = (C, H) => Object.fromEntries(STEPS.map((s, i) => [s, oklchToHex(LIGHT[i], C * chromaCurve(i), H)]));
const accent = ramp(Math.max(aC, 0.04), aH);
const neutral = ramp(nC, nH);
// keep the exact brand color at its nearest step
const nearest = STEPS[LIGHT.reduce((bi, l, i) => (Math.abs(l - aL) < Math.abs(LIGHT[bi] - aL) ? i : bi), 0)];
accent[nearest] = "#" + accentHex.replace("#", "").toUpperCase();

// ---- semantic roles ----
const pick = (bg, ...c) => c.sort((p, q) => contrast(q, bg) - contrast(p, bg))[0];
function roles(dark) {
  const canvas = dark ? neutral[950] : neutral[50];
  const surface = dark ? oklchToHex(0.24, nC, nH) : "#FFFFFF";
  const raised = dark ? neutral[900] : "#FFFFFF";
  const ink = dark ? neutral[50] : neutral[950];
  const inkMuted = dark ? neutral[300] : neutral[700];
  const border = dark ? neutral[800] : neutral[200];
  const borderStrong = (dark ? [600, 500, 400] : [400, 500, 600]).map((s) => neutral[s]).find((h) => contrast(h, canvas) >= 3) ?? neutral[dark ? 400 : 600];
  // accent: the brand color if it reads as text (>= 4.5:1) on canvas, otherwise the closest step that does
  const order = dark ? [nearest, 400, 300, 200, 100] : [nearest, 600, 700, 800, 900];
  const acc = order.map((s) => accent[s]).find((h) => contrast(h, canvas) >= 4.5)
    ?? order.map((s) => accent[s]).find((h) => contrast(h, canvas) >= 3) ?? accent[dark ? 300 : 700];
  const accInk = pick(acc, "#FFFFFF", neutral[950]);
  const focus = dark ? accent[300] : accent[700];
  return { brand: "#" + accentHex.replace("#", "").toUpperCase(), canvas, surface, "surface-raised": raised, ink, "ink-muted": inkMuted, border, "border-strong": borderStrong,
    accent: acc, "accent-ink": accInk, focus };
}
const light = roles(false);
const dark = wantDark ? roles(true) : null;

function checks(r) {
  const rows = [
    ["ink on canvas", r.ink, r.canvas, 4.5], ["ink on surface", r.ink, r.surface, 4.5],
    ["ink-muted on canvas", r["ink-muted"], r.canvas, 4.5], ["ink-muted on surface", r["ink-muted"], r.surface, 4.5],
    ["accent-ink on accent", r["accent-ink"], r.accent, 4.5], ["accent on canvas (links/UI)", r.accent, r.canvas, 4.5],
    ["accent on canvas (non-text UI)", r.accent, r.canvas, 3], ["focus on canvas", r.focus, r.canvas, 3],
    ["border-strong on canvas (inputs)", r["border-strong"], r.canvas, 3],
  ];
  return rows.map(([name, fg, bg, min]) => ({ name, fg, bg, ratio: +contrast(fg, bg).toFixed(2), min, pass: contrast(fg, bg) >= min }));
}

const css = (r, sel) => `${sel} {\n` + Object.entries(r).map(([k, v]) => `  --color-${k}: ${v};`).join("\n") + "\n}";
const out = {
  input: { accent: accentHex, neutral: neutralHex ?? `(tinted from accent hue ${aH.toFixed(0)}°)`, accentOklch: [+aL.toFixed(3), +aC.toFixed(3), +aH.toFixed(1)] },
  ramps: { accent, neutral }, light, lightChecks: checks(light), ...(dark ? { dark, darkChecks: checks(dark) } : {}),
};

if (asJson) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }

console.log(`Accent ${accentHex}  oklch(${aL.toFixed(3)} ${aC.toFixed(3)} ${aH.toFixed(1)})  → nearest step ${nearest}\n`);
for (const [name, r] of [["accent", accent], ["neutral", neutral]]) console.log(`${name.padEnd(8)} ` + STEPS.map((s) => `${s}:${r[s]}`).join(" "));
const table = (title, rows) => {
  console.log(`\n${title}`);
  for (const c of rows) console.log(`  ${c.pass ? "PASS" : "FAIL"}  ${c.ratio.toFixed(2).padStart(5)}:1 (min ${c.min})  ${c.name}  ${c.fg} on ${c.bg}`);
};
table("Light theme contrast", out.lightChecks);
if (dark) table("Dark theme contrast", out.darkChecks);
console.log("\n/* CSS variables */");
console.log(":root {\n" + STEPS.map((s) => `  --accent-${s}: ${accent[s]};`).join("\n") + "\n" + STEPS.map((s) => `  --neutral-${s}: ${neutral[s]};`).join("\n") + "\n}");
console.log(css(light, ":root"));
if (dark) console.log(css(dark, '[data-theme="dark"]'));
console.log("\n--color-brand is the exact input color: use it for logos, large fills and illustrations. --color-accent is the shade that passes contrast for text, links and controls.");
console.log("Add success/warning/danger/info yourself and check them the same way. Treat this as a starting point; tune by eye against real imagery.");
const fails = [...out.lightChecks, ...(out.darkChecks ?? [])].filter((c) => !c.pass && c.min >= 4.5 && !c.name.includes("links"));
process.exit(fails.length ? 1 : 0);
