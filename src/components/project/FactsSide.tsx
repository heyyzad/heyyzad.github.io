import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@/components/icons';
import { PROJECTS, projectName } from '@/content/projects';
import type { Locale, Project } from '@/content/types';
import { STATUS, UI } from '@/content/ui';
import { pad2 } from '@/lib/format';
import { projectHref } from '@/lib/paths';
import { InfoToggle } from './InfoToggle';
import { Prefs } from './Prefs';
import { Spec } from './Spec';

type Props = { project: Project; locale: Locale; prev: Project; next: Project };

/**
 * The facts beside the work (below it on phones, as a sheet that opens): the
 * spec, the notes, then the name with previous and next.
 */
export function FactsSide({ project: p, locale, prev, next }: Props) {
  const pub = p.type === 'public';
  const n = PROJECTS.indexOf(p) + 1;
  return (
    <aside className="v-side">
      <div className="v-more" id="vMore">
        {/* Internal projects show their highlights in the main column instead. */}
        <Spec project={p} locale={locale} withProof={pub} />
        {pub && p.status === 'concept' && <p className="v-note v-own">{UI.conceptNote[locale]}</p>}
        {pub && <p className="v-note">{UI.captureNote[locale]}</p>}
        <Prefs locale={locale} path={projectHref(p.slug, locale)} place="foot" />
      </div>
      <div className="v-row">
        <div className="v-id">
          <div className="v-name" aria-hidden="true">
            {projectName(p, locale)}
          </div>
          <p className="v-kind">
            <span>{p.kind[locale]}</span>{' '}
            {pub && (
              <span className="st" data-st={p.status}>
                {STATUS[p.status][locale]}
              </span>
            )}
          </p>
        </div>
        <div className="v-nav">
          {pub && <InfoToggle label={UI.info[locale]} />}
          <Link className="icon" href={projectHref(prev.slug, locale)} replace prefetch={false} aria-label={UI.prevWork[locale]}>
            <ArrowLeft size={20} />
          </Link>
          <span className="v-count">
            {pad2(n)}/{pad2(PROJECTS.length)}
          </span>
          <Link className="icon" href={projectHref(next.slug, locale)} replace prefetch={false} aria-label={UI.nextWork[locale]}>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
