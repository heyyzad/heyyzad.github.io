import { type Browser, expect, type Page, test } from '@playwright/test';

// Ported from the mockup's verify9: the Work reel must scroll smoothly and the
// hero must stay calm. On battery Windows holds every page to 30 fps, so the
// bar is set against what an empty page gets on this machine right now.

/** Median frame time (ms) of an empty page moving one dot. */
async function baseline(browser: Browser): Promise<number> {
  const page = await browser.newPage();
  await page.setContent('<i id=a style="position:absolute;width:9px;height:9px;background:red"></i>');
  const ms = await page.evaluate(
    () =>
      new Promise<number>((done) => {
        const dot = document.getElementById('a')!;
        const t: number[] = [];
        let last = performance.now();
        let n = 0;
        const f = (x: number) => {
          dot.style.left = `${n % 99}px`;
          t.push(x - last);
          last = x;
          if (++n < 150) requestAnimationFrame(f);
          else {
            t.shift();
            t.sort((p, q) => p - q);
            done(t[75]);
          }
        };
        requestAnimationFrame(f);
      }),
  );
  await page.close();
  return ms;
}

/** Counts whole-page style passes (over 250 elements) while fn runs. */
async function bigRestyles(browser: Browser, page: Page, fn: () => Promise<unknown>): Promise<number> {
  await browser.startTracing(page, { categories: ['devtools.timeline'] });
  await fn();
  const trace = JSON.parse((await browser.stopTracing()).toString()) as { traceEvents: { name: string; args?: { elementCount?: number } }[] };
  return trace.traceEvents.filter((e) => e.name === 'UpdateLayoutTree' && (e.args?.elementCount ?? 0) > 250).length;
}

/** Frame rate and 95th-percentile frame time while fn runs. */
async function frames(page: Page, fn: () => Promise<unknown>) {
  await page.evaluate(() => {
    const w = window as unknown as { __f: number[]; __run: boolean };
    w.__f = [];
    w.__run = true;
    let last = performance.now();
    const t = (n: number) => {
      w.__f.push(n - last);
      last = n;
      if (w.__run) requestAnimationFrame(t);
    };
    requestAnimationFrame(t);
  });
  await fn();
  return page.evaluate(() => {
    const w = window as unknown as { __f: number[]; __run: boolean };
    w.__run = false;
    const f = w.__f.slice(2).sort((a, b) => a - b);
    return {
      fps: Math.round((1000 * f.length) / f.reduce((a, b) => a + b, 0)),
      p95: Math.round(f[Math.floor(f.length * 0.95)]),
      worst: Math.round(f[f.length - 1]),
    };
  });
}

/** The six public projects' colours, in reel order. */
const TINTS = ['#3D6FD9', '#1E8F93', '#E8502E', '#2FA35B', '#19B5C8', '#E86AA6'];
const rgb = (hex: string) => `rgb(${[1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)).join(', ')})`;

const SIZES = [
  { tag: 'desktop', width: 1440, height: 900, phone: false },
  { tag: 'phone', width: 390, height: 844, phone: true },
];

for (const size of SIZES) {
  test(`${size.tag}: the work reel scrolls smoothly and the hero stays calm`, async ({ browser, baseURL }) => {
    const base = await baseline(browser);
    const cap = Math.min(60, 1000 / base);
    const need = Math.min(50, Math.round((cap * 5) / 6));
    const hitch = Math.min(34, Math.round(base * 2) + 1);
    test.info().annotations.push({ type: 'empty page', description: `${Math.round(cap)} fps${cap < 45 ? ' (power saving: plug in for the full test)' : ''}` });

    const ctx = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      isMobile: size.phone,
      hasTouch: size.phone,
      deviceScaleFactor: size.phone ? 3 : 1,
    });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 120)));
    const cdp = await ctx.newCDPSession(page);
    await page.goto(baseURL!);
    await page.waitForTimeout(3500);

    const g = await page.evaluate(() => {
      const r = document.getElementById('work')!;
      const bar = document.querySelector<HTMLElement>('.bar')!.offsetHeight;
      return { top: Math.round(r.getBoundingClientRect().top + scrollY - bar), total: r.offsetHeight - document.getElementById('reelStage')!.offsetHeight };
    });
    const step = g.total / 5;
    const jump = (y: number) => page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y);
    const wheel = (d: number) =>
      cdp.send('Input.synthesizeScrollGesture', {
        x: size.width / 2,
        y: size.height / 2,
        yDistance: -Math.round(d),
        speed: 1100,
        gestureSourceType: 'mouse',
        preventFling: true,
      });

    const heroBig = await bigRestyles(browser, page, () => page.waitForTimeout(7000));
    expect(heroBig, 'the hero turning by itself does not restyle the whole page').toBeLessThanOrEqual(2);

    await jump(g.top + 2);
    await page.waitForTimeout(1500);
    const reelBig = await bigRestyles(browser, page, () => wheel(g.total));
    expect(reelBig, 'scrolling six projects does not restyle the whole page').toBeLessThanOrEqual(3);

    await jump(g.top + 2);
    await page.waitForTimeout(1500);
    const f = await frames(page, () => wheel(g.total));
    test.info().annotations.push({ type: 'frames', description: JSON.stringify(f) });
    expect(f.fps, `scrolling six projects stays smooth (${need} fps or more)`).toBeGreaterThanOrEqual(need);
    expect(f.p95, `no visible hitch (95% of frames under ${hitch}ms)`).toBeLessThanOrEqual(hitch);

    for (const part of [0.2, 0.45, 0.7]) {
      await jump(g.top + step);
      await page.waitForTimeout(900);
      await wheel(step * part);
      const y1 = await page.evaluate(() => scrollY);
      await page.waitForTimeout(1400);
      const d = await page.evaluate((y) => {
        const shown = [...document.querySelectorAll<HTMLElement>('.set')]
          .map((s, i) => [i, s.style.visibility !== 'hidden' ? Number(s.style.opacity) : 0])
          .filter((x) => x[1] > 0.02);
        const tick = [...document.querySelectorAll('#reelTicks button')].findIndex((b) => b.getAttribute('aria-current'));
        return { moved: Math.round(scrollY - y), shown, tick };
      }, y1);
      expect(d.moved, `after scrolling ${part * 100}% of a project the page stays where it was left`).toBe(0);
      expect(d.shown, 'one project is shown, squarely, matching its number').toEqual([[d.tick, 1]]);
    }

    const tint = await page.evaluate(() => {
      const on = (sel: string) => [...document.querySelectorAll(sel)].map((l) => getComputedStyle(l).getPropertyValue('--tint').trim());
      const tick = [...document.querySelectorAll('#reelTicks button')].findIndex((b) => b.getAttribute('aria-current'));
      return { tick, layers: [...on('#bg .tl.on'), ...on('#reelView .tl.on')] };
    });
    const want = rgb(TINTS[tint.tick]);
    expect(tint.layers, 'the background and the reel take the colour of the project in view').toEqual([want, want, want]);
    expect(errors).toEqual([]);
    await ctx.close();
  });
}
