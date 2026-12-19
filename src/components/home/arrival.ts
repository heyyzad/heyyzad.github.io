// Arriving on the home page and leaving it for a project.
// Arriving: back where the visitor left (Close or Back from a project), or at
// the project the address names (#work-<slug> in the reel, #more-<slug> in
// Internal systems). Leaving: remember the scroll position for the return.

import { leaveHome, takeReturn } from '@/lib/return-home';

const PROJECT = /\/work\/[^/]+\/$/;
const PLACE = /^#(work|more)-[a-z0-9-]+$/;
/** Signs that the visitor has taken over the scrolling. */
const MOVES = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

/** landed: the page opened at a place (back from a project, or a #work-/#more- address), not at the top. */
export function startArrival(): { stop: () => void; landed: boolean } {
  let frame = 0;
  let unwatch = () => {};
  const y = takeReturn();
  if (y !== null) {
    frame = requestAnimationFrame(() => scrollTo({ top: y, behavior: 'instant' }));
  } else if (PLACE.test(location.hash)) {
    const go = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' });
    go();
    // Fonts change the height of everything above: land again once they are in,
    // unless the visitor has started moving (the page never scrolls by itself).
    let moved = false;
    const onMove = () => (moved = true);
    MOVES.forEach((t) => addEventListener(t, onMove, { passive: true }));
    unwatch = () => MOVES.forEach((t) => removeEventListener(t, onMove));
    document.fonts?.ready.then(() => {
      unwatch();
      if (!moved) go();
    });
  }

  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (a && a.target !== '_blank' && PROJECT.test(new URL(a.href).pathname)) leaveHome(scrollY);
  };
  document.addEventListener('click', onClick, true);
  const landed = y !== null || PLACE.test(location.hash);
  const stop = () => {
    cancelAnimationFrame(frame);
    unwatch();
    document.removeEventListener('click', onClick, true);
  };
  return { stop, landed };
}
