import { INTERNAL_WORK } from './data/internal-work.ts';
import { PUBLIC_WORK } from './data/public-work.ts';
import type { Locale, Project } from './types.ts';
import { validateProjects } from './validate.ts';

/** All 14 projects in the order the site shows them: the six public ones first. */
export const PROJECTS: readonly Project[] = [...PUBLIC_WORK, ...INTERNAL_WORK];

// A project with a missing field stops `next build` here.
validateProjects(PROJECTS);

export function projectBySlug(slug: string): Project {
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
}

/** The projects before and after this one, wrapping around at both ends. */
export function neighbours(slug: string): { prev: Project; next: Project } {
  const i = PROJECTS.indexOf(projectBySlug(slug));
  const n = PROJECTS.length;
  return { prev: PROJECTS[(i - 1 + n) % n], next: PROJECTS[(i + 1) % n] };
}

export function projectName(p: Project, locale: Locale): string {
  return typeof p.name === 'string' ? p.name : p.name[locale];
}
