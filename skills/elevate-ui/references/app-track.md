# App track — signed-in dashboards, admin panels, tools

Apps are used, not browsed. People come back daily to get a task done. Slop in an app looks like a landing page wearing a dashboard costume: giant cards, empty space, decorative charts, gradients and entrance animations on screens people open 50 times a day.

## What to skip from the main skill
Heroes, landing-page section order, testimonials, logo walls, pricing tables, "one idea per screen", scroll reveals, signature hero moments, marketing copy rules about headlines. Ignore the "marketing-page defaults" block entirely.

## What still applies
Tier A rules (no fake data, nothing broken, accessibility), raw OS controls (§21b — apps have the most selects, file inputs and checkboxes), tokens, typography, color discipline, states, the preservation contract.

## Layout-lock (mature apps with existing users)
Default for REDESIGN of a signed-in app unless the user says the layout may change. Users have muscle memory: an ops person who clicks "Export" in the top-right 40 times a day loses time when it moves.
- **Allowed:** colour, spacing, alignment, borders, radius, type size/weight, numerals, states (hover, focus, disabled, loading, error), themed controls, responsive fixes, contrast fixes, sticky headers, density options.
- **Needs explicit approval:** moving, regrouping, renaming, re-iconing, removing or adding controls, nav items, tabs or headings; changing what a page shows first.
- **Check:** `node scripts/inventory.mjs --git HEAD <templates>` (or before/after dirs) after each page group. It must report no MISSING, RENAMED, REWIRED, IDENTITY, REORDERED or MOVED. Anything you believe should move goes into the report as a proposal with a before/after sketch, not into the code.

## App-specific slop
| Slop | Fix |
|---|---|
| Oversized KPI cards with decorative sparklines and fake "+12%" deltas | Compact stat row; real numbers only; deltas name their comparison ("vs last week"); no delta if there is no data |
| Everything in a card, cards in cards | Page = header + toolbar + content region; group with spacing and hairlines; cards only for genuinely separate objects |
| Landing-page type scale inside the app (48px page titles) | App scale: page title ~20–28px, section ~16–18px, body 14–16px, dense tables 13–14px |
| Huge padding and empty space | Density appropriate to the task; comfortable and compact options for tables |
| Gradient/glow buttons, glass sidebars | Solid, quiet chrome; one accent for primary actions and selection |
| Fade/slide entrance on every page or panel load | No entrance animation on routine navigation; motion only for state changes (open/close, add/remove, reorder, toasts) at 100–200ms |
| Decorative charts, rainbow series colors | Charts only where they answer a question; one hue with tints, plus a highlight color; labeled axes; tabular numbers |
| Empty states with an illustration and "Nothing here yet 🎉" | What this area does + the first action + an example input |
| Spinners that block the whole page | Skeletons that match the layout, scoped to the loading region |
| Sidebar with emoji or random colored icons | One icon set, one size, consistent stroke; active state obvious |
| Default OS dropdown for workspace/account switching | Menu button with current workspace, list with checkmark, search for many items |
| Mystery-meat icon buttons | Label or tooltip plus `aria-label`; keyboard shortcuts shown in menus |

## Charts and figures
- **Figures are ink.** Don't colour numbers by column (green money, blue %, purple averages). Colour only where it means something: overdue, failed, negative, over limit.
- One decimal rule per column (₹0 or ₹0.00, never both in one table); tabular numbers, right-aligned; units in the header, not every cell.
- Charts only where they answer a question someone on this page actually asks. One palette from the brand: a single accent for single-series charts, tints of one hue for multi-series, colour reserved for meaning. Labelled axes, no 3D, no gradients.
- About two charts per page at most; tables lead on working pages, charts go below the table or behind a toggle. Removing a chart is a product decision: register it, don't delete it.
- A KPI row beats a row of KPI cards: one ruled line of label + figure, comparison named ("vs last month") or none.

## App layout norms
- Sidebar ~220–280px (collapsible), built from the product's own colours, not default slate + blue. Content max width ~1440–1600px, or full width for tables.
- **One page frame:** one width rule per page type (e.g. tables full width; detail and form pages one shared capped width with the same left edge) and one page-header pattern on every page. Mixed `max-w-*` per page is the most common big-app tell.
- Page structure: title + one-line description (optional) → toolbar (filters, search, primary action on the right) → content.
- Tables: sticky header, right-aligned numbers with `tabular-nums`, row hover, truncation with full text on hover or focus, sortable headers, a responsive strategy (horizontal scroll with an edge shadow, or stacked rows on phones).
- Forms: labels above fields, logical groups, primary action bottom-left or bottom-right consistently, inline validation, saved state shown.
- Keyboard: focus order, Esc closes, Enter submits, shortcuts for frequent actions.

## Verify the busy pages
Signed in (see SKILL Step 2), with realistic data: an inbox with 0, 1 and 50+ items, long titles, review queues with mixed states, usage tables with large numbers. Check at 390 and 1440 at minimum. Phones: tables and toolbars must stay usable, not just shrink.
