import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { FAQ } from '@/content/faq';
import { LANES } from '@/content/lanes';
import { PROJECTS, neighbours, projectBySlug } from '@/content/projects';
import { SITE } from '@/content/site';
import type { L10n, Project } from '@/content/types';
import { UI } from '@/content/ui';
import { validateProjects } from '@/content/validate';

const SLUGS = [
  'tingkap-travel', 'dakap-care', 'arusbina-engineering', 'global-wakaf', 'tradax', 'studio-kelopak',
  'servers-and-vms', 'server-care', 'rail-operations-dashboards', 'door-access-cctv-link',
  'payment-matching-platform', 'permit-approval-system', 'staff-intranet', 'government-portal-care',
];

const isL10n = (v: unknown): v is L10n =>
  !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).sort().join() === 'en,ms';

/** Every string and every { en, ms } pair inside a value, however deep. */
function collect(v: unknown, strings: string[] = [], pairs: L10n[] = []) {
  if (typeof v === 'string') strings.push(v);
  else if (Array.isArray(v)) v.forEach((x) => collect(x, strings, pairs));
  else if (v && typeof v === 'object') {
    if (isL10n(v)) pairs.push(v);
    Object.values(v).forEach((x) => collect(x, strings, pairs));
  }
  return { strings, pairs };
}
const everything = collect([PROJECTS, LANES, UI, FAQ, SITE]);

function missingImages(): string[] {
  const named: string[] = [];
  for (const p of PROJECTS) {
    if (p.type === 'public') {
      named.push(p.pictures.card, p.pictures.wide);
      for (const page of p.pages) for (const s of [page.d, page.m]) named.push(...s.files.map((x) => x.f));
    } else named.push(...(p.screens ?? []).map((s) => s.f));
  }
  return named.filter((f) => !fs.existsSync(path.join('public/img', f)));
}

describe('content', () => {
  it('lists the 14 projects in the mockup order, 6 of them public', () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual(SLUGS);
    expect(PROJECTS.filter((p) => p.type === 'public')).toHaveLength(6);
  });

  it('validates, and names the project and field that is missing', () => {
    expect(() => validateProjects(PROJECTS)).not.toThrow();
    const broken = { ...PROJECTS[7], goal: undefined } as unknown as Project;
    expect(() => validateProjects([broken])).toThrow(/server-care.*goal/);
  });

  it('has no long dashes and no empty translation', () => {
    expect(everything.strings.filter((s) => /[\u2013\u2014]/.test(s))).toEqual([]);
    expect(everything.pairs.filter((t) => !t.en.trim() || !t.ms.trim())).toEqual([]);
  });

  it('wraps around from the first project to the last', () => {
    expect(neighbours('tingkap-travel').prev.slug).toBe('government-portal-care');
    expect(neighbours('government-portal-care').next.slug).toBe('tingkap-travel');
    expect(() => projectBySlug('no-such-thing')).toThrow();
  });

  it('names only pictures that exist', () => {
    expect(missingImages()).toEqual([]);
  });

  it('has four questions and none about price (Haizad, 18 Dec 2026)', () => {
    expect(FAQ).toHaveLength(4);
    expect(collect(FAQ).strings.filter((s) => /price|fee|harga|bayaran|RM\s?\d/i.test(s))).toEqual([]);
  });

  it('keeps the real Server care test total', () => {
    const care = projectBySlug('server-care');
    expect(care.type === 'internal' && care.run?.at(-1)).toBe('RESULT: 69 passed, 0 failed');
  });

  it('names the site Haizad Hamsi and offers no CV', () => {
    expect(SITE.name).toBe('Haizad Hamsi');
    expect('cv' in SITE).toBe(false);
  });
});
