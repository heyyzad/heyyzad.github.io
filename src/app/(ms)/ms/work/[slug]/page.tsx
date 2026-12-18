import { ProjectPage } from '@/components/project/ProjectPage';
import { projectParams } from '@/lib/pages';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: Props) {
  return pageMetadata({ locale: 'ms', slug: (await params).slug });
}

export default async function Page({ params }: Props) {
  return <ProjectPage locale="ms" slug={(await params).slug} />;
}
