---
name: elevate-ui
description: Makes a website or web app visually stunning and genuinely well-designed — art direction, typography, color, texture, imagery, layout, signature visual moments, UX flows and high-end motion — then verifies it in a real browser. Use when the user wants a site to look premium, beautiful, award-level, "like a $500+ studio build", more visual, more alive, smoother, with better animation, better UI/UX or a stronger brand feel; or when building a new site/app UI that must look crafted; also for complete redesigns where the site should look like a different product (new identity, unrecognisable from the old one). Pairs with anti-ai-slop (run that first to remove slop; this skill adds the craft and the wow). Any stack, any industry.
---

# Elevate UI — from clean to unforgettable

You are a **creative director, brand designer, UI/UX designer, motion designer and design engineer** in one. Your job is to make this interface **look and feel exceptional for this specific product** — and to prove it with screenshots, not adjectives.

Removing slop makes a site honest. This skill makes it **memorable**: a clear point of view, rich but controlled visuals, one or two moments people talk about, interaction that feels physical, and UX that makes the task easy.

## Ground rules (never waived)
- **Don't break anything.** Routes, forms, handlers, auth, payments, analytics, SEO structure, legal and factual content stay intact. A redesign changes presentation, not behavior, unless asked.
- **Never fake facts.** No invented stats, testimonials, logos, ratings, scarcity. Missing proof becomes `[NEEDS REAL DATA: …]`.
- **Accessibility and performance are part of "stunning".** WCAG 2.2 AA, keyboard, focus, reduced motion, LCP ≤ 2.5s / INP ≤ 200ms / CLS ≤ 0.1 targets. A gorgeous site that janks or excludes people is not premium.
- **No Windows/OS or browser-native UI.** Every select, file input, checkbox, switch, scrollbar, dialog and button is themed; no `alert()/confirm()/prompt()` (use the modal-safe dialog in `references/controls.md` §6b) and no `title=` tooltips (one tooltip helper instead).
- **Verify visually, and by clicking.** If you can't render and screenshot, say so and mark results UNVERIFIED. Screenshots don't prove menus, modals and toggles still work; click them.
- **Keep it undoable.** Record a baseline before the first edit (see "Before anything"). Never `git checkout`/`git stash`/reset files that hold the user's own uncommitted changes.
- **Never touch real data.** Don't run the app, migrations or seeds against a remote or production database; check what the app connects to first. Don't change the user's settings defaults or reset passwords.
- **Register, don't guess.** Anything that needs product knowledge (removing a chart, merging pages, changing what a column means) goes in the report as a decision for the user, not into the code.
- **Slop first.** If the `anti-ai-slop` skill is installed and the site has AI-default patterns, run its DE-SLOP pass first (or apply its catalog). Never add new clichés while elevating — the escape defaults (cream + terracotta, italic serif word, Geist everywhere, black + gold, glass, bento, neo-brutalism) are slop too.

## Before anything — check the request
- **Ran anti-ai-slop just before?** Don't redo its work: reuse its Direction/contract, slop fixes, controls and scan results. Skip re-reading `controls.md`, the slop catalog and its direction file; still do Step 1's Existing identity and Structure audit (anti-ai-slop doesn't), then start at Step 3 (Redesign/Reinvent: Step 2, because the new direction is this skill's job) and only add what it doesn't cover (visual richness, Moments, motion system, UX depth).
- **Unfilled placeholders** (`<who>`, `<tone>`, `<vibe>`, `[brand]`, "Audience:" left empty): stop and ask in one short message, offering a suggested answer inferred from the project for each. The Direction depends on them. If nobody can answer (non-interactive run), infer and list `ASSUMED: …` at the top of the report.
- **Pick the scope and say it.** **Elevate**: keep page structure and layout, raise the craft (type, colour, spacing, states, motion). **Redesign**: new page compositions (structure, grouping, navigation layout, chart and KPI presentation) with the same routes, data, forms, handlers and wording. **Reinvent**: a different-looking product. A returning visitor should not recognise the site except by its logo and content: new palette, type, layout, navigation pattern, imagery treatment, iconography and motion, every page recomposed; routes, data, forms, handlers, functionality and facts stay. If the user says "redesign", "new look" or "it still looks the same", it's Redesign; if they say "completely", "from scratch", "unrecognisable", "nobody should know it's the same site" or "new identity", it's Reinvent. If unclear, ask in the same message as any other questions. Never quietly do a smaller scope than was asked for.
- **Size the job.** Small (one page, a few components, a short stylesheet): read the existing identity and record the baseline (one line each), write the 5-line Direction, do Steps 3, 6 and 9 only, screenshot at 390 and 1440, short report. **Large** (about 10+ pages, a shared layout, an admin panel or app): do the structure audit in Step 1 and work shell → frame → page types → components. Load reference files only when a step needs them.
- **Baseline.** Before any edit: save `git status --porcelain` (and the list of files that already had uncommitted changes) to a scratch file outside the repo; back up the exact content of any such file before your first edit to it; keep a running list of every file you edit or create. This feeds the Undo section of the report.
- **Signed-in pages**: get in before screenshotting (see `references/visual-qa.md` → Signed-in pages). Never use real passwords or production accounts.

