// palette-check — `node slop-scan.mjs palette <css-file>`
// Prints every colour token with its contrast against the paper/panel colours (AA pass/fail),
// flags tokens in a reflex family, and flags a palette where every non-accent colour is near-grey ("dull").

import { readFileSync } from "node:fs";
import { parseColor, toHsl, toHex, contrast, family, collectTokens, resolveToken } from "./color-utils.mjs";

const ACCENT = /accent|primary|brand|link|danger|error|success|warning|info|positive|negative|buy|sell|highlight/i;
const UI = /border|line|divider|outline|ring|stroke/i;
const SURFACE = /paper|canvas|background|^--bg|--bg-|page|base|panel|surface|card|raised|overlay|sunken/i;

export async function run(argv) {
  const file = argv.find((a) => !a.startsWith("--"));
  if (!file) { console.error("Usage: node slop-scan.mjs palette <css-file>"); process.exit(2); }
  const tokens = collectTokens([[file, readFileSync(file, "utf8")]]);
  const colours = [...tokens.keys()].map((name) => ({ name, rgb: parseColor(resolveToken(tokens, name)) })).filter((t) => t.rgb);
  if (!colours.length) { console.log(`No colour tokens (--custom-properties) found in ${file}.`); return; }

  const light = (t) => toHsl(t.rgb).l;
  const named = (re) => colours.filter((t) => re.test(t.name));
  const paper = [...(named(/paper|canvas|background|^--bg$|--bg-|page|base/).length ? named(/paper|canvas|background|^--bg$|--bg-|page|base/) : colours)].sort((a, b) => light(b) - light(a))[0];
  const panel = named(/panel|surface|card|raised/).find((t) => t !== paper);

  console.log(`Palette check: ${file}\nPaper: ${paper.name} ${toHex(paper.rgb)}` + (panel ? `   Panel: ${panel.name} ${toHex(panel.rgb)}` : "") + "\n");
  console.log("token".padEnd(22) + "value".padEnd(10) + "vs paper".padEnd(18) + (panel ? "vs panel".padEnd(18) : "") + "family");
  for (const t of colours) {
    if (t === paper) continue;
    const need = UI.test(t.name) ? 3 : 4.5;
    const cell = (bg) => { const c = contrast(t.rgb, bg.rgb); return (SURFACE.test(t.name) ? `${c.toFixed(2)} surface` : `${c.toFixed(2)} ${c >= need ? "pass" : "FAIL"}${need === 3 ? " (3:1)" : ""}`).padEnd(18); };
    const fam = family(t.rgb);
    console.log(t.name.padEnd(22) + toHex(t.rgb).padEnd(10) + cell(paper) + (panel ? (t === panel ? "—".padEnd(18) : cell(panel)) : "") + (fam ? "⚠ " + fam : ""));
  }
  const pFam = family(paper.rgb);
  if (pFam) console.log(`\n⚠ Paper ${paper.name} is in the ${pFam}. Say in one sentence why this is not the reflex, or change it.`);

  const neutrals = colours.filter((t) => !ACCENT.test(t.name));
  const maxSat = Math.max(...neutrals.map((t) => toHsl(t.rgb).s));
  if (neutrals.length >= 3 && maxSat < 8) {
    console.log(`\n⚠ Low chroma everywhere: every non-accent colour has saturation under 8% (max ${maxSat.toFixed(1)}%). This reads as dull/grey-on-grey. Tint neutrals toward the brand hue or the product's material, and let the accent carry real colour.`);
  }
  console.log("\nAA: text needs 4.5:1 (3:1 for large text and UI borders). Contrast against translucent backgrounds must be checked on the composited colour.");
}
