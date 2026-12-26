# Visual richness — texture, depth, imagery and Moments

Rich ≠ busy. Spend richness at 1–2 **Moments**; keep everything around them calm so they land. Every effect must come from the World line of the Direction, respect reduced motion, and not hurt LCP/INP/CLS.

## 1. Texture (so nothing looks like flat plastic)

**Film/paper grain overlay** — tiny, static, cheap:
```css
.grain { position: relative; isolation: isolate; }
.grain::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: .08; mix-blend-mode: multiply;   /* use soft-light/overlay on dark */
}
```
Use on heroes, color fields and photography frames — not on text-dense areas.

**Tonal gradients within one hue** (depth without the AI rainbow):
```css
.field { background:
  radial-gradient(120% 80% at 20% 0%, color-mix(in oklch, var(--color-accent) 18%, var(--color-canvas)) 0%, transparent 60%),
  var(--color-canvas); }
```

**Material surfaces from the World**: paper (warm off-white + grain + 1px deckle shadow), metal (subtle linear sheen on hover), stone (noise + low-contrast mottling), fabric (fine repeating pattern at 3–5% opacity), glass (only if requested — see resources).

## 2. Depth & light
- **Real shadows**: offset + soft blur + low opacity, stacked:
  `box-shadow: 0 1px 1px rgb(0 0 0/.05), 0 4px 8px -2px rgb(0 0 0/.08), 0 16px 32px -8px rgb(0 0 0/.10);`
  Shadow color tinted toward the canvas hue on colored backgrounds. No zero-offset colored halos.
- **Layering**: overlap an image over a color block, a caption over an image edge, a sticky label over scrolling content. Depth from composition beats depth from shadows.
- **Light direction**: keep highlights/shadows consistent (light from top-left, for example).
- **Inner radius = outer radius − padding**, never below ~4px.

## 3. Imagery treatments
```css
/* Duotone: image lights → --duo-light, image darks → --duo-dark (dark must be darker than light) */
.duotone { --duo-light: var(--color-canvas); --duo-dark: var(--color-accent);
  position: relative; isolation: isolate; background: var(--duo-light); }
.duotone img { display:block; width:100%; mix-blend-mode: multiply; filter: grayscale(1) contrast(1.35) brightness(1.1); }
/* Works best on high-contrast photos with clear lights and darks; mid-tone images turn muddy — tune contrast/brightness per image set. */
.duotone::after { content:""; position:absolute; inset:0; background: var(--duo-dark); mix-blend-mode: lighten; pointer-events:none; }

/* Art-directed frame + caption */
.frame { padding: .5rem; background: var(--color-surface); box-shadow: var(--shadow-1); rotate: -1.2deg; }
.frame figcaption { font-size: var(--step--1); color: var(--color-ink-muted); padding-top: .5rem; }

/* Masked reveal shape from the World (e.g. arch for architecture/bakery windows) */
.arch { clip-path: inset(0 round 999px 999px 0 0); }
```
Always: `width`/`height` or `aspect-ratio`, `object-fit: cover`, `object-position` set to the focal point, AVIF/WebP, `srcset`, `fetchpriority="high"` for the hero image, `loading="lazy"` below the fold.

## 4. Type as image
- **Oversized display line** that bleeds to the edges on desktop (`font-size: clamp(3rem, 11vw, 10rem)`), wraps cleanly on mobile.
- **Numerals as graphics**: prices, years, stats (real ones) set huge in the display face.
- **Mixed scale in one composition**: one giant word + small precise caption.
- **Outlined / stroke text** only if the World justifies it (signage, sport).
- **Marquee** only for real content (e.g. a list of real stockists), slow, pausable, `prefers-reduced-motion` stops it.

## 5. Moments — recipes

Pick 1–2 per page (Persuade/Showcase), 0–1 for Transact, 0 for Operate/Read.

### A. Split-line headline reveal (any kind)
```html
<h1 class="reveal-lines"><span><span>Hand-set gold,</span></span><span><span>made in one room.</span></span></h1>
```
```css
.reveal-lines > span { display:block; overflow:clip; }
.reveal-lines > span > span { display:block; }
.js .reveal-lines > span > span { translate: 0 105%; }
.js .reveal-lines.is-in > span > span { translate: 0 0; transition: translate 900ms cubic-bezier(.16,1,.3,1); }
.js .reveal-lines.is-in > span:nth-child(2) > span { transition-delay: 90ms; }
@media (prefers-reduced-motion: reduce) { .js .reveal-lines > span > span { translate: none; transition: none; } }
```
Add `.is-in` on load for the hero (after fonts are ready: `document.fonts.ready.then(…)`), via IntersectionObserver elsewhere. Text is in the DOM and readable without JS. GSAP's SplitText (free since 2025) handles automatic line splitting and re-splitting on resize.

