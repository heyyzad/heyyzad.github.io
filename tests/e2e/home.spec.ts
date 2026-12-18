import { expect, test } from '@playwright/test';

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
