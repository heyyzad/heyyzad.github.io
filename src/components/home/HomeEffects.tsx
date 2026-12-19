'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/media';
import { startArrival } from './arrival';
import { startReveal } from './reveal';
import { type BarText, HomeScroll } from './scroll';

/** Marks the app as running, then starts the home page's scroll controller, the rise-into-place effect and the return from project pages. Renders nothing. */
export function HomeEffects({ text }: { text: BarText }) {
  useEffect(() => {
    // The lanes may fold now that they can open again (site/home.css). Set before arrival measures the page.
    document.documentElement.classList.add('app-ready');
    const reduced = prefersReducedMotion();
    const scroll = new HomeScroll(text, reduced);
    const arrival = startArrival();
    // Landing back at a place: the rows there are simply shown, not risen a second time.
    const stopReveal = startReveal(reduced || arrival.landed);
    return () => {
      scroll.destroy();
      stopReveal();
      arrival.stop();
    };
  }, [text]);
  return null;
}
