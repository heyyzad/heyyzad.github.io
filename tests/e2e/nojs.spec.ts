import { expect, test } from '@playwright/test';
import { PROJECTS, projectName } from '../../src/content/projects';
import { FAQ } from '../../src/content/faq';
import { UI } from '../../src/content/ui';

// innerText follows CSS text-transform, and the labels are set in capitals.
const flat = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
const home = (locale: 'en' | 'ms') => (locale === 'ms' ? 'ms/' : './');

test.use({ javaScriptEnabled: false });

for (const [label, viewport] of [
  ['phone', { width: 390, height: 844 }],
  ['desktop', { width: 1440, height: 900 }],
] as const) {
  test.describe(`without JavaScript, ${label}`, () => {
    test.use({ viewport });

    for (const locale of ['en', 'ms'] as const) {
      test(`${locale} home shows every project, WhatsApp and the questions`, async ({ page }) => {
        await page.goto(home(locale));
        const text = flat(await page.evaluate(() => document.body.innerText));
        const missing = PROJECTS.map((p) => projectName(p, locale)).filter((n) => !text.includes(flat(n)));
        expect(missing).toEqual([]);
        await expect(page.locator('#waLink')).toBeVisible();
        expect(await page.locator('#waLink').getAttribute('href')).toMatch(/^https:\/\/wa\.me\//);
        const questions = FAQ.map((q) => q.q[locale]).filter((q) => !text.includes(flat(q)));
        expect(questions).toEqual([]);
      });

      test(`${locale} project pages show the objective, my part and the highlights`, async ({ page }) => {
        const problems: string[] = [];
        for (const p of PROJECTS) {
          await page.goto(`${locale === 'ms' ? 'ms/' : ''}work/${p.slug}/`);
          const text = flat(await page.evaluate(() => document.body.innerText));
          const want = [UI.lGoal[locale], p.goal[locale], UI.lRole[locale], p.role[locale], ...p.facts.map((f) => f[locale])];
          const missing = want.filter((w) => !text.includes(flat(w)));
          if (missing.length) problems.push(`${p.slug}: ${missing.map((m) => m.slice(0, 30)).join(' | ')}`);
        }
        expect(problems).toEqual([]);
      });
    }
  });
}

// The head script runs but the app never starts: an old phone that cannot run
// the bundle, or a connection that drops it. The page must read as without JavaScript.
test.describe('scripts fail to load, phone', () => {
  test.use({ javaScriptEnabled: true, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  for (const locale of ['en', 'ms'] as const) {
    test(`${locale} home still shows every project, and the hero devices appear`, async ({ page }) => {
      await page.route('**/_next/static/chunks/**/*.js', (route) => route.abort());
      await page.goto(home(locale));
      const text = flat(await page.evaluate(() => document.body.innerText));
      const missing = PROJECTS.map((p) => projectName(p, locale)).filter((n) => !text.includes(flat(n)));
      expect(missing).toEqual([]);
      await expect(page.locator('#waLink')).toBeVisible();
      // The ring never starts, so after a short wait the devices show as they are.
      await expect.poll(() => page.evaluate(() => getComputedStyle(document.querySelector('.o-card')!).opacity), { timeout: 10_000 }).toBe('1');
    });
  }
});
