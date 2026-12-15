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
