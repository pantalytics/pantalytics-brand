/**
 * App banners: the first `images` entry of each Odoo module, which is the
 * only picture the Odoo app store shows on its cards (and the thumbnail on
 * the MCP Pro app store tiles). One template for the Open apps: the icon on its
 * tile, the name and a few words that say what the app does, on a woodblock
 * print of hills in the app's own two colours.
 *
 * The print is one picture in grey, app-banners-print.jpg; "The ink" below
 * turns its greys into the two colours of the icon (app-icons.data.mjs).
 *
 * 1120x560 (2:1, the Odoo store card). Everything sits inside the 16:9
 * centre, because the MCP Pro tile crops the banner to 16:9.
 *
 * Renders HTML with headless Chrome so the self-hosted Murecho is used.
 * Run `npm run icons` first: the banners take the icons from
 * public/images/app-icons/tile/.
 *
 * Usage:
 *   node scripts/app-banners.mjs            # render into public/images/app-banners/
 *   node scripts/app-banners.mjs --install  # also copy into the addon repos
 *   CHROME=/path/to/chrome node scripts/app-banners.mjs
 */
import { mkdirSync, writeFileSync, copyFileSync, existsSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { ICONS as DRAWN } from "./app-icons.data.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const GITHUB = resolve(ROOT, "..");
const ICONS = resolve(ROOT, "public/images/app-icons/tile");
const FONTS = resolve(ROOT, "public/fonts");
const PRINT = resolve(ROOT, "scripts/app-banners-print.jpg");
const OUT = resolve(ROOT, "public/images/app-banners");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/** banner name → icon, name, tagline, install targets (module dirs) */
const BANNERS = {
  "open-accounting": {
    icon: "open-accounting",
    name: "Open Accounting",
    tagline: "Bank, reports and budgets",
    install: ["odoo-open-accounting/pan_accounting"],
  },
  "open-helpdesk": {
    icon: "open-helpdesk",
    name: "Open Helpdesk",
    tagline: "Customer tickets from email",
    install: ["odoo-open-helpdesk/pan_helpdesk"],
  },
  "open-documents": {
    icon: "open-documents",
    name: "Open Documents",
    tagline: "Folders and files for everyone",
    install: ["odoo-open-documents/pan_documents"],
  },
  "open-sign": {
    icon: "open-sign",
    name: "Open Sign",
    tagline: "Send documents for signature",
    install: ["odoo-open-sign/pan_sign"],
  },
  "open-field-service": {
    icon: "open-field-service",
    name: "Open Field Service",
    tagline: "Work orders at the customer",
    install: ["odoo-open-field-service/pan_field_service"],
  },
  "open-dashboards": {
    icon: "open-dashboards",
    name: "Open Dashboards",
    tagline: "Sales, cash and pipeline",
    install: ["odoo-open-dashboards/pan_dashboards"],
  },
  "open-marketing-automation": {
    icon: "open-marketing-automation",
    name: "Open Marketing Automation",
    tagline: "Campaigns that follow up",
    install: ["odoo-open-marketing-automation/pan_marketing_automation"],
  },
  "open-approvals": {
    icon: "open-approvals",
    name: "Open Approvals",
    tagline: "Requests, approved in order",
    install: ["odoo-open-approvals/pan_approvals"],
  },
  "open-planning": {
    icon: "open-planning",
    name: "Open Planning",
    tagline: "Shifts and tasks on a timeline",
    install: ["odoo-open-planning/pan_planning"],
  },
  "open-barcode": {
    icon: "open-barcode",
    name: "Open Barcode",
    tagline: "Receive, pick and count by scan",
    install: ["odoo-open-barcode/pan_barcode"],
  },
  "open-rental": {
    icon: "open-rental",
    name: "Open Rental",
    tagline: "Rent out, deliver and get back",
    install: ["odoo-open-rental/pan_rental"],
  },
  "open-quality": {
    icon: "open-quality",
    name: "Open Quality",
    tagline: "Checks and alerts on goods",
    install: ["odoo-open-manufacturing/pan_quality"],
  },
  "open-shop-floor": {
    icon: "open-shop-floor",
    name: "Open Shop Floor",
    tagline: "Work orders on a tablet",
    install: ["odoo-open-manufacturing/pan_shop_floor"],
  },
  "open-engineering-changes": {
    icon: "open-engineering-changes",
    name: "Open Engineering Changes",
    tagline: "New versions of your products",
    install: ["odoo-open-manufacturing/pan_plm"],
  },
  "open-appointments": {
    icon: "open-appointments",
    name: "Open Appointments",
    tagline: "Customers book a time online",
    install: ["odoo-open-appointments/pan_appointments"],
  },
  "open-timesheets": {
    icon: "open-timesheets",
    name: "Open Timesheets",
    tagline: "Fill in and approve the week",
    install: ["odoo-open-timesheets/pan_timesheets"],
  },
};

// ─── The ink: the greys of the print become the two colours of the icon ────

const [WIDTH, HEIGHT] = [1120, 560];
const WHITE = [255, 255, 255];
const NIGHT = [0, 29, 33];
const parts = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (from, to, share) => from.map((v, i) => Math.round(v + (to[i] - v) * share));
const lightness = ([r, g, b]) => 0.299 * r + 0.587 * g + 0.114 * b;

/** Grey (0 to 1) → colour: the back hill dark, the front hills light, the sky pale. */
const ramp = (dark, light) => [
  [0.3, mix(dark, NIGHT, 0.12)],
  [0.4, dark],
  [0.48, mix(dark, light, 0.18)],
  [0.54, light],
  [0.61, mix(light, WHITE, 0.25)],
  [0.65, mix(light, WHITE, 0.66)],
  [0.71, mix(light, WHITE, 0.78)],
  [0.8, mix(light, WHITE, 0.92)],
];

const print = await sharp(PRINT).toColourspace("b-w").raw().toBuffer();

const printed = async (stops) => {
  const inks = Array.from({ length: 256 }, (_, grey) => {
    const v = grey / 255;
    const next = stops.findIndex(([at]) => at > v);
    if (next === 0) return stops[0][1];
    if (next < 0) return stops.at(-1)[1];
    const [[from, a], [to, b]] = [stops[next - 1], stops[next]];
    return mix(a, b, (v - from) / (to - from));
  });
  const pixels = Buffer.from([...print].flatMap((grey) => inks[grey]));
  const png = await sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 3 } }).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
};

