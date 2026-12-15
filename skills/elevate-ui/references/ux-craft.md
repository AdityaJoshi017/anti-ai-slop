# UX craft — make the task easy, then make it delightful

Visual polish on a confusing flow is still a bad product. Do this pass on every changed page; in Operate and Transact modes it matters more than visuals.

## 1. Task first
- Write the top 3 user tasks per page. Count steps/clicks for each; remove steps, defaults and fields that aren't needed.
- One primary action per view, visually dominant; secondary actions quieter; destructive actions separated and confirmed (or undoable — undo beats confirm).
- Put the answer to "what is this / what can I do here / what happens next" on the first screen.

- **For tools, the task is the hero.** If people come to search, compare, calculate or look something up, put that input at the top of the home page, working and focused on desktop, with the main action under it. A picture or slogan in its place makes people scroll to start.

## 2. Information architecture & navigation
- Labels in the user's words, not internal jargon. Group by user goals.
- Show where the user is (active nav, breadcrumbs for depth > 2, page titles that match nav labels).
- Workspace/account switchers: a menu button showing current context, list with checkmark, search when > 7 items, "manage" link at the bottom.
- Keyboard: logical tab order, skip link, shortcuts for frequent actions in tools (and show them in tooltips/menus).
- Mobile nav: the 3–5 most important destinations reachable in one tap; menus close on route change and Esc.

## 3. Forms
- Visible labels; helper text for format; examples over rules ("e.g. 22-carat gold rings, ₹18,500").
- Right input types and keyboards (`type`, `inputmode`, `autocomplete`, `enterkeyhint`).
- Validate on blur / on submit, not on every keystroke; errors next to the field, saying what to do; focus the first error; keep user input on error.
- Sensible defaults and remembered choices. Multi-line inputs that grow. Character counters only when there's a real limit.
- Long forms: group into sections, show progress, allow saving drafts.
- Submit buttons show loading, prevent double submit, then confirm what happened (and where to find the result).

## 4. Every state is designed
| State | Must have |
|---|---|
| Empty (first use) | What this area is for + the first action + an example; no sad-face filler |
| Empty (no results) | What was searched/filtered + how to widen it + clear filters button |
| Loading | Skeleton matching the final layout (no CLS), or progress with steps for long jobs |
| Partial / streaming | Show what's ready; mark what's pending |
| Error | What happened in plain words + how to fix + retry; keep user data |
| Success | What happened + next step / link to the result; toast for low-stakes, inline for important |
| Offline / slow | Graceful message; queue actions where possible |
| Permission / locked | Why + how to get access |
| Long-running job (e.g. "Make content") | Immediate acknowledgement, progress with stages, can leave and come back, notification when done |

## 5. Feedback & perceived performance
- Respond within 100ms (press state, optimistic UI where safe).
- Optimistic updates with rollback on failure for low-risk actions.
- Prefetch likely next routes; lazy-load below the fold; reserve space for images/embeds.
- Never block the UI with a full-screen spinner when only one area is loading.

## 6. Worst-case data ("break the UI")
Test every list/card/table with: very long names and words (German, URLs), 1 vs 0 vs 10,000 items, missing images, missing optional fields, RTL and non-Latin scripts (Gujarati, Hindi, Arabic), huge numbers, negative numbers, all-caps input, emoji in user content, slow 3G, 200% zoom. Fix truncation (with full text on hover/focus), wrapping, overflow and alignment.

## 7. Content & microcopy
Concrete nouns and verbs; buttons are verb + object ("Make content", "Upload image"); no exclamation marks in system copy; numbers as numerals; deltas name their comparison ("+12% vs last month"); time-relative labels with absolute time on hover.

## 8. Trust
Real proof only; clear pricing; policies one click away; security/privacy explained where data is entered; contact and support visible in Transact flows.
