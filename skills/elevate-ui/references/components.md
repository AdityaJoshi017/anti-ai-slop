# Components — source, vet, theme

## 1. Order of preference
1. **The project's existing components** — extend and theme them through tokens. Don't introduce a second design system.
2. **Accessible primitives** you style yourself: React Aria / React Aria Components, Radix UI, Headless UI, Ark UI (React/Vue/Solid/Svelte), Melt UI / Bits UI (Svelte), Reka UI (Vue). Behavior done right; look is yours.
3. **shadcn/ui** (copy-in, Radix/Base UI + Tailwind) — then **re-theme it**: stock shadcn is itself a recognizable default (zinc, `rounded-md`, Inter-ish). Change radius, colors, type, density, focus ring, motion.
4. **Animated / showcase component libraries** for specific Moments — install single components, never whole kits, and restyle to the Direction:
   - beui.dev — free MIT animated React/Next/React Native components (Motion + Tailwind); paid Pro tier.
   - uiarc.dev (Arc) — animated components and blocks via shadcn CLI or MCP; free core + Pro (check license).
   - kobra.systems — animated shadcn sections; Pro tier (check license).
   - affectui.com — single-file React components, no deps; 75 free MIT, rest paid.
   - boardui.com — React Aria + Tailwind v4 app/dashboard system with tables and charts; free + paid.
   - libraries.dev — npm UI-effect packages for agents (MIT; some ML models non-commercial only).
   - evilcharts.com — animated shadcn charts on Recharts/ECharts (check license).
   - bencho.dev, transitions.dev — micro-interactions and transitions (license/pricing unverified — check before use).
   - uiverse.io — community HTML/CSS/Tailwind elements (MIT) — quality varies; adapt, don't paste blindly.
5. Hand-built, following the WAI-ARIA Authoring Practices pattern exactly.

## 2. Vetting checklist (before adding anything)
- License allows commercial use; attribution requirements noted (e.g. CC-BY needs credit).
- Works with the project's framework/version and styling approach (Tailwind version, CSS modules, CSS-in-JS).
- Keyboard and screen-reader behavior correct (test it).
- Respects reduced motion; no `transition: all`; no heavy dependency for a small effect.
- Bundle cost acceptable; tree-shakeable; SSR-safe.
- Can be themed fully by tokens — if it fights the Direction, don't use it.
- Paid components only if the user owns a license.

## 3. Component quality bar
Every component: anatomy, sizes, variants, and the states that apply — default, hover, focus-visible, active/pressed, disabled, loading, error, success/selected, empty. Consistent heights across buttons/inputs/selects in a row. Icons one set, one stroke, optically centered. No raw OS controls (`controls.md`).

## 4. Common upgrades that read as "premium" instantly
- Buttons with real press feedback, loading state without width jump, and a crisp focus ring.
- Inputs with clear labels, helpful hints, inline validation, themed autofill.
- Menus/popovers that open from their trigger with a 150–200ms scale+fade.
- Toasts that stack, pause on hover, and can be dismissed by keyboard.
- Tables with sticky headers, aligned numerals, row hover, sortable headers, responsive strategy.
- Command palette (⌘K) for tools with many actions.
- Image components with blur-up or dominant-color placeholders and fixed aspect ratios.
