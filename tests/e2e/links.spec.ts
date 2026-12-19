import { expect, test } from '@playwright/test';
import { env } from '../../src/lib/env';

const BASE = env.basePath;

test.describe('old links from the first version of the site', () => {
  test('#care opens the server care page, and Back does not return to the old address', async ({ page }) => {
    await page.goto('./#care');
    await expect(page).toHaveURL(/\/work\/server-care\/$/);
    await expect(page.locator('h1')).toHaveText('Server care');
    await page.goBack().catch(() => {});
    expect(page.url()).not.toContain('#care');
  });

  test('a Malay old link opens the Malay page', async ({ page }) => {
    await page.goto('ms/#wakaf');
    await expect(page).toHaveURL(/\/ms\/work\/global-wakaf\/$/);
  });

  test('the forward happens before the home page is drawn', async ({ page }) => {
    const painted: string[] = [];
    await page.exposeFunction('notePaint', (u: string) => painted.push(u));
    await page.addInitScript(() => {
      new PerformanceObserver((list) => {
        if (list.getEntries().length) (window as unknown as { notePaint: (u: string) => void }).notePaint(location.pathname);
      }).observe({ type: 'paint', buffered: true });
    });
    await page.goto('./#tradax');
    await expect(page).toHaveURL(/\/work\/tradax\/$/);
    await page.waitForTimeout(300);
    expect(painted.filter((p) => !p.includes('/work/'))).toEqual([]);
  });

  test('section links and unknown hashes stay on the home page', async ({ page }) => {
    for (const hash of ['#contact', '#work', '#nothing-here']) {
      await page.goto(`./${hash}`);
      await page.waitForTimeout(400);
      expect(new URL(page.url()).pathname).toBe(`${BASE}/`);
      expect(new URL(page.url()).hash).toBe(hash);
    }
  });
});

test.describe('not-found page', () => {
  test('a missing page says so in both languages, links home, and looks like the site', async ({ page }) => {
    const res = await page.goto('work/no-such-thing/');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('Page not found');
    await expect(page.locator('main')).toContainText('Halaman tidak dijumpai');
    await expect(page.locator(`main a[href="${BASE}/"]`)).toBeVisible();
    await expect(page.locator(`main a[href="${BASE}/ms/"]`)).toBeVisible();
    const look = await page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      bg: getComputedStyle(document.body).backgroundColor,
      font: getComputedStyle(document.querySelector('h1')!).fontFamily,
    }));
    expect(look.theme).toBe('dark');
    expect(look.bg).not.toBe('rgba(0, 0, 0, 0)');
    expect(look.font).toMatch(/Sofia/i);
    expect(await page.locator('meta[name="robots"]').getAttribute('content')).toMatch(/noindex/);
  });
});
