# Changelog

## 1.12.0
- Laptop fit at 100% zoom: size for scaled Windows laptops (about 1280×720 to 1536×864), height-aware type and padding, and a required first-screen check at 1280×720 and 1536×864 (elevate-ui SKILL.md + visual-qa.md, anti-ai-slop craft-checklist.md).

## 1.11.0
- elevate-ui `direction.md`: content-driven colour (the screen takes its colour from the film, album, product or kit in focus, with contrast, cross-fade and fallback rules).
- elevate-ui `motion-system.md`: smooth on slow devices (preload the next item, fade images in once loaded, promote only what slides, check fps with CPU throttling).

## 1.10.1
- elevate-ui `visual-qa.md`: check every page in both themes, and do one throttled reload to catch loading flashes (old default colours, unstyled content, font swap jumps).

## 1.10.0
- **Odometer digit roll** (`details.md`): each digit spins on its own reel with motion blur and lands left to right, units stay still; browser-tested CSS + JS, reduced-motion and screen-reader safe. For one-time reveals only.
- **Result screen** recipe (`ux-craft.md` §5c): instant result, one hero number, dimmed units, earned badges only, one explaining chart, quiet next actions. Plus a "completion slop" entry in the catalog.
- **Focus mode** (`ux-craft.md` §5b): chrome fades while the main task runs; one tiny live readout; plain "press any key to continue".
- **Dimmed units** rule for every number with a unit.
- **Product object extras** (`visual-richness.md` D0): ask the user first, visitor toggle with remembered choice, sound off by default, auto-off for reduced motion, one per site.

## 1.9.0
- **Direction specimens:** new elevate-ui `scripts/specimen.mjs` renders the current site and 2–3 directions side by side with the project's real headline, copy, prices and buttons, real web fonts, live hover/press/focus and a per-panel contrast check, so the user picks a direction by sight. Used in elevate-ui Step 2 (Redesign, Reinvent, new palettes) and in anti-ai-slop's REDESIGN approval step.
- **Generative art and parallax** are opt-in, like liquid glass, with rules for doing them well when asked (`visual-richness.md` E2).
- **Small SVG icon animations** (check draw, menu ↔ close, chevron) in `details.md`.
- **Component before/after captures** in `visual-qa.md`.

## 1.8.0
**Type:** tracking scaled by size (−0.005em at 24px → −0.025em at 96px, never past −0.04em), one scale on one ratio, hierarchy from weight and colour, real italics only (`font-synthesis: none`), fonts chosen from three feeling words, plus a short list of free faces with character.
**Motion rulebook** (elevate-ui `motion-system.md` §5b): values picked by use, appear/disappear and asymmetry rules, dense-UI hover, press limits, fill-then-mark for selection controls, spinner 300ms delay / 500ms minimum, list and toast rules, `inert` on closed panels, blur ≤ 8px, a "never animate" list, and a 10%-speed check.
**Component patterns** (`details.md`): save button that doesn't jump, copy button, numbers that change width, icon stroke by text weight, larger hit areas, row actions, long text in tight spaces.
**Consistency:** a 7-line checkpoint before each component, one depth strategy per product, and a Decisions log in DESIGN.md that later sessions follow.
**Scanner:** new `h-screen`/`100vh`, `arbitrary-z`, `blocked-paste` (Tier A) and `faked-italic` checks, with fixtures (23 checks).

## 1.7.3
- elevate-ui `details.md`: icon-swap cross-fade and a "finishing touches" list (nested radius formula, shadow-as-border, image edge, icon-side padding, outline/filled icon states, staggered first-load entrances, smaller exits, scroller peek and edge fade, solid modal backdrop, brand colour on actions only).

## 1.7.2
- New slop signals (catalog + scanner): coloured top bar on cards, short accent dash before headings, decorative 01/02/03 badges. Before→After fix for the "three principle cards" section.

## 1.7.1
- elevate-ui `ux-craft.md`: for tools, the task (search, compare, calculate) is the hero.

## 1.7.0
**anti-ai-slop**
- Scanner understands framework apps: on Bootstrap/DataTables projects, `!important` is counted per file and reported only where it is dense, and `title=` tooltips become one "consider a custom tooltip helper" line. Both are notes, not Tier B.
- `title=` on elements using `data-toggle`/`data-bs-toggle="tooltip"` is no longer flagged.
- `side-stripe` ignores CSS triangles (tooltip arrows with transparent borders).
- `alert()`/`confirm()`/`prompt()` are counted only as real calls: not in comments (`//`, `/* */`, `<!-- -->`, `{# #}`) or plain strings; `on*="…"` handlers still count.
- `--summary` flag: one line per rule with counts and the top 3 files.
- Palettes defined in CSS custom properties are resolved and checked for reflex families (cream/beige incl. "ledger beige", terracotta, gold on black, indigo).
- New `palette` subcommand: token contrast vs paper/panel (AA), reflex families, "low chroma everywhere" (dull) warning.
- System fonts are accepted when DESIGN.md has a `Type:` line with a reason.
- New `scripts/inventory.mjs`: before/after diff of every interactive control (files, directories or `--git <ref>`), reports missing, renamed, rewired, identity-changed, reordered and moved controls; Django/Jinja-aware.
- New `scripts/test-fixtures.mjs` and `scripts/fixtures/` covering every scanner change.
- SKILL: required **Direction check** before building more than one screen (palette check, swatch strip + one real screen, reflex-cousin sentence, user approval).
- SKILL: **Layout-lock** mode, default for REDESIGN of signed-in apps with existing users, enforced with the inventory diff.
- SKILL: a separate reviewer with a fixed prompt is required; without it the verdict can't be SHIP.
- New `references/rollout.md`: splitting big redesigns across helpers, with a brief template and hand-off checks.
- `controls.md`: promise-based `uiAlert`/`uiConfirm` that works inside Bootstrap 5 modals, conversion rules for `alert`, `if (!confirm()) return`, `onsubmit="return confirm()"` and links; one tooltip helper for apps with hundreds of `title=` hints.
- `design-direction.md`: reflexes and their cousins table.

**elevate-ui**
- New `references/details.md`: rules, timing table and browser-tested CSS recipes for buttons, links, nav items, rows, chips and press feedback, plus what to avoid. New "Details pass" in Step 8.
- Stronger no-native rule: no `alert/confirm/prompt`, no `title=` tooltips.

## 1.6.0
- elevate-ui **Reinvent** scope: an unrecognisable redesign with 2–3 direction options and a "same website?" test.
- Vercel Web Interface Guidelines details added to `controls.md`; copied component-library effects listed as slop.

## 1.5.0
- elevate-ui: Elevate vs Redesign scope, existing-brand discovery with swatch approval, structure audit for large apps, Operate rubric, chart and figure rules, required QA evidence, click tests, baseline and Undo, production-database safety.
- Scanner summary mode for big repos.

## 1.4.0
- Default Lucide/Heroicons icons as a slop signal; look at real products in the category before choosing a direction; drift check.

## 1.3.0
- Neo-brutalism as an escape cliché, screenshot widths sized to the job, no duplicate work between the skills, focus-ring-aware scanner, Tailwind v4 notes.

## 1.2.0
- Quick path for small jobs, app/dashboard track, sign-in before screenshots, stop-and-ask on placeholders, quieter scanner.

## 1.1.0
- New elevate-ui skill; anti-ai-slop gains DE-SLOP mode and themed replacements for raw OS controls.

## 1.0.0
- First release of anti-ai-slop.
