import { expect, test } from '@playwright/test';
import { settle } from './settle';

const INTERNAL = [
  'servers-and-vms', 'server-care', 'rail-operations-dashboards', 'door-access-cctv-link',
  'payment-matching-platform', 'permit-approval-system', 'staff-intranet', 'government-portal-care',
];

test.describe('home sections, desktop', () => {
  test('sections come in the mockup order, plus the questions block before Contact', async ({ page }) => {
    await page.goto('./');
    const ids = await page.locator('main > section[id]').evaluateAll((s) => s.map((x) => x.id));
    expect(ids).toEqual(['top', 'do', 'work', 'more', 'how', 'faq', 'contact']);
  });

  test('the 8 internal rows show their stack and skills, and each links to its own page', async ({ page }) => {
    await page.goto('./');
    const rows = page.locator('#more .row');
    await expect(rows).toHaveCount(8);
    for (let i = 0; i < 8; i++) {
      const row = rows.nth(i);
      expect(await row.locator('.row-stack i:not(.row-plus-n)').count()).toBeGreaterThanOrEqual(4);
      await expect(row.locator('.row-skills')).not.toBeEmpty();
      await expect(row.locator('a.row-b')).toHaveAttribute('href', new RegExp(`/work/${INTERNAL[i]}/$`));
    }
    await rows.nth(1).locator('a.row-b').click();
    await expect(page).toHaveURL(/\/work\/server-care\/$/);
  });

  test('the four kinds of work list all 14 projects: 5, 5, 1 and 3', async ({ page }) => {
    await page.goto('./');
    const counts = await page.locator('#do .lane').evaluateAll((ls) => ls.map((l) => l.querySelectorAll('.lane-list li').length));
    expect(counts).toEqual([5, 5, 1, 3]);
    await expect(page.locator('#do .lane-list a').first()).toBeVisible();
  });

  test('contact: big WhatsApp button, email and GitHub, a recruiters row, and no CV', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('#contact #waLink')).toBeVisible();
    await expect(page.locator('#contact .also:not(.recruit) a[href^="mailto:"]')).toHaveCount(1);
    await expect(page.locator('#contact .also:not(.recruit) a[href="https://github.com/heyyzad"]')).toHaveCount(1);
    const recruit = page.locator('#contact .recruit a');
    await expect(recruit).toHaveText(['LinkedIn', 'GitHub', 'Email']);
    const cv = await page.locator('a').evaluateAll((as) => as.filter((a) => /\bCV\b|resume|\.pdf/i.test(a.textContent + ' ' + a.getAttribute('href'))).length);
    expect(cv).toBe(0);
  });

  test('the topic picked changes the WhatsApp message', async ({ page }) => {
    await page.goto('./');
    const text = async () => decodeURIComponent((await page.locator('#waLink').getAttribute('href'))!.split('?text=')[1]);
    expect(await text()).toBe("Hi Haizad, I came across your portfolio. I'd like to discuss a project.");
    await page.locator('#contact label', { hasText: 'Servers, VMs or monitoring' }).click();
    expect(await text()).toBe("Hi Haizad, I came across your portfolio. I'd like to discuss servers, VMs or monitoring.");
    await expect(page.locator('#askMsg')).toHaveText("Hi Haizad, I came across your portfolio. I'd like to discuss servers, VMs or monitoring.");
  });

  test('four questions, folded until opened', async ({ page }) => {
    await page.goto('./');
    const items = page.locator('#faq details');
    await expect(items).toHaveCount(4);
    expect(await items.evaluateAll((d) => d.filter((x) => (x as HTMLDetailsElement).open).length)).toBe(0);
    await expect(items.nth(2).locator('.faq-a')).toBeHidden();
    await items.nth(2).locator('summary').click();
    await expect(items.nth(2).locator('.faq-a')).toBeVisible();
  });
});

test.describe('home sections, phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('the four kinds of work start closed and open on tap', async ({ page }) => {
    await page.goto('./');
    const lane = page.locator('#do .lane').nth(3);
    await expect(lane.locator('.lane-list')).toBeHidden();
    await lane.locator('.lane-b').click();
    await expect(lane.locator('.lane-b')).toHaveAttribute('aria-expanded', 'true');
    await expect(lane.locator('.lane-list a')).toHaveCount(3);
    const heights = await lane.locator('.lane-list a').evaluateAll((as) => as.map((a) => a.getBoundingClientRect().height));
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });
});

