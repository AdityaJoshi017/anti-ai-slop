# Motion playbook — animation that feels expensive

Cheap motion is **everywhere, uniform and loud**: every block fades up 40px, every card lifts and glows, things float forever.
Expensive motion is **choreographed, sparse, fast and physical**: one memorable entrance, a few moments that reveal meaning as you scroll, and micro-interactions so crisp you feel them more than see them.

## 1. Three kinds of motion

| Kind | Purpose | Keep? |
|---|---|---|
| **Functional** | State change, feedback, spatial continuity (menus, dialogs, tabs, loading, validation) | Always, done well |
| **Expressive** | Brand storytelling, product demonstration, signature moments | Yes — a few, deliberate |
| **Decorative noise** | Movement that says nothing (floating blobs, pulsing badges, particles, gradient drift) | Remove |

Budget: **one hero moment + 2–4 scroll moments per page + micro-interactions everywhere.** If everything moves, nothing matters.

## 2. Timing & easing tokens

| Use | Duration | Easing |
|---|---|---|
| Hover/press feedback | 100–160ms | `--ease-standard` `cubic-bezier(0.2,0,0,1)` |
| Small UI (dropdown, tooltip, toggle) | 150–220ms | out: `cubic-bezier(0.16,1,0.3,1)` |
| Panels, dialogs, drawers | 240–360ms in, ~70% of that out | out for enter, in-out for exit |
| Section reveals | 500–800ms | `cubic-bezier(0.16,1,0.3,1)` (expo-out) |
| Hero choreography total | 900–1600ms, then **done** | expo-out / custom spring |
| Page / view transitions | 250–450ms | `cubic-bezier(0.65,0,0.35,1)` |

- Distances are **small**: 8–24px translate, 0.96–1.0 scale, 2–6° rotate at most. Big 60px slides look amateur.
- Stagger children 40–90ms; cap total stagger (~400ms) so long lists don't crawl.
- Exits faster than entrances. Nothing user-triggered should take > 400ms to become usable.
- Springs (Motion/Framer, GSAP, CSS `linear()`) feel more physical than bezier for drag, toggles and layout moves — keep them critically damped for UI, slightly bouncy only for playful tones.

## 3. Signature techniques (choose what fits the tone)

**Hero entrance choreography** (once, on load)
- Sequence: headline lines rise and unmask (clip-path or overflow-hidden line wrappers, 100% → 0 translateY), then supporting line fades, then CTA, then media scales from 1.04 → 1 with opacity. ~1.2s total.
- Split text by **lines or words**, not letters (letter-by-letter is a cliché unless the brand is typographic-playful).
- Never delay reading: content must be in the DOM and visible without JS; animate *from* a hidden state only once JS confirms it can run (see §6).

**Scroll-revealed meaning, not scroll-revealed everything**
- Reveal things whose *order* or *relationship* matters: a process, a before/after, a number that should land, an image that should be discovered.
- Use mask/clip reveals for images (`clip-path: inset(100% 0 0 0)` → `inset(0)`), subtle 1.06 → 1 image scale inside an `overflow: clip` frame.
- Sticky storytelling: a pinned media panel whose content changes as text steps scroll by (product walkthroughs, timelines).
- Horizontal scroll sections only for truly sequential/gallery content, and always with native scroll fallback.
- Scroll-linked progress (CSS `animation-timeline: scroll()` / `view()`) for subtle parallax of **one** layer, progress bars, or image reveals.

**Micro-interactions (the "feel" layer)**
- Buttons: press `scale(0.97–0.98)` on `:active`, color/lightness shift on hover, no glow. Loading state swaps label for spinner without width jump.
- Links: underline that draws in from left (`background-size` or `text-decoration-thickness` + `text-underline-offset` transition).
- Cards that are links: image zooms 1.03–1.05 inside its frame; title underline; *no* whole-card lift + shadow bloom.
- Inputs: label/border transition on focus; inline validation fades in, doesn't shove layout.
- Menus/dialogs: origin-aware scale (from trigger), 0.96 → 1 + opacity; backdrop fade.
- Toggles/tabs: indicator slides between positions (shared layout animation / FLIP).
- Cursor-aware effects (magnetic buttons, image tilt) only for expressive, desktop, non-critical elements — and disabled on touch & reduced motion.