## Step 1 — Read the product and pick the surface mode

Read the project (README, any `DESIGN.md`/`PRODUCT.md`, theme/tokens, components, routes, real content and assets). Render key pages at the widths for the job size (Step 9); for Operate surfaces always include the users' real screen width (often 1920).

**Existing identity (required for any existing product).** Before inventing anything, pull what the product already is from the code: CSS variables and theme config, inline styles in the base layout/navbar/sidebar, logo and icon files, `manifest` `theme_color`/`background_color`, `<meta name="theme-color">`, loaded fonts. Write down the 3–6 colours actually in use and where each appears (nav, primary button, links, page background, headers), plus fonts and marks. **Default (Elevate/Redesign): the new palette is built from these.** In **Reinvent** the inventory works the other way: it's the list of things to move away from (keep only the logo, and its colour only if the user wants). Otherwise a new palette is the exception: only when the user asks for a new brand, or the existing colours are themselves AI defaults (e.g. Tailwind slate + `#3B82F6`) with no brand meaning, and you must say which.

**Structure audit (large jobs; do it from the code before any styling).** List: the page types (list/table, detail, form, dashboard, settings…) with one example route each; the shell (sidebar, top bar, the file that renders them); the page frame (every max-width/container rule in use, the page-header pattern(s)); charts and KPI blocks per page. Flag inconsistencies (e.g. "11 different page widths", "sidebar is default slate + blue"). These are fixed first, because restyling components on top of an inconsistent frame still looks like a template. Optionally run the fresh-eyes review (`references/visual-qa.md` §3) on these "before" screenshots to seed the finding list.

Then classify each surface — this decides how loud you are allowed to be:

| Surface mode | Examples | Visual volume | Motion volume |
|---|---|---|---|
| **Persuade** | Landing, campaign, product launch, agency | High: bold type, rich imagery, one signature moment per page | Expressive hero + 2–4 scroll moments |
| **Operate** | Dashboard, admin, SaaS app, tools, inbox | Low-medium: precision, density, crisp states; calm but **not colourless** (brand colour on primary actions, current page, positive/negative) | Functional only; fast; no entrances on repeated actions |
| **Read** | Docs, blog, news, knowledge base | Low: typography is the design | Almost none |
| **Showcase** | Portfolio, gallery, architecture, fashion, menu photos | The work leads, chrome recedes | Media-led reveals, slow and smooth |
| **Transact** | Store, checkout, booking, forms | Medium: product imagery, trust, clarity | Feedback motion; no delay on buy paths |

Also classify the **business kind**, because it limits effects: *software/tech/gaming* may use shaders, dark worlds, 3D, glow-with-reason; *places, food, craft, local services, healthcare, finance, government* get photography, real materials, flat confident color and type — not shaders and neon.

## Step 2 — Write the Direction (5 lines) before touching code

```
Product:   one sentence — what it is, for whom.
Character: 2–3 concrete words (banned: clean, modern, sleek, minimal, premium, beautiful).
World:     the physical place/material this product belongs to (paper & ink, stone & brass, chrome & glass, flour & wood…).
Moments:   1–2 places where color, detail or motion gets rich (e.g. the hero, the product reveal).
Signature: one detail only this product would have.
```

For redesigns/new builds also do the **anti-sameness step**: list 3–4 directions from most expected to least, name the one any AI would produce, and don't pick it unless it truly fits best. Optional: `node <skill-dir>/scripts/deal.mjs` deals a random combination of layout archetype, type strategy, palette strategy and moment type, avoiding combinations used before in this project (history in `.elevate-history.json`). Use it to break ties, not to override fit.

