# DESIGN.md template

Write this file at the project root. It is the design contract every later change must agree with. The YAML front matter holds machine-readable tokens; the prose holds the reasons. The format is compatible in spirit with Google's `design.md` spec (`npx @google/design.md lint DESIGN.md` can lint it and `export --format css-tailwind` can turn tokens into a Tailwind theme, if the project wants that).

```markdown
---
name: <Product name>
version: 1
colors:
  canvas: "#F4EFE6"
  surface: "#FFFFFF"
  surface-raised: "#FFFFFF"
  ink: "#1E1B16"
  ink-muted: "#5B544A"
  border: "#1E1B161A"
  accent: "#B4441F"
  accent-ink: "#FFFFFF"
  focus: "#1F5FB4"
  success: "#2F6B3B"
  warning: "#8A5A00"
  danger: "#B3261E"
typography:
  display: { family: "<Display face>", weights: [500, 700], source: "Fontshare | Fontsource | self-hosted" }
  text: { family: "<Text face>", weights: [400, 500, 600] }
  scale: { ratio: 1.25, base: "1rem" }
  feel: "calm, exact, warm"   # the three words the faces were chosen for
rounded: { sm: "4px", md: "8px", lg: "14px" }
spacing: { base: "4px", section-tight: "clamp(3rem, 6vw, 5rem)", section-loose: "clamp(5rem, 12vw, 10rem)" }
depth: borders-only          # borders-only | subtle-shadows | layered-shadows | surface-shifts (one only)
elevation: { 1: "0 1px 2px rgb(0 0 0 / .06), 0 2px 8px rgb(0 0 0 / .06)", 2: "0 8px 24px rgb(0 0 0 / .12)" }
motion:
  personality: premium        # playful | premium | precise | energetic | calm
  easing: "cubic-bezier(0.16, 1, 0.3, 1)"
  durations: { fast: "150ms", base: "300ms", slow: "600ms" }
omitted: []
---

## Overview
Product · Character · World · Moments · Signature (the 5-line Direction). Surface mode per area.

## Colors
Why these colors (which material / photo / logo they come from). Contrast results for every text pair.

## Typography
Faces and why; scale; how headlines, labels, numbers and long text behave.

## Layout
Grid, container, measure, section rhythm, breakpoints, how mobile recomposes.

## Elevation & Depth
What floats and why; texture/grain rules.

## Shapes
Radius logic, borders, image frames.

## Motion & Micro-interaction
Personality, the signature curve, durations, what moves at the Moments, what never moves.

## Voice & Content
Tone, word choices to use/avoid, how proof is shown, `[NEEDS REAL DATA]` items.

## Components
Buttons, inputs, select, upload, cards (only for real objects), nav, footer, tables — variants and states.

## Do's and Don'ts
Project-specific rules, including AI-defaults deliberately kept (with reasons).

## Decisions
| Decision | Why | Date |
|---|---|---|
| Buttons 40px, 12/16 padding, radius 6 | matches input height; used in 9 places | 2026-12-22 |
```

**Keep it alive.** Read DESIGN.md before any UI work; follow it over your own taste. When a new pattern is used 2+ times (or has measurements worth keeping), offer to add it to Components and log it in Decisions. One-offs stay out. Later sessions that disagree with a logged decision raise it with the user instead of silently changing it.
