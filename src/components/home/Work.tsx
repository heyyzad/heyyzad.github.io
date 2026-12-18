import { PROJECTS, projectName } from '@/content/projects';
import type { Locale, PublicProject } from '@/content/types';
import { STATUS, UI } from '@/content/ui';
import { projectHref } from '@/lib/paths';
import { type ReelItem, WorkReel } from './WorkReel';

/** Section "Work", with its six public projects prepared in the page's language. */
export function Work({ locale }: { locale: Locale }) {
  const items: ReelItem[] = PROJECTS.filter((p): p is PublicProject => p.type === 'public').map((p) => ({
    slug: p.slug,
    href: projectHref(p.slug, locale),
    name: projectName(p, locale),
    kind: p.kind[locale],
    status: p.status,
    statusLabel: STATUS[p.status][locale],
    tint: p.tint,
    desc: p.desc[locale],
    facts: p.facts.map((f) => f[locale]),
    card: p.pictures.card,
    wide: p.pictures.wide,
  }));
  return <WorkReel items={items} labels={{ section: UI.workLabel[locale], goTo: UI.goTo[locale], explore: UI.workExplore[locale] }} />;
}
