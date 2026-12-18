import { JsonLd } from '@/components/JsonLd';
import { neighbours, projectBySlug, projectName } from '@/content/projects';
import type { Locale } from '@/content/types';
import { LANE_TINT, UI } from '@/content/ui';
import { homeHref, projectHref } from '@/lib/paths';
import { projectLd } from '@/lib/seo';
import { Captures } from './Captures';
import { CaseStudy } from './CaseStudy';
import { FactsSide } from './FactsSide';
import { PageTabs } from './PageTabs';
import { ProjectFrame } from './ProjectFrame';
import { ProjectStrip } from './ProjectStrip';

/** One project's own page, the same for both languages. */
export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const p = projectBySlug(slug);
  const { prev, next } = neighbours(slug);
  const name = projectName(p, locale);
  // Close lands on the project's place on the home page: its reel position or its row.
  const home = `${homeHref(locale)}#${p.type === 'public' ? 'work' : 'more'}-${slug}`;
  const pages = p.type === 'public' ? p.pages.map((g) => ({ key: g.key, label: g.label[locale], d: g.d, m: g.m })) : [];

  return (
    <>
      <ProjectFrame
        internal={p.type === 'internal'}
        tint={p.type === 'public' ? p.tint : LANE_TINT[p.lane]}
        firstPage={pages[0]?.key ?? ''}
        links={{ prev: projectHref(prev.slug, locale), next: projectHref(next.slug, locale), home }}
      >
        <main className="v-main">
          <h1 className="sr">{name}</h1>
          <ProjectStrip project={p} locale={locale} home={home} />
          {p.type === 'public' && <PageTabs pages={pages} />}
          <div className="v-stage">
            {p.type === 'public' ? (
              <Captures
                pages={pages}
                name={name}
                link={p.link}
                labels={{ alt: UI.capAlt[locale], endCut: UI.endCut[locale], endFull: UI.endFull[locale], openLive: UI.openLive[locale] }}
              />
            ) : (
              <div className="v-case" tabIndex={0}>
                <CaseStudy project={p} locale={locale} next={next} />
              </div>
            )}
          </div>
        </main>
        <FactsSide project={p} locale={locale} prev={prev} next={next} />
      </ProjectFrame>
      <JsonLd data={projectLd(p, locale)} />
    </>
  );
}
