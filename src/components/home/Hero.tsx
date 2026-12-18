import { SITE } from '@/content/site';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';

/** Hero. The ring of devices arrives in Task 6; for now the name and the sentence. */
export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="hero" id="top">
      <h1>{SITE.name}</h1>
      <p className="lede">{UI.heroLede[locale]}</p>
    </section>
  );
}
