import { expect, type Page, test } from '@playwright/test';
import { neighbours, PROJECTS, projectName } from '../../src/content/projects';
import type { Locale } from '../../src/content/types';
import { STATUS, UI } from '../../src/content/ui';
import { settle } from './settle';

const WIDTHS = [390, 1440, 1920];
const SHOTS = ['permit-approval-system', 'staff-intranet'];
const RUNS = ['server-care', 'door-access-cctv-link'];

const path = (locale: Locale, slug: string) => `${locale === 'ms' ? 'ms/' : ''}work/${slug}/`;
const flat = (s: string) => s.replace(/\s+/g, ' ').trim();
/** The page's client parts are running (keys, tabs, device switch). */
const live = (page: Page) => page.waitForSelector('.viewer.is-live', { state: 'attached' });

test('screens and test runs belong to the projects the pages promise', () => {
  const internal = PROJECTS.flatMap((p) => (p.type === 'internal' ? [p] : []));
  expect(internal.filter((p) => p.screens).map((p) => p.slug)).toEqual(SHOTS);
  expect(internal.filter((p) => p.run).map((p) => p.slug)).toEqual(RUNS);
});

for (const locale of ['en', 'ms'] as const) {
  for (const width of WIDTHS) {
    test(`${locale} ${width}: every project page shows its facts and its own parts`, async ({ browser }) => {
      const phone = width < 900;
      const ctx = await browser.newContext({
        viewport: { width, height: phone ? 844 : width > 1500 ? 1080 : 900 },
        isMobile: phone,
        hasTouch: phone,
      });
      const page = await ctx.newPage();
      const problems: string[] = [];
      const bad = (slug: string, what: string) => problems.push(`${slug}: ${what}`);

      for (const p of PROJECTS) {
        await page.goto(path(locale, p.slug));
        const name = projectName(p, locale);
        const got = await page.evaluate(() => ({
          h1: [...document.querySelectorAll('h1')].map((h) => h.textContent),
          text: document.body.innerText,
          sideways: Math.max(
            document.documentElement.scrollWidth - innerWidth,
            ...[...document.querySelectorAll<HTMLElement>('.v-case, .v-scroll, .v-more')]
              .filter((e) => e.offsetParent)
              .map((e) => e.scrollWidth - e.clientWidth),
          ),
          fab: document.querySelectorAll('.fab').length,
          status: (() => {
            const st = document.querySelector<HTMLElement>('.v-kind .st');
            return st && st.offsetParent ? st.textContent : null;
          })(),
        }));
        const text = flat(got.text);
        if (JSON.stringify(got.h1) !== JSON.stringify([name])) bad(p.slug, `h1 ${JSON.stringify(got.h1)}`);
        if (got.sideways > 0) bad(p.slug, `sideways ${got.sideways}px`);
        if (got.fab) bad(p.slug, 'floating WhatsApp button on a project page');
        const want = [
          p.kind[locale],
          p.goal[locale],
          p.role[locale],
          ...(p.why ? [p.why[locale]] : []),
          ...p.stack,
          ...p.skills.map((s) => s[locale]),
          ...[...p.facts, ...(p.extra ?? [])].map((f) => f[locale]),
        ];
        const missing = want.filter((w) => !text.includes(flat(w)));
        if (missing.length) bad(p.slug, `not shown: ${missing.map((m) => m.slice(0, 40)).join(' | ')}`);

        if (p.type === 'public') {
          if (p.status === 'concept') {
            if (!text.includes(UI.conceptNote[locale])) bad(p.slug, 'concept note missing');
            if (!phone && got.status !== STATUS.concept[locale]) bad(p.slug, `status ${got.status}`);
          }
          const parts = await page.evaluate(() => ({
            tabs: document.querySelectorAll('.v-tabs button[aria-pressed]').length,
            dev: [...document.querySelectorAll<HTMLElement>('.v-dev button')].filter((b) => b.offsetParent).length,
            live: (() => {
              const a = document.querySelector<HTMLAnchorElement>('.v-live');
              return a && a.offsetParent ? a.getAttribute('href') : null;
            })(),
            shot: (() => {
              const img = [...document.querySelectorAll<HTMLImageElement>('.v-page img')].find((i) => i.offsetParent);
              return img ? img.getAttribute('src') : null;
            })(),
          }));
          if (parts.tabs !== (p.pages.length > 1 ? p.pages.length : 0)) bad(p.slug, `${parts.tabs} page tabs`);
          if (parts.dev !== (phone ? 0 : 2)) bad(p.slug, `${parts.dev} device buttons shown`);
          if (parts.live !== (p.link ?? null)) bad(p.slug, `live link ${parts.live}`);
          const first = (phone ? p.pages[0].m : p.pages[0].d).files[0].f;
          if (!parts.shot?.endsWith(`/img/${first}`)) bad(p.slug, `first capture ${parts.shot}, wanted ${first}`);
        } else {
          const c = await page.evaluate(() => ({
            order: [...document.querySelectorAll('.c-in > section, .c-side > section, .c-in > .c-next')].map((s) => s.classList[0]),
            flow: document.querySelector('.flow .c-h')?.textContent,
            shots: document.querySelectorAll('.shots-g figure').length,
            phones: document.querySelectorAll('.shots-g figure.is-m').length,
            note: document.querySelector('.c-shots-note')?.textContent,
            run: [...document.querySelectorAll('.run-l > span')].map((s) => s.textContent),
            next: document.querySelector('.c-next-n')?.textContent,
            nextHref: document.querySelector('.c-next')?.getAttribute('href'),
          }));
          const order = [
            'flow',
            ...(p.screens ? ['c-shots'] : []),
            ...(p.vis ? ['c-vis'] : []),
            ...(p.run ? ['c-run'] : []),
            'c-proof',
            'c-next',
          ];
          if (JSON.stringify(c.order) !== JSON.stringify(order)) bad(p.slug, `sections ${c.order.join(',')}`);
          if (c.flow !== UI.lFlow[locale]) bad(p.slug, `flow label ${c.flow}`);
          if (p.screens && (c.shots !== 4 || c.phones !== 1 || c.note !== UI.shotsNote[locale])) bad(p.slug, `screens ${c.shots}/${c.phones} "${c.note}"`);
          if (p.run && (c.run.length !== 12 || c.run[11] !== p.run[11] || !/^RESULT|\d+ tests/.test(c.run[11] ?? ''))) bad(p.slug, `test run ${c.run.length} lines, ends "${c.run.at(-1)}"`);
          const next = neighbours(p.slug).next;
          if (c.next !== projectName(next, locale) || !c.nextHref?.endsWith(`/work/${next.slug}/`)) bad(p.slug, `next band ${c.next} ${c.nextHref}`);
        }
      }
      await ctx.close();
      expect(problems).toEqual([]);
    });
  }
}

