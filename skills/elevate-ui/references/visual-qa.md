# Visual QA — prove it with screenshots

Reading code is not seeing design. Every elevation pass ends with a render-critique-fix loop, at least twice.

## 1. Capture
- Tools, in order of preference: the browser pane / a browser automation tool available to the agent (e.g. Playwright MCP, Chrome DevTools MCP), the project's e2e runner (Playwright/Cypress) with a screenshot script, or a headless browser script.
- Widths: by job size (SKILL.md Step 9): small 390 + 1440; medium 390, 768, 1440; large **390, 768, 1024, 1440, 1920**. Always add any width where layout wobbles. Full-page and above-the-fold.
- States: default, hover/focus on key controls, menus/dropdowns open, a file selected, form errors, empty, loading, error, dark mode (if any), reduced motion on.
- Motion: record or step through the hero entrance, each scroll Moment and page transitions; scroll fast and slow; interrupt animations halfway.
- Name files `<page>-<width>-<state>-r<round>.png` so rounds can be compared.

### Signed-in pages
1. Use the project's own dev/test login: seed or fixture users, `.env.example` or README test credentials, a dev auth bypass, a console-logged magic link or OTP in dev, or an e2e auth setup such as Playwright `storageState`. Use these only on local or clearly marked test/staging environments.
2. If none exists, ask the user to sign in once in the browser the agent controls, or to provide a test account. Never use real user passwords, never create accounts on production, never commit credentials.
3. Load realistic data (seed scripts or the user's demo workspace): 0, 1 and many items, long text, big numbers. An empty dashboard proves nothing.
4. If you still can't get in, mark those pages UNVERIFIED. Don't score them.

## 2. Critique rubric (score 0–2 each, with one line of evidence)
| # | Check | 2 = pass |
|---|---|---|
| 1 | Direction fit | You can see the Character and World without reading the copy |
| 2 | Hierarchy (squint test) | One obvious focal point and primary action per screen |
| 3 | Typography | Distinctive display, comfortable text, balanced wraps, no orphans, consistent scale |
| 4 | Color | Accent has a job, contrast passes, neutrals tinted on purpose, no random hues |
| 5 | Rhythm & layout | Sections vary in density/scale deliberately; equal edges; nothing cramped or empty by accident |
| 6 | Imagery | Real, consistent grade and crops, focal points kept on mobile |
| 7 | Moments | 1–2 memorable moments land; everything else is calm |
| 8 | Detail & polish | Alignment, radii nesting, icon alignment, states, themed controls, no raw OS widgets |
| 9 | Motion feel | Fast feedback, smooth (no jank), interruptible, reduced-motion works, no CLS |
| 10 | UX | Primary task is obvious and short; states designed; worst-case data holds |
| 11 | Mobile | Recomposed, thumb-friendly, nothing hidden that matters |
| 12 | AI-default check | No purple glow, glass, bento, eyebrows, italic-serif word, cream+terracotta reflex, neo-brutalist kit (thick borders + hard offset shadows), emoji icons, fake stats |
| 13 | Logo swap | A competitor could not wear this site |
| 14 | Gallery test | Would a curator of high-end web design feature this? Be honest. |

Target: ≥ 24/28 with no 0s. Any 0 → ITERATE.

## 3. Fresh eyes
After round 1, review as someone who has never seen the project (a fresh subagent if available). Give it the screenshots and the Direction only, not your reasoning. Ask: "What is this product? Who is it for? What feels generic? What feels unfinished?"

## 4. Technical gates
Build, typecheck, lint, tests; console/network clean; Lighthouse (or equivalent) before/after for LCP/CLS/INP proxies and accessibility; keyboard pass; screen-reader spot check of new components; regression inventory (every link, form, handler, route, analytics event).

## 5. Verdict
**SHIP** (rubric target met, gates pass) · **ITERATE** (list exact fixes, then loop) · **UNVERIFIED** (couldn't render — say what's missing). Never claim a check you didn't run.
