import Link from 'next/link';
import { ArrowUpRight } from '@/components/icons';
import { PROJECTS, projectName } from '@/content/projects';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { pad2 } from '@/lib/format';
import { projectHref } from '@/lib/paths';
import { SecHead } from './SecHead';

const SHOWN = 5;

/** Section "Internal systems": one row per system, with its stack and skills before it is opened. */
export function InternalRows({ locale }: { locale: Locale }) {
  const internal = PROJECTS.filter((p) => p.type === 'internal');
  const first = PROJECTS.length - internal.length;
  return (
    <section className="more" id="more">
      <SecHead title={UI.s_more[locale]} count={internal.length} />
      <p className="grp-d">{UI.moreIntro[locale]}</p>
      <ol className="rows" id="rowsPriv">
        {internal.map((p, i) => (
          <li key={p.slug} id={`more-${p.slug}`} className="row" style={{ '--k': i % 4 } as React.CSSProperties}>
            <Link className="row-b" href={projectHref(p.slug, locale)} prefetch={false}>
              <span className="row-n">{pad2(first + i + 1)}</span>
              <span className="row-main">
                <span className="row-name">{projectName(p, locale)}</span>
                <span className="row-kind">{p.kind[locale]}</span>
              </span>
              <span className="row-tech">
                <span className="row-stack">
                  {p.stack.slice(0, SHOWN).map((s) => (
                    <i key={s}>{s}</i>
                  ))}
                  {p.stack.length > SHOWN && <i className="row-plus-n">+{p.stack.length - SHOWN}</i>}
                </span>
                <span className="row-skills">{p.skills.map((s) => s[locale]).join(' \u00B7 ')}</span>
              </span>
              <span className="row-go">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
