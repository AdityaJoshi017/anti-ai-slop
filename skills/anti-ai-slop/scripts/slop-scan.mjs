#!/usr/bin/env node
// slop-scan — fast source scan for "AI slop" design signals.
// Usage: node slop-scan.mjs <dir-or-file> [--json] [--max=20]
// No dependencies. Node >= 18.
// Hits are SIGNALS to review, not automatic errors. Tier A hits need fixing;
// Tier B hits need removal or a written justification.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const args = process.argv.slice(2);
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
  R("B", "shape", "side-stripe", /\bborder-l-4\b|border-left:\s*[3-6]px solid/gi, "Colored side-stripe on content card"),
  // Typography
  R("B", "type", "default-font", /font-family:[^;]*\b(Inter|Poppins|Roboto|Montserrat|Open Sans|Lato|Plus Jakarta Sans)\b|family=(Inter|Poppins|Roboto|Montserrat|Plus\+Jakarta)|next\/font\/google['"][^\n]*\b(Inter|Poppins|Roboto|Montserrat)\b|\b(Inter|Poppins|Roboto|Montserrat)\(\{/g, "Default font — deliberate choice?"),
  R("B", "type", "escape-font", /\b(Space[ +]Grotesk|Geist|Satoshi|Bricolage[ +]Grotesque|Instrument[ +]Serif|Playfair[ +]Display|Fraunces|Cormorant)\b/g, "'Escape' font that is now its own fingerprint — deliberate?"),
  R("B", "type", "eyebrow", /\buppercase\b[^"'`\n]{0,80}\btracking-(wider|widest|\[0\.[2-9])|tracking-(wider|widest)[^"'`\n]{0,80}\buppercase\b/gi, "Tracked ALL-CAPS eyebrow label"),
  R("B", "type", "tracking-tighter", /\btracking-tighter\b/gi, "Crushed tracking used widely — check per size", 4),
  // only in visible markup text (between > and <), so code constants like LEGAL_PAGES are ignored
  R("B", "type", "fake-mono-label", />[^<>{}=;()]*?\b[A-Z]{2,}_[A-Z]{2,}(_[A-Z0-9]+)*\b[^<>{}=;()]*</g, "Fake technical label like USER_METRICS_01 shown to users"),
  R("B", "type", "system-font-only", /font-family:\s*(system-ui|-apple-system|BlinkMacSystemFont|"?Segoe UI"?|Arial|Helvetica|sans-serif)\s*[,;]/gi, "Default system font as the main face — unchosen typography"),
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
  R("B", "eng", "important", /!important/g, "!important used widely — style conflicts?", 5),
  R("B", "eng", "z-9999", /z-index:\s*9{3,}|\bz-\[9{3,}\]/gi, "z-index 9999 — use a scale"),
  R("B", "eng", "overflow-hidden-root", /(html|body)[^{]*\{[^}]*overflow-x:\s*hidden|<(html|body)[^>]*overflow-x:\s*hidden/gi, "overflow-x: hidden on root — masks a real overflow bug? prefer clip + fix cause"),
  R("B", "eng", "w-screen", /\bw-screen\b|width:\s*100vw/gi, "100vw can cause horizontal scroll with scrollbars"),
  R("A", "a11y", "outline-none", /\boutline-none\b(?![^"'`\n]*focus-visible)|outline:\s*(none|0)\s*;?(?![^}]*:focus-visible)/gi, "Focus outline removed — ensure a visible :focus-visible replacement"),
  R("A", "a11y", "img-no-alt", /<img(?![^>]*\balt=)[^>]*>/gi, "<img> without alt"),
  // Raw browser / OS controls (see catalog §21b)
  R("B", "native", "browser-dialog", /\b(window\.)?(alert|confirm|prompt)\(\s*["'`]/g, "alert()/confirm()/prompt() — browser modal with the site URL; use a themed <dialog>"),
  R("B", "native", "title-tooltip", /<(button|a|span|div|svg|i)\b[^>]*\stitle=["'][^"']+["']/gi, "title= tooltips — OS tooltip; use a visible label or a custom tooltip", 3),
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
  { id: "no-selection-style", uses: /<(p|h1|h2|article)\b/i, styled: /::selection|selection:/i,
    note: "No ::selection style — default blue text highlight (minor craft)" },
];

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
  lines.forEach((line, i) => {
    if (line.length > 2000) return; // skip minified/blob lines
    for (const r of results) {
      r.re.lastIndex = 0;
      const m = r.re.exec(line);
      if (m) r.hits.push({ file: relative(process.cwd(), f), line: i + 1, match: m[0].slice(0, 80) });
    }
  });
}

const corpus = files.map((f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } }).join("\n");
for (const c of projectChecks) {
  if (c.uses.test(corpus) && !c.styled.test(corpus) && !(c.styledCS && c.styledCS.test(corpus))) {
    results.push({ tier: c.tier ?? "B", cat: "native", id: c.id, note: c.note, re: null, hits: [{ file: "(project-wide)", line: 0, match: "no styling found" }] });
  }
}

// A global :focus-visible ring (e.g. `*:focus-visible {…}` or `:where(a,button):focus-visible`) covers outline-none resets.
const globalFocus = /(^|[},;\s])(\*|html|body|:root|:where\([^)]*\)|:is\([^)]*\))?\s*:focus-visible\s*[,{]/m.test(corpus) || /\*:focus-visible:|\[\&_\*\]:focus-visible/.test(corpus);
for (const r of results) if (r.id === "outline-none" && r.hits.length && globalFocus) { r.tier = "B"; r.note = "Outline removed, but a global :focus-visible ring exists — just confirm these elements still show it"; }

const suppressed = [];
for (const r of results) if (!strict && r.hits.length && r.hits.length < r.min) { suppressed.push(`${r.id} (${r.hits.length})`); r.hits = []; }
const found = results.filter((r) => r.hits.length);
if (asJson) {
  console.log(JSON.stringify({ filesScanned: files.length, findings: found.map(({ re, ...r }) => r) }, null, 2));
} else {
  console.log(`slop-scan: ${files.length} files scanned` + (skippedTests ? `, ${skippedTests} test/fixture/story files skipped (--include-tests to scan them)` : "") + "\n");
  if (!found.length) console.log("No signals found. Still review visually — this scanner sees source, not design.");
  const total = found.reduce((n, r) => n + r.hits.length, 0);
  const summary = !full && total > 150;
  if (summary) {
    console.log(`Big result (${total} signals) — summary mode. Fix by rule, starting with Tier A; --full lists every line.\n`);
    for (const tier of ["A", "B"]) {
      const group = found.filter((r) => r.tier === tier).sort((x, y) => y.hits.length - x.hits.length);
      if (!group.length) continue;
      console.log(tier === "A" ? "== TIER A — must fix ==" : "== TIER B — remove or justify ==");
      for (const r of group) {
        const byFile = {};
        for (const h of r.hits) byFile[h.file] = (byFile[h.file] || 0) + 1;
        const top = Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([f, n]) => `${f} (${n})`).join(", ");
        console.log(`  ${String(r.hits.length).padStart(5)}  ${r.id} — ${r.note}\n         top: ${top}`);
      }
      console.log("");
    }
  }
  if (!summary) for (const tier of ["A", "B"]) {
    const group = found.filter((r) => r.tier === tier);
    if (!group.length) continue;
    console.log(tier === "A" ? "== TIER A — must fix ==" : "== TIER B — remove or justify ==");
    for (const r of group) {
      console.log(`\n[${r.cat}] ${r.id} — ${r.note} (${r.hits.length})`);
      for (const h of r.hits.slice(0, maxPerRule)) console.log(h.line ? `  ${h.file}:${h.line}  ${h.match}` : `  ${h.file}`);
      if (r.hits.length > maxPerRule) console.log(`  … ${r.hits.length - maxPerRule} more`);
    }
    console.log("");
  }
  const a = found.filter((r) => r.tier === "A").reduce((n, r) => n + r.hits.length, 0);
  const b = found.filter((r) => r.tier === "B").reduce((n, r) => n + r.hits.length, 0);
  console.log(`Summary: ${a} Tier A signal(s), ${b} Tier B signal(s). Signals are prompts for review, not verdicts.`);
  if (suppressed.length) console.log(`Low-volume signals hidden: ${suppressed.join(", ")} (--strict to show).`);
}
process.exit(found.some((r) => r.tier === "A") ? 1 : 0);
