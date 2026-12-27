# Craft checklist — where "good" becomes "premium"

A site can pass a screenshot review and still feel cheap in use. Go through this list on the representative screen, then site-wide.

## 1. Diagnostic tests
| Test | Question |
|---|---|
| Logo swap | Could a competitor put their logo on this and nothing would feel wrong? |
| Squint | Blurred, is the hierarchy and the primary action obvious? |
| Decoration removal | Remove an effect — does anything get worse? If not, keep it removed. |
| Container necessity | Does this content need a box, or would space/alignment do? |
| Color necessity | Does this color mean something? |
| Typography-only | Without backgrounds/borders, is the hierarchy still clear? |
| Content specificity | Could this copy describe another business? |
| Five-second | Does a first-time visitor know what this is and what to do? |
| Density | Is the amount of information right for the task? |
| Affordance | Are interactive things obviously interactive, and static things obviously not? |
| Consistency | Do similar things look and behave the same everywhere? |
| Mobile recomposition | Does mobile feel designed, not squashed? |
| Authenticity | Is every claim, image, number and logo real? |
| Motion | Is motion felt rather than noticed? Does any of it delay the user? |

These are heuristics, not user research.

## 2. Micro-details
- **Alignment**: shared left edges; baselines aligned across columns; icons optically centered with text (often 1px nudges); numbers right-aligned in tables.
- **Type**: no orphans/widows in headings; balanced wraps; correct quotes/apostrophes (’ “ ”), en/em dashes, ellipsis (…), non-breaking spaces between number and unit; no faux bold/italic; consistent case.
- **Spacing**: inner < outer; equal gaps in equal groups; no doubled margins; section rhythm intentional.
- **Borders**: one hairline weight and color system; no double borders where containers meet.
- **Radius**: nested radii correct (inner = outer − padding).
- **Images**: correct aspect ratio (`aspect-ratio` + `object-fit`), focal point kept on mobile crops, consistent color grade, `width/height` set (no CLS), modern formats (AVIF/WebP), `srcset/sizes`, `loading="lazy"` below fold, `fetchpriority="high"` on hero image.
- **Icons**: one library, one stroke weight, consistent size per context, `aria-hidden` when decorative, label when functional.
- **Buttons**: optical padding (text looks centered — account for cap height vs descenders, icons often need 1–2px less padding on their side); consistent height per size; label never wraps; icon-label gap consistent; loading doesn't change width.
- **Forms**: visible labels; helpful placeholders only as hints; correct `type`/`inputmode`/`autocomplete`; errors next to fields, described by `aria-describedby`; focus moves to first error on submit.
- **Tables**: sticky header when long; `tabular-nums`; zebra or hairlines (not both heavily); mobile strategy (scroll with shadow cue, or stacked rows).
- **Navigation**: clear active state; skip link; mobile menu traps focus and closes on Esc; sticky header doesn't cover anchor targets (`scroll-margin-top`).
- **States**: empty (helpful, with next action), loading (skeleton matching layout), error (what happened + how to recover), success (what happened), disabled (why, when possible).
- **Overflow**: long words/URLs (`overflow-wrap: anywhere` where needed), long names truncated with title/tooltip, no horizontal page scroll at any width.
- **Favicons & meta**: favicon set, theme-color, social share image consistent with the new design.
- **Selection & scrollbars**: `::selection` uses brand colors with contrast; custom scrollbars only if subtle.
- **Dark mode** (if present): semantic tokens, elevated surfaces lighter, images not glaring, contrast checked.

## 3. Responsive
Inspect 320, 375, 390, 768, 1024, 1280, 1440, 1920 and in-between. Recompose (reorder, change grid, change type scale), don't just stack. Touch targets ≥ 44px. No hover-only information. Tables, modals, sticky bars and dropdowns checked on small screens. Large screens: content doesn't stretch to unreadable widths. Zoom 200% works. Landscape phone works. **Laptop fit at 100% zoom:** check 1280×720 and 1536×864 (Windows laptops at 125–150% scaling); the hero and primary action fit in the first screen, and nothing looks oversized. If it only looks right at 80% zoom, step down display type, padding and media heights (use height-aware `clamp()`/`svh` or `max-height` queries).

## 4. Accessibility (WCAG 2.2 AA)
Semantic HTML and landmarks; one h1, logical heading order; keyboard path through everything; visible `:focus-visible` (≥ 3:1, not removed); accessible names for icon buttons; alt text that means something (empty `alt=""` for decorative); contrast as per design-system; reduced motion; dialogs with focus management; error identification; no color-only status; target size ≥ 24×24 CSS px; text resize and reflow to 320px; `lang` attribute; no autoplaying audio; autoplay video muted with pause control.

Don't claim full compliance without testing; report what was checked.

## 5. Performance
Measure before/after where tooling allows (Lighthouse, WebPageTest, the framework's analyzer). Check: image weight, font count/weight, render-blocking CSS/JS, JS bundle size, third-party scripts, animation cost, large blur/backdrop areas, video backgrounds (poster + lazy + `preload="none"`), DOM size. Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (field, 75th percentile). Don't invent numbers.

## 6. Functional integrity
Build, typecheck, lint, tests. Console and network clean (or pre-existing errors listed separately). Every inventoried link, route, form, handler, auth/checkout step, analytics event still works. Don't edit unrelated tests to make them pass.
