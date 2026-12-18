'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/media';
import { startArrival } from './arrival';
import { startReveal } from './reveal';
import { type BarText, HomeScroll } from './scroll';

/** Starts the home page's scroll controller, the rise-into-place effect and the return from project pages. Renders nothing. */
export function HomeEffects({ text }: { text: BarText }) {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const scroll = new HomeScroll(text, reduced);
    const stopReveal = startReveal(reduced);
    const stopArrival = startArrival();
    return () => {
      scroll.destroy();
      stopReveal();
      stopArrival();
    };
  }, [text]);
  return null;
}
