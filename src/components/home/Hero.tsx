import { PROJECTS, projectName } from '@/content/projects';
import { SITE } from '@/content/site';
import type { Locale, PublicProject } from '@/content/types';
import { STATUS, UI } from '@/content/ui';
import { projectHref } from '@/lib/paths';
import { type HeroItem, HeroRing } from './HeroRing';

/** The hero, with its six public projects prepared in the page's language. */
export function Hero({ locale }: { locale: Locale }) {
  const items: HeroItem[] = PROJECTS.filter((p): p is PublicProject => p.type === 'public').map((p) => ({
    href: projectHref(p.slug, locale),
    name: projectName(p, locale),
    kind: p.kind[locale],
    status: p.status,
    statusLabel: STATUS[p.status][locale],
    tint: p.tint,
    card: p.pictures.card,
    wide: p.pictures.wide,
  }));
  return (
    <HeroRing
      items={items}
      fullName={SITE.name}
      labels={{
        ring: UI.ringLabel[locale],
        prev: UI.prevSite[locale],
        next: UI.nextSite[locale],
        hint: UI.heroHint[locale],
        lede: UI.heroLede[locale],
        open: UI.heroOpen[locale],
        all: UI.heroAll[locale],
      }}
    />
  );
}
