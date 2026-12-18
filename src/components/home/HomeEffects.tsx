'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/media';
import { startReveal } from './reveal';
import { type BarText, HomeScroll } from './scroll';

/** Starts the home page's scroll controller and the rise-into-place effect. Renders nothing. */
export function HomeEffects({ text }: { text: BarText }) {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const scroll = new HomeScroll(text, reduced);
    const stopReveal = startReveal(reduced);
    return () => {
      scroll.destroy();
      stopReveal();
    };
  }, [text]);
  return null;
}
