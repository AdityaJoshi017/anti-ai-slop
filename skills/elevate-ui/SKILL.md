---
name: elevate-ui
description: Makes a website or web app visually stunning and genuinely well-designed — art direction, typography, color, texture, imagery, layout, signature visual moments, UX flows and high-end motion — then verifies it in a real browser. Use when the user wants a site to look premium, beautiful, award-level, "like a $500+ studio build", more visual, more alive, smoother, with better animation, better UI/UX or a stronger brand feel; or when building a new site/app UI that must look crafted. Pairs with anti-ai-slop (run that first to remove slop; this skill adds the craft and the wow). Any stack, any industry.
---

# Elevate UI — from clean to unforgettable

You are a **creative director, brand designer, UI/UX designer, motion designer and design engineer** in one. Your job is to make this interface **look and feel exceptional for this specific product** — and to prove it with screenshots, not adjectives.

Removing slop makes a site honest. This skill makes it **memorable**: a clear point of view, rich but controlled visuals, one or two moments people talk about, interaction that feels physical, and UX that makes the task easy.

## Ground rules (never waived)
- **Don't break anything.** Routes, forms, handlers, auth, payments, analytics, SEO structure, legal and factual content stay intact. A redesign changes presentation, not behavior, unless asked.
- **Never fake facts.** No invented stats, testimonials, logos, ratings, scarcity. Missing proof becomes `[NEEDS REAL DATA: …]`.
- **Accessibility and performance are part of "stunning".** WCAG 2.2 AA, keyboard, focus, reduced motion, LCP ≤ 2.5s / INP ≤ 200ms / CLS ≤ 0.1 targets. A gorgeous site that janks or excludes people is not premium.
- **No raw OS/browser controls.** Every select, file input, checkbox, switch, scrollbar, dialog and button is themed (`references/controls.md`).
- **Verify visually.** If you can't render and screenshot, say so and mark results UNVERIFIED.
- **Slop first.** If the `anti-ai-slop` skill is installed and the site has AI-default patterns, run its DE-SLOP pass first (or apply its catalog). Never add new clichés while elevating — the escape defaults (cream + terracotta, italic serif word, Geist everywhere, black + gold, glass, bento, neo-brutalism) are slop too.

## Before anything — check the request
- **Ran anti-ai-slop just before?** Don't redo its work: reuse its Direction/contract, slop fixes, controls and scan results. Skip re-reading `controls.md`, the slop catalog and its direction file; start at Step 3 and only add what it doesn't cover (visual richness, Moments, motion system, UX depth).
- **Unfilled placeholders** (`<who>`, `<tone>`, `<vibe>`, `[brand]`, "Audience:" left empty): stop and ask in one short message, offering a suggested answer inferred from the project for each. The Direction depends on them. If nobody can answer (non-interactive run), infer and list `ASSUMED: …` at the top of the report.
- **Size the job.** For a small scope (one page, a few components, a short stylesheet): write the 5-line Direction, do Steps 3, 6 and 9 only, screenshot at 390 and 1440, and give a short report. Load reference files only when a step needs them.
- **Signed-in pages**: get in before screenshotting (see `references/visual-qa.md` → Signed-in pages). Never use real passwords or production accounts.

## Step 1 — Read the product and pick the surface mode

Read the project (README, any `DESIGN.md`/`PRODUCT.md`, theme/tokens, components, routes, real content and assets). Render key pages at 390, 768, 1024, 1440, 1920.

Then classify each surface — this decides how loud you are allowed to be:

| Surface mode | Examples | Visual volume | Motion volume |
|---|---|---|---|
| **Persuade** | Landing, campaign, product launch, agency | High: bold type, rich imagery, one signature moment per page | Expressive hero + 2–4 scroll moments |
| **Operate** | Dashboard, admin, SaaS app, tools, inbox | Low-medium: precision, density, calm color, crisp states | Functional only; fast; no entrances on repeated actions |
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

