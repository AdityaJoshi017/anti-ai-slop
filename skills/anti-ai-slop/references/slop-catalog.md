# Slop catalog — fingerprints of undirected design

Every item is a **diagnostic signal**. Tier A items are never acceptable. Everything else is Tier B (remove unless justified in writing) or Tier C (craft — always fix).

Detection signals (hex values, Tailwind classes) are *examples that commonly appear*, not banned strings. Never global-find-and-replace them; judge each occurrence by its role.

The patterns evolve: when a "fix" becomes popular with models it becomes the next fingerprint (cream + terracotta, Instrument Serif italics, Geist everywhere, neo-brutalism). Watch for the *new* default, not only the old one.

---

## 1. Identity
- Site could belong to any unrelated business; the logo is the only brand element. **Logo-swap test.**
- Unmodified component-library look (stock shadcn/ui, DaisyUI, Bootstrap, MUI defaults).
- Startup-SaaS aesthetic applied to a bakery, law firm, jeweller or school.
- Mechanical imitation of Apple / Linear / Stripe / Vercel as a universal destination.
- Pages that don't feel like the same site.

Fix through content, typography, imagery, composition and color relationships — not by adding decorative "branding".

## 2. Color
| Pattern | Signals |
|---|---|
| Purple→blue / violet→indigo / indigo→cyan / pink→purple gradients as identity | `#667eea→#764ba2`, `from-purple-600 to-blue-600`, `from-violet-500 to-indigo-600`, `#6366F1 #8B5CF6 #EC4899` |
| Tailwind default accent as the "brand" with no reason | `indigo-500/600`, `blue-500/600`, `violet-500`, `#3B82F6 #2563EB` |
| Neon-on-dark | `#000`, `#030712`, `#09090B` (`zinc-950`), `slate-900` + glowing cyan/purple, halos, spotlights |
| The "tasteful" counter-reflex | `#FAF9F6` / beige cream + `#1A1A1A` + muted terracotta / sage |
| Pasted component-library effects | Spotlight/glow-follow cards, beam or animated gradient borders, shimmer text, meteor/particle backgrounds, 3D tilt cards, marquee logo walls (Aceternity/Magic UI-style) used as decoration with no link to the product |
| The "bold" counter-reflex: neo-brutalism | `border: 3px solid #000`, `box-shadow: 4px 4px 0 #000`, one loud yellow/lime/pink, mono headings, tilted stickers |
| Artificial luxury | `#000 / #171717` + gold `#D4AF37`, gold gradients |
| Pastel rainbow | `#FDF2F8 #F3E8FF #DBEAFE #D1FAE5 #FEF3C7`; random pastel badge/icon colors with no meaning |
| Too many accents competing | 3+ saturated hues used decoratively |
| Faint gray text failing contrast | `text-gray-400` on white, `text-white/40` on dark — **Tier A if it fails 4.5:1 for body** |
| Color-only meaning | red/green status with no icon/text — **Tier A** |
| Section background ping-pong | every section a different tint, page feels disconnected |
| Excessive transparency | `bg-white/5`, `/10` everywhere, legibility suffers |
| Colored shadows / glow | `shadow-purple-500/50`, `drop-shadow` glow on buttons |

Pure black/white and untinted neutrals are allowed when deliberate; tinted neutrals are an option, not a law.

## 3. Gradients & lighting
Gradient headlines (`bg-clip-text text-transparent`), gradient buttons, gradient borders, radial spotlights, ambient halos, aurora/mesh backgrounds, blurred color blobs (`blur-3xl` absolute circles), cursor-following glows, animated background gradients.

Keep only when part of a real brand system, real imagery, or data visualization. Don't flatten every gradient automatically either.

