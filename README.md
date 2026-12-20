# anti-ai-slop

Two agent skills that make websites look like a studio designed them, not a model:

| Skill | Command | Use it when you want to… |
|---|---|---|
| **anti-ai-slop** | `/anti-ai-slop` | **Remove the slop only**: strip AI-default patterns, fake content and raw Windows/browser controls while keeping the existing design. It can also run a full redesign. |
| **elevate-ui** | `/elevate-ui` | **Make it visually stunning**: art direction, typography, color, texture, imagery, UX, signature moments and high-end motion, all verified with screenshots. |

Use either skill on its own, or both together: run anti-ai-slop first, then elevate-ui.

They work with Claude Code (CLI, VS Code, JetBrains, desktop), the Claude apps, Google Antigravity, Codex, OpenCode, Cursor, and any agent that reads `SKILL.md`. They work on any stack and any industry.

---

## anti-ai-slop — remove the slop

**What it fixes**
- **Visual slop**: purple→blue gradients, neon-on-dark glow, the "tasteful" cream + terracotta reflex, black-and-gold fake luxury, gradient text, glass over nothing, blur blobs, emoji icons, icons in tinted squares.
- **Raw OS/browser controls**: the grey "Choose File" button, OS-blue dropdown lists, default checkboxes, thick Windows scrollbars, `alert()` boxes, `title` tooltips, unstyled buttons. Each is replaced with a themed, accessible control built on the native element (recipes are tested in a browser).
- **Typography slop**: unchosen Inter/Poppins, the "escape" fonts (Space Grotesk, Geist, Instrument Serif…), one italic serif word in a sans headline, tracked ALL-CAPS eyebrows, fake `USER_METRICS_01` labels.
- **Structural slop**: card soup, identical 3-column feature grids, gratuitous bento, the universal SaaS template, monotonous section rhythm.
- **Content slop**: "Unlock / Elevate / Supercharge / Seamless", and every fabricated metric, testimonial or logo wall.
- **Motion and engineering slop**: fade-up-everything, pulsing badges, `transition: all`, `!important`, z-index 9999, missing focus states.

**Modes:** `AUDIT` · `DE-SLOP` (slop only, keeps your design) · `POLISH` · `DISTILL` · `REDESIGN` · `NEW BUILD`

```
/anti-ai-slop remove the AI slop only — keep my design
/anti-ai-slop audit only
/anti-ai-slop redesign the homepage — be bold
```

**Slop scanner:** `node skills/anti-ai-slop/scripts/slop-scan.mjs ./src [--json] [--summary]`. It has 42 line rules plus project-wide checks (for example, "raw `<select>` found and nothing styles it", or a cream/beige palette hidden in CSS custom properties). On Bootstrap/DataTables apps it reports `!important` and `title=` tooltips as density notes instead of hundreds of lines. It exits with code 1 on Tier A signals.

**Palette check:** `node skills/anti-ai-slop/scripts/slop-scan.mjs palette tokens.css` prints each colour token's contrast against paper and panel (AA pass/fail), flags reflex families (cream/beige, terracotta, gold on black, indigo) and a dull "low chroma everywhere" palette.

**Control inventory:** `node skills/anti-ai-slop/scripts/inventory.mjs --git HEAD templates/` (or `before/ after/`) lists every button, link, input and menu item before and after a redesign and reports anything missing, renamed, rewired, reordered or moved. Django/Jinja templates are supported.

**Self-test:** `node skills/anti-ai-slop/scripts/test-fixtures.mjs`.

## elevate-ui — make it stunning

**How it works**
1. **Surface mode** for each page (Persuade, Operate, Read, Showcase, Transact) and **business kind**. These decide how loud the visuals and motion may be. A bakery doesn't get shaders; a dashboard doesn't get scroll theatre.
2. **A 5-line Direction**: Product, Character, World (the physical material the brand belongs to), Moments, Signature. It's saved as a **`DESIGN.md`** contract at your project root.
3. **The visual system**: distinctive type (with license checks), OKLCH palettes checked for contrast, texture and depth, art-directed imagery, and themed browser surfaces.
4. **Layouts** composed from the content, not from a template.
5. **One or two signature Moments**, from tested recipes: split-line headline reveal, masked media reveal, pinned scroll story, 3D/Rive object, shader field (tech brands only), tactile micro-moments.
6. **A motion system**: a personality, timing maths (distance scaling, exit ratios, stagger and overshoot budgets), interruptible and trigger-aware interactions, view transitions, and reduced-motion variants.
7. **A UX pass**: task paths, forms, every state designed, worst-case data.
8. **A visual QA loop**: screenshots at 5 widths, scored against a 14-point rubric, at least 2 rounds, then a fresh-eyes review.

