import { ArrowUpRight } from '@/components/icons';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { waHref } from '@/lib/wa';

/** WhatsApp, one tap away once the first screen is behind you (the home page shows it with .is-on). */
export function FloatingWa({ locale }: { locale: Locale }) {
  return (
    <a className="fab" id="fab" href={waHref(locale)} target="_blank" rel="noopener" aria-label={UI.waAria[locale]}>
      <span className="fab-m" aria-hidden="true">
        <i className="wa-dot" />
        <span className="fab-l">
          <span className="fab-w">{UI.fabChatOn[locale]}</span> WhatsApp
        </span>
      </span>
      <span className="fab-a" aria-hidden="true">
        <ArrowUpRight />
      </span>
    </a>
  );
}
