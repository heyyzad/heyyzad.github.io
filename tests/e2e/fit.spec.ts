import { expect, test } from '@playwright/test';

const WIDTHS = [320, 360, 390, 768, 1024, 1440, 1920, 2560];
const SECTIONS = ['top', 'do', 'work', 'more', 'how', 'faq', 'contact'];

for (const locale of ['en', 'ms'] as const) {
  for (const theme of ['dark', 'light'] as const) {
    for (const width of WIDTHS) {
      test(`${locale} ${theme} ${width}: no sideways scroll and the bar and WhatsApp buttons fit`, async ({ browser }) => {
        const phone = width < 900;
        const ctx = await browser.newContext({ viewport: { width, height: phone ? 780 : 900 }, isMobile: phone, hasTouch: phone });
        await ctx.addInitScript((t) => localStorage.setItem('hz3-theme', t), theme);
        const page = await ctx.newPage();
        await page.goto(locale === 'ms' ? 'ms/' : './');
        await page.evaluate(() => document.fonts.ready);
        const problems: string[] = [];
        for (const id of SECTIONS) {
          await page.evaluate((i) => {
            const el = document.getElementById(i)!;
            window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'instant' });
          }, id);
          await page.waitForTimeout(120);
          const r = await page.evaluate((screenW) => {
            const bar = document.querySelector('.bar')!;
            const label = document.getElementById('barLabel')!;
            const shown = [...bar.querySelectorAll<HTMLElement>('.bar-nav a, #barLabel, .bar-end > *')].filter((e) => e.offsetParent);
            const parts = [label, bar.querySelector('.bar-nav'), bar.querySelector('.bar-end')]
              .filter((e): e is HTMLElement => !!e && !!(e as HTMLElement).offsetParent)
              .map((e) => e.getBoundingClientRect());
            const inside = (s: string) => {
              const el = document.querySelector<HTMLElement>(s);
              if (!el || !el.offsetParent) return true;
              const b = el.getBoundingClientRect();
              return b.left >= 0 && b.right <= innerWidth && el.scrollWidth <= el.clientWidth + 1;
            };
            return {
              // Against the screen width: on a phone innerWidth grows with content that sticks out.
              sideways: document.documentElement.scrollWidth - screenW,
              tall: shown.filter((e) => e.getBoundingClientRect().height > 44).map((e) => e.textContent?.trim().slice(0, 18)),
              labelCut: label.scrollWidth > label.clientWidth + 1,
              overlap: parts.some((b, i) => i > 0 && b.left < parts[i - 1].right - 1),
              barWa: inside('.bar-wa'),
              bigWa: inside('#waLink'),
            };
          }, width);
          // Like the mockup's bar check, the section label may shorten with an ellipsis on phones, never from 900px up.
          const bad = r.sideways > 0 || r.tall.length > 0 || (r.labelCut && width >= 900) || r.overlap || !r.barWa || !r.bigWa;
          if (bad) problems.push(`#${id} ${JSON.stringify(r)}`);
        }
        await ctx.close();
        expect(problems).toEqual([]);
      });
    }
  }
}
