export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: 'server-care' }];
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <main>{slug}</main>;
}
