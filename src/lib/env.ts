// The only place the build environment is read. next.config.ts inlines these
// variables so client code sees the same values as the build.

const basePath = process.env.BASE_PATH ?? '/portfolio';
const origin = process.env.SITE_ORIGIN ?? 'https://heyyzad.github.io';

export const env = {
  /** '/portfolio' for the preview, '' at the site root. */
  basePath,
  origin,
  /** Absolute address of the home page, ending with a slash. */
  siteUrl: `${origin}${basePath}/`,
  /** Only SITE_INDEX=1 lets search engines index the site. */
  indexable: process.env.SITE_INDEX === '1',
} as const;