## 4. Typography
- Unchosen defaults: Inter, Roboto, Poppins, Montserrat, Open Sans, Lato, Arial, Plus Jakarta Sans, system-ui. (Inter can be right in a dense UI — **if chosen**.)
- The "escape" defaults that are now fingerprints too: **Space Grotesk, Geist, Satoshi, Bricolage Grotesque, DM Sans, Outfit, Manrope** for display; **Instrument Serif, Playfair Display, Fraunces, Cormorant** for "editorial luxury".
- **One italic and/or colored serif word in a sans headline** ("Build software that *scales*") — the #1 current landing-page fingerprint.
- One gradient-colored word per headline.
- Every heading 700–900 weight; crushed `tracking-tighter` everywhere; or wide tracking on body.
- Huge centered headline + gray subtitle + two buttons on every page.
- Tailwind default size ladder (12/14/16/18/20/24/30/36/48/60/72) used as-is, no ratio.
- Body text < 16px for reading; light-gray thin text.
- Line length > ~80ch; everything centered including paragraphs.
- Orphans and ugly breaks in headlines; arbitrary serif/sans mixing.
- Serif to manufacture luxury; monospace to manufacture technical credibility.

## 5. Labels, eyebrows, metadata
- Tiny ALL-CAPS wide-tracked label or pill above **every** heading ("FEATURES", "WHY CHOOSE US", "OUR MISSION").
- Fake technical mono codes: `USER_METRICS_01`, `// SECTION_02`, `[ 01 ]`.
- Decorative section numbering (01 / 02 / 03) with no sequence meaning.
- Middle-dot meta chains everywhere ("5 min · Design · 2024 · AI").
- Arrows glued to every link ("Learn more →").
- Decorative status dots.

Labels that carry real context are fine. Default to sentence case, normal tracking, body face one step smaller. Keep uppercase/mono/numbering when they belong to the visual language or real structure.

## 6. Containers & cards ("card soup")
- Every paragraph/feature/stat inside a card. **Card inside card inside card.**
- Border + radius + shadow on everything; `border-white/10` or `border-gray-200` around every group.
- Identical card heights regardless of content; identical `p-6`/`p-8`.
- `rounded-2xl` on everything.
- `border-l-4` colored side stripe on ordinary content (a pattern for alerts).
- **Coloured top bar on cards** (`border-top: 4px solid <accent>`, `border-t-4`, a bar pseudo-element): the side stripe rotated 90°. Three equal cards, each with an accent bar, a `01` badge, a small label, a title and a paragraph is one of the most common AI sections.
- **Short accent dash before a heading** (a 24–48px coloured bar left of or above the H2): decoration pretending to be structure.
- Cards with hover lift that aren't clickable (false affordance).

Group with proximity, alignment and typography first; use rows, lists, tables, dividers, editorial blocks. Cards are for **independent objects** (products, articles, projects, selectable options). Don't replace soft boxes with sharp boxes.

## 7. Layout & structure
- The universal template applied to any business: **badge → centered hero → 2 CTAs → logo cloud → 3 feature cards → alternating image/text → testimonials → 3-tier pricing ("Most popular") → FAQ accordion → CTA band → giant footer.**
- Identical three-column icon-title-text grids presenting unequal ideas as equal.
- Gratuitous bento grids with filler tiles.
- Same section padding (`py-24`) and same container width on every section — monotonous rhythm.
- Everything centered and symmetric; or the reverse: random asymmetry for "originality".
- Huge empty hero that pushes content below the fold; artificial spaciousness.
- Graph-paper grids / dot matrices / noise behind every hero.
- Marketing layout imposed on an app/dashboard.

## 8. Hero
Announcement pill ("✨ New: AI-powered…"), oversized centered headline with gradient/italic word, generic subline, two mechanically paired buttons, blobs behind, floating cards, **fake browser/OS window frames and fake dashboards with fake data (Tier A if it misrepresents the product)**, avatar stack + "Loved by 10,000+" (Tier A if invented), 100vh with nothing in it.

Choose the hero archetype from the content: product-led, photography-led, editorial/typographic, split, search-first, information-first, immersive story. Some pages need no hero.

