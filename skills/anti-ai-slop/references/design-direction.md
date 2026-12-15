# Design direction — deciding what this site should be

## 1. Define the character in specific words

Banned as a direction on its own: *clean, modern, sleek, premium, minimal, beautiful, professional*. They describe nothing. Translate them.

Pick a coherent combination such as:

| Tone | What it means in practice |
|---|---|
| Editorial | Type-led, strong reading rhythm, generous measure, image + caption relationships, columns |
| Swiss / structural | Visible grid, flush-left, strong scale contrast, few colors, precise alignment |
| Brutalist / raw | Exposed structure, system or grotesque type, hard edges, high contrast, deliberate roughness |
| Quiet luxury | Restraint, space, exceptional photography, small precise type, slow considered motion |
| Warm craft | Natural tones *derived from the product*, tactile textures, human photography, softer geometry |
| Technical precision | Dense, aligned, mono used for real data only, crisp micro-interactions |
| Bold commercial | Huge confident type, full-bleed photography, punchy color, energetic motion |
| Playful | Rounded or quirky geometry, bright purposeful palette, bouncy springs, illustration |
| Cinematic / immersive | Large media, scroll storytelling, dramatic pacing, dark or deep palettes with a reason |
| Calm institutional | Familiar patterns, excellent legibility, high contrast, very little decoration — right for health, gov, enterprise |

Marketing and brand sites should commit decisively. Institutional and productivity products should be decisively *calm*. Either way, decide.

## 2. Anti-convergence step

For redesigns and new builds:

0. **Look at 2–3 real products in the same category first** (Mobbin and spottedinprod for apps, Land-book by industry for sites, or the direct competitors the user names). Write down (a) the conventions users of this category expect, which you keep, and (b) the look they all share, which is the category's cliché. Your direction should feel at home next to real products in this category, not next to this month's design trend.
1. List 4–5 plausible directions ordered from most expected to least expected.
2. Mark the **AI-default** one (what a model would produce with no direction — usually "dark SaaS with indigo glow" or "cream editorial with italic serif").
3. Pick the direction with the strongest link to brand, audience, content, user goals and available assets. Familiar is allowed if it truly fits best — say why. Unusual is not a virtue by itself.
4. Name the **signature element** (one or two) — the thing people remember:
   - a typographic relationship (e.g., enormous condensed numerals for a sports brand),
   - a grid or composition system,
   - a photography direction (crops, lighting, color grade),
   - a brand-specific color relationship,
   - one hero interaction or scroll moment,
   - a material texture tied to the product (paper, metal, fabric).

### Reflexes and their cousins
A reflex comes back under a new name. Treat cousins as the reflex unless the product clearly earns them:
| Rejected reflex | Cousins that are the same thing |
|---|---|
| Warm cream + serif + terracotta | "ledger beige", "parchment", "oat", "linen", "sand" paper with rust/clay accent |
| Black and gold "luxury" | ink-navy + brass, charcoal + champagne, espresso + amber |
| Dark SaaS + neon / indigo glow | charcoal + electric blue (`#4FA5FF` on slate), near-black + cyan/lime glow |
| Default admin (slate sidebar + Tailwind blue) | navy sidebar + `#3B82F6`/`#2563EB` active bar, grey-on-grey with one blue |
| Neo-brutalism | "riso" / "zine" kits used without a print or zine reason: thick black borders, hard offset shadows, one loud colour |
| Grey minimal | every neutral under ~8% saturation + one accent: reads as dull (`slop-scan.mjs palette` flags it) |
`slop-scan.mjs` resolves CSS custom properties and flags the cream/beige, terracotta, gold-on-black and indigo families even when they only live in tokens.

**Drift check, before you build:** name the chosen look in two words. If those words are a trend (neo-brutalism, glassmorphism, bento, Y2K, "cream editorial") rather than something from the product or its category, go back to step 0.

Skip heavy exploration for small polish tasks.

## 3. Palette — derive, don't pick from a trend

Process:
1. Start from what exists: logo colors, product photography, packaging, interior, the material the business sells.
2. Choose **canvas** (page), **ink** (text), **one accent**. Then derive surfaces, borders, muted text and states from those.
3. Decide the role of color: does color mean *action*, *category*, *brand mood*? Keep it consistent.
4. Check every text/background pair for contrast before using it.

Illustrative starting points (examples, not presets — do not reuse verbatim):

| Context | Canvas | Surface | Ink | Muted | Accent |
|---|---|---|---|---|---|
| Editorial / culture | `#F5F2EB` | `#E5DED2` | `#252722` | `#65695D` | `#795F46` |
| Fintech / trust | `#F8FAFC` | `#E2E8F0` | `#142B3B` | `#526577` | `#087F5B` |
| Food & hospitality | `#FFF8ED` | `#E9DCC5` | `#38291F` | `#6B5A4A` | `#A44932` |
| Technology, controlled | `#FAFAFA` | `#E7E7E7` | `#161616` | `#5E5E5E` | `#2457D6` |
| Expressive portfolio | `#F2EFE8` | `#D7CDBD` | `#1B1B1B` | `#6E675F` | `#B52D24` |

