import { JsonLd } from '@/components/JsonLd';
import { projectBySlug, projectName } from '@/content/projects';
import type { Locale } from '@/content/types';
import { projectLd } from '@/lib/seo';
import { ProjectStrip } from './ProjectStrip';

/** One project's own page, the same for both languages. */
export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const project = projectBySlug(slug);
  const address = project.type === 'public' ? (typeof project.url === 'string' ? project.url : project.url[locale]) : slug;
  return (
    <>
      <ProjectStrip slug={slug} locale={locale} address={address} />
      <main>{projectName(project, locale)}</main>
      <JsonLd data={projectLd(project, locale)} />
    </>
  );
}
