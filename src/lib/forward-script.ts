import type { Locale } from '@/content/types';
import { inlineJson } from './inline-json';
import { OLD_KEYS } from './pages';
import { homeHref, projectHref, siteHref } from './paths';

/**
 * Runs in <head> before first paint. On the home page, a link from the
 * mockup (/#care) is replaced by the project's own address, so the home page
 * is never drawn and Back does not return to the old address. Only the old
 * project keys forward; section links such as #contact stay.
 */
export function forwardScript(locale: Locale): string {
  const to = Object.fromEntries(Object.entries(OLD_KEYS).map(([key, slug]) => [key, siteHref(projectHref(slug, locale))]));
  const home = siteHref(homeHref(locale));
  return (
    `(function(){var t=${inlineJson(to)},p=location.pathname,k=location.hash.slice(1);` +
    `if((p===${inlineJson(home)}||p===${inlineJson(home + 'index.html')})&&Object.prototype.hasOwnProperty.call(t,k))location.replace(t[k])})()`
  );
}
