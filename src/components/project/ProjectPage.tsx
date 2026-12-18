import { JsonLd } from '@/components/JsonLd';
import { projectBySlug, projectName } from '@/content/projects';
import type { Locale } from '@/content/types';
import { projectLd } from '@/lib/seo';

/** One project's own page, the same for both languages. */
export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const project = projectBySlug(slug);
  return (
    <>
      <main>{projectName(project, locale)}</main>
      <JsonLd data={projectLd(project, locale)} />
    </>
  );
}
