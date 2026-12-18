import { ArrowUpRight } from '@/components/icons';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { type Topic, waHref } from '@/lib/wa';

type Props = { locale: Locale; size: 'bar' | 'compact' | 'big'; topic?: Topic };

/** WhatsApp in the site's own button style: a live dot, a word, an arrow. No logo. */
export function WaButton({ locale, size, topic }: Props) {
  const href = waHref(locale, topic);
  if (size === 'big') {
    return (
      <a className="btn btn-big" id="waLink" href={href} target="_blank" rel="noopener">
        <span>{UI.waOpen[locale]}</span>
        <ArrowUpRight size={18} />
      </a>
    );
  }
  return (
    <a className={size === 'compact' ? 'bar-wa wa-compact' : 'bar-wa'} href={href} target="_blank" rel="noopener">
      <i className="wa-dot" aria-hidden="true" />
      <span className="wa-l">{UI.waTalk[locale]}</span>
      <span className="wa-s">{UI.waChat[locale]}</span>
      <span className="sr"> {UI.waOn[locale]}</span>
      <ArrowUpRight className="wa-a" />
    </a>
  );
}
