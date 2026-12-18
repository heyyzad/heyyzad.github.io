import { Picture } from '@/components/Picture';
import type { Locale, Screen } from '@/content/types';
import { UI } from '@/content/ui';
import { imageSrc } from '@/lib/paths';

/** Screens of a real internal system, with demo data and the client's name removed. Each opens full size. */
export function Screens({ screens, locale }: { screens: Screen[]; locale: Locale }) {
  return (
    <div className="shots-g">
      {screens.map((s) => (
        <figure className={`is-${s.dev}`} key={s.f}>
          <a href={imageSrc(s.f)} target="_blank" rel="noopener" aria-label={`${UI.shotsOpen[locale]}: ${s.cap[locale]}`}>
            <Picture file={s.f} width={s.w} height={s.h} alt={s.cap[locale]} />
          </a>
          <figcaption>{s.cap[locale]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
