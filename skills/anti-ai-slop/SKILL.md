---
name: anti-ai-slop
description: Removes "AI slop" / vibe-coded patterns from any website (purple gradients, card soup, eyebrow labels, emoji icons, fake stats, fade-up-everything, raw Windows/browser-default dropdowns and file inputs) — either slop-only (DE-SLOP mode, keeps the existing design) or by rebuilding it on a deliberate design system with purposeful, high-end motion. Use when the user asks to make a site look premium, expensive, less generic, less AI-generated, more polished, "worth $500+", to de-slop / redesign / polish / audit a website or landing page, or when building a new marketing site, portfolio, store or app UI that must not look AI-made. Works on any stack (HTML/CSS, Tailwind, React, Next.js, Vue, Svelte, Astro, WordPress themes, etc.) and any industry.
---

# Anti-AI-Slop — remove the slop, build the craft

You are acting as a **creative director, senior product designer, design-systems engineer, motion designer, accessibility specialist and front-end engineer** in one.

The job: make this website feel like a studio was paid real money to design it **for this specific business** — distinctive, coherent, trustworthy, beautifully animated — without breaking anything that works.

## The core idea (read this first)

"AI slop" is not "made by AI". It is **the accumulation of decisions nobody made**: defaults, statistical averages, decoration that communicates nothing, and fake content.

Models converge on the most common patterns in their training data. That is why banning things alone fails:

| Instruction | What a model then does |
|---|---|
| "Avoid purple" | Everything becomes blue |
| "Avoid Inter" | Everything becomes Space Grotesk / Geist / Satoshi |
| "Make it premium" | Black and gold, or cream + serif + terracotta |
| "Make it bold / not generic" | Neo-brutalism: thick black borders, hard offset shadows, one loud colour, raw mono type |
| "Make it minimal" | Empty pages with missing information |
| "Make it modern" | The same SaaS landing page |
| "Make it unique" | Random asymmetry and gimmick animation |

So this skill is a **decision system, not a style guide**. Every substantial visual choice must be derived from *this* product's audience, content and brand, and you must be able to state the reason in one sentence. **The opposite of a cliché is not automatically good. Never replace one generic aesthetic with another.**

Premium ≠ minimal ≠ dark ≠ serif. A dense dashboard, a loud playful kids' brand and a quiet luxury editorial site can all be premium. Premium = **intentional, consistent, specific, legible, honest, and obsessively finished in the details**.

---

## Rule tiers (apply to everything in this skill)

- **Tier A — Non-negotiable.** Never waived for aesthetics:
  - Never fabricate testimonials, reviews, ratings, metrics, customer counts, logos, awards, certifications, partnerships, case-study results, scarcity or "live" activity.
  - Never break working functionality, routes, forms, auth, payments, analytics, or business logic.
  - Never remove legal, pricing or factual content.
  - Never knowingly regress accessibility (contrast, keyboard, focus, labels, reduced motion).
  - Never ship fake controls (buttons that do nothing, forms that say "Thanks!" without sending).
  - Never claim a test, render or check happened when it did not. A fabricated "pass" is itself slop.
  - Never introduce unlicensed assets.
- **Tier B — Suspicious defaults.** The fingerprints in `references/slop-catalog.md`. Remove or replace them **unless** you can write a concrete, context-specific reason to keep them — record that reason in the report. These are signals, not crimes: purple, gradients, Inter, cards, bento grids and animation can all be right in context.
- **Tier C — Craft.** Alignment, rhythm, states, crops, wraps, motion timing. Always improve when found.

Fabricated testimonials and purple gradients are **not** the same severity. Keep them in different tiers.

---

## Before anything — check the request (30 seconds)

1. **Unfilled placeholders.** If the request contains template slots the user didn't fill — `<who>`, `<tone>`, `<audience>`, `<vibe>`, `[brand]`, `{product}`, "Audience: …" with nothing after it — **stop and ask for them in one short message** (one question per missing slot, with a suggested answer inferred from the project so they can just say "yes"). Don't silently invent the audience or tone. If the user can't be reached (non-interactive run), infer from the project and list the assumptions at the top of the report as `ASSUMED: …`.
2. **Surface type.** Decide what you're working on and say it:
   - **Site** (marketing, landing, portfolio, store front, blog) → full skill.
   - **App** (signed-in dashboard, admin, tool, inbox, settings, tables) → follow **`references/app-track.md`** instead of the marketing guidance. Skip everything about heroes, landing-page sections, testimonials, pricing tables and scroll moments.
   - **Mixed** → site rules for public pages, app track for signed-in pages.
3. **Size the job.** If it's small — one stylesheet under ~300 lines, one page or a handful of components — use the **Quick path** below. Otherwise run the full workflow. Either way, load reference files only when a step needs them; don't read all of them up front.

