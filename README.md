# anti-ai-slop

An agent skill that turns any website into a premium, distinctive, hand-crafted experience: it strips out "AI slop" and vibe-coded patterns, then rebuilds the site on a deliberate design system with purposeful, high-end motion. It won't break anything that already works, and it won't invent a single fake fact.

Works with Claude Code and any agent that supports `SKILL.md`-style skills. Works on any stack (plain HTML/CSS, Tailwind, React, Next.js, Vue, Svelte, Astro, WordPress themes…) and any industry.

## What it fixes

- **Visual slop**: purple→blue gradients, neon-on-dark glow, the "tasteful" cream + terracotta reflex, black-and-gold fake luxury, gradient text, glassmorphism over nothing, blur blobs, emoji icons, icons in tinted squares.
- **Typography slop**: unchosen Inter/Poppins, the "escape" fonts that are now fingerprints too (Space Grotesk, Geist, Instrument Serif…), one italic serif word in a sans headline, tracked ALL-CAPS eyebrows above every heading, fake `USER_METRICS_01` mono labels.
- **Structural slop**: card soup and card-in-card, identical 3-column feature grids, gratuitous bento grids, the universal badge → hero → logos → cards → testimonials → pricing → FAQ template, monotonous section rhythm.
- **Content slop**: "Unlock / Elevate / Supercharge / Seamless" copy, "Why Choose Us" headings, and every fabricated metric, testimonial, logo wall or rating.
- **Motion slop**: fade-up-on-everything, hover-lift on every card, pulsing badges, infinite floaters. These get replaced by a choreographed hero entrance, a few scroll moments that carry meaning, crisp micro-interactions and view transitions, all with reduced-motion fallbacks.
- **Engineering slop**: hardcoded colors, `transition: all`, `!important` wars, z-index 9999, overflow hacks, missing focus states.

## How it works

It is a **decision system, not a style guide**. Banning clichés alone just makes models pick the next cliché, so the skill runs a full process:

1. **Mode**: audit / polish / distill / redesign / new build.
2. **Preservation contract**: routes, forms, auth, payments, analytics, legal and factual content stay intact.
3. **Discovery**: read the project and render it at 6+ widths.
4. **Slop audit**: a source scan plus a visual review against a 21-section catalog, with tiers and severities.
5. **Art direction**: a specific tone, an anti-convergence step and one signature element.
6. **Design system**: tokens first (color roles, fluid type scale, spacing rhythm, radius, elevation, motion).
7. **Build**: foundations → shared components → one representative screen, validated → the rest → motion → copy → craft.
8. **Quality gates**: WCAG 2.2 AA, responsive behaviour, Core Web Vitals and functional regression.
9. **Fresh-eyes critique**: ends in one verdict (SHIP / FIX / REBUILD SECTION / RECAPTURE / UNVERIFIED).

Rules come in three tiers:
- **A, non-negotiable**: no fake facts, no broken features, no accessibility regressions.
- **B, suspicious defaults**: remove each one, or justify keeping it in writing.
- **C, craft**: always improve.

## Install

### Claude Code — as a plugin (recommended)
Inside Claude Code (CLI, VS Code, JetBrains or the desktop app):
```
/plugin marketplace add AdityaJoshi017/anti-ai-slop
/plugin install anti-ai-slop@anti-ai-slop
```
Run it with `/anti-ai-slop:anti-ai-slop`, or just ask Claude to "make this site look premium".

### Claude Code — as a plain skill (short `/anti-ai-slop` command)
```bash
git clone https://github.com/AdityaJoshi017/anti-ai-slop.git
cp -r anti-ai-slop/skills/anti-ai-slop ~/.claude/skills/
```
For one project only, copy it to `.claude/skills/anti-ai-slop/` in that repo. Restart Claude Code, then type `/anti-ai-slop`.

### Claude apps (claude.ai, desktop, mobile)
1. Download `anti-ai-slop.zip` from the [Releases](https://github.com/AdityaJoshi017/anti-ai-slop/releases) page.
2. Go to **Settings → Capabilities → Skills → Upload skill** and choose the zip.
3. Turn it on, then ask Claude to "remove the AI slop from this site".

### Google Antigravity
Global, for all projects:
```bash
git clone https://github.com/AdityaJoshi017/anti-ai-slop.git
cp -r anti-ai-slop/skills/anti-ai-slop ~/.gemini/config/skills/
```
For one project, copy it to `<project>/.agents/skills/anti-ai-slop/`. Older Antigravity versions use `~/.gemini/antigravity/skills/` and `.agent/skills/`. Check **Customizations** in Antigravity to confirm the skill is loaded.

### Codex / OpenCode / other agents that support skills
```bash
npx skills add AdityaJoshi017/anti-ai-slop
```

### Cursor
Copy `skills/anti-ai-slop/` into your project (for example `.cursor/skills/anti-ai-slop/`). Then add a rule in `.cursor/rules/anti-ai-slop.mdc`: "When asked to de-slop, polish or redesign UI, follow `.cursor/skills/anti-ai-slop/SKILL.md` and its references."

### Any other agent
Point it at `skills/anti-ai-slop/SKILL.md`, and keep the `references/` and `scripts/` folders next to it.

## Use

```
/anti-ai-slop make this site look premium
/anti-ai-slop audit only — don't change files
/anti-ai-slop polish the pricing page
/anti-ai-slop redesign the homepage for a specialty coffee roaster
```
Or just ask: "make this website look less AI-generated", "make it look like a $500 website".

## Slop scanner

```bash
node skills/anti-ai-slop/scripts/slop-scan.mjs ./src          # human-readable report
node skills/anti-ai-slop/scripts/slop-scan.mjs ./src --json   # machine-readable
```
It has no dependencies and needs Node 18 or later. It exits with code 1 when Tier A signals are found. Hits are prompts for review, not verdicts: the scanner reads source code, not design.

## Structure

```
anti-ai-slop/
├── .claude-plugin/
│   ├── plugin.json              # Claude Code plugin manifest
│   └── marketplace.json         # lets people /plugin marketplace add this repo
└── skills/anti-ai-slop/
    ├── SKILL.md                 # the workflow
    ├── references/
    │   ├── slop-catalog.md      # every fingerprint, tiers, detection signals, before → after fixes
    │   ├── design-direction.md  # tone, anti-convergence, palette, type, layout, categories
    │   ├── design-system.md     # token skeleton and rules
    │   ├── motion.md            # premium motion playbook
    │   ├── copy.md              # copy rules and credibility
    │   ├── craft-checklist.md   # micro-details, responsive, a11y, perf, tests
    │   └── report-template.md   # final report format
    └── scripts/
        └── slop-scan.mjs        # source scanner
```

## License

MIT
