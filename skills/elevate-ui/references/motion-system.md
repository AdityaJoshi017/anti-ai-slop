# Motion system — smooth, physical, intentional

Cheap motion: everything moves, the same way, too far, too slow, forever.
Expensive motion: a **system** — one personality, one signature curve, three durations, functional motion everywhere, expressive motion only at the Moments, and nothing that gets in the user's way.

## 1. Three layers, three kinds
- **Kinds**: *functional* (feedback, state, spatial continuity), *expressive* (brand, story, the Moments), *noise* (remove).
- **Layers inside a Moment**: *primary* (the hero element), *secondary* (supporting elements that follow with offset), *ambient* (very slow, subtle — optional). A Moment with only a primary layer feels flat; one with heavy ambient feels busy.

## 2. Pick a personality (write it in DESIGN.md)
| Personality | Durations (fast / base / slow) | Signature easing | Overshoot | Fits |
|---|---|---|---|---|
| Premium / refined | 350 / 500 / 800ms | `cubic-bezier(0.16, 1, 0.3, 1)` or `(0.4, 0, 0.2, 1)` | 0% | luxury, editorial, architecture |
| Precise / product | 120 / 200 / 320ms | `cubic-bezier(0.2, 0, 0, 1)` | 0% | SaaS, tools, fintech, dashboards |
| Playful | 150 / 250 / 400ms | ease-out-back `(0.34, 1.56, 0.64, 1)` | 10–20% | consumer, kids, games |
| Energetic | 100 / 200 / 350ms | expo-out `(0.16, 1, 0.3, 1)` | 15–30% (springs) | sport, launches, events |
| Calm / institutional | 150 / 200 / 250ms | `(0.2, 0, 0, 1)` | 0% | health, gov, education |

Rule of brand consistency: the signature curve covers ~80% of animations; 3 durations; one entrance pattern site-wide.

## 3. Timing math
- **By component**: tooltip 80–200ms · press/hover feedback 100–160ms · dropdown/popover 150–250ms · card/expand 200–350ms · modal/drawer 250–400ms · page/view transition 300–500ms · hero choreography ≤ 1.6s total · ambient loops 2–20s.
- **Latency limits**: hover response < 100ms, press < 150ms, drag start < 50ms. Feedback starts immediately even if the work takes longer.
- **Distance scales duration**: ~50px → ×0.8 · 100px → ×1 · 200px → ×1.3 · 400px → ×1.6 · full-screen → ×1.8–2.
- **Exits are faster**: 65–75% of the entrance duration.
- **Stagger**: micro 20–40ms, standard 50–100ms, dramatic 100–200ms; total stagger < 500ms.
- **1/3 rules**: nothing travels more than ~1/3 of the viewport in one motion without an intermediate step; when 3+ elements animate, don't move more than ~1/3 of them at the same moment.
- **Overshoot budget**: errors 0% · feedback 2–5% · success 5–10% · celebration 15–25% · premium 0%.
- **Small distances**: entrances translate 8–24px, scale from 0.95–0.98 (never from 0), rotate ≤ 4°.

## 4. Easing directions
Enter → ease-out (decelerate in). Exit → ease-in (accelerate away, short). Move on screen → ease-in-out. Loops → sine. Progress → linear. **Never ease-in for UI entrances.** Springs (stiffness ~250–350, damping ~18–24, or Motion `{ duration: .5, bounce: .2 }`, bounce 0.1–0.3) for drag, toggles, layout moves; critically damped for precise products.

## 5. Interaction rules (the "feel")
- **Frequency rule**: actions done many times a day (keyboard shortcuts, command palette, list navigation, typing) get no animation or near-instant. Rare, first-time and celebratory moments may delight. Never animate keyboard-triggered navigation.
- **Interruptible**: prefer CSS transitions (they reverse mid-way) over keyframes for interactive states; JS animations must be cancellable. Test by interrupting halfway.
- **Origin-aware**: popovers/menus scale from their trigger (`transform-origin` at the trigger side; Radix exposes `--radix-popover-content-transform-origin`). Modals stay centered.
- **Enter states with `@starting-style`** so elements animate in when inserted/displayed:
  ```css
  .toast { transition: opacity .2s, translate .2s, display .2s allow-discrete; }
  @starting-style { .toast { opacity: 0; translate: 0 8px; } }
  ```
- **Tooltips**: first one has a delay (~400ms); subsequent ones in the same group open instantly with no animation.
- **Press**: `:active { scale: .97 }` (0.95–0.98), 100–160ms.
- **Crossfades**: a brief `filter: blur(2–4px)` mid-transition hides double images; keep blur small (Safari cost).
- **Hover on linked cards**: image scale 1.02–1.05 inside an `overflow: clip` frame, title underline draws in, optional 2px lift. No glow, no tilt by default.
- **Tabs/segmented**: indicator slides between items (FLIP / shared layout). Clip-path trick for perfect color change: duplicate the tab row in the active color and animate its `clip-path: inset()` to the active tab.
- **Hold-to-confirm** (destructive): progress fills linearly over ~1.5–2s; releases snap back in ~200ms.
- **Numbers**: count up only real numbers, once, ≤ 1s, `tabular-nums`.

