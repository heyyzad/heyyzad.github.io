import { expect, type Page, test } from '@playwright/test';
import { settle } from './settle';

/** Waits until the front device faces the viewer and nothing is gliding (ported from the mockup's checks). */
async function ringRest(page: Page, first = 400) {
  await page.waitForTimeout(first);
  let still = 0;
  for (let i = 0; i < 120; i++) {
    const ok = await page.evaluate(() => {
      const f = document.querySelector<HTMLElement>('.o-card.is-front');
      const far = document.querySelector<HTMLElement>('.f-card');
      const m = f && /rotateY\(([-\d.]+)deg\)/.exec(f.style.transform);
      return !!m && Math.abs(parseFloat(m[1])) < 0.05 && (!far || far.style.opacity === '');
    });
    still = ok ? still + 1 : 0;
    if (still >= 2) return;
    await page.waitForTimeout(120);
  }
  throw new Error('the ring never came to rest');
}

const caption = (page: Page) =>
  page.evaluate(() => `${document.getElementById('capN')!.textContent} ${document.getElementById('capName')!.textContent}`);

test.describe('hero ring, desktop', () => {
  test('laptops from 900px, and the ring rests on the first project', async ({ page }) => {
    await page.goto('./');
    await ringRest(page, 0);
    expect(await caption(page)).toBe('01/06 Tingkap Travel');
    await expect(page.locator('#openTop')).toHaveAttribute('href', /\/work\/tingkap-travel\/$/);
    await expect(page.locator('.o-card')).toHaveCount(6);
    const look = await page.evaluate(() => {
      const card = document.querySelector('.o-card')!.getBoundingClientRect();
      return {
        base: getComputedStyle(document.querySelector('.o-base')!).display,
        src: document.querySelector<HTMLImageElement>('.o-card img')!.currentSrc,
        wide: card.width > card.height,
      };
    });
    expect(look).toEqual({ base: 'block', src: expect.stringContaining('-wide.webp'), wide: true });
  });

  test('arrows turn it, and the caption and its button follow', async ({ page }) => {
    await page.goto('./');
    await ringRest(page, 0);
    await page.click('#orbitNext');
    await ringRest(page);
    expect(await caption(page)).toBe('02/06 Dakap Care');
    await expect(page.locator('#openTop')).toHaveAttribute('href', /\/work\/dakap-care\/$/);
    await expect(page.locator('#hint')).toHaveClass(/is-off/);
    await page.click('#orbitPrev');
    await ringRest(page);
    expect(await caption(page)).toBe('01/06 Tingkap Travel');
  });

  test('a drag to the left turns it forward, to the right turns it back', async ({ page }) => {
    await page.goto('./');
    await ringRest(page, 0);
    const box = (await page.locator('#scene').boundingBox())!;
    const drag = async (dx: number) => {
      const x = box.x + box.width / 2;
      const y = box.y + box.height * 0.3;
      await page.mouse.move(x, y);
      await page.mouse.down();
      for (let i = 1; i <= 8; i++) {
        await page.mouse.move(x + (dx * i) / 8, y + (i % 2));
        await page.waitForTimeout(12);
      }
      await page.mouse.up();
      await ringRest(page, 300);
    };
    await drag(-200);
    const forward = await caption(page);
    expect(forward).not.toBe('01/06 Tingkap Travel');
    expect(forward.startsWith('06')).toBe(false);
    await drag(200);
    expect(await caption(page)).not.toBe(forward);
  });

  test('keyboard: arrow keys turn it, Enter opens the front project', async ({ page }) => {
    await page.goto('./');
    await ringRest(page, 0);
    await page.focus('#scene');
    await page.keyboard.press('ArrowRight');
    await ringRest(page);
    expect(await caption(page)).toBe('02/06 Dakap Care');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/work\/dakap-care\/$/);
  });

  test('clicking the front device opens its page', async ({ page }) => {
    await page.goto('./');
    await ringRest(page, 0);
    const front = (await page.locator('.o-card.is-front').boundingBox())!;
    await page.mouse.click(front.x + front.width / 2, front.y + front.height / 2);
    await expect(page).toHaveURL(/\/work\/tingkap-travel\/$/);
  });
});

