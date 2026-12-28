/**
 * The Pantalytics logo: the painted wave in the blue ring.
 *
 * The painting (public/images/app-icons/pantalytics.png) is a finished picture.
 * Under 64 px its ink lines blur, so this script draws the same wave with two
 * thick lines around the purple ribbon, and writes the favicons from it.
 *
 * Usage: npm run logo
 */
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const PUBLIC = resolve(dirname(fileURLToPath(import.meta.url)), "../public");
const LOGO = resolve(PUBLIC, "images/logo");
const PAINTING = resolve(PUBLIC, "images/app-icons/pantalytics.png");

const RING = "#1a4f8c";
const RING_LIGHT = "#c0d6e4";
const PAPER = "#f6f1e4";
const INK = "#1b3a5c";
const PURPLE = "#9b99ff";

const small = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <defs><clipPath id="paper"><circle cx="128" cy="128" r="97"/></clipPath></defs>
  <circle cx="128" cy="128" r="104" fill="${PAPER}" stroke="${RING_LIGHT}" stroke-width="16"/>
  <circle cx="128" cy="128" r="120" fill="none" stroke="${RING}" stroke-width="16"/>
  <g clip-path="url(#paper)" fill="none">
    <path d="M28 166C70 158 88 130 128 131S176 106 226 100" stroke="${PURPLE}" stroke-width="20"/>
    <path d="M28 146C62 96 92 118 122 122S170 72 226 84" stroke="${INK}" stroke-width="9"/>
    <path d="M30 184C66 176 86 132 126 140S186 160 226 116" stroke="${INK}" stroke-width="9"/>
  </g>
</svg>
`;

const png = (size, dest) => sharp(Buffer.from(small), { density: 300 }).resize(size, size).png().toFile(dest);

mkdirSync(LOGO, { recursive: true });
copyFileSync(PAINTING, resolve(LOGO, "logo.png"));
writeFileSync(resolve(LOGO, "logo-small.svg"), small);
await png(256, resolve(LOGO, "logo-small.png"));
writeFileSync(resolve(PUBLIC, "favicon.svg"), small);
await png(32, resolve(PUBLIC, "favicon.png"));
await sharp(PAINTING).resize(256, 256).png().toFile(resolve(PUBLIC, "apple-touch-icon.png"));
