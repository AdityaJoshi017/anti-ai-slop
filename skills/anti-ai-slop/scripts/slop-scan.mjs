#!/usr/bin/env node
// slop-scan — fast source scan for "AI slop" design signals.
// Usage: node slop-scan.mjs <dir-or-file> [--json] [--max=20] [--summary] [--full] [--strict] [--include-tests]
//        node slop-scan.mjs palette <css-file>   — token contrast + reflex-family + dull-palette check
// No dependencies. Node >= 18.
// Hits are SIGNALS to review, not automatic errors. Tier A hits need fixing;
// Tier B hits need removal or a written justification.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname, relative, dirname, resolve } from "node:path";
import { existsSync } from "node:fs";
import { parseColor, toHsl, contrast, family, collectTokens, resolveToken, toHex } from "./color-utils.mjs";

const args = process.argv.slice(2);
if (args[0] === "palette") { await (await import("./palette-check.mjs")).run(args.slice(1)); process.exit(0); }
const forceSummary = args.includes("--summary"); // one line per rule with counts + top 3 files
const target = args.find((a) => !a.startsWith("--")) ?? ".";
const asJson = args.includes("--json");
const includeTests = args.includes("--include-tests");
const full = args.includes("--full"); // always list every hit, even on big repos
const strict = args.includes("--strict"); // show low-volume signals that are normally suppressed
const TEST_PATH = /(^|[\\/])(__tests__|__mocks__|tests?|e2e|spec|specs|fixtures|cypress|playwright|stories|storybook)([\\/]|$)|\.(test|spec|stories|story|e2e|cy)\.[a-z]+$/i;
const maxPerRule = Number((args.find((a) => a.startsWith("--max=")) ?? "--max=15").split("=")[1]);

const EXT = new Set([".html", ".htm", ".css", ".scss", ".sass", ".less", ".js", ".jsx", ".ts", ".tsx",
  ".vue", ".svelte", ".astro", ".mdx", ".md", ".php", ".liquid", ".hbs", ".njk", ".erb", ".twig"]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit",
  ".astro", "out", "coverage", "vendor", ".vercel", ".output", ".turbo", ".cache"]);