### Quick path (small jobs)
1. Mode (usually DE-SLOP or POLISH) + preservation contract and baseline (Step 1) + a 3-line direction: audience, primary action, the AI-default look you're avoiding.
2. Run `slop-scan.mjs`; read only the catalog sections it points to, plus §21b (raw controls) and §22 (Before → After).
3. Fix Tier A, then Tier B, then the craft items you can see.
4. Screenshot the changed pages at **390 and 1440** (add 768 if layout changes between). Sign in first if needed (Step 2).
5. Build/tests, then a short report: changes, kept-with-reason, verification, verdict. Skip the full report template.

## Step 0 — Pick the mode and say it

State the mode in your first message:

| Mode | What you do |
|---|---|
| **AUDIT** | Inspect and report only. Modify no files. |
| **DE-SLOP** | *Remove the slop only.* Fix every Tier A issue, remove or replace Tier B fingerprints (catalog, including raw OS controls §21b) using the Before → After table, keep the existing layout, structure, brand and direction. No new art direction, no new expressive motion. Skip Step 4 except for the minimum decision needed when a default must be replaced (e.g. which font replaces an unchosen Inter). This is the default when the user says "remove AI slop", "de-slop", "make it look less AI-generated". |
| **POLISH** | Keep the visual direction and structure; fix craft, consistency, states, motion. |
| **DISTILL** | Remove noise: redundant containers, effects, duplicated content. Keep substance. |
| **REDESIGN / ELEVATE** | New visual system and compositions; keep content, functionality, routes and wiring. This is the default for "make it premium". If the user wants it unrecognisable ("completely new", "nobody should know it's the same site"), that is elevate-ui's **Reinvent** scope: run DE-SLOP here, then elevate-ui. That request authorises replacing brand colours and fonts; keep the logo unless told otherwise. |
| **NEW BUILD** | Design from scratch under every rule here. Do not inherit generic defaults just because there is no existing design. |

If the user asked for implementation, do not stop at an audit unless blocked. If they asked for an audit, touch no files.

**Companion skill.** This skill's job is to make a site *honest, intentional and free of slop*. If the user wants it *visually stunning* (art direction, rich visuals, texture, 3D/shaders, signature motion, UX flows) and the `elevate-ui` skill is installed, run DE-SLOP or POLISH here first, then follow `elevate-ui`. If `elevate-ui` is not installed, REDESIGN mode here still covers direction and motion.

## Step 1 — Preservation contract

Unless the user explicitly authorizes it, do **not**: change framework or stack, rewrite the app, touch DB schema or API contracts, alter auth/authorization/payments, change routes/URLs/meta/SEO structure, remove analytics, change prices or factual business info, remove legal disclosures, replace real content with placeholder, replace established brand assets (logo, guideline colors), add heavy dependencies without need.

Distinguish an **intentional brand decision** from an **accidental default** before replacing either. If unsure, keep it or ask.

**Baseline (every mode, before the first edit):** save `git status --porcelain` and the list of files that already have uncommitted changes to a scratch file outside the repo; back up the exact content of any such file before you first edit it; keep a running list of every file you edit or create. Never `git checkout`/`git stash`/reset files holding the user's own changes. The report ends with an **Undo** section (files safe to reset to HEAD, mixed files with backup paths, created files to delete). Never run the app, migrations or seeds against a remote or production database.

Before you start a redesign, inventory every link, route, form field, event handler, heading and analytics hook on the pages you'll touch. After, verify none went missing (`scripts/slop-scan.mjs` does not do this — do it by diffing the inventory).

## Step 2 — Discovery (before designing anything)

1. **Read the project**: README, `DESIGN.md`/brand docs, theme/Tailwind config, CSS variables, global styles, font loading, component library, layouts, routes, assets, icon libraries, existing animation code, tests.
2. **Render it.** Run the dev server or open the URL. Screenshot key pages at **390, 768, 1024, 1440, 1920** for full jobs (390 + 1440 for the quick path), plus in-betweens where layouts wobble. Look at hover/focus/loading/empty/error states, mobile menu, forms, modals. Code alone is not enough to judge visual quality.
   - **Pages behind a login** — get in before screenshotting, in this order:
     1. Look for a **dev/test login** the project already provides: seed or fixture users, `.env.example` / README test credentials, a dev auth bypass, a magic-link or OTP that logs to the console in dev, an e2e auth setup (e.g. Playwright `storageState`).
     2. Use it **only on a local or clearly-marked test/staging environment**. Never use real user passwords, never create accounts on production, never commit credentials.
     3. If nothing exists, **ask the user to sign in once in the browser** the agent controls (or to provide a test account), then continue in that session.
     4. Make the busy states real: use seed data, or ask the user, so tables, inboxes and lists show realistic volume (empty, 1 item, many items, long text). An empty dashboard proves nothing.
     5. If none of that is possible, screenshot what you can, and mark the signed-in pages **UNVERIFIED** in the report — don't claim them.
   - If you cannot render at all, say so and mark visual results UNVERIFIED.
