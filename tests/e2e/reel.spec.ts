import { expect, type Page, test } from '@playwright/test';
import { settle } from './settle';

const NAMES = ['Tingkap Travel', 'Dakap Care', 'Arusbina Engineering', 'Global Wakaf', 'Tradax', 'Studio Kelopak'];

/** Where the reel starts (under the bar) and how far it scrolls, once the page has settled. */
const geo = async (page: Page) => {
  await settle(page);
  return page.evaluate(() => {
    const r = document.getElementById('work')!;
    const bar = document.querySelector<HTMLElement>('.bar')!.offsetHeight;
    return {
      top: r.getBoundingClientRect().top + scrollY - bar,
      total: r.offsetHeight - document.getElementById('reelStage')!.offsetHeight,
    };
  });
};

const jump = (page: Page, y: number) => page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y);

/** Which sets show: '-' hidden, 'ON' squarely in front, 'vis' turning. */
const sets = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.set')]
      .map((s) => (s.style.visibility === 'hidden' ? '-' : s.classList.contains('is-on') ? 'ON' : 'vis'))
      .join(' '),
  );

const current = (page: Page) =>
  page.evaluate(() => ({
    name: document.getElementById('reelName')!.textContent,
    n: document.getElementById('reelN')!.textContent,
    tick: [...document.querySelectorAll('#reelTicks button')].findIndex((b) => b.getAttribute('aria-current') === 'true'),
  }));

/** The computed colour of the visible colour layers, in the page background and in the reel. */
const layerTints = (page: Page) =>
  page.evaluate(() => {
    const on = (sel: string) => [...document.querySelectorAll(sel)].map((l) => getComputedStyle(l).getPropertyValue('--tint').trim());
    return { bg: on('#bg .tl.on'), reel: on('#reelView .tl.on') };
  });

test.describe('work reel, desktop', () => {
  test('scrolling shows the six projects in order, one set at a time, with the number row following', async ({ page }) => {
    await page.goto('./');
    const g = await geo(page);
    for (let i = 0; i < 6; i++) {
      await jump(page, g.top + (g.total * i) / 5);
      await page.waitForFunction((n) => document.querySelectorAll('.set')[n].classList.contains('is-on'), i);
      expect(await current(page)).toEqual({ name: NAMES[i], n: `0${i + 1}`, tick: i });
      expect(await sets(page)).toBe(['-', '-', '-', '-', '-', '-'].map((x, k) => (k === i ? 'ON' : x)).join(' '));
    }
  });

  test('stopping between two projects: the page stays put and the nearer one squares up', async ({ page }) => {
    await page.goto('./');
    const g = await geo(page);
    const left = Math.round(g.top + (g.total * 2.35) / 5);
    await jump(page, left);
    await page.waitForTimeout(1500);
    expect(Math.abs((await page.evaluate(() => scrollY)) - left)).toBeLessThan(2);
    expect((await current(page)).name).toBe('Arusbina Engineering');
    expect(await sets(page)).toBe('- - ON - - -');
  });

  test("the colour layers take the project's colour", async ({ page }) => {
    await page.goto('./');
    const g = await geo(page);
    await jump(page, g.top + g.total / 5);
    await page.waitForTimeout(1200);
    expect(await layerTints(page)).toEqual({ bg: ['rgb(30, 143, 147)', 'rgb(30, 143, 147)'], reel: ['rgb(30, 143, 147)'] });
    await jump(page, g.top + (g.total * 2) / 5);
    await page.waitForTimeout(1200);
    expect(await layerTints(page)).toEqual({ bg: ['rgb(232, 80, 46)', 'rgb(232, 80, 46)'], reel: ['rgb(232, 80, 46)'] });
  });

  test('"All work" lands on the reel, a number jumps to its project, and the button opens its page', async ({ page }) => {
    await page.goto('./');
    await page.click('.cta a.ghost');
    await page.waitForTimeout(1500);
    const g = await geo(page);
    expect(Math.abs((await page.evaluate(() => scrollY)) - g.top)).toBeLessThan(4);
    await page.click('#reelTicks button:nth-child(4)');
    await page.waitForFunction(() => document.querySelectorAll('.set')[3].classList.contains('is-on'));
    expect((await current(page)).name).toBe('Global Wakaf');
    await expect(page.locator('#reelTicks button').nth(3)).toHaveAttribute('aria-label', 'Show Global Wakaf');
    await page.click('#reelOpen');
    await expect(page).toHaveURL(/\/work\/global-wakaf\/$/);
  });

  test('the picture of the project at rest pans slowly; pictures are loaded and measured', async ({ page }) => {
    await page.goto('./');
    const g = await geo(page);
    await jump(page, g.top + (g.total * 5) / 5);
    await page.waitForTimeout(2500);
    const pan = await page.evaluate(() => {
      const img = document.querySelectorAll('.set')[5].querySelector<HTMLImageElement>('.phone img')!;
      return { w: img.naturalWidth, pan: parseFloat(img.style.getPropertyValue('--pan')), running: img.getAnimations().length };
    });
    expect(pan.w).toBeGreaterThan(0);
    expect(pan.pan).toBeLessThan(0);
    expect(pan.running).toBe(1);
  });
});

test.describe('work reel, reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('the pictures do not pan', async ({ page }) => {
    await page.goto('./');
    const g = await geo(page);
    await jump(page, g.top + (g.total * 5) / 5);
    await page.waitForTimeout(2500);
    const running = await page.evaluate(() => [...document.querySelectorAll('.set img')].reduce((n, img) => n + img.getAnimations().length, 0));
    expect(running).toBe(0);
  });
});

for (const locale of ['en', 'ms'] as const) {
  test.describe(`work reel on a small phone, ${locale}`, () => {
    test.use({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });

    test('every name fits, and the button and the number row stay on screen', async ({ page }) => {
      await page.goto(locale === 'ms' ? 'ms/' : './');
      const g = await geo(page);
      const bad: string[] = [];
      for (let i = 0; i < 6; i++) {
        await jump(page, g.top + (g.total * i) / 5);
        await page.waitForFunction((n) => document.querySelectorAll('.set')[n].classList.contains('is-on'), i);
        const r = await page.evaluate(() => {
          const h = document.getElementById('reelName')!;
          const s = h.firstElementChild as HTMLElement;
          const btn = document.getElementById('reelOpen')!.getBoundingClientRect();
          const ticks = [...document.querySelectorAll('#reelTicks button')].map((b) => b.getBoundingClientRect());
          return {
            nameFits: s.scrollWidth <= h.clientWidth + 1,
            button: btn.bottom <= innerHeight && btn.right <= innerWidth,
            ticks: ticks.every((t) => t.right <= innerWidth && t.width >= 44),
            sideways: document.documentElement.scrollWidth - innerWidth,
          };
        });
        if (!r.nameFits || !r.button || !r.ticks || r.sideways > 0) bad.push(`${i} ${JSON.stringify(r)}`);
      }
      expect(bad).toEqual([]);
    });
  });
}
