import { expect, test } from '@playwright/test';

// Spec: tap targets are at least 40px. Links inside running text are exempt (they are words).
const PAGES = ['./', 'ms/', 'work/tingkap-travel/', 'work/server-care/', 'ms/work/permit-approval-system/'];

for (const [label, viewport, phone] of [
  ['phone', { width: 390, height: 844 }, true],
  ['desktop', { width: 1440, height: 900 }, false],
] as const) {
  test.describe(`tap sizes, ${label}`, () => {
    test.use({ viewport, isMobile: phone, hasTouch: phone });

    for (const path of PAGES) {
      test(`${path}: every button and link is at least 40 by 40`, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const small = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('a, button, summary, [tabindex="0"]')]
            .filter((el) => {
              const cs = getComputedStyle(el);
              if (!el.getClientRects().length || cs.visibility === 'hidden' || cs.display === 'inline') return false;
              if (el.offsetWidth <= 1 || el.closest('.sr')) return false; // the skip link, shown only on focus
              return el.offsetWidth < 40 || el.offsetHeight < 40;
            })
            .map((el) => `${el.offsetWidth}x${el.offsetHeight} ${el.className} "${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 24)}"`),
        );
        expect([...new Set(small)]).toEqual([]);
      });
    }
  });
}
