'use client';

import { useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';

const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

function subscribe(onChange: () => void) {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => watch.disconnect();
}

/** The current theme, kept in step with <html data-theme>. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => 'dark');
}

/** Switches theme and remembers it; the new colours open out from (x, y) where the browser can. */
export function switchTheme(next: Theme, x: number, y: number) {
  const root = document.documentElement;
  root.style.setProperty('--vx', `${x}px`);
  root.style.setProperty('--vy', `${y}px`);
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem('hz3-theme', next);
    } catch {
      // storage blocked: the choice lasts for this page only
    }
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduce) document.startViewTransition(apply);
  else apply();
}
