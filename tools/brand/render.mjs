// Draws the app icon set and the Play Store banner. Needs Playwright and Chrome, which the app itself does not use:
//   npm i --no-save playwright && node tools/brand/render.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)).replaceAll('\\', '/');
const RED = '#C4281F', INK = '#14213D', ICE = '#CBE3E6', GREEN = '#1C6B45', LAMP = '#F4C95D';

/** Same outline as src/components/stamp.tsx */
function perforated(w, h, pitch, r) {
  const nx = Math.round(w / pitch), ny = Math.round(h / pitch), px = w / nx, py = h / ny;
  const bites = (n, p, at) => Array.from({ length: n - 1 }, (_, i) => `L${at((i + 1) * p - r)}A${r} ${r} 0 0 0 ${at((i + 1) * p + r)}`).join('');
  return 'M0 0' + bites(nx, px, (d) => `${d} 0`) + `L${w} 0` + bites(ny, py, (d) => `${w} ${d}`) + `L${w} ${h}` + bites(nx, px, (d) => `${w - d} ${h}`) + `L0 ${h}` + bites(ny, py, (d) => `0 ${h - d}`) + 'Z';
}
const TREE = 'M240 92L318 204H280L350 306H308L384 418H96L172 306H130L200 204H162Z';
const STAMP = perforated(480, 560, 68, 19);
// The stamp is 480 x 560, centred on 0,0.
const stamp = `<g transform="rotate(-7) translate(-240 -280)">
  <path d="${STAMP}" fill="#fff"/><rect x="44" y="44" width="392" height="472" fill="${ICE}"/>
  <path d="M44 436Q150 372 260 420T436 396V516H44Z" fill="#fff"/><path d="M222 400h36v62h-36z" fill="#6B4226"/>
  <path d="${TREE}" fill="${GREEN}"/><circle cx="240" cy="92" r="21" fill="${LAMP}"/></g>`;
const mark = `<g transform="translate(150 168)" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round">${[0, 38, 76].map((y) => `<path d="M0 ${y}q21 -19 42 0t42 0t42 0t42 0"/>`).join('')}</g>`;
const svg = (size, scale, body, bg = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-512 -512 1024 1024">${bg}<g transform="scale(${scale})">${body}</g></svg>`;
const solid = `<rect x="-512" y="-512" width="1024" height="1024" fill="${RED}"/>`;
const mono = `<path transform="translate(-240 -280)" fill="#fff" fill-rule="evenodd" d="${STAMP}${TREE}M222 418h36v52h-36z"/>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
async function shoot(html, w, h, file, transparent = true) {
  await page.setViewportSize({ width: w, height: h });
  fs.writeFileSync(`${ROOT}tools/brand/.tmp.html`, `<!doctype html><style>body{margin:0}svg{display:block}</style>${html}`);
  await page.goto(`file:///${ROOT}tools/brand/.tmp.html`); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
  await page.screenshot({ path: ROOT + file, omitBackground: transparent });
  console.log(file);
}
await shoot(svg(1024, 1.28, stamp + mark, solid), 1024, 1024, 'assets/icon.png', false);
for (const px of [512, 114]) await shoot(svg(px, 1.28, stamp + mark, solid), px, px, `store/icon-${px}.png`); // Amazon wants both
await shoot(svg(1024, 0.86, stamp + mark), 1024, 1024, 'assets/android-icon-foreground.png'); // inside Android's 66% safe circle
await shoot(svg(1024, 0.86, mono), 1024, 1024, 'assets/android-icon-monochrome.png');
await shoot(svg(96, 1.6, mono), 96, 96, 'assets/notification-icon.png');
await shoot(svg(1024, 1.5, stamp + mark), 1024, 1024, 'assets/splash-icon.png');
await shoot(svg(48, 1.5, stamp), 48, 48, 'assets/favicon.png');
await shoot(fs.readFileSync(`${ROOT}tools/brand/feature.html`, 'utf8').replace('<!--STAMPS-->', [['frame/14', -9, 0], ['frame/01', 10, 236], ['face/02', 1, 118]].map(([a, r, x]) =>
  `<svg class="s" style="left:${x}px;transform:rotate(${r}deg)" width="186" height="244" viewBox="0 0 186 244"><path d="${perforated(186, 244, 14, 4)}" fill="#fff"/><rect x="12" y="12" width="162" height="220" fill="#9FC3D6"/><image href="../../assets/art/${a}.webp" x="12" y="12" width="162" height="220" preserveAspectRatio="xMidYMid slice"/></svg>`).join('')), 1024, 500, 'store/feature-graphic.png', false);
fs.rmSync(`${ROOT}tools/brand/.tmp.html`);
await browser.close();
