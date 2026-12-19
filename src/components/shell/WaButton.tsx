import { ArrowUpRight } from '@/components/icons';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { type Topic, waHref, waProjectHref } from '@/lib/wa';

/** project: the name of the project page it sits on. */
type Props = { locale: Locale; size: 'bar' | 'compact' | 'big'; topic?: Topic; project?: string };

/** WhatsApp in the site's own button style: a live dot, a word, an arrow. No logo. */
export function WaButton({ locale, size, topic, project }: Props) {
  const href = project ? waProjectHref(locale, project) : waHref(locale, topic);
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
