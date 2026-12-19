import { expect, test } from '@playwright/test';
import { allPages } from '../../src/lib/pages';
import { pagePath } from '../../src/lib/paths';

// Checks a published copy of the site: LIVE_URL=https://heyyzad.github.io/portfolio/ npx playwright test live
const LIVE = process.env.LIVE_URL;
const WA = 'https://wa.me/601156431284';

test.describe('published site', () => {
  test.skip(!LIVE, 'set LIVE_URL to the published address');
  test.describe.configure({ timeout: 120_000 });

  test('every page answers, loads cleanly and stays out of search', async ({ page }) => {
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
      if (!robots?.includes('noindex')) problems.push(`no noindex on ${url}`);
    }
    expect(problems).toEqual([]);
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
