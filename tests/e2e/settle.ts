import type { Page } from '@playwright/test';

/**
 * Waits until the home page has its fonts, its moving parts running and the
 * hero's visible pictures decoded (a downloaded picture can still paint blank
 * for a moment under load). Measure positions only after this: fonts change
 * the height of every section.
 */
export async function settle(page: Page) {
  await page.waitForFunction(
    () => document.fonts.status === 'loaded' && !!document.querySelector('.hero.is-live') && !!document.querySelector('.reel.is-live'),
  );
  await page.evaluate(async () => {
    const shown = [...document.querySelectorAll<HTMLImageElement>('#top img')].filter((img) => img.getClientRects().length);
    await Promise.all(shown.map((img) => img.decode().catch(() => undefined)));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
}
