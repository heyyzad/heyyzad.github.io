import { expect, test } from '@playwright/test';

test('fonts come from the site', async ({ page }) => {
  const fontRequests: string[] = [];
  page.on('request', (r) => {
    if (r.resourceType() === 'font' || /fonts\.(googleapis|gstatic)\.com/.test(r.url())) fontRequests.push(r.url());
  });
  await page.goto('./');
  const loaded = await page.evaluate(async () => {
    const css = getComputedStyle(document.documentElement);
    const faces = ['--face-display', '--face-text', '--face-mono'].map((v) => css.getPropertyValue(v).trim());
    // Only the site's own font, the first in each list: the fallback after it is the computer's Arial,
    // which Linux machines do not have (loading it there fails, harmlessly for visitors).
    const own = faces.map((f) => f.split(',')[0].trim());
    const counts = await Promise.all(own.map(async (f) => (await document.fonts.load(`800 40px ${f}`)).length));
    return { faces, counts };
  });
  expect(loaded.faces.every(Boolean)).toBe(true);
  expect(loaded.counts.every((n) => n > 0)).toBe(true);
  expect(fontRequests.length).toBeGreaterThan(0);
  expect(fontRequests.filter((u) => !u.startsWith(new URL(page.url()).origin))).toEqual([]);
});

test.describe('the address decides the language', () => {
  test.use({ locale: 'en-US' });
  test('a Malay link stays Malay for an English visitor', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('hz3-lang', 'en'));
    await page.goto('ms/work/server-care/');
    const url = page.url();
    await page.waitForTimeout(1500);
    expect(page.url()).toBe(url);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ms');
    await expect(page.locator('.lang:visible a[aria-current="page"]')).toHaveText('BM');
    await expect(page.locator('.v-close')).toHaveAttribute('aria-label', 'Tutup');
  });
});

test('language switch goes to the twin page', async ({ page }) => {
  await page.goto('work/tradax/');
  await page.locator('.lang:visible a[hreflang="ms"]').click();
  await expect(page).toHaveURL(/\/ms\/work\/tradax\/$/);
  await page.locator('.lang:visible a[hreflang="en"]').click();
  // A plain /work\/tradax\/$/ would already match the Malay address, before the click lands.
  await expect(page).toHaveURL((u) => u.pathname.endsWith('/work/tradax/') && !u.pathname.includes('/ms/'));
});

test('theme is remembered without a flash', async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      (window as unknown as { themeAtLoad: string }).themeAtLoad = document.documentElement.dataset.theme ?? '';
    });
  });
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('.theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('.theme')).toHaveAttribute('aria-label', 'Switch to dark mode');
  await page.reload();
  expect(await page.evaluate(() => (window as unknown as { themeAtLoad: string }).themeAtLoad)).toBe('light');
});

test('WhatsApp links use the number and are big enough to tap', async ({ page }) => {
  for (const [path, buttons] of [['./', ['.bar-wa', '.fab']], ['work/server-care/', ['.v-bar .bar-wa']]] as const) {
    await page.goto(path);
    const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
    expect(hrefs.length).toBeGreaterThan(0);
    expect(hrefs.filter((h) => !h.startsWith('https://wa.me/601156431284'))).toEqual([]);
    for (const sel of buttons) {
      // Layout size: the project page's 0.32s entrance briefly scales everything to 97%.
      const box = await page.locator(sel).evaluate((el: HTMLElement) => ({ width: el.offsetWidth, height: el.offsetHeight }));
      expect(box.width, sel).toBeGreaterThanOrEqual(40);
      expect(box.height, sel).toBeGreaterThanOrEqual(40);
    }
  }
});

test('pages load with no failed requests and no console errors', async ({ page }) => {
  const problems: string[] = [];
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  for (const path of ['./', 'ms/', 'work/server-care/', 'ms/work/tradax/']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }
  expect(problems).toEqual([]);
});
