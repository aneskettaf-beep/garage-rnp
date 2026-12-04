// Génère l'identité visuelle du Garage RNP :
//   src/assets/logo.svg, public/favicon.svg,
//   public/apple-touch-icon.png (180x180), public/og-image.jpg (1200x630).
// Lettres dessinées à la main (polygones), sans police. Usage :
//   node scripts/build-identity.mjs
import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const RED = '#e10600';
const WHITE = '#f4f4f5';
const BG = '#0e0f11';
const SLANT = 0.24; // italique (~13.5°)

// --- Lettres "RNP" : hauteur 60, pleins de 18 ------------------------------
// Chaque lettre = liste de contours (le 1er = extérieur, suivants = trous).
const R = [
  [[0, 0], [50, 0], [64, 12], [64, 24], [55, 33], [66, 60], [45, 60], [36, 37], [18, 37], [18, 60], [0, 60]],
  [[18, 14], [43, 14], [46, 17], [46, 20], [43, 23], [18, 23]],
];
const N = [
  [[0, 0], [20, 0], [44, 34], [44, 0], [62, 0], [62, 60], [42, 60], [18, 26], [18, 60], [0, 60]],
];
const P = [
  [[0, 0], [50, 0], [62, 12], [62, 28], [50, 40], [18, 40], [18, 60], [0, 60]],
  [[18, 14], [41, 14], [44, 17], [44, 23], [41, 26], [18, 26]],
];

// --- "GARAGE" : traits épais, hauteur 12 ------------------------------------
const G_ = [[[10, 0], [0, 0], [0, 12], [10, 12], [10, 6], [5, 6]]];
const A_ = [[[0, 12], [0, 3], [3, 0], [10, 0], [10, 12]], [[0, 7], [10, 7]]];
const R_ = [[[0, 12], [0, 0], [10, 0], [10, 6], [0, 6]], [[5, 6], [10, 12]]];
const E_ = [[[10, 0], [0, 0], [0, 12], [10, 12]], [[0, 6], [8, 6]]];

const fmt = (n) => +n.toFixed(2);
// Translation + inclinaison autour de la ligne de base `base`.
const place = (pts, dx, dy, base) =>
  pts.map(([x, y]) => [fmt(x + dx + SLANT * (base - (y + dy))), fmt(y + dy)]);
const poly = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';
const line = (pts) => 'M' + pts.map((p) => p.join(' ')).join('L');

function glyphPath(glyph, dx, dy, base) {
  return glyph.map((c) => poly(place(c, dx, dy, base))).join('');
}

// Logo complet. Bloc RNP : y 22..82 ; GARAGE : y 0..12.
function buildLogo() {
  const top = 22;
  const base = top + 60;
  const rnp = [
    glyphPath(R, 0, top, base),
    glyphPath(N, 74, top, base),
    glyphPath(P, 146, top, base),
  ].join('');
  // Coupe "racing" : fente horizontale à travers RNP + filet de vitesse.
  const cutY = top + 44;
  const garage = [G_, A_, R_, A_, G_, E_];
  const step = 35.6;
  const gx0 = 18;
  const gPaths = garage
    .map((g, i) => g.map((s) => line(place(s, gx0 + i * step, 0, 12))).join(''))
    .join('');
  const width = 222;
  const height = 84;
  return { rnp, gPaths, cutY, width, height };
}