```
/elevate-ui make this site visually stunning — audience: <who>, vibe: <tone>
/elevate-ui upgrade the dashboard UX and micro-interactions
/elevate-ui add a signature hero moment to the homepage
```

**Helper scripts** (Node 18 or later, no dependencies):
- `node skills/elevate-ui/scripts/palette.mjs "#B4441F" [--neutral "#6B5E4E"] [--dark] [--json]` builds OKLCH ramps, semantic roles, a WCAG contrast table and CSS variables.
- `node skills/elevate-ui/scripts/deal.mjs --mode persuade --kind craft` deals direction combinations this project hasn't used before, so your sites don't all converge.

---

## Install

### Claude Code: as a plugin (both skills)
```
/plugin marketplace add AdityaJoshi017/anti-ai-slop
/plugin install anti-ai-slop@anti-ai-slop
```
Commands: `/anti-ai-slop:anti-ai-slop` and `/anti-ai-slop:elevate-ui`. You can also just describe what you want. Update later with `/plugin marketplace update`.

### Claude Code: as plain skills (short commands, pick one or both)
```bash
git clone https://github.com/AdityaJoshi017/anti-ai-slop.git
cp -r anti-ai-slop/skills/anti-ai-slop ~/.claude/skills/     # slop removal
cp -r anti-ai-slop/skills/elevate-ui ~/.claude/skills/       # visual upgrade
```
Restart Claude Code, then use `/anti-ai-slop` or `/elevate-ui`. For a single project, copy the skills into `.claude/skills/` in that repo instead.

### Claude apps (claude.ai, desktop, mobile)
Download `anti-ai-slop.zip` and/or `elevate-ui.zip` from [Releases](https://github.com/AdityaJoshi017/anti-ai-slop/releases). Then go to **Settings → Capabilities → Skills → Upload skill**.

### Google Antigravity
```bash
git clone https://github.com/AdityaJoshi017/anti-ai-slop.git
cp -r anti-ai-slop/skills/* ~/.gemini/config/skills/
```
For a single project, use `<project>/.agents/skills/` instead. Older versions use `~/.gemini/antigravity/skills/` and `.agent/skills/`. Check **Customizations** to confirm the skills loaded.

### Codex / OpenCode / other skill-aware agents
```bash
npx skills add AdityaJoshi017/anti-ai-slop
```

### Cursor
Copy `skills/*` into `.cursor/skills/`. Then add a rule in `.cursor/rules/design.mdc`: "To remove AI slop follow `.cursor/skills/anti-ai-slop/SKILL.md`; to make UI visually stunning follow `.cursor/skills/elevate-ui/SKILL.md`."

### Any other agent
Point it at the `SKILL.md` you want, and keep its `references/` and `scripts/` folders next to it.

---

See [CHANGELOG.md](CHANGELOG.md) for what changed in each version.

## Structure
```
.claude-plugin/          plugin.json, marketplace.json
skills/
├── anti-ai-slop/
│   ├── SKILL.md
│   ├── references/      slop-catalog, controls, design-direction, design-system, motion, copy, craft-checklist, report-template, app-track, rollout
│   └── scripts/         slop-scan.mjs, palette-check.mjs, color-utils.mjs, inventory.mjs, test-fixtures.mjs, fixtures/
└── elevate-ui/
    ├── SKILL.md
    ├── references/      direction, design-system, design-md-template, visual-richness, motion-system, ux-craft, components, controls, details, visual-qa, app-track, resources
    └── scripts/         palette.mjs, deal.mjs
```

## Credits
These skills were informed by public design writing and by other open skills, which are worth reading in their own right: Impeccable (pbakaus), Taste Skill (Leonxlnx), unslop (heydamir), Emil Kowalski's skills, the LottieFiles motion-design skill, Hallmark (Nutlope), Google's design.md spec, VoltAgent's awesome-design-md, and Vercel's Web Interface Guidelines. No text was copied from them; ideas are credited here.

## License
MIT
