'use client';

import { useSyncExternalStore } from 'react';

/** True while the media query matches. False on the server and during hydration. */
export function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const m = matchMedia(query);
      m.addEventListener('change', onChange);
      return () => m.removeEventListener('change', onChange);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

export const WIDE = '(min-width:900px)';
/** The opposite of WIDE. */
export const NARROW = '(max-width:899.98px)';

export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion:reduce)').matches;

const never = () => () => {};

/** False in the server's HTML and during hydration, true once the page's scripts run. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
}