## 9. Radius, shadow, elevation
Excessive or identical rounding on unrelated components; pill shape on every control; mismatched inner/outer radii; heavy or colored shadows on ordinary content; shadows on every card; hover shadow jumps; everything floating. Combination alarm: `rounded-2xl + shadow-xl + backdrop-blur-xl + gradient border` on a plain info card.

## 10. Glass & decorative surfaces
`backdrop-blur-md bg-white/5` on elements over nothing; frosted floating navbar by default; noise overlays; particles; floating 3D blobs/glossy plastic shapes; mesh waves; crude inline SVG mascots; spotlight effects.

## 11. Badges, pills, status
Badge above every section; "AI-powered" ✨ labels; pulsing green "LIVE" dot on static pages; fake urgency ("Only 3 left!" when untrue — Tier A); fabricated popularity; random pastel category pills; badges repeating nearby text.

## 12. Buttons & CTAs
Gradient/glow/shimmer buttons; everything pill-shaped; multiple competing primaries; generic labels ("Get started", "Learn more" everywhere); buttons that do nothing (Tier A); links styled as buttons and vice-versa; missing focus/pressed/loading states.

## 13. Icons
24px Lucide/Heroicons outline icon in a 48×48 tinted rounded square above every feature; rockets/lightning/shields/globes/sparkles as metaphors; **emoji as icons** (🚀⚡✨🔒💡 — remove); mixed libraries and stroke widths; misaligned icons; icon-only buttons without accessible names (Tier A).
**Default-Lucide everywhere:** Lucide (or Heroicons) straight out of the box, 24px, 2px stroke, the same `Sparkles`/`Zap`/`Shield`/`Rocket` picks every AI app uses. The set is fine; the untouched defaults are the tell. Fix: choose the family on purpose (Lucide, Phosphor, Iconoir, Tabler, or the brand's own), match stroke to the type weight (often 1.5px; thinner for light display type, heavier for bold UI), size icons to the text they sit next to (usually 16–20px in UI), and draw custom icons only for the 1–2 signature spots.

## 14. Imagery
Generic AI illustrations, uncanny AI people, unrelated office stock, glossy 3D objects, repeated images, bad crops, distorted aspect ratios, heavy color overlays, inconsistent photo direction. Prefer real product screenshots, real photography, meaningful diagrams. Licensed stock is acceptable when relevant and honest. When real assets are missing, **flag the asset need** rather than filling with generic art.

## 15. Copy
See `copy.md`. Buzzwords (unlock, elevate, supercharge, seamless, revolutionize, empower, next-gen, cutting-edge, game-changer, delve, all-in-one, "where X meets Y", "built for the future"), "Why Choose Us / How It Works / Everything you need to…" titles, three-part slogans, buzzword—em-dash—benefit headlines, abstract noun stacks, identical sentence rhythm, copy that could describe any business.

## 16. Fabricated credibility — Tier A
Invented: customer counts, growth, testimonials, ratings, reviews, awards, partners, client logos, certifications, revenue, performance stats, uptime, history, case results, availability, scarcity. Generic avatar + invented quote. Round "10x / 99.9% / 10,000+" theatre. Remove known fakes, flag uncertain ones, keep verified ones.

## 17. Motion
Fade-up-on-scroll on every element; hover lift+scale on every card; pulsing CTAs; infinite floating objects; animated gradients; particles; animated counters of fake numbers; parallax everywhere; custom cursors; scroll hijacking; long preloaders; page transitions on every click; `transition: all`; animating layout properties without need; no `prefers-reduced-motion` fallback (Tier A); content invisible until JS runs (Tier A for marketing content). See `motion.md` for what to do instead.

## 18. Navigation & footer
Floating glass pill nav by default; oversized nav; too many CTAs in nav; weak active states; essential links hidden in mobile; mega-menu for 5 pages; enterprise footer for a 3-page site; dead social links; empty newsletter forms; broken legal links.

## 19. Forms
Placeholder-only labels; no visible focus; inconsistent input heights; missing validation; vague errors; fake success (Tier A); decorative icons inside every field; wrong mobile keyboard types (`type`, `inputmode`, `autocomplete`).

## 20. Dashboards & data
Oversized KPI cards with fake deltas; decorative charts; random metric colors; misleading trend arrows; wrong chart types; marketing headings in operational UI; too much whitespace; weak table hierarchy; misaligned numbers (use `tabular-nums`, right-align numerics); invented data for balance (Tier A).
**Completion slop:** a finished test, order or upload shown as three equal stat cards, confetti and "🎉 Great job!". Fix: one hero number, units dimmed, earned badges only, one chart that explains the result, quiet next actions (elevate-ui `ux-craft.md` §5c).

## 21. Engineering slop
Hardcoded colors/fonts in components; arbitrary values (`mt-[37px]`) everywhere; duplicate components; competing icon libraries; heavy animation libs for trivial fades; `!important` wars; fragile absolute positioning; fixed heights on text containers; z-index 9999; `overflow-x: hidden` masking a real overflow bug; `100vw` causing scrollbar overflow; dead CSS/assets; inconsistent breakpoints; competing design systems.
`100vh`/`h-screen` heights (cut off by mobile browser bars; use `dvh`); a pile of arbitrary z-index values instead of a small scale; paste blocked in inputs (Tier A); italic used on a web font that loads no italic, so the browser fakes it (load the real one or `font-synthesis: none`).

## 21b. Raw browser & OS controls ("Windows/Chrome default look")

The fastest tell of an unfinished site: controls that look like the operating system drew them. A carefully styled page with a grey Windows "Choose File" button or a bright-blue OS dropdown list looks like a prototype.

| Raw control | Tell | Fix (keep it accessible) |
|---|---|---|
| `<select>` dropdown | OS-blue highlighted list, system font, square popup that ignores the theme | Style the closed state fully (`appearance: none`, own chevron, tokens). For the open list use customizable select (`appearance: base-select` + `::picker(select)`) where supported, else a proper listbox component (React Aria, Radix, Headless UI, Ark, Melt, or a hand-built ARIA listbox with arrow keys, type-ahead, Esc, Home/End). On touch devices the native picker sheet is good UX — keep it there, style only the closed state. |
| `<input type="file">` | Grey "Choose File / No file chosen" button | Visually hide the input (not `display:none`; keep it focusable), use a styled `<label>` button and a drop zone with drag-over state, accepted types and size limit, file chip with name, size, preview thumbnail for images, remove button, upload progress, and clear error text. |
| Checkbox / radio / switch | OS-blue squares and dots | At minimum `accent-color: var(--color-accent)`; better, `appearance: none` with custom drawing and visible focus/checked/indeterminate/disabled states. Switches get `role="switch"`. |
| `<input type="date/time/color/range/number">` | OS pickers, spinner arrows, default sliders | Style the field; custom range track/thumb; hide number spinners when not useful; use a themed date picker when dates are central to the product. |
| Scrollbars | Thick grey Windows scrollbars inside panels and dropdowns | `scrollbar-width: thin; scrollbar-color: <thumb> <track>`, `scrollbar-gutter: stable` to prevent layout jump. Never hide scrollbars where content scrolls. |
| `alert()` / `confirm()` / `prompt()` | Browser modal with the site URL in it | Themed `<dialog>` with focus management, Esc, clear actions. |
| `title=""` tooltips | Delayed yellow/grey OS tooltip | Custom tooltip (anchor positioning or a library) — or better, a visible label. |
| Default focus ring | Mismatched blue/black outline | Designed `:focus-visible` ring using `--color-focus`, offset, ≥ 3:1 contrast. Never just remove it. |
| Autofill | Pale yellow/blue field background | Style `:autofill` / `:-webkit-autofill` to match the theme. |
| Text selection, caret | Default blue highlight | `::selection` and `caret-color` from the palette. |
| Search input | Default clear "×" and magnifier mismatch | Own clear button and icon, or `-webkit-search-cancel-button` styled/hidden. |
| Default links | Browser-blue, purple visited | Link color and underline style from tokens; visited only if meaningful. |
| Disabled controls | Washed-out OS grey | Designed disabled state that still passes non-text contrast where needed. |

Ready-to-use recipes: `controls.md`.

Rules:
- Never trade accessibility for looks. A custom control must match native keyboard, screen-reader and form behavior (labels, `name`, form submission, validation, `required`).
- Prefer progressive enhancement: native element underneath, styling on top. Use the project's existing component library before writing a new one.
- Every page must be checked with the dropdowns open, a file selected, a checkbox checked and a field autofilled.

---

## 22. Before → After — how to fix what you detect

Detection is half the job. These are default corrections; adapt each to the chosen direction.

| Before (slop) | After (craft) |
|---|---|
| Purple→blue gradient hero background | Solid canvas from the brand palette; drama from scale, photography or one strong color field |
| `bg-clip-text` gradient headline | Solid ink headline; emphasis via size, weight or line break placement |
| One italic/colored serif word in a sans headline | Whole headline in one voice; if contrast is wanted, make it structural (a full second line in the display face) |
| Neon glow on dark | Lifted surface layers (+4–8% lightness), hairline borders, one desaturated accent |
| Cream + terracotta "tasteful" reflex | Palette derived from the product's real material, photography or logo |
| Neo-brutalism chosen to look "not AI" | Keep raw/print energy only if the product earns it (zine, print shop, dev tool); then take it from the real craft (riso misregistration, stamp, ticket) not the trend kit |
| Eyebrow pill above every H2 | Delete it; if context is needed, a sentence-case label in the body face, one step smaller |
| `USER_METRICS_01` mono labels | Plain-language label; mono only for real code, IDs or data |
| Three identical icon cards | One lead feature large + a compact list of the rest; or a comparison table |
| Three equal cards with coloured top bars, `01/02/03` badges and a label above each title | Drop the boxes: a plain list or a 3-column text block on the page with a hairline between items, titles that say the point, no numbers unless the order matters; if one principle matters most, make it the large one |
| Accent dash before the section heading | Delete it; let size, weight and space make the heading a heading |
| Icon in tinted rounded square | Icon inline with the label at text size — or no icon |
| Emoji as icons | One consistent icon set, or typography alone |
| Default 24px / 2px-stroke Lucide on everything | Stroke matched to type weight, size matched to text, custom icons for the signature spots |
| Card inside card | Flatten: outer group by spacing + heading, inner items as rows separated by hairlines |
| `border-l-4` stripe on content | Remove; reserve stripes for real callouts/alerts |
| Bento grid of filler | Grid sized by content importance, or a simple editorial sequence |
| `py-24` on every section | Rhythm tokens: tight bands, loose statement sections, full-bleed media |
| Glass navbar over flat color | Solid nav, hairline bottom border on scroll |
| Blur blobs / grid-paper backgrounds | Remove; use real imagery or nothing |
| Fake browser frame with fake chart | Real product screenshot at real resolution, or a clear diagram |
| "Trusted by 10,000+ teams" (unverified) | Remove, or `[NEEDS REAL DATA]` |
| Synthetic testimonial | One real quote with name, role, company and permission — or none |
| "Unlock / Supercharge / Seamless" | The concrete capability, named integration, measured outcome |
| "Why Choose Us" | A heading stating the actual point |
| Fade-up on every section | Content visible by default; 2–4 meaningful reveals per page |
| Hover lift + shadow on every card | Image zoom inside frame + title underline on *clickable* cards only |
| Pulsing "LIVE" dot | Remove unless bound to a real live state |
| `transition: all` | Explicit properties: `transition: opacity 200ms, transform 200ms` |
| Grey OS "Choose File" button | Styled label button + drop zone + file chip with preview and remove |
| OS-blue `<select>` popup list | Themed closed state + customizable select / accessible listbox; native sheet kept on touch |
| `alert()` / `confirm()` | Themed `<dialog>` |
