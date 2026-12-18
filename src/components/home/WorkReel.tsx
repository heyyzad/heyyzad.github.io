import Link from 'next/link';
import { PROJECTS, projectName } from '@/content/projects';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { projectHref } from '@/lib/paths';

/** Work reel. The scroll-driven reel arrives in Task 7; for now the six projects as links. */
export function WorkReel({ locale }: { locale: Locale }) {
  return (
    <section className="reel" id="work" aria-label={UI.workLabel[locale]}>
      <ol>
        {PROJECTS.filter((p) => p.type === 'public').map((p) => (
          <li key={p.slug}>
            <Link href={projectHref(p.slug, locale)} prefetch={false}>
              {projectName(p, locale)}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
