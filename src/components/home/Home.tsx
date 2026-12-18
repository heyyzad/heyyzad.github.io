import { JsonLd } from '@/components/JsonLd';
import type { Locale } from '@/content/types';
import { faqLd, personLd, websiteLd } from '@/lib/seo';

/** The home page, the same for both languages. */
export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <main>Haizad Hamsi</main>
      <JsonLd data={[personLd(), websiteLd(), faqLd(locale)]} />
    </>
  );
}