test('in Malay every section speaks Malay', async ({ page }) => {
  await page.goto('ms/');
  await expect(page.locator('#do .lane-name').first()).toHaveText('Laman web');
  await expect(page.locator('#more .row-name').first()).toHaveText('Server dan VM');
  await expect(page.locator('#how .step h3').first()).toHaveText('Bincang');
  await expect(page.locator('#faq summary').first()).toContainText('Apakah jenis kerja');
  await expect(page.locator('#contact .shout')).toContainText('Ada projek?');
  await expect(page.locator('#contact .recruit')).toContainText('Untuk perekrut');
  await page.locator('#contact label', { hasText: 'Laman web' }).click();
  await expect(page.locator('#askMsg')).toHaveText('Salam Haizad, saya telah melihat portfolio anda. Saya ingin berbincang tentang projek laman web.');
});

test.describe('home page, quiet details', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('the page glow is lit from the start, in the front project colour', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    const glow = await page.evaluate(() => {
      const on = [...document.querySelectorAll('#bg .tl.on')].map((l) => getComputedStyle(l).getPropertyValue('--tint').trim());
      return { on, front: getComputedStyle(document.getElementById('scene')!).getPropertyValue('--tint').trim() };
    });
    // One layer lit (two soft blobs), both in the front project colour.
    expect(glow.on).toEqual([glow.front, glow.front]);
  });
});

test('scrolling never asks the window for its width (a layout read on Android)', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { widthReads: number };
    const own = Object.getOwnPropertyDescriptor(window, 'innerWidth')!;
    w.widthReads = 0;
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      get() {
        w.widthReads++;
        return own.get!.call(window);
      },
    });
  });
  await page.goto('./');
  await settle(page);
  await page.waitForTimeout(300);
  await page.evaluate(() => ((window as unknown as { widthReads: number }).widthReads = 0));
  await page.mouse.move(640, 400);
  for (let i = 0; i < 12; i++) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => (window as unknown as { widthReads: number }).widthReads)).toBe(0);
});

test('arriving at a project row, the page does not pull back a visitor who has started scrolling', async ({ page }) => {
  // Slow fonts: the second landing (once fonts are in) comes after the visitor has moved.
  let release = () => {};
  const held = new Promise<void>((r) => (release = r));
  await page.route('**/*.woff2', async (route) => {
    await held;
    await route.continue();
  });
  await page.goto('./#more-server-care', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.hero.is-live', { state: 'attached' });
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => document.fonts.status)).toBe('loading');
  const landed = await page.evaluate(() => scrollY);
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, 700);
  await page.waitForFunction((y) => scrollY > y + 300, landed);
  release();
  await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 15_000 });
  await page.waitForTimeout(600);
  const top = await page.evaluate(() => document.getElementById('more-server-care')!.getBoundingClientRect().top);
  expect(top).toBeLessThan(-300);
});

const LONG_TEXT = ['.about p', '.faq-a', '.grp-d', '.step p'];
const align = (page: import('@playwright/test').Page) =>
  page.evaluate((sels) => sels.map((s) => `${s} ${getComputedStyle(document.querySelector(s)!).textAlign}`), LONG_TEXT);

test.describe('reading layout, desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('long paragraphs are justified', async ({ page }) => {
    await page.goto('./');
    expect(await align(page)).toEqual(LONG_TEXT.map((s) => `${s} justify`));
  });

  test('an open answer sits beside its question, and section intros use the right-hand column', async ({ page }) => {
    await page.goto('./');
    await page.locator('#faq summary').first().click();
    const r = await page.evaluate(() => {
      const q = document.querySelector('#faq .faq-t')!.getBoundingClientRect();
      const a = document.querySelector('#faq .faq-a')!.getBoundingClientRect();
      const intro = document.querySelector('#more .grp-d')!.getBoundingClientRect();
      const sec = document.querySelector('#more .sec-h')!.getBoundingClientRect();
      return { qTop: q.top, aTop: a.top, qRight: q.right, aLeft: a.left, introLeft: intro.left - sec.left, introRight: sec.right - intro.right, secW: sec.width };
    });
    expect(Math.abs(r.aTop - r.qTop)).toBeLessThan(24);
    expect(r.aLeft).toBeGreaterThan(r.qRight);
    expect(r.introLeft).toBeGreaterThan(r.secW * 0.35);
    expect(r.introRight).toBeLessThan(2);
  });
});

test.describe('reading layout, phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('paragraphs stay ranged left (justify leaves gaps on short lines), answers under questions', async ({ page }) => {
    await page.goto('./');
    expect((await align(page)).every((s) => / (start|left)$/.test(s))).toBe(true);
    await page.locator('#faq summary').first().click();
    const below = await page.evaluate(
      () => document.querySelector('#faq .faq-a')!.getBoundingClientRect().top >= document.querySelector('#faq .faq-q')!.getBoundingClientRect().bottom - 1,
    );
    expect(below).toBe(true);
  });
});
