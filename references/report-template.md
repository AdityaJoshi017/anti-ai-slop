# Report template

Keep it concise. Explain decisions, not every cosmetic tweak. Never report a check you didn't run.

```markdown
## Mode
AUDIT | POLISH | DISTILL | REDESIGN | NEW BUILD

## Understanding
- Business / category:
- Audience:
- Primary action(s):
- Existing brand traits kept:
- Rendered and inspected: yes (widths …) | no (why)

## Audit
| # | Location | Pattern | Why it's wrong here | Tier | Severity | Fix |
|---|---|---|---|---|---|---|

Systemic issues first, then page-level, then details.

## Direction
- Options considered (most → least expected): 1… 2… 3… 4…
- AI-default option and why rejected (or why kept):
- Chosen tone in specific words:
- Signature element:
- Palette (role → value → contrast on canvas):
- Type (display / text, sizes, why):
- Motion character:

## Top slop removed (Before → After)
| Before | After | Where |
|---|---|---|

## Changes
- System (tokens, global styles):
- Shared components:
- Pages:
- Motion:
- Copy:
- Dependencies added/removed (and why):

## Tier-B patterns intentionally kept
| Pattern | Where | Reason |

## Preserved
Routes, forms, handlers, integrations, brand assets, legal/factual content confirmed intact.

## Verification
| Check | Result | Evidence |
|---|---|---|
| Build / typecheck / lint / tests | | |
| Visual (widths) | | screenshots |
| Accessibility | | what was checked |
| Performance | | before → after, tool |
| Functional regression | | inventory diff |
| slop-scan.mjs | | remaining hits + justification |

## Scorecard (evidence-based, optional numbers)
Brand identity · Typography · Color · Layout & hierarchy · Components · Spacing & alignment · Content authenticity · Imagery & icons · Motion · Accessibility · Responsive · Performance · Functional integrity
For each: before → after, with one line of evidence.

## Open items
- [NEEDS REAL DATA: …]
- Questions for the owner:
- Unverified:

## Verdict
SHIP | FIX | REBUILD SECTION | RECAPTURE | UNVERIFIED — one line why.
```