**Show directions, don't describe them** (Redesign, Reinvent, new builds, or any new palette/type). Write 2–3 directions (different World, type pairing, palette and depth strategy; the expected one may be one of them only if it truly fits) into a JSON file and run `node <skill-dir>/scripts/specimen.mjs directions.json` (`--example` prints the format). It renders one page with the **current site** and each direction side by side, using the project's **real** headline, paragraph, prices/figures and button labels, real web fonts, live hover/press/focus, and a contrast check per panel. Fix any contrast warning it prints, open the page, screenshot it at ~1440px (and one panel at 390px), and ask the user to pick one or mix ("A's type with C's colours"). Never invent content for the specimen; if a real price or figure is missing, leave that row out. Non-interactive: pick the best fit, record `ASSUMED`, and keep the specimen screenshot in the report.

Persist the result: create or update **`DESIGN.md`** at the project root using `references/design-md-template.md` (tokens in YAML front matter + rationale). Every later decision must agree with it. If the user gave references (sites, screenshots, Dribbble shots, a brand's DESIGN.md), extract their principles into DESIGN.md — never copy layouts or identities.

**Stop for approval** when the change is large (Redesign, new build, or a new palette) and the user is available. Show concrete things, not a mood:
- current palette next to the proposed one, as hex values with roles (nav/shell, primary action, links, page background, positive, negative);
- one line on what visibly changes on the main screen (and, for Redesign, what changes in layout);
- the direct question: **"Keep your brand colours or change them?"**;
- with a suggested answer for each, inferred from the project: which pages are in scope and which must stay untouched; which layouts to keep; any reference site or screenshot; what "better" means to them (more colour, density, clarity, mobile).

If no one can answer, keep the existing brand and mark it `ASSUMED`. For Elevate-scope polish, proceed.

**Reinvent: let the user choose between real options.** Start with the specimen page above. If the user still can't decide, or layout is the open question, build 2–3 clearly different directions as one quick page each (the home page or the most-used page, real content, in a scratch route or a separate branch/worktree), each from a different World, palette, type pairing and layout archetype, and none resembling the current site. Show screenshots side by side with the current one and let the user pick (or mix). Also ask: keep the logo? May copy be rewritten for the new voice (facts, prices and legal text never change)? Only then build the full system.

## Step 3 — Build the visual system

Follow `references/direction.md` (type, color, texture, imagery, iconography, layout) and `references/design-system.md` (tokens). Highlights:
- **Type carries the identity.** A display face with character + a workhorse text face, a real fluid scale, tracked and balanced headlines, tabular numbers. Self-host via Fontsource or a free-commercial foundry (Fontshare, Google Fonts) — check licenses.
- **Color by contrast, not by vibe.** Generate scales with `node <skill-dir>/scripts/palette.mjs <brand-hex>` (OKLCH ramps + WCAG contrast table + CSS variables). Neutrals tinted toward the world's material. One accent with a job.
- **Texture and depth** so nothing looks like flat plastic: grain, paper, subtle tonal gradients within one hue, real shadows with offset, layered surfaces (`references/visual-richness.md`).
- **Imagery is the biggest lever.** Real photography/product shots, consistent crops and color grade, art-directed treatments (duotone, masks, frames from the World). Missing assets → ask or flag, don't fill with generic stock/AI art.
- **Keep DESIGN.md in sync.** Any token change updates DESIGN.md in the same step; the contract never describes colours the code no longer uses.
- **Theme the browser surfaces**: selection, caret, scrollbars, focus ring, autofill, `color-scheme`, link underline offset.

## Step 4 — Compose layouts with intent

From `references/direction.md` → Layout:
- Shape each section from its content (claim, sequence, comparison, gallery, proof, data) — not a template stack.
- One dominant element per screen; scale contrast; deliberate rhythm (tight band → airy statement → full-bleed media → structured grid).
- Persuade pages: roughly one idea per screen at 1440×900; the hero stands alone above the fold with the primary action visible.
- Operate surfaces: real app proportions (sidebar ~240–280px, content capped ~1440–1600px), density appropriate to the task.
- Mobile is recomposed, not squashed.
- **Fits at 100% zoom on a normal laptop.** Most Windows laptops use 125–150% display scaling, so the browser sees about **1280×720 to 1536×864**, not 1440×900. Size for that: the hero (headline, one line of text, primary action) fits in the first screen at 1280×720; display type and section padding also respect height (`clamp()` with `svh`, or `@media (max-height: 800px)` to step them down); one screen shows one idea without the user zooming out. If the page only looks right at 80% zoom, it is too big: reduce type steps, padding and media heights, don't shrink body text below 16px.

**Large jobs: work in this order** — shell (sidebar, top bar, both themes) → page frame (one width rule per page type, e.g. tables full width, detail and form pages one shared capped width with the same left edge; one page-header pattern) → page types → components. Change the shared layout/include, not every page; give pages a documented opt-out (a body class or template block) so the user can say "leave these pages alone" without a revert.

**Redesign scope:** before rolling anything out, compose 1–2 representative page types from what the user does on them (e.g. a list page and a detail page: where filters live, how KPIs read, where charts go, what leads the header). Show them for approval, then apply the same structure to the other pages of that type. Redesign may change page structure, grouping, chart choice, KPI presentation and navigation layout; routes, data, forms, handlers and wording stay.

**Reinvent scope:** same as Redesign, plus a new navigation pattern, a new top-of-page composition on every page, new section order and shapes, new card/table/list styles, new imagery treatment, new icon family and new motion personality; copy rewritten only if the user agreed. No page keeps its old skeleton. Work from a clean slate: write the new layouts from the chosen direction, then wire the existing data, forms and handlers into them, instead of restyling old markup in place.

## Step 5 — Add the visual moments

Pick 1–2 **Moments** from `references/visual-richness.md`, matched to surface mode and business kind, e.g.:
- typographic hero with split-line reveal;
- media hero with masked image/video reveal;
- pinned scroll story (product walkthrough, process, before/after);
- interactive object (3D product with React Three Fiber, Rive state machine, Lottie);
- shader/gradient field (Paper Shaders, ShaderGradient, Unicorn Studio) — tech/software only, and lightweight;
- tactile detail (paper fold, ink stamp, metal sheen) drawn from the World.

Everything else stays calm so the moments land. **Liquid glass only if the user explicitly asks for it** — then see `references/resources.md` → liquid glass. **Product object extras** (an interactive keyboard on a typing site, a spinning vinyl on a music site): suggest one, build it only if the user says yes, and give visitors a toggle (`references/visual-richness.md` → D0).

## Step 6 — Motion system

Follow `references/motion-system.md`. **CSS first:** reach for transitions, `@starting-style`, scroll-driven animations (`animation-timeline: view()`) and View Transitions before any library; add GSAP/Motion/Rive/Three only when CSS can't do the Moment, and keep it off the critical path. Define once, use everywhere:
- a **personality** (playful / premium / precise / energetic / calm) → durations, one signature easing, overshoot budget;
- 3 durations + 1 signature curve used for ~80% of motion;
- functional motion for every interaction (press, hover, open/close, tabs, toasts, validation) — interruptible, origin-aware, never from `scale(0)`, nothing on high-frequency or keyboard-triggered actions;
- expressive motion only at the Moments; page/view transitions; reduced-motion variants for everything.

## Step 7 — UX pass

Follow `references/ux-craft.md`: primary task path in as few steps as possible, clear IA and navigation, forms that help, every state designed (empty, loading, error, success, offline, permission), feedback within 100ms, worst-case data (long names, 0 items, 10,000 items, slow network), and copy that's concrete. In Operate mode this step matters more than visuals.

## Step 8 — Components

**Details pass (this is where "expensive" comes from).** Follow `references/details.md`: pick 2–3 detail moves for the whole site, at least one derived from the product's World (e.g. a row that floods with each item's real colour), write them in DESIGN.md, and apply them to every button, link, nav item, chip, input, clickable card and row, with hover, focus-visible, press, selected, disabled and loading states on one timing family. Operate surfaces keep this quiet (press, focus, selection, one underline), but never skip it.

