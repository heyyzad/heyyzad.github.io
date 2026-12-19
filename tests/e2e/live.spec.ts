import { expect, test } from '@playwright/test';
import { allPages } from '../../src/lib/pages';
import { OLD_KEYS } from '../../src/lib/pages';
import { pagePath, projectHref } from '../../src/lib/paths';

// Checks a published copy of the site.
// Preview (hidden from search): LIVE_URL=https://heyyzad.github.io/portfolio/ npx playwright test live
// Real site (open to search):   LIVE_URL=https://heyyzad.github.io/ LIVE_INDEXED=1 npx playwright test live
const LIVE = process.env.LIVE_URL;
const INDEXED = process.env.LIVE_INDEXED === '1';
const WA = 'https://wa.me/601156431284';

test.describe('published site', () => {
  test.skip(!LIVE, 'set LIVE_URL to the published address');
  test.describe.configure({ timeout: 120_000 });

  test(`every page answers, loads cleanly and is ${INDEXED ? 'open to' : 'kept out of'} search`, async ({ page }) => {
    const problems: string[] = [];
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    // ERR_ABORTED is the browser cancelling a picture download when the test moves to the next page.
    page.on('requestfailed', (r) => r.failure()?.errorText !== 'net::ERR_ABORTED' && problems.push(`failed ${r.url()} ${r.failure()?.errorText}`));
    page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text().slice(0, 120)}`));
    page.on('pageerror', (e) => problems.push(`error: ${e.message.slice(0, 120)}`));
    for (const { locale, slug } of allPages()) {
      const url = LIVE + pagePath(locale, slug).slice(1);
      const res = await page.goto(url, { waitUntil: 'load' });
      if (res?.status() !== 200) problems.push(`${res?.status()} ${url}`);
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      const hidden = !!robots?.includes('noindex');
      if (hidden !== !INDEXED) problems.push(`${hidden ? 'noindex' : 'no noindex'} on ${url}`);
      // The address search engines are told to use is this page's own published address.
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      if (canonical !== url) problems.push(`canonical ${canonical} on ${url}`);
    }
    expect(problems).toEqual([]);
  });

  test('links to the first version of the site open the right project', async ({ page }) => {
    for (const [key, slug] of Object.entries(OLD_KEYS).slice(0, 3)) {
      await page.goto(`${LIVE}#${key}`);
      await expect(page).toHaveURL(LIVE + projectHref(slug, 'en').slice(1));
    }
  });

  test('a missing page shows the not-found page', async ({ page }) => {
    const res = await page.goto(`${LIVE}work/no-such-thing/`);
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('Page not found');
  });

  test('WhatsApp opens wa.me with the number', async ({ page, context }) => {
    // Answer for wa.me here, so the test sends nothing to WhatsApp.
    await context.route('https://wa.me/**', (r) => r.fulfill({ contentType: 'text/html', body: 'ok' }));
    for (const path of ['', 'ms/', 'work/server-care/']) {
      await page.goto(LIVE + path);
      const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
      expect(hrefs.length).toBeGreaterThan(0);
      expect(hrefs.filter((h) => !h.startsWith(WA))).toEqual([]);
      const button = page.locator(path.includes('work') ? '.v-bar .bar-wa' : '.bar .bar-wa');
      const [popup] = await Promise.all([page.waitForEvent('popup'), button.click()]);
      expect(popup.url().startsWith(WA)).toBe(true);
      await popup.close();
    }
  });
});
