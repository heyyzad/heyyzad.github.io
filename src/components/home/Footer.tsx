import { SITE } from '@/content/site';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="foot">
      <span>
        {SITE.name} · {SITE.place}
      </span>
      <a href="#top">{UI.backTop[locale]}</a>
    </footer>
  );
}