Use the project's component library first; theme it. When adding components, follow `references/components.md` for vetted sources (shadcn ecosystem, React Aria, Radix, animated component libraries) and license checks. Replace every raw OS control with `references/controls.md` recipes.

## Step 9 — Visual QA loop (mandatory; size it to the job)

| Job | Widths | Rounds |
|---|---|---|
| Small (one page, a few components, a dashboard tweak) | 390 + 1440 | 1, plus a re-check of what you fixed |
| Medium (a few pages, one app area) | 390, 768, 1440 | 2 |
| Large (full site, redesign, new build, admin panel) | 390, 768, 1024, 1440, 1920 | 2+ |

Operate surfaces always add the users' real screen width (often 1920); that's where frame and width problems show.


Follow `references/visual-qa.md`:
1. Screenshot every changed page/section at the widths in the table (browser pane, Playwright MCP, or the project's e2e tool).
2. Score with the rubric for the surface: the Site rubric for Persuade/Read/Showcase/Transact, the **Operate rubric** for apps and admin panels. One line of evidence per score. Be harsh.
3. Large jobs: a **contact sheet** of all pages side by side at the widest width. Content edge, header pattern, card style and number style must match on every page.
4. **Click-test** shared components on several pages, including the heaviest ones (`references/visual-qa.md` → Interaction checks). Record motion: open/close, interrupt halfway; check jank and CLS.
5. **Fresh-eyes review** by a separate subagent given only screenshots and DESIGN.md: "what still looks AI-generated or generic?" Fix what it finds.
6. Fix, re-shoot, re-score. Stop only when every rubric line passes or remaining issues are listed.

**Reinvent: recognisability test.** Put before/after screenshots of each main page side by side and score 8 things: palette, type families, navigation pattern, top-of-page composition, section order and shapes, component style (cards, tables, buttons), imagery treatment, motion. At least 7 of 8 must be clearly different. Then give the fresh-eyes subagent only the before and after screenshots, logo cropped out, and ask: "Is this the same website?" If it says yes or "probably", it isn't done: ITERATE on whatever it recognised.

**These are not optional.** The report must contain the rubric table with evidence and the fresh-eyes answer verbatim. If any of them didn't run, the verdict is UNVERIFIED, whatever the screenshots look like. Don't grade your own "AI-default" line as a pass without checking the shell and frame against it.

Then run build/lint/tests and the regression inventory (every link, form, handler still works).

## Step 10 — Report
**One report**, not several; keep it proportional to the visible change. Scope (Elevate/Redesign/Reinvent; for Reinvent the 8-point recognisability score and the fresh-eyes "same website?" answer) · Direction (5 lines) · existing identity kept or changed (hex before → after) · what changed (shell → frame → system → pages → motion) · the Moments and why · before/after screenshots · rubric table with evidence · fresh-eyes answer verbatim · verification (a11y, perf, click tests, regression) · **decisions for the user** (registered, not guessed) · open items (`[NEEDS REAL DATA]`, assets) · **Undo** (files safe to reset to HEAD; files with mixed changes and their backup paths; created files to delete) · verdict: **SHIP / ITERATE (list) / UNVERIFIED**.

## Reference files
| File | Use |
|---|---|
| `references/direction.md` | Direction, surface modes, type, color, imagery, layout, category notes |
| `references/design-system.md` | Token skeleton (color roles, fluid type, space, radius, elevation, motion, z-index) |
| `references/design-md-template.md` | DESIGN.md contract to write at the project root |
| `references/visual-richness.md` | Texture, depth, light, imagery treatments, Moments recipes (with code) |
| `references/motion-system.md` | Personalities, timing math, easing, choreography, recipes, tools |
| `references/ux-craft.md` | Task flows, IA, forms, states, feedback, worst-case data |
| `references/components.md` | Where to get components, how to vet them |
| `references/details.md` | Button, link, hover, press and selection details: rules, timing table, tested CSS recipes, what to avoid |
| `references/controls.md` | Themed replacements for OS controls; interface details (links, targets, forms, loading, URL state) |
| `references/visual-qa.md` | Screenshot loop, Site and Operate rubrics, click tests, fresh eyes, signed-in pages |
| `references/app-track.md` | Apps and admin panels: app slop, layout norms, charts and figures |
| `references/resources.md` | Curated tools, fonts, icons, shaders, 3D, inspiration — with licenses |
| `scripts/palette.mjs` | OKLCH palette ramps + WCAG contrast table + CSS variables |
| `scripts/deal.mjs` | Anti-sameness dealer for direction tie-breaks |
| `scripts/specimen.mjs` | Renders the current site + 2–3 directions side by side with real content, fonts, states and contrast, for the user to pick |

## Final directive
Decide a point of view, write it down, build a system from it, spend your boldness on one or two moments, make every interaction feel physical, keep every task easy — and don't stop until the screenshots prove it.
