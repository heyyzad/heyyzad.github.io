// Makes the link preview pictures in public/og (1200x630 JPEG): one for each
// home page and each project, in both languages. They are drawn inside the
// built site, with its scripts off, so they use the site's own fonts and dark
// colours. Run by hand when names, kinds or card pictures change, then build
// again so the pictures are copied into the export:
//   npm run build && npm run og && npm run build
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import { LANES } from '../src/content/lanes.ts';
import { PROJECTS, projectName } from '../src/content/projects.ts';
import { SITE } from '../src/content/site.ts';
import { LANE_TINT, STATUS, UI } from '../src/content/ui.ts';

const OUT = 'public/og';
const PORT = 4391;
const LOCALES = ['en', 'ms'];
/** Card pictures on the home preview, left to right. */
const HOME_PHONES = ['tingkap', 'wakaf', 'tradax'];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const STYLE = `
  .og{ position:fixed; inset:0; overflow:hidden; background:var(--bg); color:var(--fg); font-family:var(--text) }
  .og-glow{ position:absolute; width:900px; height:900px; right:-260px; top:-150px; border-radius:50%;
    background:radial-gradient(closest-side, color-mix(in srgb, var(--t) 42%, transparent), transparent) }
  .og-l{ position:absolute; left:64px; top:56px; bottom:56px; width:var(--lw); display:flex; flex-direction:column }
  .og-who{ font:500 17px/1 var(--mono); letter-spacing:.08em; text-transform:uppercase; color:var(--mute) }
  .og-name{ margin-top:auto; font:900 var(--fs)/.86 var(--display); text-transform:uppercase; overflow-wrap:anywhere }
  .og-kind{ display:flex; align-items:center; gap:14px; margin-top:22px; font-size:27px; color:var(--mute) }
  .og-kind i{ flex:none; width:14px; height:14px; background:var(--t) }
  .og-st{ padding:6px 12px; border:2px solid currentColor; color:var(--fg); font:600 19px/1 var(--text) }
  .og-foot{ margin-top:32px; font:500 17px/1.3 var(--mono); color:var(--mute) }
  .og-phone{ position:absolute; width:300px; height:640px; border:11px solid #1c1c1c; border-radius:44px; overflow:hidden;
    background:#111; box-shadow:0 30px 80px rgba(0,0,0,.55) }
  .og-phone img{ display:block; width:100%; height:auto }
  .og-steps{ position:absolute; right:64px; top:70px; width:430px; margin:0; padding:0; list-style:none; display:flex; flex-direction:column; gap:22px }
  .og-steps li{ display:flex; align-items:center; gap:18px; font:900 40px/.92 var(--display); text-transform:uppercase }
  .og-steps b{ flex:none; display:grid; place-items:center; width:50px; height:50px; border:2px solid var(--fg); font:500 17px/1 var(--mono) }
`;

const phone = (file, style) => `<div class="og-phone" style="${style}"><img src="IMG/${file}" alt=""></div>`;

function frame({ tint, size, width = 600, left, right }) {
  return `<style>${STYLE}</style><div class="og" style="--t:${tint};--fs:${size}px;--lw:${width}px">
    <div class="og-glow"></div><div class="og-l">${left}</div>${right}</div>`;
}

function homeCard(locale) {
  const lanes = LANES.map((l) => l.name[locale]).join(' · ');
  return frame({
    tint: '#6C7BFF',
    size: 150,
    width: 500,
    left: `<div class="og-name">${esc(SITE.name)}</div>
      <div class="og-kind">${esc(SITE.tagline[locale])}</div>
      <div class="og-foot">${esc(lanes)}</div>`,
    right: HOME_PHONES.map((key, i) => {
      const p = PROJECTS.find((x) => x.key === key);
      return phone(p.pictures.card, `right:${330 - i * 140}px;top:${110 - i * 34}px;width:250px;height:560px;transform:rotate(${-8 + i * 5}deg);z-index:${i}`);
    }).join(''),
  });
}

function projectCard(p, locale) {
  const name = projectName(p, locale);
  const pub = p.type === 'public';
  const status = pub ? `<span class="og-st">${esc(STATUS[p.status][locale])}</span>` : '';
  const right = pub
    ? phone(p.pictures.card, 'right:120px;top:70px;transform:rotate(-5deg)')
    : `<ol class="og-steps">${p.flow
        .slice(0, 4)
        .map((f, i) => `<li><b>0${i + 1}</b><span>${esc(f.t[locale])}</span></li>`)
        .join('')}</ol>`;
  return frame({
    tint: pub ? p.tint : LANE_TINT[p.lane],
    size: name.length > 26 ? 84 : name.length > 16 ? 104 : 128,
    left: `<div class="og-who">${esc(SITE.name)}</div>
      <div class="og-name">${esc(name)}</div>
      <div class="og-kind"><i></i><span>${esc(p.kind[locale])}</span>${status}</div>
      <div class="og-foot">${esc(UI.lStack[locale])}: ${esc(p.stack.slice(0, 4).join(', '))}</div>`,
    right,
  });
}

/** The base path the export in out/ was built with, read from its home page. */
function builtBase() {
  const html = fs.readFileSync('out/index.html', 'utf8');
  const m = /(?:src|href)="([^"]*)\/_next\/static\//.exec(html);
  if (!m) throw new Error('out/index.html has no _next assets: run npm run build first');
  return m[1];
}

async function waitForServer(url) {
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`server at ${url} did not start`);
}

const base = builtBase();
const server = spawn(process.execPath, ['scripts/serve-out.mjs', String(PORT)], { env: { ...process.env, BASE_PATH: base }, stdio: 'ignore' });
const browser = await chromium.launch();
try {
  const home = `http://localhost:${PORT}${base}/`;
  await waitForServer(home);
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.route('**/*.js', (r) => r.abort());
  await page.goto(home);

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const cards = LOCALES.flatMap((locale) => [
    { file: `home-${locale}.jpg`, html: homeCard(locale) },
    ...PROJECTS.map((p) => ({ file: `${p.slug}-${locale}.jpg`, html: projectCard(p, locale) })),
  ]);
  for (const { file, html } of cards) {
    await page.evaluate(async (h) => {
      document.documentElement.dataset.theme = 'dark';
      document.body.innerHTML = h;
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode()));
    }, html.replaceAll('IMG/', `${base}/img/`));
    await page.screenshot({ path: `${OUT}/${file}`, type: 'jpeg', quality: 82 });
  }
  console.log(`og: wrote ${cards.length} pictures to ${OUT}/`);
} finally {
  await browser.close();
  server.kill();
}