## 5b. Rulebook (what goes where)
- **Pick values by use, not by nearest number.** First name the motion (tooltip, dropdown open, modal close, icon swap…), then use the value for that use. 20ms off is fine; a modal timing on a tooltip is wrong.
- **Appear/disappear:** opacity plus one spatial cue (translate *or* scale *or* blur); never all three at full strength. Come from the source: anchored surfaces from the trigger, sheets and toasts from their edge, list items from where they're inserted, dialogs from the centre (scale 0.96–0.98 → 1). Unmount only after the exit ends.
- **Asymmetry:** exits are shorter and quieter (less distance, less blur); overshoot only on the way in; never delay an exit or a hover-out. Things that are one reversible motion stay symmetric: tab indicator, accordion, icon swap, text swap, page slide.
- **Hover:** inside `@media (hover: hover)`. Dense UI (rows, menu items, sidebar links) changes background/colour only; lift, scale and shadow are for standalone cards and buttons. Hover never moves layout.
- **Press:** `scale(.97)` for text buttons, `.95` for icon buttons, never lower; same on Enter/Space; none on disabled or loading; large surfaces darken instead of scaling. Skip it on toolbar actions used constantly.
- **Selection controls:** fill first, then the mark (check draws, dot pops, thumb travels). Overshoot only when checking; unchecking is faster and flat. No animation on first render.
- **Loading:** wait ~300ms before showing a spinner, then keep it ≥500ms so it doesn't flash. Lock the button/host size while loading. Progress never goes backwards. Skeletons sit in the content's own slot and cross-fade out.
- **Lists:** new items enter where they're inserted; removed items fade first, then the gap closes (~200ms). Stagger ~40ms, total under ~300ms. No entrance on first render, filtering, pagination or virtualized lists.
- **Toasts:** exit with a fixed `translateY(-12px)` + fade, not a percentage of their height. Stacks push older ones back (smaller, higher, dimmer).
- **Nested overlays:** only the top one animates.
- **Closed panels:** a panel faded to opacity 0 can still take focus; add `inert` (or move focus out). Never hold a dismissal open to finish a fade.
- **Blur:** animated blur ≤ 8px, short, one-shot, small surfaces only. Never blur a plain fade or a colour/theme change.
- **Shadows:** to animate elevation, fade a pseudo-element's opacity instead of tweening `box-shadow`. The `transition-property` names exactly what changes (`scale` vs `transform`, `background-color, box-shadow`).

**Never animate:** focus rings (instant), the caret or typed text, keyboard highlight in menus/listboxes/grids, user scroll, window resize, first paint of server-rendered content, theme switch (instant or one whole-page cross-fade; suppress transitions during it), disabled toggling, per-keystroke validation, table cell edits, anything that repeats on its own more than a few times a minute (polling counters, ticking clocks).

**Check:** play every motion at real speed, then at 10% speed (devtools Animations panel), reverse it mid-flight, then the reduced-motion path.

## 6. Scroll & page motion
- **Reveals**: content visible without JS; enhance with a class added by IntersectionObserver (once, then unobserve). 2–4 meaningful reveals per page, not every block.
- **Scroll-driven CSS** (`animation-timeline: view()/scroll()`) inside `@supports` and `prefers-reduced-motion: no-preference` — great for media reveals, progress bars, subtle parallax of one layer.
- **Pinned stories** with GSAP ScrollTrigger (`pin`, `scrub: 0.3–0.8`) — only where the content is a sequence; stacked fallback on mobile/reduced motion.
- **Smooth scroll**: native by default. Lenis only on storytelling sites; keep anchor links, keyboard scrolling, `position: sticky` and find-in-page working; disable under reduced motion.
- **Page transitions**: View Transitions API — same-document (`document.startViewTransition`) and cross-document (`@view-transition { navigation: auto; }`); shared elements get matching `view-transition-name`. Keep them 250–450ms; never block navigation.

## 7. Tools (use what the project has; lightest that works)
| Need | Tool |
|---|---|
| States, hovers, enters | CSS transitions, `@starting-style`, keyframes |
| Scroll-linked | CSS scroll-driven animations → IntersectionObserver fallback |
| Timelines, SplitText, ScrollTrigger, pinning | GSAP (free incl. plugins; own no-charge license — not MIT) |
| React layout/gesture/springs | Motion (motion.dev, MIT) |
| Lightweight JS tweening | anime.js v4 (MIT) |
| Keyframe authoring for complex 3D/DOM sequences | Theatre.js (core Apache-2.0, studio AGPL — dev-only) |
| Smooth scroll | Lenis (MIT) |
| Interactive vector animation | Rive (MIT runtimes) |
| Illustrative loops | Lottie / dotLottie (check asset licenses) |
| 3D | Three.js / React Three Fiber (MIT) |

## 8. Reduced motion & performance (non-negotiable)
- **Smooth on slow devices, not just yours:** preload the next (and previous) item's image in any carousel, gallery or "next" flow so it's ready before the user moves; reserve each image's space and fade it in only once it has loaded (`img.decode()` or `onload`), never a half-drawn picture; promote only the elements that actually slide (`will-change: transform` while moving). Check frames per second with 4× CPU throttling (devtools Performance or a small rAF counter), not just on a fast laptop.
- Every animation has a `prefers-reduced-motion: reduce` path: replace movement with short opacity fades, render final states, disable parallax/pin/smooth-scroll/cursor effects, stop loops. In JS check `matchMedia('(prefers-reduced-motion: reduce)')` (GSAP `gsap.matchMedia()`, Motion `useReducedMotion()`).
- Animate `transform`, `opacity`, `clip-path`, `filter` (sparingly), `mask`. Not `width/height/top/left/margin` unless functionally necessary (use `grid-template-rows: 0fr → 1fr` or `interpolate-size: allow-keywords` for height).
- Never `transition: all`. `will-change` only while animating. Pause off-screen and hidden-tab animations. No layout shift from motion.
- Test at 1× and with 4× CPU throttling; scroll fast; interrupt every animation halfway; tab through with keyboard.
