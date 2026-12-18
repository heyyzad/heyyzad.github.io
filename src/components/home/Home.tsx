import { JsonLd } from '@/components/JsonLd';
import { Bar } from '@/components/shell/Bar';
import { FloatingWa } from '@/components/shell/FloatingWa';
import type { Locale } from '@/content/types';
import { faqLd, personLd, websiteLd } from '@/lib/seo';

/** The home page, the same for both languages. */
export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <Bar locale={locale} />
      <main>Haizad Hamsi</main>
      <FloatingWa locale={locale} />
      <JsonLd data={[personLd(), websiteLd(), faqLd(locale)]} />
    </>
  );
}
