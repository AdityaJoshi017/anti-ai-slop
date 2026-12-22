# Design system — tokens first, components second

Refine the project's existing mechanism (CSS variables, Tailwind theme, CSS-in-JS theme, SCSS vars). Don't add a competing system. Don't tokenize genuine one-off artistic values.

**Tailwind v4 gotchas:** theme lives in CSS (`@theme { --color-…; --font-… }`), not `tailwind.config.js`. Custom classes you write must go in `@layer components` (or be declared with `@utility name { … }`) or utilities won't be able to override them, and unlayered CSS beats every utility, which is why a plain `.rail-sm {}` rule seems to "ignore" `md:` classes. Put resets and global focus/selection styles in `@layer base`. Check with devtools which layer won before fighting specificity.

## 1. Token skeleton (adapt names to the project)

```css
:root {
  /* color — semantic roles, never raw hex in components */
  --color-canvas: …;          /* page background */
  --color-surface: …;         /* grouped areas */
  --color-surface-raised: …;  /* menus, popovers, dialogs */
  --color-ink: …;             /* primary text */
  --color-ink-muted: …;       /* secondary text — must still pass 4.5:1 */
  --color-ink-subtle: …;      /* captions/meta — check contrast */
  --color-border: …;
  --color-border-strong: …;
  --color-accent: …;          /* primary action, links, active */
  --color-accent-ink: …;      /* text on accent */
  --color-accent-hover: …;
  --color-focus: …;
  --color-success: …; --color-warning: …; --color-danger: …; --color-info: …;

  /* type */
  --font-display: "…", <fallback stack>;
  --font-text: "…", <fallback stack>;
  --font-mono: "…", ui-monospace, monospace;   /* only if needed */

  /* fluid type scale — example ratio ~1.25 */
  --step--1: clamp(0.83rem, 0.80rem + 0.15vw, 0.90rem);
  --step-0:  clamp(1.00rem, 0.96rem + 0.20vw, 1.125rem);
  --step-1:  clamp(1.25rem, 1.17rem + 0.40vw, 1.50rem);
  --step-2:  clamp(1.56rem, 1.42rem + 0.70vw, 2.00rem);
  --step-3:  clamp(1.95rem, 1.70rem + 1.25vw, 2.75rem);
  --step-4:  clamp(2.44rem, 2.00rem + 2.20vw, 3.75rem);
  --step-5:  clamp(3.05rem, 2.30rem + 3.75vw, 5.50rem);

  /* space — base 4px, used with deliberate variation */
  --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 0.75rem; --space-4: 1rem;
  --space-6: 1.5rem;  --space-8: 2rem;   --space-12: 3rem;   --space-16: 4rem;
  --space-24: 6rem;   --space-32: 8rem;
  --section-tight: clamp(3rem, 6vw, 5rem);
  --section-loose: clamp(5rem, 12vw, 10rem);

  /* shape & depth */
  --radius-sm: …; --radius-md: …; --radius-lg: …;   /* 2–3 values max */
  --shadow-1: …;  --shadow-2: …;                    /* only for floating layers */

  /* layout */
  --container: 1200px;   /* tune to tone */
  --measure: 66ch;
  --gutter: clamp(1rem, 4vw, 3rem);

  /* motion (see motion.md) */
  --dur-1: 120ms; --dur-2: 200ms; --dur-3: 320ms; --dur-4: 600ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);

  /* z-index scale — no 9999 */
  --z-base: 0; --z-sticky: 10; --z-dropdown: 20; --z-overlay: 30; --z-modal: 40; --z-toast: 50;
}
```

For dark mode, redefine the same semantic roles under `[data-theme="dark"]` / `prefers-color-scheme`. Components never know which theme they're in.

## 2. Color rules
- One disciplined primary accent by default. More hues only with a role (brand system, categories, data viz).
- Neutrals: pure or tinted — decide deliberately. A slight tint toward the brand hue usually adds warmth/cohesion.
- Color states: hover/pressed = lightness shift, not new hue.
- Contrast: body ≥ 4.5:1; large text (≥ 24px, or ≥ 18.66px bold) ≥ 3:1; UI boundaries/icons/focus ≥ 3:1. Compute it, don't eyeball.
- Never encode status by color alone — pair with icon or text.

