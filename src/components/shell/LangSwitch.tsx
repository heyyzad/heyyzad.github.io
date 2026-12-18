import Link from 'next/link';
import type { Locale } from '@/content/types';
import { UI } from '@/content/ui';
import { twinHref } from '@/lib/paths';

/** EN and BM links: each goes to this same page in that language. */
export function LangSwitch({ locale, path }: { locale: Locale; path: string }) {
  const hrefs = { en: locale === 'en' ? path : twinHref(path), ms: locale === 'ms' ? path : twinHref(path) };
  return (
    <div className="lang" role="group" aria-label={UI.language[locale]}>
      {(['en', 'ms'] as const).map((l) => (
        <Link key={l} href={hrefs[l]} hrefLang={l} lang={l} aria-current={l === locale ? 'page' : undefined} prefetch={false}>
          {l === 'en' ? 'EN' : 'BM'}
        </Link>
      ))}
    </div>
  );
}
