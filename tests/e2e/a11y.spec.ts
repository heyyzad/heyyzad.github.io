import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { settle } from './settle';

const PAGES = ['./', 'work/tingkap-travel/', 'work/server-care/'];
const SIZES = [
  ['phone', { width: 390, height: 844 }],
  ['desktop', { width: 1440, height: 900 }],
] as const;

// One axe run takes 2.5 to 5.5 seconds on the home page.
test.describe.configure({ timeout: 60_000 });

for (const locale of ['en', 'ms'] as const) {
  for (const theme of ['dark', 'light'] as const) {
    for (const [label, viewport] of SIZES) {
      for (const p of PAGES) {
        test(`${locale} ${theme} ${label} ${p}: no serious or critical accessibility issues`, async ({ browser }) => {
          const phone = label === 'phone';
          const ctx = await browser.newContext({ viewport, isMobile: phone, hasTouch: phone });
          await ctx.addInitScript((t) => localStorage.setItem('hz3-theme', t), theme);
          const page = await ctx.newPage();
          await page.goto(`${locale === 'ms' ? 'ms/' : ''}${p}`);
          if (p === './') await settle(page);
          else await page.waitForSelector('.viewer.is-live', { state: 'attached' });
          // Let entrance animations finish, so colours are measured as they rest.
          await page.waitForTimeout(600);
          const { violations } = await new AxeBuilder({ page }).analyze();
          await ctx.close();
          const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(serious.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}x, e.g. ${v.nodes[0].target.join(' ')}`)).toEqual([]);
        });
      }
    }
  }
}
