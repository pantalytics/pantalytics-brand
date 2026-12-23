/**
 * Pantalytics icon system — one ring, one object, one bloom.
 *
 * Every app icon is the logo ring (navy outer, light-blue inner, white
 * centre) with one recognisable object drawn as a navy line and exactly
 * one purple bloom as accent. Keep objects literal (envelope, palette,
 * owl): abstract glyphs were tried and nobody could tell the apps apart.
 *
 * Writes SVG + PNG to public/images/app-icons/, regenerates the logo
 * icon mark (public/images/logo/icon-blue.*) and the site favicons.
 *
 * Usage:
 *   node scripts/app-icons.mjs            # render everything
 *   node scripts/app-icons.mjs --install  # also copy PNGs into the addon repos
 */
import { mkdirSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const GITHUB = resolve(ROOT, "..");
const OUT = resolve(ROOT, "public/images/app-icons");

// Colours: ring from the existing logo, bloom from the brand accent.
const NAVY = "#1a4f8c";
const LIGHT = "#c0d6e4";
const BLOOM = "#9b99ff";

const line = (w = 8) => `fill="none" stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const LINE = line();
const dot = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${NAVY}"/>`;
const bloom = (x, y, r = 15) =>
  `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="${BLOOM}" opacity="0.3"/>` +
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${BLOOM}"/>`;

// The logo mark: the fibre wave redrawn as three crossing strokes.
const wave =
  `<path d="M 46 166 C 86 86, 132 90, 210 118" ${LINE}/>` +
  `<path d="M 46 132 C 100 106, 150 160, 210 150" ${line(6)} opacity="0.7"/>` +
  `<path d="M 50 150 C 100 124, 156 80, 208 134" ${line(4)} opacity="0.45"/>`;

/** name → { glyph, thumbnail composition it mirrors, install targets } */
const ICONS = {
  "pantalytics": {
    label: "Pantalytics",
    glyph: wave,
    install: ["odoo-pantalytics/pan_pantalytics"],
  },
  "mcp-pro": {
    label: "MCP Pro",
    // The Model Context Protocol mark: three parallel strokes joined by U-turns.
    glyph:
      `<path d="M 48 138 L 136 50 A 26 26 0 0 1 173 87 L 110 150 A 26 26 0 0 0 147 187 L 206 128" ${line(12)}/>` +
      bloom(210, 134, 10),
    install: ["odoo-mcp-pro-governance/pan_mcp_pro_governance"],
  },
  "audit-log": {
    label: "Audit Log",
    // A document with lines and a seal.
    glyph:
      `<rect x="84" y="70" width="88" height="116" rx="10" ${LINE}/>` +
      `<path d="M 104 100 H 152 M 104 122 H 152 M 104 144 H 130" ${LINE}/>` +
      bloom(158, 162, 11),
    install: ["odoo-mcp-pro-governance/pan_mcp_auditlog"],
  },
  "user-roles": {
    label: "User Roles",
    // A person: head is the bloom.
    glyph: `<path d="M 80 178 C 80 136, 176 136, 176 178" ${LINE}/>` + bloom(128, 106, 17),
    install: ["odoo-mcp-pro-governance/pan_mcp_user_role"],
  },
  "outlook-pro": {
    label: "Outlook Pro",
    // An envelope with an unread dot.
    glyph:
      `<rect x="68" y="92" width="120" height="78" rx="8" ${LINE}/>` +
      `<path d="M 68 102 L 128 144 L 188 102" ${LINE}/>` +
      bloom(186, 92, 12),
    install: ["pan_outlook_pro_store/pan_outlook_pro", "pan_mail_pro"],
  },
  "ai-pro": {
    label: "AI Pro",
    // Sparkles: the common sign for AI. The big one is the bloom.
    glyph:
      `<path d="M 120 92 Q 120 136 164 136 Q 120 136 120 180 Q 120 136 76 136 Q 120 136 120 92 Z" ${LINE}/>` +
      `<path d="M 176 66 Q 176 84 194 84 Q 176 84 176 102 Q 176 84 158 84 Q 176 84 176 66 Z" ${LINE}/>` +
      `<path d="M 78 174 Q 78 186 90 186 Q 78 186 78 198 Q 78 186 66 186 Q 78 186 78 174 Z" ${LINE}/>` +
      bloom(120, 136, 12),
    install: ["../pan_ai_pro/pan_ai_pro/static/description/icon.png"],
  },
  "style-pro": {
    label: "Style Pro",
    // A painter's palette with a thumb hole.
    glyph:
      `<circle cx="128" cy="128" r="58" ${LINE}/>` +
      `<circle cx="152" cy="154" r="11" ${LINE}/>` +
      dot(104, 110, 9) + dot(134, 94, 9) + dot(96, 142, 9) +
      bloom(162, 114, 10),
    install: ["odoo-style-pro/pan_style_pro"],
  },
  "vaults": {
    label: "Pantalytics Vaults",
    // A safe with its door ajar: your second brain, kept and shared.
    glyph:
      `<rect x="70" y="78" width="104" height="100" rx="10" ${LINE}/>` +
      `<path d="M 174 84 L 200 96 V 168 L 174 176 M 84 178 V 190 M 160 178 V 190" ${LINE}/>` +
      `<circle cx="188" cy="132" r="5" fill="${NAVY}"/>` +
      bloom(122, 128, 22),
    install: [],
  },
  "self-learning": {
    label: "Odoo Self-Learning",
    // An owl: learns by itself. Beak is the bloom.
    glyph:
      `<path d="M 128 72 C 166 72, 182 104, 182 142 C 182 170, 158 186, 128 186 C 98 186, 74 170, 74 142 C 74 104, 90 72, 128 72 Z" ${LINE}/>` +
      `<path d="M 92 80 L 84 58 L 108 70 M 164 80 L 172 58 L 148 70" ${LINE}/>` +
      `<circle cx="108" cy="118" r="15" ${LINE}/><circle cx="148" cy="118" r="15" ${LINE}/>` +
      dot(108, 118, 5) + dot(148, 118, 5) +
      bloom(128, 146, 8),
    install: ["odoo-self-learning/pan_self_learning"],
  },
  "knowledge-pro": {
    label: "Knowledge Pro",
    // An open book with a highlight.
    glyph:
      `<path d="M 128 98 C 112 86, 88 86, 70 94 V 172 C 88 164, 112 164, 128 176 C 144 164, 168 164, 186 172 V 94 C 168 86, 144 86, 128 98 Z M 128 98 V 176" ${LINE}/>` +
      bloom(158, 124, 10),
    install: ["odoo-knowledge-pro/pan_knowledge_pro"],
  },
  "open-accounting": {
    label: "Open Accounting",
    // A desk calculator, display is the bloom.
    glyph:
      `<rect x="80" y="66" width="96" height="124" rx="10" ${LINE}/>` +
      `<rect x="96" y="82" width="64" height="24" rx="4" ${line(6)}/>` +
      [104, 128, 152].map((x) => dot(x, 130) + dot(x, 152) + dot(x, 174)).join("") +
      bloom(128, 94, 9),
    install: [
      "odoo-open-accounting/pan_accounting",
      "odoo-open-accounting/pan_accounting_prepare",
      "odoo-open-accounting/pan_l10n_nl_books",
    ],
  },
  "open-sign": {
    label: "Open Sign",
    // A fountain pen finishing a signature.
    glyph:
      `<path d="M 104 150 L 112 122 L 170 64 L 190 84 L 132 142 Z M 112 122 L 132 142" ${LINE}/>` +
      `<path d="M 72 178 C 96 156, 108 160, 100 176 C 94 190, 130 168, 134 176 C 138 186, 160 176, 182 174" ${line(6)}/>` +
      bloom(158, 96, 10),
    install: ["odoo-open-sign/pan_sign"],
  },
  "open-helpdesk": {
    label: "Open Helpdesk",
    // A lifebuoy.
    glyph:
      `<circle cx="128" cy="128" r="60" ${LINE}/><circle cx="128" cy="128" r="30" ${LINE}/>` +
      `<path d="M 86 86 L 107 107 M 170 86 L 149 107 M 86 170 L 107 149 M 170 170 L 149 149" ${LINE}/>` +
      bloom(128, 83, 10),
    install: ["odoo-open-helpdesk/pan_helpdesk"],
  },
  "open-documents": {
    label: "Open Documents",
    // A folder with paper sticking out.
    glyph:
      `<path d="M 68 176 V 88 H 108 L 120 102 H 188 V 176 Z" ${LINE}/>` +
      `<path d="M 92 86 V 72 H 168 V 100" ${line(6)}/>` +
      bloom(128, 140, 16),
    install: ["odoo-open-documents/pan_documents"],
  },
  "open-field-service": {
    label: "Open Field Service",
    // A toolbox, latch is the bloom.
    glyph:
      `<rect x="66" y="106" width="124" height="74" rx="8" ${LINE}/>` +
      `<path d="M 104 106 V 84 H 152 V 106 M 66 136 H 190" ${LINE}/>` +
      bloom(128, 138, 12),
    install: ["odoo-open-field-service/pan_field_service"],
  },
  "open-dashboards": {
    label: "Open Dashboards",
    // Rising bars, the tallest is the bloom.
    glyph:
      `<path d="M 64 182 H 192 M 78 182 V 150 H 98 V 182 M 114 182 V 124 H 134 V 182 M 152 182 V 94 H 172 V 182" ${LINE}/>` +
      bloom(162, 132, 9),
    install: ["odoo-open-dashboards/pan_dashboards"],
  },
};

const ring = `
  <circle cx="128" cy="128" r="112" fill="#ffffff"/>
  <path fill="${NAVY}" fill-rule="evenodd" d="M 0,128 A 128,128 0 1,0 256,128 A 128,128 0 1,0 0,128 Z M 15.5,128 A 112.5,112.5 0 1,0 240.5,128 A 112.5,112.5 0 1,0 15.5,128 Z"/>
  <path fill="${LIGHT}" fill-rule="evenodd" d="M 16,128 A 112,112 0 1,0 240,128 A 112,112 0 1,0 16,128 Z M 32,128 A 96,96 0 1,0 224,128 A 96,96 0 1,0 32,128 Z"/>`;

const svg = (glyph) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">${ring}\n  ${glyph}\n</svg>\n`;

async function png(svgText, size, dest) {
  await sharp(Buffer.from(svgText), { density: 300 }).resize(size, size).png().toFile(dest);
}

/**
 * Painted interior: a Flux ink-and-wash rendering of the glyph on cream
 * paper (flux-output/icons/<name>.png, square, object centred) is cut
 * to a disc and set inside the vector ring. The vector glyph remains the
 * reference Flux draws from and the fallback when no painting exists.
 */
const PAINTED = resolve(ROOT, "flux-output/icons");
async function paintedPng(name, size, dest) {
  const src = `${PAINTED}/${name}.png`;
  if (!existsSync(src)) return false;
  const d = Math.round((size * 192) / 256); // interior diameter
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${d}" height="${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}" fill="#fff"/></svg>`);
  // Flux draws the object off-centre and sometimes adds a page edge. Drop
  // the outer 6%, find the drawing's bounding box against the paper, and
  // take a square around its centre with 40% paper margin, clamped to the
  // image so the margin stays real paper rather than a flat fill.
  const meta = await sharp(src).metadata();
  const inset = Math.round(Math.min(meta.width, meta.height) * 0.06);
  const W = meta.width - 2 * inset, H = meta.height - 2 * inset;
  const page = await sharp(src).extract({ left: inset, top: inset, width: W, height: H }).png().toBuffer();
  const { info } = await sharp(page).trim({ threshold: 45 }).toBuffer({ resolveWithObject: true });
  const bx = -info.trimOffsetLeft, by = -info.trimOffsetTop, bw = info.width, bh = info.height;
  const side = Math.min(W, H, Math.round(Math.max(bw, bh) * 1.4));
  const clamp = (v, max) => Math.max(0, Math.min(max, Math.round(v)));
  const left = clamp(bx + bw / 2 - side / 2, W - side), top = clamp(by + bh / 2 - side / 2, H - side);
  const disc = await sharp(page)
    .extract({ left, top, width: side, height: side })
    .resize(d, d, { fit: "cover" })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  const ringOnly = Buffer.from(svg("").replace(/<circle cx="128" cy="128" r="112" fill="#ffffff"\/>/, ""));
  const ringPng = await sharp(ringOnly, { density: 300 }).resize(size, size).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: disc, left: (size - d) / 2, top: (size - d) / 2 }, { input: ringPng }])
    .png()
    .toFile(dest);
  return true;
}