// min: only report when a rule fires at least this many times (common-but-mild signals); --strict shows all
const R = (tier, cat, id, re, note, min = 1) => ({ tier, cat, id, re, note, min });
const rules = [
  // Color & gradients
  R("B", "color", "purple-blue-gradient", /from-(purple|violet|indigo|fuchsia|pink|cyan)-\d{3}[^"'`]*?to-(blue|indigo|purple|violet|cyan|sky|fuchsia|pink)-\d{3}|#667eea|#764ba2/gi, "Purple/indigo→blue gradient — the #1 AI fingerprint"),
  R("B", "color", "tailwind-default-accent", /\b(bg|text|border|ring|from|to|via)-(indigo|violet)-(400|500|600)\b|#6366f1|#8b5cf6/gi, "Tailwind indigo/violet as brand accent — chosen or default?"),
  R("B", "color", "gradient-text", /bg-clip-text|background-clip:\s*text|-webkit-background-clip:\s*text/gi, "Gradient text"),
  R("B", "color", "neon-dark", /#09090b|#030712|\bzinc-950\b|\bslate-950\b/gi, "Near-black SaaS dark base — check for neon/glow combo"),
  R("B", "color", "cream-reflex", /#faf9f6|#f5f5dc|#fdfbf7/gi, "Warm-cream 'tasteful' reflex palette"),
  R("B", "color", "gold-luxury", /#d4af37|#ffd700|#c9a227/gi, "Gold 'luxury' color"),
  R("B", "color", "colored-glow", /shadow-(purple|violet|indigo|cyan|fuchsia|pink|blue)-\d{3}(\/\d+)?|drop-shadow-\[0_0_|box-shadow:[^;]*0 0 \d{2,}px[^;]*(rgba?\((1[0-9]{2}|2[0-9]{2}),\s*\d+,\s*2[0-9]{2})/gi, "Colored glow shadow"),
  R("B", "decor", "blur-blob", /blur-3xl|blur-\[1[0-9]{2}px\]|filter:\s*blur\((6|7|8|9|\d{3})\d*px\)/gi, "Large blur blob / aurora background"),
  // Glass & surfaces
  R("B", "decor", "glassmorphism", /backdrop-blur(-(sm|md|lg|xl|2xl|3xl))?\b|backdrop-filter:\s*blur/gi, "Backdrop blur / glass surface — is there content behind it?"),
  R("B", "decor", "translucent-white", /\bbg-white\/(5|10)\b|\bborder-white\/(5|10)\b/gi, "Translucent white surfaces/borders (card soup on dark)"),
  R("B", "decor", "grid-dot-bg", /bg-\[radial-gradient|bg-grid|background-image:[^;]*(linear-gradient\(to right,[^;]*1px|radial-gradient\([^;]*1px)/gi, "Decorative grid / dot-matrix background"),
  // Shape
  R("B", "shape", "rounded-2xl-plus", /\brounded-(2xl|3xl)\b/gi, "rounded-2xl/3xl used widely — consistent with tone, or reflex?", 6),
  R("B", "shape", "heavy-shadow", /\bshadow-(xl|2xl)\b/gi, "Heavy shadows used widely on content", 4),
  { ...R("B", "shape", "side-stripe", /\bborder-l-4\b|border-left:\s*[3-6]px solid(?!\s+transparent)/gi, "Colored side-stripe on content card"), filter: notCssTriangle },
  { ...R("B", "shape", "top-bar", /\bborder-t-(2|4|8)\b(?=[^"'`\n]*\bborder-(?!gray|neutral|zinc|slate|stone)[a-z]+-\d{3}\b)|border-top:\s*[2-8]px solid(?!\s+transparent)(?!\s+(var\(--(border|line|rule|divider)|#?(e5|ee|dd|cc|ddd|eee)))/gi, "Coloured top bar on cards — the side stripe rotated (catalog §6)"), filter: notCssTriangle },
  R("B", "decor", "heading-dash", /\b(w-(6|8|10|12|16))\s+h-(0\.5|1|\[[2-4]px\])\b|\bh-(0\.5|1|\[[2-4]px\])\s+w-(6|8|10|12|16)\b|width:\s*(1[6-9]|[2-5]\d)px;\s*height:\s*[2-4]px/gi, "Short accent dash/bar used as heading decoration"),
  // Typography
  R("B", "type", "default-font", /font-family:[^;]*\b(Inter|Poppins|Roboto|Montserrat|Open Sans|Lato|Plus Jakarta Sans)\b|family=(Inter|Poppins|Roboto|Montserrat|Plus\+Jakarta)|next\/font\/google['"][^\n]*\b(Inter|Poppins|Roboto|Montserrat)\b|\b(Inter|Poppins|Roboto|Montserrat)\(\{/g, "Default font — deliberate choice?"),
  R("B", "type", "escape-font", /\b(Space[ +]Grotesk|Geist|Satoshi|Bricolage[ +]Grotesque|Instrument[ +]Serif|Playfair[ +]Display|Fraunces|Cormorant)\b/g, "'Escape' font that is now its own fingerprint — deliberate?"),
  R("B", "type", "eyebrow", /\buppercase\b[^"'`\n]{0,80}\btracking-(wider|widest|\[0\.[2-9])|tracking-(wider|widest)[^"'`\n]{0,80}\buppercase\b/gi, "Tracked ALL-CAPS eyebrow label"),
  R("B", "type", "tracking-tighter", /\btracking-tighter\b/gi, "Crushed tracking used widely — check per size", 4),
  // only in visible markup text (between > and <), so code constants like LEGAL_PAGES are ignored
  R("B", "type", "fake-mono-label", />[^<>{}=;()]*?\b[A-Z]{2,}_[A-Z]{2,}(_[A-Z0-9]+)*\b[^<>{}=;()]*</g, "Fake technical label like USER_METRICS_01 shown to users"),
  R("B", "type", "system-font-only", /font-family:\s*(system-ui|-apple-system|BlinkMacSystemFont|"?Segoe UI"?|Arial|Helvetica|sans-serif)\s*[,;]/gi, "Default system font as the main face — unchosen typography"),
  { ...R("B", "type", "numbered-badges", />\s*(\[\s*)?0[1-9](\s*\])?\s*</g, "Decorative 01/02/03 numbering on cards/sections — real sequence?", 3), aggregate: true, all: true },
  R("B", "type", "tiny-text", /\btext-\[(9|10|11)px\]|font-size:\s*(9|10|11)px/gi, "Very small text — readability"),
  // Motion
  R("A", "motion", "transition-all", /\btransition-all\b|transition:\s*all\b/gi, "transition: all — list properties instead"),
  R("B", "motion", "pulse-bounce", /\banimate-(pulse|bounce|ping)\b/gi, "Pulsing/bouncing/pinging decoration — is it a real live state?"),
  R("B", "motion", "hover-lift", /hover:-translate-y-\d|hover:scale-1(05|10)/gi, "Hover lift/scale on cards"),
  R("B", "motion", "infinite-anim", /animation:[^;]*\binfinite\b|repeat:\s*Infinity/gi, "Infinite animation — meaningful?"),
  // Icons & emoji
  R("B", "icon", "emoji", /[\u{1F680}\u{26A1}\u{2728}\u{1F512}\u{1F4A1}\u{1F525}\u{1F4C8}\u{1F3AF}\u{1F31F}\u{2B50}\u{1F48E}\u{1F6E1}\u{1F389}\u{1F4AA}\u{1F9E0}\u{1F916}]/gu, "Emoji used as icon/decoration"),
  R("B", "icon", "icon-in-tinted-square", /(w|h|size)-1[0-4]\b[^"'`\n]{0,120}\brounded-(lg|xl|2xl)\b[^"'`\n]{0,120}\bbg-[a-z]+-(50|100|500\/10|500\/20)\b/gi, "Icon inside tinted rounded square"),
  // Copy
  R("B", "copy", "buzzwords", /\b(unlock (your|the)|elevate your|supercharge|seamless(ly)?|revolutioni[sz]e|empower(ing)?|next[- ]gen(eration)?|cutting[- ]edge|game[- ]?chang(er|ing)|all[- ]in[- ]one|built for the future|experience the difference|delve|where innovation meets)\b/gi, "Generic marketing buzzword"),
  R("B", "copy", "template-headings", />\s*(Why Choose Us|How It Works|Everything you need|Trusted by (thousands|millions))/gi, "Template section heading"),
  R("A", "copy", "suspicious-metrics", /(\b\d{1,3},?000\+|\b99\.9+%|\b\d+x faster\b|\btrusted by (thousands|millions)\b|\b\d\.\d\/5 (stars|rating)\b)/gi, "Round credibility metric — verify it is real or remove"),
  R("A", "copy", "lorem", /lorem ipsum|John Doe|Jane Doe|Sarah (J|K)\.|Acme (Inc|Corp)/gi, "Placeholder / fake person or company"),
  // Engineering
  { ...R("B", "eng", "important", /!important/g, "!important — style conflicts? (counted per file)", 5), perFile: true, all: true },
  R("B", "eng", "z-9999", /z-index:\s*9{3,}|\bz-\[9{3,}\]/gi, "z-index 9999 — use a scale"),
  R("B", "eng", "overflow-hidden-root", /(html|body)[^{]*\{[^}]*overflow-x:\s*hidden|<(html|body)[^>]*overflow-x:\s*hidden/gi, "overflow-x: hidden on root — masks a real overflow bug? prefer clip + fix cause"),
  R("B", "eng", "h-screen", /\bh-screen\b|(?<![-\w])height:\s*100vh/gi, "100vh / h-screen — mobile browser bars cut it off; use 100dvh / h-dvh (svh for fixed heroes)"),
  { ...R("B", "eng", "arbitrary-z", /\bz-\[\d+\]|z-index:\s*(?!9{3,})\d{3,}\b/gi, "Arbitrary z-index values — define a small z scale (base, dropdown, sticky, overlay, modal, toast)", 3), aggregate: true, all: true },
  R("A", "a11y", "blocked-paste", /onpaste\s*=\s*["']\s*return false|onPaste=\{[^}]*preventDefault|addEventListener\(\s*["']paste["'][^)]*preventDefault/gi, "Paste blocked in an input — breaks password managers and accessibility; remove"),
  R("B", "eng", "w-screen", /\bw-screen\b|width:\s*100vw/gi, "100vw can cause horizontal scroll with scrollbars"),
  R("A", "a11y", "outline-none", /\boutline-none\b(?![^"'`\n]*focus-visible)|outline:\s*(none|0)\s*;?(?![^}]*:focus-visible)/gi, "Focus outline removed — ensure a visible :focus-visible replacement"),
  R("A", "a11y", "img-no-alt", /<img(?![^>]*\balt=)[^>]*>/gi, "<img> without alt"),
  // Raw browser / OS controls (see catalog §21b)
  { ...R("B", "native", "browser-dialog", /(^|[^.\w$])((?:window\.)?(?:alert|confirm|prompt))\s*\(/g, "alert()/confirm()/prompt() — browser modal with the site URL; use a themed <dialog> (controls.md §6)"), code: true, filter: realCall },
  { ...R("B", "native", "title-tooltip", /<(button|a|span|div|svg|i|td|th|label|img)\b(?![^>]*data-(?:bs-)?toggle=["']tooltip)[^>]*\stitle=["'][^"']+["']/gi, "title= tooltips — OS tooltip; consider one custom tooltip helper", 3), aggregate: true, all: true },
];

// Project-wide checks: raw controls present, but nothing in the project styles them.
const projectChecks = [
  { id: "raw-select", uses: /<select\b/i, styled: /appearance:\s*(none|base-select)|\bappearance-none\b|::picker\(select\)|role=["']listbox["']|@radix-ui\/react-select|react-aria|@headlessui/i, styledCS: /<(Listbox|Select|Combobox|Dropdown)\b/,
    note: "Raw <select> found and no select styling or listbox component anywhere — OS-blue dropdown list (catalog §21b)" },
  { id: "raw-file-input", uses: /type=["']file["']/i, styled: /::file-selector-button|::-webkit-file-upload-button|dropzone|onDrop|ondrop|dragover|<label[^>]*for=["'][^"']*file/i,
    note: "Raw file input found and no styled trigger / drop zone — grey 'Choose File' button (catalog §21b)" },
  { id: "raw-checkbox-radio", uses: /type=["'](checkbox|radio)["']/i, styled: /accent-color|appearance:\s*none|\bappearance-none\b|\baccent-[a-z]+-\d{3}\b|role=["']switch["']|@radix-ui\/react-(checkbox|radio|switch)/i,
    note: "Checkboxes/radios with no accent-color or custom styling — OS-blue controls" },
  { id: "unstyled-scrollbars", uses: /overflow(-y|-x)?:\s*(auto|scroll)|\boverflow-(y-)?(auto|scroll)\b/i, styled: /scrollbar-color|scrollbar-width|::-webkit-scrollbar|scrollbar-gutter/i,
    note: "Scrolling panels but no scrollbar styling — thick OS scrollbars inside the UI" },
  { id: "no-focus-visible", uses: /<(button|a|input|select|textarea)\b/i, styled: /:focus-visible|focus-visible:/i,
    note: "Interactive elements but no :focus-visible style anywhere — default or missing focus ring", tier: "A" },
  { id: "default-icon-set", uses: /from\s+["'](lucide-react|lucide-vue-next|lucide-svelte|@heroicons\/react[^"']*)["']|data-lucide=/i, styled: /strokeWidth|stroke-width|absoluteStrokeWidth|LucideProvider|--icon-(stroke|size)/i,
    note: "Lucide/Heroicons used with default stroke everywhere — the stock AI-app icon look; set stroke to match the type (catalog §13)" },
  { id: "faked-italic", uses: /fonts\.googleapis\.com\/css2?\?family=(?![^"'\s]*ital)[^"'\s]+/i, also: /font-style:\s*italic|\bitalic\b|<em\b|<i>/i, styled: /font-synthesis/i,
    note: "Italic used but the web font loads no italic and font-synthesis isn't off — the browser fakes a slanted roman; load the real italic or set font-synthesis: none (design-system §3)" },
  { id: "no-selection-style", uses: /<(p|h1|h2|article)\b/i, styled: /::selection|selection:/i,
    note: "No ::selection style — default blue text highlight (minor craft)" },
];

// ---- filters -------------------------------------------------------------
// CSS triangles (tooltip arrows) use thick borders with transparent sides — not a stripe.
function notCssTriangle(lines, i) {
  let a = i, b = i;
  while (a > 0 && !lines[a].includes("{")) a--;
  while (b < lines.length - 1 && !lines[b].includes("}")) b++;
  const block = lines.slice(a, b + 1).join("\n");
  return !/border-(top|bottom|left|right)\s*:[^;]*\btransparent\b|\bwidth\s*:\s*0\b|\bheight\s*:\s*0\b/i.test(block);
}
// alert/confirm only when it is a real call: not in a comment, not inside a string (except on*="…" handlers).
function realCall(_lines, _i, codeLine, idx) {
  const prefix = codeLine.slice(0, idx + 1);
  if (/\bon\w+\s*=\s*["'][^"']*$/i.test(prefix)) return true;
  const odd = (q) => (prefix.split(q).length - 1) % 2 === 1;
  return !(odd('"') || odd("'") || odd("`"));
}
// Strip comments line by line, carrying block-comment state across lines.
function codeView(lines) {
  let state = null; // "*/", "-->", "#}"
  const ends = { "/*": "*/", "<!--": "-->", "{#": "#}" };
  return lines.map((line) => {
    let out = "", k = 0;
    while (k < line.length) {
      if (state) { const e = line.indexOf(state, k); if (e < 0) { k = line.length; break; } k = e + state.length; state = null; continue; }
      const starts = Object.keys(ends).map((o) => [o, line.indexOf(o, k)]).filter(([, p]) => p >= 0).sort((x, y) => x[1] - y[1]);
      const sl = line.slice(k).search(/(^|[^:"'])\/\//);
      const slAbs = sl < 0 ? -1 : k + sl + (line[k + sl] === "/" ? 0 : 1);
      if (slAbs >= 0 && (!starts.length || slAbs < starts[0][1])) { out += line.slice(k, slAbs); k = line.length; break; }
      if (!starts.length) { out += line.slice(k); break; }
      const [o, p] = starts[0]; out += line.slice(k, p); state = ends[o]; k = p + o.length;
    }
    return out;
  });
}

function walk(p, out) {
  let st; try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) {
      if (SKIP_DIRS.has(name) || name.startsWith(".")) continue;
      walk(join(p, name), out);
    }
  } else if (EXT.has(extname(p).toLowerCase()) && st.size < 1_500_000 && !/\.min\./.test(p)) {
    out.push(p);
  }
}

const files = [];
walk(target, files);
const skippedTests = includeTests ? 0 : files.filter((f) => TEST_PATH.test(relative(target, f))).length;
if (!includeTests) for (let i = files.length - 1; i >= 0; i--) if (TEST_PATH.test(relative(target, files[i]))) files.splice(i, 1);
if (!files.length) { console.error(`No scannable files under ${target}`); process.exit(2); }

const results = rules.map((r) => ({ ...r, hits: [] }));
for (const f of files) {
  const lines = readFileSync(f, "utf8").split(/\r?\n/);
  const code = codeView(lines);
  lines.forEach((line, i) => {
    if (line.length > 2000) return; // skip minified/blob lines
    for (const r of results) {
      const text = r.code ? code[i] : line;
      r.re.lastIndex = 0;
      let m;
      while ((m = r.re.exec(text))) {
        if (!r.filter || r.filter(lines, i, text, m.index)) {
          r.hits.push({ file: relative(process.cwd(), f), line: i + 1, match: (r.code ? m[0].replace(/^[^\w]+/, "") : m[0]).trim().slice(0, 80), lines: lines.length });
          if (!r.all) break;
        }
        if (!r.re.global) break;
      }
    }
  });
}

const corpus = files.map((f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } }).join("\n");
for (const c of projectChecks) {
  if (c.uses.test(corpus) && (!c.also || c.also.test(corpus)) && !c.styled.test(corpus) && !(c.styledCS && c.styledCS.test(corpus))) {
    results.push({ tier: c.tier ?? "B", cat: "native", id: c.id, note: c.note, re: null, hits: [{ file: "(project-wide)", line: 0, match: "no styling found" }] });
  }
}

// A global :focus-visible ring (e.g. `*:focus-visible {…}` or `:where(a,button):focus-visible`) covers outline-none resets.
const globalFocus = /(^|[},;\s])(\*|html|body|:root|:where\([^)]*\)|:is\([^)]*\))?\s*:focus-visible\s*[,{]/m.test(corpus) || /\*:focus-visible:|\[\&_\*\]:focus-visible/.test(corpus);
for (const r of results) if (r.id === "outline-none" && r.hits.length && globalFocus) { r.tier = "B"; r.note = "Outline removed, but a global :focus-visible ring exists — just confirm these elements still show it"; }

// ---- framework apps: Bootstrap / DataTables make !important and title= common — lower severity
const framework = /bootstrap[\w.-]*\.(css|js)\b|cdn[^"']*bootstrap|\bdataTables?\b|datatables[\w.-]*\.(css|js)/i.test(corpus);
for (const r of results) {
  if (r.perFile && r.hits.length) {
    const by = {};
    for (const h of r.hits) (by[h.file] ??= { n: 0, lines: h.lines, line: h.line }).n++;
    r.hits = Object.entries(by)
      .filter(([, v]) => !framework || (v.n >= 10 && v.n / Math.max(v.lines, 1) >= 1 / 15))
      .sort((a, b) => b[1].n - a[1].n)
      .map(([file, v]) => ({ file, line: v.line, match: `${v.n} in this file`, count: v.n }));
    r.min = framework ? 1 : r.min;
    if (framework) { r.tier = "N"; r.note = "!important dense in these files (Bootstrap/DataTables app: expected elsewhere) — reduce at source when you touch them"; }
  }
  if (r.aggregate && r.hits.length) {
    const by = {};
    for (const h of r.hits) by[h.file] = (by[h.file] || 0) + 1;
    const top = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f, n]) => `${f} (${n})`).join(", ");
    const n = r.hits.length;
    r.hits = [{ file: "(project-wide)", line: 0, match: `${n} in ${Object.keys(by).length} file(s); top: ${top}`, count: n }];
    r.count = n;
    if (framework) r.tier = "N";
  }
}

// ---- palettes defined in tokens: resolve custom properties and classify each colour
const styleFiles = files.filter((f) => /\.(css|scss|sass|less|html|vue|svelte|astro)$/i.test(f)).map((f) => [relative(process.cwd(), f), readFileSync(f, "utf8")]);
const tokens = collectTokens(styleFiles);
const tokenHits = [];
let hasDark = false, gold = [];
const decls = styleFiles.flatMap(([file, text]) => { const own = collectTokens([[file, text]]); return [...own].map(([name, t]) => [name, t, own]); });
for (const [name, t, own] of decls) {
  const rgb = parseColor(resolveToken(own, name, 0, tokens));
  if (!rgb) continue;
  const fam = family(rgb);
  if (toHsl(rgb).l <= 8) hasDark = true;
  if (fam === "gold") gold.push([name, t]);
  if (fam && fam !== "gold") tokenHits.push({ file: t.file, line: t.line, match: `${name}: ${toHex(rgb)} → ${fam}` });
}
if (hasDark) for (const [name, t] of gold) tokenHits.push({ file: t.file, line: t.line, match: `${name} → gold on a near-black base (black-and-gold "luxury" reflex)` });
if (tokenHits.length) results.push({ tier: "B", cat: "color", id: "token-palette-reflex", note: "Palette tokens fall in a reflex family (incl. cousins like 'ledger beige'); run `slop-scan.mjs palette <css>`", re: null, min: 1, hits: tokenHits });

// ---- a deliberate system font is fine when DESIGN.md says why
const designMd = [resolve(target), dirname(resolve(target)), process.cwd()].map((d) => join(statSync(d).isDirectory() ? d : dirname(d), "DESIGN.md")).find((p) => existsSync(p));
const typeLine = designMd ? (readFileSync(designMd, "utf8").match(/^\W*type\W*:\s*(.+)$/im) || [])[1] : null;
const systemFontOk = typeLine && /segoe|system-ui|-apple-system|san francisco|sf pro|helvetica|arial|system/i.test(typeLine) && typeLine.replace(/[^a-z]/gi, "").length > 30;
if (systemFontOk) for (const r of results) if (r.id === "system-font-only") { r.hits = []; r.accepted = true; }

const suppressed = [];
for (const r of results) if (!strict && r.hits.length && (r.count ?? r.hits.reduce((n, h) => n + (h.count ?? 1), 0)) < r.min) { suppressed.push(`${r.id} (${r.hits.length})`); r.hits = []; }
const found = results.filter((r) => r.hits.length);
if (asJson) {
  console.log(JSON.stringify({ filesScanned: files.length, framework, findings: found.map(({ re, filter, ...r }) => r) }, null, 2));
} else {
  console.log(`slop-scan: ${files.length} files scanned` + (skippedTests ? `, ${skippedTests} test/fixture/story files skipped (--include-tests to scan them)` : "") + "\n");
  if (framework) console.log("Framework app detected (Bootstrap/DataTables): !important and title= tooltips are reported as notes, by file density.\n");
  if (systemFontOk) console.log(`System font accepted — DESIGN.md gives a reason: "${typeLine.slice(0, 90)}"\n`);
  if (!found.length) console.log("No signals found. Still review visually — this scanner sees source, not design.");
  const total = found.reduce((n, r) => n + r.hits.reduce((k, h) => k + (h.count ?? 1), 0), 0);
  const summary = forceSummary || (!full && total > 150);
  const TIERS = { A: "== TIER A — must fix ==", B: "== TIER B — remove or justify ==", N: "== NOTES — expected in framework apps; reduce at source when you touch these files ==" };
  if (summary) {
    console.log(`${total} signals — summary mode${forceSummary ? "" : " (big result)"}. Fix by rule, starting with Tier A; --full lists every line.\n`);
    for (const tier of ["A", "B", "N"]) {
      const cnt = (r) => r.hits.reduce((k, h) => k + (h.count ?? 1), 0);
      const group = found.filter((r) => r.tier === tier).sort((x, y) => cnt(y) - cnt(x));
      if (!group.length) continue;
      console.log(TIERS[tier]);
      for (const r of group) {
        const byFile = {};
        for (const h of r.hits) byFile[h.file] = (byFile[h.file] || 0) + (h.count ?? 1);
        const top = r.aggregate ? r.hits[0].match.replace(/^.*top: /, "") : Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f, n]) => `${f} (${n})`).join(", ");
        console.log(`  ${String(cnt(r)).padStart(5)}  ${r.id} — ${r.note}\n         top: ${top}`);
      }
      console.log("");
    }
  }
  if (!summary) for (const tier of ["A", "B", "N"]) {
    const group = found.filter((r) => r.tier === tier);
    if (!group.length) continue;
    console.log(TIERS[tier]);
    for (const r of group) {
      console.log(`\n[${r.cat}] ${r.id} — ${r.note} (${r.hits.reduce((k, h) => k + (h.count ?? 1), 0)})`);
      for (const h of r.hits.slice(0, maxPerRule)) console.log(h.line ? `  ${h.file}:${h.line}  ${h.match}` : `  ${h.file}`);
      if (r.hits.length > maxPerRule) console.log(`  … ${r.hits.length - maxPerRule} more`);
    }
    console.log("");
  }
  const sum = (t) => found.filter((r) => r.tier === t).reduce((n, r) => n + r.hits.reduce((k, h) => k + (h.count ?? 1), 0), 0);
  console.log(`Summary: ${sum("A")} Tier A signal(s), ${sum("B")} Tier B signal(s)` + (sum("N") ? `, ${sum("N")} framework note(s)` : "") + ". Signals are prompts for review, not verdicts.");
  if (suppressed.length) console.log(`Low-volume signals hidden: ${suppressed.join(", ")} (--strict to show).`);
}
process.exit(found.some((r) => r.tier === "A") ? 1 : 0);