test.describe('leaving a project page', () => {
  test('Close without history goes to the project on the home page', async ({ page }) => {
    await page.goto('work/server-care/');
    await live(page);
    await page.click('.v-close');
    await expect(page).toHaveURL((u) => /\/portfolio\/$|\/$/.test(u.pathname) && !u.pathname.includes('/work/') && u.hash === '#more-server-care');
    await settle(page);
    await page.waitForTimeout(300);
    const box = await page.evaluate(() => {
      const r = document.getElementById('more-server-care')!.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, vh: innerHeight };
    });
    expect(box.top).toBeGreaterThanOrEqual(0);
    expect(box.bottom).toBeLessThanOrEqual(box.vh);
  });

  test('Close goes back to the same place on the home page', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    await page.evaluate(() => document.getElementById('more-server-care')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(300);
    const y = await page.evaluate(() => scrollY);
    await page.click('#more-server-care a.row-b');
    await expect(page).toHaveURL(/\/work\/server-care\/$/);
    await live(page);
    await page.click('.v-close');
    await expect(page).toHaveURL((u) => !u.pathname.includes('/work/'));
    await page.waitForTimeout(600);
    expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(40);
  });

  test('the browser Back button also returns to the same place', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    await page.evaluate(() => document.getElementById('more-permit-approval-system')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(300);
    const y = await page.evaluate(() => scrollY);
    await page.click('#more-permit-approval-system a.row-b');
    await expect(page).toHaveURL(/\/work\/permit-approval-system\/$/);
    await live(page);
    await page.goBack();
    await expect(page).toHaveURL((u) => !u.pathname.includes('/work/'));
    await page.waitForTimeout(600);
    expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThanOrEqual(40);
  });

  test('after switching language, Close goes to that language home page, not back', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    await page.click('#more-server-care a.row-b');
    await live(page);
    await page.locator('.lang:visible a[hreflang="ms"]').click();
    await expect(page).toHaveURL(/\/ms\/work\/server-care\/$/);
    await live(page);
    await page.click('.v-close');
    await expect(page).toHaveURL((u) => u.pathname.endsWith('/ms/') && u.hash === '#more-server-care');
  });

  test('keys: arrows go to the next and previous project, Escape closes', async ({ page }) => {
    await page.goto('work/tingkap-travel/');
    await live(page);
    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(/\/work\/dakap-care\/$/);
    await page.goto('work/tingkap-travel/');
    await live(page);
    await page.keyboard.press('ArrowLeft');
    await expect(page).toHaveURL(/\/work\/government-portal-care\/$/);
    await live(page);
    await page.keyboard.press('Escape');
    await expect(page).toHaveURL((u) => !u.pathname.includes('/work/') && u.hash === '#more-government-portal-care');
  });

  test('a public project closes to its place in the work reel', async ({ page }) => {
    await page.goto('work/arusbina-engineering/');
    await live(page);
    await page.click('.v-close');
    await expect(page).toHaveURL((u) => u.hash === '#work-arusbina-engineering');
    await settle(page);
    await page.waitForFunction(() => document.querySelectorAll('.set')[2].classList.contains('is-on'));
    await expect(page.locator('#reelName')).toHaveText('Arusbina Engineering');
  });
});