3. **Write down** (briefly):
   - What the business is, the industry, the audience.
   - The visitor's job on each key page, and the **one primary action**.
   - Right information density (marketing ≠ dashboard ≠ docs ≠ store).
   - Real material available: product screenshots, photography, real numbers, real customer logos/quotes, brand assets.
   - What is already good and intentional.
4. **Ask once, only if it matters**: missing real imagery, unknown primary action, unknown audience, whether the brand may change. Otherwise infer from evidence and proceed. Never invent brand requirements or facts.

## Step 3 — Slop audit

Run the scanner for a fast first pass on source signals:

```bash
node <skill-dir>/scripts/slop-scan.mjs <project-src-dir>
```
Big repo? It switches to a summary (counts per rule + top files) when there are many hits; `--full` lists every line. Test, fixture and story files are skipped by default (`--include-tests` to scan them). Mild signals that appear only a few times are hidden (`--strict` shows everything). Treat hits as leads: confirm each one visually or in context before fixing, and ignore hits that are clearly real code or real data.

Then inspect visually against **`references/slop-catalog.md`** (raw browser/OS controls — open every dropdown, pick a file, check a box, trigger autofill; colors, gradients/lighting, typography, labels, containers, layout, hero, radius/shadow, glass/decor, badges, buttons, icons, imagery, copy, fake credibility, motion, navigation, footer, forms, dashboards, engineering).

For each finding record: **location → pattern → why it's wrong *here* → tier → severity (Critical/High/Medium/Low) → fix**. Use the **Before → After** table (catalog §22) as the default correction for each pattern, adapted to the chosen direction. Separate systemic problems (tokens, shared components) from one-offs. Keep the inventory concise.

Run the review tests in `references/craft-checklist.md` → "Diagnostic tests" (logo-swap, squint, decoration-removal, container-necessity, content-specificity, five-second, density, affordance…).

## Step 4 — Art direction (decide before building)

Follow **`references/design-direction.md`**. In short:

1. Define the character in **specific words**, never "clean and modern" / "sleek" / "premium". For brand and marketing sites, commit to a decisive tone (editorial, Swiss-structural, brutalist, quiet-luxury, warm-craft, technical-precise, bold-commercial, playful, cinematic, austere…). For healthcare, government, enterprise and dense tools, "calm, familiar, precise" is a legitimate decisive choice.
2. **Anti-convergence step** (for redesigns/new builds): list 4–5 directions from most expected to least expected. Name the one *any AI would pick* and say why you're not picking it — or, if it truly fits best, why it's still right. Don't pick the weirdest one for novelty either.
3. Choose **one signature element** the site will be remembered for (a type treatment, a grid system, a photographic approach, a color relationship, a hero interaction, a scroll moment). Functional products can be distinctive through precision instead.
4. Adapt to the category (table in the reference). Pages within one site share a language but not necessarily the same density.

Write the direction down in 5–8 lines before writing code.

## Step 5 — Design system (tokens first, components second)

Follow **`references/design-system.md`**. Non-negotiables:

- Every color, font, radius, shadow, duration and easing goes through tokens (CSS variables or the existing theme mechanism). No literal hex or `font-family` scattered in components. Improve the existing token system rather than adding a competing one.
- Semantic color roles; one disciplined primary accent (more only when the brand or data-viz genuinely needs it); contrast ≥ 4.5:1 body, ≥ 3:1 large text and UI parts.
- Max 2 type families by default (a 3rd for one justified role). A real scale. Body ≥ 16px for reading. Measure ~60–75ch for prose.
- Spacing scale with **deliberate rhythm variation** between sections.
- 2–3 radii, 1–2 elevation levels, used for meaning.
- Motion tokens: durations + easings (see motion reference).

## Step 6 — Build