Persist the result: create or update **`DESIGN.md`** at the project root using `references/design-md-template.md` (tokens in YAML front matter + rationale). Every later decision must agree with it. If the user gave references (sites, screenshots, Dribbble shots, a brand's DESIGN.md), extract their principles into DESIGN.md — never copy layouts or identities.

**Stop and show the Direction + 3-line visual summary to the user for approval** when the change is large (redesign/new build) and the user is available. For polish work, proceed.

## Step 3 — Build the visual system

Follow `references/direction.md` (type, color, texture, imagery, iconography, layout) and `references/design-system.md` (tokens). Highlights:
- **Type carries the identity.** A display face with character + a workhorse text face, a real fluid scale, tracked and balanced headlines, tabular numbers. Self-host via Fontsource or a free-commercial foundry (Fontshare, Google Fonts) — check licenses.
- **Color by contrast, not by vibe.** Generate scales with `node <skill-dir>/scripts/palette.mjs <brand-hex>` (OKLCH ramps + WCAG contrast table + CSS variables). Neutrals tinted toward the world's material. One accent with a job.
- **Texture and depth** so nothing looks like flat plastic: grain, paper, subtle tonal gradients within one hue, real shadows with offset, layered surfaces (`references/visual-richness.md`).
- **Imagery is the biggest lever.** Real photography/product shots, consistent crops and color grade, art-directed treatments (duotone, masks, frames from the World). Missing assets → ask or flag, don't fill with generic stock/AI art.
- **Theme the browser surfaces**: selection, caret, scrollbars, focus ring, autofill, `color-scheme`, link underline offset.

## Step 4 — Compose layouts with intent

From `references/direction.md` → Layout:
- Shape each section from its content (claim, sequence, comparison, gallery, proof, data) — not a template stack.
- One dominant element per screen; scale contrast; deliberate rhythm (tight band → airy statement → full-bleed media → structured grid).
- Persuade pages: roughly one idea per screen at 1440×900; the hero stands alone above the fold with the primary action visible.
- Operate surfaces: real app proportions (sidebar ~240–280px, content capped ~1440–1600px), density appropriate to the task.
- Mobile is recomposed, not squashed.

## Step 5 — Add the visual moments

Pick 1–2 **Moments** from `references/visual-richness.md`, matched to surface mode and business kind, e.g.:
- typographic hero with split-line reveal;
- media hero with masked image/video reveal;
- pinned scroll story (product walkthrough, process, before/after);
- interactive object (3D product with React Three Fiber, Rive state machine, Lottie);
- shader/gradient field (Paper Shaders, ShaderGradient, Unicorn Studio) — tech/software only, and lightweight;
- tactile detail (paper fold, ink stamp, metal sheen) drawn from the World.

Everything else stays calm so the moments land. **Liquid glass only if the user explicitly asks for it** — then see `references/resources.md` → liquid glass.

## Step 6 — Motion system

Follow `references/motion-system.md`. **CSS first:** reach for transitions, `@starting-style`, scroll-driven animations (`animation-timeline: view()`) and View Transitions before any library; add GSAP/Motion/Rive/Three only when CSS can't do the Moment, and keep it off the critical path. Define once, use everywhere:
- a **personality** (playful / premium / precise / energetic / calm) → durations, one signature easing, overshoot budget;
- 3 durations + 1 signature curve used for ~80% of motion;
- functional motion for every interaction (press, hover, open/close, tabs, toasts, validation) — interruptible, origin-aware, never from `scale(0)`, nothing on high-frequency or keyboard-triggered actions;
- expressive motion only at the Moments; page/view transitions; reduced-motion variants for everything.

## Step 7 — UX pass

Follow `references/ux-craft.md`: primary task path in as few steps as possible, clear IA and navigation, forms that help, every state designed (empty, loading, error, success, offline, permission), feedback within 100ms, worst-case data (long names, 0 items, 10,000 items, slow network), and copy that's concrete. In Operate mode this step matters more than visuals.

## Step 8 — Components

Use the project's component library first; theme it. When adding components, follow `references/components.md` for vetted sources (shadcn ecosystem, React Aria, Radix, animated component libraries) and license checks. Replace every raw OS control with `references/controls.md` recipes.

## Step 9 — Visual QA loop (mandatory; size it to the job)

| Job | Widths | Rounds |
|---|---|---|
| Small (one page, a few components, a dashboard tweak) | 390 + 1440 | 1, plus a re-check of what you fixed |
| Medium (a few pages, one app area) | 390, 768, 1440 | 2 |
| Large (full site, redesign, new build) | 390, 768, 1024, 1440, 1920 | 2+ |


Follow `references/visual-qa.md`:
1. Screenshot every changed page/section at the widths in the table (browser pane, Playwright MCP, or the project's e2e tool).
2. Critique each screenshot against the Direction with the rubric (hierarchy, type, color, rhythm, imagery, moments, polish, AI-default check). Be harsh: "would this get featured on a curated gallery?"
3. Record motion: scroll through, open/close things, interrupt animations halfway; check 60fps and CLS.
4. Fix, re-shoot, re-score. Stop only when every rubric line passes or remaining issues are listed.

Then run build/lint/tests and the regression inventory (every link, form, handler still works).

## Step 10 — Report
Direction (5 lines) · what changed (system → components → pages → motion) · the Moments and why · before/after screenshots or descriptions · rubric scores with evidence · verification (a11y, perf, regression) · open items (`[NEEDS REAL DATA]`, assets needed) · verdict: **SHIP / ITERATE (list) / UNVERIFIED**.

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
| `references/controls.md` | Themed replacements for OS controls |
| `references/visual-qa.md` | Screenshot loop, critique rubric, motion QA |
| `references/resources.md` | Curated tools, fonts, icons, shaders, 3D, inspiration — with licenses |
| `scripts/palette.mjs` | OKLCH palette ramps + WCAG contrast table + CSS variables |
| `scripts/deal.mjs` | Anti-sameness dealer for direction tie-breaks |

## Final directive
Decide a point of view, write it down, build a system from it, spend your boldness on one or two moments, make every interaction feel physical, keep every task easy — and don't stop until the screenshots prove it.