// ─── The template ──────────────────────────────────────────────────────────

const html = async ({ icon, name, tagline }) => {
  const [dark, light] = DRAWN[icon].colors.map(parts).sort((a, b) => lightness(a) - lightness(b));
  return `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face { font-family: Murecho; src: url("file://${FONTS}/murecho-latin.woff2") format("woff2"); font-weight: 400 700; }
  html, body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    background: url("${await printed(ramp(dark, light))}");
    font-family: Murecho, sans-serif; color: rgb(${mix(dark, NIGHT, 0.65)});
    display: flex; align-items: center; gap: 44px; padding: 0 0 64px 84px; box-sizing: border-box;
  }
  img { width: 300px; height: 300px; flex: none; filter: drop-shadow(0 6px 10px rgba(${NIGHT}, 0.16)); }
  h1 { margin: 0 0 16px; font-size: 62px; font-weight: 700; max-width: 630px; line-height: 1.05; letter-spacing: -0.015em; }
  p { margin: 0; font-size: 40px; font-weight: 500; white-space: nowrap; line-height: 1.25; }
</style>
<img src="file://${ICONS}/${icon}.png">
<div><h1>${name}</h1><p>${tagline}</p></div>
`;
};

const install = process.argv.includes("--install");
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "app-banners-"));

for (const [key, banner] of Object.entries(BANNERS)) {
  const page = join(tmp, `${key}.html`);
  writeFileSync(page, await html(banner));
  const shot = join(tmp, `${key}.png`);
  const dest = `${OUT}/${key}.png`;
  execFileSync(CHROME, [
    "--headless", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []), "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=1", `--window-size=${WIDTH},${HEIGHT}`, "--virtual-time-budget=2000",
    `--screenshot=${shot}`, `file://${page}`,
  ], { stdio: "ignore" });
  // 256 colours are plenty for two inks, and less than half the size.
  await sharp(shot).png({ palette: true, quality: 95 }).toFile(dest);
  console.log(`rendered ${key}`);
  if (!install) continue;
  for (const addon of banner.install) {
    const target = resolve(GITHUB, addon, "static/description/banner.png");
    if (!existsSync(dirname(target))) { console.warn(`skip ${target}: missing`); continue; }
    copyFileSync(dest, target);
    console.log(`installed ${key} -> ${addon}`);
  }
}
