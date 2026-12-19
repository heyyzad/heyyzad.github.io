'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';
import { cameFromHome, startLeaving } from '@/lib/return-home';

/** Close: back to where the visitor was on the home page, else to this project's place on it. */
export function useLeave(home: string): () => void {
  const router = useRouter();
  return useCallback(() => {
    if (!startLeaving()) return;
    if (cameFromHome()) router.back();
    else router.push(home);
  }, [router, home]);
}

/**
 * Arrow keys go to the previous and next project (replacing this page in history, so Back still means home); Escape closes.
 * Arrows with Shift (selecting text) or inside the screens gallery (scrolling it) are left alone.
 */
export function useProjectKeys({ prev, next, home }: { prev: string; next: string; home: string }) {
  const router = useRouter();
  const leave = useLeave(home);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'Escape') leave();
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.shiftKey && !(e.target as Element).closest?.('.shots-g')) {
        e.preventDefault();
        router.replace(e.key === 'ArrowRight' ? next : prev);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [router, leave, prev, next]);
}