function logoSvg() {
  const { rnp, gPaths, cutY, width, height } = buildLogo();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${width + 4} ${height + 2}" width="${width + 4}" height="${height + 2}">
<defs><mask id="rnp-cut" maskUnits="userSpaceOnUse" x="-10" y="-10" width="${width + 20}" height="${height + 20}"><rect x="-10" y="-10" width="${width + 20}" height="${height + 20}" fill="#fff"/><rect x="-10" y="${cutY}" width="${width + 20}" height="3" fill="#000"/></mask></defs>
<path fill="${RED}" fill-rule="evenodd" mask="url(#rnp-cut)" d="${rnp}"/>
<path fill="none" stroke="${WHITE}" stroke-width="2.8" stroke-linejoin="miter" stroke-linecap="butt" d="${gPaths}"/>
</svg>
`;
}

function faviconSvg() {
  // Monogramme R rouge sur carré sombre arrondi. viewBox 64.
  const s = 0.62;
  const scaled = R.map((c) => c.map(([x, y]) => [x * s, y * s]));
  const base = 60 * s;
  const d = glyphPath(scaled, 8, 11, 11 + base);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<rect width="64" height="64" rx="12" fill="${BG}"/>
<path fill="${RED}" fill-rule="evenodd" d="${d}"/>
<rect x="8" y="53" width="48" height="3" rx="1.5" fill="${RED}" opacity=".9"/>
</svg>
`;
}

async function ogImage(logo) {
  const W = 1200;
  const H = 630;
  const photo = await sharp(`${root}src/assets/photos/rayonnage-pneus.webp`)
    .resize({ height: H }) // 680x453 -> ~946x630 (x1.39)
    .extract({ left: 246, top: 0, width: 700, height: H })
    .modulate({ brightness: 0.72, saturation: 0.9 })
    .toBuffer();
  const logoInner = logo.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
  <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="${BG}" stop-opacity="1"/>
    <stop offset="0.45" stop-color="${BG}" stop-opacity="1"/>
    <stop offset="0.72" stop-color="${BG}" stop-opacity="0.55"/>
    <stop offset="1" stop-color="${BG}" stop-opacity="0.15"/>
  </linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#fade)"/>
<rect x="0" y="0" width="10" height="${H}" fill="${RED}"/>
<g transform="translate(72 64) scale(1.55)">${logoInner}</g>
<g font-family="Arial, Helvetica, sans-serif" font-style="italic" font-weight="700">
  <text x="72" y="300" font-size="62" fill="${WHITE}">Pneus neufs</text>
  <text x="72" y="372" font-size="62" fill="${WHITE}">&amp; d’occasion</text>
  <text x="72" y="444" font-size="62" fill="${RED}">à Annecy</text>
  <rect x="72" y="496" width="356" height="70" rx="10" fill="${RED}"/>
  <text x="250" y="544" font-size="38" fill="#ffffff" text-anchor="middle">06 99 88 68 23</text>
</g>
</svg>`;
  await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
    .composite([
      { input: photo, left: W - 700, top: 0 },
      { input: Buffer.from(overlay), left: 0, top: 0 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${root}public/og-image.jpg`);
}

const logo = logoSvg();
const favicon = faviconSvg();
await writeFile(`${root}src/assets/logo.svg`, logo);
await writeFile(`${root}public/favicon.svg`, favicon);
await sharp(Buffer.from(favicon), { density: 300 })
  .resize(180, 180)
  .flatten({ background: BG })
  .png()
  .toFile(`${root}public/apple-touch-icon.png`);
await ogImage(logo);

// Aperçus de contrôle (optionnel) : PREVIEW_DIR=... node scripts/build-identity.mjs
const out = process.env.PREVIEW_DIR;
if (out) {
  const onBg = (svg, w) =>
    sharp(Buffer.from(svg), { density: 600 }).resize({ width: w }).flatten({ background: BG }).png();
  await onBg(logo, 160).toFile(`${out}/logo-160.png`);
  await onBg(logo, 640).toFile(`${out}/logo-640.png`);
  await onBg(favicon, 32).toFile(`${out}/favicon-32.png`);
  await onBg(favicon, 16).toFile(`${out}/favicon-16.png`);
  await onBg(favicon, 256).toFile(`${out}/favicon-256.png`);
}
console.log('Identité générée.', (await readFile(`${root}src/assets/logo.svg`)).length, 'octets (logo)');
