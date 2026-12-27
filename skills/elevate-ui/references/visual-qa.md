# Visual QA — prove it with screenshots

Reading code is not seeing design. Every elevation pass ends with a render-critique-fix loop, sized to the job (SKILL.md Step 9). Read the code to find problems; use screenshots to judge whether it looks right; click things to prove they still work.

## 1. Capture
- Tools, in order of preference: the browser pane / a browser automation tool available to the agent (e.g. Playwright MCP, Chrome DevTools MCP), the project's e2e runner (Playwright/Cypress) with a screenshot script, or a headless browser script.
- Widths: by job size (SKILL.md Step 9): small 390 + 1440; medium 390, 768, 1440; large **390, 768, 1024, 1440, 1920**. Always add any width where layout wobbles. Full-page and above-the-fold.
- **Laptop heights (every job):** also screenshot the first screen at **1280×720 and 1536×864** (scaled Windows laptops) at 100% zoom. The hero's headline and primary action are visible without scrolling, nothing is cropped or crammed, and proportions look as intended. Rubric fails if it only looks right when zoomed out.
- States: default, hover/focus on key controls, menus/dropdowns open, a file selected, form errors, empty, loading, error, reduced motion on.
- **Both themes:** if the site has light and dark, check every page in both, not one sample. Colours that pass in one often fail in the other.
- **Slow first load:** reload once with the network throttled (devtools "Slow 4G"/"3G", cache disabled) and watch the first 1–3 seconds. Look for leftover default colours or placeholder boxes (an old purple block before the real one appears), unstyled content, a font swap that jumps the layout, and content popping in without reserved space. Fix them; screenshots of the finished page never show these.
- Motion: record or step through the hero entrance, each scroll Moment and page transitions; scroll fast and slow; interrupt animations halfway.
- Name files `<page>-<width>-<state>-r<round>.png` so rounds can be compared.
- **Component before/after:** for each shared component you changed (button, card, row, nav, input), capture the element alone in the same state before and after, at the same width (crop or zoom the screenshot to the element's box, or use the automation tool's element screenshot). Put the pairs side by side in the report; a full-page screenshot hides small detail work.
- **Bust the cache** before judging a change: versioned CSS URLs or a hard reload. Stale CSS makes fixes look broken and broken things look fixed.

### Signed-in pages
0. **Check what the app connects to first** (database URL, external APIs, payment/email services). Never run the app, migrations, seeds or scripts against a remote or production database. Seed scripts must refuse to run unless the target is a local file or clearly local database. Prefer an opt-in switch (e.g. `APP_LOCAL_DB=1`) over changing default settings; don't change the user's settings defaults.
1. Use the project's own dev/test login: seed or fixture users, `.env.example` or README test credentials, a dev auth bypass, a console-logged magic link or OTP in dev, or an e2e auth setup such as Playwright `storageState`. Use these only on local or clearly marked test/staging environments.
2. If none exists, ask the user to sign in once in the browser the agent controls, or to provide a test account. Never use real user passwords, never create accounts on production, never commit credentials, never reset a password the user may have changed (create a local session another way, or ask).
3. Load realistic data (seed scripts or the user's demo workspace): 0, 1 and many items, long text, big numbers. An empty dashboard proves nothing.
4. If you still can't get in, mark those pages UNVERIFIED. Don't score them.

### Interaction checks (every shared component, on several pages incl. the heaviest)
Actually click: navbar dropdowns, profile/account menu, mobile menu toggle, modals, tabs, accordions, theme toggle. Then check:
- **Scripts loaded twice.** Count how many times each framework script (jQuery, Bootstrap, Alpine, analytics…) loads on the page. Duplicates attach double handlers: a menu that opens and instantly closes.
- **Attribute syntax matches the loaded version.** e.g. Bootstrap 4 `data-toggle` vs Bootstrap 5 `data-bs-toggle`. Read the version from the bundle itself, not the filename.
- **Alignment survived the theme.** Right-aligned nav items still sit right; global resets (`margin: 0 !important`) haven't cancelled utilities like `ml-auto`/`ms-auto`.
- **Fixed headers vs content offset** at every breakpoint, including the expanded mobile menu.

## 2. Critique rubric (score 0–2 each, with one line of evidence)
Use the **Site rubric** below for Persuade/Read/Showcase/Transact surfaces, the **Operate rubric** after it for apps and admin panels.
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

### Operate rubric (apps, dashboards, admin panels)
| # | Check | 2 = pass |
|---|---|---|
| 1 | Direction & brand fit | Built from the product's real colours/identity; reads as this product, not a template |
| 2 | Shell | Sidebar, top bar and both themes redesigned into the same system as the content (not default slate + blue, not "navy + electric blue") |
| 3 | Page frame | One width rule per page type, same left edge, one page-header pattern on every page (contact sheet proves it) |
| 4 | Task path | The main job on each page is obvious and short; primary action placed consistently |
| 5 | Data legibility | Tables scan well: tabular, right-aligned numbers, sticky headers, truncation with full text available |
| 6 | Figures | Numbers in ink; colour only for meaning (overdue, failed, negative); one decimal rule per column; no ₹0 beside ₹0.00 |
| 7 | Charts | Only charts that answer a question; one palette; few per page (`app-track.md` → Charts) |
| 8 | Density | Fits the job and screen; no landing-page type or padding; no cards-in-cards |
| 9 | States | Empty, loading, error, permission, success designed; skeletons scoped |
| 10 | Worst-case data | 0 / 1 / many rows, long names, big numbers, at 390 and the real width |
| 11 | Detail & controls | Alignment, radii, icon stroke, themed controls, focus rings |
| 12 | Interaction | Click checks pass; motion functional only; nothing broken |
| 13 | Colour & contrast | Calm but not colourless; contrast passes in both themes (composite translucent backgrounds) |
| 14 | AI-default check | No KPI card soup with fake deltas, rainbow figures, default sidebar, decorative charts, emoji nav |

Target: ≥ 24/28 with no 0s. Gallery/imagery/Moments lines don't apply to Operate surfaces; don't dock points for them.

## 3. Fresh eyes
Run it twice on large jobs: once on the **before** screenshots (seeds the finding list better than your own audit) and once after round 1. Review as someone who has never seen the project (a fresh subagent if available). Give it the screenshots and the Direction only, not your reasoning. Ask: "What is this product? Who is it for? What still looks AI-generated or generic? What feels unfinished?" Quote its answer verbatim in the report.

## 4. Technical gates
Build, typecheck, lint, tests; console/network clean; Lighthouse (or equivalent) before/after for LCP/CLS/INP proxies and accessibility; keyboard pass; screen-reader spot check of new components; regression inventory (every link, form, handler, route, analytics event).

## 5. Verdict
**SHIP** (rubric target met, gates pass) · **ITERATE** (list exact fixes, then loop) · **UNVERIFIED** (couldn't render — say what's missing). Never claim a check you didn't run. A missing rubric table, fresh-eyes answer or click test means UNVERIFIED.
