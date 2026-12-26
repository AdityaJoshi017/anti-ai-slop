# Details — buttons, links and hovers that feel made by hand

Sites that feel expensive don't have more effects. They have **every interactive element finished**: a considered hover, a quick press, a visible focus, a clear selected state, all on one timing and easing family, and 2–3 small signature moves repeated everywhere. That consistency is what people read as "attention to detail".

Patterns below were observed on sites the user admires (fulltimestore.in, 7span.com, the user's own jersey store) and rewritten as general recipes. Take the principle, not the look.

## 1. Rules
1. **Pick 2–3 detail moves for the whole site and use them everywhere.** e.g. "fill rises from the bottom" for buttons, "underline draws in" for links, "ring with a gap" for selection. Ten different hovers is noise.
2. **Derive at least one from the product's World.** A football kit store floods a club row with that club's kit colours; a scoreboard-style store rolls labels like a flip board; a print shop stamps. Generic effects (glow-follow, shimmer, magnetic buttons, cursor blobs) are slop.
3. **Every interactive element gets its states:** hover, focus-visible (as clear as hover), active/pressed, selected/current, disabled, loading. Check: buttons, text links, nav items, icon buttons, inputs, chips/size pickers, cards and rows that are clickable, tabs, menu items.
4. **Timing (one family, asymmetric):**
   | What | In | Out | Easing |
   |---|---|---|---|
   | Colour/border on hover | 150–220ms | 100–150ms | ease-out |
   | Press (`:active`) | 80–120ms | 200ms back | ease-out |
   | Fills, reveals, underline draw | 300–500ms | 250–350ms | expo-out `cubic-bezier(.16,1,.3,1)` or `(.19,1,.22,1)` |
   | Menus, drawers, nav panels | 400–500ms | 300ms | in-out `cubic-bezier(.6,0,.4,1)` |
   Put these in tokens (`--ease-out-expo`, `--dur-hover`…). Animate `transform`, `opacity`, `clip-path`, `background-size`, colours; never `transition: all`.
5. **No layout shift on hover:** don't change border width, padding or font weight. Use `box-shadow`/`outline` for rings and reserve width for bold labels.
6. **Hover only where hover exists:** wrap pointer effects in `@media (hover: hover)`; give touch a press state instead. Mirror hover on `:focus-visible`. Honour `prefers-reduced-motion` (keep colour changes, drop movement).
7. **Restraint is a detail too.** A square black 64px button with a mono uppercase label whose hover only changes colour (7span) can feel more confident than any animation. Proportion, type and spacing come first; motion adds to them.

## 2. Recipes (plain CSS; adapt tokens)

### Button: fill rises, label follows
```html
<a class="btn-fx" href="/shop"><span class="btn-fx__fill" aria-hidden="true"></span><span class="btn-fx__label">Shop the kits</span></a>
```
```css
.btn-fx { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; gap: .5rem;
  height: 3rem; padding-inline: 1.375rem; border: 1px solid var(--ink); color: var(--ink); border-radius: var(--radius-sm); }
.btn-fx__fill { position: absolute; inset: 0; z-index: -1; background: var(--ink); transform: translateY(101%);
  transition: transform .45s var(--ease-out-expo); }
.btn-fx__label { transition: color .2s ease-out .06s; }               /* label changes just after the fill starts */
@media (hover: hover) { .btn-fx:hover .btn-fx__fill { transform: none; } .btn-fx:hover .btn-fx__label { color: var(--paper); } }
.btn-fx:focus-visible .btn-fx__fill { transform: none; } .btn-fx:focus-visible .btn-fx__label { color: var(--paper); }
.btn-fx:active { transform: scale(.97); transition: transform .1s ease-out; }
```
Variant: the fill enters from the side the pointer came in (set `--from` to `-101%`/`101%` on `pointerenter` from `event.offsetX < width/2`) for a hand-made feel on primary CTAs only.

### Label roll (scoreboard / flip feel)
```html
<a class="roll" href="/kits"><span class="roll__t" data-text="Kits">Kits</span></a>
```
```css
.roll { display: inline-block; overflow: hidden; vertical-align: top; line-height: 1.2; }   /* the clip lives on the wrapper */
.roll__t { display: inline-block; position: relative; transition: transform .4s var(--ease-out-expo); }
.roll__t::after { content: attr(data-text) / ""; position: absolute; left: 0; top: 100%; }  /* `/ ""` hides the copy from screen readers */
@media (hover: hover) { .roll:hover .roll__t { transform: translateY(-100%); } }
.roll:focus-visible .roll__t { transform: translateY(-100%); }
```
Use it on nav items only, not on body links.

### Underline that draws in, then leaves the other way
```css
.u-link { background: linear-gradient(currentColor, currentColor) no-repeat left 100% / 0 1px; padding-bottom: 2px;
  transition: background-size .35s var(--ease-out-expo); }
@media (hover: hover) { .u-link:hover { background-size: 100% 1px; } }
.u-link:focus-visible { background-size: 100% 1px; }
/* for links that are underlined at rest: retract to the right on hover */
.u-link--rest { background-size: 100% 1px; background-position: right 100%; }
@media (hover: hover) { .u-link--rest:hover { background-size: 0 1px; } }
```

### Arrow and icon nudges
```css
.cta .icon { transition: transform .3s var(--ease-out-expo); }
@media (hover: hover) { .cta:hover .icon--arrow { transform: translateX(3px); } .icon-btn--close:hover .icon { transform: rotate(90deg); } }
```
3–4px is enough. The arrow points where the link goes.

### Row or card flood from the product's own colours
```css
.row { position: relative; isolation: isolate; }
.row__flood { position: absolute; inset: 0; z-index: -1; background: var(--item-colour); clip-path: inset(0 100% 0 0);
  transition: clip-path .42s var(--ease-out-expo); }
@media (hover: hover) { .row:hover .row__flood { clip-path: inset(0); } .row:hover { color: var(--item-ink); } }
.row:focus-within .row__flood { clip-path: inset(0); }
```
Set `--item-colour` per row from real data (club colours, category colour, product swatch). Check text contrast on every colour (`--item-ink`).

### Selection ring with a gap (sizes, swatches, filters)
```css
.pick { border-radius: var(--radius-sm); box-shadow: 0 0 0 1px var(--line); transition: box-shadow .2s ease-out; }
@media (hover: hover) { .pick:hover { box-shadow: 0 0 0 1px var(--ink); } }
.pick[aria-pressed="true"], input:checked + .pick { box-shadow: 0 0 0 2px var(--paper), 0 0 0 4px var(--ink); }
.pick:disabled, .pick[aria-disabled="true"] { opacity: .45; text-decoration: line-through; }
```
The gap (paper ring inside the ink ring) is what makes selection look deliberate. Sold-out sizes stay visible but struck through.

### Current-page and open-menu marker
A small dot or bar under the active nav item that scales in (`transform: scale(0)` → `scale(1)`, 300ms expo-out), also shown when its menu is open. One marker style for nav, tabs and filters.

### Tooltips and small popovers
Scale from the trigger (`transform-origin` at the arrow), 0.96 → 1 with opacity, 150ms; first tooltip in a group waits ~300ms, neighbours show instantly.

### Press feedback everywhere
```css
.press { transition: transform .22s var(--ease-out-expo); }
.press:active { transform: scale(.97); transition-duration: .1s; }
```
Apply it to every button, chip and clickable card. On touch screens this is the only feedback people get.

### Icon swap (copy → check, play → pause)
Cross-fade the two icons in place: the outgoing one goes to `opacity:0; scale(.8); filter:blur(2px)`, the incoming one comes from the same, ~200ms ease-out. Never a hard swap.

### Small SVG icon animations (write them; don't import a set for one effect)
- **Check that draws:** give the path `pathLength="1"`, then `stroke-dasharray: 1; stroke-dashoffset: 1` → `0` over 300–400ms ease-out, after the circle/fill appears (fill first, then the mark).
- **Menu ↔ close:** three `<line>`s (or `<rect>`s) with `transform-box: fill-box; transform-origin: center`; the top and bottom rotate ±45° and move to the middle, the middle fades, 250ms `cubic-bezier(.2,0,0,1)`, driven by `[aria-expanded="true"]`.
- **Chevron:** rotate 180° (or 90° for disclosure) on `[aria-expanded]`, 200ms ease-out.
- **Arrow nudge / close rotate:** see "Arrow and icon nudges" above.
Reduced motion: keep the end state, drop the movement. For a whole animated icon set, use a library (resources.md → icons) instead of drawing one.

### Save button that doesn't jump
Stack both labels in one grid cell so the button keeps the width of the longer one; toggle `visibility`. Disable on the first click (no double submit). On failure, restore the button and keep what the user typed.
```css
.save { display: inline-grid; } .save > span { grid-area: 1 / 1; }
.save [data-busy] { visibility: hidden; } .save[aria-busy="true"] [data-idle] { visibility: hidden; } .save[aria-busy="true"] [data-busy] { visibility: visible; }
```

### Copy button
Show the check only after `navigator.clipboard.writeText` resolves; announce "Copied" in a `role="status"` region; clicking again restarts the revert timer (~1.5s); clear the timer on unmount.

### Odometer digit roll (one-time reveals only)
For the number a moment is about: a test result, a final price, a milestone. Never for counters that update often or for every stat on a page. Each digit is its own reel that spins up through 0–9 with motion blur and lands on its value; digits land left to right and the second number lands a beat after the first (~1–1.2s total). Units stay still and dimmed. Tested CSS + JS:
```css
.roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.roll__reel { display: inline-block; height: 1em; overflow: clip; line-height: 1; }
.roll__strip { display: flex; flex-direction: column; transition: transform var(--dur, 900ms) cubic-bezier(.12,.8,.2,1) var(--delay, 0ms); }
.roll__strip > span { height: 1em; }
.roll.is-rolling .roll__strip { animation: roll-blur var(--dur, 900ms) linear var(--delay, 0ms) both; }
@keyframes roll-blur { 0% { filter: blur(0) } 15% { filter: blur(3px) } 65% { filter: blur(1.5px) } 100% { filter: blur(0) } }
@media (prefers-reduced-motion: reduce) { .roll__strip { transition: none; } .roll.is-rolling .roll__strip { animation: none; } }
```
```js
function rollTo(el, value, start = 0) {            // rollTo(wpmEl, "42"); rollTo(accEl, "93", 160);
  const digits = String(value).split("");
  el.setAttribute("role", "img"); el.setAttribute("aria-label", value);   // screen readers get the plain number
  el.innerHTML = digits.map(() => `<span class="roll__reel" aria-hidden="true"><span class="roll__strip">${
    Array.from({ length: 30 }, (_, i) => `<span>${i % 10}</span>`).join("")}</span></span>`).join("");
  el.classList.remove("is-rolling");
  const strips = el.querySelectorAll(".roll__strip");
  strips.forEach((s) => { s.style.transition = "none"; s.style.transform = "translateY(0)"; });
  void el.offsetWidth;                               // commit the start position
  el.classList.add("is-rolling");
  strips.forEach((s, i) => {
    const turns = digits.length - i > 1 ? 2 : 1;     // left digits travel further but land first
    s.style.transition = "";
    s.style.setProperty("--delay", `${start + i * 90}ms`);
    s.style.setProperty("--dur", `${780 + i * 120}ms`);
    s.style.transform = `translateY(-${turns * 10 + Number(digits[i])}em)`;
  });
}
```
Non-digits (`,` `.` `-`) go in as plain spans between reels. Fade the supporting stats in after it lands.

### Dimmed units
Everywhere a number has a unit or symbol (%, s, ms, wpm, kg, ₹, /mo), the number is full ink and the unit is smaller (~0.5–0.6em) or muted, with no extra gap. The eye reads the value first. Applies to prices, stats, dashboards and live readouts.

### Numbers that change width
`tabular-nums` doesn't stop 9:59 → 10:00 from growing. Reserve the widest value: put an `aria-hidden` invisible sample ("00:00", the longest price) in the same `inline-grid` cell as the real value, aligned end.

### Icon stroke by the text beside it
On a 24px grid: regular 400 text → 1.5px; medium/semibold → 2px; bold or a standalone emphasized icon → 2.5px. Inline icons 1–1.25em, one `currentColor` SVG recoloured per state, disabled at opacity .4. Icon-only controls need an accessible name; decorative ones `aria-hidden`.

### Bigger hit area without a bigger button
```css
.icon-btn { position: relative; }
.icon-btn::after { content: ""; position: absolute; inset: -10px; }   /* 24px icon → 44px target */
```
44×44 on touch, 40×40 minimum in dense desktop UI; targets must not overlap neighbours. Decorative overlays (fades, glows) get `pointer-events: none`.

### Row actions
Visible by default. Hide them only under `(hover: hover) and (pointer: fine)` while the row isn't hovered or `:focus-within`, and keep their space reserved so nothing shifts.

### Long text in tight spaces
Flex child `min-width: 0; flex: 1`, ellipsis on the text, `flex-shrink: 0` on the action. If the end of a filename tells items apart, wrap instead. Long URLs: `overflow-wrap: anywhere`. Show the full value without needing hover.

### Finishing touches (small, apply everywhere)
- **Nested corners:** outer radius = inner radius + padding. A 12px button in a card with 8px padding gets a 20px card.
- **Shadow as border:** on light surfaces use a hairline shadow instead of a solid border, so it works on any background: `box-shadow: 0 0 0 1px rgb(0 0 0/.06), 0 1px 2px -1px rgb(0 0 0/.06), 0 2px 4px rgb(0 0 0/.04)`, slightly darker on hover; dark mode `0 0 0 1px rgb(255 255 255/.08)`.
- **Image edge:** `outline: 1px solid rgb(0 0 0/.1); outline-offset: -1px` (white at 10% in dark), so photos don't bleed into the page.
- **Icon-side padding:** a button with an icon gets ~4px less padding on the icon side; fix uneven glyphs (play triangles) in the SVG.
- **Icon states:** outline icons at rest, filled for the active/current item.
- **Entrances by part:** on first load, stagger title → text → buttons (~100ms apart, translateY 8px + opacity, optional blur 4px), not one block. Routine actions (tab switches, filters) stay instant.
- **Exits are smaller than entrances:** shorter, a few px of movement, mostly opacity.
- **Horizontal scrollers:** show 16–32px of the next item, and fade the edge with `mask-image: linear-gradient(to right, #000 85%, transparent)`.
- **Modal backdrop:** solid tint (`rgb(0 0 0/.4)`), not full-screen `backdrop-filter: blur` (slow, and reads as glass slop).
- **Brand colour:** links, actions and selected states; headings stay neutral.
- **Text:** `-webkit-font-smoothing: antialiased` on the root for light text on dark; headings `line-height` ~1.1 with slightly tighter tracking at display sizes.

## 3. Avoid (these read as AI or template)
Glow that follows the cursor, magnetic buttons on everything, shimmer/shine sweeps on buttons, gradient borders that rotate, 3D tilt cards, scale-up-and-shadow on every card, letter-by-letter text animation, custom cursors on content sites, hover effects that hide information until hover.

## 4. Details checklist
- [ ] 2–3 detail moves chosen, at least one from the product's World; written in DESIGN.md
- [ ] One timing/easing family in tokens; no `transition: all`
- [ ] Every interactive element: hover, focus-visible, active, disabled, loading, selected
- [ ] Hover inside `@media (hover: hover)`; touch has press feedback; focus mirrors hover
- [ ] No layout shift on hover; no OS-native controls, dialogs or `title=` tooltips (`controls.md`)
- [ ] Reduced motion: movement off, colour changes kept
- [ ] Contrast checked in every hover/selected colour combination
- [ ] Nested radii follow outer = inner + padding; images have the 10% edge; icon swaps cross-fade
