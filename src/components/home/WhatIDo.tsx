import { LANES } from '@/content/lanes';
import { PROJECTS, projectName } from '@/content/projects';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { projectHref } from '@/lib/paths';
import { type LaneView, Lanes } from './Lanes';
import { SecHead } from './SecHead';

/** Section "What I do": the four kinds of work, each listing its projects. */
export function WhatIDo({ locale }: { locale: Locale }) {
  const lanes: LaneView[] = LANES.map((lane) => ({
    id: lane.id,
    name: lane.name[locale],
    line: lane.line[locale],
    tools: lane.tools,
    items: PROJECTS.flatMap((p, k) =>
      p.lane === lane.id
        ? [{ href: projectHref(p.slug, locale), n: k + 1, name: projectName(p, locale), kind: p.kind[locale], internal: p.type === 'internal' }]
        : [],
    ),
  }));
  return (
    <section className="do" id="do">
      <SecHead title={UI.s_do[locale]} count={LANES.length} />
      <p className="grp-d">{UI.doIntro[locale]}</p>
      <Lanes
        lanes={lanes}
        labels={{ project: UI.project1[locale], projects: UI.projects[locale], internal: UI.priv[locale] }}
      />
    </section>
  );
}
