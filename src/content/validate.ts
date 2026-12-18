import type { L10n, Project } from './types.ts';

const isText = (v: unknown) => typeof v === 'string' && v.trim() !== '';
const isL10n = (v: unknown) => !!v && isText((v as L10n).en) && isText((v as L10n).ms);
const isList = (v: unknown, each: (x: unknown) => boolean) => Array.isArray(v) && v.length > 0 && v.every(each);

/** Field name -> check. A project that fails any check stops the build. */
const COMMON: Record<string, (v: unknown) => boolean> = {
  key: isText,
  slug: (v) => isText(v) && /^[a-z0-9-]+$/.test(v as string),
  lane: (v) => ['web', 'sys', 'link', 'infra'].includes(v as string),
  name: (v) => isText(v) || isL10n(v),
  kind: isL10n,
  goal: isL10n,
  role: isL10n,
  stack: (v) => isList(v, isText),
  skills: (v) => isList(v, isL10n),
  facts: (v) => isList(v, isL10n),
};
const PUBLIC: Record<string, (v: unknown) => boolean> = {
  status: (v) => ['live', 'concept', 'demo'].includes(v as string),
  tint: (v) => isText(v) && /^#[0-9A-F]{6}$/i.test(v as string),
  url: (v) => isText(v) || isL10n(v),
  desc: isL10n,
  pictures: (v) => !!v && isText((v as { card: string }).card) && isText((v as { wide: string }).wide),
  pages: (v) => isList(v, (p) => isL10n((p as { label: L10n }).label)),
};
const INTERNAL: Record<string, (v: unknown) => boolean> = {
  flow: (v) => isList(v, (s) => isL10n((s as { t: L10n }).t) && isL10n((s as { d: L10n }).d)),
};
const OPTIONAL_L10N = ['why', 'runNote'];

/** Throws an Error naming the project and the field when anything required is missing. */
export function validateProjects(list: readonly Project[]): void {
  const seen = new Set<string>();
  for (const p of list) {
    const id = (p as { slug?: string }).slug || '(no slug)';
    const checks = { ...COMMON, ...(p.type === 'public' ? PUBLIC : INTERNAL) };
    for (const [field, ok] of Object.entries(checks)) {
      if (!ok((p as Record<string, unknown>)[field])) throw new Error(`${id}: missing or invalid ${field}`);
    }
    for (const field of OPTIONAL_L10N) {
      const v = (p as Record<string, unknown>)[field];
      if (v !== undefined && !isL10n(v)) throw new Error(`${id}: invalid ${field}`);
    }
    if (seen.has(p.slug)) throw new Error(`${id}: duplicate slug`);
    seen.add(p.slug);
  }
}
