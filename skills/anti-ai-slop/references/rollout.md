# Rollout — splitting a big redesign across helpers

Use this when a redesign touches about 15+ pages or templates, or when you hand pages to helper agents (subagents, parallel sessions, teammates). The goal: every page ends up on the same system, nobody edits the same file twice, and every hand-off is checked the same way.

## 1. Before anyone starts
1. **Finish the system on one page first.** Direction check passed (SKILL Step 4), tokens and shared components exist, one representative page is done and approved. Helpers apply a system; they don't invent one.
2. **Freeze the theme files.** One owner (you, the lead) owns `theme.css`/tokens, the base layout, shared includes/partials and shared JS (e.g. `ui-dialog.js`, the tooltip helper). Helpers never edit them. If a helper needs a new shared style, it writes a request in its report; the lead adds it once.
3. **Record the baseline:** `git status --porcelain` to a scratch file; run `inventory.mjs --dump` or keep `--git HEAD` available; take "before" screenshots of every page at the agreed widths.
4. **Group pages by type and by files they share,** not alphabetically:
   - one group per page type (lists/tables, detail, forms, dashboards, settings, auth);
   - pages that include the same partial or share a page-specific stylesheet go in the **same group**;
   - 4–8 pages per group; the heaviest/most-used pages go to the lead or the first group.

## 2. Brief template (copy one per helper)
```
ROLE: You apply an existing design system to a group of pages. You do not design a new one.
PROJECT: <path>   STACK: <e.g. Django templates + Bootstrap 5>   RUN: <command, URL, test login>
PAGES (yours only): <list of templates/routes>
DO NOT EDIT: <theme files, base layout, shared partials, shared JS>, and any page not in your list.
SYSTEM: read DESIGN.md and <theme.css>. Use only its tokens and component classes (.btn, .field, .table, .panel…).
  Reference page that is already done: <route> — match it.
SCOPE: <Elevate / Redesign / Layout-lock>. Layout-lock means: no moving, renaming, regrouping, removing
  or adding controls, nav items or headings.
NEVER: raw <select>/file input/checkbox styling from the OS, alert()/confirm()/prompt() (use uiAlert/uiConfirm),
  title= tooltips (use the tooltip helper), new colours or fonts, !important unless overriding the framework
  in the page's own scope, changes to routes, form names, ids, data-* or on* handlers.
DONE WHEN, for every page in your list:
  1. screenshots at <390 / 1440 / 1920>, light + dark if the app has both, saved as <page>-<width>-<theme>.png
  2. browser console has 0 new JS errors; menus, modals, tabs and the mobile toggle open and close
  3. `node <skill>/scripts/inventory.mjs --git HEAD <your templates>` reports 0 MISSING/RENAMED/REWIRED/IDENTITY
     (and 0 REORDERED/MOVED under Layout-lock)
  4. `node <skill>/scripts/slop-scan.mjs <your templates> --summary` shows no new Tier A
REPORT: files changed; per page: screenshot paths, JS-error count, inventory result; any shared-style
  requests for the lead; anything you couldn't verify (mark UNVERIFIED). No commits, no branch changes.
```

## 3. Hand-off check (the lead, per group)
- Open the helper's screenshots next to the reference page: same content edge, header pattern, buttons, tables, numbers.
- Re-run the inventory diff and the scanner yourself; don't trust the summary alone.
- Click shared components on 2 of its pages.
- Merge any shared-style requests into the theme files once, then ask helpers to switch to the shared class.

## 4. Conflicts
- **Two helpers need the same file:** it belongs to the lead or to one group; the other group requests changes instead of editing.
- **A helper edited a forbidden file:** keep the theme owner's version; port only the intended change, by hand.
- **Pages diverge in style:** the reference page wins; update the diverging page, not the system, unless the lead decides the system needs a new variant (then update DESIGN.md in the same step).
- **Helper can't run the app or sign in:** pages are UNVERIFIED; the lead verifies them before the final report.

## 5. Final pass (the lead)
Contact sheet of all pages at the widest width, full inventory diff over the whole template directory, scanner `--summary` over the whole project, the separate reviewer (SKILL Step 8), then one report with an Undo section.
