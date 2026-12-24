/**
 * Pantalytics app icons: one simple symbol in two related colours, printed
 * like a woodblock, on a transparent background.
 *
 * There is no tile in the picture: Odoo Enterprise and Open Style draw the
 * white tile themselves, and our apps run on both. For places that draw none
 * (an app store listing, the website) `--tile` writes a version that has it.
 *
 * What to draw is in app-icons.data.mjs; how it looks is in "The style" below,
 * so a change of style is a change in one place. The SVG is the clean drawing;
 * the PNG has the ink, whose grain comes from app-icons-wood.jpg.
 *
 * Writes SVG + PNG (512 px) and a contact sheet to public/images/app-icons/,
 * regenerates the logo icon mark (public/images/logo/icon-blue.*) and the
 * site favicons. The logo keeps its ring.
 *
 * Usage:
 *   node scripts/app-icons.mjs                # the bare symbols
 *   node scripts/app-icons.mjs --tile         # and tile/<name>.png (npm run icons)
 *   node scripts/app-icons.mjs --install      # also copy the bare PNGs into the addon repos
 *   node scripts/app-icons.mjs --out <folder> # only the icons and the sheet, there
 *   node scripts/app-icons.mjs --odoo <folder>
 *       # also the 192 px symbols of the Odoo apps, with index.json: web_icon -> file
 */
import { mkdirSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { ICONS } from "./app-icons.data.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const GITHUB = resolve(ROOT, "..");
const option = (name) => {
  const at = process.argv.indexOf(name);
  if (at < 0) return null;
  if (!process.argv[at + 1]) throw new Error(`${name} needs a folder`);
  return resolve(process.argv[at + 1]);
};
const elsewhere = option("--out");
const odoo = option("--odoo");
const install = process.argv.includes("--install");
const tile = process.argv.includes("--tile");
const OUT = elsewhere ?? resolve(ROOT, "public/images/app-icons");

// ─── The style: two related colours, woodblock ink, no background ──────────

const SIZE = 512;

/** How the ink lies: how far an edge wavers and how strong the grain is. */
const TEXTURE = resolve(ROOT, "scripts/app-icons-wood.jpg");
const WAVER = 8.5;
const STRENGTH = 0.12;
const DARK_GRAIN = [12, 40, 52];

/** The longest side of a symbol: a full block looks bigger, so it gets less. */
const LONGEST = (filled) => 0.92 - 0.1 * Math.max(0, filled - 0.6);

/** The tile, for places that draw none: how much of it the symbol's canvas takes. */
const IN_TILE = 0.7;

const mix = (color, share, other) => {
  const parts = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const to = parts(other);
  return `#${parts(color).map((v, i) => Math.round(v * (1 - share) + to[i] * share).toString(16).padStart(2, "0")).join("")}`;
};
/** Flat, with just enough light from above not to look dead. */
const fill = (id, color) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="410"><stop stop-color="${mix(color, 0.1, "#ffffff")}"/><stop offset="1" stop-color="${mix(color, 0.06, "#000000")}"/></linearGradient>`;
const svgOf = (content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">${content}</svg>\n`;

/** The bare symbol as a clean vector. A mask cuts the gaps out, so they are transparent. */
const symbol = ({ colors: [a, b], draw }, place = "", waver = "") =>
  svgOf(
    `<defs>${fill("a", a)}${fill("b", b)}${waver}<mask id="cut" maskUnits="userSpaceOnUse" x="-512" y="-512" width="1536" height="1536">${draw("#fff", "#fff", "#000")}</mask></defs>` +
      `<g${waver && ` filter="url(#waver)"`}><g transform="${place}"><g mask="url(#cut)">${draw("url(#a)", "url(#b)", "none")}</g></g></g>`,
  );

/** A square with continuous corners, as phones draw them, with a hairline edge. */
const TILE = (() => {
  const at = (v) => (256 + 248 * Math.sign(v) * Math.abs(v) ** 0.4).toFixed(1);
  const points = Array.from({ length: 180 }, (_, i) => (i * Math.PI) / 90);
  const path = `M${points.map((t) => `${at(Math.cos(t))} ${at(Math.sin(t))}`).join("L")}Z`;
  return `<path d="${path}" fill="#fff" stroke="#001d21" stroke-opacity=".1" stroke-width="5"/>`;
})();

// ─── Rendering ─────────────────────────────────────────────────────────────

const png = (svg, size, dest) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toFile(dest);
/** 256 colours are plenty for two colours of ink, and a third of the size. */
const SMALL = { palette: true, quality: 95 };
const pixels = (svg) => sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer();
const wood = await sharp(TEXTURE).toColourspace("b-w").raw().toBuffer({ resolveWithObject: true });

/** The transform that centres a symbol and brings it to its size, measured on its pixels. */
const placed = async (icon) => {
  const seen = await pixels(symbol(icon));
  let [left, top, right, bottom, inked] = [SIZE, SIZE, 0, 0, 0];
  for (let i = 0; i < SIZE * SIZE; i++) {
    if (seen[4 * i + 3] < 128) continue;
    const [x, y] = [i % SIZE, Math.floor(i / SIZE)];
    [left, top, right, bottom] = [Math.min(left, x), Math.min(top, y), Math.max(right, x + 1), Math.max(bottom, y + 1)];
    inked++;
  }
  const longest = Math.max(right - left, bottom - top);
  const scale = (LONGEST(inked / longest ** 2) * SIZE) / longest;
  return `translate(256 256) scale(${scale.toFixed(3)}) translate(${-(left + right) / 2} ${-(top + bottom) / 2})`;
};

/** A fixed number per name, so an icon keeps its grain when the list changes. */
const seedOf = (name) => [...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 997, 7);

/** The 512 px picture: the clean symbol, printed with the ink of the texture. */
const printed = async (name, place) => {
  const seed = seedOf(name);
  const waver =
    `<filter id="waver" x="0" y="0" width="${SIZE}" height="${SIZE}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
    `<feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="2" seed="${seed}" result="noise"/>` +
    `<feDisplacementMap in="SourceGraphic" in2="noise" scale="${WAVER}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  const flat = await pixels(symbol(ICONS[name], place, waver));

  // Another piece of the wood per icon, half of them upside down.
  const { width: side } = wood.info;
  const left = (seed * 53) % (side - SIZE);
  const top = (seed * 37) % (side - SIZE);
  const grain = new Float64Array(SIZE * SIZE);
  for (let i = 0; i < grain.length; i++) grain[i] = wood.data[(top + Math.floor(i / SIZE)) * side + left + (i % SIZE)];
  if (seed % 2) grain.reverse();
  const mean = grain.reduce((sum, v) => sum + v, 0) / grain.length;
  const spread = Math.sqrt(grain.reduce((sum, v) => sum + (v - mean) ** 2, 0) / grain.length);

  for (let i = 0; i < grain.length; i++) {
    const t = Math.max(-2.2, Math.min(2.4, (grain[i] - mean) / spread)) * STRENGTH;
    for (let c = 4 * i; c < 4 * i + 3; c++) {
      const v = flat[c];
      flat[c] = Math.round(t > 0 ? v + (255 - v) * Math.min(0.5, t * 1.25) : v + (DARK_GRAIN[c % 4] - v) * Math.min(0.3, -t * 0.95));
    }
  }
  return sharp(flat, { raw: { width: SIZE, height: SIZE, channels: 4 } }).png().toBuffer();
};

/** A symbol on the white tile. */
const onTile = async (picture) => {
  const inside = await sharp(picture).resize(Math.round(SIZE * IN_TILE)).png().toBuffer();
  return sharp(Buffer.from(svgOf(TILE))).composite([{ input: inside }]).png().toBuffer();
};

mkdirSync(OUT, { recursive: true });
if (tile) mkdirSync(`${OUT}/tile`, { recursive: true });
const names = Object.keys(ICONS);
const tiles = {};
for (const name of names) {
  const place = await placed(ICONS[name]);
  const picture = await printed(name, place);
  tiles[name] = await onTile(picture);
  writeFileSync(`${OUT}/${name}.svg`, symbol(ICONS[name], place));
  await sharp(picture).png(SMALL).toFile(`${OUT}/${name}.png`);
  if (tile) await sharp(tiles[name]).png(SMALL).toFile(`${OUT}/tile/${name}.png`);
  if (!install) continue;
  for (const addon of ICONS[name].install ?? []) {
    const dest = addon.endsWith(".png") ? resolve(GITHUB, addon) : resolve(GITHUB, addon, "static/description/icon.png");
    if (!existsSync(dirname(dest))) { console.warn(`skip ${dest}: missing`); continue; }
    copyFileSync(`${OUT}/${name}.png`, dest);
    console.log(`installed ${name} -> ${addon}`);
  }
}

/** The file name in Open Style: the module of the menu it replaces. */
const odooFile = (webIcon) => {
  const [module, file] = webIcon.split(",");
  if (webIcon.endsWith("/default_icon_app.png")) return "app.png";
  if (module === "base") return `base_${file.split("/").pop()}`;
  return `${module === "sale_management" ? "sale" : module}.png`;
};
if (odoo) {
  mkdirSync(odoo, { recursive: true });
  const index = {};
  for (const name of names.filter((n) => ICONS[n].replaces)) {
    const file = odooFile(ICONS[name].replaces);
    await sharp(`${OUT}/${name}.png`).resize(192, 192).png(SMALL).toFile(`${odoo}/${file}`);
    index[ICONS[name].replaces] = file;
  }
  writeFileSync(`${odoo}/index.json`, `${JSON.stringify(index, null, 1)}\n`);
}

// Contact sheet, to judge by eye at 84, 34 and 24 px: on the tile, that in
// greyscale, and the bare symbols on white, light grey and dark.
const [pad, perRow] = [16, 10];
const width = perRow * (84 + pad) + pad;
let height = 0;
const strip = async (background, picture) => {
  const cells = [];
  height = pad;
  for (const size of [84, 34, 24]) {
    const columns = Math.floor((width - pad) / (size + pad));
    for (const [i, name] of names.entries()) {
      cells.push({
        input: await sharp(picture(name)).resize(size, size).png().toBuffer(),
        left: pad + (i % columns) * (size + pad),
        top: height + Math.floor(i / columns) * (size + pad),
      });
    }
    height += Math.ceil(names.length / columns) * (size + pad);
  }
  return sharp({ create: { width, height, channels: 4, background } }).composite(cells).png().toBuffer();
};
const bare = (name) => `${OUT}/${name}.png`;
const onTiles = await strip("#f1f3f5", (name) => tiles[name]);
const strips = [
  onTiles,
  await sharp(onTiles).greyscale().png().toBuffer(),
  await strip("#ffffff", bare),
  await strip("#e7e9ed", bare),
  await strip("#001d21", bare),
];
await sharp({ create: { width, height: strips.length * height, channels: 4, background: "#fff" } })
  .composite(strips.map((input, i) => ({ input, left: 0, top: i * height })))
  .png()
  .toFile(`${OUT}/_contact-sheet.png`);
console.log(`rendered ${names.length} icons${tile ? ", with and without the tile" : ""}`);

// ─── The logo mark and the favicons: the wave in its ring ──────────────────

if (!elsewhere) {
  const NAVY = "#1a4f8c";
  const LIGHT = "#c0d6e4";
  const line = (w = 8) => `fill="none" stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const LINE = line();
  // The logo mark: the fibre wave redrawn as three crossing strokes.
const wave =
  `<path d="M 46 166 C 86 86, 132 90, 210 118" ${LINE}/>` +
  `<path d="M 46 132 C 100 106, 150 160, 210 150" ${line(6)} opacity="0.7"/>` +
  `<path d="M 50 150 C 100 124, 156 80, 208 134" ${line(4)} opacity="0.45"/>`;
  const ring = `
  <circle cx="128" cy="128" r="112" fill="#ffffff"/>
  <path fill="${NAVY}" fill-rule="evenodd" d="M 0,128 A 128,128 0 1,0 256,128 A 128,128 0 1,0 0,128 Z M 15.5,128 A 112.5,112.5 0 1,0 240.5,128 A 112.5,112.5 0 1,0 15.5,128 Z"/>
  <path fill="${LIGHT}" fill-rule="evenodd" d="M 16,128 A 112,112 0 1,0 240,128 A 112,112 0 1,0 16,128 Z M 32,128 A 96,96 0 1,0 224,128 A 96,96 0 1,0 32,128 Z"/>`;
  const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">${ring}\n  ${wave}\n</svg>\n`;
  writeFileSync(resolve(ROOT, "public/images/logo/icon-blue.svg"), logo);
  await png(logo, 2560, resolve(ROOT, "public/images/logo/icon-blue.png"));
  writeFileSync(resolve(ROOT, "public/favicon.svg"), logo);
  await png(logo, 32, resolve(ROOT, "public/favicon.png"));
  await png(logo, 256, resolve(ROOT, "public/apple-touch-icon.png"));
  await png(logo, 100, resolve(ROOT, "public/images/logo.png"));
}