Dark themes: base around `#0E0F11`–`#16181B` with lifted surfaces (+4–8% lightness each level), text at ~92% not pure white for long reading, accent desaturated slightly so it doesn't vibrate. No neon glow unless the brand is genuinely neon (gaming, nightlife) — then commit fully and keep it controlled.

## 4. Typography — choose for character and fit

Process:
1. What voice? (authoritative, warm, technical, playful, refined, loud)
2. What job? (long reading, scanning data, short punchy marketing, multilingual)
3. Choose a **display** face with character and a **text** face that reads well — or one superfamily used with discipline.
4. Check: license, language/glyph coverage, weights actually needed (load 2–4, not 9), variable font availability, performance.

Avoid the defaults *and* the escape defaults (see catalog §4) **unless deliberately chosen**. Look wider. Examples by role to spark search — verify license and fit, and don't let any of these become your new default:

- **Grotesque / neo-grotesque**: Neue Haas Grotesk, Söhne, Untitled Sans, Schibsted Grotesk, Hanken Grotesk, Public Sans, Familjen Grotesk, Host Grotesk
- **Humanist sans**: IBM Plex Sans, Source Sans 3, Atkinson Hyperlegible (accessibility), Commissioner
- **Geometric with character**: Syne, Unbounded, Red Hat Display, Albert Sans
- **Condensed / display**: Anton, Oswald (careful), Big Shoulders, Barlow Condensed, Archivo (widths axis)
- **Text serif**: Source Serif 4, Newsreader, Literata, Spectral, Crimson Pro, Libre Caslon, EB Garamond
- **Display serif**: GT Super, Canela, Recoleta (warm), DM Serif Display, Gloock, Young Serif
- **Mono (only for real code/data)**: JetBrains Mono, IBM Plex Mono, Commit Mono, Berkeley Mono

Pairing rule: contrast in **structure** (serif vs sans, condensed vs wide), harmony in **proportion** (similar x-height). One family with strong weight/width contrast is often better than two.

## 5. Layout & composition

- Let **content decide composition**. Ask for each section: what is the content shape? (a list, a comparison, a sequence, a single big claim, a gallery, a table, a story)
- Map shape → form:
  - single claim → typographic statement, huge scale, lots of air
  - sequence → numbered vertical flow or horizontal scroll, only if it's truly sequential
  - comparison → table or side-by-side, not three cards
  - features of unequal importance → one hero feature large, others as a compact list
  - gallery → masonry or editorial grid with varied sizes and real captions
  - proof → one strong real quote with name and context beats six fake ones
- Use a real grid (12-col or a custom one tied to the tone). Break it **deliberately** for emphasis (an image bleeding off-grid, a pull quote spanning columns).
- **Rhythm**: alternate density — a tight band, an airy statement, a full-bleed image, a structured grid. Not the same `py-24` block ten times.
- Alignment: flush-left reads as confident and editorial; centered is for short, ceremonial moments.
- Scale contrast is the cheapest way to look designed: one very big thing, everything else calm.
- Full-bleed media where it earns it; readable max-width for text (≈ 60–75ch); at very wide viewports grow the gutters, not the measure.

## 6. Category adaptation

| Category | Prioritize | Typical AI mistake |
|---|---|---|
| Fintech | Trust, data clarity, accuracy, scanning | Neon gradients, decorative charts |
| E-commerce | Discovery, product imagery, price, comparison, checkout confidence | SaaS feature sections |
| Luxury / jewellery | Craft, material, photography, restraint | Automatic black + gold |
| Food & hospitality | Appetite, authenticity, menu legibility, location, ordering | Corporate SaaS look |
| Portfolio | Personal identity, the work, storytelling | Identical project cards |
| SaaS marketing | Product understanding, real screenshots, concrete capabilities | Generic claims, fake dashboards |
| Dashboard / admin | Task speed, density, predictability | Landing-page aesthetics, giant KPI cards |
| Publication / blog | Reading, type, discovery | Decorative containers |
| Healthcare | Comprehension, accessibility, trust | Low-contrast pastels |
| Education | Learning flow, navigation, grouping | Distracting gamification |
| Government / enterprise | Familiarity, accessibility, efficiency | Experimental navigation |
| Documentation | Search, navigation, readable code | Marketing visuals |
| Gaming / entertainment | Immersion, identity | Uncontrolled neon |
| Architecture / interiors | Spatial composition, imagery | Rounded card grids |
| Local services | Clarity: what, where, when, price, call/book | Startup template |

## 7. References

Use references to extract **principles** (composition, hierarchy, pacing, crops, interaction), never to copy layouts or identities. Apple, Linear, Stripe, Aesop, Vercel are not universal destinations. Look at award sites, print editorial, posters, packaging and the business's own physical world for ideas a model wouldn't default to.