## 3. Typography rules
- Semantic roles: display, h1–h4, lead, body, small, label, caption, code, numeric.
- Body 16–18px for reading (15–16 fine in dense app UIs); line-height 1.5–1.7 body, 1.0–1.2 display.
- **Tracking scales with size:** about −0.005em at 24px, −0.015em at 48px, −0.025em at 96px; never past −0.04em (letters touch). Body stays at 0 (as drawn). Small caps/uppercase labels go the other way, ~+0.08em, on a word or two only.
- **One scale on one ratio:** ~1.2 for apps/dense UI, 1.25 for most product UI, 1.333 for expressive sites. 5–7 sizes total; nothing in between. Two sizes that are close look like a mistake.
- **Hierarchy from weight and colour before size:** one 14px size can hold three tiers (value 600/ink, label 500/ink-muted, meta 400/faint).
- **Real styles only:** `font-synthesis: none`, and load the real italic/bold you use, or don't use them. A browser-faked italic (slanted roman) or faked bold looks cheap.
- **Choose fonts from three feeling words** for the brief (e.g. "calm, exact, warm"), never "clean, modern". Swap test: set the headline in Inter; if nothing changes, the font isn't doing anything. A law firm and a kids' app should never be able to swap fonts. Free faces with character to consider (Google Fonts / Fontshare): Gloock, Young Serif, Familjen Grotesk, Big Shoulders, Funnel Display, Kalnia, Literata, Tanker, Melodrama.
- Headings usually one weight; hierarchy from size and space, not from 5 weights.
- `text-wrap: balance` for headings, `text-wrap: pretty` for paragraphs; check breaks at every width.
- `font-variant-numeric: tabular-nums` for tables, prices, counters.
- Hanging punctuation / optical margin on big quotes when possible.
- **A system font can be a choice.** A deliberate system stack is fine when the audience is known, e.g. a Windows desktop/internal app for staff → `"Segoe UI Variable", "Segoe UI", system-ui, sans-serif`, or a native-feeling tool on Apple devices → `-apple-system, system-ui`. Write the reason in DESIGN.md as a `Type:` line (e.g. `Type: Segoe UI Variable — staff use this on Windows all day; native rendering at 13–14px`). `slop-scan.mjs` accepts the system font when that line exists. Without a reason it's "unchosen typography".
- Load fonts efficiently: `woff2`, subset, `font-display: swap`, preload the display face used above the fold, metric-matched fallback (`size-adjust`) to avoid CLS.

## 4. Space & layout rules
- Proximity communicates relationship: inner spacing < outer spacing, always.
- Vary section padding by purpose (`--section-tight` vs `--section-loose`), don't use one value everywhere.
- Container + measure + gutter tokens. Content max-width for prose; full-bleed allowed for media.
- Prefer CSS grid with named areas / `minmax(0, 1fr)` tracks; `min-width: 0` on flex/grid children that hold text.
- Container queries for components that live in different widths.

## 5. Shape & depth rules
- Radius chosen by tone (0–4px sharp/editorial, 6–10px neutral, 16px+ soft/playful). Inner radius = outer radius − padding − border width; skip the rule when padding is uneven or above ~24px.
- Pills only for genuinely pill-like things (tags, toggles), not every button by reflex.
- Elevation only for things that float over content: menus, popovers, dialogs, sticky bars, toasts.
- Separate content with space and hairlines (1px `--color-border`) before shadows.
- **One depth strategy per product, written in DESIGN.md:** borders-only, subtle shadows, layered shadows, or surface-colour shifts. Never mix them on one surface (a bordered card next to a shadowed card next to a tinted card reads as three templates). Dark mode: lift surfaces by lightness (+4–8% per level) and lean on rgba borders (white .06–.12).

## 6. Component checklist
**Checkpoint before writing any component** (a few lines in your head or the PR, not in the UI):
```
Intent:     who uses it / what they must do / how it should feel
Focal:      the one element that wins, and how (size, weight, contrast, space)
Palette:    which tokens, and why
Depth:      the product's one depth strategy
Surfaces:   which elevation level
Type:       roles + size/weight/colour levers
Spacing:    base unit + density
```
If a line has no *why*, it's a default: decide it or match the existing pattern. On big codebases, find a nearby component that already works and match its tokens instead of inventing.

For every shared component define: anatomy, sizes, variants, and the states that apply — default, hover, focus-visible, active/pressed, disabled, loading, error, success/selected, empty. Keep heights consistent across buttons/inputs/selects in the same row. Icon size and stroke consistent; icon + label optically centered.
