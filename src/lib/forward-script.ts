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

/** Where the preview of the site used to live, before it moved to the root. */
const OLD_PREVIEW = '/portfolio';

/**
 * Runs on the not-found page of the real site (at the root). Links shared
 * from the old preview (/portfolio/...) go to the same page without the
 * prefix, keeping the query and the #part. Empty for a build that itself
 * lives under /portfolio.
 */
export function previewForwardScript(basePath: string): string {
  if (basePath === OLD_PREVIEW) return '';
  const old = inlineJson(OLD_PREVIEW);
  return (
    `(function(){var p=location.pathname,o=${old};` +
    `if(p===o||p.indexOf(o+'/')===0)location.replace((p.slice(o.length)||'/')+location.search+location.hash)})()`
  );
}
