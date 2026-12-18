import Link from 'next/link';
import { Close } from '@/components/icons';
import { LangSwitch } from '@/components/shell/LangSwitch';
import { ThemeSwitch } from '@/components/shell/ThemeSwitch';
import { WaButton } from '@/components/shell/WaButton';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { homeHref, projectHref } from '@/lib/paths';

/** Top strip of a project page: Close, the address, language, theme and WhatsApp. */
export function ProjectStrip({ slug, locale, address }: { slug: string; locale: Locale; address: string }) {
  return (
    <div className="v-bar">
      <Link className="icon v-close" href={homeHref(locale)} aria-label={UI.close[locale]}>
        <Close size={20} />
      </Link>
      <span className="v-url">
        <span>{address}</span>
      </span>
      <LangSwitch locale={locale} path={projectHref(slug, locale)} />
      <ThemeSwitch locale={locale} />
      <WaButton locale={locale} size="compact" />
    </div>
  );
}