test.describe('top strip', () => {
  test('1440 wide: Close, address, language, theme and WhatsApp in the strip', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('work/tingkap-travel/');
    for (const sel of ['.v-close', '.v-url', '.lang', '.theme', '.bar-wa']) await expect(page.locator(`.v-bar ${sel}`)).toBeVisible();
    await expect(page.locator('.v-more .lang')).toBeHidden();
  });

  test.describe('390 wide', () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

    test('Close, address and WhatsApp in the strip; language and theme at the foot of the facts', async ({ page }) => {
      await page.goto('work/tingkap-travel/');
      for (const sel of ['.v-close', '.v-url', '.bar-wa']) await expect(page.locator(`.v-bar ${sel}`)).toBeVisible();
      await expect(page.locator('.v-bar .lang')).toBeHidden();
      await expect(page.locator('.v-bar .theme')).toBeHidden();
      await expect(page.locator('.v-more .lang')).toBeVisible();
      await expect(page.locator('.v-more .theme')).toBeVisible();
    });

    test('an internal project keeps language and theme within reach', async ({ page }) => {
      await page.goto('work/server-care/');
      await expect(page.locator('.c-spec .lang')).toBeVisible();
      await expect(page.locator('.c-spec .theme')).toBeVisible();
    });

    test('scrolling the capture folds the facts away, and Info brings them back', async ({ page }) => {
      await page.goto('work/tingkap-travel/');
      await live(page);
      await expect(page.locator('.v-more')).toBeVisible();
      await page.locator('.v-scroll').evaluate((el) => el.scrollTo({ top: 400 }));
      await expect(page.locator('.v-more')).toBeHidden();
      await page.click('.v-info');
      await expect(page.locator('.v-more')).toBeVisible();
    });
  });
});

test.describe('entrance', () => {
  const entrance = (page: Page) =>
    page.evaluate(() => {
      const v = document.querySelector('.viewer')!;
      return { name: getComputedStyle(v).animationName, opacity: getComputedStyle(v).opacity };
    });

  test('a fresh load shows the page at once, so it paints before the scripts run', async ({ page }) => {
    await page.goto('work/server-care/', { waitUntil: 'commit' });
    await page.waitForSelector('.viewer', { state: 'attached' });
    expect(await entrance(page)).toEqual({ name: 'none', opacity: '1' });
    await live(page);
    expect((await entrance(page)).name).toBe('none');
  });

  test('arriving from the home page plays the short entrance', async ({ page }) => {
    await page.goto('./');
    await settle(page);
    await page.click('#more-server-care a.row-b');
    await page.waitForSelector('.viewer', { state: 'attached' });
    expect((await entrance(page)).name).toBe('vIn');
  });
});

test('desktop and phone captures, and page tabs, switch the picture', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('work/tingkap-travel/');
  await live(page);
  const shown = () =>
    page.evaluate(() => [...document.querySelectorAll<HTMLImageElement>('.v-page img')].find((i) => i.offsetParent)?.getAttribute('src'));
  expect(await shown()).toMatch(/-d1\.webp$/);
  await page.click('.v-dev button:nth-child(2)');
  expect(await shown()).toMatch(/-m1\.webp$/);
  // Toggle buttons, not tabs: tabs promise arrow keys, which here go to the next project.
  expect(await page.locator('.v-tabs [role]').count()).toBe(0);
  await page.click('.v-tabs button:nth-child(2)');
  await expect(page.locator('.v-tabs button:nth-child(2)')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.v-tabs button:nth-child(1)')).toHaveAttribute('aria-pressed', 'false');
  expect(await shown()).not.toMatch(/-home-/);
});

test('the two-server demo moves the machines and back', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('work/servers-and-vms/');
  await live(page);
  const inB = () => page.locator('#vmB .vm-chip').count();
  expect(await inB()).toBe(3);
  await page.click('.vm-btn');
  expect(await inB()).toBe(6);
  await expect(page.locator('#vmCap')).toHaveText(/Server A is down/);
  await page.click('.vm-btn');
  expect(await inB()).toBe(3);
});

