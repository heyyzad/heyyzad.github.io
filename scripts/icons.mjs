// Draws the PNG copies of public/icon.svg (the HH monogram) for browsers and
// phones that do not take an SVG icon: a 32px tab icon and a 180px home-screen
// icon. Run after changing the SVG: npm run icons
import { chromium } from 'playwright';
import fs from 'node:fs';

const svg = fs.readFileSync('public/icon.svg', 'utf8');
const SIZES = [
  { file: 'public/icon-32.png', size: 32, round: true },
  // iOS rounds the corners itself and shows transparent corners as black: square, no rounding.
  { file: 'public/apple-icon.png', size: 180, round: false },
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const { file, size, round } of SIZES) {
  await page.setViewportSize({ width: size, height: size });
  const art = round ? svg : svg.replace(' rx="12"', '');
  await page.setContent(`<body style="margin:0;background:transparent">${art.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
  await page.screenshot({ path: file, omitBackground: true });
  console.log(`icons: ${file} ${size}px`);
}
await browser.close();