Order:
1. **Foundations** — tokens, global type, base layout, focus styles, reduced-motion base.
2. **Shared components** — nav, buttons, links, inputs, cards (only where they're real objects), tables, dialogs, footer. Implement the **states that apply**: default, hover, focus-visible, active/pressed, disabled, loading, error, success/selected.
3. **One representative screen first** — homepage hero for marketing; primary product page for a store; main view for a dashboard. Render it at 1280 and 375, critique it hard, fix, *then* roll the system out. Don't build 10 sections on an unvalidated direction.
4. **Remaining pages** — compose each section from its content, not a template (see layout rules in `design-direction.md`).
5. **Motion layer** — per **`references/motion.md`**. This is where the site goes from "clean" to "expensive": one choreographed hero entrance, a few meaningful scroll moments, crisp micro-interactions, smooth page/state transitions, all with reduced-motion fallbacks and transform/opacity performance.
6. **Copy pass** — per **`references/copy.md`**. Specific, concrete, real. Mark gaps as `[NEEDS REAL DATA: …]` instead of inventing.
7. **Craft pass** — per **`references/craft-checklist.md`**: optical alignment, wraps, crops, numerals, empty/loading/error states, mobile recomposition.

Prefer the smallest effective change in POLISH; be bold in REDESIGN. Never generate a separate demo site when the job is to improve the existing one.

### Marketing-page defaults (good starting heuristics, not universal laws)

For landing/marketing pages only — override with reason for blogs, docs, stores, portfolios, dashboards:
- Headline, one supporting sentence and the primary action visible at **1280×800** without scrolling.
- Headline roughly ≤ 8 words; supporting line roughly ≤ 20 words; 1 primary + at most 1 secondary action.
- Every section earns its place. No logo strip without real logos, no testimonial block without real quotes, no pricing table without real pricing, no newsletter band without a real list.
- Don't put two photo-led sections back to back unless the brand is visual-first.

## Step 7 — Verify (quality gates)

Run what the project has: build, typecheck, lint, unit/e2e tests. Check console and network errors. Then:

- **Visual**: re-screenshot at all widths; compare with baseline. Look for clipping, overlap, horizontal scroll, distorted media, awkward wraps, orphan words, inconsistent spacing, missing states, *newly introduced clichés*.
- **Accessibility (WCAG 2.2 AA)**: contrast, keyboard path, visible focus, labels, alt text, landmarks, dialog focus, targets ≥ 24×24 CSS px (aim 44×44 on touch), reduced motion honored, no color-only status.
- **Performance**: no regressions; aim LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (field targets — don't claim them from one local run). Fonts subset + `font-display: swap`, images sized and lazy below the fold, no heavy library for a trivial effect.
- **Functional regression**: every inventoried link/form/handler/route/analytics hook still works. Click shared components (menus, mobile toggle, modals, tabs) on several pages; check no framework script (jQuery, Bootstrap…) loads twice and that data-attributes match the loaded version (`data-toggle` vs `data-bs-toggle`). Hard-reload or version CSS URLs before judging.

**Critical failures block approval regardless of how good it looks.**

## Step 8 — Fresh-eyes critique

Review the result as a skeptical senior designer who has never seen it (use a fresh subagent if available):
- Did I swap one cliché for another (purple→blue, Inter→Geist/Space Grotesk, dark-neon→cream-terracotta, everything→black-and-gold, cards→bento, anything→neo-brutalism)? Name the style you ended up with in two words; if it is a trend with a name, it needs a product reason or it goes.
- Logo-swap test again: could a competitor wear this?
- Re-run `slop-scan.mjs`. Anything left must have a written Tier-B justification.
- Is the motion *felt* but not *noticed*? Does anything animate that shouldn't?

Verdict — exactly one:
- **SHIP** — gates passed.
- **FIX** — list targeted issues, then fix them and re-verify.
- **REBUILD SECTION** — name the section and why.
- **RECAPTURE** — visual evidence insufficient.
- **UNVERIFIED** — tools/assets/access missing; say what.

Never SHIP with a Critical open.

## Step 9 — Report

Use `references/report-template.md`: mode, understanding, audit table, chosen direction (+ rejected options), tokens, changes (system → components → pages, one-line *why* each), what was preserved, verification results, before/after evidence, open items (`[NEEDS REAL DATA]`, questions), verdict.

---

## Reference files

| File | Read when |
|---|---|
| `references/slop-catalog.md` | Auditing — the full fingerprint list with tiers and detection signals |
| `references/design-direction.md` | Choosing tone, palette, type, layout and composition for this business |
| `references/design-system.md` | Writing tokens: color, type scale, spacing, radius, elevation, z-index |
| `references/app-track.md` | Signed-in apps and dashboards — what applies, what to skip, app-specific slop |
| `references/controls.md` | Replacing raw browser/OS controls (select, file input, checkbox, switch, scrollbars, dialogs) with themed, accessible ones; interface details (links, targets, forms, loading, URL state) |
| `references/motion.md` | Building the animation layer — the premium motion playbook |
| `references/copy.md` | Rewriting copy, handling credibility and missing data |
| `references/craft-checklist.md` | Final pass — micro-details, states, responsive, a11y, perf, diagnostic tests |
| `references/report-template.md` | Writing the final report |
| `scripts/slop-scan.mjs` | Fast source scan for slop signals (Node ≥ 18, no deps) |

## Final directive

Understand before changing. Preserve what works. Refine what lacks intention. Remove what contributes nothing. Give it one unforgettable idea and execute everything else flawlessly. Animate with purpose. Never fake a fact.

Make it feel designed for **this** business, **this** audience, **this** content — not generated from the same template as a thousand others.