for (const [label, width, dev] of [
  ['phone', 390, 'm'],
  ['desktop', 1440, 'd'],
] as const) {
  test(`${label}: the first capture this screen shows is fetched first, the other device's not at all`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const fetched: string[] = [];
    page.on('request', (r) => r.resourceType() === 'image' && fetched.push(r.url()));
    await page.goto('work/tingkap-travel/');
    await live(page);
    const first = await page.locator(`.v-cap[data-for="${dev}"] .v-page img`).first().getAttribute('src');
    const other = await page.locator(`.v-cap[data-for="${dev === 'm' ? 'd' : 'm'}"] .v-page img`).first().getAttribute('src');
    // Named in the page head, so it is fetched before any script runs, at high priority, on its own screen width only.
    const preload = page.locator(`head link[rel="preload"][as="image"][href="${first}"]`);
    await expect(preload).toHaveAttribute('fetchpriority', 'high');
    expect(fetched.map((u) => new URL(u).pathname)).toContain(first);
    expect(fetched.map((u) => new URL(u).pathname)).not.toContain(other);
  });
}

test.describe('leaving a project page, twice in a row', () => {
  for (const how of ['a double click on Close', 'Escape pressed twice'] as const) {
    test(`${how} still lands on the home page, not before the site`, async ({ page }) => {
      await page.goto('about:blank');
      await page.goto('./');
      await settle(page);
      await page.evaluate(() => document.getElementById('more-server-care')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.click('#more-server-care a.row-b');
      await expect(page).toHaveURL(/\/work\/server-care\/$/);
      await live(page);
      if (how === 'Escape pressed twice') {
        // Both presses land before the page has changed (two quick presses).
        await page.evaluate(() => {
          for (let i = 0; i < 2; i++) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        });
      } else await page.dblclick('.v-close');
      await page.waitForTimeout(800);
      expect(page.url()).not.toBe('about:blank');
      await expect(page).toHaveURL((u) => !u.pathname.includes('/work/') && u.protocol === 'http:');
    });
  }
});

test.describe('arrow keys that belong to something else', () => {
  test('Shift with an arrow stays on the project (text selection)', async ({ page }) => {
    await page.goto('work/tingkap-travel/');
    await live(page);
    await page.keyboard.press('Shift+ArrowRight');
    await page.waitForTimeout(400);
    await expect(page).toHaveURL(/\/work\/tingkap-travel\/$/);
  });

  test('arrows in the screens gallery scroll it and stay on the project', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('work/permit-approval-system/');
    await live(page);
    await page.focus('.shots-g');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(400);
    await expect(page).toHaveURL(/\/work\/permit-approval-system\/$/);
  });
});

test('WhatsApp on a project page names the project, so the first message says what the visitor wants', async ({ page }) => {
  for (const [path, words] of [
    ['work/tingkap-travel/', 'Tingkap Travel'],
    ['ms/work/server-care/', 'projek Penjagaan server'],
  ] as const) {
    await page.goto(path);
    const href = (await page.locator('.v-bar .bar-wa').getAttribute('href'))!;
    expect(decodeURIComponent(new URL(href).searchParams.get('text')!)).toContain(words);
  }
});

test('back on the home page, the rows where the visitor lands are simply there (no second entrance)', async ({ page }) => {
  await page.goto('./');
  await settle(page);
  await page.evaluate(() => document.getElementById('more-server-care')!.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(900);
  await page.click('#more-server-care a.row-b');
  await live(page);
  await page.click('.v-close');
  await page.waitForFunction(() => !!document.getElementById('more-server-care'));
  await page.waitForTimeout(120);
  expect(await page.evaluate(() => getComputedStyle(document.getElementById('more-server-care')!).opacity)).toBe('1');
});

for (const width of [900, 1024, 1180, 1280]) {
  test(`small laptop ${width}px: the whole project view fits the screen, nothing cut off on the right`, async ({ page }) => {
    await page.setViewportSize({ width, height: 768 });
    await page.goto('work/tingkap-travel/');
    await live(page);
    const over = await page.evaluate((w) => {
      const sel = '.v-stage, #vScroll, .v-close, .v-dev button, .v-live, .lang a, .theme, .v-bar a, .v-bar button';
      return [...document.querySelectorAll<HTMLElement>(sel)]
        .filter((e) => e.offsetParent)
        .filter((e) => e.getBoundingClientRect().right > w + 0.5)
        .map((e) => `${e.className || e.tagName}: ${Math.round(e.getBoundingClientRect().right)}`);
    }, width);
    expect(over).toEqual([]);
  });
}
