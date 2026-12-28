# Pantalytics Brand Identity — Developer Guide

Brand identity guide website: Astro 5 static site, deployed via GitHub Pages.

## Commands

```bash
npm run dev          # Astro dev server (localhost:4321)
npm run build        # Production build (static)
npm run preview      # Preview production build
npm run check        # TypeScript/Astro type checker
npm run icons        # Render app icons from scripts/app-icons.mjs
npm run logo         # Render the small logo and the favicons from scripts/logo.mjs
npm run banners      # Render app banners from scripts/app-banners.mjs (after icons)
```

## Icon system

Two families, decided by Rutger on 24 December 2026:

- **The Pro apps, MCP Pro and Open Style keep the blue ring** with a painted
  symbol: indigo ink and one purple accent on cream. They are finished pictures
  in `public/images/app-icons/<name>.png`, listed in `PRODUCT_ICONS`
  (our own products) and `RING_APP_ICONS` (apps in Odoo); no script
  draws them. Their banners (`app-banners/`) are finished pictures too.
- **The Open apps and the apps of Odoo Community** have one symbol, two related
  colours, woodblock ink and no background. The rules and scripts below are
  about these.

- **The symbol says what the app does.** One idea, drawn by us in chunky flat
  shapes with round corners, readable at 24 px. No outlines, gloss, shadow,
  text, animals or robots; never traced from Odoo or anyone else.
- **Exactly two colours of one family**, a dark and a light one, at most about
  60 degrees of hue apart. People find an app by its colour, so an Odoo app
  stays near a colour of Odoo's own icon, and apps that often stand together
  differ in hue, or in lightness and shape.
- **White is a gap, not paint.** Odoo Enterprise and Open Style draw the white
  tile themselves, so `static/description/icon.png` holds the bare symbol on a
  transparent background, 92% of the canvas on its longest side (a full block a
  little less). Only a place that draws no tile gets the version with one.

Pipeline: `scripts/app-icons.data.mjs` says what to draw (label, object, two
colours, SVG), `scripts/app-icons.mjs` how it looks (size, ink, tile). The grain
comes from `scripts/app-icons-wood.jpg`; the SVG files are the clean drawing
without it. `npm run icons` writes `public/images/app-icons/<name>.png` (bare)
and `tile/<name>.png`, and `_contact-sheet.png` to judge by eye: on the tile, in
greyscale, and bare on white, grey and dark. `-- --install` copies the bare PNGs
into the Odoo addon repos listed per icon; `-- --odoo <folder>` writes the
Community set for Open Style with its `index.json`. The brand page reads the
same data file.

**One logo**, decided by Rutger on 28 December 2026: the painted wave in the blue
ring (`public/images/logo/logo.png`), and under 64 px the same wave in thick
lines (`logo-small`). The gold version, the photographic wave, the three navy
strokes and the "Streamline All Your Data" wordmark are gone; do not bring them
back.

Tried and rejected for the Open apps: gradient tiles with gloss, one colour for
all apps, and bright unrelated colour pairs. Tried and rejected for the Pro apps:
the woodblock style.

## App banners

The first `images` entry of an Odoo module, 1120x560, everything inside the
16:9 centre. One template for the Open apps: the icon on its tile, the name, a few plain words
that say what the app does, on a woodblock print of hills. The print is one grey
picture (`scripts/app-banners-print.jpg`, made with Flux); the script prints it
in the icon's two colours, so a new app needs only a line in `BANNERS`. The sky
behind the text stays pale and the text dark. `npm run banners` writes
`public/images/app-banners/<name>.png` (`CHROME=` for another browser path),
`-- --install` copies them into the Odoo addon repos.

Tried and rejected: the icon on flat dark, and a plain fade of one colour, which
leaves out the app's second colour.

## Skills: one source for people and AI

`skills/<name>/` holds Claude skills (SKILL.md with frontmatter, plus
`reference/` and `agents/`). They are the source of truth for design rules;
the site explains and shows them.

- Machines: the site publishes every skill file raw at
  `/skills/<name>/...` (`src/pages/skills/[...path].ts`) and lists them in
  `/llms.txt`. The repo is a Claude Code plugin (`.claude-plugin/`):
  `/plugin marketplace add pantalytics/pantalytics-brand`, then
  `/plugin install pantalytics-brand`.
- People: Product UI (Inside Odoo) and Odoo UI on the site.
- When a rule changes, change the skill and the site copy (`ui.*`,
  `odoo.*` in both i18n files) in the same commit.
- Odoo UI screenshots: `node scripts/odoo-ui-shots.mjs` against a running
  Odoo 20 (`docs/odoo-ui-skill/screens/HOWTO.md`).

## The cat

Status: proposal, not decided yet (28 December 2026), as is "Attention first, then
recognition" on the design philosophy page. Remove the status line on the site and
in the skill once it is decided.

The tabby with the purple bundle is the mascot of MCP Pro. Rules, scenes and the
FLUX prompt: `skills/pantalytics-cat/SKILL.md`, shown on `/kat` and `/en/cat`
(`cat.*` in both i18n files), images in `public/images/cat/`. Where she may
appear in a product is `ui.cat.*`. Keep the three the same.

## Gone, do not bring back

Grid and checkered backgrounds (the network pattern and the blueprint grid
images), decided by Rutger on 28 December 2026. Old logos: see One logo.

## Transparent torn-edge assets

Some Flux outputs (`14d-blueprint-fractal.png`) frame the cream
paper inside an outer wash. Those need their paper shape cut out so the
torn rim sits cleanly against any page background. Full-bleed visuals
stay opaque and are used as rectangular cards on the website.

Workflow is **manual**: run Remove Background in Adobe Express on the
torn-edge originals from `flux-output/`, save the resulting PNGs to
`public/images/brand-assets-transparent/<name>.png`. Adobe Express gives
the cleanest cutouts on tricky watercolour edges and the volume is small
enough that automation isn't worth it.

## Conventions

### Code
- TypeScript strict mode
- Astro components: PascalCase (`ColorSwatch.astro`)
- Files and folders: kebab-case
- Variables and functions: camelCase
- CSS: scoped styles in Astro components + `src/styles/global.css` for tokens
- No external CSS frameworks

### Design
- Mobile-first responsive (breakpoints: 991px, 767px, 479px)
- Self-hosted font: Murecho variable (weight 400–700), subsets latin + latin-ext (woff2 in `public/fonts/`)
- Colors: `#9b99ff` (accent), `#001d21` (bg primary), `#002328` (bg secondary)
- No Google Fonts, no external tracking

### i18n
- NL is default locale (no prefix)
- EN pages under `/en/` prefix
- All content in `src/i18n/nl.json` and `src/i18n/en.json`
- Route mapping in `src/i18n/config.ts`

## Deployment
- GitHub push to `main` → GitHub Actions → GitHub Pages
- Custom domain: `brand.pantalytics.com` (CNAME in `public/`)
- DNS: CNAME `brand.pantalytics.com` → `pantalytics.github.io`
- CI is slow and costs money: build and test locally, share work between sessions
  by pushing branches, and open one PR so CI runs once.

## Licensing
- Code: MIT (`LICENSE-CODE`)
- Brand assets: CC BY-ND 4.0 (`LICENSE-BRAND`)