**Transitions between states and pages**
- View Transitions API (`document.startViewTransition`, or framework support like Next.js/Astro view transitions) for page changes and list→detail morphs; give shared elements matching `view-transition-name`.
- FLIP / layout animations for reordering, filtering, expanding.
- Skeletons that match final layout (no CLS), shimmer subtle or none.

**Numbers & data**
- Count-up only for **real** numbers, once, short (≤ 1s), with `tabular-nums` so width doesn't jitter. Never for invented stats.
- Charts draw in once on reveal; respect reduced motion by rendering final state.

## 4. Implementation choices

Use what the project already has. Otherwise, lightest tool that does the job:

| Need | Prefer |
|---|---|
| Hover, focus, press, simple enters | CSS transitions/keyframes |
| Scroll-linked effects | CSS scroll-driven animations (`animation-timeline: view()`) inside `@supports`, IntersectionObserver fallback |
| Reveal on enter | IntersectionObserver adding a class once, then `unobserve` |
| Page/shared-element transitions | View Transitions API |
| Complex choreography, timelines, pinning | GSAP (+ ScrollTrigger) or Motion (motion.dev / Framer Motion in React) |
| Smooth scrolling | Native. Add Lenis only for heavy scroll-storytelling sites, never hijack scroll, keep keyboard/anchor behavior intact |
| 3D/WebGL | Only when it *is* the product story (e.g., configurator); lazy-load, provide static fallback |

Performance rules:
- Animate `transform`, `opacity`, `clip-path`, `filter` (sparingly). Avoid animating `width/height/top/left/margin` unless functionally required (e.g., accordion height — prefer `grid-template-rows: 0fr → 1fr` or `interpolate-size`).
- **Never `transition: all`.** List properties.
- `will-change` only during the animation, not permanently on dozens of elements.
- Avoid animating large `backdrop-filter`/`blur` areas.
- No layout shift from animations (reserve space).
- Pause offscreen/infinite animations; avoid them entirely unless meaningful (e.g., a live data indicator that is actually live).

## 5. Reduced motion — required (Tier A)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Better than the blanket rule: design a reduced variant — replace movement with quick opacity fades, render final states of reveals, disable parallax/pinning/smooth-scroll/cursor effects. In JS libraries check `matchMedia('(prefers-reduced-motion: reduce)')` (GSAP `matchMedia()`, Motion `useReducedMotion`).

## 6. Progressive enhancement pattern for reveals

Content is visible by default; motion is an enhancement.

```html
<script>document.documentElement.classList.add('js')</script>
```
```css
.js [data-reveal] { opacity: 0; translate: 0 16px; }
.js [data-reveal].is-in {
  opacity: 1; translate: 0 0;
  transition: opacity var(--dur-4) var(--ease-out), translate var(--dur-4) var(--ease-out);
}
@media (prefers-reduced-motion: reduce) {
  .js [data-reveal] { opacity: 1; translate: none; }
}
```
```js
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = `${Math.min((el.dataset.stagger | 0) * 60, 400)}ms`;
  io.observe(el);
});
```
Use `data-reveal` on a handful of meaningful elements — not on every section.

CSS-only scroll reveal (progressive):
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal-img { animation: unmask linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; }
    @keyframes unmask { from { clip-path: inset(18% 0 18% 0); scale: 1.08; } to { clip-path: inset(0); scale: 1; } }
  }
}
```

## 7. Motion by tone

| Tone | Motion character |
|---|---|
| Quiet luxury / editorial | Slow (700–1000ms) gentle unmasks, long expo-out, almost no hover movement, image-led |
| Technical precision | Fast (120–250ms), linear-ish, crisp state changes, number/ data transitions, no bounce |
| Bold commercial | Punchy scale and slide, big type moves, confident timing, energetic scroll moments |
| Playful | Springs with mild overshoot, squash on press, illustrated micro-animations |
| Cinematic | Pinned scroll scenes, video/media-driven, dramatic pacing — still with skip/reduced paths |
| Calm institutional | Functional motion only; fades and quick transitions; nothing decorative |

## 8. Motion QA
- Watch at 1× and with CPU throttling; no jank, no CLS.
- Does any animation block reading or clicking? Fix.
- Does anything loop forever without meaning? Remove.
- Is the hero sequence done within ~1.5s and never replayed on back-navigation weirdly?
- Reduced-motion mode tested.
- Touch devices: no hover-dependent information, no cursor effects.