test.describe('hero ring, holding still for the visitor', () => {
  test('it stays while the pointer is on "Open this site", so the click opens what the caption shows', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    await ringRest(page);
    await page.hover('#openTop');
    const before = await caption(page);
    const href = await page.locator('#openTop').getAttribute('href');
    await page.waitForTimeout(7000);
    expect(await caption(page)).toBe(before);
    expect(await page.locator('#openTop').getAttribute('href')).toBe(href);
  });

  test('it stays while the keyboard is on the ring', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    await ringRest(page);
    await page.keyboard.press('Shift');
    await page.focus('#scene');
    expect(await page.evaluate(() => document.activeElement!.matches(':focus-visible'))).toBe(true);
    const before = await caption(page);
    await page.waitForTimeout(7000);
    expect(await caption(page)).toBe(before);
  });
});

test.describe('hero ring, reduced motion, desktop', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('the mouse does not tilt the scene', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    const world = () => page.evaluate(() => document.querySelector<HTMLElement>('.world')!.style.transform);
    const box = (await page.locator('#scene').boundingBox())!;
    await page.mouse.move(box.x + 10, box.y + 10);
    await page.waitForTimeout(300);
    const a = await world();
    await page.mouse.move(box.x + box.width - 10, box.y + box.height * 0.6, { steps: 8 });
    await page.waitForTimeout(800);
    expect(await world()).toBe(a);
  });
});

test.describe('hero ring, phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('phones show phone devices, and the hero buttons sit above the fold', async ({ page }) => {
    await page.goto('./');
    await ringRest(page, 0);
    const look = await page.evaluate(() => {
      const card = document.querySelector('.o-card')!.getBoundingClientRect();
      return {
        base: getComputedStyle(document.querySelector('.o-base')!).display,
        src: document.querySelector<HTMLImageElement>('.o-card img')!.currentSrc,
        tall: card.height > card.width,
        ctaBottom: document.querySelector('.cta')!.getBoundingClientRect().bottom <= innerHeight,
        sideways: document.documentElement.scrollWidth - innerWidth,
      };
    });
    expect(look).toEqual({ base: 'none', src: expect.stringContaining('-card.webp'), tall: true, ctaBottom: true, sideways: 0 });
  });
});

test.describe('hero ring, reduced motion', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, contextOptions: { reducedMotion: 'reduce' } });

  test('nothing moves after load, and the arrows still work', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    const a = await page.locator('#top').screenshot();
    await page.waitForTimeout(2000);
    const b = await page.locator('#top').screenshot();
    expect(b.equals(a)).toBe(true);
    await page.click('#orbitNext');
    await page.waitForTimeout(300);
    expect(await caption(page)).toBe('02/06 Dakap Care');
  });
});

test('in Malay the hero speaks Malay', async ({ page }) => {
  await page.goto('ms/');
  await expect(page.locator('#hint')).toHaveText('Seret untuk pusing · ketik untuk buka');
  await expect(page.locator('#openTop')).toContainText('Buka laman ini');
  await expect(page.locator('#orbitNext')).toHaveAttribute('aria-label', 'Laman seterusnya');
  await expect(page.locator('#capKind')).toHaveText('Laman web agensi pelancongan');
  await expect(page.locator('#openTop')).toHaveAttribute('href', /\/ms\/work\/tingkap-travel\/$/);
});

for (const locale of ['en', 'ms'] as const) {
  for (const width of [390, 1440]) {
    test(`${locale} ${width}: the largest paint does not wait for the ring script`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 900 ? 844 : 900 });
      await page.addInitScript(() => {
        const w = window as unknown as { lcp: { t: number; echo: boolean }[]; liveAt: number };
        w.lcp = [];
        w.liveAt = Infinity;
        new PerformanceObserver((list) =>
          list.getEntries().forEach((e) => {
            const el = (e as PerformanceEntry & { element: Element | null }).element;
            w.lcp.push({ t: e.startTime, echo: !!el?.closest('.echo') });
          }),
        ).observe({ type: 'largest-contentful-paint', buffered: true });
        // The moment the ring script takes over the hero.
        new MutationObserver(() => {
          if (w.liveAt === Infinity && document.querySelector('.hero.is-live')) w.liveAt = performance.now();
        }).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] });
      });
      await page.goto(locale === 'ms' ? 'ms/' : './');
      await settle(page);
      await page.waitForTimeout(2500);
      const { lcp, liveAt } = await page.evaluate(() => {
        const w = window as unknown as { lcp: { t: number; echo: boolean }[]; liveAt: number };
        return { lcp: w.lcp, liveAt: w.liveAt };
      });
      expect(lcp.length).toBeGreaterThan(0);
      const last = lcp[lcp.length - 1];
      const what = last.echo ? 'a name echo' : 'page content';
      expect(last.t, `largest paint (${what}) at ${Math.round(last.t)}ms, ring live at ${Math.round(liveAt)}ms`).toBeLessThanOrEqual(liveAt);
    });
  }
}