const install = process.argv.includes("--install");
mkdirSync(OUT, { recursive: true });

for (const [name, icon] of Object.entries(ICONS)) {
  const text = svg(icon.glyph);
  writeFileSync(`${OUT}/${name}.svg`, text);
  if (!(await paintedPng(name, 512, `${OUT}/${name}.png`))) await png(text, 512, `${OUT}/${name}.png`);
  if (!install) continue;
  for (const addon of icon.install) {
    const dest = resolve(GITHUB, addon, "static/description/icon.png");
    if (!existsSync(dirname(dest))) { console.warn(`skip ${dest}: missing`); continue; }
    copyFileSync(`${OUT}/${name}.png`, dest);
    console.log(`installed ${name} -> ${addon}`);
  }
}

// Logo icon mark and site favicons share the Pantalytics icon.
const logo = svg(wave);
writeFileSync(resolve(ROOT, "public/images/logo/icon-blue.svg"), logo);
await png(logo, 2560, resolve(ROOT, "public/images/logo/icon-blue.png"));
writeFileSync(resolve(ROOT, "public/favicon.svg"), logo);
await png(logo, 32, resolve(ROOT, "public/favicon.png"));
await png(logo, 256, resolve(ROOT, "public/apple-touch-icon.png"));
await png(logo, 100, resolve(ROOT, "public/images/logo.png"));

// Contact sheet at Odoo app-menu size, to check legibility by eye.
const names = Object.keys(ICONS);
const cell = 72, pad = 12;
const sheet = await sharp({
  create: { width: names.length * (cell + pad) + pad, height: cell + 2 * pad, channels: 4, background: "#f4f5f7" },
})
  .composite(
    await Promise.all(
      names.map(async (n, i) => ({
        input: await sharp(`${OUT}/${n}.png`).resize(cell, cell).png().toBuffer(),
        left: pad + i * (cell + pad),
        top: pad,
      }))
    )
  )
  .png()
  .toFile(`${OUT}/_contact-sheet.png`);
console.log(`rendered ${names.length} icons + logo mark + favicons`);