### B. Masked media reveal on scroll (CSS only, progressive)
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .media-reveal { animation: media-in linear both; animation-timeline: view(); animation-range: entry 5% cover 40%; }
    @keyframes media-in { from { clip-path: inset(12% 8% round 12px); scale: 1.08; } to { clip-path: inset(0 round 0); scale: 1; } }
  }
}
```

### C. Pinned scroll story (process, walkthrough, before/after)
CSS-first: a two-column section where the media column is `position: sticky; top: 10vh;` and text steps scroll past; an IntersectionObserver swaps the active media with a crossfade. For scrubbed timelines use GSAP ScrollTrigger (`pin: true, scrub: 0.5`). Always provide a non-pinned stacked layout on mobile and under reduced motion.

### D0. Product object extras (ask first, always switchable)
The thing only this product could have, made interactive: a keyboard that lights up as people type on a typing site, a vinyl that spins on a music site, a ball on a football site, a stamp on a print shop. Memorable when it fits, annoying for some people. Rules:
- **Ask the user first.** Suggest one object from the product's World in one line ("I could add an interactive keyboard that reacts as people type. Want it?"). Build it only on a yes; never as a surprise.
- **A visible toggle for visitors**, near the object or in settings, with the choice remembered (`localStorage`). **Sound is off by default** with its own toggle.
- **Off automatically** under `prefers-reduced-motion`, and on low-power devices if it drops frames (check 4× CPU throttling). It never blocks or slows the main task and never covers content.
- **One per site.** It reacts to what the user does (keys, scroll, the result), not on a loop.
- Lazy-load it after the main content; a static image of the object is the fallback.

### D. Interactive object
- **3D product**: React Three Fiber + drei (`<Stage>`, `<OrbitControls enableZoom={false}>`), GLB compressed with Draco/Meshopt, lazy-loaded below the fold or after LCP, static poster image fallback, `frameloop="demand"`.
- **Rive** for state-machine interactions (toggles, characters, onboarding) — tiny files, MIT runtimes.
- **Lottie** for illustrative loops — check each animation's license; use `lottie-web` light player or dotLottie.

### E. Shader / gradient field (software/tech kinds only)
Paper Shaders (`@paper-design/shaders-react`), ShaderGradient, or a Unicorn Studio embed. Rules: low resolution scale, pause when off-screen (`IntersectionObserver`) and when `document.hidden`, static image fallback for reduced motion/low-power, never behind body text, must not delay LCP (load after first paint).

### E2. Generative art, parallax and decorative backgrounds (only when asked)
Like liquid glass, these are **opt-in**: use them only when the user explicitly asks ("parallax hero", "generative background", "animated pattern") or the brand truly is about it (a generative-art studio, a music label). Otherwise they are decoration the slop pass removes.
When asked, make them belong to the product:
- **Parallax images:** 2–3 layers of the product's own photography or cut-outs, moving at different speeds (background 0.2–0.4×, foreground 1×). CSS first: `animation-timeline: view()` with `translate` inside `@supports` and `prefers-reduced-motion: no-preference`; GSAP ScrollTrigger `scrub` only if you need pinning. Max ~60–80px of travel per layer; never move body text; static composition for reduced motion and on mobile if it stutters.
- **Generative patterns** (CSS Doodle, an SVG/Canvas script, or plain CSS gradients): derive the shapes and colours from the World (pitch lines for football, contour lines for outdoors, halftone for print). Seed it so it renders the same every visit, keep it behind a quiet area (not behind text), pause it off-screen, and provide a static image fallback. One per page.
- Always check: it must not delay LCP, must hold 60fps on a mid-range phone with 4× CPU throttling, and the page must make sense with it turned off.

### F. Tactile micro-moments (cheap, high delight)
- Cursor-following light on a card (desktop, pointer:fine only): set `--mx/--my` on `pointermove`, `background: radial-gradient(300px at var(--mx) var(--my), color-mix(in oklch, var(--color-accent) 12%, transparent), transparent)`.
- Magnetic primary button (desktop only, ≤ 6px travel, springs back).
- Image trail / hover preview on a list of projects (portfolio only).
- Stamped/press effect on add-to-cart: scale .96 → 1 + a tiny ink-stamp icon.

### G. Hero archetypes (choose from content)
Typographic statement · full-bleed photo with overlaid type · split (text + product) · product-on-stage (3D/cut-out) · video loop (muted, poster, pausable) · search-first (marketplaces) · editorial cover (magazine layout) · collage (craft, food, fashion).

## 6. Things that look "rich" but read as slop
Purple/blue aurora blobs, glass cards over nothing, glow borders, floating 3D shapes unrelated to the product, animated gradient text, particle fields, bento for its own sake, every section with a different effect. If a Moment could be pasted onto any other site, it's not a Moment.
