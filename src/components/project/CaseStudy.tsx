import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight } from '@/components/icons';
import { projectName } from '@/content/projects';
import type { InternalProject, Locale, Project } from '@/content/types';
import { UI, VM_DEMO } from '@/content/ui';
import { pad2 } from '@/lib/format';
import { projectHref } from '@/lib/paths';
import { Prefs } from './Prefs';
import { SampleAlert } from './SampleAlert';
import { Screens } from './Screens';
import { Spec } from './Spec';
import { TestRun } from './TestRun';
import { VmDemo } from './VmDemo';

type Props = { project: InternalProject; locale: Locale; next: Project };

/**
 * An internal system's case study: how it works, screens where there are
 * any, the demo or sample alert, the test run, the highlights, then the next
 * project. On phones the name and facts head it (on wide screens they sit in
 * the side column instead).
 */
export function CaseStudy({ project: p, locale, next }: Props) {
  const vmLabels = {
    a: VM_DEMO.a,
    b: VM_DEMO.b,
    chips: VM_DEMO.chips.map((c) => c[locale]),
    stop: VM_DEMO.stop[locale],
    start: VM_DEMO.start[locale],
    capUp: VM_DEMO.capUp[locale],
    capDown: VM_DEMO.capDown[locale],
    note: VM_DEMO.note[locale],
  };
  return (
    <div className={p.vis || p.run ? 'c-in has-vis' : 'c-in'}>
      <header className="c-head">
        <div className="v-name" aria-hidden="true">
          {projectName(p, locale)}
        </div>
        <p>{p.kind[locale]}</p>
      </header>
      <div className="c-spec">
        <Spec project={p} locale={locale} withProof />
        <Prefs locale={locale} path={projectHref(p.slug, locale)} place="foot" />
      </div>

      <section className="flow">
        <h2 className="c-h">{UI.lFlow[locale]}</h2>
        <ol className="flow-l" style={{ '--n': p.flow.length } as CSSProperties}>
          {p.flow.map((f, k) => (
            <li className="flow-s" style={{ '--i': k } as CSSProperties} key={k}>
              <span className="flow-n">{pad2(k + 1)}</span>
              <div>
                <h3>{f.t[locale]}</h3>
                <p>{f.d[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {p.screens && (
        <section className="c-shots">
          <h2 className="c-h">{UI.lShots[locale]}</h2>
          <p className="c-shots-note">{UI.shotsNote[locale]}</p>
          <Screens screens={p.screens} locale={locale} />
        </section>
      )}

      <div className="c-side">
        {p.vis === 'vm' && (
          <section className="c-vis">
            <h2 className="c-h">{UI.lDemo[locale]}</h2>
            <VmDemo labels={vmLabels} />
          </section>
        )}
        {p.vis === 'alert' && (
          <section className="c-vis">
            <h2 className="c-h">{UI.lAlert[locale]}</h2>
            <SampleAlert note={UI.alertNote[locale]} />
          </section>
        )}
        {p.run && (
          <section className="c-run">
            <h2 className="c-h">{UI.lRun[locale]}</h2>
            <TestRun lines={p.run} note={p.runNote?.[locale] ?? ''} />
          </section>
        )}
        <section className="c-proof">
          <h2 className="c-h">{UI.lProof[locale]}</h2>
          <ul className="proof-g">
            {[...p.facts, ...(p.extra ?? [])].map((f) => (
              <li key={f.en}>{f[locale]}</li>
            ))}
          </ul>
        </section>
      </div>

      <Link className="c-next" href={projectHref(next.slug, locale)} replace prefetch={false}>
        <span className="c-next-l">{UI.lNext[locale]}</span>
        <span className="c-next-n">{projectName(next, locale)}</span>
        <ArrowUpRight />
      </Link>
    </div>
  );
}
