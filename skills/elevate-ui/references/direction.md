# Direction — deciding what this product should look and feel like

## 1. The 5-line Direction

| Line | Good | Bad |
|---|---|---|
| Product | "Booking app for independent barbers in mid-size cities" | "A platform" |
| Character | "brisk, warm, a little cheeky" | "clean, modern, premium" |
| World | "barbershop: chrome chairs, striped poles, mirror glass, enamel signage" | "tech" |
| Moments | "hero chair photo that pans as you scroll; the time-slot picker" | "everywhere" |
| Signature | "enamel-sign numerals for prices and times" | "gradient buttons" |

The **World** line is the engine. It gives you palette (materials' real colors), texture (paper, metal, cloth, stone), shapes (radius from the objects), type (signage, print, engraving, receipts) and motion (how those materials move: paper flips, metal snaps, liquid pours).

**Before writing it:** look at 2–3 real products in the same category (Mobbin / spottedinprod for apps, Land-book by industry for sites, or named competitors). Note the conventions to keep and the look they all share. After writing it, name the look in two words; if that's a trend name rather than something from the product's World, rewrite it.

## 2. Surface modes (set per page)
- **Persuade** — high visual volume, expressive motion, one idea per screen, big type and imagery.
- **Operate** — precision. Density, alignment, calm palette, functional motion only, no landing-page aesthetics.
- **Read** — typography is the design; measure 60–75ch, generous leading, quiet chrome.
- **Showcase** — the work is the hero; chrome recedes; media-led layouts and reveals.
- **Transact** — clarity and trust; product imagery, price, guarantees, zero friction on the buy path.

One site can mix modes: a jewellery shop's homepage is Showcase/Persuade, its checkout is Transact, its admin is Operate.

## 3. Business kind limits the effects
| Kind | Allowed to be loud with | Avoid |
|---|---|---|
| Software, dev tools, AI, gaming, crypto | Dark worlds, shaders, 3D, glow with a reason, kinetic type | Faking it with stock 3D blobs |
| Consumer product, fashion, beauty | Photography, bold type, color fields, motion on product | Generic SaaS sections |
| Places & food (restaurants, cafés, hotels, bakeries) | Photography (lots), menus as type, warm real color | Shaders, neon, dark tech heroes |
| Craft, jewellery, luxury | Macro photography, material texture, slow reveals, restraint | Black + gold cliché, glass |
| Finance, health, legal, government, education | Clarity, structure, calm color, excellent type | Experimental nav, low contrast, decorative motion |
| Agencies, portfolios, studios | Expressive layouts, signature interactions | Template portfolio grids |

## 4. Typography
- Pick a **display** face for character and a **text** face for reading, or one family with strong width/weight range. Load only weights you use (2–4).
- Free, commercial-use sources: **Fontshare** (ITF Free Font License), **Google Fonts / Fontsource** (mostly OFL — self-host via `@fontsource/*`). Verify each license.
- Avoid unchosen defaults *and* escape defaults (Inter, Poppins, Montserrat, Space Grotesk, Geist, Satoshi, Instrument Serif, Playfair, Fraunces) unless the reason is written in DESIGN.md.
- Type moves: oversized display (but ≤ ~6rem on most sites), tight tracking on big sizes (floor ≈ −0.04em), balanced wraps, line-split reveals, numerals as graphics, pull quotes, editorial columns, captions with real information.
- Hierarchy from size and space, not from 6 weights. More space above a heading than below it.
- Use a type-scale tool (e.g. typescale.com) or the fluid scale in `design-system.md`.

## 5. Color
1. Start from the World: sample real materials, product, logo, photography.
2. Define canvas, ink, one accent with a job; derive surfaces, borders, muted inks and states.
3. Generate ramps and check contrast: `node scripts/palette.mjs "#B4441F" --neutral "#6B5E4E"`. Leonardo (Adobe) and Poline are good references for contrast-driven and harmonious scales; realtimecolors.com previews a palette on a sample site.
4. Secondary text on colored surfaces is tinted from that surface's hue, not grey.
5. Borders ≈ ink at 6–12% opacity, or a dedicated border token.
6. Gradients: tonal shifts within one hue family, or gradients that come from the World (sky, metal sheen, light on paper). Not hue-to-hue rainbows.
7. **Existing product: start from its real colours** (SKILL Step 1 → Existing identity). Refine them (contrast, ramps, roles); don't replace them unless asked.
8. **Calm is not colourless.** In Operate surfaces keep chrome quiet, but primary actions, the current-page state and positive/negative values carry the brand's real colours at full strength. A grey-on-grey admin panel reads as "dull", not "premium".
9. Dark mode: build it from the same hues (ink on charcoal, a muted version of the accent), not the stock "navy + electric blue". Dark mode is chosen by the use scene (night use, media, pro tools), not by "dark looks premium".

**Content-driven colour.** When the content has strong colours of its own (films, album art, products, club kits, book covers), let the screen take its colour from the item in focus or on the page instead of one fixed brand colour. Store a curated colour per item (picked from the image by hand or extracted once at build time, not live), and darken or lighten it until text passes 4.5:1. Change it with a slow cross-fade (300–500ms) on the background only, and fade old text out before new text fades in so two titles never overlap. Keep a neutral fallback colour for items without one, and keep buttons, focus and links in fixed tokens so the interface stays recognisable.

## 6. Imagery & iconography
- Real photography beats everything. Consistent grade, crop ratios and lighting across the site; focal points kept on mobile crops.
- Product shots: macro detail, context-in-use, scale reference.
- Art-direct treatments from the World: duotone in brand colors, paper/frame borders, torn edges for craft, film grain for heritage, clean cut-outs for tech hardware.
- Icons: one set chosen on purpose (Lucide, Iconoir, Phosphor, Tabler), stroke matched to the type weight (not the 2px default), sized to the text beside it, aligned to text. Untouched 24px/2px Lucide everywhere is the stock AI-app look. Custom-draw only the 1–2 signature icons. Brand icons in real color. No emoji as UI.
- Illustration only if it has a consistent style and a reason; animated icons (Lottie/Rive) only at moments.

## 7. Layout
- Map content shape → form: single claim → typographic statement; sequence → stepped vertical flow or pinned story; comparison → table/side-by-side; unequal features → one lead + compact list; gallery → editorial grid with varied sizes; proof → one strong real quote.
- A real grid (12-col or custom), broken deliberately for emphasis (bleeds, overlaps, spanning quotes).
- Rhythm: alternate density and scale between sections.
- Edges: equal left/right content edges, consistent container, measure for prose, full-bleed for media.
- Persuade: roughly one section per screen at 1440×900; the next section shouldn't half-peek awkwardly — either clearly invite scrolling or end cleanly.
- Operate: sidebar ~240–280px, content max ~1440–1600px, tables first-class, sticky headers, keyboard shortcuts visible.
- Radius from the World and the kind: sharp for fintech/dev/editorial, soft for consumer, round for playful apps.

## 8. References and inspiration
Use galleries to learn principles (pacing, crops, type pairings, interactions), never to copy: godly.website, land-book.com (by industry), darkmodedesign.com, footer.design, cosmos.so (moodboards); for real shipped products: mobbin.com, spottedinprod.com. A brand DESIGN.md (e.g. from VoltAgent/awesome-design-md) can anchor a style when the user asks for "like X" — adapt it to this product's World.
